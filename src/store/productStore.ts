import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { Product, Category, ProductFilter } from "@/types/product";
import {
  fetchProducts,
  fetchProductById,
  fetchCategories,
} from "@/data/mockAPI";

/* ─────────────────────────────────────────────
 * State shape (data only)
 * ───────────────────────────────────────────── */
export interface ProductStateData {
  /** Full list of products (may be filtered) */
  products: Product[];
  /** All available categories */
  categories: Category[];
  /** Currently viewed product detail */
  selectedProduct: Product | null;
  /** Active filter criteria */
  filter: ProductFilter;
  /** Whether any async fetch is in progress */
  isLoading: boolean;
  /** Human-readable error message, or null */
  error: string | null;
}

/* ─────────────────────────────────────────────
 * Actions
 * ───────────────────────────────────────────── */
export interface ProductActions {
  /** Fetch products with optional filter criteria */
  loadProducts: (filter?: ProductFilter) => Promise<void>;
  /** Fetch all categories */
  loadCategories: () => Promise<void>;
  /** Fetch a single product by ID and set it as selectedProduct */
  loadProductById: (id: string) => Promise<void>;
  /** Merge partial filter values into the current filter */
  setFilter: (filter: Partial<ProductFilter>) => void;
  /** Reset filter to empty */
  clearFilter: () => void;
  /** Clear the selectedProduct */
  clearSelectedProduct: () => void;
  /** Get products that have a discount (originalPrice > price) */
  getExclusiveOffers: () => Product[];
  /** Get the top-rated products (up to 6) */
  getBestSelling: () => Product[];
  /** Get products by a specific category ID */
  getProductsByCategory: (categoryId: string) => Product[];
}

export type ProductState = ProductStateData & ProductActions;

/* ─────────────────────────────────────────────
 * Initial state
 * ───────────────────────────────────────────── */
const initialState: ProductStateData = {
  products: [],
  categories: [],
  selectedProduct: null,
  filter: {},
  isLoading: false,
  error: null,
};

/* ─────────────────────────────────────────────
 * Store
 * ───────────────────────────────────────────── */
export const useProductStore = create<ProductState>()(
  devtools(
    (set, get) => ({
      ...initialState,

      loadProducts: async (filter?: ProductFilter): Promise<void> => {
        set({ isLoading: true, error: null }, false, "products/load/start");
        try {
          const products = await fetchProducts(filter);
          set(
            { products, isLoading: false },
            false,
            "products/load/success"
          );
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to load products";
          set(
            { error: message, isLoading: false },
            false,
            "products/load/error"
          );
        }
      },

      loadCategories: async (): Promise<void> => {
        set({ isLoading: true, error: null }, false, "categories/load/start");
        try {
          const categories = await fetchCategories();
          set(
            { categories, isLoading: false },
            false,
            "categories/load/success"
          );
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to load categories";
          set(
            { error: message, isLoading: false },
            false,
            "categories/load/error"
          );
        }
      },

      loadProductById: async (id: string): Promise<void> => {
        set({ isLoading: true, error: null }, false, "product/loadById/start");
        try {
          const product = await fetchProductById(id);
          set(
            { selectedProduct: product ?? null, isLoading: false },
            false,
            "product/loadById/success"
          );
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to load product";
          set(
            { error: message, isLoading: false },
            false,
            "product/loadById/error"
          );
        }
      },

      setFilter: (filter: Partial<ProductFilter>): void => {
        set(
          (state) => ({ filter: { ...state.filter, ...filter } }),
          false,
          "products/setFilter"
        );
      },

      clearFilter: (): void => {
        set({ filter: {} }, false, "products/clearFilter");
      },

      clearSelectedProduct: (): void => {
        set({ selectedProduct: null }, false, "product/clearSelected");
      },

      getExclusiveOffers: (): Product[] => {
        return get().products.filter(
          (p) =>
            p.originalPrice !== undefined && p.originalPrice > p.price
        );
      },

      getBestSelling: (): Product[] => {
        return [...get().products]
          .sort((a, b) => b.rating - a.rating)
          .slice(0, 6);
      },

      getProductsByCategory: (categoryId: string): Product[] => {
        return get().products.filter((p) => p.categoryId === categoryId);
      },
    }),
    { name: "ProductStore" }
  )
);
