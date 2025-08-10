
require('dotenv').config();
const stripe = require('stripe')(process.env.SECRET_KEY);
const payment = async (paymentMethodId, amount) => {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100, 
      currency: 'pkr',      
      payment_method: paymentMethodId,
      confirm: true,
      automatic_payment_methods:{
        enabled:true,
        allow_redirects:'never',
      }
    });

    console.log('payment intent',paymentIntent)

    return paymentIntent;
  } catch (err) {
    console.log(`We are facing some errors: ${err.message}`);
    return null;
  }
};

module.exports = payment;
