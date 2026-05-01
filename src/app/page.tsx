"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

/** Duration (ms) before auto-redirect to onboarding */
const REDIRECT_DELAY_MS = 2000;

/**
 * Splash screen — the root page (/).
 *
 * Shows an animated logo + brand name, then auto-redirects
 * to /onboarding after 2 seconds. Full-screen centered on
 * both mobile and desktop.
 */
export default function SplashPage() {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Trigger entrance animation after mount
    const showTimer = requestAnimationFrame(() => {
      setIsVisible(true);
    });

    // Begin exit animation before redirect
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, REDIRECT_DELAY_MS - 400);

    // Redirect to onboarding
    const redirectTimer = setTimeout(() => {
      router.push("/onboarding");
    }, REDIRECT_DELAY_MS);

    return () => {
      cancelAnimationFrame(showTimer);
      clearTimeout(exitTimer);
      clearTimeout(redirectTimer);
    };
  }, [router]);

  return (
    <main
      id="splash-screen"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-primary transition-opacity duration-500 ${
        isExiting ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl" />
      </div>

      {/* Logo + Brand — staggered entrance */}
      <div
        className={`relative flex flex-col items-center gap-6 transition-all duration-700 ease-out ${
          isVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }`}
      >
        {/* Logo icon */}
        <div
          className={`flex h-20 w-20 items-center justify-center rounded-2xl bg-white/15 shadow-lg shadow-black/10 backdrop-blur-sm transition-transform duration-700 ease-out sm:h-24 sm:w-24 ${
            isVisible ? "scale-100 rotate-0" : "scale-50 -rotate-12"
          }`}
        >
          <Image
            src="/images/nectar-logo.png"
            alt="Nectar logo"
            width={56}
            height={56}
            className="h-14 w-14 object-contain sm:h-16 sm:w-16"
            priority
          />
        </div>

        {/* Brand name */}
        <div
          className={`flex flex-col items-center gap-1.5 transition-all delay-200 duration-700 ease-out ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}
        >
          <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl">
            nectar
          </h1>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-white/70 sm:text-base">
            online groceries
          </p>
        </div>
      </div>

      {/* Loading indicator */}
      <div
        className={`absolute bottom-16 flex flex-col items-center gap-3 transition-all delay-500 duration-500 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <div className="flex gap-1.5">
          <span className="h-2 w-2 animate-bounce rounded-full bg-white/60 [animation-delay:0ms]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-white/60 [animation-delay:150ms]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-white/60 [animation-delay:300ms]" />
        </div>
      </div>
    </main>
  );
}
