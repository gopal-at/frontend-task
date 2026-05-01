"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useAuthStore } from "@/store/authStore";

/** Validates email format with a basic regex */
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Minimum required password length */
const MIN_PASSWORD_LENGTH = 6;

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading, error, clearError } = useAuthStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const validate = useCallback((): boolean => {
    if (!email.trim()) {
      setValidationError("Email is required");
      return false;
    }
    if (!isValidEmail(email)) {
      setValidationError("Please enter a valid email address");
      return false;
    }
    if (!password) {
      setValidationError("Password is required");
      return false;
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      setValidationError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters`);
      return false;
    }
    setValidationError(null);
    return true;
  }, [email, password]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (!validate()) return;

    const success = await login(email, password);
    if (success) {
      router.push("/home");
    }
  };

  const displayError = validationError ?? error;

  return (
    <main
      id="login-screen"
      className="flex min-h-screen flex-col bg-white px-6 pt-12 sm:items-center sm:pt-20"
    >
      {/* Content container — constrained on desktop */}
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="mb-10 flex justify-center sm:mb-12">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary sm:h-20 sm:w-20">
            <Image
              src="/images/nectar-logo.png"
              alt="Nectar"
              width={40}
              height={40}
              className="h-10 w-10 object-contain sm:h-12 sm:w-12"
              priority
            />
          </div>
        </div>

        {/* Heading */}
        <h1 className="mb-2 text-2xl font-bold text-dark sm:text-3xl">
          Log In
        </h1>
        <p className="mb-8 text-base text-gray">
          Enter your email and password
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
          {/* Email */}
          <div className="flex flex-col gap-2">
            <label htmlFor="login-email" className="text-sm font-semibold text-gray-dark">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setEmail(e.target.value);
                setValidationError(null);
                clearError();
              }}
              placeholder="Enter your email"
              autoComplete="email"
              className="border-b-2 border-gray-lighter bg-transparent pb-3 text-base text-dark outline-none transition-colors placeholder:text-gray-light focus:border-primary"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-2">
            <label htmlFor="login-password" className="text-sm font-semibold text-gray-dark">
              Password
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setPassword(e.target.value);
                  setValidationError(null);
                  clearError();
                }}
                placeholder="Enter your password"
                autoComplete="current-password"
                className="w-full border-b-2 border-gray-lighter bg-transparent pb-3 pr-10 text-base text-dark outline-none transition-colors placeholder:text-gray-light focus:border-primary"
              />
              <button
                type="button"
                id="toggle-password-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-0 top-0 p-1 text-gray-light transition-colors hover:text-gray-dark"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  {showPassword ? (
                    <>
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </>
                  ) : (
                    <>
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <button type="button" className="text-sm font-medium text-dark transition-colors hover:text-primary">
              Forgot Password?
            </button>
          </div>

          {/* Error message */}
          {displayError && (
            <p id="login-error" className="rounded-lg bg-error/5 px-4 py-2.5 text-center text-sm font-medium text-error" role="alert">
              {displayError}
            </p>
          )}

          {/* Submit */}
          <button
            id="login-submit-btn"
            type="submit"
            disabled={isLoading}
            className="w-full rounded-[18px] bg-primary px-6 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Logging in...
              </span>
            ) : (
              "Log In"
            )}
          </button>
        </form>

        {/* Sign Up Link */}
        <p className="mt-6 pb-8 text-center text-sm text-dark">
          Don&apos;t have an account?{" "}
          <Link href="/signup" id="signup-link" className="font-semibold text-primary transition-colors hover:text-primary-dark">
            Sign Up
          </Link>
        </p>
      </div>
    </main>
  );
}
