/**
 * Mock API — client-side data layer with simulated network delay.
 *
 * All functions return Promises that resolve after a configurable timeout
 * to mimic real API latency. In production these would be replaced by
 * Next.js Server Actions or fetch() calls to a REST/GraphQL backend.
 */

import type { Product, Category, ProductFilter, ProductSortBy } from "@/types/product";
import type { CartItem, Order } from "@/types/cart";
import { OrderStatus } from "@/types/enums";
import productsData from "./products.json";

/* ─────────────────────────────────────────────
 * Configuration
 * ───────────────────────────────────────────── */

/** Base delay in milliseconds to simulate network round-trip */
const SIMULATED_DELAY_MS = 400;

/** Probability that placeOrder will succeed (0–1) */
const ORDER_SUCCESS_RATE = 0.85;

/* ─────────────────────────────────────────────
 * Internal helpers
 * ───────────────────────────────────────────── */

/** Simulate network latency with an optional jitter range */
function delay(ms: number = SIMULATED_DELAY_MS): Promise<void> {
  const jitter = Math.random() * 100;
  return new Promise((resolve) => setTimeout(resolve, ms + jitter));
}

/** Generate a unique order ID */
function generateOrderId(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `ORD-${timestamp}-${random}`.toUpperCase();
}

/** Type-safe cast of the JSON data */
const allProducts: Product[] = productsData.products as Product[];
const allCategories: Category[] = productsData.categories as Category[];

/** Apply sort to a product array (mutates the array) */
function applySortBy(products: Product[], sortBy: ProductSortBy): void {
  switch (sortBy) {
    case "price-asc":
      products.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      products.sort((a, b) => b.price - a.price);
      break;
    case "name":
      products.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "rating":
      products.sort((a, b) => b.rating - a.rating);
      break;
  }
}

/* ─────────────────────────────────────────────
 * Product APIs
 * ───────────────────────────────────────────── */

/**
 * Fetch products with optional filtering, search, and sort.
 *
 * @param category - Filter by category ID (e.g. "fresh-fruits")
 * @returns Filtered list of products matching all criteria
 *
 * @example
 * ```ts
 * const fruits = await getProducts("fresh-fruits");
 * const all = await getProducts();
 * ```
 */
export async function getProducts(category?: string): Promise<Product[]> {
  await delay();

  let results = [...allProducts];

  if (category) {
    results = results.filter((p) => p.categoryId === category);
  }

  return results;
}

/**
 * Fetch products using the full filter object.
 * Supports category, text search, price range, stock filter, and sort.
 *
 * @param filter - Partial filter criteria; omitted fields are unconstrained
 */
export async function fetchProducts(
  filter?: ProductFilter
): Promise<Product[]> {
  await delay();

  let results = [...allProducts];

  if (filter?.categoryId) {
    results = results.filter((p) => p.categoryId === filter.categoryId);
  }

  if (filter?.searchQuery) {
    const query = filter.searchQuery.toLowerCase().trim();
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
    );
  }

  if (filter?.minPrice !== undefined) {
    const min = filter.minPrice;
    results = results.filter((p) => p.price >= min);
  }

  if (filter?.maxPrice !== undefined) {
    const max = filter.maxPrice;
    results = results.filter((p) => p.price <= max);
  }

  if (filter?.inStockOnly) {
    results = results.filter((p) => p.inStock);
  }

  if (filter?.sortBy) {
    applySortBy(results, filter.sortBy);
  }

  return results;
}

/**
 * Search products by name or description with debounce-friendly API.
 *
 * @param query - Search text (case-insensitive, matches name + description)
 * @returns Products matching the search query, sorted by relevance (name match first)
 *
 * @example
 * ```ts
 * const results = await searchProducts("apple");
 * // Returns: Red Apple, Apple & Grape Juice, etc.
 * ```
 */
export async function searchProducts(query: string): Promise<Product[]> {
  await delay(SIMULATED_DELAY_MS / 2); // Search should feel snappy

  const normalizedQuery = query.toLowerCase().trim();

  if (!normalizedQuery) {
    return [];
  }

  const results = allProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(normalizedQuery) ||
      p.description.toLowerCase().includes(normalizedQuery)
  );

  // Sort by relevance: name matches first, then description-only matches
  results.sort((a, b) => {
    const aNameMatch = a.name.toLowerCase().includes(normalizedQuery);
    const bNameMatch = b.name.toLowerCase().includes(normalizedQuery);

    if (aNameMatch && !bNameMatch) return -1;
    if (!aNameMatch && bNameMatch) return 1;
    return a.name.localeCompare(b.name);
  });

  return results;
}

/**
 * Fetch a single product by its unique ID.
 *
 * @param id - Product ID (e.g. "prod-001")
 * @returns The product, or undefined if not found
 */
export async function fetchProductById(
  id: string
): Promise<Product | undefined> {
  await delay();
  return allProducts.find((p) => p.id === id);
}

/* ─────────────────────────────────────────────
 * Category APIs
 * ───────────────────────────────────────────── */

/**
 * Fetch all product categories.
 */
export async function fetchCategories(): Promise<Category[]> {
  await delay();
  return [...allCategories];
}

/**
 * Fetch a single category by ID.
 *
 * @param id - Category ID (e.g. "fresh-fruits")
 */
export async function fetchCategoryById(
  id: string
): Promise<Category | undefined> {
  await delay();
  return allCategories.find((c) => c.id === id);
}

/* ─────────────────────────────────────────────
 * Order APIs
 * ───────────────────────────────────────────── */

/**
 * Place an order with the given cart items.
 * Simulates a payment flow with a configurable success rate.
 *
 * @param items - Cart items to order (product + quantity)
 * @returns The confirmed Order object
 * @throws Error if payment processing "fails" (simulated ~15% failure rate)
 *
 * @example
 * ```ts
 * try {
 *   const order = await placeOrder(cartItems);
 *   console.log("Order placed:", order.id);
 * } catch (err) {
 *   console.error("Payment failed:", err.message);
 * }
 * ```
 */
export async function placeOrder(items: CartItem[]): Promise<Order> {
  // Longer delay to simulate payment processing
  await delay(SIMULATED_DELAY_MS * 3);

  if (items.length === 0) {
    throw new Error("Cannot place an order with an empty cart.");
  }

  const success = Math.random() < ORDER_SUCCESS_RATE;

  if (!success) {
    throw new Error(
      "Payment processing failed. Please check your payment details and try again."
    );
  }

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const order: Order = {
    id: generateOrderId(),
    items,
    total: Math.round(total * 100) / 100,
    status: OrderStatus.CONFIRMED,
    createdAt: new Date().toISOString(),
  };

  return order;
}

/* ─────────────────────────────────────────────
 * Utility APIs
 * ───────────────────────────────────────────── */

/**
 * Get the total number of available products.
 */
export async function getProductCount(): Promise<number> {
  await delay(SIMULATED_DELAY_MS / 4);
  return allProducts.length;
}

/**
 * Get products that are currently discounted (have originalPrice > price).
 */
export async function getExclusiveOffers(): Promise<Product[]> {
  await delay();
  return allProducts.filter(
    (p) => p.originalPrice !== undefined && p.originalPrice > p.price
  );
}

/**
 * Get the top-rated products.
 *
 * @param limit - Max number of products to return (default 6)
 */
export async function getBestSelling(limit: number = 6): Promise<Product[]> {
  await delay();
  return [...allProducts]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}
