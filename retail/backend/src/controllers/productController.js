const db = require('../config/db');

exports.list = async (_req, res, next) => {
  try {
    const [rows] = await db.query('SELECT * FROM products ORDER BY name');
    res.json(rows);
  } catch (e) { next(e); }
};

exports.search = async (req, res, next) => {
  try {
    const q = `%${(req.query.q || '').trim()}%`;
    const [rows] = await db.query(
      `SELECT * FROM products
       WHERE name LIKE ? OR SKU LIKE ? OR barcode LIKE ?
       ORDER BY name LIMIT 50`,
      [q, q, q]
    );
    res.json(rows);
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const { name, SKU, barcode, purchase_price, retail_price, current_stock } = req.body;
    if (!name || !SKU) return res.status(400).json({ error: 'name and SKU required' });
    const [r] = await db.query(
      `INSERT INTO products (name, SKU, barcode, purchase_price, retail_price, current_stock)
       VALUES (?,?,?,?,?,?)`,
      [name, SKU, barcode || null, purchase_price || 0, retail_price || 0, current_stock || 0]
    );
    res.status(201).json({ id: r.insertId });
  } catch (e) { next(e); }
};

exports.update = async (req, res, next) => {
  try {
    const { name, SKU, barcode, purchase_price, retail_price, current_stock } = req.body;
    await db.query(
      `UPDATE products SET name=?, SKU=?, barcode=?, purchase_price=?, retail_price=?, current_stock=? WHERE id=?`,
      [name, SKU, barcode, purchase_price, retail_price, current_stock, req.params.id]
    );
    res.json({ updated: true });
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    await db.query('DELETE FROM products WHERE id=?', [req.params.id]);
    res.json({ deleted: true });
  } catch (e) { next(e); }
};
