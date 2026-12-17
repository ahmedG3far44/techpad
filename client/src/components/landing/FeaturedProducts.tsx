import { useCallback, useEffect, useState } from "react";
import { FiArrowRight, FiPackage, FiRefreshCw } from "react-icons/fi";

import { IProduct } from "../../utils/types";
import { getAllProducts } from "../../utils/handlers";
import ProductCard from "../ProductCard";
import Button from "../Button";

function ProductSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-surface-200 bg-white">
      <div className="aspect-[4/3] animate-pulse bg-surface-200" />
      <div className="space-y-4 p-5">
        <div className="space-y-2">
          <div className="h-3 w-1/3 animate-pulse rounded bg-primary-100" />
          <div className="h-5 w-4/5 animate-pulse rounded bg-surface-200" />
        </div>
        <div className="flex items-end justify-between">
          <div className="h-7 w-24 animate-pulse rounded bg-surface-200" />
          <div className="h-4 w-16 animate-pulse rounded bg-surface-100" />
        </div>
      </div>
    </div>
  );
}

function FeaturedProducts() {
  const [displayProducts, setDisplayProducts] = useState<IProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProducts = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const products = await getAllProducts();
      setDisplayProducts(products);
    } catch (requestError: unknown) {
      console.error("Failed to fetch products:", requestError);
      setError("Products could not be loaded. Check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProducts();
  }, [loadProducts]);

  const featuredProducts = displayProducts.slice(0, 8);

  return (
    <section
      id="featured-products"
      aria-labelledby="featured-title"
      className="scroll-mt-24 bg-white py-16 sm:py-20 lg:pb-24 lg:pt-16"
    >
      <div className="mx-auto w-[92vw] xl:w-[65vw] max-w-[1600px]">
        <div className="mb-8 max-w-3xl sm:mb-10">
          <h2
            id="featured-title"
            className="text-balance text-3xl font-extrabold tracking-[-0.035em] text-surface-900 sm:text-4xl lg:text-5xl"
          >
            Featured products, ready to compare.
          </h2>
          <p className="mt-3 max-w-[60ch] text-base leading-7 text-surface-600">
            Browse current pricing, product imagery, and stock status directly from the TechPad catalog.
          </p>
        </div>

        <div className="mb-7 flex items-center justify-between gap-4 border-y border-surface-200 py-4">
          <p className="text-sm font-semibold text-surface-700" aria-live="polite">
            {isLoading
              ? "Loading featured inventory"
              : `${featuredProducts.length} featured products`}
          </p>
          <Button variant="outline" size="md" to="/search" rounded="full">
            <span className="flex items-center gap-2">
              Shop products
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Button>
        </div>

        {isLoading && (
          <div
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
            aria-label="Loading featured products"
            aria-busy="true"
          >
            {Array.from({ length: 8 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
          </div>
        )}

        {!isLoading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 sm:p-8" role="alert">
            <p className="text-lg font-bold text-red-900">Featured products are unavailable.</p>
            <p className="mt-2 max-w-xl text-sm leading-6 text-red-800">{error}</p>
            <button
              type="button"
              onClick={() => void loadProducts()}
              className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-red-700 px-5 text-sm font-bold text-white motion-safe:transition-[background-color,transform] motion-safe:duration-150 hover:bg-red-800 motion-safe:active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
            >
              <FiRefreshCw className="h-4 w-4" aria-hidden="true" />
              Retry products
            </button>
          </div>
        )}

        {!isLoading && !error && featuredProducts.length === 0 && (
          <div className="flex min-h-72 flex-col items-start justify-center rounded-2xl border border-surface-200 bg-surface-50 p-6 sm:p-10" role="status">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 text-primary-700">
              <FiPackage className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xl font-extrabold text-surface-900">No products are listed yet.</h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-surface-600">
              The catalog is empty right now. Try again after inventory is added.
            </p>
            <button
              type="button"
              onClick={() => void loadProducts()}
              className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary-300 bg-white px-5 text-sm font-bold text-primary-700 motion-safe:transition-[background-color,transform] motion-safe:duration-150 hover:bg-primary-50 motion-safe:active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
            >
              <FiRefreshCw className="h-4 w-4" aria-hidden="true" />
              Refresh catalog
            </button>
          </div>
        )}

        {!isLoading && !error && featuredProducts.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} {...product} appearance="catalog" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default FeaturedProducts;
