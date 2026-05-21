import { NextResponse, type NextRequest } from 'next/server';
import Stripe from 'stripe';
import { connectMongo } from '@/lib/mongodb';
import { getStripeWebhookSecret, stripe } from '@/lib/stripe';
import { Order } from '@/models/Order';

export async function POST(request: NextRequest) {
  const webhookSecret = getStripeWebhookSecret();

  if (!stripe || !webhookSecret) {
    return NextResponse.json({ error: 'Stripe is not configured.' }, { status: 503 });
  }

  const signature = request.headers.get('stripe-signature');
  const payload = await request.text();

  if (!signature) {
    return NextResponse.json({ error: 'Missing webhook signature.' }, { status: 400 });
  }

  try {
    const event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
    await connectMongo();

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      const orderId = session.metadata?.orderId;

      if (orderId) {
        await Order.findByIdAndUpdate(orderId, {
          paymentStatus: 'paid',
          orderStatus: 'processing',
          stripeSessionId: session.id,
          stripePaymentIntentId: session.payment_intent?.toString() ?? '',
          receiptEmail: session.customer_details?.email ?? session.customer_email ?? ''
        });
      }
    }

    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      const orderId = paymentIntent.metadata?.orderId;

      if (orderId) {
        await Order.findByIdAndUpdate(orderId, {
          paymentStatus: 'paid',
          orderStatus: 'processing',
          stripePaymentIntentId: paymentIntent.id,
          receiptEmail: paymentIntent.receipt_email ?? ''
        });
      }
    }

    if (event.type === 'payment_intent.payment_failed') {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      const orderId = paymentIntent.metadata?.orderId;

      if (orderId) {
        await Order.findByIdAndUpdate(orderId, {
          paymentStatus: 'failed',
          orderStatus: 'cancelled',
          stripePaymentIntentId: paymentIntent.id
        });
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Stripe webhook error:', error);
    return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 400 });
  }
}