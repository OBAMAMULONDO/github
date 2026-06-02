const pool = require('../config/db');
const { recalcAlerts } = require('../jobs/expiryJob');

const NEAR = Number(process.env.NEAR_EXPIRY_DAYS || 90);

const BASE_SELECT = `
  SELECT b.id, b.medicine_id, b.batch_number, b.quantity,
         b.manufacturing_date, b.expiry_date, b.supplier_id,
         m.brand_name, m.generic_name, m.category, m.dosage_form,
         DATEDIFF(b.expiry_date, CURDATE()) AS days_remaining,
         CASE
           WHEN DATEDIFF(b.expiry_date, CURDATE()) < 0 THEN 'EXPIRED'
           WHEN DATEDIFF(b.expiry_date, CURDATE()) <= ${NEAR} THEN 'NEAR_EXPIRY'
           ELSE 'GOOD'
         END AS status
  FROM batches b
  JOIN medicines m ON m.id = b.medicine_id
`;

exports.list = async (req, res, next) => {
  try {
    const { search, status } = req.query;
    const where = [];
    const params = [];

    if (search) {
      where.push('(m.generic_name LIKE ? OR m.brand_name LIKE ? OR b.batch_number LIKE ?)');
      const like = `%${search}%`;
      params.push(like, like, like);
    }

    let sql = BASE_SELECT;
    if (where.length) sql += ' WHERE ' + where.join(' AND ');
    sql += ' ORDER BY b.expiry_date ASC';

    let [rows] = await pool.query(sql, params);
    if (status) rows = rows.filter(r => r.status === status);
    res.json(rows);
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  const conn = await pool.getConnection();
  try {
    const { medicine_id, batch_number, quantity, manufacturing_date, expiry_date, supplier_id } = req.body;
    if (!medicine_id || !batch_number || !manufacturing_date || !expiry_date)
      return res.status(400).json({ error: 'Required fields missing' });

    await conn.beginTransaction();
    const [r] = await conn.query(
      `INSERT INTO batches
       (medicine_id, batch_number, quantity, manufacturing_date, expiry_date, supplier_id)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [medicine_id, batch_number, quantity || 0, manufacturing_date, expiry_date, supplier_id || null]
    );

    const days = Math.floor((new Date(expiry_date) - new Date()) / 86400000);
    const status = days < 0 ? 'EXPIRED' : days <= NEAR ? 'NEAR_EXPIRY' : 'GOOD';
    await conn.query(
      `INSERT INTO expiry_alerts (batch_id, status, days_remaining) VALUES (?, ?, ?)`,
      [r.insertId, status, days]
    );

    await conn.commit();
    res.status(201).json({ id: r.insertId, status, days_remaining: days });
  } catch (e) {
    await conn.rollback();
    next(e);
  } finally {
    conn.release();
  }
};

exports.remove = async (req, res, next) => {
  try {
    await pool.query('DELETE FROM batches WHERE id = ?', [req.params.id]);
    res.json({ ok: true });
  } catch (e) { next(e); }
};

exports.recalc = async (_req, res, next) => {
  try { res.json(await recalcAlerts()); } catch (e) { next(e); }
};
