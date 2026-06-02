const cron = require('node-cron');
const db = require('../config/db');
const { getIO } = require('../sockets');
const { logAudit } = require('./audit');

exports.startReservationExpiryJob = () => {
  // Every minute, expire reservations past their hold window
  cron.schedule('* * * * *', async () => {
    try {
      const [expired] = await db.query(
        `SELECT id, slot_id FROM reservations
         WHERE status='reserved' AND expires_at < NOW()`
      );
      if (!expired.length) return;
      const ids = expired.map(r => r.id);
      await db.query(
        `UPDATE reservations SET status='expired' WHERE id IN (?)`, [ids]
      );
      await db.query(
        `UPDATE parking_slots SET status='available'
         WHERE id IN (?) AND status='reserved'`,
        [expired.map(r => r.slot_id)]
      );
      for (const r of expired) {
        await logAudit(null, 'RESERVATION_EXPIRED', `Reservation ${r.id}`);
        getIO()?.emit('slot:update', { slotId: r.slot_id, status: 'available' });
      }
      console.log(`Expired ${expired.length} reservation(s)`);
    } catch (e) { console.error('Expiry job', e.message); }
  });
};
