const r = require('express').Router();
const db = require('../config/db');
const { authenticate, authorize } = require('../middleware/auth');
r.get('/', authenticate, authorize('admin'), async (_req, res) => {
  const [rows] = await db.query(
    `SELECT a.*, u.email FROM audit_logs a
     LEFT JOIN users u ON u.id=a.user_id
     ORDER BY a.created_at DESC LIMIT 500`);
  res.json(rows);
});
module.exports = r;
