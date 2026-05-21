import type { CartItem } from '@/types/commerce';
import { z } from 'zod';
import { calculateCheckoutTotals, type CheckoutFormValues } from '@/lib/checkout';

const cartItemSchema = z.object({
  productId: z.string().min(1),
  name: z.string().min(1),
  slug: z.string().min(1),
  price: z.number().int().nonnegative(),
  quantity: z.number().int().positive(),
  accentFrom: z.string().optional(),
  accentTo: z.string().optional(),
  size: z.string().optional(),
  color: z.string().optional(),
  variantLabel: z.string().optional(),
  variantKey: z.string().optional()
});

export const stripeCheckoutPayloadSchema = z.object({
  items: z.array(cartItemSchema).min(1),
  customer: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    phone: z.string().min(7)
  }),
  shippingAddress: z.object({
    name: z.string().min(2),
    line1: z.string().min(4),
    line2: z.string().optional(),
    city: z.string().min(2),
    state: z.string().min(2),
    postalCode: z.string().min(3),
    country: z.string().min(2)
  }),
  deliveryMethod: z.enum(['standard', 'express', 'overnight']),
  paymentMethod: z.enum(['card', 'apple_pay', 'paypal']),
  couponCode: z.string().optional().nullable(),
  notes: z.string().optional().nullable()
});

export type StripeCheckoutPayload = {
  items: CartItem[];
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  shippingAddress: {
    name: string;
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  deliveryMethod: CheckoutFormValues['deliveryMethod'];
  paymentMethod: CheckoutFormValues['paymentMethod'];
  couponCode?: string | null;
  notes?: string | null;
};

export function buildMongoOrderDraft(payload: StripeCheckoutPayload, userId: string, paymentMethod: 'card' | 'checkout', stripeSessionId?: string, stripePaymentIntentId?: string) {
  const totals = calculateCheckoutTotals(payload.items, {
    deliveryMethod: payload.deliveryMethod,
    couponCode: payload.couponCode
  });

  return {
    user: userId,
    products: payload.items.map((item) => ({
      product: item.productId,
      title: item.name,
      slug: item.slug,
      price: item.price,
      quantity: item.quantity,
      variantLabel: item.variantLabel ?? ''
    })),
    currency: 'USD',
    totalPrice: totals.total,
    shipping: totals.shipping,
    tax: totals.tax,
    paymentStatus: 'pending' as const,
    orderStatus: 'draft' as const,
    paymentMethod,
    stripeSessionId,
    stripePaymentIntentId,
    customerEmail: payload.customer.email,
    receiptEmail: payload.customer.email,
    shippingAddress: {
      fullName: payload.shippingAddress.name,
      line1: payload.shippingAddress.line1,
      line2: payload.shippingAddress.line2 ?? '',
      city: payload.shippingAddress.city,
      state: payload.shippingAddress.state,
      postalCode: payload.shippingAddress.postalCode,
      country: payload.shippingAddress.country,
      phone: payload.customer.phone
    },
    notes: payload.notes ?? ''
  };
}
