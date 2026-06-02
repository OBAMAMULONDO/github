const db = require('../config/db');
exports.summary = async (_req, res) => {
  const q = async (sql) => (await db.query(sql))[0];
  const [total] = await q('SELECT COUNT(*) c FROM assets');
  const byStatus = await q('SELECT status, COUNT(*) c FROM assets GROUP BY status');
  const byCategory = await q('SELECT c.name, COUNT(a.id) c FROM asset_categories c LEFT JOIN assets a ON a.category_id=c.id GROUP BY c.id');
  const byDept = await q('SELECT d.name, COUNT(a.id) c FROM departments d LEFT JOIN assets a ON a.department_id=d.id GROUP BY d.id');
  const byLoc = await q('SELECT l.name, COUNT(a.id) c FROM locations l LEFT JOIN assets a ON a.location_id=l.id GROUP BY l.id');
  const recentScans = await q('SELECT s.*, a.asset_name FROM barcode_scans s LEFT JOIN assets a ON a.id=s.asset_id ORDER BY scan_time DESC LIMIT 10');
  const monthly = await q("SELECT DATE_FORMAT(created_at,'%Y-%m') m, COUNT(*) c FROM assets GROUP BY m ORDER BY m DESC LIMIT 12");
  res.json({ total: total[0].c, byStatus, byCategory, byDept, byLoc, recentScans, monthly });
};
