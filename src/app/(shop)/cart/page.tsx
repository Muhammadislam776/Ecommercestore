'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { formatCurrency } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { ButtonLink } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal } = useCartStore();

  const totalAmount = subtotal();
  const taxAmount = Math.round(totalAmount * 0.08); // 8% tax rate
  const shippingAmount = totalAmount > 10000 ? 0 : 1500; // Free shipping over $100
  const finalTotal = totalAmount + taxAmount + shippingAmount;

  return (
    <div className="container py-12 space-y-10">
      {/* Page Header */}
      <div className="border-b border-border/40 pb-6">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">Your Shopping Cart</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Review your items, adjust quantities, or proceed to our secure Stripe checkout.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {items.length > 0 ? (
          <motion.div
            key="cart-content"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] items-start"
          >
            {/* Left: Cart Items Catalog */}
            <div className="space-y-6">
              {items.map((item) => (
                <motion.div
                  key={item.productId}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="overflow-hidden border-border/70 bg-card/75 backdrop-blur-xl">
                    <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                      <div className="flex items-center gap-6">
                        {/* Interactive Colorful Accent Block */}
                        <div
                          className="h-20 w-20 rounded-2xl flex-shrink-0"
                          style={{
                            background: `linear-gradient(to bottom right, ${item.accentFrom}, ${item.accentTo})`
                          }}
                        />
                        <div>
                          <Link href={`/products/${item.slug}`} className="font-semibold text-lg hover:underline decoration-sky-500">
                            {item.name}
                          </Link>
                          <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Stronghold SKU</p>
                          <p className="mt-2 font-medium text-sm text-sky-500">
                            {formatCurrency(item.price)} each
                          </p>
                        </div>
                      </div>

                      {/* Quantity & Delete Options */}
                      <div className="flex items-center justify-between sm:justify-end gap-8">
                        <div className="flex items-center gap-2 border border-border/60 bg-background/50 rounded-full p-1.5">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            className="h-8 w-8 rounded-full"
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            className="h-8 w-8 rounded-full"
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className="font-semibold text-lg text-right min-w-[80px]">
                            {formatCurrency(item.price * item.quantity)}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeItem(item.productId)}
                            className="h-10 w-10 rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Right: Checkout Sidebar summary card */}
            <div className="space-y-6">
              <Card className="border-border/80 bg-card/85 backdrop-blur-xl shadow-glow">
                <CardContent className="p-8 space-y-6">
                  <h3 className="text-lg font-semibold border-b border-border/60 pb-4">Order Summary</h3>
                  
                  <div className="space-y-4 text-sm">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Items subtotal</span>
                      <span className="font-medium text-foreground">{formatCurrency(totalAmount)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Shipping estimation</span>
                      <span className="font-medium text-foreground">
                        {shippingAmount === 0 ? 'Complimentary' : formatCurrency(shippingAmount)}
                      </span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Taxes & Duties (8%)</span>
                      <span className="font-medium text-foreground">{formatCurrency(taxAmount)}</span>
                    </div>
                  </div>

                  <div className="border-t border-border/60 pt-4 flex justify-between items-baseline">
                    <span className="font-semibold text-base">Total Due</span>
                    <span className="text-2xl font-bold text-sky-500">{formatCurrency(finalTotal)}</span>
                  </div>

                  <ButtonLink
                    href="/checkout"
                    className="w-full h-14 rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow font-medium text-base inline-flex items-center justify-center gap-2"
                  >
                    Proceed to checkout <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                </CardContent>
              </Card>

              {/* Free Shipping Alert signal */}
              {totalAmount < 10000 ? (
                <div className="bg-sky-500/10 border border-sky-500/20 text-sky-500 p-4 rounded-2xl text-xs text-center">
                  Add <span className="font-bold">{formatCurrency(10000 - totalAmount)}</span> more to unlock <strong>Complimentary Shipping</strong>.
                </div>
              ) : (
                <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 p-4 rounded-2xl text-xs text-center font-medium">
                  🎉 Congratulations! Your order qualifies for free complimentary shipping.
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="cart-empty"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-24 text-center space-y-6"
          >
            <div className="h-16 w-16 rounded-3xl bg-muted flex items-center justify-center text-muted-foreground shadow-sm">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">Your bag is empty</h3>
              <p className="max-w-xs text-sm text-muted-foreground leading-relaxed">
                Explore our catalog to add our luxury hardware designs, high-performance gears, and apparel shells to your bag.
              </p>
            </div>
            <ButtonLink href="/products" className="rounded-full px-6">
              Browse products
            </ButtonLink>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
