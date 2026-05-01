/**
 * Route-level loading skeleton for /search.
 * Shows a search bar + grid of card placeholders during navigation.
 */
export default function SearchLoading() {
  return (
    <main className="min-h-screen bg-white pb-24">
      {/* Header + search bar */}
      <header className="border-b border-gray-lighter px-6 pb-4 pt-6">
        <div className="mx-auto max-w-6xl">
          {/* Back + title (mobile) */}
          <div className="mb-4 flex items-center gap-4 lg:hidden">
            <div className="h-10 w-10 animate-pulse rounded-lg bg-gray-lightest" />
            <div className="h-5 w-16 animate-pulse rounded bg-gray-lightest" />
          </div>

          {/* Search input skeleton */}
          <div className="h-12 w-full animate-pulse rounded-2xl bg-gray-lightest" />

          {/* Category chips skeleton */}
          <div className="mt-3 flex gap-2 overflow-hidden lg:hidden">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="h-8 w-20 shrink-0 animate-pulse rounded-full bg-gray-lightest" />
            ))}
          </div>
        </div>
      </header>

      {/* Content area */}
      <div className="mx-auto flex max-w-6xl gap-8 px-6 pt-6">
        {/* Desktop sidebar skeleton */}
        <aside className="hidden w-64 shrink-0 lg:block">
          {/* Sort heading */}
          <div className="mb-3 h-4 w-16 animate-pulse rounded bg-gray-lightest" />
          <div className="mb-6 flex flex-col gap-1">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="h-9 w-full animate-pulse rounded-lg bg-gray-lightest" />
            ))}
          </div>

          {/* Categories heading */}
          <div className="mb-3 h-4 w-24 animate-pulse rounded bg-gray-lightest" />
          <div className="mb-6 flex flex-col gap-1">
            {Array.from({ length: 7 }, (_, i) => (
              <div key={i} className="h-9 w-full animate-pulse rounded-lg bg-gray-lightest" />
            ))}
          </div>

          {/* Result count */}
          <div className="h-12 w-full animate-pulse rounded-xl bg-gray-lightest" />
        </aside>

        {/* Results grid skeleton */}
        <div className="flex-1">
          {/* Result count (mobile) */}
          <div className="mb-4 lg:hidden">
            <div className="h-4 w-20 animate-pulse rounded bg-gray-lightest" />
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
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
        </div>
      </div>
    </main>
  );
}
