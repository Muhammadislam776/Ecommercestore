'use client';

import Link from 'next/link';
import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import { Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FormTextarea } from '@/components/ui/form';
import { formatCurrency } from '@/lib/format';
import type { CheckoutFormValues, CheckoutTotals } from '@/lib/checkout';
import type { CartItem } from '@/types/commerce';

type OrderSummaryProps = {
  items: CartItem[];
  totals: CheckoutTotals;
  register: UseFormRegister<CheckoutFormValues>;
  errors: FieldErrors<CheckoutFormValues>;
  isSubmitting: boolean;
  step: number;
  onContinue: () => void | Promise<void>;
  onBack?: () => void;
};

export function OrderSummary({ items, totals, register, errors, isSubmitting, step, onContinue, onBack }: OrderSummaryProps) {
  return (
    <Card className="sticky top-24 border-border/70 bg-card/85 backdrop-blur-xl shadow-glow">
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <CardTitle>Order summary</CardTitle>
          <Badge className="bg-emerald-500 text-white">Secure checkout</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3 rounded-2xl border border-border/70 bg-background/55 p-4">
          {items.map((item) => (
            <div key={`${item.productId}-${item.variantKey ?? 'default'}`} className="flex items-center justify-between gap-4 text-sm">
              <div>
                <p className="font-medium text-foreground">{item.name}</p>
                <p className="text-muted-foreground">{item.variantLabel ?? item.size ?? 'Default variant'} · Qty {item.quantity}</p>
              </div>
              <span className="font-medium text-foreground">{formatCurrency(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>

        <div className="space-y-3 rounded-2xl border border-border/70 bg-background/55 p-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Subtotal</span>
            <span className="font-medium text-foreground">{formatCurrency(totals.subtotal)}</span>
          </div>
          {totals.discount > 0 ? (
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Discount{totals.coupon ? ` (${totals.coupon.code})` : ''}</span>
              <span className="font-medium text-emerald-500">-{formatCurrency(totals.discount)}</span>
            </div>
          ) : null}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Shipping</span>
            <span className="font-medium text-foreground">{totals.shipping === 0 ? 'Complimentary' : formatCurrency(totals.shipping)}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Tax estimate</span>
            <span className="font-medium text-foreground">{formatCurrency(totals.tax)}</span>
          </div>
          <div className="flex items-baseline justify-between border-t border-border/70 pt-3">
            <span className="font-semibold">Total due</span>
            <span className="text-2xl font-bold text-sky-500">{formatCurrency(totals.total)}</span>
          </div>
        </div>

        <div className="space-y-2 rounded-2xl border border-border/70 bg-background/55 p-4">
          <FormTextarea {...register('notes')} placeholder="Order notes (optional)" rows={3} />
          {errors.notes?.message ? <p className="text-xs font-medium text-rose-500">{errors.notes.message}</p> : null}
          <p className="text-xs text-muted-foreground">Estimated delivery: {totals.deliveryLabel} ({totals.deliveryEta})</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          {onBack ? (
            <Button type="button" variant="outline" className="rounded-full sm:flex-1" onClick={onBack} disabled={isSubmitting}>
              Back
            </Button>
          ) : null}
          <Button type="button" className="rounded-full sm:flex-1" onClick={() => void onContinue()} disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            {step === 4 ? 'Place order' : 'Continue'}
          </Button>
        </div>

        <p className="text-xs text-muted-foreground">
          Protected by secure checkout processing. <Link href="/cart" className="underline underline-offset-4">Edit cart</Link>
        </p>
      </CardContent>
    </Card>
  );
}
