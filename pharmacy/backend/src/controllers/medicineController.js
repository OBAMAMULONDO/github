const pool = require('../config/db');

exports.list = async (_req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM medicines ORDER BY brand_name');
    res.json(rows);
  } catch (e) { next(e); }
};

exports.get = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM medicines WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Medicine not found' });
    res.json(rows[0]);
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const { brand_name, generic_name, category, dosage_form } = req.body;
    if (!brand_name || !generic_name || !category || !dosage_form)
      return res.status(400).json({ error: 'All fields required' });
    const [r] = await pool.query(
      'INSERT INTO medicines (brand_name, generic_name, category, dosage_form) VALUES (?, ?, ?, ?)',
      [brand_name, generic_name, category, dosage_form]
    );
    res.status(201).json({ id: r.insertId });
  } catch (e) { next(e); }
};

exports.update = async (req, res, next) => {
  try {
    const { brand_name, generic_name, category, dosage_form } = req.body;
    await pool.query(
      'UPDATE medicines SET brand_name=?, generic_name=?, category=?, dosage_form=? WHERE id=?',
      [brand_name, generic_name, category, dosage_form, req.params.id]
    );
    res.json({ ok: true });
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    await pool.query('DELETE FROM medicines WHERE id = ?', [req.params.id]);
    res.json({ ok: true });
  } catch (e) { next(e); }
};
