const db = require('../config/db');
const QRCode = require('qrcode');
const { v4: uuid } = require('uuid');
const { getIO } = require('../sockets');
const { logAudit } = require('../utils/audit');
const { calculateFee } = require('../utils/fees');
const { sendEmail } = require('../utils/notifier');

exports.myHistory = async (req, res) => {
  const [rows] = await db.query(
    `SELECT r.*, s.code AS slot_code, v.plate
     FROM reservations r
     JOIN parking_slots s ON s.id=r.slot_id
     LEFT JOIN vehicles v ON v.id=r.vehicle_id
     WHERE r.user_id=? ORDER BY r.created_at DESC`,
    [req.user.id]
  );
  res.json(rows);
};

exports.active = async (req, res) => {
  const [rows] = await db.query(
    `SELECT * FROM reservations WHERE user_id=? AND status IN ('reserved','active')`,
    [req.user.id]
  );
  res.json(rows);
};

exports.create = async (req, res) => {
  const { slotId, vehicleId, autoAssign = false, slotType = 'standard' } = req.body;
  const holdMins = +process.env.RESERVATION_HOLD_MINUTES || 15;

  let chosenSlotId = slotId;
  if (autoAssign || !chosenSlotId) {
    const [rows] = await db.query(
      "SELECT id FROM parking_slots WHERE status='available' AND type=? LIMIT 1",
      [slotType]
    );
    if (!rows[0]) return res.status(409).json({ error: 'No slots available' });
    chosenSlotId = rows[0].id;
  }

  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    const [[slot]] = await conn.query(
      'SELECT * FROM parking_slots WHERE id=? FOR UPDATE', [chosenSlotId]
    );
    if (!slot || slot.status !== 'available') {
      throw new Error('Slot not available');
    }
    const code = uuid();
    const qr = await QRCode.toDataURL(code);
    const [r] = await conn.query(
      `INSERT INTO reservations
       (user_id, slot_id, vehicle_id, status, qr_code, expires_at)
       VALUES (?,?,?, 'reserved', ?, DATE_ADD(NOW(), INTERVAL ? MINUTE))`,
      [req.user.id, chosenSlotId, vehicleId || null, code, holdMins]
    );
    await conn.query("UPDATE parking_slots SET status='reserved' WHERE id=?", [chosenSlotId]);
    await conn.commit();

    getIO()?.emit('slot:update', { slotId: chosenSlotId, status: 'reserved' });
    await logAudit(req.user.id, 'RESERVATION_CREATE', `#${r.insertId}`);
    sendEmail(req.user.email, 'Parking reserved',
      `Reservation #${r.insertId} for slot ${slot.code} expires in ${holdMins} min.`)
      .catch(() => {});
    res.json({ id: r.insertId, slotId: chosenSlotId, qr, expiresInMinutes: holdMins });
  } catch (e) {
    await conn.rollback();
    res.status(400).json({ error: e.message });
  } finally { conn.release(); }
};

exports.checkin = async (req, res) => {
  const [[r]] = await db.query('SELECT * FROM reservations WHERE id=? AND user_id=?',
    [req.params.id, req.user.id]);
  if (!r) return res.status(404).json({ error: 'Not found' });
  await db.query("UPDATE reservations SET status='active', checked_in_at=NOW() WHERE id=?", [r.id]);
  await db.query("UPDATE parking_slots SET status='occupied' WHERE id=?", [r.slot_id]);
  getIO()?.emit('slot:update', { slotId: r.slot_id, status: 'occupied' });
  await logAudit(req.user.id, 'RESERVATION_CHECKIN', `#${r.id}`);
  res.json({ ok: true });
};

exports.checkout = async (req, res) => {
  const [[r]] = await db.query('SELECT * FROM reservations WHERE id=? AND user_id=?',
    [req.params.id, req.user.id]);
  if (!r) return res.status(404).json({ error: 'Not found' });
  const start = r.checked_in_at || r.created_at;
  const fee = calculateFee(start, new Date());
  await db.query(
    `UPDATE reservations SET status='completed', checked_out_at=NOW(), fee=? WHERE id=?`,
    [fee, r.id]
  );
  await db.query("UPDATE parking_slots SET status='available' WHERE id=?", [r.slot_id]);
  getIO()?.emit('slot:update', { slotId: r.slot_id, status: 'available' });
  await logAudit(req.user.id, 'RESERVATION_CHECKOUT', `#${r.id} fee=${fee}`);
  res.json({ ok: true, fee });
};

exports.cancel = async (req, res) => {
  const [[r]] = await db.query('SELECT * FROM reservations WHERE id=? AND user_id=?',
    [req.params.id, req.user.id]);
  if (!r) return res.status(404).json({ error: 'Not found' });
  await db.query("UPDATE reservations SET status='cancelled' WHERE id=?", [r.id]);
  await db.query("UPDATE parking_slots SET status='available' WHERE id=? AND status='reserved'", [r.slot_id]);
  getIO()?.emit('slot:update', { slotId: r.slot_id, status: 'available' });
  await logAudit(req.user.id, 'RESERVATION_CANCEL', `#${r.id}`);
  res.json({ ok: true });
};
