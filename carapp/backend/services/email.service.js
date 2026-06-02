// Lightweight email helper — only sends if SMTP_* env vars are set.
const nodemailer = require('nodemailer');

let transport = null;
if (process.env.SMTP_HOST) {
  transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
}

exports.send = async (to, subject, html) => {
  if (!transport) { console.log(`[mail:dry-run] ${to}: ${subject}`); return; }
  await transport.sendMail({ from: process.env.MAIL_FROM || 'no-reply@drivego.com', to, subject, html });
};
