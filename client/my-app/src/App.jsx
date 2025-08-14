
import React from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import Stripe from './screen/Stripe';
function App() {
  const stripePromise = loadStripe(`${import.meta.env.VITE_PUBLIC_KEY}`);
  return (
   <Elements stripe={stripePromise}>
    <Stripe/>
    </Elements>
  )
}
export default App
