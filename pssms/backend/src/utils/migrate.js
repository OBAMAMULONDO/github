// Runs database/schema.sql against the configured MySQL server.
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config();
(async () => {
  const sql = fs.readFileSync(path.join(__dirname, '../../../database/schema.sql'), 'utf8');
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST, port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER, password: process.env.DB_PASSWORD, multipleStatements: true,
  });
  await conn.query(sql);
  console.log('Migration complete.');
  await conn.end();
})().catch(e => { console.error(e); process.exit(1); });
