import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/@types/product.type";

type FavoriteStore = {
    favorites: Product[];
    addToFavorites: (product: Product) => void;
    removeFromFavorites: (id: number) => void;
};

export const useFavoriteStore = create<FavoriteStore>()(
    persist(
        (set, get) => ({
            favorites: [],
            addToFavorites: (product) => {
                const exists = get().favorites.find(p => p.id === product.id);
                if (!exists) set({ favorites: [...get().favorites, product] });
            },
            removeFromFavorites: (id) => {
                set({ favorites: get().favorites.filter(p => p.id !== id) });
            },
        }),
        { name: "favorite-storage" }
    )
);
