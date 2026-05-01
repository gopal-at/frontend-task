/**
 * Geographic location selected during onboarding.
 */
export interface UserLocation {
  readonly zone: string;
  readonly area: string;
}

/**
 * Core user profile, populated after authentication.
 * At minimum, either `phone` or `email` will be present depending on the auth method.
 */
export interface User {
  readonly phone: string;
  readonly name?: string;
  readonly email?: string;
  readonly avatar?: string;
  readonly location?: UserLocation;
}

/**
 * Credentials for email/password login.
 */
export interface LoginCredentials {
  readonly email: string;
  readonly password: string;
}

/**
 * Credentials for new account registration.
 */
export interface SignupCredentials {
  readonly name: string;
  readonly email: string;
  readonly password: string;
}

/**
 * Payload for phone-based OTP verification.
 */
export interface OTPVerification {
  readonly phoneNumber: string;
  readonly code: string;
}
