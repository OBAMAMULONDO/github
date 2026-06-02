require('dotenv').config();
const bcrypt = require('bcryptjs');
const pool = require('../config/db');

(async () => {
  try {
    const password = 'Admin@123';
    const hash = await bcrypt.hash(password, 10);

    const users = [
      ['Super Admin',  'admin@example.com',   hash, 1],
      ['Jane Manager', 'manager@example.com', hash, 2],
      ['John User',    'user@example.com',    hash, 3],
    ];

    for (const [name, email, password_hash, role_id] of users) {
      await pool.query(
        `INSERT INTO users (name, email, password_hash, role_id, status)
         VALUES (?, ?, ?, ?, 'active')
         ON DUPLICATE KEY UPDATE password_hash=VALUES(password_hash), role_id=VALUES(role_id)`,
        [name, email, password_hash, role_id]
      );
    }
    console.log('✔ Seed complete. Login: admin@example.com / Admin@123');
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();
