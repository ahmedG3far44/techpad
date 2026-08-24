import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiChevronDown } from "react-icons/fi";
import { Category } from "./admin/CategoryListTable";
import { categoryPath } from "../utils/categoryPath";

interface NavigationProps {
  categories: Category[];
}

const navItemClass =
  "inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold text-surface-700 motion-safe:transition-colors motion-safe:duration-150 hover:bg-primary-50 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-1";

const Navigation: React.FC<NavigationProps> = ({ categories }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const visibleCategories = categories.slice(0, 3);
  const dropdownCategories = categories.slice(3);

  useEffect(() => {
    if (!isDropdownOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsDropdownOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDropdownOpen]);

  return (
    <nav aria-label="Main navigation">
      <ul className="flex items-center gap-1">
        {visibleCategories.length === 0 && (
          <li>
            <Link to="/search" className={navItemClass}>
              Shop products
            </Link>
          </li>
        )}

        {visibleCategories.map((category) => {
          const path = categoryPath(category.name);
          const isActive = location.pathname === path;
          return (
            <li key={category._id}>
              <Link
                to={path}
                aria-current={isActive ? "page" : undefined}
                className={`${navItemClass} ${
                  isActive ? "bg-primary-50 text-primary-700" : ""
                }`}
              >
                {category.name}
              </Link>
            </li>
          );
        })}

        {dropdownCategories.length > 0 && (
          <li>
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setIsDropdownOpen((current) => !current)}
                className={`${navItemClass} gap-1.5`}
                aria-haspopup="menu"
                aria-expanded={isDropdownOpen}
              >
                More
                <FiChevronDown
                  className={`h-4 w-4 motion-safe:transition-transform motion-safe:duration-150 ${
                    isDropdownOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isDropdownOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full z-50 mt-2 w-60 origin-top-left rounded-2xl border border-surface-200 bg-white p-2 shadow-[0_18px_50px_rgba(15,23,42,0.14)] motion-safe:animate-scaleIn"
                >
                  {dropdownCategories.map((category) => (
                    <Link
                      key={category._id}
                      to={categoryPath(category.name)}
                      role="menuitem"
                      onClick={() => setIsDropdownOpen(false)}
                      className="flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-surface-700 motion-safe:transition-colors motion-safe:duration-150 hover:bg-primary-50 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navigation;
