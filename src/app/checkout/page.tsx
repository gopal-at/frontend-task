"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { placeOrder } from "@/data/mockAPI";
import type { DeliveryMethod, PaymentMethod } from "@/types/cart";

/* ─────────────────────────────────────────────
 * Checkout option row
 * ───────────────────────────────────────────── */
interface CheckoutRowProps {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly icon: React.ReactNode;
  readonly onClick?: () => void;
}

function CheckoutRow({ id, label, value, icon, onClick }: CheckoutRowProps) {
  return (
    <button
      id={id}
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between py-5"
    >
      <div className="flex items-center gap-3">
        <span className="text-gray">{icon}</span>
        <span className="text-sm font-semibold text-gray-dark">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-dark">{value}</span>
        <svg width="8" height="14" viewBox="0 0 8 14" fill="none" stroke="#181725" strokeWidth="1.5" strokeLinecap="round">
          <path d="M1 1L7 7L1 13" />
        </svg>
      </div>
    </button>
  );
}

/* ─────────────────────────────────────────────
 * Processing overlay
 * ───────────────────────────────────────────── */
function ProcessingOverlay() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm">
      <div className="mb-6 flex h-20 w-20 items-center justify-center">
        {/* Animated spinner */}
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-gray-lighter border-t-primary" />
      </div>
      <h2 className="mb-2 text-lg font-bold text-dark">Processing Payment</h2>
      <p className="text-sm text-gray">Please wait while we process your order...</p>
    </div>
  );
}

/* ─────────────────────────────────────────────
 * Checkout page
 * ───────────────────────────────────────────── */
export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const getSummary = useCartStore((s) => s.getSummary);
  const clearCart = useCartStore((s) => s.clearCart);
  const summary = getSummary();

  const [isProcessing, setIsProcessing] = useState(false);
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>("delivery");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");

  const handlePlaceOrder = async (): Promise<void> => {
    if (items.length === 0) return;
    setIsProcessing(true);

    try {
      const order = await placeOrder(items);
      clearCart();
      // Pass order ID to success page via query param
      router.push(`/order-success?orderId=${order.id}`);
    } catch {
      router.push("/order-failure");
    } finally {
      setIsProcessing(false);
    }
  };

  // Redirect to cart if empty
  if (items.length === 0 && !isProcessing) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center">
        <p className="mb-4 text-base text-gray">Your cart is empty</p>
        <Link
          href="/cart"
          className="rounded-[18px] bg-primary px-8 py-3 text-base font-semibold text-white"
        >
          Go to Cart
        </Link>
      </main>
    );
  }

  return (
    <>
      {isProcessing && <ProcessingOverlay />}

      <main id="checkout-screen" className="min-h-screen bg-white pb-28 lg:pb-8">
        {/* ── Header ── */}
        <header className="border-b border-gray-lighter px-6 pb-4 pt-8 lg:pt-4">
          <div className="mx-auto flex max-w-3xl items-center gap-4">
            <button
              id="checkout-back-btn"
              type="button"
              onClick={() => router.back()}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-dark transition-colors hover:bg-gray-lightest"
              aria-label="Go back"
            >
              <svg width="10" height="18" viewBox="0 0 10 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M9 1L1 9L9 17" />
              </svg>
            </button>
            <h1 className="flex-1 text-center text-xl font-bold text-dark">
              Checkout
            </h1>
            <div className="w-10" />
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-6">
          {/* ── Order items preview ── */}
          <section className="border-b border-gray-lighter py-4">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-dark">
              Order Items ({summary.itemCount})
            </h2>
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex w-20 shrink-0 flex-col items-center gap-1.5"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gray-lightest p-1.5">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      width={48}
                      height={48}
                      className="h-12 w-12 object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>
                  <span className="w-full truncate text-center text-[10px] text-gray">
                    {item.product.name}
                  </span>
                  <span className="text-[10px] font-bold text-dark">
                    ×{item.quantity}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* ── Checkout options ── */}
          <div className="divide-y divide-gray-lighter">
            <CheckoutRow
              id="delivery-method"
              label="Delivery"
              value={deliveryMethod === "delivery" ? "Home Delivery" : "Self Pickup"}
              icon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="3" width="15" height="13" rx="2" />
                  <path d="M16 8H20L23 11V16H16V8Z" />
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
              }
              onClick={() =>
                setDeliveryMethod((prev) => (prev === "delivery" ? "pickup" : "delivery"))
              }
            />

            <CheckoutRow
              id="payment-method"
              label="Payment"
              value={paymentMethod === "card" ? "💳 Credit Card" : "💵 Cash on Delivery"}
              icon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="4" width="22" height="16" rx="2" />
                  <path d="M1 10H23" />
                </svg>
              }
              onClick={() =>
                setPaymentMethod((prev) => (prev === "card" ? "cash" : "card"))
              }
            />

            <CheckoutRow
              id="promo-code"
              label="Promo Code"
              value="Pick discount"
              icon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.59 13.41L13.42 20.58C13.04 20.96 12.53 21.17 12 21.17C11.47 21.17 10.96 20.96 10.58 20.58L2 12V2H12L20.59 10.59C21.37 11.37 21.37 12.63 20.59 13.41Z" />
                  <path d="M7 7H7.01" strokeWidth="3" />
                </svg>
              }
            />
          </div>

          {/* ── Price breakdown ── */}
          <div className="border-t border-gray-lighter py-5">
            <div className="flex flex-col gap-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray">Subtotal</span>
                <span className="font-medium text-dark">${summary.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray">Delivery Fee</span>
                <span className={`font-medium ${summary.deliveryFee === 0 ? "text-primary" : "text-dark"}`}>
                  {summary.deliveryFee === 0 ? "Free" : `$${summary.deliveryFee.toFixed(2)}`}
                </span>
              </div>
              {summary.discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray">Discount</span>
                  <span className="font-medium text-primary">-${summary.discount.toFixed(2)}</span>
                </div>
              )}
              <hr className="border-gray-lighter" />
              <div className="flex justify-between">
                <span className="text-base font-bold text-dark">Total Cost</span>
                <span className="text-xl font-bold text-dark">
                  ${summary.total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* ── Terms ── */}
          <p className="text-xs leading-relaxed text-gray">
            By placing an order you agree to our{" "}
            <span className="font-semibold text-dark">Terms</span> and{" "}
            <span className="font-semibold text-dark">Conditions</span>.
          </p>
        </div>

        {/* ── Place Order (fixed mobile / static desktop) ── */}
        <div className="fixed bottom-0 left-0 right-0 z-20 border-t border-gray-lighter bg-white px-6 pb-6 pt-3 lg:static lg:mx-auto lg:mt-6 lg:max-w-3xl lg:border-0 lg:pb-0 lg:pt-0">
          <button
            id="place-order-btn"
            type="button"
            onClick={() => void handlePlaceOrder()}
            disabled={isProcessing || items.length === 0}
            className="w-full rounded-[18px] bg-primary px-6 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isProcessing ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Processing...
              </span>
            ) : (
              `Place Order · $${summary.total.toFixed(2)}`
            )}
          </button>
        </div>
      </main>
    </>
  );
}
