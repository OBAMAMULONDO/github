// Stripe checkout — optional. If STRIPE_SECRET_KEY is empty, payment is treated
// as offline ("cash") and the customer pays on pickup.
let stripe = null;
if (process.env.STRIPE_SECRET_KEY) {
  try { stripe = require('stripe')(process.env.STRIPE_SECRET_KEY); }
  catch (e) { console.warn('Stripe not initialized:', e.message); }
}

exports.createCheckout = async (booking, vehicle) => {
  if (!stripe) throw new Error('Stripe is not configured');
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [{
      quantity: 1,
      price_data: {
        currency: 'usd',
        unit_amount: Math.round(booking.totalAmount * 100),
        product_data: {
          name: `${vehicle.name} — ${booking.days} day(s)`,
          description: `Booking ${booking.bookingNumber}`,
        },
      },
    }],
    success_url: `${process.env.STRIPE_SUCCESS_URL}?booking=${booking._id}`,
    cancel_url: `${process.env.STRIPE_CANCEL_URL}?booking=${booking._id}`,
    metadata: { bookingId: String(booking._id) },
  });
  return session.url;
};
