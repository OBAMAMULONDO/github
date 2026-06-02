const pool = require('../config/db');
exports.stats = async (_req, res) => {
  const [[totals]] = await pool.query(`SELECT
    COUNT(*) AS total_spaces,
    SUM(status='available') AS available,
    SUM(status='reserved') AS reserved,
    SUM(status='sold') AS sold FROM parking_spaces`);
  const [[rev]] = await pool.query('SELECT COALESCE(SUM(amount),0) AS revenue FROM payments');
  const [monthly] = await pool.query(`SELECT DATE_FORMAT(sold_at,'%Y-%m') AS month, COUNT(*) AS sales, COALESCE(SUM(total_price),0) AS value
    FROM sales WHERE status<>'cancelled' GROUP BY month ORDER BY month DESC LIMIT 12`);
  const [byCat] = await pool.query(`SELECT category, COUNT(*) AS count, SUM(status='sold') AS sold FROM parking_spaces GROUP BY category`);
  const [agents] = await pool.query(`SELECT u.full_name AS agent, COUNT(sa.id) AS sales, COALESCE(SUM(sa.total_price),0) AS value
    FROM sales sa JOIN users u ON u.id=sa.agent_id GROUP BY sa.agent_id ORDER BY value DESC`);
  res.json({
    total_spaces: Number(totals.total_spaces) || 0,
    available: Number(totals.available) || 0,
    reserved: Number(totals.reserved) || 0,
    sold: Number(totals.sold) || 0,
    revenue: Number(rev.revenue) || 0,
    occupancy: totals.total_spaces ? Math.round((Number(totals.sold) + Number(totals.reserved)) / totals.total_spaces * 100) : 0,
    monthly: monthly.reverse(),
    by_category: byCat,
    agent_performance: agents,
  });
};
