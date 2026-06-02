const pool = require('../config/db');
const { logAudit } = require('../utils/audit');

exports.list = async (_req, res) => {
  const [rows] = await pool.query(`SELECT sa.*, s.code AS space_code, c.full_name AS customer_name, u.full_name AS agent_name
    FROM sales sa JOIN parking_spaces s ON s.id=sa.space_id JOIN customers c ON c.id=sa.customer_id
    LEFT JOIN users u ON u.id=sa.agent_id ORDER BY sa.id DESC`);
  res.json(rows);
};
exports.get = async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM sales WHERE id=?', [req.params.id]);
  const [ins] = await pool.query('SELECT * FROM installments WHERE sale_id=? ORDER BY due_date', [req.params.id]);
  const [pay] = await pool.query('SELECT * FROM payments WHERE sale_id=? ORDER BY paid_at', [req.params.id]);
  res.json({ sale: rows[0] || null, installments: ins, payments: pay });
};
exports.create = async (req, res) => {
  const { space_id, customer_id, total_price, payment_plan, installments } = req.body;
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [r] = await conn.query(
      'INSERT INTO sales (space_id,customer_id,agent_id,total_price,payment_plan,status) VALUES (?,?,?,?,?,?)',
      [space_id, customer_id, req.user.id, total_price, payment_plan || 'full', 'active']);
    const saleId = r.insertId;
    await conn.query("UPDATE parking_spaces SET status='sold' WHERE id=?", [space_id]);
    await conn.query("UPDATE reservations SET status='converted' WHERE space_id=? AND status='active'", [space_id]);
    if (payment_plan === 'installment' && Array.isArray(installments)) {
      for (const i of installments)
        await conn.query('INSERT INTO installments (sale_id,due_date,amount) VALUES (?,?,?)', [saleId, i.due_date, i.amount]);
    }
    const contractNo = 'CN-' + Date.now();
    await conn.query('INSERT INTO contracts (sale_id,contract_no) VALUES (?,?)', [saleId, contractNo]);
    await conn.commit();
    await logAudit({ userId: req.user.id, action: 'create_sale', entityType: 'sale', entityId: saleId, ip: req.ip });
    res.status(201).json({ id: saleId, contract_no: contractNo });
  } catch (e) { await conn.rollback(); res.status(500).json({ message: e.message }); }
  finally { conn.release(); }
};
