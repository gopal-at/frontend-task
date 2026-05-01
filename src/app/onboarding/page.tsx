"use client";

import { useRouter } from "next/navigation";

export default function OnboardingPage() {
  const router = useRouter();

  return (
    <main
      id="onboarding-screen"
      className="relative flex min-h-screen flex-col items-center justify-end bg-gray-lightest"
    >
      {/* Background illustration area */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <div className="relative h-[60vh] w-full max-w-md">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-64 w-64 rounded-full bg-primary/10" />
          </div>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <svg
              width="200"
              height="200"
              viewBox="0 0 200 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="100" cy="100" r="80" fill="#53B175" opacity="0.15" />
              <path
                d="M100 40C80 40 65 55 65 75C65 95 80 120 100 140C120 120 135 95 135 75C135 55 120 40 100 40Z"
                fill="#53B175"
                opacity="0.3"
              />
              <path
                d="M100 60L85 90H115L100 60Z"
                fill="#53B175"
                opacity="0.5"
              />
              <circle cx="70" cy="130" r="15" fill="#F8A44C" opacity="0.4" />
              <circle cx="130" cy="125" r="12" fill="#F7A593" opacity="0.4" />
              <circle cx="90" cy="150" r="10" fill="#FDE598" opacity="0.5" />
            </svg>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full rounded-t-3xl bg-white px-6 pb-10 pt-8 text-center shadow-lg">
        <h1 className="mb-3 text-3xl font-bold leading-tight text-dark">
          Welcome to our store
        </h1>
        <p className="mb-8 text-base text-gray">
          Get your groceries in as fast as one hour
        </p>

        <button
          id="get-started-btn"
          onClick={() => router.push("/login")}
          className="w-full rounded-[18px] bg-primary px-6 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-primary-dark active:scale-[0.98]"
        >
          Get Started
        </button>
      </div>
    </main>
  );
}
