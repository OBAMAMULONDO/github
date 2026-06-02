exports.createIntent = async (req, res) => {
  const { amount } = req.body;
  if (!process.env.STRIPE_SECRET_KEY) {
    return res.json({ stub: true, clientSecret: 'test_secret', amount });
  }
  const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
  const intent = await stripe.paymentIntents.create({
    amount: Math.round(amount * 100), currency: 'usd',
  });
  res.json({ clientSecret: intent.client_secret });
};
