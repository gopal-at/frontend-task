/**
 * Unit of measurement for product quantities.
 */
export enum ProductUnit {
  KG = "kg",
  GRAM = "g",
  LITRE = "L",
  ML = "ml",
  PIECE = "pcs",
  DOZEN = "doz",
  PACK = "pack",
  BOTTLE = "bottle",
  BAG = "bag",
}

/**
 * Product category identifiers matching the Figma design's grocery sections.
 * Used as route params (e.g. `/category/fresh-fruits`) and for filtering.
 */
export enum ProductCategory {
  FRESH_FRUITS = "fresh-fruits",
  COOKING_OIL = "cooking-oil",
  MEAT_FISH = "meat-fish",
  BAKERY = "bakery",
  DAIRY = "dairy",
  BEVERAGES = "beverages",
}

/**
 * @deprecated Use `ProductCategory` instead. Kept for backward compatibility.
 */
export const CategoryType = ProductCategory;
export type CategoryType = ProductCategory;

/**
 * Lifecycle status of a placed order.
 */
export enum OrderStatus {
  PENDING = "pending",
  CONFIRMED = "confirmed",
  PROCESSING = "processing",
  SHIPPED = "shipped",
  DELIVERED = "delivered",
  CANCELLED = "cancelled",
  FAILED = "failed",
}

/**
 * Steps in the phone-based authentication flow.
 */
export enum AuthStep {
  PHONE = "phone",
  OTP = "otp",
  LOCATION = "location",
  COMPLETE = "complete",
}
