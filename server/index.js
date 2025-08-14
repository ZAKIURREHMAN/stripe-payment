const express = require('express');
require('dotenv').config();
const cors = require('cors');
const stripe = require('stripe')(process.env.SECRET_KEY);

const app = express();
const PORT = process.env.PORT;

app.post(
  '/webhook',
  express.raw({ type: 'application/json' }),
  (req, res) => {
    const sig = req.headers['stripe-signature'];
    let event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      console.error(' Webhook signature failed:', err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    switch (event.type) {
      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object;
        console.log(' Payment succeeded:', paymentIntent.id, paymentIntent.amount);
        break;
      case 'payment_intent.payment_failed':
        const failedIntent = event.data.object;
        console.log(' Payment failed:', failedIntent.id);
        break;
      default:
        console.log('Unhandled event type:', event.type);
    }

    res.json({ received: true });
  }
);


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
  res.send('Server is working!');
});

app.use('/stripe', require('./routes/strip_routes'));


app.listen(PORT, () => {
  console.log(` Server is running on port ${PORT}`);
});
