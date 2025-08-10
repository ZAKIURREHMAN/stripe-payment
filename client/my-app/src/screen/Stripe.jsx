import React, { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

function Stripe() {
  const [isProcessing, setIsProcessing] = useState(false);

  const stripe = useStripe();
  const element = useElements();

  const payForOrder = async() => {

    const {error,paymentMethod} = await stripe.createPaymentMethod({
        type:'card',
        card:element.getElement(CardElement)
    })

    if(error){
        alert(error.message)
        return
    }

    const response = await fetch('http://localhost:5000/stripe/payment',{
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify({
            paymentMethodId:paymentMethod.id,
            amount:900,
        })
    })
    const result = await response.json()
    console.log(result)
  };

  return (
    <div className=" flex h-screen ">
      <div className=" w-[50%] border-2 border-green-700 ">Left</div>
      <div className="w-[50%] border-2 border-green-700 flex justify-center items-center ">
        <div className="border-2 h-[300px] w-[400px] relative ">
          <div className=" border-2 h-[30px] mt-[30px] bg-green-500   ">
            <CardElement
              options={{
                style: {
                  base: {
                    fontSize: "18px",
                    "::placeholder": {
                      color: "white",
                    },
                  },
                },
              }}
            />
          </div>
          <div className=" absolute left-[45%] mt-6  ">
            <button className=" border-2 w-[100px] bg-gradient-to-tr from-green-300 via-pink-600 to-green-300  cursor-pointer " onClick={payForOrder} >
              Pay Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stripe;
