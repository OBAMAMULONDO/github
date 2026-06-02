const pool = require('../config/db');
exports.list = async (_req, res) => {
  const [rows] = await pool.query('SELECT c.*, s.total_price FROM contracts c JOIN sales s ON s.id=c.sale_id ORDER BY c.id DESC');
  res.json(rows);
};
exports.sign = async (req, res) => {
  await pool.query("UPDATE contracts SET signed=TRUE, signed_at=NOW() WHERE id=?", [req.params.id]);
  res.json({ signed: true });
};
