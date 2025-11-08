import type { Product } from "@/@types/product.type";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
    product: Product;
    quantity: number;
};

type CartStore = {
    items: CartItem[];
    addToCart: (product: Product, quantity?: number) => void;
    removeFromCart: (id: number) => void;
    updateQuantity: (id: number, quantity: number) => void;
    clearCart: () => void;
    totalItems: number;
    totalPrice: number;
};

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],

            addToCart: (product, quantity = 1) => {
                const existing = get().items.find(i => i.product.id === product.id);
                if (existing) {
                    set({
                        items: get().items.map(i =>
                            i.product.id === product.id
                                ? { ...i, quantity: i.quantity + quantity }
                                : i
                        ),
                    });
                } else {
                    set({ items: [...get().items, { product, quantity }] });
                }
            },

            removeFromCart: id =>
                set({ items: get().items.filter(i => i.product.id !== id) }),

            updateQuantity: (id, quantity) => {
                if (quantity <= 0)
                    return set({ items: get().items.filter(i => i.product.id !== id) });
                set({
                    items: get().items.map(i =>
                        i.product.id === id ? { ...i, quantity } : i
                    ),
                });
            },

            clearCart: () => set({ items: [] }),

            get totalItems() {
                return get().items.reduce((sum, i) => sum + i.quantity, 0);
            },

            get totalPrice() {
                return get().items.reduce(
                    (sum, i) => sum + i.product.price * i.quantity,
                    0
                );
            },
        }),
        {
            name: "cart-storage", // localStorage key
        }
    )
);
