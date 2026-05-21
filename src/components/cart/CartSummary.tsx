'use client';

import { Trash2 } from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { formatCurrency } from '@/lib/format';
import { calculateCartSubtotal } from '@/lib/cart';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function CartSummary() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const subtotal = calculateCartSubtotal(items);

  if (items.length === 0) {
    return (
      <Card>
    import Link from 'next/link';
    import { motion, AnimatePresence } from 'framer-motion';
          <CardTitle>Your cart is empty</CardTitle>
    import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
    import { calculateCartTotal, estimateShipping } from '@/lib/cart';
    );
    import { CartCouponForm } from '@/components/cart/CartCouponForm';
    import { CartEmptyState } from '@/components/cart/CartEmptyState';
    import { CartLineItem } from '@/components/cart/CartLineItem';
    import { CartTotals } from '@/components/cart/CartTotals';
  }

  return (
      const couponCode = useCartStore((state) => state.couponCode);
      const removeItem = useCartStore((state) => state.removeItem);
      const updateQuantity = useCartStore((state) => state.updateQuantity);
      const totals = calculateCartTotal(items, 0.08, 10000, 1500, couponCode);
      const shipping = estimateShipping(totals.subtotal);
        <CardTitle>Cart summary</CardTitle>
      </CardHeader>
        return <CartEmptyState />;
            <div className="flex items-center gap-3">
              <span className="font-medium">{formatCurrency(item.price * item.quantity)}</span>
              <Button variant="ghost" size="icon" onClick={() => removeItem(item.productId)}>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="border-border/70 bg-card/80 backdrop-blur-xl">
            <CardHeader className="flex flex-row items-center justify-between gap-4">
              <CardTitle>Cart summary</CardTitle>
              <Button asChild variant="ghost" size="sm" className="rounded-full text-sky-500">
                <Link href="/products">Continue shopping</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div key={`${item.productId}-${item.variantKey ?? 'default'}`} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.18 }}>
                    <CartLineItem
                      item={item}
                      onDecrease={(cartItem) => updateQuantity(cartItem.productId, cartItem.quantity - 1, cartItem.variantKey)}
                      onIncrease={(cartItem) => updateQuantity(cartItem.productId, cartItem.quantity + 1, cartItem.variantKey)}
                      onRemove={(cartItem) => removeItem(cartItem.productId, cartItem.variantKey)}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <CartCouponForm />
            <CartTotals subtotal={totals.subtotal} discount={totals.discount} shipping={shipping.amount} tax={totals.tax} total={totals.total} couponLabel={totals.coupon?.label ?? null} />
          </div>
        </div>