const db = require('../config/db');
const audit = require('../utils/audit');

const FIELDS = ['asset_tag','barcode_number','asset_name','description','category_id','location_id','department_id','assigned_to','purchase_date','purchase_cost','warranty_expiry','status','condition','image'];

exports.list = async (req, res) => {
  const { q, status, category_id, department_id, location_id, from, to } = req.query;
  const where = []; const params = [];
  if (q) { where.push('(asset_name LIKE ? OR asset_tag LIKE ? OR barcode_number LIKE ?)'); params.push(`%${q}%`,`%${q}%`,`%${q}%`); }
  if (status) { where.push('status=?'); params.push(status); }
  if (category_id) { where.push('category_id=?'); params.push(category_id); }
  if (department_id) { where.push('department_id=?'); params.push(department_id); }
  if (location_id) { where.push('location_id=?'); params.push(location_id); }
  if (from) { where.push('purchase_date>=?'); params.push(from); }
  if (to) { where.push('purchase_date<=?'); params.push(to); }
  const sql = `SELECT a.*, c.name AS category_name, l.name AS location_name, d.name AS department_name
               FROM assets a
               LEFT JOIN asset_categories c ON c.id=a.category_id
               LEFT JOIN locations l ON l.id=a.location_id
               LEFT JOIN departments d ON d.id=a.department_id
               ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
               ORDER BY a.id DESC`;
  const [rows] = await db.query(sql, params);
  res.json(rows);
};

exports.get = async (req, res) => {
  const [rows] = await db.query('SELECT * FROM assets WHERE id=?', [req.params.id]);
  if (!rows[0]) return res.status(404).json({ message: 'Not found' });
  res.json(rows[0]);
};

exports.getByBarcode = async (req, res) => {
  const [rows] = await db.query('SELECT * FROM assets WHERE barcode_number=?', [req.params.barcode]);
  if (!rows[0]) return res.status(404).json({ message: 'Not found' });
  res.json(rows[0]);
};

exports.create = async (req, res) => {
  const data = {};
  FIELDS.forEach(f => { if (req.body[f] !== undefined) data[f] = req.body[f]; });
  if (req.file) data.image = req.file.filename;
  if (!data.barcode_number) data.barcode_number = 'BC' + Date.now();
  if (!data.asset_tag) data.asset_tag = 'AST-' + Date.now();
  const keys = Object.keys(data);
  const [r] = await db.query(`INSERT INTO assets (${keys.map(k=>`\`${k}\``).join(',')}) VALUES (${keys.map(()=>'?').join(',')})`, Object.values(data));
  audit.log(req.user.id, 'asset.create', `Asset ${data.asset_tag} created`);
  res.status(201).json({ id: r.insertId, ...data });
};

exports.update = async (req, res) => {
  const data = {};
  FIELDS.forEach(f => { if (req.body[f] !== undefined) data[f] = req.body[f]; });
  if (req.file) data.image = req.file.filename;
  const keys = Object.keys(data);
  if (!keys.length) return res.json({ ok: true });
  const set = keys.map(k => `\`${k}\`=?`).join(',');
  await db.query(`UPDATE assets SET ${set} WHERE id=?`, [...Object.values(data), req.params.id]);
  audit.log(req.user.id, 'asset.update', `Asset ${req.params.id} updated`);
  res.json({ ok: true });
};

exports.remove = async (req, res) => {
  await db.query('DELETE FROM assets WHERE id=?', [req.params.id]);
  audit.log(req.user.id, 'asset.delete', `Asset ${req.params.id} deleted`);
  res.json({ ok: true });
};

exports.bulkImport = async (req, res) => {
  const { assets } = req.body;
  if (!Array.isArray(assets)) return res.status(400).json({ message: 'assets[] required' });
  let count = 0;
  for (const a of assets) {
    const data = {};
    FIELDS.forEach(f => { if (a[f] !== undefined) data[f] = a[f]; });
    if (!data.barcode_number) data.barcode_number = 'BC' + Date.now() + count;
    if (!data.asset_tag) data.asset_tag = 'AST-' + Date.now() + count;
    const keys = Object.keys(data);
    try {
      await db.query(`INSERT INTO assets (${keys.map(k=>`\`${k}\``).join(',')}) VALUES (${keys.map(()=>'?').join(',')})`, Object.values(data));
      count++;
    } catch {}
  }
  res.json({ inserted: count });
};

exports.export = async (_req, res) => {
  const [rows] = await db.query('SELECT * FROM assets');
  const header = Object.keys(rows[0] || { id:'' }).join(',');
  const csv = [header, ...rows.map(r => Object.values(r).map(v => `"${(v ?? '').toString().replace(/"/g,'""')}"`).join(','))].join('\n');
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=assets.csv');
  res.send(csv);
};
