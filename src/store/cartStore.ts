import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";
import type { Product } from "@/types/product";
import type { CartItem, CartSummary } from "@/types/cart";

/* ─────────────────────────────────────────────
 * Constants
 * ───────────────────────────────────────────── */
const DELIVERY_FEE = 2.99;

/* ─────────────────────────────────────────────
 * State shape (data only)
 * ───────────────────────────────────────────── */
export interface CartStateData {
  /** All items currently in the cart */
  items: CartItem[];
  /** Whether the checkout bottom-sheet is visible */
  isCheckoutOpen: boolean;
}

/* ─────────────────────────────────────────────
 * Actions
 * ───────────────────────────────────────────── */
export interface CartActions {
  /** Add a product to cart (increments quantity if already present) */
  addItem: (product: Product) => void;
  /** Remove a product entirely from the cart */
  removeItem: (productId: string) => void;
  /** Set the exact quantity for a cart item (removes if ≤ 0) */
  updateQuantity: (productId: string, quantity: number) => void;
  /** Increment a cart item's quantity by 1 */
  incrementItem: (productId: string) => void;
  /** Decrement a cart item's quantity by 1 (removes if reaching 0) */
  decrementItem: (productId: string) => void;
  /** Remove all items and close checkout */
  clearCart: () => void;
  /** Get the current quantity of a specific product in the cart */
  getItemQuantity: (productId: string) => number;
  /** Compute the full cart summary (subtotal, fees, total, count) */
  getSummary: () => CartSummary;
  /** Toggle the checkout bottom-sheet visibility */
  toggleCheckout: () => void;
}

export type CartState = CartStateData & CartActions;

/* ─────────────────────────────────────────────
 * Initial state
 * ───────────────────────────────────────────── */
const initialState: CartStateData = {
  items: [],
  isCheckoutOpen: false,
};

/* ─────────────────────────────────────────────
 * Helpers
 * ───────────────────────────────────────────── */
function findItemIndex(items: CartItem[], productId: string): number {
  return items.findIndex((item) => item.product.id === productId);
}

function computeSummary(items: CartItem[]): CartSummary {
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const deliveryFee = items.length > 0 ? DELIVERY_FEE : 0;
  const discount = 0;
  const total = subtotal + deliveryFee - discount;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return { items, subtotal, deliveryFee, discount, total, itemCount };
}

/* ─────────────────────────────────────────────
 * Store
 * ───────────────────────────────────────────── */
export const useCartStore = create<CartState>()(
  devtools(
    persist(
      (set, get) => ({
        ...initialState,

        addItem: (product: Product): void => {
          set((state) => {
            const index = findItemIndex(state.items, product.id);

            if (index >= 0) {
              const updatedItems = state.items.map((item, i) =>
                i === index
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              );
              return { items: updatedItems };
            }

            const newItem: CartItem = { product, quantity: 1 };
            return { items: [...state.items, newItem] };
          }, false, "cart/addItem");
        },

        removeItem: (productId: string): void => {
          set(
            (state) => ({
              items: state.items.filter(
                (item) => item.product.id !== productId
              ),
            }),
            false,
            "cart/removeItem"
          );
        },

        updateQuantity: (productId: string, quantity: number): void => {
          if (quantity <= 0) {
            get().removeItem(productId);
            return;
          }

          set(
            (state) => ({
              items: state.items.map((item) =>
                item.product.id === productId
                  ? { ...item, quantity }
                  : item
              ),
            }),
            false,
            "cart/updateQuantity"
          );
        },

        incrementItem: (productId: string): void => {
          set(
            (state) => ({
              items: state.items.map((item) =>
                item.product.id === productId
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            }),
            false,
            "cart/incrementItem"
          );
        },

        decrementItem: (productId: string): void => {
          const { items } = get();
          const index = findItemIndex(items, productId);
          if (index < 0) return;

          const item = items[index];
          if (!item || item.quantity <= 1) {
            get().removeItem(productId);
            return;
          }

          set(
            (state) => ({
              items: state.items.map((i) =>
                i.product.id === productId
                  ? { ...i, quantity: i.quantity - 1 }
                  : i
              ),
            }),
            false,
            "cart/decrementItem"
          );
        },

        clearCart: (): void => {
          set({ ...initialState }, false, "cart/clearCart");
        },

        getItemQuantity: (productId: string): number => {
          const item = get().items.find(
            (i) => i.product.id === productId
          );
          return item?.quantity ?? 0;
        },

        getSummary: (): CartSummary => {
          return computeSummary(get().items);
        },

        toggleCheckout: (): void => {
          set(
            (state) => ({ isCheckoutOpen: !state.isCheckoutOpen }),
            false,
            "cart/toggleCheckout"
          );
        },
      }),
      {
        name: "grocery-cart",
        partialize: (state): Pick<CartStateData, "items"> => ({
          items: state.items,
        }),
      }
    ),
    { name: "CartStore" }
  )
);
