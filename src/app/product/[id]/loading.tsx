/**
 * Route-level loading skeleton for /product/[id].
 * Mirrors the product detail layout with animated placeholders.
 */
export default function ProductLoading() {
  return (
    <main className="min-h-screen bg-white pb-28">
      <div className="mx-auto max-w-5xl lg:flex lg:gap-10 lg:px-6 lg:pt-6">
        {/* Image section */}
        <div className="lg:w-1/2">
          <div className="flex h-72 items-center justify-center rounded-b-3xl bg-gray-lightest sm:h-80 lg:h-full lg:min-h-[420px] lg:rounded-2xl">
            <div className="h-48 w-48 animate-pulse rounded-xl bg-gray-lighter" />
          </div>
        </div>

        {/* Details section */}
        <div className="px-6 pt-6 lg:w-1/2 lg:px-0 lg:pt-0">
          {/* Breadcrumb */}
          <div className="mb-4 flex items-center gap-2">
            <div className="h-4 w-12 animate-pulse rounded bg-gray-lightest" />
            <div className="h-4 w-3 animate-pulse rounded bg-gray-lightest" />
            <div className="h-4 w-20 animate-pulse rounded bg-gray-lightest" />
            <div className="h-4 w-3 animate-pulse rounded bg-gray-lightest" />
            <div className="h-4 w-28 animate-pulse rounded bg-gray-lightest" />
          </div>

          {/* Title + favorite */}
          <div className="mb-3 flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="mb-2 h-7 w-3/4 animate-pulse rounded bg-gray-lightest" />
              <div className="h-4 w-20 animate-pulse rounded bg-gray-lightest" />
            </div>
            <div className="h-10 w-10 animate-pulse rounded-full bg-gray-lightest" />
          </div>

          {/* Rating */}
          <div className="mb-5 flex items-center gap-2">
            <div className="flex gap-1">
              {Array.from({ length: 5 }, (_, i) => (
                <div key={i} className="h-4 w-4 animate-pulse rounded bg-gray-lightest" />
              ))}
            </div>
            <div className="h-4 w-16 animate-pulse rounded bg-gray-lightest" />
          </div>

          {/* Quantity + price */}
          <div className="mb-6 flex items-center justify-between rounded-xl bg-gray-lightest/50 p-4">
            <div className="flex items-center gap-4">
              <div className="h-11 w-11 animate-pulse rounded-xl bg-gray-lightest" />
              <div className="h-6 w-8 animate-pulse rounded bg-gray-lightest" />
              <div className="h-11 w-11 animate-pulse rounded-xl bg-gray-lightest" />
            </div>
            <div className="h-7 w-20 animate-pulse rounded bg-gray-lightest" />
          </div>

          <hr className="mb-5 border-gray-lighter" />

          {/* Description */}
          <div className="mb-5">
            <div className="mb-3 h-5 w-28 animate-pulse rounded bg-gray-lightest" />
            <div className="space-y-2">
              <div className="h-4 w-full animate-pulse rounded bg-gray-lightest" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-gray-lightest" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-gray-lightest" />
            </div>
          </div>

          <hr className="mb-5 border-gray-lighter" />

          {/* Nutrition */}
          <div className="mb-5">
            <div className="flex items-center justify-between">
              <div className="h-5 w-24 animate-pulse rounded bg-gray-lightest" />
              <div className="flex items-center gap-2">
                <div className="h-5 w-12 animate-pulse rounded-md bg-gray-lightest" />
                <div className="h-4 w-3 animate-pulse rounded bg-gray-lightest" />
              </div>
            </div>
          </div>

          <hr className="mb-5 border-gray-lighter" />

          {/* Review */}
          <div className="flex items-center justify-between">
            <div className="h-5 w-16 animate-pulse rounded bg-gray-lightest" />
            <div className="flex gap-1">
              {Array.from({ length: 5 }, (_, i) => (
                <div key={i} className="h-4 w-4 animate-pulse rounded bg-gray-lightest" />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Similar products section */}
      <div className="mt-8 border-t border-gray-lighter pt-6">
        <div className="mx-auto max-w-5xl">
          <div className="mb-4 flex items-center justify-between px-6">
            <div className="h-6 w-44 animate-pulse rounded bg-gray-lightest" />
            <div className="h-4 w-14 animate-pulse rounded bg-gray-lightest" />
          </div>
          <div className="flex gap-4 overflow-hidden px-6">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="w-40 shrink-0 sm:w-44 lg:w-48">
                <div className="flex flex-col rounded-xl border border-gray-lighter p-4">
                  <div className="mb-4 flex h-20 items-center justify-center">
                    <div className="h-16 w-16 animate-pulse rounded-lg bg-gray-lightest" />
                  </div>
                  <div className="mb-2 h-3 w-3/4 animate-pulse rounded bg-gray-lightest" />
                  <div className="mb-2 h-3 w-1/2 animate-pulse rounded bg-gray-lightest" />
                  <div className="mt-auto flex items-center justify-between">
                    <div className="h-4 w-12 animate-pulse rounded bg-gray-lightest" />
                    <div className="h-9 w-9 animate-pulse rounded-[12px] bg-gray-lightest" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add-to-basket bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white px-6 pb-6 pt-3 lg:static lg:mx-auto lg:mt-6 lg:max-w-5xl lg:pb-0 lg:pt-0">
        <div className="h-14 w-full animate-pulse rounded-[18px] bg-gray-lightest" />
      </div>
    </main>
  );
}
