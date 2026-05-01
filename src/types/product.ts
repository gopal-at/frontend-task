import type { ProductCategory, ProductUnit } from "./enums";

/**
 * Nutritional information per 100g serving.
 * All values include their unit suffix (e.g. "89kcal", "0.3g").
 */
export interface NutritionInfo {
  readonly calories: string;
  readonly fat: string;
  readonly protein: string;
  readonly carbs: string;
  readonly fiber: string;
}

/**
 * A grocery product with pricing, categorization, and optional nutrition data.
 */
export interface Product {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly price: number;
  readonly originalPrice?: number;
  readonly image: string;
  readonly unit: ProductUnit;
  readonly quantity: number;
  readonly categoryId: ProductCategory;
  readonly nutrition?: NutritionInfo;
  readonly rating: number;
  readonly reviewCount: number;
  readonly inStock: boolean;
}

/**
 * A product category with display metadata (colors match Figma pastels).
 */
export interface Category {
  readonly id: ProductCategory;
  readonly name: string;
  readonly image: string;
  readonly color: string;
  readonly borderColor: string;
}

/**
 * Sort direction options for product listing.
 */
export type ProductSortBy = "price-asc" | "price-desc" | "name" | "rating";

/**
 * Filter criteria for querying products.
 * All fields are optional — omitted fields apply no constraint.
 */
export interface ProductFilter {
  readonly categoryId?: ProductCategory;
  readonly searchQuery?: string;
  readonly minPrice?: number;
  readonly maxPrice?: number;
  readonly inStockOnly?: boolean;
  readonly sortBy?: ProductSortBy;
}
