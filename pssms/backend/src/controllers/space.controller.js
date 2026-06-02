const pool = require('../config/db');
const QRCode = require('qrcode');
const { logAudit } = require('../utils/audit');

exports.list = async (req, res) => {
  const { lot_id, status, category } = req.query;
  let sql = 'SELECT * FROM parking_spaces WHERE 1=1'; const p = [];
  if (lot_id) { sql += ' AND lot_id=?'; p.push(lot_id); }
  if (status) { sql += ' AND status=?'; p.push(status); }
  if (category) { sql += ' AND category=?'; p.push(category); }
  sql += ' ORDER BY code';
  const [rows] = await pool.query(sql, p);
  res.json(rows);
};
exports.get = async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM parking_spaces WHERE id=?', [req.params.id]);
  res.json(rows[0] || null);
};
exports.create = async (req, res) => {
  const { lot_id, code, floor, category, price, pos_x, pos_y } = req.body;
  const token = 'qr_' + Math.random().toString(36).slice(2, 12);
  const [r] = await pool.query(
    'INSERT INTO parking_spaces (lot_id,code,floor,category,price,pos_x,pos_y,qr_token) VALUES (?,?,?,?,?,?,?,?)',
    [lot_id, code, floor || 1, category || 'standard', price || 0, pos_x || 0, pos_y || 0, token]);
  await logAudit({ userId: req.user.id, action: 'create_space', entityType: 'space', entityId: r.insertId, ip: req.ip });
  res.status(201).json({ id: r.insertId, qr_token: token });
};
exports.update = async (req, res) => {
  const { code, floor, category, status, price, pos_x, pos_y } = req.body;
  await pool.query('UPDATE parking_spaces SET code=?,floor=?,category=?,status=?,price=?,pos_x=?,pos_y=? WHERE id=?',
    [code, floor, category, status, price, pos_x, pos_y, req.params.id]);
  res.json({ updated: true });
};
exports.remove = async (req, res) => { await pool.query('DELETE FROM parking_spaces WHERE id=?', [req.params.id]); res.json({ deleted: true }); };
exports.qrcode = async (req, res) => {
  const [rows] = await pool.query('SELECT code,qr_token FROM parking_spaces WHERE id=?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ message: 'Not found' });
  const dataUrl = await QRCode.toDataURL(JSON.stringify({ id: req.params.id, ...rows[0] }));
  res.json({ qr: dataUrl });
};
