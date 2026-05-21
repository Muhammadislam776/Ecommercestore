'use client';

import { Heart } from 'lucide-react';
import { useWishlistStore } from '@/store/wishlist-store';
import { cn } from '@/lib/utils';

interface WishlistButtonProps {
  productId: string;
  className?: string;
  iconClassName?: string;
}

export function WishlistButton({ productId, className, iconClassName }: WishlistButtonProps) {
  const isWishlisted = useWishlistStore((state) => state.isWishlisted(productId));
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(productId);
      }}
      aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      className={cn(
        'absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-black/30 backdrop-blur-md border border-white/10 text-white transition-all duration-200 hover:scale-110 hover:bg-violet-600/60',
        className
      )}
    >
      <Heart
        className={cn(
          'h-4 w-4 transition-all duration-200',
          isWishlisted ? 'fill-rose-400 text-rose-400' : 'text-white/70',
          iconClassName
        )}
      />
    </button>
  );
}
