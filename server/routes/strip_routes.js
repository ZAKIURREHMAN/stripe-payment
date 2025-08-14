const express = require('express')
const router = express.Router()
const payment = require('../controller/stripController')

router.post('/payment',payment)


module.exports = router



































// const express = require('express')
// const route = express.Router()
// const payment = require('../controller/stripController')


// route.post('/payment', async (req, res) => {


//      if (!req.body || Object.keys(req.body).length === 0) {
//     return res.status(400).json({ error: 'Request body is missing or empty' });
//   }
//     const {paymentMethodId,amount} = req.body;
//     const result = await payment(paymentMethodId,amount)
//     if(result.status==='succeeded'){
//       return res.status(200).json({message:'Payment submit Successfully'})
//     }
// })

// module.exports = route;



