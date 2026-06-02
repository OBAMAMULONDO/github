const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const { logAudit } = require('../utils/audit');

const sign = (u) => jwt.sign(
  { id: u.id, role: u.role, email: u.email },
  process.env.JWT_SECRET,
  { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
);

exports.register = async (req, res) => {
  const { name, email, password, role = 'customer', phone } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' });
  const hash = await bcrypt.hash(password, 10);
  try {
    const [r] = await db.query(
      'INSERT INTO users (name, email, password_hash, role, phone) VALUES (?,?,?,?,?)',
      [name, email, hash, role, phone || null]
    );
    const user = { id: r.insertId, name, email, role };
    await logAudit(user.id, 'USER_REGISTER', email);
    res.json({ token: sign(user), user });
  } catch (e) {
    res.status(400).json({ error: e.code === 'ER_DUP_ENTRY' ? 'Email exists' : e.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const [rows] = await db.query('SELECT * FROM users WHERE email=?', [email]);
  const u = rows[0];
  if (!u || !(await bcrypt.compare(password, u.password_hash))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  await logAudit(u.id, 'USER_LOGIN', email);
  res.json({
    token: sign(u),
    user: { id: u.id, name: u.name, email: u.email, role: u.role },
  });
};

exports.me = async (req, res) => {
  const [rows] = await db.query(
    'SELECT id, name, email, role, phone FROM users WHERE id=?', [req.user.id]
  );
  res.json(rows[0]);
};
