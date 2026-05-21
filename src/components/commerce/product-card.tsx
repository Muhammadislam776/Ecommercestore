'use client';

import Link from 'next/link';
import { ArrowUpRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Product } from '@/types/commerce';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { formatCurrency } from '@/lib/format';
import { cn } from '@/lib/utils';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.article whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 240, damping: 22 }}>
      <Card className="group overflow-hidden border-border/70 bg-card/80 backdrop-blur-xl">
        <div className={cn('relative h-72 overflow-hidden', product.gradientClass)}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.4),transparent_36%)] opacity-70" />
          <div className="absolute inset-x-6 bottom-6 flex items-center justify-between text-white/90">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/70">{product.category}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">{product.name}</h3>
            </div>
            {product.badge ? <Badge className="border-white/20 bg-white/15 text-white backdrop-blur">{product.badge}</Badge> : null}
          </div>
        </div>

        <CardContent className="space-y-4 pt-6">
          <p className="line-clamp-2 text-sm text-muted-foreground">{product.description}</p>

          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1 text-foreground">
              <Star className="h-4 w-4 fill-current text-amber-400" />
              {product.rating?.toFixed(1)}
            </span>
            <span>{product.reviewCount} reviews</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-xl font-semibold">{formatCurrency(product.price, product.currency)}</div>
            {product.compareAtPrice ? (
              <div className="text-sm text-muted-foreground line-through">{formatCurrency(product.compareAtPrice, product.currency)}</div>
            ) : null}
          </div>
        </CardContent>

        <CardFooter className="justify-between">
          <Link href={`/products/${product.slug}`} className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary">
            View details <ArrowUpRight className="h-4 w-4" />
          </Link>
        </CardFooter>
      </Card>
    </motion.article>
  );
}