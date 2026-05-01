/**
 * Route-level loading skeleton for /home.
 * Next.js automatically wraps page.tsx in a Suspense boundary
 * and shows this component during navigation and data fetching.
 */
export default function HomeLoading() {
  return (
    <main className="min-h-screen bg-white pb-24">
      {/* Header skeleton */}
      <header className="flex flex-col items-center px-6 pb-4 pt-8">
        <div className="mb-1.5 h-7 w-7 animate-pulse rounded-md bg-gray-lightest" />
        <div className="h-4 w-32 animate-pulse rounded bg-gray-lightest" />
      </header>

      {/* Search bar skeleton */}
      <div className="px-6 pb-6">
        <div className="h-12 w-full animate-pulse rounded-2xl bg-gray-lightest" />
      </div>

      {/* Banner skeleton */}
      <div className="mb-6 px-6">
        <div className="h-28 w-full animate-pulse rounded-2xl bg-gray-lightest" />
      </div>

      {/* Section 1: Exclusive Offers */}
      <section className="mb-8">
        <div className="mb-4 flex items-center justify-between px-6">
          <div className="h-6 w-36 animate-pulse rounded bg-gray-lightest" />
          <div className="h-4 w-14 animate-pulse rounded bg-gray-lightest" />
        </div>
        <div className="flex gap-4 overflow-hidden px-6">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="w-40 shrink-0">
              <ProductCardSkeleton />
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Best Selling */}
      <section className="mb-8">
        <div className="mb-4 flex items-center justify-between px-6">
          <div className="h-6 w-28 animate-pulse rounded bg-gray-lightest" />
          <div className="h-4 w-14 animate-pulse rounded bg-gray-lightest" />
        </div>
        <div className="flex gap-4 overflow-hidden px-6">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="w-40 shrink-0">
              <ProductCardSkeleton />
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Categories */}
      <section className="mb-8">
        <div className="mb-4 flex items-center justify-between px-6">
          <div className="h-6 w-24 animate-pulse rounded bg-gray-lightest" />
          <div className="h-4 w-14 animate-pulse rounded bg-gray-lightest" />
        </div>
        <div className="flex gap-3 overflow-hidden px-6">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="h-10 w-36 shrink-0 animate-pulse rounded-xl bg-gray-lightest" />
          ))}
        </div>
      </section>

      {/* Section 4: Product grid */}
      <section className="px-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="h-6 w-28 animate-pulse rounded bg-gray-lightest" />
          <div className="h-4 w-16 animate-pulse rounded bg-gray-lightest" />
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {Array.from({ length: 8 }, (_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </section>
    </main>
  );
}

/** Reusable product card skeleton */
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
