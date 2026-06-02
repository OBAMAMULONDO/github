const pool = require('../config/db');
exports.list = async (_req, res) => {
  const [rows] = await pool.query(`SELECT r.*, s.code AS space_code, c.full_name AS customer_name
    FROM reservations r JOIN parking_spaces s ON s.id=r.space_id JOIN customers c ON c.id=r.customer_id ORDER BY r.id DESC`);
  res.json(rows);
};
exports.create = async (req, res) => {
  const { space_id, customer_id, reserved_until } = req.body;
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [r] = await conn.query('INSERT INTO reservations (space_id,customer_id,agent_id,reserved_until) VALUES (?,?,?,?)',
      [space_id, customer_id, req.user.id, reserved_until || null]);
    await conn.query("UPDATE parking_spaces SET status='reserved' WHERE id=?", [space_id]);
    await conn.commit();
    res.status(201).json({ id: r.insertId });
  } catch (e) { await conn.rollback(); res.status(500).json({ message: e.message }); }
  finally { conn.release(); }
};
exports.cancel = async (req, res) => {
  const [rows] = await pool.query('SELECT space_id FROM reservations WHERE id=?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ message: 'Not found' });
  await pool.query("UPDATE reservations SET status='cancelled' WHERE id=?", [req.params.id]);
  await pool.query("UPDATE parking_spaces SET status='available' WHERE id=?", [rows[0].space_id]);
  res.json({ cancelled: true });
};
