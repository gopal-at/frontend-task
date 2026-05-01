"use client";

import { useEffect } from "react";
import Link from "next/link";

/**
 * Global error boundary — catches unhandled errors across all routes.
 * Next.js App Router requires error.tsx to be a Client Component.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("[GlobalError]", error);
  }, [error]);

  return (
    <main
      id="global-error-screen"
      className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center"
    >
      {/* Error illustration */}
      <div className="mb-8">
        <div className="relative flex h-36 w-36 items-center justify-center">
          {/* Outer ring */}
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-gray-lighter" />

          {/* Icon */}
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-error/5">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#DF1525"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>
        </div>
      </div>

      {/* Error message */}
      <h1 className="mb-3 text-2xl font-bold text-dark">
        Something went wrong
      </h1>
      <p className="mx-auto mb-4 max-w-sm text-sm leading-relaxed text-gray">
        An unexpected error occurred. Don&apos;t worry — your data is safe. Please try again or go back to the home page.
      </p>

      {/* Error digest (if available, for support reference) */}
      {error.digest && (
        <p className="mb-6 rounded-lg bg-gray-lightest px-4 py-2 font-mono text-xs text-gray">
          Error ID: {error.digest}
        </p>
      )}

      {/* Actions */}
      <div className="flex w-full max-w-sm flex-col gap-3">
        <button
          id="global-error-retry-btn"
          type="button"
          onClick={reset}
          className="w-full rounded-[18px] bg-primary px-6 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98]"
        >
          Try Again
        </button>
        <Link
          href="/home"
          id="global-error-home-btn"
          className="w-full rounded-[18px] border-2 border-gray-lighter px-6 py-3.5 text-center text-base font-semibold text-dark transition-all duration-200 hover:border-primary hover:text-primary"
        >
          Go to Home
        </Link>
      </div>
    </main>
  );
}
