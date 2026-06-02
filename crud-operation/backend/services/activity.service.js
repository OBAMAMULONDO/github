const pool = require('../config/db');

exports.log = async (userId = 1, action, _entity = null, _entityId = null, _details = null, _ip = null) => {
  try {
    await pool.query(
      `INSERT INTO activities (user_id, action) VALUES (?, ?)`,
      [userId, action]
    );
  } catch (e) {
    console.error('activity log failed', e.message);
  }
};
