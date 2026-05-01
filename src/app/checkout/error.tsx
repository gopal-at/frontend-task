"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

/**
 * Checkout route error boundary — /checkout.
 * Handles payment processing errors, cart state issues, etc.
 */
export default function CheckoutError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    console.error("[CheckoutError]", error);
  }, [error]);

  return (
    <main
      id="checkout-error-screen"
      className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center"
    >
      {/* Error icon */}
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-error/5">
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
          <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
          <line x1="1" y1="10" x2="23" y2="10" />
          {/* X on card */}
          <line x1="9" y1="15" x2="15" y2="15" />
        </svg>
      </div>

      <h1 className="mb-2 text-xl font-bold text-dark">
        Checkout Error
      </h1>
      <p className="mx-auto mb-4 max-w-xs text-sm leading-relaxed text-gray">
        Something went wrong during checkout. Your cart items are still saved — no charges have been made.
      </p>

      {/* Reassurance card */}
      <div className="mx-auto mb-8 flex max-w-xs items-start gap-3 rounded-xl bg-primary/5 p-4 text-left">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#53B175"
          strokeWidth="2"
          strokeLinecap="round"
          className="mt-0.5 shrink-0"
        >
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
          <path d="M9 12L11 14L15 10" />
        </svg>
        <div>
          <p className="text-xs font-semibold text-primary">Your cart is safe</p>
          <p className="mt-0.5 text-xs text-gray">
            All your items are still in the cart. You can retry or continue shopping.
          </p>
        </div>
      </div>

      {error.digest && (
        <p className="mb-6 rounded-lg bg-gray-lightest px-4 py-2 font-mono text-xs text-gray">
          Ref: {error.digest}
        </p>
      )}

      <div className="flex w-full max-w-sm flex-col gap-3">
        <button
          id="checkout-error-retry-btn"
          type="button"
          onClick={reset}
          className="w-full rounded-[18px] bg-primary px-6 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98]"
        >
          Try Again
        </button>
        <button
          id="checkout-error-cart-btn"
          type="button"
          onClick={() => router.push("/cart")}
          className="w-full rounded-[18px] border-2 border-primary bg-white px-6 py-3.5 text-base font-semibold text-primary transition-all duration-200 hover:bg-primary/5"
        >
          Back to Cart
        </button>
        <Link
          href="/home"
          className="py-2 text-sm font-medium text-gray transition-colors hover:text-dark"
        >
          Continue Shopping
        </Link>
      </div>
    </main>
  );
}
