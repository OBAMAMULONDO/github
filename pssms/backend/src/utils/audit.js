const pool = require('../config/db');
async function logAudit({ userId, action, entityType, entityId, details, ip }) {
  try {
    await pool.query(
      'INSERT INTO audit_logs (user_id,action,entity_type,entity_id,details,ip_address) VALUES (?,?,?,?,?,?)',
      [userId || null, action, entityType || null, entityId || null, JSON.stringify(details || {}), ip || null]
    );
  } catch (e) { console.error('audit error', e.message); }
}
module.exports = { logAudit };
