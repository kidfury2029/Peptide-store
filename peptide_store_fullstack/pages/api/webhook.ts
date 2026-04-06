import { buffer } from 'micro';
import Stripe from 'stripe';
import { supabase } from '../../lib/supabaseClient';
export const config = { api: { bodyParser: false } };
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2022-11-15' });
export default async function handler(req, res) {
  const buf = await buffer(req);
  const sig = req.headers['stripe-signature']!;
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;
  let event: Stripe.Event;
  try { event = stripe.webhooks.constructEvent(buf.toString(), sig, endpointSecret); }
  catch (err: any) { return res.status(400).send(`Webhook Error: ${err.message}`); }
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    await supabase.from('orders').update({ status: 'paid' }).eq('email', session.customer_email);
  }
  res.status(200).json({ received: true });
}
