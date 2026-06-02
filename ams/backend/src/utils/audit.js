const db = require('../config/db');
exports.log = async (userId, action, description) => {
  try {
    await db.query('INSERT INTO audit_logs (user_id, action, description) VALUES (?,?,?)',
      [userId || null, action, description || null]);
  } catch (e) { /* silent */ }
};
