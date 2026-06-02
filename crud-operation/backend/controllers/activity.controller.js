const pool = require('../config/db');

exports.list = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, parseInt(req.query.limit) || 20);
    const offset = (page - 1) * limit;
    const dateFrom = req.query.dateFrom || null;
    const dateTo = req.query.dateTo || null;

    const where = [];
    const params = [];
    if (dateFrom) { where.push('a.created_at >= ?'); params.push(dateFrom + ' 00:00:00'); }
    if (dateTo) { where.push('a.created_at <= ?'); params.push(dateTo + ' 23:59:59'); }
    const whereSql = where.length ? ` WHERE ${where.join(' AND ')}` : '';

    const [rows] = await pool.query(
      `SELECT a.*, u.name AS user_name
         FROM activities a LEFT JOIN users u ON u.id = a.user_id
        ${whereSql}
         ORDER BY a.id DESC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );
    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total FROM activities a${whereSql}`,
      params
    );
    res.json({ data: rows, total, page, limit, pages: Math.ceil(total / limit) });
  } catch (e) { next(e); }
};
