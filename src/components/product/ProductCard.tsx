"use client";

import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cartStore";
import { useFavoriteStore } from "@/store/favoriteStore";
import type { Product } from "@/types/product";

/** Props for the ProductCard component */
interface ProductCardProps {
  readonly product: Product;
  /** Render variant */
  readonly variant?: "default" | "compact";
}

/**
 * Reusable product card with image, price, discount badge, add-to-cart button,
 * and favorite toggle. Used on home, category, and search pages.
 */
export default function ProductCard({ product, variant = "default" }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const getItemQuantity = useCartStore((s) => s.getItemQuantity);
  const toggleFavorite = useFavoriteStore((s) => s.toggleFavorite);
  const isFavorite = useFavoriteStore((s) => s.isFavorite);

  const qty = getItemQuantity(product.id);
  const isFav = isFavorite(product.id);
  const hasDiscount =
    product.originalPrice !== undefined && product.originalPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const isCompact = variant === "compact";

  return (
    <div
      className={`group relative flex flex-col overflow-hidden rounded-xl border border-gray-lighter bg-white transition-all duration-200 hover:shadow-md ${
        isCompact ? "p-3" : "p-4"
      }`}
    >
      {/* Discount badge */}
      {hasDiscount && (
        <span className="absolute left-2 top-2 z-10 rounded-md bg-primary px-1.5 py-0.5 text-[10px] font-bold text-white">
          -{discountPercent}%
        </span>
      )}

      {/* Favorite button */}
      <button
        type="button"
        id={`fav-${product.id}`}
        onClick={() => toggleFavorite(product)}
        className="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/80 opacity-0 shadow-sm backdrop-blur-sm transition-all duration-200 hover:bg-white group-hover:opacity-100"
        aria-label={isFav ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill={isFav ? "#DF1525" : "none"}
          stroke={isFav ? "#DF1525" : "#7C7C7C"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>

      {/* Product image */}
      <Link
        href={`/product/${product.id}`}
        className={`mb-3 flex items-center justify-center ${isCompact ? "h-20" : "h-24"}`}
      >
        <Image
          src={product.image}
          alt={product.name}
          width={isCompact ? 70 : 90}
          height={isCompact ? 70 : 90}
          className="object-contain transition-transform duration-200 group-hover:scale-105"
          onError={(e) => {
            const target = e.currentTarget;
            target.style.display = "none";
            const parent = target.parentElement;
            if (parent) {
              const fallback = document.createElement("div");
              fallback.className = "flex h-16 w-16 items-center justify-center rounded-lg bg-gray-lightest text-2xl";
              fallback.textContent = "🛒";
              parent.appendChild(fallback);
            }
          }}
        />
      </Link>

      {/* Product info */}
      <Link href={`/product/${product.id}`} className="flex-1">
        <h3 className="mb-0.5 line-clamp-2 text-sm font-bold leading-tight text-dark">
          {product.name}
        </h3>
        <p className="mb-2 text-xs text-gray">
          {product.quantity}{product.unit}
        </p>
      </Link>

      {/* Price + Add to cart */}
      <div className="mt-auto flex items-center justify-between pt-1">
        <div className="flex flex-col">
          <span className="text-base font-bold text-dark">
            ${product.price.toFixed(2)}
          </span>
          {hasDiscount && (
            <span className="text-[10px] text-gray line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        <button
          type="button"
          id={`add-to-cart-${product.id}`}
          onClick={() => addItem(product)}
          className={`flex h-10 w-10 items-center justify-center rounded-[14px] transition-all duration-200 active:scale-90 ${
            qty > 0
              ? "bg-primary text-white"
              : "bg-primary text-white hover:bg-primary-dark hover:shadow-md hover:shadow-primary/20"
          }`}
          aria-label={qty > 0 ? `${qty} in cart, add more ${product.name}` : `Add ${product.name} to cart`}
        >
          {qty > 0 ? (
            <span className="text-sm font-bold">{qty}</span>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1V13M1 7H13" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
