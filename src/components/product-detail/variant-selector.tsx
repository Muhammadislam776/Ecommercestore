'use client';

import { cn } from '@/lib/utils';

export type ProductVariant = {
  id: string;
  label: string;
  priceModifier: number;
  stock: number;
  colorName: string;
  colorValue: string;
  swatchClass?: string;
};

type VariantSelectorProps = {
  sizes: ProductVariant[];
  colors: ProductVariant[];
  activeSizeId: string;
  activeColorId: string;
  onSelectSize: (variant: ProductVariant) => void;
  onSelectColor: (variant: ProductVariant) => void;
  stock: number;
};

export function VariantSelector({ sizes, colors, activeSizeId, activeColorId, onSelectSize, onSelectColor, stock }: VariantSelectorProps) {
  return (
    <div className="space-y-6">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground">Size</h3>
          <span className="text-sm text-muted-foreground">{stock > 0 ? `${stock} in stock` : 'Out of stock'}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {sizes.map((variant) => (
            <button
              key={variant.id}
              type="button"
              onClick={() => onSelectSize(variant)}
              className={cn(
                'min-w-16 rounded-full border px-4 py-2 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                activeSizeId === variant.id ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-background hover:border-primary/40 hover:bg-accent'
              )}
            >
              {variant.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground">Color</h3>
        <div className="flex flex-wrap gap-3">
          {colors.map((variant) => (
            <button
              key={variant.id}
              type="button"
              onClick={() => onSelectColor(variant)}
              className={cn(
                'group flex items-center gap-3 rounded-full border px-3 py-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                activeColorId === variant.id ? 'border-primary bg-accent' : 'border-border bg-background hover:border-primary/40'
              )}
              aria-label={`Choose ${variant.colorName}`}
            >
              <span className={cn('h-5 w-5 rounded-full border border-white/60 shadow-sm', variant.swatchClass)} aria-hidden="true" />
              <span className="text-sm font-medium">{variant.colorName}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}