/**
 * Wishlist Store — Zustand
 * ─────────────────────────────────────────────────────────
 * Stores wishlisted products in localStorage so they
 * persist across page refreshes and sessions.
 *
 * Stores the full product snapshot (not just ID) so the
 * wishlist tab can display the item without an API call.
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface WishlistItem {
  id:    number;
  name:  string;
  slug:  string;
  price: string;
  image: string;
}

interface WishlistStore {
  items:           WishlistItem[];
  addItem:         (item: WishlistItem) => void;
  removeItem:      (id: number) => void;
  toggleItem:      (item: WishlistItem) => void;
  isWishlisted:    (id: number) => boolean;
  clearWishlist:   () => void;
  totalItems:      () => number;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],

      // Add a product to the wishlist
      addItem: (item) => {
        const exists = get().items.find((i) => i.id === item.id);
        if (exists) return; // Already wishlisted
        set((state) => ({ items: [...state.items, item] }));
      },

      // Remove a product from the wishlist
      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        }));
      },

      // Toggle — adds if not in list, removes if already there
      // This is what the heart button calls
      toggleItem: (item) => {
        const exists = get().items.find((i) => i.id === item.id);
        if (exists) {
          get().removeItem(item.id);
        } else {
          get().addItem(item);
        }
      },

      // Check if a product is currently wishlisted
      // Used to show filled vs outline heart icon
      isWishlisted: (id) => {
        return get().items.some((i) => i.id === id);
      },

      clearWishlist: () => set({ items: [] }),

      totalItems: () => get().items.length,
    }),
    {
      name: "evolve-wishlist", // localStorage key
    }
  )
);
