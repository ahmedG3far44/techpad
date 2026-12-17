import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMenu, FiSearch, FiShoppingBag, FiX } from "react-icons/fi";

import Button from "../Button";
import Logo from "../Logo";
import Navigation from "../Navigation";
import ShoppingCart from "../ShoppingCart";
import User from "../User";
import useAuth from "../../context/auth/AuthContext";
import useCart from "../../context/cart/CartContext";
import { useCategory } from "../../context/category/CategoryContext";
import { categoryPath } from "../../utils/categoryPath";

function Header() {
  const navigate = useNavigate();
  const { categories, pending: categoriesPending } = useCategory();
  const { isAuthenticated } = useAuth();
  const { cartItems } = useCart();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setSearchOpen] = useState(false);
  const mobileDrawerRef = useRef<HTMLElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocused = document.activeElement as HTMLElement | null;
    const mobileTrigger = mobileTriggerRef.current;
    document.body.style.overflow = "hidden";
    mobileCloseRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        return;
      }

      if (event.key !== "Tab" || !mobileDrawerRef.current) return;
      const focusable = Array.from(
        mobileDrawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled])',
        ),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      (previousFocused || mobileTrigger)?.focus();
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSearchOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isSearchOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    navigate(`/search?q=${encodeURIComponent(query)}`);
    setSearchQuery("");
    setSearchOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="site-header sticky top-0 z-50 border-b border-surface-200/80 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto w-[92vw] xl:w-[65vw] max-w-[1600px]">
          <div className="flex h-[72px] items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-6 lg:gap-8">
              <Logo />
              <div className="hidden lg:block">
                <Navigation categories={categories} />
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen((current) => !current)}
                className="flex h-11 w-11 items-center justify-center rounded-full text-surface-600 motion-safe:transition-[color,background-color,transform] motion-safe:duration-150 hover:bg-primary-50 hover:text-primary-700 motion-safe:active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                aria-label={isSearchOpen ? "Close product search" : "Open product search"}
                aria-expanded={isSearchOpen}
                aria-controls="site-search"
              >
                {isSearchOpen ? (
                  <FiX className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <FiSearch className="h-5 w-5" aria-hidden="true" />
                )}
              </button>

              {isAuthenticated && <ShoppingCart itemsCartNumber={totalItems} />}

              <div className="hidden items-center sm:flex">
                {isAuthenticated ? (
                  <User />
                ) : (
                  <div className="flex items-center gap-1.5">
                    <Button variant="ghost" size="sm" to="/login" rounded="full">
                      Log in
                    </Button>
                    <Button variant="primary" size="sm" to="/signup" rounded="full">
                      Sign up
                    </Button>
                  </div>
                )}
              </div>

              <button
                ref={mobileTriggerRef}
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="flex h-11 w-11 items-center justify-center rounded-full text-surface-700 motion-safe:transition-[color,background-color,transform] motion-safe:duration-150 hover:bg-primary-50 hover:text-primary-700 motion-safe:active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 lg:hidden"
                aria-label="Open menu"
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
              >
                <FiMenu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {isSearchOpen && (
            <div id="site-search" className="pb-4 motion-safe:animate-slideDown">
              <form onSubmit={handleSearch} className="mx-auto flex max-w-3xl gap-2">
                <div className="relative min-w-0 flex-1">
                  <label htmlFor="desktop-product-search" className="sr-only">
                    Search products
                  </label>
                  <FiSearch
                    className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-surface-500"
                    aria-hidden="true"
                  />
                  <input
                    id="desktop-product-search"
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search keyboards, mice, headsets..."
                    className="h-12 w-full rounded-full border border-surface-300 bg-surface-50 pl-12 pr-4 text-base text-surface-900 placeholder:text-surface-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                    autoFocus
                  />
                </div>
                <Button type="submit" variant="primary" size="lg" rounded="full">
                  Search
                </Button>
              </form>
            </div>
          )}
        </div>
      </header>

      {isMobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 z-50 bg-surface-900/45 backdrop-blur-sm lg:hidden"
            onClick={closeMobileMenu}
            aria-hidden="true"
          />
          <aside
            ref={mobileDrawerRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-y-0 right-0 z-[60] flex h-[100dvh] w-[min(92vw,390px)] flex-col bg-white shadow-[-20px_0_60px_rgba(15,23,42,0.2)] lg:hidden motion-safe:animate-drawerIn"
          >
            <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-surface-200 px-5">
              <Logo />
              <button
                ref={mobileCloseRef}
                type="button"
                onClick={closeMobileMenu}
                className="flex h-11 w-11 items-center justify-center rounded-full text-surface-700 motion-safe:transition-[color,background-color,transform] motion-safe:duration-150 hover:bg-surface-100 hover:text-surface-900 motion-safe:active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                aria-label="Close menu"
              >
                <FiX className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="border-b border-surface-200 p-5">
              <form onSubmit={handleSearch} className="flex gap-2">
                <div className="relative min-w-0 flex-1">
                  <label htmlFor="mobile-product-search" className="sr-only">
                    Search products
                  </label>
                  <FiSearch
                    className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-surface-500"
                    aria-hidden="true"
                  />
                  <input
                    id="mobile-product-search"
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search products"
                    className="h-12 w-full rounded-full border border-surface-300 bg-surface-50 pl-12 pr-4 text-base text-surface-900 placeholder:text-surface-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  />
                </div>
                <button
                  type="submit"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white motion-safe:transition-[background-color,transform] motion-safe:duration-150 hover:bg-primary-700 motion-safe:active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                  aria-label="Submit search"
                >
                  <FiSearch className="h-5 w-5" aria-hidden="true" />
                </button>
              </form>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-6" aria-label="Mobile navigation">
              <p className="mb-3 text-sm font-semibold text-surface-900">Shop by category</p>
              <ul className="space-y-1">
                {categoriesPending &&
                  Array.from({ length: 4 }).map((_, index) => (
                    <li key={index} className="h-12 animate-pulse rounded-xl bg-surface-100" />
                  ))}
                {!categoriesPending && categories.length === 0 && (
                  <li>
                    <Link
                      to="/search"
                      onClick={closeMobileMenu}
                      className="flex min-h-12 items-center rounded-xl px-3 text-base font-semibold text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                    >
                      Shop products
                    </Link>
                  </li>
                )}
                {categories.map((category) => (
                  <li key={category._id}>
                    <Link
                      to={categoryPath(category.name)}
                      onClick={closeMobileMenu}
                      className="flex min-h-12 items-center rounded-xl px-3 text-base font-semibold text-surface-700 motion-safe:transition-colors motion-safe:duration-150 hover:bg-primary-50 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>

              {isAuthenticated && (
                <Link
                  to="/cart"
                  onClick={closeMobileMenu}
                  className="mt-6 flex min-h-12 items-center justify-between rounded-xl bg-primary-50 px-4 font-semibold text-primary-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                >
                  <span className="flex items-center gap-3">
                    <FiShoppingBag className="h-5 w-5" aria-hidden="true" />
                    Cart
                  </span>
                  {totalItems > 0 && (
                    <span className="rounded-full bg-accent-700 px-2 py-1 text-xs font-bold text-white">
                      {totalItems}
                    </span>
                  )}
                </Link>
              )}
            </nav>

            <div className="shrink-0 border-t border-surface-200 bg-surface-50 p-5">
              {isAuthenticated ? (
                <User placement="top" />
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/login"
                    onClick={closeMobileMenu}
                    className="inline-flex min-h-12 items-center justify-center rounded-full border border-primary-300 bg-white px-4 text-sm font-semibold text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  >
                    Log in
                  </Link>
                  <Link
                    to="/signup"
                    onClick={closeMobileMenu}
                    className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary-600 px-4 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                  >
                    Sign up
                  </Link>
                </div>
              )}
            </div>
          </aside>
        </>
      )}
    </>
  );
}

export default Header;
