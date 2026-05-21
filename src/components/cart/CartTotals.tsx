import { formatCurrency } from '@/lib/format';

type CartTotalsProps = {
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  couponLabel?: string | null;
};

export function CartTotals({ subtotal, discount, shipping, tax, total, couponLabel }: CartTotalsProps) {
  return (
    <div className="space-y-3 rounded-3xl border border-border/70 bg-card/80 p-5">
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Subtotal</span>
        <span className="font-medium text-foreground">{formatCurrency(subtotal)}</span>
      </div>
      {discount > 0 ? (
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Discount{couponLabel ? ` (${couponLabel})` : ''}</span>
          <span className="font-medium text-emerald-500">-{formatCurrency(discount)}</span>
        </div>
      ) : null}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Shipping</span>
        <span className="font-medium text-foreground">{shipping === 0 ? 'Complimentary' : formatCurrency(shipping)}</span>
      </div>
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Estimated tax</span>
        <span className="font-medium text-foreground">{formatCurrency(tax)}</span>
      </div>
      <div className="flex items-baseline justify-between border-t border-border/60 pt-3">
        <span className="font-semibold text-foreground">Total</span>
        <span className="text-2xl font-bold text-sky-500">{formatCurrency(total)}</span>
      </div>
    </div>
  );
}