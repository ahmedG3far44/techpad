import { Link } from "react-router-dom";
import { FiExternalLink, FiMail, FiMapPin, FiPhone } from "react-icons/fi";

import Logo from "../Logo";
import { useCategory } from "../../context/category/CategoryContext";
import { useCurrency } from "../../context/currency/CurrencyContext";
import { categoryPath } from "../../utils/categoryPath";

function Footer() {
  const { categories } = useCategory();
  const { settings } = useCurrency();
  const socialLinks = [
    { label: "Facebook", url: settings.facebookUrl },
    { label: "Instagram", url: settings.instagramUrl },
    { label: "TikTok", url: settings.tiktokUrl },
  ].filter((social) => social.url);
  const hasSupportDetails = Boolean(
    settings.location || settings.supportEmail || settings.supportPhone,
  );

  return (
    <footer className="mt-auto border-t border-surface-200 bg-white text-surface-600">
      <div className="mx-auto w-[92vw] xl:w-[65vw] max-w-[1600px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className={hasSupportDetails ? "lg:col-span-5" : "lg:col-span-6"}>
            <Logo />
            <p className="mt-5 max-w-md text-sm leading-6 text-surface-600">
              PC accessories and peripherals for gaming, work, and everyday desk setups.
            </p>

            {socialLinks.length > 0 && (
              <nav className="mt-6" aria-label="Social links">
                <ul className="flex flex-wrap gap-x-5 gap-y-2">
                  {socialLinks.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary-700 motion-safe:transition-colors motion-safe:duration-150 hover:text-primary-900 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                      >
                        {social.label}
                        <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>

          <nav className={hasSupportDetails ? "lg:col-span-2" : "lg:col-span-3"} aria-labelledby="footer-shop-title">
            <h2 id="footer-shop-title" className="text-base font-extrabold text-surface-900">
              Shop
            </h2>
            <ul className="mt-4 space-y-1">
              {categories.slice(0, 5).map((category) => (
                <li key={category._id}>
                  <Link
                    to={categoryPath(category.name)}
                    className="inline-flex min-h-10 items-center text-sm font-medium text-surface-600 motion-safe:transition-colors motion-safe:duration-150 hover:text-primary-700 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
              {categories.length === 0 && (
                <li>
                  <Link
                    to="/search"
                    className="inline-flex min-h-10 items-center text-sm font-medium text-primary-700 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  >
                    Shop products
                  </Link>
                </li>
              )}
            </ul>
          </nav>

          <nav className={hasSupportDetails ? "lg:col-span-2" : "lg:col-span-3"} aria-labelledby="footer-company-title">
            <h2 id="footer-company-title" className="text-base font-extrabold text-surface-900">
              Company
            </h2>
            <ul className="mt-4 space-y-1">
              {[
                { label: "About", to: "/about" },
                { label: "Privacy", to: "/privacy" },
                { label: "Terms", to: "/terms" },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-10 items-center text-sm font-medium text-surface-600 motion-safe:transition-colors motion-safe:duration-150 hover:text-primary-700 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {hasSupportDetails && <div className="lg:col-span-3">
            <h2 className="text-base font-extrabold text-surface-900">Support</h2>
            <ul className="mt-4 space-y-3">
              {settings.location && (
                <li className="flex items-start gap-3 text-sm leading-6">
                  <FiMapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden="true" />
                  <span>{settings.location}</span>
                </li>
              )}
              {settings.supportEmail && (
                <li>
                  <a
                    href={`mailto:${settings.supportEmail}`}
                    className="flex min-h-10 items-center gap-3 text-sm font-medium motion-safe:transition-colors motion-safe:duration-150 hover:text-primary-700 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  >
                    <FiMail className="h-5 w-5 shrink-0 text-primary-600" aria-hidden="true" />
                    <span className="min-w-0 break-all">{settings.supportEmail}</span>
                  </a>
                </li>
              )}
              {settings.supportPhone && (
                <li>
                  <a
                    href={`tel:${settings.supportPhone}`}
                    className="flex min-h-10 items-center gap-3 text-sm font-medium motion-safe:transition-colors motion-safe:duration-150 hover:text-primary-700 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  >
                    <FiPhone className="h-5 w-5 shrink-0 text-primary-600" aria-hidden="true" />
                    {settings.supportPhone}
                  </a>
                </li>
              )}
            </ul>
          </div>}
        </div>
      </div>

      <div className="border-t border-surface-200 bg-surface-50">
        <div className="mx-auto flex w-[92vw] xl:w-[65vw] max-w-[1600px] flex-col gap-3 py-5 text-xs text-surface-600 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} TechPad. All rights reserved.</p>
          <p>
            Developed by{" "}
            <a
              href="https://www.linkedin.com/in/ahmedG3far44"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary-700 motion-safe:transition-colors motion-safe:duration-150 hover:text-primary-900 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            >
              @ahmedG3far44
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
