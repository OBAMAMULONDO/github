const jwt = require('jsonwebtoken');
const User = require('../models/User');

const sign = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

exports.register = async (req, res) => {
  const { name, email, password, phone } = req.body;
  if (await User.findOne({ email })) return res.status(400).json({ message: 'Email already in use' });
  const user = await User.create({ name, email, password, phone });
  res.status(201).json({ token: sign(user._id), user: sanitize(user) });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.matchPassword(password)))
    return res.status(401).json({ message: 'Invalid credentials' });
  res.json({ token: sign(user._id), user: sanitize(user) });
};

exports.me = (req, res) => res.json(sanitize(req.user));

function sanitize(u) {
  return { id: u._id, name: u.name, email: u.email, role: u.role, phone: u.phone, avatar: u.avatar };
}
