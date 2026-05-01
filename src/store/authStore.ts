import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";
import { AuthStep } from "@/types/enums";
import type { User, UserLocation } from "@/types/user";

/* ─────────────────────────────────────────────
 * State shape (data only — no actions)
 * ───────────────────────────────────────────── */
export interface AuthStateData {
  /** Whether the user has completed authentication */
  isAuthenticated: boolean;
  /** Current step in the phone-based auth flow */
  currentStep: AuthStep;
  /** Authenticated user profile, or null if logged out */
  user: User | null;
  /** Phone number entered during phone-auth flow */
  phoneNumber: string;
  /** Whether an async auth operation is in progress */
  isLoading: boolean;
  /** Human-readable error message, or null */
  error: string | null;
}

/* ─────────────────────────────────────────────
 * Actions (side-effect methods)
 * ───────────────────────────────────────────── */
export interface AuthActions {
  /** Store the phone number entered on the phone screen */
  setPhoneNumber: (phone: string) => void;
  /** Verify a 4-digit OTP code; returns true on success */
  verifyOTP: (code: string) => Promise<boolean>;
  /** Set the user's delivery location after OTP */
  setLocation: (zone: string, area: string) => void;
  /** Email + password login; returns true on success */
  login: (email: string, password: string) => Promise<boolean>;
  /** Register a new account; returns true on success */
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  /** Clear auth state and return to phone step */
  logout: () => void;
  /** Manually override the current auth step */
  setStep: (step: AuthStep) => void;
  /** Clear the current error message */
  clearError: () => void;
}

export type AuthState = AuthStateData & AuthActions;

/* ─────────────────────────────────────────────
 * Initial state values
 * ───────────────────────────────────────────── */
const initialState: AuthStateData = {
  isAuthenticated: false,
  currentStep: AuthStep.PHONE,
  user: null,
  phoneNumber: "",
  isLoading: false,
  error: null,
};

/* ─────────────────────────────────────────────
 * Simulated network delay
 * ───────────────────────────────────────────── */
const MOCK_DELAY_MS = 800;
function mockDelay(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS));
}

/* ─────────────────────────────────────────────
 * Store
 * ───────────────────────────────────────────── */
export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set, get) => ({
        ...initialState,

        setPhoneNumber: (phone: string): void => {
          set({ phoneNumber: phone, error: null }, false, "auth/setPhoneNumber");
        },

        verifyOTP: async (code: string): Promise<boolean> => {
          set({ isLoading: true, error: null }, false, "auth/verifyOTP/start");
          await mockDelay();

          if (code.length === 4) {
            const { phoneNumber } = get();
            const user: User = { phone: phoneNumber };
            set(
              {
                isLoading: false,
                currentStep: AuthStep.LOCATION,
                user,
              },
              false,
              "auth/verifyOTP/success"
            );
            return true;
          }

          set(
            { isLoading: false, error: "Invalid verification code" },
            false,
            "auth/verifyOTP/fail"
          );
          return false;
        },

        setLocation: (zone: string, area: string): void => {
          const currentUser = get().user;
          if (!currentUser) return;

          const location: UserLocation = { zone, area };
          set(
            {
              currentStep: AuthStep.COMPLETE,
              isAuthenticated: true,
              user: { ...currentUser, location },
            },
            false,
            "auth/setLocation"
          );
        },

        login: async (email: string, password: string): Promise<boolean> => {
          set({ isLoading: true, error: null }, false, "auth/login/start");
          await mockDelay();

          if (email && password.length >= 6) {
            const namePart = email.split("@")[0];
            const user: User = {
              phone: "",
              email,
              name: namePart ?? email,
            };
            set(
              {
                isLoading: false,
                isAuthenticated: true,
                currentStep: AuthStep.COMPLETE,
                user,
              },
              false,
              "auth/login/success"
            );
            return true;
          }

          set(
            { isLoading: false, error: "Invalid email or password" },
            false,
            "auth/login/fail"
          );
          return false;
        },

        signup: async (
          name: string,
          email: string,
          password: string
        ): Promise<boolean> => {
          set({ isLoading: true, error: null }, false, "auth/signup/start");
          await mockDelay();

          if (name && email && password.length >= 6) {
            const user: User = { phone: "", email, name };
            set(
              {
                isLoading: false,
                isAuthenticated: true,
                currentStep: AuthStep.COMPLETE,
                user,
              },
              false,
              "auth/signup/success"
            );
            return true;
          }

          set(
            { isLoading: false, error: "Please fill all fields correctly" },
            false,
            "auth/signup/fail"
          );
          return false;
        },

        logout: (): void => {
          set({ ...initialState }, false, "auth/logout");
        },

        setStep: (step: AuthStep): void => {
          set({ currentStep: step, error: null }, false, "auth/setStep");
        },

        clearError: (): void => {
          set({ error: null }, false, "auth/clearError");
        },
      }),
      {
        name: "grocery-auth",
        partialize: (state): Pick<AuthStateData, "isAuthenticated" | "user" | "currentStep"> => ({
          isAuthenticated: state.isAuthenticated,
          user: state.user,
          currentStep: state.currentStep,
        }),
      }
    ),
    { name: "AuthStore" }
  )
);
