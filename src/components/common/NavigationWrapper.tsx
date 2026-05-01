"use client";

import { usePathname } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import BottomNav from "./BottomNav";
import TopNav from "./TopNav";

/** Routes where navigation should NOT appear (auth/onboarding flow) */
const AUTH_ROUTES: string[] = [
  "/",
  "/onboarding",
  "/login",
  "/signup",
  "/otp",
  "/location",
];

/** Routes where the bottom nav should appear on mobile */
const BOTTOM_NAV_ROUTES: string[] = [
  "/home",
  "/search",
  "/cart",
  "/favorites",
];

function isBottomNavRoute(pathname: string): boolean {
  return BOTTOM_NAV_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route + "/")
  );
}

function isAuthRoute(pathname: string): boolean {
  return AUTH_ROUTES.includes(pathname);
}

export default function NavigationWrapper() {
  const pathname = usePathname();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  // No navigation on auth/onboarding screens
  if (isAuthRoute(pathname)) {
    return null;
  }

  return (
    <>
      {/* Desktop: TopNav — always visible when not on auth screen */}
      <TopNav />

      {/* Mobile: BottomNav — only on designated routes, and only when authenticated */}
      {isAuthenticated && isBottomNavRoute(pathname) && <BottomNav />}
    </>
  );
}
