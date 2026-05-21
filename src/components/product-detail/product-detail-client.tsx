'use client';

import { useMemo, useState } from 'react';
import type { Product } from '@/types/commerce';
import { Badge } from '@/components/ui/badge';
import { ButtonLink } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { formatCurrency } from '@/lib/format';
import { createProductArt } from '@/lib/product-art';
import { AddToCartButton } from '@/components/commerce/add-to-cart-button';
import { ProductGallery, type ProductGalleryItem } from '@/components/product-detail/product-gallery';
import { ProductTabs } from '@/components/product-detail/product-tabs';
import { StickyPurchaseBar } from '@/components/product-detail/sticky-purchase-bar';
import { VariantSelector, type ProductVariant } from '@/components/product-detail/variant-selector';
import { WishlistButton } from '@/components/product-detail/wishlist-button';

type ProductDetailClientProps = {
  product: Product;
};

const sizes: ProductVariant[] = [
  { id: 'xs', label: 'XS', priceModifier: -800, stock: 12, colorName: 'XS', colorValue: '#ffffff', swatchClass: 'bg-white' },
  { id: 's', label: 'S', priceModifier: -400, stock: 16, colorName: 'S', colorValue: '#f8fafc', swatchClass: 'bg-slate-50' },
  { id: 'm', label: 'M', priceModifier: 0, stock: 24, colorName: 'M', colorValue: '#e2e8f0', swatchClass: 'bg-slate-200' },
  { id: 'l', label: 'L', priceModifier: 400, stock: 18, colorName: 'L', colorValue: '#cbd5e1', swatchClass: 'bg-slate-300' },
  { id: 'xl', label: 'XL', priceModifier: 800, stock: 9, colorName: 'XL', colorValue: '#94a3b8', swatchClass: 'bg-slate-400' }
];

const colors: ProductVariant[] = [
  { id: 'obsidian', label: 'Obsidian', priceModifier: 0, stock: 21, colorName: 'Obsidian', colorValue: '#0f172a', swatchClass: 'bg-slate-950' },
  { id: 'ice', label: 'Ice', priceModifier: 200, stock: 14, colorName: 'Ice', colorValue: '#cbd5e1', swatchClass: 'bg-slate-300' },
  { id: 'ember', label: 'Ember', priceModifier: 300, stock: 11, colorName: 'Ember', colorValue: '#f97316', swatchClass: 'bg-orange-500' }
];

function buildGallery(product: Product): ProductGalleryItem[] {
  return [
    {
      label: 'Front',
      src: createProductArt({ title: product.name, subtitle: 'Front view', accentFrom: product.accentFrom, accentTo: product.accentTo }),
      alt: `${product.name} front view`
    },
    {
      label: 'Detail',
      src: createProductArt({ title: product.name, subtitle: 'Material detail', accentFrom: product.accentTo, accentTo: product.accentFrom }),
      alt: `${product.name} detail view`
    },
    {
      label: 'Side',
      src: createProductArt({ title: product.name, subtitle: 'Side profile', accentFrom: '#0f172a', accentTo: product.accentTo }),
      alt: `${product.name} side view`
    },
    {
      label: 'Lifestyle',
      src: createProductArt({ title: product.name, subtitle: 'Lifestyle context', accentFrom: product.accentFrom, accentTo: '#ffffff' }),
      alt: `${product.name} lifestyle view`
    }
  ];
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [activeSize, setActiveSize] = useState<ProductVariant>(sizes[2]);
  const [activeColor, setActiveColor] = useState<ProductVariant>(colors[0]);

  const gallery = useMemo(() => buildGallery(product), [product]);
  const discount = product.compareAtPrice ? Math.max(0, product.compareAtPrice - product.price) : 0;
  const selectedPrice = product.price + activeSize.priceModifier + activeColor.priceModifier;
  const discountPrice = product.compareAtPrice ? product.compareAtPrice + activeSize.priceModifier + activeColor.priceModifier : null;
  const stockLevel = Math.min(activeSize.stock, activeColor.stock, product.inventory ?? 0);
  const variantLabel = `${activeSize.label} / ${activeColor.label}`;

  return (
    <div className="space-y-10 pb-24 md:pb-10">
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <ProductGallery title={product.name} items={gallery} />

        <Card className="h-fit border-border/70 bg-card/80 backdrop-blur-xl lg:sticky lg:top-24">
          <CardContent className="space-y-6 p-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{product.category}</Badge>
              {product.badge ? <Badge className="bg-sky-500 text-white">{product.badge}</Badge> : null}
              <Badge className={stockLevel > 0 ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}>
                {stockLevel > 0 ? `${stockLevel} in stock` : 'Sold out'}
              </Badge>
            </div>

            <div>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-balance">{product.name}</h1>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{product.description}</p>
            </div>

            <div className="flex items-end gap-3">
              <div className="text-4xl font-semibold">{formatCurrency(selectedPrice, product.currency)}</div>
              {discountPrice ? <div className="pb-1 text-sm text-muted-foreground line-through">{formatCurrency(discountPrice, product.currency)}</div> : null}
            </div>

            {discount > 0 ? (
              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-600 dark:text-emerald-400">
                Save {formatCurrency(discount, product.currency)} compared to the original price.
              </div>
            ) : null}

            <VariantSelector
              sizes={sizes}
              colors={colors}
              activeSizeId={activeSize.id}
              activeColorId={activeColor.id}
              onSelectSize={setActiveSize}
              onSelectColor={setActiveColor}
              stock={stockLevel}
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <AddToCartButton product={{ ...product, price: selectedPrice }} quantity={1} size={activeSize.label} color={activeColor.label} variantLabel={variantLabel} />
              <WishlistButton productId={product.id} title={product.name} />
            </div>

            <div className="rounded-2xl border border-border bg-background p-4 text-sm leading-6 text-muted-foreground">
              <p className="font-medium text-foreground">Stock availability</p>
              <p className="mt-1">Ships from current stock. Low-stock variants show live inventory so customers can act with confidence.</p>
            </div>

            <div className="rounded-2xl border border-border bg-background p-4 text-sm leading-6 text-muted-foreground">
              <p className="font-medium text-foreground">Need help choosing?</p>
              <p className="mt-1">Reach out to support or compare the size guide in the details tabs below.</p>
            </div>

            <div className="flex flex-wrap gap-3 text-sm">
              <ButtonLink href="/checkout" variant="outline">
                Buy now
              </ButtonLink>
              <ButtonLink href="#details" variant="ghost">
                View details
              </ButtonLink>
            </div>
          </CardContent>
        </Card>
      </div>

      <section id="details" className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-sky-500">Product details</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">Everything a customer needs to decide</h2>
          </div>
        </div>

        <ProductTabs description={product.description} details={product.details} rating={product.rating ?? 4.8} reviewCount={product.reviewCount ?? 0} />
      </section>

      <StickyPurchaseBar product={product} price={selectedPrice} size={activeSize.label} color={activeColor.label} variantLabel={variantLabel} />
    </div>
  );
}