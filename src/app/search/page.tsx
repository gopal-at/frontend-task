"use client";

import { Suspense, useState, useEffect, useCallback, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useDebounce } from "@/hooks/useDebounce";
import { searchProducts } from "@/data/mockAPI";
import { useProductStore } from "@/store/productStore";
import { ProductCard } from "@/components/product";
import type { Product, Category, ProductSortBy } from "@/types/product";

/* ─────────────────────────────────────────────
 * Constants
 * ───────────────────────────────────────────── */
const DEBOUNCE_MS = 300;
const MAX_RECENT_SEARCHES = 8;
const STORAGE_KEY = "grocery-recent-searches";

const SORT_OPTIONS: readonly { readonly value: ProductSortBy | "relevance"; readonly label: string }[] = [
  { value: "relevance", label: "Relevance" },
  { value: "name", label: "Name A-Z" },
  { value: "price-asc", label: "Price: Low" },
  { value: "price-desc", label: "Price: High" },
  { value: "rating", label: "Top Rated" },
] as const;

/* ─────────────────────────────────────────────
 * Recent searches (localStorage)
 * ───────────────────────────────────────────── */
function getRecentSearches(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as string[]) : [];
  } catch {
    return [];
  }
}

function saveRecentSearch(query: string): void {
  if (typeof window === "undefined") return;
  try {
    const recent = getRecentSearches().filter((s) => s !== query);
    recent.unshift(query);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(recent.slice(0, MAX_RECENT_SEARCHES))
    );
  } catch {
    // localStorage unavailable — fail silently
  }
}

function clearRecentSearches(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // fail silently
  }
}

/* ─────────────────────────────────────────────
 * Skeleton loaders
 * ───────────────────────────────────────────── */
function ResultsSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 6 }, (_, i) => (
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
  );
}

/* ─────────────────────────────────────────────
 * Filter sidebar component (desktop)
 * ───────────────────────────────────────────── */
interface FilterSidebarProps {
  readonly categories: Category[];
  readonly selectedCategory: string;
  readonly onSelectCategory: (id: string) => void;
  readonly sortBy: ProductSortBy | "relevance";
  readonly onSortChange: (sort: ProductSortBy | "relevance") => void;
  readonly resultCount: number;
}

function FilterSidebar({
  categories,
  selectedCategory,
  onSelectCategory,
  sortBy,
  onSortChange,
  resultCount,
}: FilterSidebarProps) {
  return (
    <aside className="hidden w-64 shrink-0 lg:block" aria-label="Search filters">
      {/* Sort */}
      <div className="mb-6">
        <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-dark">
          Sort By
        </h3>
        <div className="flex flex-col gap-1">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onSortChange(opt.value)}
              className={`rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                sortBy === opt.value
                  ? "bg-primary/10 font-semibold text-primary"
                  : "text-dark hover:bg-gray-lightest"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="mb-6">
        <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-dark">
          Categories
        </h3>
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => onSelectCategory("")}
            className={`rounded-lg px-3 py-2 text-left text-sm transition-colors ${
              selectedCategory === ""
                ? "bg-primary/10 font-semibold text-primary"
                : "text-dark hover:bg-gray-lightest"
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                selectedCategory === cat.id
                  ? "bg-primary/10 font-semibold text-primary"
                  : "text-dark hover:bg-gray-lightest"
              }`}
            >
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: cat.borderColor }}
              />
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Result count */}
      <div className="rounded-xl bg-gray-lightest px-4 py-3">
        <p className="text-sm text-gray">
          <span className="font-bold text-dark">{resultCount}</span>{" "}
          {resultCount === 1 ? "product" : "products"} found
        </p>
      </div>
    </aside>
  );
}

/* ─────────────────────────────────────────────
 * Search page (inner component using useSearchParams)
 * ───────────────────────────────────────────── */
function SearchPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Initialize query from URL ?q=...
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState<ProductSortBy | "relevance">("relevance");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const debouncedQuery = useDebounce(query, DEBOUNCE_MS);

  const { categories, loadCategories } = useProductStore();

  // Load categories for filter sidebar
  useEffect(() => {
    void loadCategories();
  }, [loadCategories]);

  // Load recent searches on mount
  useEffect(() => {
    setRecentSearches(getRecentSearches());
  }, []);

  // Perform search when debounced query changes
  useEffect(() => {
    const trimmed = debouncedQuery.trim();

    if (!trimmed) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    let cancelled = false;

    const doSearch = async (): Promise<void> => {
      setIsSearching(true);
      const data = await searchProducts(trimmed);

      if (!cancelled) {
        setResults(data);
        setIsSearching(false);
        saveRecentSearch(trimmed);
        setRecentSearches(getRecentSearches());
      }
    };

    void doSearch();

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  // Filter + sort results
  const filteredResults = (() => {
    let filtered = [...results];

    // Category filter
    if (selectedCategory) {
      filtered = filtered.filter((p) => p.categoryId === selectedCategory);
    }

    // Sort
    switch (sortBy) {
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "relevance":
      default:
        // keep API order (already relevance-sorted)
        break;
    }

    return filtered;
  })();

  const handleRecentClick = useCallback(
    (term: string): void => {
      setQuery(term);
      inputRef.current?.focus();
    },
    []
  );

  const handleClearRecent = useCallback((): void => {
    clearRecentSearches();
    setRecentSearches([]);
  }, []);

  const handleCategorySelect = useCallback((id: string): void => {
    setSelectedCategory(id);
  }, []);

  const handleSortChange = useCallback((sort: ProductSortBy | "relevance"): void => {
    setSortBy(sort);
  }, []);

  const hasQuery = query.trim().length > 0;
  const hasResults = filteredResults.length > 0;
  const showEmpty = hasQuery && !isSearching && !hasResults;
  const showRecent = !hasQuery && recentSearches.length > 0;

  return (
    <main id="search-screen" className="min-h-screen bg-white pb-24 lg:pb-8">
      {/* ── Header + Search bar ── */}
      <header className="sticky top-0 z-20 border-b border-gray-lighter bg-white px-6 pb-4 pt-6 lg:pt-4">
        <div className="mx-auto max-w-6xl">
          {/* Back + title */}
          <div className="mb-4 flex items-center gap-4 lg:hidden">
            <button
              id="search-back-btn"
              type="button"
              onClick={() => router.back()}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-dark transition-colors hover:bg-gray-lightest"
              aria-label="Go back"
            >
              <svg width="10" height="18" viewBox="0 0 10 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M9 1L1 9L9 17" />
              </svg>
            </button>
            <h1 className="text-lg font-bold text-dark">Search</h1>
          </div>

          {/* Search input */}
          <div className="flex items-center gap-3 rounded-2xl bg-gray-lightest px-4 py-3">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7C7C7C" strokeWidth="1.5" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21L16.5 16.5" />
            </svg>
            <input
              ref={inputRef}
              id="search-input"
              type="text"
              value={query}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
              placeholder="Search products..."
              autoFocus
              autoComplete="off"
              className="w-full bg-transparent text-sm text-dark outline-none placeholder:text-gray"
            />
            {hasQuery && (
              <button
                id="clear-search-btn"
                type="button"
                onClick={() => {
                  setQuery("");
                  setResults([]);
                  inputRef.current?.focus();
                }}
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-lighter text-dark transition-colors hover:bg-gray"
                aria-label="Clear search"
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M1 1L9 9M9 1L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            )}
          </div>

          {/* Mobile filter chips */}
          {hasQuery && (
            <div className="mt-3 flex items-center gap-2 overflow-x-auto scrollbar-hide lg:hidden">
              {/* Sort pill */}
              <button
                id="mobile-filter-btn"
                type="button"
                onClick={() => setShowMobileFilters((prev) => !prev)}
                className="flex shrink-0 items-center gap-1.5 rounded-full border border-gray-lighter px-3 py-1.5 text-xs font-medium text-dark transition-colors hover:border-primary"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 21V14M4 10V3M12 21V12M12 8V3M20 21V16M20 12V3" strokeLinecap="round" />
                  <path d="M1 14H7M9 8H15M17 16H23" strokeLinecap="round" />
                </svg>
                Filters
              </button>

              {/* Category chips (mobile) */}
              <button
                type="button"
                onClick={() => setSelectedCategory("")}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedCategory === ""
                    ? "bg-primary text-white"
                    : "border border-gray-lighter text-dark hover:border-primary"
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    selectedCategory === cat.id
                      ? "bg-primary text-white"
                      : "border border-gray-lighter text-dark hover:border-primary"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}

          {/* Mobile sort dropdown (conditional) */}
          {showMobileFilters && (
            <div className="mt-2 flex gap-2 lg:hidden">
              <select
                id="mobile-sort"
                value={sortBy}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  setSortBy(e.target.value as ProductSortBy | "relevance")
                }
                className="flex-1 appearance-none rounded-lg border border-gray-lighter bg-white px-3 py-2 text-sm text-dark outline-none focus:border-primary"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </header>

      {/* ── Main content area ── */}
      <div className="mx-auto flex max-w-6xl gap-8 px-6 pt-6">
        {/* Desktop sidebar */}
        {hasQuery && (
          <FilterSidebar
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategorySelect}
            sortBy={sortBy}
            onSortChange={handleSortChange}
            resultCount={filteredResults.length}
          />
        )}

        {/* Results / states area */}
        <div className="flex-1">
          {/* ── Recent searches (shown when query is empty) ── */}
          {showRecent && (
            <section id="recent-searches" className="mb-8">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-bold text-dark">Recent Searches</h2>
                <button
                  id="clear-recent-btn"
                  type="button"
                  onClick={handleClearRecent}
                  className="text-xs font-medium text-primary transition-colors hover:text-primary-dark"
                >
                  Clear all
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => handleRecentClick(term)}
                    className="flex items-center gap-2 rounded-full border border-gray-lighter px-4 py-2 text-sm text-dark transition-colors hover:border-primary hover:text-primary"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    {term}
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* ── Prompt (no query, no recent) ── */}
          {!hasQuery && !showRecent && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gray-lightest">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#B1B1B1" strokeWidth="1.5" strokeLinecap="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21L16.65 16.65" />
                </svg>
              </div>
              <p className="text-base font-semibold text-dark">Search for products</p>
              <p className="mt-1 text-sm text-gray">Find grocery items, brands, and more</p>
            </div>
          )}

          {/* ── Loading ── */}
          {isSearching && <ResultsSkeleton />}

          {/* ── Empty state ── */}
          {showEmpty && (
            <div id="search-empty" className="flex flex-col items-center justify-center py-20 text-center">
              <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-lightest">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#B1B1B1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21L16.65 16.65" />
                  <path d="M8 11H14" />
                </svg>
              </div>
              <h2 className="mb-2 text-lg font-bold text-dark">
                No results for &ldquo;{query.trim()}&rdquo;
              </h2>
              <p className="max-w-xs text-sm text-gray">
                {selectedCategory
                  ? "Try removing the category filter or search for something different."
                  : "Check the spelling or try a different keyword."}
              </p>
              {selectedCategory && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory("")}
                  className="mt-4 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/20"
                >
                  Clear category filter
                </button>
              )}
            </div>
          )}

          {/* ── Results grid ── */}
          {!isSearching && hasResults && (
            <>
              {/* Result count (mobile) */}
              <div className="mb-4 flex items-center justify-between lg:hidden">
                <p className="text-sm text-gray">
                  <span className="font-semibold text-dark">{filteredResults.length}</span>{" "}
                  {filteredResults.length === 1 ? "result" : "results"}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
                {filteredResults.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

/**
 * Wraps SearchPageContent in Suspense as required by Next.js
 * when using useSearchParams() (prevents static prerender bailout).
 */
export default function SearchPage() {
  return (
    <Suspense fallback={
      <main className="flex min-h-screen items-center justify-center bg-white">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </main>
    }>
      <SearchPageContent />
    </Suspense>
  );
}
