const nodemailer = require('nodemailer');

let transporter = null;
if (process.env.SMTP_HOST && process.env.SMTP_USER) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: +process.env.SMTP_PORT || 587,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}

exports.sendEmail = async (to, subject, html) => {
  if (!transporter) { console.log('[email:stub]', to, subject); return; }
  await transporter.sendMail({ from: process.env.MAIL_FROM, to, subject, html });
};

// SMS-ready stub (Twilio)
exports.sendSMS = async (to, body) => {
  console.log('[sms:stub]', to, body);
};
