'use client';

import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { Drawer } from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/store/cart-store';
import { calculateCartTotal, estimateShipping } from '@/lib/cart';
import { CartCouponForm } from '@/components/cart/CartCouponForm';
import { CartEmptyState } from '@/components/cart/CartEmptyState';
import { CartLineItem } from '@/components/cart/CartLineItem';
import { CartTotals } from '@/components/cart/CartTotals';

export function CartDrawer() {
  const isOpen = useCartStore((state) => state.isOpen);
  const items = useCartStore((state) => state.items);
  const couponCode = useCartStore((state) => state.couponCode);
  const toggleCart = useCartStore((state) => state.toggleCart);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const totals = calculateCartTotal(items, 0.08, 10000, 1500, couponCode);
  const shipping = estimateShipping(totals.subtotal);

  return (
    <Drawer
      isOpen={isOpen}
      onClose={() => toggleCart(false)}
      title="Your cart"
      description={items.length > 0 ? `${items.length} item${items.length === 1 ? '' : 's'} ready for checkout` : 'Your selected items will appear here.'}
      side="right"
    >
      <div className="space-y-5">
        {items.length === 0 ? <CartEmptyState /> : null}

        {items.length > 0 ? (
          <div className="space-y-4">
            {items.map((item) => (
              <CartLineItem
                key={`${item.productId}-${item.variantKey ?? 'default'}`}
                item={item}
                onDecrease={(cartItem) => updateQuantity(cartItem.productId, cartItem.quantity - 1, cartItem.variantKey)}
                onIncrease={(cartItem) => updateQuantity(cartItem.productId, cartItem.quantity + 1, cartItem.variantKey)}
                onRemove={(cartItem) => removeItem(cartItem.productId, cartItem.variantKey)}
              />
            ))}

            <CartCouponForm />
            <CartTotals subtotal={totals.subtotal} discount={totals.discount} shipping={shipping.amount} tax={totals.tax} total={totals.total} couponLabel={totals.coupon?.label ?? null} />

            <div className="grid gap-3 sm:grid-cols-2">
              <Button asChild variant="outline" className="rounded-full">
                <Link href="/cart" onClick={() => toggleCart(false)}>
                  View cart
                </Link>
              </Button>
              <Button asChild className="rounded-full shadow-glow">
                <Link href="/checkout" onClick={() => toggleCart(false)}>
                  Checkout
                </Link>
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </Drawer>
  );
}