"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId") ?? "ORD-XXXXXX";

  const [isVisible, setIsVisible] = useState(false);

  // Trigger entrance animation
  useEffect(() => {
    const timer = requestAnimationFrame(() => setIsVisible(true));
    return () => cancelAnimationFrame(timer);
  }, []);

  return (
    <main
      id="order-success-screen"
      className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center"
    >
      {/* ── Animated success icon ── */}
      <div
        className={`mb-8 transition-all duration-700 ease-out ${
          isVisible ? "scale-100 opacity-100" : "scale-50 opacity-0"
        }`}
      >
        <div className="relative flex h-40 w-40 items-center justify-center">
          {/* Outer ring pulse */}
          <div className="absolute inset-0 animate-ping rounded-full bg-primary/10" style={{ animationDuration: "2s" }} />

          {/* Main circle + checkmark */}
          <svg
            width="120"
            height="120"
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Background circle */}
            <circle cx="60" cy="60" r="56" stroke="#53B175" strokeWidth="3" opacity="0.2" />
            <circle cx="60" cy="60" r="48" fill="#53B175" opacity="0.08" />

            {/* Checkmark */}
            <path
              d="M35 60L52 77L85 44"
              stroke="#53B175"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="[stroke-dasharray:80] [stroke-dashoffset:80] animate-[draw_0.6s_0.3s_ease-out_forwards]"
            />

            {/* Confetti */}
            <circle cx="18" cy="18" r="4" fill="#F8A44C" className="animate-bounce" style={{ animationDelay: "0.5s", animationDuration: "2s" }} />
            <circle cx="102" cy="14" r="3" fill="#53B175" className="animate-bounce" style={{ animationDelay: "0.7s", animationDuration: "2.2s" }} />
            <circle cx="14" cy="92" r="3" fill="#F7A593" className="animate-bounce" style={{ animationDelay: "0.9s", animationDuration: "1.8s" }} />
            <circle cx="106" cy="96" r="4" fill="#D3B0E0" className="animate-bounce" style={{ animationDelay: "0.6s", animationDuration: "2.4s" }} />
            <circle cx="50" cy="8" r="2.5" fill="#FDE598" className="animate-bounce" style={{ animationDelay: "0.8s", animationDuration: "2.1s" }} />
            <circle cx="76" cy="110" r="2.5" fill="#B7DFF5" className="animate-bounce" style={{ animationDelay: "1s", animationDuration: "1.9s" }} />
            <rect x="95" y="40" width="6" height="3" rx="1" fill="#F8A44C" transform="rotate(30 95 40)" />
            <rect x="16" y="55" width="5" height="3" rx="1" fill="#53B175" transform="rotate(-20 16 55)" />
          </svg>
        </div>
      </div>

      {/* ── Text ── */}
      <div
        className={`transition-all delay-300 duration-500 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <h1 className="mb-3 text-2xl font-bold text-dark sm:text-3xl">
          Your Order has been accepted
        </h1>
        <p className="mx-auto mb-4 max-w-xs text-sm leading-relaxed text-gray">
          Your items have been placed and are on their way to being processed.
        </p>

        {/* Order ID badge */}
        <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full bg-primary/10 px-5 py-2.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#53B175" strokeWidth="2" strokeLinecap="round">
            <path d="M20 12V22H4V12" />
            <path d="M22 7H2V12H22V7Z" />
            <path d="M12 22V7" />
            <path d="M12 7H7.5C6.83696 7 6.20107 6.73661 5.73223 6.26777C5.26339 5.79893 5 5.16304 5 4.5C5 3.83696 5.26339 3.20107 5.73223 2.73223C6.20107 2.26339 6.83696 2 7.5 2C11 2 12 7 12 7Z" />
            <path d="M12 7H16.5C17.163 7 17.7989 6.73661 18.2678 6.26777C18.7366 5.79893 19 5.16304 19 4.5C19 3.83696 18.7366 3.20107 18.2678 2.73223C17.7989 2.26339 17.163 2 16.5 2C13 2 12 7 12 7Z" />
          </svg>
          <span className="text-sm font-bold text-primary">{orderId}</span>
        </div>
      </div>

      {/* ── Actions ── */}
      <div
        className={`flex w-full max-w-sm flex-col gap-3 transition-all delay-500 duration-500 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <Link
          href="/home"
          id="track-order-btn"
          className="w-full rounded-[18px] bg-primary px-6 py-4 text-center text-lg font-semibold text-white transition-all duration-200 hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20"
        >
          Track Order
        </Link>
        <Link
          href="/home"
          id="back-to-home-btn"
          className="w-full py-3 text-center text-base font-semibold text-dark transition-colors hover:text-primary"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}

/**
 * Wraps the content in Suspense as required by Next.js
 * when using useSearchParams() (prevents static prerender bailout).
 */
export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-white">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </main>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  );
}
