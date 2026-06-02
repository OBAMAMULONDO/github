const db = require('../config/db');
const crypto = require('crypto');

const TAX_RATE = parseFloat(process.env.TAX_RATE || '0.08');

// Atomic checkout: locks rows, validates stock, logs txn + items, decrements stock.
exports.checkout = async (req, res, next) => {
  const { items, payment_method = 'CASH' } = req.body;
  if (!Array.isArray(items) || items.length === 0)
    return res.status(400).json({ error: 'items[] required' });

  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    let subtotal = 0;
    const lineRows = [];

    for (const it of items) {
      const qty = parseInt(it.quantity, 10);
      if (!it.product_id || !qty || qty <= 0) throw new Error('Invalid line item');

      const [[p]] = await conn.query('SELECT * FROM products WHERE id=? FOR UPDATE', [it.product_id]);
      if (!p) throw Object.assign(new Error(`Product ${it.product_id} not found`), { status: 404 });
      if (p.current_stock < qty)
        throw Object.assign(new Error(`Insufficient stock for ${p.name}`), { status: 409 });

      const unit_price = Number(p.retail_price);
      subtotal += unit_price * qty;
      lineRows.push({ product_id: p.id, quantity: qty, unit_price });
    }

    const tax = +(subtotal * TAX_RATE).toFixed(2);
    const total = +(subtotal + tax).toFixed(2);
    const uid = 'TXN-' + crypto.randomBytes(6).toString('hex').toUpperCase();

    const [t] = await conn.query(
      'INSERT INTO sales_transactions (transaction_uid, total_amount, payment_method) VALUES (?,?,?)',
      [uid, total, payment_method]
    );
    const transaction_id = t.insertId;

    for (const r of lineRows) {
      await conn.query(
        'INSERT INTO sales_items (transaction_id, product_id, quantity, unit_price) VALUES (?,?,?,?)',
        [transaction_id, r.product_id, r.quantity, r.unit_price]
      );
      await conn.query(
        'UPDATE products SET current_stock = current_stock - ? WHERE id=?',
        [r.quantity, r.product_id]
      );
    }

    await conn.commit();
    res.status(201).json({ transaction_uid: uid, subtotal: +subtotal.toFixed(2), tax, total, payment_method });
  } catch (e) {
    await conn.rollback();
    next(e);
  } finally { conn.release(); }
};

exports.list = async (_req, res, next) => {
  try {
    const [rows] = await db.query(`
      SELECT t.*, COUNT(i.id) AS line_count
      FROM sales_transactions t
      LEFT JOIN sales_items i ON i.transaction_id=t.id
      GROUP BY t.id ORDER BY t.created_at DESC LIMIT 100
    `);
    res.json(rows);
  } catch (e) { next(e); }
};
