const pool = require('../config/db');
const bcrypt = require('bcryptjs');
exports.list = async (_req, res) => { const [r] = await pool.query('SELECT id,full_name,email,phone,role,status,created_at FROM users ORDER BY id'); res.json(r); };
exports.create = async (req, res) => {
  const { full_name, email, phone, password, role } = req.body;
  const hash = await bcrypt.hash(password || 'Admin@123', 10);
  const [r] = await pool.query('INSERT INTO users (full_name,email,phone,password_hash,role) VALUES (?,?,?,?,?)',
    [full_name, email, phone, hash, role || 'sales_agent']);
  res.status(201).json({ id: r.insertId });
};
exports.setStatus = async (req, res) => {
  await pool.query('UPDATE users SET status=? WHERE id=?', [req.body.status, req.params.id]);
  res.json({ updated: true });
};
