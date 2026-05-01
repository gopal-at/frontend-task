import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";
import type { Product } from "@/types/product";

/* ─────────────────────────────────────────────
 * State shape (data only)
 * ───────────────────────────────────────────── */
export interface FavoriteStateData {
  /** List of favorited products */
  favorites: Product[];
}

/* ─────────────────────────────────────────────
 * Actions
 * ───────────────────────────────────────────── */
export interface FavoriteActions {
  /** Add a product to favorites (no-op if already present) */
  addFavorite: (product: Product) => void;
  /** Remove a product from favorites by ID */
  removeFavorite: (productId: string) => void;
  /** Toggle a product's favorite status */
  toggleFavorite: (product: Product) => void;
  /** Check if a product is in favorites */
  isFavorite: (productId: string) => boolean;
  /** Get the total count of favorites */
  getFavoriteCount: () => number;
  /** Remove all favorites */
  clearFavorites: () => void;
}

export type FavoriteState = FavoriteStateData & FavoriteActions;

/* ─────────────────────────────────────────────
 * Initial state
 * ───────────────────────────────────────────── */
const initialState: FavoriteStateData = {
  favorites: [],
};

/* ─────────────────────────────────────────────
 * Store
 * ───────────────────────────────────────────── */
export const useFavoriteStore = create<FavoriteState>()(
  devtools(
    persist(
      (set, get) => ({
        ...initialState,

        addFavorite: (product: Product): void => {
          set((state) => {
            const alreadyExists = state.favorites.some(
              (f) => f.id === product.id
            );
            if (alreadyExists) {
              return state;
            }
            return { favorites: [...state.favorites, product] };
          }, false, "favorites/add");
        },

        removeFavorite: (productId: string): void => {
          set(
            (state) => ({
              favorites: state.favorites.filter((f) => f.id !== productId),
            }),
            false,
            "favorites/remove"
          );
        },

        toggleFavorite: (product: Product): void => {
          const isFav = get().isFavorite(product.id);
          if (isFav) {
            get().removeFavorite(product.id);
          } else {
            get().addFavorite(product);
          }
        },

        isFavorite: (productId: string): boolean => {
          return get().favorites.some((f) => f.id === productId);
        },

        getFavoriteCount: (): number => {
          return get().favorites.length;
        },

        clearFavorites: (): void => {
          set({ ...initialState }, false, "favorites/clear");
        },
      }),
      {
        name: "grocery-favorites",
      }
    ),
    { name: "FavoriteStore" }
  )
);
