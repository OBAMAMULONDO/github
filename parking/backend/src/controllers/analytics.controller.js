const db = require('../config/db');

exports.dashboard = async (_req, res) => {
  const [[slots]] = await db.query(`
    SELECT
      SUM(status='available') AS available,
      SUM(status='occupied')  AS occupied,
      SUM(status='reserved')  AS reserved,
      COUNT(*)                AS total
    FROM parking_slots`);
  const [[active]] = await db.query(
    `SELECT COUNT(*) AS active FROM reservations WHERE status IN ('reserved','active')`);
  const [[rev]] = await db.query(
    `SELECT COALESCE(SUM(fee),0) AS revenue FROM reservations WHERE status='completed'`);
  res.json({ slots, activeReservations: active.active, revenue: rev.revenue });
};

exports.revenue = async (_req, res) => {
  const [rows] = await db.query(`
    SELECT DATE(checked_out_at) AS day, SUM(fee) AS revenue
    FROM reservations WHERE status='completed' AND checked_out_at IS NOT NULL
    GROUP BY DATE(checked_out_at) ORDER BY day DESC LIMIT 30`);
  res.json(rows);
};

exports.traffic = async (_req, res) => {
  const [rows] = await db.query(`
    SELECT DATE(created_at) AS day, COUNT(*) AS reservations
    FROM reservations GROUP BY DATE(created_at)
    ORDER BY day DESC LIMIT 30`);
  res.json(rows);
};
