const db = require('../config/db');
exports.list = async (req, res) => {
  const [rows] = await db.query('SELECT * FROM vehicles WHERE user_id=?', [req.user.id]);
  res.json(rows);
};
exports.create = async (req, res) => {
  const { plate, make, model, color } = req.body;
  const [r] = await db.query(
    'INSERT INTO vehicles (user_id, plate, make, model, color) VALUES (?,?,?,?,?)',
    [req.user.id, plate, make, model, color]
  );
  res.json({ id: r.insertId });
};
exports.remove = async (req, res) => {
  await db.query('DELETE FROM vehicles WHERE id=? AND user_id=?', [req.params.id, req.user.id]);
  res.json({ ok: true });
};
