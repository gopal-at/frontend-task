"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useCallback } from "react";
import { useAuthStore } from "@/store/authStore";
import { useCartStore } from "@/store/cartStore";
import { useFavoriteStore } from "@/store/favoriteStore";

/**
 * Shape of a desktop navigation link.
 */
interface DesktopNavLink {
  readonly href: string;
  readonly label: string;
}

/** Primary navigation links shown in the desktop header */
const NAV_LINKS: readonly DesktopNavLink[] = [
  { href: "/home", label: "Shop" },
  { href: "/search", label: "Explore" },
  { href: "/favorites", label: "Favourites" },
] as const;

/**
 * Checks if the given pathname matches a nav link's route.
 */
function isRouteActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(href + "/");
}

/**
 * Sticky desktop header navigation bar.
 *
 * - Uses `next/link` for all navigation
 * - Includes logo, search bar, primary nav links, cart with badge, auth actions
 * - Sticky top position with backdrop blur
 * - Hidden below `lg` breakpoint (`hidden lg:block`)
 * - Auth-aware: shows login CTA or user menu with logout
 */
export default function TopNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, user, logout } = useAuthStore();
  const itemCount = useCartStore((s) => s.getSummary().itemCount);
  const favoriteCount = useFavoriteStore((s) => s.favorites.length);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (searchQuery.trim()) {
        router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      }
    },
    [searchQuery, router]
  );

  return (
    <header
      id="top-nav"
      className="sticky left-0 right-0 top-0 z-50 hidden border-b border-gray-lighter bg-white/95 backdrop-blur-md lg:block"
      role="banner"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-6">
        {/* ── Logo ── */}
        <Link
          href="/home"
          id="desktop-logo"
          className="flex shrink-0 items-center gap-2.5 transition-opacity hover:opacity-80"
          aria-label="Nectar – go to homepage"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
            <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
              <path
                d="M16 2C8 2 4 8 4 14C4 20 8 28 16 30C24 28 28 20 28 14C28 8 24 2 16 2Z"
                fill="white"
              />
              <path
                d="M16 8C16 8 13 12 13 17C13 22 14.5 25 16 27C17.5 25 19 22 19 17C19 12 16 8 16 8Z"
                fill="#53B175"
                opacity="0.5"
              />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-dark">
            nectar
          </span>
        </Link>

        {/* ── Search Bar ── */}
        <form
          onSubmit={handleSearchSubmit}
          className="relative flex flex-1 max-w-md items-center"
          role="search"
        >
          <label htmlFor="desktop-search" className="sr-only">
            Search products
          </label>
          <div className="absolute left-3.5 text-gray">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21L16.5 16.5" />
            </svg>
          </div>
          <input
            id="desktop-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search store"
            className="h-10 w-full rounded-xl bg-gray-lightest pl-10 pr-4 text-sm text-dark outline-none transition-all duration-200 placeholder:text-gray-light focus:bg-white focus:ring-2 focus:ring-primary/20"
          />
        </form>

        {/* ── Nav Links ── */}
        <nav className="flex items-center gap-1" aria-label="Desktop navigation">
          {NAV_LINKS.map((link) => {
            const isActive = isRouteActive(pathname, link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                id={`desktop-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-gray-dark hover:bg-gray-lightest hover:text-dark"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}

                {/* Favourites count badge */}
                {link.href === "/favorites" && favoriteCount > 0 && (
                  <span className="ml-1.5 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-error/10 px-1.5 text-[10px] font-bold text-error">
                    {favoriteCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* ── Right Actions ── */}
        <div className="flex shrink-0 items-center gap-3">
          {/* Cart */}
          <Link
            href="/cart"
            id="desktop-cart-link"
            className={`relative flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
              isRouteActive(pathname, "/cart")
                ? "bg-primary/10 text-primary"
                : "text-gray-dark hover:bg-gray-lightest hover:text-dark"
            }`}
            aria-label={`Cart with ${itemCount} items`}
          >
            <span className="relative inline-flex">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 2L3 6V20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H19C19.5304 22 20.0391 21.7893 20.4142 21.4142C20.7893 21.0391 21 20.5304 21 20V6L18 2H6Z" />
                <path d="M3 6H21" />
                <path d="M16 10C16 11.0609 15.5786 12.0783 14.8284 12.8284C14.0783 13.5786 13.0609 14 12 14C10.9391 14 9.92172 13.5786 9.17157 12.8284C8.42143 12.0783 8 11.0609 8 10" />
              </svg>
              {itemCount > 0 && (
                <span
                  id="desktop-cart-badge"
                  className="absolute -right-2 -top-2 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold leading-none text-white"
                >
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </span>
            <span>Cart</span>
          </Link>

          {/* Divider */}
          <div className="h-6 w-px bg-gray-lighter" />

          {/* Auth Section */}
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              {/* User avatar + name */}
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {(user?.name ?? user?.email ?? "U").charAt(0).toUpperCase()}
                </div>
                <span className="max-w-[120px] truncate text-sm font-medium text-dark">
                  {user?.name ?? user?.email ?? "User"}
                </span>
              </div>
              <button
                id="desktop-logout-btn"
                type="button"
                onClick={logout}
                className="rounded-lg border border-gray-lighter px-3.5 py-1.5 text-sm font-medium text-gray-dark transition-all duration-200 hover:border-error/50 hover:bg-error/5 hover:text-error"
              >
                Log Out
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              id="desktop-login-link"
              className="rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-primary-dark hover:shadow-md hover:shadow-primary/20 active:scale-[0.97]"
            >
              Log In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
