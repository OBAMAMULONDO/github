const Payment = require('../models/Payment');
const Booking = require('../models/Booking');

let stripe;
try { stripe = require('stripe')(process.env.STRIPE_SECRET_KEY); } catch {}

exports.createIntent = async (req, res) => {
  const { bookingId } = req.body;
  const b = await Booking.findById(bookingId);
  if (!b) return res.status(404).json({ message: 'Booking not found' });
  if (!stripe || !process.env.STRIPE_SECRET_KEY) {
    // Dev fallback
    await Booking.findByIdAndUpdate(bookingId, { paymentStatus: 'paid', status: 'confirmed' });
    await Payment.create({ booking: b._id, customer: req.user._id, amount: b.totalAmount, status: 'succeeded', method: 'cash' });
    return res.json({ clientSecret: null, dev: true });
  }
  const intent = await stripe.paymentIntents.create({
    amount: Math.round(b.totalAmount * 100),
    currency: 'usd',
    metadata: { bookingId: String(b._id) },
  });
  res.json({ clientSecret: intent.client_secret });
};

exports.webhook = async (req, res) => {
  // Stripe webhook stub
  res.json({ received: true });
};

exports.list = async (_req, res) => res.json(await Payment.find().populate('booking customer').sort({ createdAt: -1 }));
