const pool = require('../config/db');

exports.summary = async (_req, res, next) => {
  try {
    const [rows] = await pool.query(`
      SELECT status, COUNT(*) AS count
      FROM expiry_alerts
      GROUP BY status
    `);
    const summary = { GOOD: 0, NEAR_EXPIRY: 0, EXPIRED: 0 };
    rows.forEach(r => { summary[r.status] = r.count; });
    res.json(summary);
  } catch (e) { next(e); }
};
