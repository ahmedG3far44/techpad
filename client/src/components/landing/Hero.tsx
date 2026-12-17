import { useRef, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiMonitor,
  FiPackage,
} from "react-icons/fi";

import { useCategory } from "../../context/category/CategoryContext";
import { categoryPath } from "../../utils/categoryPath";

const fallbackHeroImage =
  "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=1200&h=1200&fit=crop";

function Hero() {
  const categoryDragRef = useRef({
    active: false,
    moved: false,
    pointerId: 0,
    startX: 0,
    scrollLeft: 0,
  });
  const {
    categories,
    pending,
    error,
    getAllCategories,
  } = useCategory();
  const leadCategory = categories[0];
  const supportingCategories = categories.slice(1, 3);
  const totalProducts = categories.reduce(
    (total, category) => total + (category.numberOfProducts || 0),
    0,
  );

  const handleCategoryPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    const rail = event.currentTarget;
    categoryDragRef.current = {
      active: true,
      moved: false,
      pointerId: event.pointerId,
      startX: event.clientX,
      scrollLeft: rail.scrollLeft,
    };
    rail.setPointerCapture(event.pointerId);
  };

  const handleCategoryPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = categoryDragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;

    const distance = event.clientX - drag.startX;
    if (Math.abs(distance) > 4) drag.moved = true;
    if (!drag.moved) return;

    event.preventDefault();
    event.currentTarget.scrollLeft = drag.scrollLeft - distance;
  };

  const stopCategoryDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = categoryDragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;

    categoryDragRef.current.active = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <>
      <section aria-labelledby="hero-title" className="px-4 pb-12 pt-4 sm:px-6 sm:pb-16 sm:pt-6 lg:px-8">
        <div className="mx-auto w-[92vw] xl:w-[65vw] max-w-[1600px]">
          <div className="grid gap-3 lg:grid-cols-[minmax(0,3fr)_minmax(250px,1fr)]">
            <div className="hero-stage grid min-h-[580px] overflow-hidden rounded-[28px] border border-primary-100 bg-white shadow-[0_24px_70px_rgba(30,64,175,0.12)] lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative z-10 flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-12 xl:px-14">
                <div className="hero-copy max-w-[580px]">
                  <h1 id="hero-title" className="hero-enter hero-enter-2 mt-6 text-[clamp(2.6rem,6vw,4.25rem)] font-extrabold leading-[0.9] tracking-[-0.055em] text-surface-900">
                    Find Your Perfect Tech Accessories Here.
                  </h1>
                  <p className="hero-enter hero-enter-3 mt-6 max-w-[44ch] text-base leading-7 text-surface-600 sm:text-lg">
                    Discover the latest in tech with our curated selection of high-quality gadgets.
                  </p>
                  <div className="hero-enter hero-enter-4 mt-8 flex flex-wrap items-center gap-4">
                    <Link to="/search" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-primary-600 px-6 text-sm font-bold text-white shadow-[0_10px_28px_rgba(37,99,235,0.25)] transition hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2">
                      View all products
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-900">
                        <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>

              <figure className="hero-enter hero-enter-3 relative min-h-[360px] overflow-hidden bg-primary-50 lg:min-h-full">
                <div className="absolute inset-5 rounded-[24px] " />
                <img src={fallbackHeroImage} alt="" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-900/45 via-transparent to-white/10" />
                <figcaption className="absolute bottom-6 left-6 right-6 flex items-center justify-between gap-4 rounded-2xl border border-white/80 bg-white/95 p-4 shadow-[0_16px_40px_rgba(15,23,42,0.16)] backdrop-blur sm:bottom-8 sm:left-8 sm:right-8 sm:p-5">
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary-700">Featured category</p>
                    <p className="mt-1 truncate text-xl font-extrabold tracking-[-0.03em] text-surface-900">{leadCategory?.name || "PC peripherals"}</p>
                  </div>
                  <Link to={leadCategory ? categoryPath(leadCategory.name) : "/search"} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface-900 text-white hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2" aria-label={leadCategory ? `Shop ${leadCategory.name}` : "Shop products"}>
                    <FiArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </Link>
                </figcaption>
              </figure>
            </div>

            <aside className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1" aria-label="Popular categories">
              <div className="rounded-[24px] border border-surface-200 bg-white p-5">
                <p className="text-sm font-bold text-surface-900">Popular categories</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {(categories.length ? categories.slice(0, 5) : [{ _id: "headsets", name: "Headsets", image: "", numberOfProducts: 0 }]).map((category, index) => (
                    <Link key={category._id} to={categoryPath(category.name)} className="flex h-11 items-center gap-2 rounded-full border border-surface-200 bg-surface-50 px-3 text-xs font-bold text-surface-700 hover:border-primary-300 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500">
                      <span className={`h-3 w-3 rounded-full ${index === 0 ? "bg-primary-500" : index === 1 ? "bg-accent-500" : "bg-surface-400"}`} aria-hidden="true" />
                      {category.name}
                    </Link>
                  ))}
                </div>
              </div>

              {supportingCategories.map((category, index) => (
                <Link key={category._id} to={categoryPath(category.name)} className="group relative min-h-[220px] overflow-hidden rounded-[24px] border border-surface-200 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2">
                  <img src={category.image} alt="" className="absolute inset-0 h-full w-full object-cover max-h-full max-w-full" loading="eager" onError={(event) => { event.currentTarget.src = "/placeholder.png"; }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-900/80 via-surface-900/5 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                    <div><p className="text-xs font-semibold text-white/75">{index === 0 ? "Made for focus" : "Built for clarity"}</p><p className="mt-1 text-lg font-extrabold">{category.name}</p></div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-surface-900"><FiArrowUpRight className="h-4 w-4" aria-hidden="true" /></span>
                  </div>
                </Link>
              ))}
            </aside>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <div className="flex min-h-28 items-center gap-4 rounded-[22px] border border-surface-200 bg-white p-5"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-primary-700"><FiPackage className="h-5 w-5" aria-hidden="true" /></span><div><p className="text-lg font-extrabold text-surface-900">{totalProducts ? `${totalProducts}+ products` : "Live inventory"}</p><p className="mt-1 text-sm text-surface-600">Real stock, ready to browse.</p></div></div>
            <div className="flex min-h-28 items-center gap-4 rounded-[22px] border border-surface-200 bg-white p-5"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-600 text-white"><FiMonitor className="h-5 w-5" aria-hidden="true" /></span><div><p className="text-lg font-extrabold text-surface-900">Complete your setup</p><p className="mt-1 text-sm text-surface-600">Work, play, and create better.</p></div></div>
            <div className="flex min-h-28 items-center gap-4 rounded-[22px] border border-surface-200 bg-white p-5"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-50 text-accent-700"><FiCheck className="h-5 w-5" aria-hidden="true" /></span><div><p className="text-lg font-extrabold text-surface-900">Clear checkout</p><p className="mt-1 text-sm text-surface-600">Review every cost before ordering.</p></div></div>
          </div>
        </div>
      </section>

      <section aria-labelledby="category-title" className="pb-10 sm:pb-12 lg:pb-14">
        <div className="mx-auto w-[92vw] xl:w-[65vw] max-w-[1600px]">
          <div className="mb-7 max-w-2xl sm:mb-9">
            <h2
              id="category-title"
              className="text-balance text-3xl font-extrabold tracking-[-0.035em] text-surface-900 sm:text-4xl lg:text-5xl"
            >
              Find your part of the setup.
            </h2>
            <p className="mt-3 max-w-[58ch] text-base leading-7 text-surface-600">
              Browse the catalog by the gear you need, with live categories and direct product paths.
            </p>
          </div>

          {pending && categories.length === 0 && (
            <div className="grid grid-flow-col auto-cols-[78%] gap-4 overflow-hidden sm:auto-cols-[44%] lg:auto-cols-[23%]" aria-label="Loading categories">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="overflow-hidden rounded-2xl border border-surface-200 bg-white">
                  <div className="aspect-[4/3] animate-pulse bg-surface-200" />
                  <div className="space-y-2 p-5">
                    <div className="h-5 w-2/3 animate-pulse rounded bg-surface-200" />
                    <div className="h-4 w-1/3 animate-pulse rounded bg-surface-100" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!pending && error && categories.length === 0 && (
            <div className="flex flex-col items-start rounded-2xl border border-surface-200 bg-white p-6 sm:p-8" role="status">
              <p className="text-lg font-bold text-surface-900">Categories are unavailable right now.</p>
              <p className="mt-2 text-sm leading-6 text-surface-600">Try loading the catalog again.</p>
              <button
                type="button"
                onClick={() => void getAllCategories()}
                className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-primary-600 px-5 text-sm font-bold text-white motion-safe:transition-[background-color,transform] motion-safe:duration-150 hover:bg-primary-700 motion-safe:active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
              >
                Retry categories
              </button>
            </div>
          )}

          {categories.length > 0 && (
            <div
              className="category-rail grid snap-x snap-mandatory grid-flow-col auto-cols-[78%] gap-4 overflow-x-auto pb-3 select-none sm:auto-cols-[44%] lg:auto-cols-[23%] lg:cursor-grab lg:active:cursor-grabbing"
              aria-label="Product categories. Drag horizontally to browse categories."
              tabIndex={0}
              onPointerDown={handleCategoryPointerDown}
              onPointerMove={handleCategoryPointerMove}
              onPointerUp={stopCategoryDrag}
              onPointerCancel={stopCategoryDrag}
              onClickCapture={(event) => {
                if (categoryDragRef.current.moved) {
                  event.preventDefault();
                  event.stopPropagation();
                  categoryDragRef.current.moved = false;
                }
              }}
              onKeyDown={(event) => {
                if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

                event.preventDefault();
                event.currentTarget.scrollBy({
                  left: event.key === "ArrowRight" ? 320 : -320,
                  behavior: "smooth",
                });
              }}
            >
              {categories.map((category) => (
                <Link
                  key={category._id}
                  to={categoryPath(category.name)}
                  className="group snap-start overflow-hidden rounded-2xl border border-surface-200 bg-white motion-safe:transition-[border-color,box-shadow,transform] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-primary-200 hover:shadow-[0_18px_46px_rgba(30,64,175,0.12)] motion-safe:active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-surface-100">
                    <img
                      src={category.image}
                      alt=""
                      loading="lazy"
                      className="catalog-image h-full w-full object-cover"
                      onError={(event) => {
                        event.currentTarget.src = "/placeholder.png";
                      }}
                    />
                  </div>
                  <div className="flex min-h-24 items-center justify-between gap-4 p-5">
                    <div className="min-w-0">
                      <h3 className="truncate text-lg font-extrabold tracking-[-0.02em] text-surface-900 group-hover:text-primary-700">
                        {category.name}
                      </h3>
                      <p className="mt-1 text-sm text-surface-600">
                        {category.numberOfProducts
                          ? `${category.numberOfProducts} products`
                          : "Explore products"}
                      </p>
                    </div>
                    <FiArrowRight className="h-5 w-5 shrink-0 text-primary-600" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Hero;
