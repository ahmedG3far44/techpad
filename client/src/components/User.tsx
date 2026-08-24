import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiChevronDown,
  FiGrid,
  FiLogOut,
  FiPackage,
  FiUser,
} from "react-icons/fi";

import useAuth from "../context/auth/AuthContext";

interface UserProps {
  placement?: "bottom" | "top";
}

function User({ placement = "bottom" }: UserProps) {
  const { user, logOut } = useAuth();
  const [isOpen, setOpen] = useState(false);
  const navigate = useNavigate();
  const menuRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    setOpen(false);
    logOut();
    navigate("/");
  };

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-surface-200 bg-white py-1.5 pl-1.5 pr-3 text-surface-700 shadow-sm motion-safe:transition-[border-color,box-shadow,transform] motion-safe:duration-150 hover:border-primary-200 hover:shadow-md motion-safe:active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label="Open account menu"
      >
        <span className="h-8 w-8 overflow-hidden rounded-full bg-primary-50 ring-1 ring-primary-100">
          <img
            className="h-full w-full object-cover"
            src={user?.profileImage || "/guestImg.jpg"}
            alt=""
          />
        </span>
        <span className="hidden max-w-24 truncate text-sm font-semibold sm:block">
          {user?.firstName || "Account"}
        </span>
        <FiChevronDown
          aria-hidden="true"
          className={`h-4 w-4 text-surface-500 motion-safe:transition-transform motion-safe:duration-150 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          className={`absolute right-0 z-50 w-64 rounded-2xl border border-surface-200 bg-white p-2 shadow-[0_18px_50px_rgba(15,23,42,0.14)] motion-safe:animate-scaleIn ${
            placement === "top"
              ? "bottom-full mb-2 origin-bottom-right"
              : "top-full mt-2 origin-top-right"
          }`}
        >
          <div className="px-3 py-2.5">
            <p className="truncate text-sm font-semibold text-surface-900">
              {user?.firstName} {user?.lastName}
            </p>
            <p className="mt-0.5 truncate text-xs text-surface-600">{user?.email}</p>
          </div>

          <div className="my-1 h-px bg-surface-100" />

          {user?.isAdmin ? (
            <Link
              to="/dashboard/insights"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium text-surface-700 motion-safe:transition-colors motion-safe:duration-150 hover:bg-primary-50 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            >
              <FiGrid className="h-4 w-4" aria-hidden="true" />
              Dashboard
            </Link>
          ) : (
            <>
              <Link
                to="/profile"
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium text-surface-700 motion-safe:transition-colors motion-safe:duration-150 hover:bg-primary-50 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
              >
                <FiUser className="h-4 w-4" aria-hidden="true" />
                Profile
              </Link>
              <Link
                to="/orders-history"
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium text-surface-700 motion-safe:transition-colors motion-safe:duration-150 hover:bg-primary-50 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
              >
                <FiPackage className="h-4 w-4" aria-hidden="true" />
                Order history
              </Link>
            </>
          )}

          <div className="my-1 h-px bg-surface-100" />

          <button
            type="button"
            role="menuitem"
            onClick={handleLogout}
            className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-surface-700 motion-safe:transition-colors motion-safe:duration-150 hover:bg-surface-100 hover:text-surface-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
          >
            <FiLogOut className="h-4 w-4" aria-hidden="true" />
            Log out
          </button>
        </div>
      )}
    </div>
  );
}

export default User;
