'use client';

import { ShoppingBag } from 'lucide-react';
import type { Product } from '@/types/commerce';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/store/cart-store';
import type { CartItem } from '@/types/commerce';

type AddToCartButtonProps = {
  product: Product;
  quantity?: number;
  size?: string;
  color?: string;
  variantLabel?: string;
};

export function AddToCartButton({ product, quantity = 1, size, color, variantLabel }: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);
  const toggleCart = useCartStore((state) => state.toggleCart);
  const cartItem: CartItem = {
    productId: product.id,
    variantKey: [size ?? 'default', color ?? 'default', variantLabel ?? 'default'].join('|'),
    name: product.name,
    slug: product.slug,
    price: product.price,
    quantity,
    accentFrom: product.accentFrom,
    accentTo: product.accentTo,
    size,
    color,
    variantLabel
  };

  return (
    <Button
      onClick={() => {
        addItem(cartItem);
        toggleCart(true);
      }}
    >
      <ShoppingBag className="mr-2 h-4 w-4" />
      Add to cart
    </Button>
  );
}