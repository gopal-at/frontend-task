"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useProductStore } from "@/store/productStore";
import { useAuthStore } from "@/store/authStore";
import { ProductCard } from "@/components/product";
import type { Category } from "@/types/product";

/* ─────────────────────────────────────────────
 * Loading skeleton components
 * ───────────────────────────────────────────── */

function ProductCardSkeleton() {
  return (
    <div className="flex flex-col rounded-xl border border-gray-lighter p-4">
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
  );
}

function SectionSkeleton() {
  return (
    <div className="flex gap-4 overflow-hidden px-6 pb-2">
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="w-40 shrink-0 sm:w-44 lg:w-48">
          <ProductCardSkeleton />
        </div>
      ))}
    </div>
  );
}

function CategoryChipSkeleton() {
  return (
    <div className="flex gap-3 overflow-hidden px-6 pb-2">
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} className="h-10 w-36 shrink-0 animate-pulse rounded-xl bg-gray-lightest" />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
 * Category chip component
 * ───────────────────────────────────────────── */

function CategoryChip({ category }: { readonly category: Category }) {
  return (
    <Link
      href={`/category/${category.id}`}
      id={`category-chip-${category.id}`}
      className="flex shrink-0 items-center gap-2.5 rounded-xl border px-4 py-2.5 transition-all duration-200 hover:shadow-md"
      style={{
        backgroundColor: category.color,
        borderColor: category.borderColor,
      }}
    >
      <Image
        src={category.image}
        alt={category.name}
        width={24}
        height={24}
        className="h-6 w-6 object-contain"
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
      <span className="whitespace-nowrap text-sm font-semibold text-dark">
        {category.name}
      </span>
    </Link>
  );
}

/* ─────────────────────────────────────────────
 * Section header component
 * ───────────────────────────────────────────── */

interface SectionHeaderProps {
  readonly title: string;
  readonly seeAllHref: string;
}

function SectionHeader({ title, seeAllHref }: SectionHeaderProps) {
  return (
    <div className="mb-4 flex items-center justify-between px-6">
      <h2 className="text-xl font-bold text-dark">{title}</h2>
      <Link
        href={seeAllHref}
        className="text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
      >
        See all
      </Link>
    </div>
  );
}

/* ─────────────────────────────────────────────
 * Home page
 * ───────────────────────────────────────────── */

export default function HomePage() {
  const {
    products,
    categories,
    loadProducts,
    loadCategories,
    isLoading,
    getExclusiveOffers,
    getBestSelling,
  } = useProductStore();
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    void loadProducts();
    void loadCategories();
  }, [loadProducts, loadCategories]);

  const exclusiveOffers = getExclusiveOffers();
  const bestSelling = getBestSelling();

  return (
    <main id="home-screen" className="min-h-screen bg-white pb-24 lg:pb-8">
      {/* ── Header (mobile only — desktop TopNav handles this) ── */}
      <header className="flex flex-col items-center px-6 pb-4 pt-8 lg:hidden">
        <div className="mb-1.5">
          <Image
            src="/images/nectar-logo.png"
            alt="Nectar"
            width={28}
            height={28}
            className="h-7 w-7 object-contain"
          />
        </div>
        <div className="flex items-center gap-1.5 text-sm text-gray">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2C8 2 5 5 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5 16 2 12 2Z" fill="#4C4F4D" />
            <circle cx="12" cy="9" r="3" fill="white" />
          </svg>
          <span className="font-medium">
            {user?.location?.area ?? "Dhaka"}, {user?.location?.zone ?? "Bangladesh"}
          </span>
        </div>
      </header>

      {/* ── Search bar ── */}
      <div className="px-6 pb-6 lg:pt-4">
        <Link
          href="/search"
          id="search-link"
          className="flex items-center gap-3 rounded-2xl bg-gray-lightest px-5 py-3.5 transition-colors hover:bg-gray-lighter/60"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#181725" strokeWidth="1.5" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21L16.5 16.5" />
          </svg>
          <span className="text-sm text-gray">Search Store</span>
        </Link>
      </div>

      {/* ── Promotional banner ── */}
      <div className="mb-6 px-6">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-category-green">
          <div className="flex items-center justify-between px-6 py-6 sm:py-8">
            <div>
              <p className="mb-1 text-lg font-bold text-dark sm:text-xl">
                Fresh Vegetables
              </p>
              <p className="text-sm text-gray">
                Get Up To <span className="font-bold text-primary">40% OFF</span>
              </p>
            </div>
            <div className="text-5xl sm:text-6xl">🥬</div>
          </div>
          {/* Decorative dots */}
          <div className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 rounded-full bg-primary/5" />
          <div className="pointer-events-none absolute -bottom-6 -left-6 h-20 w-20 rounded-full bg-primary/5" />
        </div>
      </div>

      {/* ── Exclusive Offers (horizontal scroll) ── */}
      <section className="mb-8" aria-labelledby="exclusive-heading">
        <SectionHeader title="Exclusive Offer" seeAllHref="/search?filter=offers" />

        {isLoading ? (
          <SectionSkeleton />
        ) : exclusiveOffers.length > 0 ? (
          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 scrollbar-hide">
            {exclusiveOffers.map((product) => (
              <div
                key={product.id}
                className="w-40 shrink-0 snap-start sm:w-44 lg:w-48"
              >
                <ProductCard product={product} variant="compact" />
              </div>
            ))}
          </div>
        ) : (
          <p className="px-6 text-sm text-gray">No exclusive offers right now</p>
        )}
      </section>

      {/* ── Best Selling (horizontal scroll) ── */}
      <section className="mb-8" aria-labelledby="bestselling-heading">
        <SectionHeader title="Best Selling" seeAllHref="/search?sort=rating" />

        {isLoading ? (
          <SectionSkeleton />
        ) : (
          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 scrollbar-hide">
            {bestSelling.map((product) => (
              <div
                key={product.id}
                className="w-40 shrink-0 snap-start sm:w-44 lg:w-48"
              >
                <ProductCard product={product} variant="compact" />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── Categories (horizontal scroll) ── */}
      <section className="mb-8" aria-labelledby="categories-heading">
        <SectionHeader title="Groceries" seeAllHref="/search" />

        {isLoading ? (
          <CategoryChipSkeleton />
        ) : (
          <div className="flex snap-x gap-3 overflow-x-auto px-6 pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <CategoryChip key={cat.id} category={cat} />
            ))}
          </div>
        )}
      </section>

      {/* ── All Products (responsive grid) ── */}
      <section className="px-6" aria-labelledby="all-products-heading">
        <div className="mb-4 flex items-center justify-between">
          <h2 id="all-products-heading" className="text-xl font-bold text-dark">
            All Products
          </h2>
          <span className="text-sm text-gray">
            {products.length} items
          </span>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {Array.from({ length: 8 }, (_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
