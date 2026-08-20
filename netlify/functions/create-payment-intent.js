const Stripe = require('stripe');

// Netlify Function: create-payment-intent
// Expects a POST request with JSON body: { amount: <cents>, currency: 'usd', metadata: { ... } }
// NOTE: Do NOT commit your STRIPE_SECRET_KEY to the repo. Configure it in Netlify UI as STRIPE_SECRET_KEY.

exports.handler = async function(event, context) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    return { statusCode: 500, body: 'STRIPE_SECRET_KEY not configured in environment' };
  }

  const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

  try {
    const body = JSON.parse(event.body || '{}');
    const amount = body.amount; // in cents
    const currency = body.currency || 'usd';

    if (!amount || amount <= 0) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Invalid amount' }) };
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount,
      currency: currency,
      automatic_payment_methods: { enabled: true },
      metadata: body.metadata || {}
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ client_secret: paymentIntent.client_secret })
    };
  } catch (err) {
    console.error('create-payment-intent error', err);
    return { statusCode: 500, body: JSON.stringify({ error: 'Internal server error' }) };
  }
};
