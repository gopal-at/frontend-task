"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

/**
 * Product route error boundary — /product/[id].
 * Handles errors like invalid product IDs, failed API calls, etc.
 */
export default function ProductError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    console.error("[ProductError]", error);
  }, [error]);

  return (
    <main
      id="product-error-screen"
      className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center"
    >
      {/* Error icon */}
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-lightest">
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#B1B1B1"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 2L3 6V20C3 21.1 3.9 22 5 22H19C20.1 22 21 21.1 21 20V6L18 2H6Z" />
          <path d="M3 6H21" />
          <path d="M16 10C16 12.21 14.21 14 12 14C9.79 14 8 12.21 8 10" />
          {/* X overlay */}
          <line x1="9" y1="17" x2="15" y2="17" stroke="#DF1525" strokeWidth="2" />
        </svg>
      </div>

      <h1 className="mb-2 text-xl font-bold text-dark">
        Product Unavailable
      </h1>
      <p className="mx-auto mb-8 max-w-xs text-sm leading-relaxed text-gray">
        We couldn&apos;t load this product. It may have been removed or there was a temporary issue.
      </p>

      {error.digest && (
        <p className="mb-6 rounded-lg bg-gray-lightest px-4 py-2 font-mono text-xs text-gray">
          Ref: {error.digest}
        </p>
      )}

      <div className="flex w-full max-w-sm flex-col gap-3">
        <button
          id="product-error-retry-btn"
          type="button"
          onClick={reset}
          className="w-full rounded-[18px] bg-primary px-6 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98]"
        >
          Try Again
        </button>
        <button
          id="product-error-back-btn"
          type="button"
          onClick={() => router.back()}
          className="w-full rounded-[18px] border-2 border-gray-lighter px-6 py-3.5 text-base font-semibold text-dark transition-all duration-200 hover:border-primary hover:text-primary"
        >
          Go Back
        </button>
        <Link
          href="/home"
          className="py-2 text-sm font-medium text-gray transition-colors hover:text-primary"
        >
          Browse all products
        </Link>
      </div>
    </main>
  );
}
