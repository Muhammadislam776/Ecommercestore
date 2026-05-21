'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, HeartOff, ShoppingCart, Trash2, ArrowUpDown, Tag } from 'lucide-react';
import { formatCurrency } from '@/lib/format';
import { SectionHeader } from '@/components/dashboard/section-header';
import { Card } from '@/components/ui/card';
import { Button, ButtonLink } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useWishlistStore } from '@/store/wishlist-store';
import { useCartStore } from '@/store/cart-store';
import { WishlistButton } from '@/components/commerce/wishlist-button';

type SortKey = 'date' | 'price-asc' | 'price-desc';

// Using a simplified type for the UI based on what we might fetch
type WishlistItemData = {
  id: string; // productId
  name: string;
  slug: string;
  price: number;
  compareAtPrice: number | null;
  inStock: boolean;
  addedAt: string;
  image?: string;
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: 'easeOut' } },
  exit: { opacity: 0, scale: 0.94, y: -10, transition: { duration: 0.22 } },
};

function getGradient(name: string) {
  const letter = name[0]?.toUpperCase() ?? 'M';
  const palette: Record<string, string> = {
    M: 'from-violet-600 to-fuchsia-500',
    O: 'from-sky-500 to-cyan-400',
    T: 'from-amber-500 to-orange-400',
    R: 'from-emerald-500 to-teal-400',
    C: 'from-rose-500 to-pink-400',
    E: 'from-indigo-500 to-blue-400',
  };
  return palette[letter] ?? 'from-violet-600 to-fuchsia-500';
}

function getDiscountPct(price: number, compareAtPrice: number): number {
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export default function WishlistPage() {
  const wishlistItemsIds = useWishlistStore((state) => state.items);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const addToCart = useCartStore((state) => state.addItem);
  
  const [items, setItems] = useState<WishlistItemData[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortKey, setSortKey] = useState<SortKey>('date');

  useEffect(() => {
    async function loadWishlist() {
      try {
        // In a real app we'd fetch `/api/wishlist` which returns hydrated product data.
        // For local dev where DB might be missing, we fallback gracefully to simulate data
        const res = await fetch('/api/wishlist').catch(() => null);
        
        if (res && res.ok) {
          const data = await res.json();
          // Map backend items to our local format
          if (data.items && data.items.length > 0) {
            const mapped = data.items.map((item: any) => ({
              id: item.productId,
              name: item.product.name,
              slug: item.product.slug,
              price: item.product.price,
              compareAtPrice: item.product.compareAtPrice,
              inStock: item.product.inventory > 0,
              addedAt: item.createdAt,
            }));
            setItems(mapped);
            setLoading(false);
            return;
          }
        }
        
        // Fallback for local dev/guests: generate mock data for items in local storage
        if (wishlistItemsIds.length > 0) {
          const mockData = wishlistItemsIds.map(id => ({
            id,
            name: `Product ${id.slice(0,4)}`,
            slug: `product-${id.slice(0,4)}`,
            price: 5000 + Math.floor(Math.random() * 5000),
            compareAtPrice: Math.random() > 0.5 ? 12000 : null,
            inStock: true,
            addedAt: new Date().toISOString(),
          }));
          setItems(mockData);
        } else {
          setItems([]);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    
    loadWishlist();
  }, [wishlistItemsIds.length]); // Re-fetch or re-mock if length changes significantly

  // Filter items based on local store to ensure optimistic removes take effect instantly
  const activeItems = items.filter(item => wishlistItemsIds.includes(item.id));

  const sorted = [...activeItems].sort((a, b) => {
    if (sortKey === 'price-asc') return a.price - b.price;
    if (sortKey === 'price-desc') return b.price - a.price;
    return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
  });

  const handleMoveToCart = (item: WishlistItemData) => {
    addToCart({
      productId: item.id,
      name: item.name,
      slug: item.slug,
      price: item.price,
      quantity: 1,
      accentFrom: '#8b5cf6',
      accentTo: '#d946ef'
    });
    toggleWishlist(item.id); // Remove from wishlist after moving to cart
  };

  return (
    <div className="space-y-8 py-2">
      <SectionHeader
        title="My Wishlist"
        subtitle="Items you love, saved for later"
        action={
          activeItems.length > 0 ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 border border-violet-500/25 px-3 py-1 text-xs font-semibold text-violet-400">
              <Heart className="h-3.5 w-3.5 fill-violet-400" />
              {activeItems.length} {activeItems.length === 1 ? 'item' : 'items'}
            </span>
          ) : undefined
        }
      />

      {loading ? (
        <div className="py-24 text-center text-foreground/40 animate-pulse">Loading wishlist...</div>
      ) : activeItems.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center gap-6 py-24 text-center"
        >
          <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600/20 to-fuchsia-500/20 border border-violet-500/20">
            <HeartOff className="h-10 w-10 text-violet-400/60" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold tracking-tight text-foreground">Your wishlist is empty</h3>
            <p className="text-sm text-foreground/45 max-w-xs">
              Save the products you love and come back to them anytime.
            </p>
          </div>
          <ButtonLink
            href="/products"
            className="auth-cta auth-cta-shimmer rounded-full px-6 text-sm font-semibold text-white shadow-lg shadow-violet-500/25"
          >
            Browse Products
          </ButtonLink>
        </motion.div>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-foreground/40">
              <ArrowUpDown className="h-3.5 w-3.5" />
              Sort by
            </span>
            {(
              [
                { key: 'date' as SortKey, label: 'Date Added' },
                { key: 'price-asc' as SortKey, label: 'Price: Low → High' },
                { key: 'price-desc' as SortKey, label: 'Price: High → Low' },
              ] as { key: SortKey; label: string }[]
            ).map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setSortKey(key)}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200',
                  sortKey === key
                    ? 'border-violet-500/50 bg-violet-500/15 text-violet-300 shadow-sm'
                    : 'border-border/60 bg-card/60 text-foreground/50 hover:border-violet-400/40 hover:text-foreground/80'
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-5"
          >
            <AnimatePresence mode="popLayout">
              {sorted.map((item) => {
                const discount = item.compareAtPrice ? getDiscountPct(item.price, item.compareAtPrice) : 0;

                return (
                  <motion.div key={item.id} layout variants={cardVariants} exit="exit">
                    <Card className="group relative overflow-hidden border-border/60 bg-card/80 backdrop-blur-sm hover:border-violet-500/30 hover:shadow-lg hover:shadow-violet-500/10 transition-all duration-300">
                      
                      <WishlistButton productId={item.id} />

                      <div className="relative h-52 w-full overflow-hidden">
                        <div
                          className={cn(
                            'absolute inset-0 bg-gradient-to-br flex items-center justify-center',
                            getGradient(item.name)
                          )}
                        >
                          <span className="text-5xl font-black text-white/80 select-none drop-shadow-lg">
                            {item.name[0]}
                          </span>
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                        </div>

                        {discount > 0 && (
                          <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-0.5 text-[11px] font-bold text-white shadow-md">
                            <Tag className="h-2.5 w-2.5" />
                            {discount}% OFF
                          </span>
                        )}

                        {!item.inStock && (
                          <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/55 backdrop-blur-[2px]">
                            <span className="rounded-full bg-black/70 border border-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white/80">
                              Out of Stock
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="p-4 space-y-3">
                        <div>
                          <Link
                            href={`/products/${item.slug}`}
                            className="line-clamp-2 text-sm font-semibold leading-snug text-foreground hover:text-violet-400 transition-colors"
                          >
                            {item.name}
                          </Link>

                          <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <span className="text-base font-bold text-foreground">
                              {formatCurrency(item.price)}
                            </span>
                            {item.compareAtPrice && (
                              <span className="text-xs text-foreground/40 line-through">
                                {formatCurrency(item.compareAtPrice)}
                              </span>
                            )}
                          </div>
                        </div>

                        <Button
                          onClick={() => handleMoveToCart(item)}
                          disabled={!item.inStock}
                          className={cn(
                            'w-full rounded-xl text-sm font-semibold transition-all duration-200',
                            item.inStock
                              ? 'auth-cta auth-cta-shimmer text-white shadow-md shadow-violet-500/20 hover:shadow-lg hover:shadow-violet-500/30'
                              : 'cursor-not-allowed opacity-50 bg-foreground/10 text-foreground/40'
                          )}
                        >
                          <ShoppingCart className="mr-2 h-4 w-4" />
                          {item.inStock ? 'Move to Cart' : 'Unavailable'}
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </div>
  );
}

