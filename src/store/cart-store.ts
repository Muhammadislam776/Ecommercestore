import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { CartItem } from '@/types/commerce';
import { getCartItemKey } from '@/lib/cart';

type CartStore = {
  items: CartItem[];
  isOpen: boolean;
  couponCode: string | null;
  hydrated: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, variantKey?: string) => void;
  updateQuantity: (productId: string, quantity: number, variantKey?: string) => void;
  clearCart: () => void;
  toggleCart: (open?: boolean) => void;
  setCouponCode: (code: string | null) => void;
  setItems: (items: CartItem[]) => void;
  setHydrated: (hydrated: boolean) => void;
  itemCount: () => number;
  subtotal: () => number;
};

const storage = typeof window !== 'undefined' ? createJSONStorage(() => window.localStorage) : undefined;

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      couponCode: null,
      hydrated: false,
      addItem: (item) =>
        set((state) => {
          const incomingKey = getCartItemKey(item);
          const existing = state.items.find((cartItem) => getCartItemKey(cartItem) === incomingKey);

          if (existing) {
            return {
              items: state.items.map((cartItem) =>
                getCartItemKey(cartItem) === incomingKey
                  ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
                  : cartItem
              )
            };
          }

          return { items: [...state.items, item] };
        }),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((cartItem) => cartItem.productId !== productId)
        })),
      updateQuantity: (productId, quantity, variantKey) =>
        set((state) => ({
          items: state.items
            .map((cartItem) =>
              cartItem.productId === productId && (variantKey ? (cartItem.variantKey ?? 'default') === variantKey : true)
                ? { ...cartItem, quantity }
                : cartItem
            )
            .filter((cartItem) => cartItem.quantity > 0)
        })),
      clearCart: () => set({ items: [], couponCode: null }),
      toggleCart: (open) =>
        set(() => ({
          isOpen: typeof open === 'boolean' ? open : !get().isOpen
        })),
      setCouponCode: (code) => set({ couponCode: code?.trim() ? code.trim().toUpperCase() : null }),
      setItems: (items) => set({ items }),
      setHydrated: (hydrated) => set({ hydrated }),
      itemCount: () => get().items.reduce((total, item) => total + item.quantity, 0),
      subtotal: () => get().items.reduce((total, item) => total + item.price * item.quantity, 0)
    }),
    {
      name: 'aurelia-cart',
      storage,
      partialize: (state) => ({
        items: state.items,
        couponCode: state.couponCode
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      }
    }
  )
);