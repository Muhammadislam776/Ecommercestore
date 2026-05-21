'use client';

import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useWishlistStore } from '@/store/wishlist-store';

type WishlistButtonProps = {
  productId: string;
  title: string;
};

export function WishlistButton({ productId, title }: WishlistButtonProps) {
  const isWishlisted = useWishlistStore((state) => state.isWishlisted(productId));
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);

  return (
    <Button
      type="button"
      variant={isWishlisted ? 'accent' : 'outline'}
      onClick={() => toggleWishlist(productId)}
      aria-pressed={isWishlisted}
      aria-label={`${isWishlisted ? 'Remove from' : 'Add to'} wishlist for ${title}`}
    >
      <Heart className={isWishlisted ? 'mr-2 h-4 w-4 fill-current' : 'mr-2 h-4 w-4'} />
      {isWishlisted ? 'Saved' : 'Wishlist'}
    </Button>
  );
}