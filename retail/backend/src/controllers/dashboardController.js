const db = require('../config/db');

exports.metrics = async (_req, res, next) => {
  try {
    const [[sales]] = await db.query(`
      SELECT COALESCE(SUM(total_amount),0) AS daily_sales,
             COUNT(*) AS txn_count
      FROM sales_transactions
      WHERE DATE(created_at) = CURDATE()
    `);

    const [[margin]] = await db.query(`
      SELECT
        COALESCE(SUM((si.unit_price - p.purchase_price) * si.quantity),0) AS profit,
        COALESCE(SUM(si.unit_price * si.quantity),0) AS revenue
      FROM sales_items si
      JOIN products p ON p.id = si.product_id
    `);

    const [[oos]] = await db.query('SELECT COUNT(*) AS oos FROM products WHERE current_stock = 0');

    const profitMargin = margin.revenue > 0
      ? +((margin.profit / margin.revenue) * 100).toFixed(2)
      : 0;

    res.json({
      daily_sales: Number(sales.daily_sales),
      transactions_today: sales.txn_count,
      total_profit: Number(margin.profit),
      total_revenue: Number(margin.revenue),
      profit_margin_pct: profitMargin,
      out_of_stock: oos.oos,
    });
  } catch (e) { next(e); }
};

exports.profitByProduct = async (_req, res, next) => {
  try {
    const [rows] = await db.query(`
      SELECT p.id, p.name, p.SKU,
        COALESCE(SUM(si.quantity),0) AS units_sold,
        COALESCE(SUM(si.unit_price * si.quantity),0) AS revenue,
        COALESCE(SUM((si.unit_price - p.purchase_price) * si.quantity),0) AS profit
      FROM products p
      LEFT JOIN sales_items si ON si.product_id = p.id
      GROUP BY p.id
      ORDER BY profit DESC
    `);
    res.json(rows.map(r => ({
      ...r,
      revenue: Number(r.revenue),
      profit: Number(r.profit),
      margin_pct: r.revenue > 0 ? +((r.profit / r.revenue) * 100).toFixed(2) : 0,
    })));
  } catch (e) { next(e); }
};
