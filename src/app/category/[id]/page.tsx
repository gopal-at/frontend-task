"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useProductStore } from "@/store/productStore";
import { ProductCard } from "@/components/product";
import type { ProductCategory } from "@/types/enums";
import type { ProductSortBy } from "@/types/product";

/** Sort options for the category filter bar */
const SORT_OPTIONS: readonly { readonly value: ProductSortBy; readonly label: string }[] = [
  { value: "name", label: "Name A-Z" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
] as const;

/**
 * Dynamic category page — `/category/[id]`
 *
 * Uses `useParams()` to extract the category ID from the URL.
 * Filters products from productStore and renders in a responsive grid.
 */
export default function CategoryPage() {
  const params = useParams();
  const router = useRouter();

  // Extract and type the dynamic route parameter
  const categoryId = typeof params.id === "string" ? params.id : "";

  const {
    products,
    categories,
    loadProducts,
    loadCategories,
    isLoading,
  } = useProductStore();

  const [sortBy, setSortBy] = useState<ProductSortBy>("name");

  // Load products filtered by this category + all categories for breadcrumb
  useEffect(() => {
    if (categoryId) {
      void loadProducts({ categoryId: categoryId as ProductCategory });
      void loadCategories();
    }
  }, [categoryId, loadProducts, loadCategories]);

  // Find the current category metadata
  const category = useMemo(
    () => categories.find((c) => c.id === categoryId),
    [categories, categoryId]
  );

  // Sort products client-side
  const sortedProducts = useMemo(() => {
    const sorted = [...products];
    switch (sortBy) {
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
    }
    return sorted;
  }, [products, sortBy]);

  const categoryName = category?.name ?? categoryId.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <main id="category-screen" className="min-h-screen bg-white pb-24 lg:pb-8">
      {/* ── Header ── */}
      <header className="border-b border-gray-lighter px-6 pb-4 pt-8 lg:pt-4">
        <div className="mx-auto max-w-7xl">
          {/* Back + Title row */}
          <div className="flex items-center gap-4">
            <button
              id="category-back-btn"
              type="button"
              onClick={() => router.back()}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-dark transition-colors hover:bg-gray-lightest"
              aria-label="Go back"
            >
              <svg width="10" height="18" viewBox="0 0 10 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M9 1L1 9L9 17" />
              </svg>
            </button>
            <h1 className="flex-1 text-center text-xl font-bold text-dark lg:text-left">
              {categoryName}
            </h1>
            <div className="w-10 lg:hidden" /> {/* Spacer for centering on mobile */}
          </div>

          {/* ── Breadcrumb (visible on all sizes) ── */}
          <nav
            id="category-breadcrumb"
            className="mt-3 flex items-center gap-1.5 text-sm"
            aria-label="Breadcrumb"
          >
            <Link href="/home" className="text-gray transition-colors hover:text-primary">
              Home
            </Link>
            <svg width="6" height="10" viewBox="0 0 6 10" fill="none" stroke="#B1B1B1" strokeWidth="1.5" strokeLinecap="round">
              <path d="M1 1L5 5L1 9" />
            </svg>
            <span className="font-medium text-dark">
              {categoryName}
            </span>
          </nav>
        </div>
      </header>

      {/* ── Content ── */}
      <div className="mx-auto max-w-7xl px-6">
        {/* ── Filter / Sort bar ── */}
        <div className="flex items-center justify-between py-4">
          <p className="text-sm text-gray">
            {isLoading ? (
              <span className="inline-block h-4 w-20 animate-pulse rounded bg-gray-lightest" />
            ) : (
              <>{sortedProducts.length} {sortedProducts.length === 1 ? "product" : "products"}</>
            )}
          </p>

          <div className="flex items-center gap-2">
            <label htmlFor="category-sort" className="sr-only">
              Sort by
            </label>
            <div className="relative">
              <select
                id="category-sort"
                value={sortBy}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  setSortBy(e.target.value as ProductSortBy)
                }
                className="appearance-none rounded-lg border border-gray-lighter bg-white py-2 pl-3 pr-8 text-sm text-dark outline-none transition-colors focus:border-primary"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray">
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M1 1L5 5L9 1" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* ── Category color banner ── */}
        {category && (
          <div
            className="mb-6 flex items-center gap-3 rounded-xl border px-5 py-4"
            style={{
              backgroundColor: category.color,
              borderColor: category.borderColor,
            }}
          >
            <div
              className="flex h-10 w-10 items-center justify-center rounded-lg"
              style={{ backgroundColor: `${category.borderColor}20` }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={category.borderColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6V20C3 21.1 3.9 22 5 22H19C20.1 22 21 21.1 21 20V6L18 2H6Z" />
                <path d="M3 6H21" />
                <path d="M16 10C16 12.21 14.21 14 12 14C9.79 14 8 12.21 8 10" />
              </svg>
            </div>
            <div>
              <h2 className="text-base font-bold text-dark">{category.name}</h2>
              <p className="text-xs text-gray">{sortedProducts.length} items available</p>
            </div>
          </div>
        )}

        {/* ── Loading state ── */}
        {isLoading && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="flex flex-col rounded-xl border border-gray-lighter p-4">
                <div className="mb-4 flex h-24 items-center justify-center">
                  <div className="h-20 w-20 animate-pulse rounded-lg bg-gray-lightest" />
                </div>
                <div className="mb-2 h-4 w-3/4 animate-pulse rounded bg-gray-lightest" />
                <div className="mb-3 h-3 w-1/2 animate-pulse rounded bg-gray-lightest" />
                <div className="mt-auto flex items-center justify-between">
                  <div className="h-5 w-14 animate-pulse rounded bg-gray-lightest" />
                  <div className="h-10 w-10 animate-pulse rounded-[14px] bg-gray-lightest" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── Empty state ── */}
        {!isLoading && sortedProducts.length === 0 && (
          <div
            id="category-empty"
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-lightest">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#B1B1B1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21L16.65 16.65" />
                <path d="M8 11H14" />
              </svg>
            </div>
            <h2 className="mb-2 text-lg font-bold text-dark">
              No products found
            </h2>
            <p className="mb-8 max-w-xs text-sm text-gray">
              We couldn&apos;t find any products in {categoryName}. Try browsing other categories.
            </p>
            <Link
              href="/home"
              className="rounded-[18px] bg-primary px-8 py-3 text-base font-semibold text-white transition-all duration-200 hover:bg-primary-dark"
            >
              Browse All Products
            </Link>
          </div>
        )}

        {/* ── Product grid ── */}
        {!isLoading && sortedProducts.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
