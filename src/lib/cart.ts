import type { CartItem } from '@/types/commerce';

export type CartCoupon = {
  code: string;
  label: string;
  type: 'percent' | 'amount' | 'shipping';
  value: number;
  minSubtotal?: number;
};

export const cartCoupons: CartCoupon[] = [
  { code: 'WELCOME10', label: 'Welcome 10% off', type: 'percent', value: 10, minSubtotal: 5000 },
  { code: 'SAVE20', label: 'Save 20%', type: 'percent', value: 20, minSubtotal: 15000 },
  { code: 'FREESHIP', label: 'Free shipping', type: 'shipping', value: 10000 }
];

export function getCartItemKey(item: Pick<CartItem, 'productId' | 'variantKey' | 'size' | 'color' | 'variantLabel'>) {
  return [item.productId, item.variantKey ?? 'default', item.size ?? '', item.color ?? '', item.variantLabel ?? ''].join('::');
}

export function calculateCartSubtotal(items: CartItem[]) {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}

export function calculateCartTax(subtotal: number, taxRate = 0.08) {
  return Math.round(subtotal * taxRate);
}

export function calculateShippingAmount(subtotal: number, threshold = 10000, shippingAmount = 1500) {
  return subtotal > threshold ? 0 : shippingAmount;
}

export function estimateShipping(subtotal: number) {
  if (subtotal >= 20000) {
    return { label: 'Complimentary', amount: 0 };
  }

  if (subtotal >= 10000) {
    return { label: 'Standard', amount: 0 };
  }

  return { label: 'Standard', amount: 1500 };
}

export function resolveCartCoupon(code: string | null | undefined, subtotal: number): CartCoupon | null {
  if (!code) {
    return null;
  }

  const normalized = code.trim().toUpperCase();
  const coupon = cartCoupons.find((entry) => entry.code === normalized);

  if (!coupon) {
    return null;
  }

  if (coupon.minSubtotal && subtotal < coupon.minSubtotal) {
    return null;
  }

  return coupon;
}

export function calculateCouponDiscount(subtotal: number, coupon: CartCoupon | null) {
  if (!coupon) {
    return 0;
  }

  if (coupon.type === 'percent') {
    return Math.round(subtotal * (coupon.value / 100));
  }

  if (coupon.type === 'amount') {
    return Math.min(subtotal, coupon.value);
  }

  return 0;
}

export function calculateCartTotal(items: CartItem[], taxRate = 0.08, threshold = 10000, shippingAmount = 1500, couponCode?: string | null) {
  const subtotal = calculateCartSubtotal(items);
  const coupon = resolveCartCoupon(couponCode, subtotal);
  const discount = calculateCouponDiscount(subtotal, coupon);
  const tax = calculateCartTax(subtotal, taxRate);
  const shipping = coupon?.type === 'shipping' ? 0 : calculateShippingAmount(subtotal, threshold, shippingAmount);

  return {
    subtotal,
    discount,
    tax,
    shipping,
    total: Math.max(0, subtotal - discount + tax + shipping),
    coupon
  };
}