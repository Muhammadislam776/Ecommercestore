'use client';

import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/format';
import type { CartItem } from '@/types/commerce';

type CartLineItemProps = {
  item: CartItem;
  onDecrease: (item: CartItem) => void;
  onIncrease: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
};

export function CartLineItem({ item, onDecrease, onIncrease, onRemove }: CartLineItemProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border/70 bg-card/80 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <Link href={`/products/${item.slug}`} className="font-medium transition-colors hover:text-sky-500">
          {item.name}
        </Link>
        <p className="text-sm text-muted-foreground">{item.variantLabel ?? item.size ?? item.color ?? 'Default variant'}</p>
        <p className="text-sm text-muted-foreground">{formatCurrency(item.price)} each</p>
      </div>

      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <div className="flex items-center gap-2 rounded-full border border-border/60 bg-background/50 p-1.5">
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => onDecrease(item)}>
            <Minus className="h-3 w-3" />
          </Button>
          <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => onIncrease(item)}>
            <Plus className="h-3 w-3" />
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <span className="min-w-20 text-right font-semibold">{formatCurrency(item.price * item.quantity)}</span>
          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full text-muted-foreground hover:text-destructive" onClick={() => onRemove(item)}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}