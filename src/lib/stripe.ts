import Stripe from 'stripe';

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const stripePublishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
const stripeWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(stripeSecretKey)
  : null;

export function isStripeConfigured() {
  return Boolean(stripe && stripePublishableKey && stripeWebhookSecret);
}

export function getStripePublishableKey() {
  return stripePublishableKey ?? null;
}

export function getStripeWebhookSecret() {
  return stripeWebhookSecret ?? null;
}