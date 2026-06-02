const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const { logAudit } = require('../utils/audit');

function sign(user) {
  return jwt.sign({ id: user.id, role: user.role, name: user.full_name },
    process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES || '7d' });
}

exports.register = async (req, res) => {
  const { full_name, email, phone, password, role } = req.body;
  if (!full_name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
  const [exists] = await pool.query('SELECT id FROM users WHERE email=?', [email]);
  if (exists.length) return res.status(409).json({ message: 'Email already registered' });
  const hash = await bcrypt.hash(password, 10);
  const safeRole = ['customer'].includes(role) ? role : 'customer';
  const [r] = await pool.query(
    'INSERT INTO users (full_name,email,phone,password_hash,role) VALUES (?,?,?,?,?)',
    [full_name, email, phone || null, hash, safeRole]);
  const user = { id: r.insertId, full_name, email, role: safeRole };
  await logAudit({ userId: user.id, action: 'register', entityType: 'user', entityId: user.id, ip: req.ip });
  res.status(201).json({ token: sign(user), user });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const [rows] = await pool.query('SELECT * FROM users WHERE email=?', [email]);
  if (!rows.length) return res.status(401).json({ message: 'Invalid credentials' });
  const user = rows[0];
  if (user.status !== 'active') return res.status(403).json({ message: 'Account suspended' });
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
  await logAudit({ userId: user.id, action: 'login', entityType: 'user', entityId: user.id, ip: req.ip });
  res.json({ token: sign(user), user: { id: user.id, full_name: user.full_name, email: user.email, role: user.role } });
};

exports.me = async (req, res) => {
  const [rows] = await pool.query('SELECT id,full_name,email,phone,role,status FROM users WHERE id=?', [req.user.id]);
  res.json(rows[0] || null);
};
