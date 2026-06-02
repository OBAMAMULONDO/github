const db = require('../config/db');
const { getIO } = require('../sockets');
const { logAudit } = require('../utils/audit');

exports.list = async (req, res) => {
  const { status, type, floor, q } = req.query;
  const where = []; const args = [];
  if (status) { where.push('status=?'); args.push(status); }
  if (type)   { where.push('type=?');   args.push(type); }
  if (floor)  { where.push('floor=?');  args.push(floor); }
  if (q)      { where.push('code LIKE ?'); args.push(`%${q}%`); }
  const sql = `SELECT * FROM parking_slots ${where.length?'WHERE '+where.join(' AND '):''} ORDER BY floor, code`;
  const [rows] = await db.query(sql, args);
  res.json(rows);
};

exports.get = async (req, res) => {
  const [rows] = await db.query('SELECT * FROM parking_slots WHERE id=?', [req.params.id]);
  if (!rows[0]) return res.status(404).json({ error: 'Not found' });
  res.json(rows[0]);
};

exports.create = async (req, res) => {
  const { code, floor = 1, type = 'standard' } = req.body;
  const [r] = await db.query(
    'INSERT INTO parking_slots (code, floor, type, status) VALUES (?,?,?,?)',
    [code, floor, type, 'available']
  );
  const slot = { id: r.insertId, code, floor, type, status: 'available' };
  getIO()?.emit('slot:created', slot);
  await logAudit(req.user.id, 'SLOT_CREATE', code);
  res.json(slot);
};

exports.update = async (req, res) => {
  const { code, floor, type, status } = req.body;
  await db.query(
    'UPDATE parking_slots SET code=COALESCE(?,code), floor=COALESCE(?,floor), type=COALESCE(?,type), status=COALESCE(?,status) WHERE id=?',
    [code, floor, type, status, req.params.id]
  );
  getIO()?.emit('slot:update', { slotId: +req.params.id, status });
  await logAudit(req.user.id, 'SLOT_UPDATE', `#${req.params.id}`);
  res.json({ ok: true });
};

exports.remove = async (req, res) => {
  await db.query('DELETE FROM parking_slots WHERE id=?', [req.params.id]);
  getIO()?.emit('slot:deleted', { slotId: +req.params.id });
  await logAudit(req.user.id, 'SLOT_DELETE', `#${req.params.id}`);
  res.json({ ok: true });
};

exports.occupy = async (req, res) => {
  await db.query("UPDATE parking_slots SET status='occupied' WHERE id=?", [req.params.id]);
  getIO()?.emit('slot:update', { slotId: +req.params.id, status: 'occupied' });
  res.json({ ok: true });
};

exports.release = async (req, res) => {
  await db.query("UPDATE parking_slots SET status='available' WHERE id=?", [req.params.id]);
  getIO()?.emit('slot:update', { slotId: +req.params.id, status: 'available' });
  res.json({ ok: true });
};
