require('dotenv').config()
const stripe = require('stripe')(process.env.SECRET_KEY)

const payment = async(req,res)=>{
  const {paymentMethodId,amount} = req.body 
  try{
    const paymentIntent = stripe.paymentIntents.create({
      amount:amount*100,
      currency:'pkr',
      payment_method:paymentMethodId,
      confirm:true,
      automatic_payment_methods:{
        enabled:true,
        allow_redirects:"never"
      }
    })
    return res.status(200).json({paymentIntent,message:"Successfully add "})
  }catch(err){
    console.log(`We are facing some errors ${err} `)
  }
}

module.exports = payment


































// require("dotenv").config();
// const stripe = require("stripe")(process.env.SECRET_KEY);
// const payment = async (paymentMethodId, amount) => {
//   try {
//     const paymentIntent = await stripe.paymentIntents.create({
//       amount: amount * 100,
//       currency: "pkr",
//       payment_method: paymentMethodId,
//       confirm: true,
//        metadata: {
//           orderId: "ORDER_123", // you can pass from frontend
//           userId: "USER_456",
//         },
//       automatic_payment_methods: {
//         enabled: true,
//         allow_redirects: "never",
//       },
//     });
//     return paymentIntent;
//   } catch (err) {
//     console.log(`We are facing some errors: ${err.message}`);
//     return null;
//   }
// };

// module.exports = payment;
