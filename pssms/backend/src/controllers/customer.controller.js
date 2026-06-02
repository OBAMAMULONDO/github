const pool = require('../config/db');
const { logAudit } = require('../utils/audit');
exports.list = async (_req, res) => {
  const [rows] = await pool.query('SELECT * FROM customers ORDER BY id DESC');
  res.json(rows);
};
exports.get = async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM customers WHERE id=?', [req.params.id]);
  res.json(rows[0] || null);
};
exports.create = async (req, res) => {
  const { full_name, email, phone, national_id, address, company, notes } = req.body;
  const [r] = await pool.query(
    'INSERT INTO customers (full_name,email,phone,national_id,address,company,notes,created_by) VALUES (?,?,?,?,?,?,?,?)',
    [full_name, email, phone, national_id, address, company, notes, req.user.id]);
  await logAudit({ userId: req.user.id, action: 'create_customer', entityType: 'customer', entityId: r.insertId, ip: req.ip });
  res.status(201).json({ id: r.insertId });
};
exports.update = async (req, res) => {
  const { full_name, email, phone, national_id, address, company, notes } = req.body;
  await pool.query('UPDATE customers SET full_name=?,email=?,phone=?,national_id=?,address=?,company=?,notes=? WHERE id=?',
    [full_name, email, phone, national_id, address, company, notes, req.params.id]);
  res.json({ updated: true });
};
exports.remove = async (req, res) => {
  await pool.query('DELETE FROM customers WHERE id=?', [req.params.id]);
  res.json({ deleted: true });
};
