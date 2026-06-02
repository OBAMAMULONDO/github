const db = require('../config/db');
exports.logAudit = async (userId, action, details = '') => {
  try {
    await db.query(
      'INSERT INTO audit_logs (user_id, action, details) VALUES (?, ?, ?)',
      [userId || null, action, details]
    );
  } catch (e) { console.error('Audit log failed', e.message); }
};
