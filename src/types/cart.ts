import type { Product } from "./product";
import type { OrderStatus } from "./enums";

/**
 * A single item in the shopping cart — a product with a mutable quantity.
 */
export interface CartItem {
  readonly product: Product;
  quantity: number;
}

/**
 * Computed summary of the current cart state.
 */
export interface CartSummary {
  readonly items: readonly CartItem[];
  readonly subtotal: number;
  readonly deliveryFee: number;
  readonly discount: number;
  readonly total: number;
  readonly itemCount: number;
}

/**
 * Supported delivery methods.
 */
export type DeliveryMethod = "delivery" | "pickup";

/**
 * Supported payment methods.
 */
export type PaymentMethod = "card" | "cash";

/**
 * Form data collected during the checkout flow.
 */
export interface CheckoutFormData {
  readonly deliveryMethod: DeliveryMethod;
  readonly paymentMethod: PaymentMethod;
  readonly promoCode?: string;
  readonly notes?: string;
}

/**
 * A placed order with its lifecycle status.
 * Uses the `OrderStatus` enum for type-safe status tracking.
 */
export interface Order {
  readonly id: string;
  readonly items: readonly CartItem[];
  readonly total: number;
  readonly status: OrderStatus;
  readonly createdAt: string;
}
