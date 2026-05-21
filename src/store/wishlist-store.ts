import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type WishlistStore = {
  items: string[];
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => Promise<void>;
  setItems: (productIds: string[]) => void;
  clearWishlist: () => void;
};

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      isWishlisted: (productId) => get().items.includes(productId),
      
      setItems: (productIds) => set({ items: productIds }),
      
      toggleWishlist: async (productId) => {
        const isCurrentlyWishlisted = get().items.includes(productId);
        
        // Optimistic update
        set((state) => ({
          items: isCurrentlyWishlisted
            ? state.items.filter((item) => item !== productId)
            : [...state.items, productId]
        }));
        
        // Background sync (fire and forget, fails silently if guest)
        try {
          await fetch('/api/wishlist', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId }),
          });
        } catch (error) {
          // If the network request fails entirely, we might want to revert the optimistic update
          // but for a wishlist it's generally fine to leave the local state.
          console.error('Failed to sync wishlist with server', error);
        }
      },
      
      clearWishlist: () => set({ items: [] })
    }),
    {
      name: 'aurelia-wishlist',
      storage: createJSONStorage(() => localStorage)
    }
  )
);