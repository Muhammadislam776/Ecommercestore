import { loadStripe } from '@stripe/stripe-js';
import { getStripePublishableKey } from '@/lib/stripe';

export const stripePromise = getStripePublishableKey() ? loadStripe(getStripePublishableKey()!) : null;
