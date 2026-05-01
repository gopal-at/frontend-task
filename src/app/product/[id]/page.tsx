"use client";

import { useEffect, useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useProductStore } from "@/store/productStore";
import { useCartStore } from "@/store/cartStore";
import { useFavoriteStore } from "@/store/favoriteStore";
import { ProductCard } from "@/components/product";
import type { NutritionInfo } from "@/types/product";

/* ─────────────────────────────────────────────
 * Nutrition label map — friendly display names
 * ───────────────────────────────────────────── */
const NUTRITION_LABELS: Readonly<Record<keyof NutritionInfo, string>> = {
  calories: "Calories",
  fat: "Total Fat",
  protein: "Protein",
  carbs: "Carbohydrates",
  fiber: "Dietary Fiber",
};

/* ─────────────────────────────────────────────
 * Star rating component
 * ───────────────────────────────────────────── */
function StarRating({
  rating,
  reviewCount,
}: {
  readonly rating: number;
  readonly reviewCount: number;
}) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }, (_, i) => {
          const filled = i < Math.floor(rating);
          const half = !filled && i < rating;
          return (
            <svg
              key={i}
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill={filled ? "#F3603F" : half ? "url(#halfStar)" : "#E2E2E2"}
            >
              {half && (
                <defs>
                  <linearGradient id="halfStar">
                    <stop offset="50%" stopColor="#F3603F" />
                    <stop offset="50%" stopColor="#E2E2E2" />
                  </linearGradient>
                </defs>
              )}
              <path d="M8 1L10 5.5L15 6L11.5 9.5L12.5 14.5L8 12L3.5 14.5L4.5 9.5L1 6L6 5.5L8 1Z" />
            </svg>
          );
        })}
      </div>
      <span className="text-sm text-gray">
        {rating.toFixed(1)} ({reviewCount})
      </span>
    </div>
  );
}

/* ─────────────────────────────────────────────
 * Loading skeleton
 * ───────────────────────────────────────────── */
function ProductDetailSkeleton() {
  return (
    <main className="min-h-screen bg-white pb-28">
      <div className="flex h-72 items-center justify-center bg-gray-lightest sm:h-80 lg:h-96">
        <div className="h-40 w-40 animate-pulse rounded-xl bg-gray-lighter" />
      </div>
      <div className="mx-auto max-w-4xl px-6 pt-6">
        <div className="mb-2 h-8 w-3/4 animate-pulse rounded bg-gray-lightest" />
        <div className="mb-6 h-4 w-1/3 animate-pulse rounded bg-gray-lightest" />
        <div className="mb-6 flex items-center justify-between">
          <div className="h-10 w-32 animate-pulse rounded-xl bg-gray-lightest" />
          <div className="h-8 w-20 animate-pulse rounded bg-gray-lightest" />
        </div>
        <div className="mb-2 h-4 w-full animate-pulse rounded bg-gray-lightest" />
        <div className="mb-2 h-4 w-5/6 animate-pulse rounded bg-gray-lightest" />
        <div className="h-4 w-2/3 animate-pulse rounded bg-gray-lightest" />
      </div>
    </main>
  );
}

/* ─────────────────────────────────────────────
 * Not found state
 * ───────────────────────────────────────────── */
function ProductNotFound() {
  return (
    <main
      id="product-not-found"
      className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center"
    >
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-lightest">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#B1B1B1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M16 16S14.5 14 12 14S8 16 8 16" />
          <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="3" />
          <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="3" />
        </svg>
      </div>
      <h1 className="mb-2 text-xl font-bold text-dark">Product Not Found</h1>
      <p className="mb-8 max-w-xs text-sm text-gray">
        Sorry, we couldn&apos;t find the product you&apos;re looking for. It may have been removed or the link is incorrect.
      </p>
      <Link
        href="/home"
        className="rounded-[18px] bg-primary px-8 py-3 text-base font-semibold text-white transition-all duration-200 hover:bg-primary-dark"
      >
        Back to Home
      </Link>
    </main>
  );
}

/* ─────────────────────────────────────────────
 * Product detail page
 * ───────────────────────────────────────────── */
export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const productId = typeof params.id === "string" ? params.id : "";

  const {
    selectedProduct,
    products,
    categories,
    loadProductById,
    loadProducts,
    loadCategories,
    isLoading,
    clearSelectedProduct,
  } = useProductStore();

  const { addItem, getItemQuantity, incrementItem, decrementItem } = useCartStore();
  const { toggleFavorite, isFavorite } = useFavoriteStore();

  const [showNutrition, setShowNutrition] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);

  // Fetch product + all products (for similar section) + categories (for breadcrumb)
  useEffect(() => {
    if (productId) {
      void loadProductById(productId).then(() => setHasLoaded(true));
      void loadProducts();
      void loadCategories();
    }

    return () => {
      clearSelectedProduct();
    };
  }, [productId, loadProductById, loadProducts, loadCategories, clearSelectedProduct]);

  // Derive data from selected product
  const qty = selectedProduct ? getItemQuantity(selectedProduct.id) : 0;
  const favorited = selectedProduct ? isFavorite(selectedProduct.id) : false;

  const hasDiscount =
    selectedProduct?.originalPrice !== undefined &&
    selectedProduct.originalPrice > selectedProduct.price;

  const discountPercent = hasDiscount && selectedProduct?.originalPrice
    ? Math.round(
        ((selectedProduct.originalPrice - selectedProduct.price) / selectedProduct.originalPrice) * 100
      )
    : 0;

  // Find category name for breadcrumb
  const categoryMeta = useMemo(
    () => categories.find((c) => c.id === selectedProduct?.categoryId),
    [categories, selectedProduct?.categoryId]
  );

  // Similar products — same category, exclude current
  const similarProducts = useMemo(
    () =>
      products
        .filter(
          (p) =>
            p.categoryId === selectedProduct?.categoryId &&
            p.id !== selectedProduct?.id
        )
        .slice(0, 6),
    [products, selectedProduct?.categoryId, selectedProduct?.id]
  );

  // ── Loading state ──
  if (isLoading && !hasLoaded) {
    return <ProductDetailSkeleton />;
  }

  // ── Not found state ──
  if (hasLoaded && !selectedProduct) {
    return <ProductNotFound />;
  }

  // ── Guard: still waiting ──
  if (!selectedProduct) {
    return <ProductDetailSkeleton />;
  }

  return (
    <main id="product-screen" className="min-h-screen bg-white pb-28 lg:pb-8">
      {/* ── Desktop: Side-by-side layout ── */}
      <div className="mx-auto max-w-5xl lg:flex lg:gap-10 lg:px-6 lg:pt-6">
        {/* ── Image Section ── */}
        <div className="relative lg:w-1/2">
          {/* Image container */}
          <div className="relative flex h-72 items-center justify-center rounded-b-3xl bg-gray-lightest sm:h-80 lg:h-full lg:min-h-[420px] lg:rounded-2xl">
            {/* Back button */}
            <button
              id="product-back-btn"
              type="button"
              onClick={() => router.back()}
              className="absolute left-6 top-8 z-10 flex h-10 w-10 items-center justify-center rounded-lg bg-white/80 text-dark backdrop-blur-sm transition-colors hover:bg-white lg:top-6"
              aria-label="Go back"
            >
              <svg width="10" height="18" viewBox="0 0 10 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M9 1L1 9L9 17" />
              </svg>
            </button>

            {/* Share button (desktop) */}
            <button
              id="product-share-btn"
              type="button"
              className="absolute right-6 top-8 z-10 hidden h-10 w-10 items-center justify-center rounded-lg bg-white/80 text-dark backdrop-blur-sm transition-colors hover:bg-white lg:flex lg:top-6"
              aria-label="Share product"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V12" />
                <polyline points="16 6 12 2 8 6" />
                <line x1="12" y1="2" x2="12" y2="15" />
              </svg>
            </button>

            {/* Discount badge */}
            {hasDiscount && (
              <span className="absolute left-6 top-20 z-10 rounded-lg bg-primary px-2.5 py-1 text-xs font-bold text-white lg:top-16">
                Save {discountPercent}%
              </span>
            )}

            {/* Product image */}
            <Image
              src={selectedProduct.image}
              alt={selectedProduct.name}
              width={200}
              height={200}
              className="h-48 w-48 object-contain transition-transform duration-300 hover:scale-105 sm:h-52 sm:w-52 lg:h-64 lg:w-64"
              priority
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = "none";
                const parent = target.parentElement;
                if (parent) {
                  const fallback = document.createElement("div");
                  fallback.className = "text-7xl";
                  fallback.textContent = "🛒";
                  parent.appendChild(fallback);
                }
              }}
            />
          </div>
        </div>

        {/* ── Details Section ── */}
        <div className="px-6 pt-6 lg:w-1/2 lg:px-0 lg:pt-0">
          {/* Breadcrumb */}
          <nav
            id="product-breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-sm"
            aria-label="Breadcrumb"
          >
            <Link href="/home" className="text-gray transition-colors hover:text-primary">
              Home
            </Link>
            <svg width="6" height="10" viewBox="0 0 6 10" fill="none" stroke="#B1B1B1" strokeWidth="1.5" strokeLinecap="round">
              <path d="M1 1L5 5L1 9" />
            </svg>
            {categoryMeta && (
              <>
                <Link
                  href={`/category/${categoryMeta.id}`}
                  className="text-gray transition-colors hover:text-primary"
                >
                  {categoryMeta.name}
                </Link>
                <svg width="6" height="10" viewBox="0 0 6 10" fill="none" stroke="#B1B1B1" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M1 1L5 5L1 9" />
                </svg>
              </>
            )}
            <span className="truncate font-medium text-dark">
              {selectedProduct.name}
            </span>
          </nav>

          {/* Title + Favorite */}
          <div className="mb-3 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-dark sm:text-3xl">
                {selectedProduct.name}
              </h1>
              <p className="mt-1 text-sm text-gray">
                {selectedProduct.quantity}{selectedProduct.unit}
              </p>
            </div>
            <button
              id="toggle-favorite-btn"
              type="button"
              onClick={() => toggleFavorite(selectedProduct)}
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                favorited
                  ? "bg-error/10 text-error"
                  : "text-gray hover:bg-gray-lightest hover:text-error"
              }`}
              aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill={favorited ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </div>

          {/* Rating */}
          <div className="mb-5">
            <StarRating
              rating={selectedProduct.rating}
              reviewCount={selectedProduct.reviewCount}
            />
          </div>

          {/* Quantity controls + Price */}
          <div className="mb-6 flex items-center justify-between rounded-xl bg-gray-lightest/50 p-4">
            <div className="flex items-center gap-4">
              <button
                id="product-decrement-btn"
                type="button"
                onClick={() => decrementItem(selectedProduct.id)}
                disabled={qty === 0}
                className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-gray-lighter bg-white text-gray transition-all hover:border-primary hover:text-primary disabled:opacity-30"
                aria-label="Decrease quantity"
              >
                <svg width="14" height="2" viewBox="0 0 14 2">
                  <path d="M1 1H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>

              <span className="min-w-[2.5rem] text-center text-xl font-bold text-dark">
                {qty}
              </span>

              <button
                id="product-increment-btn"
                type="button"
                onClick={() => {
                  if (qty === 0) addItem(selectedProduct);
                  else incrementItem(selectedProduct.id);
                }}
                className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-primary bg-white text-primary transition-all hover:bg-primary hover:text-white"
                aria-label="Increase quantity"
              >
                <svg width="14" height="14" viewBox="0 0 14 14">
                  <path d="M7 1V13M1 7H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="text-right">
              <span className="text-2xl font-bold text-dark">
                ${selectedProduct.price.toFixed(2)}
              </span>
              {hasDiscount && selectedProduct.originalPrice !== undefined && (
                <p className="text-sm text-gray line-through">
                  ${selectedProduct.originalPrice.toFixed(2)}
                </p>
              )}
            </div>
          </div>

          {/* Divider */}
          <hr className="mb-5 border-gray-lighter" />

          {/* Description — collapsible */}
          <details className="group mb-5" open>
            <summary className="flex cursor-pointer items-center justify-between py-1 text-base font-bold text-dark">
              Product Detail
              <svg
                width="10"
                height="6"
                viewBox="0 0 10 6"
                className="text-dark transition-transform group-open:rotate-180"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                <path d="M1 1L5 5L9 1" />
              </svg>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-gray">
              {selectedProduct.description}
            </p>
          </details>

          <hr className="mb-5 border-gray-lighter" />

          {/* Nutrition — collapsible */}
          {selectedProduct.nutrition && (
            <>
              <div className="mb-5">
                <button
                  id="toggle-nutrition-btn"
                  type="button"
                  onClick={() => setShowNutrition((prev) => !prev)}
                  className="flex w-full items-center justify-between py-1"
                >
                  <h2 className="text-base font-bold text-dark">Nutritions</h2>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-gray-lightest px-2 py-0.5 text-xs font-medium text-gray">
                      100g
                    </span>
                    <svg
                      width="10"
                      height="6"
                      viewBox="0 0 10 6"
                      className={`text-dark transition-transform duration-200 ${showNutrition ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    >
                      <path d="M1 1L5 5L9 1" />
                    </svg>
                  </div>
                </button>

                <div
                  className={`grid overflow-hidden transition-all duration-300 ${
                    showNutrition ? "mt-3 max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="divide-y divide-gray-lighter rounded-xl bg-gray-lightest p-4">
                    {(Object.keys(NUTRITION_LABELS) as (keyof NutritionInfo)[]).map((key) => (
                      <div key={key} className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0">
                        <span className="text-sm text-gray">{NUTRITION_LABELS[key]}</span>
                        <span className="text-sm font-semibold text-dark">
                          {selectedProduct.nutrition?.[key] ?? "—"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <hr className="mb-5 border-gray-lighter" />
            </>
          )}

          {/* Review summary */}
          <div className="mb-6 flex items-center justify-between py-1">
            <h2 className="text-base font-bold text-dark">Review</h2>
            <StarRating
              rating={selectedProduct.rating}
              reviewCount={selectedProduct.reviewCount}
            />
          </div>
        </div>
      </div>

      {/* ── Similar Products Section ── */}
      {similarProducts.length > 0 && (
        <section className="mt-8 border-t border-gray-lighter pt-6" aria-labelledby="similar-heading">
          <div className="mx-auto max-w-5xl">
            <div className="mb-4 flex items-center justify-between px-6">
              <h2 id="similar-heading" className="text-xl font-bold text-dark">
                You Might Also Like
              </h2>
              {categoryMeta && (
                <Link
                  href={`/category/${categoryMeta.id}`}
                  className="text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
                >
                  See all
                </Link>
              )}
            </div>

            <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 scrollbar-hide">
              {similarProducts.map((product) => (
                <div
                  key={product.id}
                  className="w-40 shrink-0 snap-start sm:w-44 lg:w-48"
                >
                  <ProductCard product={product} variant="compact" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Fixed Add to Basket bar (mobile + tablet) ── */}
      <div className="fixed bottom-0 left-0 right-0 z-20 border-t border-gray-lighter bg-white px-6 pb-6 pt-3 lg:static lg:mx-auto lg:mt-6 lg:max-w-5xl lg:border-0 lg:pb-0 lg:pt-0">
        <button
          id="add-to-basket-btn"
          type="button"
          onClick={() => {
            if (qty === 0) addItem(selectedProduct);
            router.push("/cart");
          }}
          className="w-full rounded-[18px] bg-primary px-6 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98]"
        >
          {qty > 0
            ? `Go to Cart • $${(selectedProduct.price * qty).toFixed(2)}`
            : "Add to Basket"}
        </button>
      </div>
    </main>
  );
}
