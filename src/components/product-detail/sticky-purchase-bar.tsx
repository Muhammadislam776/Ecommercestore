'use client';

import { ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/format';
import { AddToCartButton } from '@/components/commerce/add-to-cart-button';
import type { Product } from '@/types/commerce';

type StickyPurchaseBarProps = {
  product: Product;
  price: number;
  size: string;
  color: string;
  variantLabel: string;
};

export function StickyPurchaseBar({ product, price, size, color, variantLabel }: StickyPurchaseBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 py-3 backdrop-blur-xl md:hidden">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{product.name}</p>
          <p className="text-xs text-muted-foreground">
            {variantLabel} · {formatCurrency(price, product.currency)}
          </p>
        </div>
        <AddToCartButton product={product} quantity={1} size={size} color={color} variantLabel={variantLabel} />
      </div>
    </div>
  );
}