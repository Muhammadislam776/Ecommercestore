'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, ShoppingBag, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Route } from 'next';
import { navigation } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { Button, ButtonLink } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/store/cart-store';

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const itemCount = useCartStore((state) => state.itemCount());
  const toggleCart = useCartStore((state) => state.toggleCart);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 font-display text-lg font-semibold tracking-tight">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-glow">
            <Sparkles className="h-5 w-5" />
          </span>
          Aurelia
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href as Route}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground',
                pathname === item.href && 'bg-accent text-accent-foreground'
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Button variant="outline" className="relative" onClick={() => toggleCart(true)}>
            <ShoppingBag className="mr-2 h-4 w-4" />
            Cart
            {itemCount > 0 ? <Badge className="ml-2 border-0 bg-sky-500 text-white">{itemCount}</Badge> : null}
          </Button>
          <ButtonLink href="/sign-in">Sign in</ButtonLink>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Button variant="ghost" size="icon" onClick={() => setMobileOpen((value) => !value)} aria-label="Toggle navigation">
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-border bg-background md:hidden"
          >
            <div className="container flex flex-col gap-2 py-4">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href as Route}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'rounded-2xl px-4 py-3 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground',
                    pathname === item.href && 'bg-accent text-accent-foreground'
                  )}
                >
                  {item.label}
                </Link>
              ))}

              <Button variant="outline" className="justify-between" onClick={() => toggleCart(true)}>
                <span className="flex items-center gap-2">
                  <ShoppingBag className="h-4 w-4" />
                  Cart
                </span>
                {itemCount > 0 ? <Badge className="border-0 bg-sky-500 text-white">{itemCount}</Badge> : null}
              </Button>

              <ButtonLink href="/sign-in" onClick={() => setMobileOpen(false)}>
                Sign in
              </ButtonLink>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}