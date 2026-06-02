const cron = require('node-cron');
const pool = require('../config/db');

const NEAR = Number(process.env.NEAR_EXPIRY_DAYS || 90);

/**
 * Recalculate expiry_alerts for every batch in a single transaction.
 * EXPIRED      : days_remaining < 0
 * NEAR_EXPIRY  : 0 <= days_remaining <= NEAR
 * GOOD         : days_remaining > NEAR
 */
async function recalcAlerts() {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [rows] = await conn.query(`
      SELECT id AS batch_id,
             DATEDIFF(expiry_date, CURDATE()) AS days_remaining
      FROM batches
    `);

    for (const r of rows) {
      let status = 'GOOD';
      if (r.days_remaining < 0) status = 'EXPIRED';
      else if (r.days_remaining <= NEAR) status = 'NEAR_EXPIRY';

      await conn.query(
        `INSERT INTO expiry_alerts (batch_id, status, days_remaining)
         VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE status = VALUES(status), days_remaining = VALUES(days_remaining)`,
        [r.batch_id, status, r.days_remaining]
      );
    }

    await conn.commit();
    return { recalculated: rows.length, near_window_days: NEAR };
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally {
    conn.release();
  }
}

function startExpiryJob() {
  // Every hour on the hour
  cron.schedule('0 * * * *', async () => {
    try {
      const r = await recalcAlerts();
      console.log(`[cron] expiry recalculated: ${r.recalculated} batches`);
    } catch (e) {
      console.error('[cron] failed:', e.message);
    }
  });
  console.log('Expiry cron job scheduled (hourly).');
}

module.exports = { startExpiryJob, recalcAlerts };
