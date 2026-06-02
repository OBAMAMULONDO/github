const pool = require('../config/db');
exports.list = async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM notifications WHERE user_id=? ORDER BY id DESC', [req.user.id]);
  res.json(rows);
};
exports.markRead = async (req, res) => {
  await pool.query('UPDATE notifications SET is_read=TRUE WHERE id=? AND user_id=?', [req.params.id, req.user.id]);
  res.json({ ok: true });
};
