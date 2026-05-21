import { z } from 'zod';
import type { CartItem } from '@/types/commerce';

export type CheckoutStep = {
  id: 'customer' | 'shipping' | 'delivery' | 'payment' | 'review';
  title: string;
  description: string;
};

export type DeliveryMethod = 'standard' | 'express' | 'overnight';
export type PaymentMethod = 'card' | 'apple_pay' | 'paypal';

export type DeliveryOption = {
  value: DeliveryMethod;
  label: string;
  description: string;
  amount: number;
  eta: string;
};

export type CouponDefinition = {
  code: string;
  label: string;
  type: 'percent' | 'amount' | 'shipping';
  value: number;
  minSubtotal?: number;
};

export const checkoutSteps: CheckoutStep[] = [
  { id: 'customer', title: 'Customer information', description: 'Contact details for your order' },
  { id: 'shipping', title: 'Shipping address', description: 'Where your order should arrive' },
  { id: 'delivery', title: 'Delivery options', description: 'Choose speed and apply coupon' },
  { id: 'payment', title: 'Payment details', description: 'Secure payment preference' },
  { id: 'review', title: 'Order review', description: 'Confirm totals and place order' }
];

export const deliveryOptions: DeliveryOption[] = [
  { value: 'standard', label: 'Standard delivery', description: 'Arrives in 3-5 business days', amount: 1299, eta: '3-5 days' },
  { value: 'express', label: 'Express delivery', description: 'Arrives in 1-2 business days', amount: 2499, eta: '1-2 days' },
  { value: 'overnight', label: 'Overnight delivery', description: 'Arrives tomorrow', amount: 4499, eta: 'Next day' }
];

export const couponCatalog: CouponDefinition[] = [
  { code: 'WELCOME10', label: 'Welcome 10% off', type: 'percent', value: 10, minSubtotal: 5000 },
  { code: 'SAVE25', label: '$25 off', type: 'amount', value: 2500, minSubtotal: 12000 },
  { code: 'FREESHIP', label: 'Free shipping', type: 'shipping', value: 0 }
];

export const checkoutSchema = z.object({
  customerName: z.string().min(2, 'Please enter your full name.'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().min(7, 'Please enter a valid phone number.'),
  shippingName: z.string().min(2, 'Please enter the recipient name.'),
  addressLine1: z.string().min(4, 'Please enter a street address.'),
  addressLine2: z.string().optional().or(z.literal('')),
  city: z.string().min(2, 'Please enter a city.'),
  state: z.string().min(2, 'Please enter a state or region.'),
  postalCode: z.string().min(3, 'Please enter a postal code.'),
  country: z.string().min(2, 'Please select a country.'),
  deliveryMethod: z.enum(['standard', 'express', 'overnight']),
  paymentMethod: z.enum(['card', 'apple_pay', 'paypal']),
  cardholderName: z.string().min(2, 'Please enter the cardholder name.'),
  couponCode: z.string().max(24, 'Coupon code is too long.').optional().or(z.literal('')),
  notes: z.string().max(280, 'Keep notes under 280 characters.').optional().or(z.literal(''))
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export const checkoutStepFields: Record<CheckoutStep['id'], (keyof CheckoutFormValues)[]> = {
  customer: ['customerName', 'email', 'phone'],
  shipping: ['shippingName', 'addressLine1', 'addressLine2', 'city', 'state', 'postalCode', 'country'],
  delivery: ['deliveryMethod', 'couponCode'],
  payment: ['paymentMethod', 'cardholderName'],
  review: []
};

export const checkoutDefaults: CheckoutFormValues = {
  customerName: '',
  email: '',
  phone: '',
  shippingName: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  state: '',
  postalCode: '',
  country: 'United States',
  deliveryMethod: 'standard',
  paymentMethod: 'card',
  cardholderName: '',
  couponCode: '',
  notes: ''
};

export type CheckoutTotals = {
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  deliveryLabel: string;
  deliveryEta: string;
  coupon: CouponDefinition | null;
};

export function buildCheckoutLineItems(items: CartItem[]) {
  return items.map((item) => ({
    quantity: item.quantity,
    price_data: {
      currency: 'usd',
      product_data: {
        name: item.name,
        metadata: {
          productId: item.productId,
          slug: item.slug,
          variantKey: item.variantKey ?? 'default'
        }
      },
      unit_amount: item.price
    }
  }));
}

export function findCoupon(code: string | null | undefined, subtotal: number) {
  if (!code) {
    return null;
  }

  const normalized = code.trim().toUpperCase();
  const coupon = couponCatalog.find((entry) => entry.code === normalized) ?? null;

  if (!coupon) {
    return null;
  }

  if (coupon.minSubtotal && subtotal < coupon.minSubtotal) {
    return null;
  }

  return coupon;
}

export function calculateCheckoutTotals(items: CartItem[], values: Pick<CheckoutFormValues, 'deliveryMethod' | 'couponCode'>): CheckoutTotals {
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const coupon = findCoupon(values.couponCode, subtotal);
  const discount = coupon ? (coupon.type === 'percent' ? Math.round(subtotal * (coupon.value / 100)) : coupon.type === 'amount' ? Math.min(subtotal, coupon.value) : 0) : 0;
  const delivery = deliveryOptions.find((option) => option.value === values.deliveryMethod) ?? deliveryOptions[0];
  const shippingBase = subtotal >= 18000 && delivery.value === 'standard' ? 0 : delivery.amount;
  const shipping = coupon?.type === 'shipping' ? 0 : shippingBase;
  const taxableBase = Math.max(0, subtotal - discount + shipping);
  const tax = Math.round(taxableBase * 0.08);

  return {
    subtotal,
    discount,
    shipping,
    tax,
    total: taxableBase + tax,
    deliveryLabel: delivery.label,
    deliveryEta: delivery.eta,
    coupon
  };
}
