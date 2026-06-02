const nodemailer = require('nodemailer');

let transporter;
function getTransporter() {
  if (transporter) return transporter;
  if (!process.env.SMTP_HOST) return null;
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  return transporter;
}

exports.sendBookingEmail = async (user, booking, vehicle) => {
  const t = getTransporter();
  if (!t) return console.log('[mail] skipped (no SMTP)', user.email, booking.bookingNumber);
  await t.sendMail({
    from: process.env.MAIL_FROM,
    to: user.email,
    subject: `Booking confirmation – ${booking.bookingNumber}`,
    html: `<h2>Thanks for your booking!</h2>
      <p>Vehicle: <b>${vehicle.make} ${vehicle.model}</b></p>
      <p>From ${new Date(booking.pickupDate).toLocaleString()} to ${new Date(booking.returnDate).toLocaleString()}</p>
      <p>Total: <b>$${booking.totalAmount.toFixed(2)}</b></p>`,
  });
};
