// ─────────────────────────────────────────────────────────
// Cart Store — Zustand
//
// This manages the shopping cart across the entire app.
// persist() saves the cart to localStorage automatically
// so it survives page refreshes.
// ─────────────────────────────────────────────────────────

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "@/types/woocommerce";


// ── Store Shape ───────────────────────────────────────────
// This defines everything the cart can hold and do
interface CartStore {
  items: CartItem[];

  addItem:        (item: CartItem) => void;
  removeItem:     (productId: number, variationId?: number) => void;
  updateQuantity: (productId: number, quantity: number, variationId?: number) => void;
  clearCart:      () => void;
  totalItems:     () => number;
  totalPrice:     () => number;
}


// ── Store ─────────────────────────────────────────────────
export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({

      // Starting state — empty cart
      items: [],


      // ── Add Item ────────────────────────────────────────
      // If the exact same product + variation is already
      // in the cart, increase quantity instead of duplicating
      addItem: (item) => {
        set((state) => {
          const existing = state.items.find(
            (i) =>
              i.productId  === item.productId &&
              i.variationId === item.variationId
          );

          if (existing) {
            // product already in cart — bump the quantity
            return {
              items: state.items.map((i) =>
                i.productId  === item.productId &&
                i.variationId === item.variationId
                  ? { ...i, quantity: i.quantity + item.quantity }
                  : i
              ),
            };
          }

          // new product — add to the end of the list
          return { items: [...state.items, item] };
        });
      },


      // ── Remove Item ─────────────────────────────────────
      // Removes a product from the cart completely
      removeItem: (productId, variationId) => {
        set((state) => ({
          items: state.items.filter(
            (i) =>
              !(i.productId === productId && i.variationId === variationId)
          ),
        }));
      },


      // ── Update Quantity ──────────────────────────────────
      // Changes the quantity of a specific item.
      // If quantity drops to 0 or below, removes the item.
      updateQuantity: (productId, quantity, variationId) => {
        if (quantity <= 0) {
          get().removeItem(productId, variationId);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.productId  === productId &&
            i.variationId === variationId
              ? { ...i, quantity }
              : i
          ),
        }));
      },


      // ── Clear Cart ───────────────────────────────────────
      // Empties the entire cart — used after a successful order
      clearCart: () => set({ items: [] }),


      // ── Total Items ──────────────────────────────────────
      // Returns total number of items (counts quantities)
      // e.g. 2x Hoodie + 1x Beanie = 3
      totalItems: () =>
        get().items.reduce((sum, i) => sum + i.quantity, 0),


      // ── Total Price ──────────────────────────────────────
      // Returns the total cart value as a number
      // e.g. 2x 5600 + 1x 1500 = 12700
      totalPrice: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),

    }),

    // ── Persist Config ────────────────────────────────────
    // This is what saves the cart to localStorage
    // "evolve-cart" is the key used in the browser storage
    {
      name: "evolve-cart",
    }
  )
);