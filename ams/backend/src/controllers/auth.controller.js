const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const audit = require('../utils/audit');

const sign = (user) => ({
  access: jwt.sign({ id: user.id, role: user.role, email: user.email }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES }),
  refresh: jwt.sign({ id: user.id }, process.env.JWT_REFRESH_SECRET, { expiresIn: process.env.JWT_REFRESH_EXPIRES })
});

exports.register = async (req, res) => {
  const { full_name, email, password, role = 'employee' } = req.body;
  const hash = await bcrypt.hash(password, 10);
  try {
    const [r] = await db.query('INSERT INTO users (full_name,email,password,role) VALUES (?,?,?,?)', [full_name, email, hash, role]);
    audit.log(r.insertId, 'register', `User ${email} registered`);
    res.status(201).json({ id: r.insertId, email });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const [rows] = await db.query('SELECT * FROM users WHERE email=? AND status="active"', [email]);
  const user = rows[0];
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
  const tokens = sign(user);
  audit.log(user.id, 'login', `User ${email} logged in`);
  res.json({ user: { id: user.id, full_name: user.full_name, email: user.email, role: user.role }, ...tokens });
};

exports.refresh = (req, res) => {
  const { token } = req.body;
  try {
    const d = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    const access = jwt.sign({ id: d.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES });
    res.json({ access });
  } catch {
    res.status(401).json({ message: 'Invalid refresh token' });
  }
};

exports.me = async (req, res) => {
  const [rows] = await db.query('SELECT id,full_name,email,role,status FROM users WHERE id=?', [req.user.id]);
  res.json(rows[0]);
};

exports.logout = (req, res) => {
  audit.log(req.user?.id, 'logout', 'User logged out');
  res.json({ ok: true });
};

exports.forgotPassword = async (req, res) => {
  const { email } = req.body;
  const token = require('crypto').randomBytes(20).toString('hex');
  await db.query('UPDATE users SET reset_token=?, reset_expires=DATE_ADD(NOW(), INTERVAL 1 HOUR) WHERE email=?', [token, email]);
  res.json({ ok: true, resetToken: token });
};

exports.resetPassword = async (req, res) => {
  const { token, password } = req.body;
  const hash = await bcrypt.hash(password, 10);
  const [r] = await db.query('UPDATE users SET password=?, reset_token=NULL, reset_expires=NULL WHERE reset_token=? AND reset_expires>NOW()', [hash, token]);
  if (!r.affectedRows) return res.status(400).json({ message: 'Invalid or expired token' });
  res.json({ ok: true });
};
