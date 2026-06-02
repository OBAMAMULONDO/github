const pool = require('../config/db');
exports.list = async (_req, res) => {
  const [rows] = await pool.query(`SELECT a.*, u.full_name FROM audit_logs a LEFT JOIN users u ON u.id=a.user_id ORDER BY a.id DESC LIMIT 500`);
  res.json(rows);
};
