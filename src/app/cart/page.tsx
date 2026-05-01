"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import type { CartItem } from "@/types/cart";

/* ─────────────────────────────────────────────
 * Cart item row component
 * ───────────────────────────────────────────── */
interface CartItemRowProps {
  readonly item: CartItem;
}

function CartItemRow({ item }: CartItemRowProps) {
  const incrementItem = useCartStore((s) => s.incrementItem);
  const decrementItem = useCartStore((s) => s.decrementItem);
  const removeItem = useCartStore((s) => s.removeItem);

  const lineTotal = item.product.price * item.quantity;

  return (
    <div className="flex items-center gap-4 py-5">
      {/* Product image */}
      <Link
        href={`/product/${item.product.id}`}
        className="flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-xl bg-gray-lightest p-2"
      >
        <Image
          src={item.product.image}
          alt={item.product.name}
          width={60}
          height={60}
          className="h-[55px] w-[55px] object-contain"
          onError={(e) => {
            const target = e.currentTarget;
            target.style.display = "none";
            const parent = target.parentElement;
            if (parent) {
              const fallback = document.createElement("span");
              fallback.className = "text-2xl";
              fallback.textContent = "🛒";
              parent.appendChild(fallback);
            }
          }}
        />
      </Link>

      {/* Info + controls */}
      <div className="flex flex-1 flex-col gap-2">
        {/* Name + remove button */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <Link
              href={`/product/${item.product.id}`}
              className="text-sm font-bold leading-tight text-dark transition-colors hover:text-primary"
            >
              {item.product.name}
            </Link>
            <p className="mt-0.5 text-xs text-gray">
              {item.product.quantity}{item.product.unit}
              {item.product.originalPrice !== undefined && item.product.originalPrice > item.product.price && (
                <span className="ml-1.5 text-[10px] font-medium text-primary">
                  Save ${(item.product.originalPrice - item.product.price).toFixed(2)}
                </span>
              )}
            </p>
          </div>
          <button
            id={`remove-item-${item.product.id}`}
            type="button"
            onClick={() => removeItem(item.product.id)}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-gray-light transition-colors hover:bg-error/10 hover:text-error"
            aria-label={`Remove ${item.product.name} from cart`}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 3L11 11M11 3L3 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Quantity controls + line total */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              id={`cart-dec-${item.product.id}`}
              type="button"
              onClick={() => decrementItem(item.product.id)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-gray-lighter text-gray transition-all hover:border-primary hover:text-primary"
              aria-label={`Decrease ${item.product.name} quantity`}
            >
              <svg width="10" height="2" viewBox="0 0 10 2">
                <path d="M1 1H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
            <span className="min-w-[1.75rem] text-center text-base font-bold text-dark">
              {item.quantity}
            </span>
            <button
              id={`cart-inc-${item.product.id}`}
              type="button"
              onClick={() => incrementItem(item.product.id)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-primary text-primary transition-all hover:bg-primary hover:text-white"
              aria-label={`Increase ${item.product.name} quantity`}
            >
              <svg width="10" height="10" viewBox="0 0 10 10">
                <path d="M5 1V9M1 5H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <span className="text-base font-bold text-dark">
            ${lineTotal.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
 * Price summary component (reused in mobile + desktop)
 * ───────────────────────────────────────────── */
interface PriceSummaryProps {
  readonly subtotal: number;
  readonly deliveryFee: number;
  readonly discount: number;
  readonly total: number;
  readonly itemCount: number;
}

function PriceSummary({ subtotal, deliveryFee, discount, total, itemCount }: PriceSummaryProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray">Subtotal ({itemCount} items)</span>
        <span className="font-medium text-dark">${subtotal.toFixed(2)}</span>
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray">Delivery Fee</span>
        <span className={`font-medium ${deliveryFee === 0 ? "text-primary" : "text-dark"}`}>
          {deliveryFee === 0 ? "Free" : `$${deliveryFee.toFixed(2)}`}
        </span>
      </div>
      {discount > 0 && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray">Discount</span>
          <span className="font-medium text-primary">-${discount.toFixed(2)}</span>
        </div>
      )}
      <hr className="border-gray-lighter" />
      <div className="flex items-center justify-between">
        <span className="text-base font-bold text-dark">Total</span>
        <span className="text-xl font-bold text-dark">${total.toFixed(2)}</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
 * Empty cart state
 * ───────────────────────────────────────────── */
function EmptyCart() {
  return (
    <main
      id="cart-screen-empty"
      className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center"
    >
      <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-gray-lightest">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#B1B1B1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1H5L7.68 14.39C7.77 14.85 8.16 15.19 8.63 15.19H19.5C19.97 15.19 20.36 14.85 20.44 14.39L22 5H5.5" />
        </svg>
      </div>
      <h1 className="mb-2 text-xl font-bold text-dark">
        Your cart is empty
      </h1>
      <p className="mb-8 max-w-xs text-sm text-gray">
        Looks like you haven&apos;t added anything to your cart yet. Browse our products and add your favorites!
      </p>
      <Link
        href="/home"
        className="rounded-[18px] bg-primary px-10 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20"
      >
        Start Shopping
      </Link>
    </main>
  );
}

/* ─────────────────────────────────────────────
 * Cart page
 * ───────────────────────────────────────────── */
export default function CartPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const getSummary = useCartStore((s) => s.getSummary);

  const summary = getSummary();

  // ── Empty state ──
  if (items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <main id="cart-screen" className="min-h-screen bg-white pb-40 lg:pb-8">
      {/* ── Header ── */}
      <header className="border-b border-gray-lighter px-6 pb-4 pt-8 lg:pt-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <h1 className="text-xl font-bold text-dark">My Cart</h1>
          <button
            id="clear-cart-btn"
            type="button"
            onClick={clearCart}
            className="text-sm font-medium text-error/70 transition-colors hover:text-error"
          >
            Clear all
          </button>
        </div>
      </header>

      {/* ── Content: items + summary ── */}
      <div className="mx-auto max-w-5xl px-6 pt-2 lg:flex lg:gap-8 lg:pt-6">
        {/* ── Items list (left column on desktop) ── */}
        <div className="flex-1">
          <div className="divide-y divide-gray-lighter">
            {items.map((item) => (
              <CartItemRow key={item.product.id} item={item} />
            ))}
          </div>

          {/* Continue shopping link (desktop) */}
          <div className="mt-4 hidden lg:block">
            <Link
              href="/home"
              className="flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-dark"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M19 12H5M12 19L5 12L12 5" />
              </svg>
              Continue Shopping
            </Link>
          </div>
        </div>

        {/* ── Order summary sidebar (desktop — sticky) ── */}
        <div className="hidden w-80 shrink-0 lg:block">
          <div className="sticky top-6 rounded-2xl border border-gray-lighter p-6">
            <h2 className="mb-5 text-lg font-bold text-dark">Order Summary</h2>

            <PriceSummary
              subtotal={summary.subtotal}
              deliveryFee={summary.deliveryFee}
              discount={summary.discount}
              total={summary.total}
              itemCount={summary.itemCount}
            />

            {/* Promo code input */}
            <div className="mt-5 flex gap-2">
              <input
                id="promo-code-input"
                type="text"
                placeholder="Promo code"
                className="flex-1 rounded-xl border border-gray-lighter bg-gray-lightest px-4 py-2.5 text-sm text-dark outline-none placeholder:text-gray transition-colors focus:border-primary"
              />
              <button
                id="apply-promo-btn"
                type="button"
                className="shrink-0 rounded-xl bg-dark px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-dark/80"
              >
                Apply
              </button>
            </div>

            {/* Checkout button */}
            <button
              id="go-to-checkout-btn"
              type="button"
              onClick={() => router.push("/checkout")}
              className="mt-5 w-full rounded-[18px] bg-primary px-6 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98]"
            >
              Go to Checkout
            </button>

            {/* Security note */}
            <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-gray">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7C7 4.24 9.24 2 12 2C14.76 2 17 4.24 17 7V11" />
              </svg>
              Secure checkout
            </div>
          </div>
        </div>
      </div>

      {/* ── Fixed bottom bar (mobile + tablet) ── */}
      <div className="fixed bottom-0 left-0 right-0 z-20 border-t border-gray-lighter bg-white px-6 pb-6 pt-4 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] lg:hidden">
        <PriceSummary
          subtotal={summary.subtotal}
          deliveryFee={summary.deliveryFee}
          discount={summary.discount}
          total={summary.total}
          itemCount={summary.itemCount}
        />

        <button
          id="go-to-checkout-btn-mobile"
          type="button"
          onClick={() => router.push("/checkout")}
          className="mt-4 w-full rounded-[18px] bg-primary px-6 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-primary-dark active:scale-[0.98]"
        >
          Go to Checkout · ${summary.total.toFixed(2)}
        </button>
      </div>
    </main>
  );
}
