const pool = require('../config/db');
exports.list = async (req, res) => {
  const { sale_id } = req.query;
  let sql = 'SELECT * FROM payments'; const p = [];
  if (sale_id) { sql += ' WHERE sale_id=?'; p.push(sale_id); }
  sql += ' ORDER BY paid_at DESC';
  const [rows] = await pool.query(sql, p);
  res.json(rows);
};
exports.create = async (req, res) => {
  const { sale_id, installment_id, amount, method, reference } = req.body;
  const [r] = await pool.query(
    'INSERT INTO payments (sale_id,installment_id,amount,method,reference,recorded_by) VALUES (?,?,?,?,?,?)',
    [sale_id, installment_id || null, amount, method || 'cash', reference, req.user.id]);
  if (installment_id) await pool.query("UPDATE installments SET status='paid',paid_at=NOW() WHERE id=?", [installment_id]);
  res.status(201).json({ id: r.insertId });
};
