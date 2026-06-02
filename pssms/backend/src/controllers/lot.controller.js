const pool = require('../config/db');
exports.list = async (_req, res) => { const [r] = await pool.query('SELECT * FROM parking_lots ORDER BY id'); res.json(r); };
exports.create = async (req, res) => {
  const { name, location, floors, description } = req.body;
  const [r] = await pool.query('INSERT INTO parking_lots (name,location,floors,description) VALUES (?,?,?,?)',
    [name, location, floors || 1, description]);
  res.status(201).json({ id: r.insertId });
};
exports.update = async (req, res) => {
  const { name, location, floors, description } = req.body;
  await pool.query('UPDATE parking_lots SET name=?,location=?,floors=?,description=? WHERE id=?',
    [name, location, floors, description, req.params.id]);
  res.json({ updated: true });
};
exports.remove = async (req, res) => { await pool.query('DELETE FROM parking_lots WHERE id=?', [req.params.id]); res.json({ deleted: true }); };
