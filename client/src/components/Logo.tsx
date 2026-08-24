import { Link } from "react-router-dom";

function Logo() {
  return (
    <Link
      to="/"
      className="group inline-flex min-h-11 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
      aria-label="TechPad home"
    >
      <img
        src="/icon.svg"
        alt=""
        className="h-9 w-9 shrink-0 rounded-xl motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[cubic-bezier(0.23,1,0.32,1)] group-active:scale-[0.96]"
      />
      <span className="text-[1.35rem] font-extrabold leading-none tracking-[-0.035em] text-surface-900">
        Tech<span className="text-primary-600">Pad</span>
      </span>
    </Link>
  );
}

export default Logo;
