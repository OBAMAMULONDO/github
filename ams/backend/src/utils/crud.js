const db = require('../config/db');
exports.makeCrud = (table, columns) => ({
  list: async (_req, res) => {
    const [rows] = await db.query(`SELECT * FROM \`${table}\` ORDER BY id DESC`);
    res.json(rows);
  },
  get: async (req, res) => {
    const [rows] = await db.query(`SELECT * FROM \`${table}\` WHERE id=?`, [req.params.id]);
    if (!rows[0]) return res.status(404).json({ message: 'Not found' });
    res.json(rows[0]);
  },
  create: async (req, res) => {
    const data = {};
    columns.forEach(c => { if (req.body[c] !== undefined) data[c] = req.body[c]; });
    const keys = Object.keys(data);
    const placeholders = keys.map(() => '?').join(',');
    const [r] = await db.query(`INSERT INTO \`${table}\` (${keys.map(k=>`\`${k}\``).join(',')}) VALUES (${placeholders})`, Object.values(data));
    res.status(201).json({ id: r.insertId, ...data });
  },
  update: async (req, res) => {
    const data = {};
    columns.forEach(c => { if (req.body[c] !== undefined) data[c] = req.body[c]; });
    const keys = Object.keys(data);
    if (!keys.length) return res.json({ ok: true });
    const set = keys.map(k => `\`${k}\`=?`).join(',');
    await db.query(`UPDATE \`${table}\` SET ${set} WHERE id=?`, [...Object.values(data), req.params.id]);
    res.json({ ok: true });
  },
  remove: async (req, res) => {
    await db.query(`DELETE FROM \`${table}\` WHERE id=?`, [req.params.id]);
    res.json({ ok: true });
  }
});
