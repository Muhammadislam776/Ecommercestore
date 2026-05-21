'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useSession } from 'next-auth/react';
import { useCartStore } from '@/store/cart-store';
import { getCartItemKey } from '@/lib/cart';

function mergeItems(localItems = [], serverItems = []) {
  const merged = new Map<string, (typeof localItems)[number]>();

  [...serverItems, ...localItems].forEach((item) => {
    const key = getCartItemKey(item);
    const existing = merged.get(key);

    if (existing) {
      merged.set(key, { ...existing, quantity: existing.quantity + item.quantity });
      return;
    }

    merged.set(key, item);
  });

  return Array.from(merged.values());
}

export function CartSyncProvider() {
  const { data: session, status } = useSession();
  const hydrated = useCartStore((state) => state.hydrated);
  const items = useCartStore((state) => state.items);
  const couponCode = useCartStore((state) => state.couponCode);
  const setItems = useCartStore((state) => state.setItems);
  const setCouponCode = useCartStore((state) => state.setCouponCode);
  const setHydrated = useCartStore((state) => state.setHydrated);
  const lastSyncedUserId = useRef<string | null>(null);
  const syncSignature = useMemo(() => JSON.stringify({ items, couponCode }), [items, couponCode]);

  useEffect(() => {
    if (status === 'loading') {
      return;
    }

    if (!hydrated) {
      setHydrated(true);
    }

    const userId = session?.user?.id ?? null;

    if (!userId || lastSyncedUserId.current === userId) {
      return;
    }

    lastSyncedUserId.current = userId;

    const hydrateCart = async () => {
      const response = await fetch('/api/cart');
      const payload = (await response.json()) as { items?: typeof items; couponCode?: string | null };

      const mergedItems = mergeItems(items, payload.items ?? []);
      setItems(mergedItems);
      setCouponCode(payload.couponCode ?? couponCode ?? null);
    };

    void hydrateCart();
  }, [couponCode, hydrated, items, session?.user?.id, setCouponCode, setHydrated, setItems, status]);

  useEffect(() => {
    if (status !== 'authenticated' || !session?.user?.id || !hydrated) {
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => {
      void fetch('/api/cart', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        signal: controller.signal,
        body: JSON.stringify({ items, couponCode })
      });
    }, 350);

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [couponCode, hydrated, items, session?.user?.id, status, syncSignature]);

  return null;
}