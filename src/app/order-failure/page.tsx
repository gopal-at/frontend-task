"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function OrderFailurePage() {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);

  // Trigger entrance animation
  useEffect(() => {
    const timer = requestAnimationFrame(() => setIsVisible(true));
    return () => cancelAnimationFrame(timer);
  }, []);

  return (
    <main
      id="order-failure-screen"
      className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center"
    >
      {/* ── Animated failure icon ── */}
      <div
        className={`mb-8 transition-all duration-700 ease-out ${
          isVisible ? "scale-100 opacity-100" : "scale-50 opacity-0"
        }`}
      >
        <div className="relative flex h-40 w-40 items-center justify-center">
          {/* Shake animation container */}
          <div className={isVisible ? "animate-[shake_0.5s_0.3s_ease-in-out]" : ""}>
            <svg
              width="120"
              height="120"
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Background circle */}
              <circle cx="60" cy="60" r="56" stroke="#DF1525" strokeWidth="3" opacity="0.2" />
              <circle cx="60" cy="60" r="48" fill="#DF1525" opacity="0.06" />

              {/* X mark */}
              <path
                d="M42 42L78 78"
                stroke="#DF1525"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M78 42L42 78"
                stroke="#DF1525"
                strokeWidth="5"
                strokeLinecap="round"
              />

              {/* Warning triangle */}
              <path
                d="M60 30L60 65"
                stroke="#DF1525"
                strokeWidth="0"
                opacity="0"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* ── Text ── */}
      <div
        className={`transition-all delay-300 duration-500 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <h1 className="mb-3 text-2xl font-bold text-dark sm:text-3xl">
          Oops! Order Failed
        </h1>
        <p className="mx-auto mb-8 max-w-xs text-sm leading-relaxed text-gray">
          Something went wrong while processing your payment. Your cart items are
          still saved — please try again.
        </p>

        {/* Error details card */}
        <div className="mx-auto mb-8 flex max-w-xs items-start gap-3 rounded-xl bg-error/5 p-4 text-left">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#DF1525"
            strokeWidth="2"
            strokeLinecap="round"
            className="mt-0.5 shrink-0"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <div>
            <p className="text-xs font-semibold text-error">Payment Failed</p>
            <p className="mt-0.5 text-xs text-gray">
              Please check your payment details and ensure you have sufficient funds, then try again.
            </p>
          </div>
        </div>
      </div>

      {/* ── Actions ── */}
      <div
        className={`flex w-full max-w-sm flex-col gap-3 transition-all delay-500 duration-500 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <button
          id="try-again-btn"
          type="button"
          onClick={() => router.push("/checkout")}
          className="w-full rounded-[18px] bg-primary px-6 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98]"
        >
          Try Again
        </button>
        <Link
          href="/cart"
          id="back-to-cart-btn"
          className="w-full rounded-[18px] border-2 border-primary bg-white px-6 py-3.5 text-center text-base font-semibold text-primary transition-all duration-200 hover:bg-primary/5"
        >
          Back to Cart
        </Link>
        <Link
          href="/home"
          id="failure-back-home-btn"
          className="w-full py-3 text-center text-sm font-medium text-gray transition-colors hover:text-dark"
        >
          Continue Shopping
        </Link>
      </div>
    </main>
  );
}
