import { ReactNode, MouseEventHandler } from "react";
import { Link } from "react-router-dom";

interface ButtonProps {
  children: ReactNode;
  className?: string;
  variant?:
    | "primary"
    | "secondary"
    | "outline"
    | "ghost"
    | "danger"
    | "success"
    | "icon";
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  to?: string;
  type?: "button" | "reset" | "submit";
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  rounded?: "md" | "lg" | "xl" | "full";
}

const variantStyles: Record<string, string> = {
  primary:
    "bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800 border border-transparent shadow-sm",
  secondary:
    "bg-surface-100 text-surface-700 hover:bg-surface-200 active:bg-surface-300 border border-surface-200",
  outline:
    "bg-transparent text-primary-600 hover:bg-primary-50 active:bg-primary-100 border border-primary-300",
  ghost:
    "bg-transparent text-surface-600 hover:bg-surface-100 active:bg-surface-200 border border-transparent",
  danger:
    "bg-red-600 text-white hover:bg-red-700 active:bg-red-800 border border-transparent shadow-sm",
  success:
    "bg-emerald-600 text-white hover:bg-emerald-700 active:bg-emerald-800 border border-transparent shadow-sm",
  icon:
    "bg-white/90 text-surface-700 hover:bg-white active:bg-surface-100 border border-transparent shadow-sm backdrop-blur-sm",
};

const sizeStyles: Record<string, string> = {
  xs: "min-h-9 px-3 py-1.5 text-xs",
  sm: "min-h-11 px-4 py-2 text-sm",
  md: "min-h-11 px-5 py-2.5 text-sm",
  lg: "min-h-12 px-6 py-3 text-sm",
  xl: "min-h-13 px-7 py-3.5 text-base",
};

const roundedStyles: Record<string, string> = {
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  full: "rounded-full",
};

function Button({
  children,
  variant = "primary",
  size = "md",
  to,
  type = "button",
  className = "",
  onClick,
  disabled = false,
  loading = false,
  fullWidth = false,
  rounded = "lg",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center whitespace-nowrap font-semibold motion-safe:transition-[color,background-color,border-color,box-shadow,transform] motion-safe:duration-150 motion-safe:ease-[cubic-bezier(0.23,1,0.32,1)] cursor-pointer motion-safe:active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2";

  const classes = `${base} ${variantStyles[variant]} ${sizeStyles[size]} ${roundedStyles[rounded]} ${
    fullWidth ? "w-full" : ""
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={classes}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          {children}
        </span>
      ) : (
        children
      )}
    </button>
  );
}

export default Button;
