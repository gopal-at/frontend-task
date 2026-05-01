"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

/** Number of OTP digits */
const OTP_LENGTH = 4;

/** Countdown duration for resend button (seconds) */
const RESEND_COOLDOWN_SEC = 30;

export default function OTPPage() {
  const router = useRouter();
  const { verifyOTP, phoneNumber, isLoading, error, clearError } = useAuthStore();

  const [otp, setOtp] = useState<string[]>(Array.from({ length: OTP_LENGTH }, () => ""));
  const [resendTimer, setResendTimer] = useState(RESEND_COOLDOWN_SEC);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Auto-focus first input on mount
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  // Resend countdown timer
  useEffect(() => {
    if (resendTimer <= 0) return;

    const interval = setInterval(() => {
      setResendTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [resendTimer]);

  const setInputRef = useCallback(
    (index: number) => (el: HTMLInputElement | null) => {
      inputRefs.current[index] = el;
    },
    []
  );

  const handleChange = useCallback(
    (index: number, value: string): void => {
      // Only allow digits
      if (!/^\d*$/.test(value)) return;

      const newOtp = [...otp];
      newOtp[index] = value.slice(-1);
      setOtp(newOtp);
      clearError();

      // Auto-advance to next input
      if (value && index < OTP_LENGTH - 1) {
        inputRefs.current[index + 1]?.focus();
      }

      // Auto-submit when all digits filled
      const fullCode = newOtp.join("");
      if (fullCode.length === OTP_LENGTH && newOtp.every((d) => d !== "")) {
        void handleAutoSubmit(fullCode);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [otp, clearError]
  );

  const handleKeyDown = useCallback(
    (index: number, e: React.KeyboardEvent<HTMLInputElement>): void => {
      if (e.key === "Backspace" && !otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    },
    [otp]
  );

  const handlePaste = useCallback(
    (e: React.ClipboardEvent<HTMLInputElement>): void => {
      e.preventDefault();
      const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);

      if (pasted.length > 0) {
        const newOtp = Array.from({ length: OTP_LENGTH }, (_, i) => pasted[i] ?? "");
        setOtp(newOtp);

        // Focus last filled or first empty
        const focusIndex = Math.min(pasted.length, OTP_LENGTH - 1);
        inputRefs.current[focusIndex]?.focus();

        if (pasted.length === OTP_LENGTH) {
          void handleAutoSubmit(pasted);
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const handleAutoSubmit = async (code: string): Promise<void> => {
    const success = await verifyOTP(code);
    if (success) {
      router.push("/location");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    const otpString = otp.join("");
    if (otpString.length !== OTP_LENGTH) return;

    const success = await verifyOTP(otpString);
    if (success) {
      router.push("/location");
    }
  };

  const handleResend = (): void => {
    setOtp(Array.from({ length: OTP_LENGTH }, () => ""));
    setResendTimer(RESEND_COOLDOWN_SEC);
    clearError();
    inputRefs.current[0]?.focus();
  };

  const isOtpComplete = otp.every((d) => d !== "");

  return (
    <main
      id="otp-screen"
      className="flex min-h-screen flex-col bg-white px-6 pt-12 sm:items-center sm:pt-20"
    >
      <div className="w-full max-w-sm">
        {/* Back Button */}
        <button
          id="otp-back-btn"
          type="button"
          onClick={() => router.back()}
          className="mb-10 flex h-10 w-10 items-center justify-center rounded-lg text-dark transition-colors hover:bg-gray-lightest"
          aria-label="Go back"
        >
          <svg width="10" height="18" viewBox="0 0 10 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M9 1L1 9L9 17" />
          </svg>
        </button>

        {/* Heading */}
        <h1 className="mb-3 text-2xl font-bold text-dark sm:text-3xl">
          Enter your 4-digit code
        </h1>
        <p className="mb-10 text-base text-gray">
          Code sent to{" "}
          <span className="font-medium text-dark">
            {phoneNumber || "+1 *** *** **00"}
          </span>
        </p>

        {/* OTP Input */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-8">
          <div className="flex justify-center gap-3 sm:gap-4">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={setInputRef(index)}
                id={`otp-input-${index}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(index, e.target.value)}
                onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                aria-label={`Digit ${index + 1} of ${OTP_LENGTH}`}
                className={`h-16 w-16 rounded-xl border-2 text-center text-2xl font-bold text-dark outline-none transition-all duration-200 sm:h-[72px] sm:w-[72px] sm:text-3xl ${
                  digit
                    ? "border-primary bg-primary/5"
                    : "border-gray-lighter focus:border-primary"
                }`}
              />
            ))}
          </div>

          {/* Error */}
          {error && (
            <p id="otp-error" className="rounded-lg bg-error/5 px-4 py-2.5 text-center text-sm font-medium text-error" role="alert">
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            id="otp-submit-btn"
            type="submit"
            disabled={isLoading || !isOtpComplete}
            className="w-full rounded-[18px] bg-primary px-6 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Verifying...
              </span>
            ) : (
              "Verify"
            )}
          </button>
        </form>

        {/* Resend */}
        <div className="mt-6 text-center">
          {resendTimer > 0 ? (
            <p className="text-sm text-gray">
              Resend code in{" "}
              <span className="font-semibold text-primary">
                {String(Math.floor(resendTimer / 60)).padStart(2, "0")}:{String(resendTimer % 60).padStart(2, "0")}
              </span>
            </p>
          ) : (
            <button
              id="resend-otp-btn"
              type="button"
              onClick={handleResend}
              className="text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
            >
              Resend Code
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
