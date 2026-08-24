import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiAlertCircle,
  FiArrowUpRight,
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
  FiShoppingBag,
} from "react-icons/fi";

import { IProduct } from "../utils/types";
import { handlePrice } from "../utils/handlers";
import useAuth from "../context/auth/AuthContext";
import useCart from "../context/cart/CartContext";

interface ImageSliderProps {
  images: string[];
  thumbnail?: string;
  title: string;
  appearance: "default" | "catalog";
}

function ImageSlider({
  images,
  thumbnail,
  title,
  appearance,
}: ImageSliderProps) {
  const usableImages = Array.from(
    new Set([thumbnail, ...images].filter((image): image is string => Boolean(image))),
  );
  if (usableImages.length === 0) usableImages.push("/placeholder.svg");

  const [active, setActive] = useState(0);
  const hasGallery = usableImages.length > 1;

  const showPrevious = () => {
    setActive((current) =>
      current === 0 ? usableImages.length - 1 : current - 1,
    );
  };

  const showNext = () => {
    setActive((current) => (current + 1) % usableImages.length);
  };

  return (
    <div
      className={`relative w-full overflow-hidden bg-surface-100 ${
        appearance === "catalog" ? "aspect-[4/3]" : "aspect-square"
      }`}
    >
      <img
        src={usableImages[active] || "/placeholder.svg"}
        alt={`${title}, image ${active + 1} of ${usableImages.length}`}
        loading="lazy"
        className="catalog-image h-full w-full object-contain p-5 sm:p-6"
        onError={(event) => {
          event.currentTarget.src = "/placeholder.svg";
        }}
      />

      {hasGallery && (
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={showPrevious}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-white/95 text-surface-800 shadow-[0_8px_22px_rgba(15,23,42,0.16)] motion-safe:transition-[background-color,transform] motion-safe:duration-150 hover:bg-white motion-safe:active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
            aria-label={`Previous image of ${title}`}
          >
            <FiChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className="rounded-full bg-surface-900/80 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm" aria-live="polite">
            {active + 1} / {usableImages.length}
          </span>
          <button
            type="button"
            onClick={showNext}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-white/95 text-surface-800 shadow-[0_8px_22px_rgba(15,23,42,0.16)] motion-safe:transition-[background-color,transform] motion-safe:duration-150 hover:bg-white motion-safe:active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
            aria-label={`Next image of ${title}`}
          >
            <FiChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

interface ProductCardProps extends IProduct {
  appearance?: "default" | "catalog";
}

function ProductCard({
  _id,
  title,
  categoryName,
  images,
  thumbnail,
  price,
  stock,
  appearance = "default",
}: ProductCardProps) {
  const isOutOfStock = stock === 0;
  const isLowStock = stock > 0 && stock <= 10;
  const { isAuthenticated, user, token } = useAuth();
  const { cartItems, addItemToCart } = useCart();
  const navigate = useNavigate();
  const isInCart = cartItems.some((item) => item.productId === _id);

  const handleAddToCart = () => {
    if (!token) {
      navigate("/login");
      return;
    }
    addItemToCart({ productId: _id, quantity: 1, token });
  };

  return (
    <article
      aria-label={title}
      className={`group/card relative flex h-full flex-col overflow-hidden border border-surface-200 bg-white motion-safe:transition-[border-color,box-shadow,transform] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-primary-300 hover:shadow-[0_20px_50px_rgba(30,64,175,0.12)] motion-safe:hover:-translate-y-1 ${
        appearance === "catalog" ? "rounded-2xl" : "rounded-xl"
      }`}
    >
      <div className="relative">
        <ImageSlider
          images={images}
          thumbnail={thumbnail}
          title={title}
          appearance={appearance}
        />

        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/75 backdrop-blur-[2px]">
            <span className="rounded-full bg-surface-900 px-4 py-2 text-xs font-bold text-white">
              Out of stock
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="min-w-0">
          {categoryName && (
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.1em] text-primary-700">
              {categoryName}
            </p>
          )}
          <Link
            to={`/product/${_id}`}
            className="block min-h-[2.5em] line-clamp-2 text-base font-extrabold leading-snug tracking-[-0.02em] text-surface-900 motion-safe:transition-colors motion-safe:duration-150 hover:text-primary-700 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
          >
            {title}
          </Link>
        </div>

        <div className="mt-5 flex items-end justify-between gap-3 border-t border-surface-100 pt-4">
          <div className="min-w-0">
            <p className="text-xl font-extrabold tracking-[-0.025em] text-primary-700 sm:text-2xl">
              {handlePrice(price)}
            </p>

            <p
              className={`mt-1 flex min-h-5 items-center gap-1.5 text-xs font-semibold ${
                isOutOfStock
                  ? "text-surface-500"
                  : isLowStock
                    ? "text-accent-700"
                    : "text-surface-600"
              }`}
            >
              {isOutOfStock ? (
                <FiAlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : isLowStock ? (
                <FiAlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <FiCheck className="h-3.5 w-3.5 shrink-0 text-primary-600" aria-hidden="true" />
              )}
              {isOutOfStock ? "Out of stock" : isLowStock ? `${stock} left` : "In stock"}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              to={`/product/${_id}`}
              className="flex h-11 items-center justify-center gap-1.5 rounded-full border border-surface-200 bg-white px-3 text-xs font-bold text-surface-700 motion-safe:transition-[border-color,color,background-color,transform] motion-safe:duration-150 hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700 motion-safe:active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
            >
              Details
              <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            {!isOutOfStock && isAuthenticated && !user?.isAdmin && (
              <button
                type="button"
                onClick={isInCart ? () => navigate("/cart") : handleAddToCart}
                className={`flex h-11 items-center justify-center gap-1.5 rounded-full px-3 text-xs font-bold text-white shadow-sm motion-safe:transition-[background-color,box-shadow,transform] motion-safe:duration-150 motion-safe:active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                  isInCart
                    ? "bg-emerald-600 hover:bg-emerald-700 focus-visible:ring-emerald-500"
                    : "bg-primary-600 hover:bg-primary-700 focus-visible:ring-primary-500"
                }`}
                aria-label={isInCart ? `View ${title} in cart` : `Add ${title} to cart`}
              >
                {isInCart ? (
                  <><FiCheck className="h-4 w-4" aria-hidden="true" /> Cart</>
                ) : (
                  <><FiShoppingBag className="h-4 w-4" aria-hidden="true" /> Add</>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
