"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useAuthStore } from "@/store/authStore";

/** Validates email format */
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Minimum required password length */
const MIN_PASSWORD_LENGTH = 6;

/** Minimum required name length */
const MIN_NAME_LENGTH = 2;

export default function SignupPage() {
  const router = useRouter();
  const { signup, isLoading, error, clearError } = useAuthStore();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const validate = useCallback((): boolean => {
    if (!name.trim()) {
      setValidationError("Name is required");
      return false;
    }
    if (name.trim().length < MIN_NAME_LENGTH) {
      setValidationError(`Name must be at least ${MIN_NAME_LENGTH} characters`);
      return false;
    }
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
    if (!acceptedTerms) {
      setValidationError("Please accept the Terms of Service");
      return false;
    }
    setValidationError(null);
    return true;
  }, [name, email, password, acceptedTerms]);

  const clearErrors = useCallback((): void => {
    setValidationError(null);
    clearError();
  }, [clearError]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (!validate()) return;

    const success = await signup(name.trim(), email.trim(), password);
    if (success) {
      router.push("/otp");
    }
  };

  const displayError = validationError ?? error;

  return (
    <main
      id="signup-screen"
      className="flex min-h-screen flex-col bg-white px-6 pt-12 sm:items-center sm:pt-20"
    >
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
          Sign Up
        </h1>
        <p className="mb-8 text-base text-gray">
          Enter your credentials to continue
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
          {/* Username */}
          <div className="flex flex-col gap-2">
            <label htmlFor="signup-name" className="text-sm font-semibold text-gray-dark">
              Username
            </label>
            <input
              id="signup-name"
              type="text"
              value={name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setName(e.target.value);
                clearErrors();
              }}
              placeholder="Enter your name"
              autoComplete="name"
              className="border-b-2 border-gray-lighter bg-transparent pb-3 text-base text-dark outline-none transition-colors placeholder:text-gray-light focus:border-primary"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label htmlFor="signup-email" className="text-sm font-semibold text-gray-dark">
              Email
            </label>
            <input
              id="signup-email"
              type="email"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setEmail(e.target.value);
                clearErrors();
              }}
              placeholder="Enter your email"
              autoComplete="email"
              className="border-b-2 border-gray-lighter bg-transparent pb-3 text-base text-dark outline-none transition-colors placeholder:text-gray-light focus:border-primary"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-2">
            <label htmlFor="signup-password" className="text-sm font-semibold text-gray-dark">
              Password
            </label>
            <div className="relative">
              <input
                id="signup-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setPassword(e.target.value);
                  clearErrors();
                }}
                placeholder="Enter your password"
                autoComplete="new-password"
                className="w-full border-b-2 border-gray-lighter bg-transparent pb-3 pr-10 text-base text-dark outline-none transition-colors placeholder:text-gray-light focus:border-primary"
              />
              <button
                type="button"
                id="toggle-signup-password-btn"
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

            {/* Password strength indicator */}
            {password.length > 0 && (
              <div className="mt-1 flex items-center gap-2">
                <div className="flex flex-1 gap-1">
                  <div className={`h-1 flex-1 rounded-full transition-colors ${password.length >= 2 ? "bg-error" : "bg-gray-lighter"}`} />
                  <div className={`h-1 flex-1 rounded-full transition-colors ${password.length >= 4 ? "bg-warning" : "bg-gray-lighter"}`} />
                  <div className={`h-1 flex-1 rounded-full transition-colors ${password.length >= 6 ? "bg-success" : "bg-gray-lighter"}`} />
                  <div className={`h-1 flex-1 rounded-full transition-colors ${password.length >= 8 ? "bg-primary" : "bg-gray-lighter"}`} />
                </div>
                <span className="text-[10px] font-medium text-gray">
                  {password.length < 4 ? "Weak" : password.length < 6 ? "Fair" : password.length < 8 ? "Good" : "Strong"}
                </span>
              </div>
            )}
          </div>

          {/* Terms Checkbox */}
          <label htmlFor="signup-terms" className="flex cursor-pointer items-start gap-3">
            <input
              id="signup-terms"
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setAcceptedTerms(e.target.checked);
                clearErrors();
              }}
              className="mt-0.5 h-4 w-4 shrink-0 appearance-none rounded border-2 border-gray-lighter checked:border-primary checked:bg-primary"
            />
            <span className="text-xs leading-relaxed text-gray">
              By continuing you agree to our{" "}
              <span className="font-semibold text-primary">Terms of Service</span>{" "}
              and{" "}
              <span className="font-semibold text-primary">Privacy Policy</span>.
            </span>
          </label>

          {/* Error message */}
          {displayError && (
            <p id="signup-error" className="rounded-lg bg-error/5 px-4 py-2.5 text-center text-sm font-medium text-error" role="alert">
              {displayError}
            </p>
          )}

          {/* Submit */}
          <button
            id="signup-submit-btn"
            type="submit"
            disabled={isLoading}
            className="w-full rounded-[18px] bg-primary px-6 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Creating account...
              </span>
            ) : (
              "Sign Up"
            )}
          </button>
        </form>

        {/* Login Link */}
        <p className="mt-6 pb-8 text-center text-sm text-dark">
          Already have an account?{" "}
          <Link href="/login" id="login-link" className="font-semibold text-primary transition-colors hover:text-primary-dark">
            Log In
          </Link>
        </p>
      </div>
    </main>
  );
}
