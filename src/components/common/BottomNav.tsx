"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import type { ReactNode } from "react";

/**
 * Shape of a single bottom-nav tab item.
 * The `icon` callback receives the active state to render filled/outlined variants.
 */
interface NavItem {
  readonly href: string;
  readonly label: string;
  readonly icon: (active: boolean) => ReactNode;
}

/** Bottom navigation tab definitions matching the Figma design */
const NAV_ITEMS: readonly NavItem[] = [
  {
    href: "/home",
    label: "Shop",
    icon: (active: boolean) => (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      >
        <path d="M3 12L12 3L21 12V21H15V16H9V21H3V12Z" />
      </svg>
    ),
  },
  {
    href: "/search",
    label: "Explore",
    icon: (active: boolean) => (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={active ? "2" : "1.5"}
        strokeLinecap="round"
      >
        <circle cx="10.5" cy="10.5" r="7" />
        <path d="M16.5 16.5L21 21" />
      </svg>
    ),
  },
  {
    href: "/cart",
    label: "Cart",
    icon: (active: boolean) => (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={active ? "2" : "1.5"}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 2L3 6V20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H19C19.5304 22 20.0391 21.7893 20.4142 21.4142C20.7893 21.0391 21 20.5304 21 20V6L18 2H6Z" />
        <path d="M3 6H21" />
        <path d="M16 10C16 11.0609 15.5786 12.0783 14.8284 12.8284C14.0783 13.5786 13.0609 14 12 14C10.9391 14 9.92172 13.5786 9.17157 12.8284C8.42143 12.0783 8 11.0609 8 10" />
      </svg>
    ),
  },
  {
    href: "/favorites",
    label: "Favourite",
    icon: (active: boolean) => (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.84 4.61C20.3292 4.09924 19.7228 3.69397 19.0554 3.41708C18.3879 3.1402 17.6725 2.99762 16.95 2.99762C16.2275 2.99762 15.5121 3.1402 14.8446 3.41708C14.1772 3.69397 13.5708 4.09924 13.06 4.61L12 5.67L10.94 4.61C9.9083 3.57831 8.50903 2.99812 7.05 2.99812C5.59096 2.99812 4.19169 3.57831 3.16 4.61C2.1283 5.6417 1.54812 7.04097 1.54812 8.5C1.54812 9.95903 2.1283 11.3583 3.16 12.39L4.22 13.45L12 21.23L19.78 13.45L20.84 12.39C21.3508 11.8792 21.756 11.2728 22.0329 10.6054C22.3098 9.93788 22.4524 9.22249 22.4524 8.5C22.4524 7.77751 22.3098 7.06211 22.0329 6.39464C21.756 5.72718 21.3508 5.12075 20.84 4.61Z" />
      </svg>
    ),
  },
  {
    href: "/account",
    label: "Account",
    icon: (active: boolean) => (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={active ? "2" : "1.5"}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
] as const;

/**
 * Checks if the given pathname matches a nav item's route.
 * Supports exact match and nested route match (e.g. /cart/checkout).
 */
function isRouteActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(href + "/");
}

/**
 * Fixed bottom navigation bar for mobile viewports.
 *
 * - Uses `next/link` for client-side navigation
 * - Highlights active tab via `usePathname()`
 * - Shows cart item count badge from `useCartStore`
 * - Hidden on `lg` breakpoint and above (`lg:hidden`)
 * - Respects iOS safe-area-inset for home indicator
 */
export default function BottomNav() {
  const pathname = usePathname();
  const itemCount = useCartStore((s) => s.getSummary().itemCount);

  return (
    <nav
      id="bottom-nav"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-lighter bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.04)] lg:hidden"
      role="navigation"
      aria-label="Main navigation"
    >
      <ul className="flex items-center justify-around px-1 py-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {NAV_ITEMS.map((item) => {
          const isActive = isRouteActive(pathname, item.href);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                id={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={`relative flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 transition-all duration-200 ${
                  isActive
                    ? "text-primary"
                    : "text-gray hover:text-gray-dark"
                }`}
                aria-current={isActive ? "page" : undefined}
                aria-label={item.label}
              >
                {/* Icon wrapper with badge positioning */}
                <span className="relative inline-flex">
                  {item.icon(isActive)}

                  {/* Cart item count badge */}
                  {item.href === "/cart" && itemCount > 0 && (
                    <span
                      id="cart-badge"
                      className="absolute -right-2.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold leading-none text-white shadow-sm"
                      aria-label={`${itemCount} items in cart`}
                    >
                      {itemCount > 99 ? "99+" : itemCount}
                    </span>
                  )}
                </span>

                {/* Label */}
                <span
                  className={`text-[10px] leading-tight tracking-tight ${
                    isActive ? "font-semibold" : "font-medium"
                  }`}
                >
                  {item.label}
                </span>

                {/* Active indicator dot */}
                {isActive && (
                  <span className="absolute -bottom-1 h-1 w-1 rounded-full bg-primary" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
