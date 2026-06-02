const pool = require('../config/db');

exports.stats = async (_req, res, next) => {
  try {
    const [[{ totalUsers }]]  = await pool.query("SELECT COUNT(*) AS totalUsers FROM users WHERE deleted_at IS NULL");
    const [[{ activeUsers }]] = await pool.query("SELECT COUNT(*) AS activeUsers FROM users WHERE status='active' AND deleted_at IS NULL");
    const [[{ totalRoles }]]  = await pool.query("SELECT COUNT(*) AS totalRoles FROM roles");
    const [[{ totalActivities }]] = await pool.query("SELECT COUNT(*) AS totalActivities FROM activities");

    const [chart] = await pool.query(
      `SELECT DATE(created_at) AS day, COUNT(*) AS count
         FROM users
        WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)
        GROUP BY DATE(created_at) ORDER BY day`
    );
    res.json({ totalUsers, activeUsers, totalRoles, totalActivities, chart });
  } catch (e) { next(e); }
};

exports.activities = async (_req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT a.id, a.action, a.entity, a.entity_id, a.created_at,
              u.id AS user_id, u.name AS user_name
         FROM activities a LEFT JOIN users u ON u.id = a.user_id
        ORDER BY a.id DESC LIMIT 10`
    );
    res.json({ data: rows });
  } catch (e) { next(e); }
};
