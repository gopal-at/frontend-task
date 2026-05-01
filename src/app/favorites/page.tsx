"use client";

import Link from "next/link";
import Image from "next/image";
import { useFavoriteStore } from "@/store/favoriteStore";
import { useCartStore } from "@/store/cartStore";
import type { Product } from "@/types/product";

/* ─────────────────────────────────────────────
 * Empty favorites state
 * ───────────────────────────────────────────── */
function EmptyFavorites() {
  return (
    <main
      id="favorites-screen-empty"
      className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center"
    >
      <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-gray-lightest">
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#B1B1B1"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </div>
      <h1 className="mb-2 text-xl font-bold text-dark">No favorites yet</h1>
      <p className="mb-8 max-w-xs text-sm text-gray">
        Start adding items you love by tapping the heart icon on any product.
      </p>
      <Link
        href="/home"
        className="rounded-[18px] bg-primary px-10 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20"
      >
        Explore Products
      </Link>
    </main>
  );
}

/* ─────────────────────────────────────────────
 * Favorite item row
 * ───────────────────────────────────────────── */
interface FavoriteRowProps {
  readonly product: Product;
}

function FavoriteRow({ product }: FavoriteRowProps) {
  const removeFavorite = useFavoriteStore((s) => s.removeFavorite);
  const addItem = useCartStore((s) => s.addItem);
  const getItemQuantity = useCartStore((s) => s.getItemQuantity);

  const qty = getItemQuantity(product.id);
  const hasDiscount =
    product.originalPrice !== undefined && product.originalPrice > product.price;

  return (
    <div className="flex items-center gap-4 py-5">
      {/* Product image */}
      <Link
        href={`/product/${product.id}`}
        className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-xl bg-gray-lightest p-2"
      >
        <Image
          src={product.image}
          alt={product.name}
          width={48}
          height={48}
          className="h-12 w-12 object-contain"
          onError={(e) => {
            const target = e.currentTarget;
            target.style.display = "none";
            const parent = target.parentElement;
            if (parent) {
              const fallback = document.createElement("span");
              fallback.className = "text-xl";
              fallback.textContent = "🛒";
              parent.appendChild(fallback);
            }
          }}
        />
      </Link>

      {/* Info */}
      <div className="flex-1">
        <Link href={`/product/${product.id}`}>
          <h3 className="text-sm font-bold leading-tight text-dark transition-colors hover:text-primary">
            {product.name}
          </h3>
          <p className="mt-0.5 text-xs text-gray">
            {product.quantity}{product.unit}
          </p>
        </Link>
      </div>

      {/* Price */}
      <div className="flex flex-col items-end">
        <span className="text-base font-bold text-dark">
          ${product.price.toFixed(2)}
        </span>
        {hasDiscount && product.originalPrice !== undefined && (
          <span className="text-[10px] text-gray line-through">
            ${product.originalPrice.toFixed(2)}
          </span>
        )}
      </div>

      {/* Add to cart */}
      <button
        id={`fav-add-${product.id}`}
        type="button"
        onClick={() => addItem(product)}
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-200 active:scale-90 ${
          qty > 0
            ? "bg-primary text-white"
            : "border-2 border-primary text-primary hover:bg-primary hover:text-white"
        }`}
        aria-label={qty > 0 ? `${qty} in cart` : `Add ${product.name} to cart`}
      >
        {qty > 0 ? (
          <span className="text-xs font-bold">{qty}</span>
        ) : (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 1V11M1 6H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
      </button>

      {/* Remove from favorites */}
      <button
        id={`remove-fav-${product.id}`}
        type="button"
        onClick={() => removeFavorite(product.id)}
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-gray-light transition-colors hover:bg-error/10 hover:text-error"
        aria-label={`Remove ${product.name} from favorites`}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2 2L10 10M10 2L2 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────────
 * Favorites page
 * ───────────────────────────────────────────── */
export default function FavoritesPage() {
  const favorites = useFavoriteStore((s) => s.favorites);
  const addItem = useCartStore((s) => s.addItem);

  if (favorites.length === 0) {
    return <EmptyFavorites />;
  }

  const handleAddAllToCart = (): void => {
    favorites.forEach((product) => {
      addItem(product);
    });
  };

  return (
    <main id="favorites-screen" className="min-h-screen bg-white pb-28 lg:pb-8">
      {/* Header */}
      <header className="border-b border-gray-lighter px-6 pb-4 pt-8 lg:pt-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <h1 className="text-xl font-bold text-dark">Favourites</h1>
          <span className="text-sm text-gray">{favorites.length} items</span>
        </div>
      </header>

      {/* Favorites list */}
      <div className="mx-auto max-w-3xl divide-y divide-gray-lighter px-6">
        {favorites.map((product) => (
          <FavoriteRow key={product.id} product={product} />
        ))}
      </div>

      {/* Add All to Cart */}
      <div className="fixed bottom-0 left-0 right-0 z-20 border-t border-gray-lighter bg-white px-6 pb-6 pt-3 lg:static lg:mx-auto lg:mt-6 lg:max-w-3xl lg:border-0 lg:pb-0 lg:pt-0">
        <button
          id="add-all-to-cart-btn"
          type="button"
          onClick={handleAddAllToCart}
          className="w-full rounded-[18px] bg-primary px-6 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98]"
        >
          Add All To Cart
        </button>
      </div>
    </main>
  );
}
