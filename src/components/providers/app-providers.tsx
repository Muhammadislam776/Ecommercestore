'use client';

import type { ReactNode } from 'react';
import { SessionProvider } from 'next-auth/react';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { CartSyncProvider } from '@/components/cart/cart-sync-provider';

type AppProvidersProps = {
  children: ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <SessionProvider>
      <ThemeProvider>
        <CartSyncProvider />
        {children}
        <CartDrawer />
        <Toaster />
      </ThemeProvider>
    </SessionProvider>
  );
}