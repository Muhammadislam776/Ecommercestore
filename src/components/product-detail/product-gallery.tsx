'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { cn } from '@/lib/utils';

export type ProductGalleryItem = {
  label: string;
  src: string;
  alt: string;
};

type ProductGalleryProps = {
  title: string;
  items: ProductGalleryItem[];
};

export function ProductGallery({ title, items }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = useMemo(() => items[activeIndex] ?? items[0], [activeIndex, items]);

  return (
    <div className="space-y-4">
      <motion.div
        className="group relative aspect-square overflow-hidden rounded-[2rem] border border-border bg-card shadow-glow"
        whileHover={{ scale: 1.01 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      >
        <Image
          src={activeItem.src}
          alt={activeItem.alt}
          fill
          priority
          sizes="(min-width: 1280px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.2),transparent_34%)]" />
        <div className="absolute left-6 top-6 rounded-full bg-background/80 px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground backdrop-blur-xl">
          {title}
        </div>
      </motion.div>

      <div className="grid grid-cols-4 gap-3">
        {items.map((item, index) => (
          <button
            key={item.label}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={cn(
              'group relative aspect-square overflow-hidden rounded-2xl border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              activeIndex === index ? 'border-primary ring-2 ring-primary/20' : 'border-border opacity-80 hover:opacity-100'
            )}
            aria-label={`Show ${item.label} image`}
          >
            <Image src={item.src} alt={item.alt} fill sizes="25vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
            <span className="absolute inset-x-2 bottom-2 rounded-full bg-background/80 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground backdrop-blur-xl">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}