const pool = require('../config/db');
exports.list = async (_req, res) => { const [r] = await pool.query('SELECT * FROM ownership_transfers ORDER BY id DESC'); res.json(r); };
exports.create = async (req, res) => {
  const { space_id, from_customer, to_customer, transfer_fee } = req.body;
  const [r] = await pool.query('INSERT INTO ownership_transfers (space_id,from_customer,to_customer,transfer_fee) VALUES (?,?,?,?)',
    [space_id, from_customer, to_customer, transfer_fee || 0]);
  res.status(201).json({ id: r.insertId });
};
exports.complete = async (req, res) => {
  await pool.query("UPDATE ownership_transfers SET status='completed' WHERE id=?", [req.params.id]);
  res.json({ completed: true });
};
