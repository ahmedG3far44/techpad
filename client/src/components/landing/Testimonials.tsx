import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCheckCircle,
  FiSearch,
  FiShoppingBag,
} from "react-icons/fi";

import useAuth from "../../context/auth/AuthContext";
import { useCategory } from "../../context/category/CategoryContext";

const experiencePoints = [
  {
    icon: FiSearch,
    title: "Browse with a clear starting point",
    description: "Move from search or a focused category directly into relevant products.",
  },
  {
    icon: FiCheckCircle,
    title: "See price and stock together",
    description: "Compare the information that matters before opening a product page.",
  },
  {
    icon: FiShoppingBag,
    title: "Keep your cart within reach",
    description: "Signed-in shoppers can return to their selected products and order history.",
  },
];

const fallbackImages = [
  "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=900&h=1100&fit=crop",
  "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=900&h=700&fit=crop",
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&h=700&fit=crop",
];

function StoreExperience() {
  const { categories } = useCategory();
  const { isAuthenticated } = useAuth();
  const primaryCategory = categories[1];
  const secondaryCategory = categories[3];
  const tertiaryCategory = categories[2];
  const primaryImage = primaryCategory?.image || fallbackImages[0];
  const secondaryImage = secondaryCategory?.image || fallbackImages[1];
  const tertiaryImage = tertiaryCategory?.image || fallbackImages[2];

  return (
    <section aria-labelledby="experience-title" className="bg-surface-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1400px] gap-4 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
        <div className="flex flex-col justify-center rounded-[28px] bg-primary-800 px-6 py-12 text-white sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <h2
            id="experience-title"
            className="max-w-[12ch] text-balance text-3xl font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-4xl lg:text-5xl"
          >
            Less hunting. More confidence at checkout.
          </h2>
          <p className="mt-4 max-w-[56ch] text-base leading-7 text-primary-100">
            TechPad keeps discovery, inventory, cart state, and order progress in one focused storefront.
          </p>

          <div className="mt-9 border-t border-primary-600/70">
            {experiencePoints.map(({ icon: Icon, title, description }) => (
              <div key={title} className="grid gap-3 border-b border-primary-600/70 py-5 sm:grid-cols-[44px_1fr] sm:gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-primary-100">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-primary-100">{description}</p>
                </div>
              </div>
            ))}
          </div>

          <Link
            to={isAuthenticated ? "/orders-history" : "/signup"}
            className="mt-8 inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-primary-800 shadow-[0_12px_30px_rgba(15,23,42,0.18)] motion-safe:transition-[background-color,box-shadow,transform] motion-safe:duration-150 hover:bg-primary-50 hover:shadow-[0_16px_36px_rgba(15,23,42,0.22)] motion-safe:active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-800"
          >
            {isAuthenticated ? "View orders" : "Create account"}
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid min-h-[520px] grid-cols-[1.25fr_0.75fr] gap-4 sm:min-h-[620px]">
          <div className="overflow-hidden rounded-[28px] bg-surface-200">
            <img
              src={primaryImage}
              alt={primaryCategory ? `${primaryCategory.name} category selection` : "Computer mouse category selection"}
              loading="lazy"
              className="catalog-image h-full w-full object-cover"
              onError={(event) => {
                event.currentTarget.src = "/placeholder.png";
              }}
            />
          </div>
          <div className="grid grid-rows-[0.72fr_1.28fr] gap-4">
            <div className="overflow-hidden rounded-[28px] bg-surface-200">
              <img
                src={tertiaryImage}
                alt={tertiaryCategory ? `${tertiaryCategory.name} category selection` : "Headset category selection"}
                loading="lazy"
                className="catalog-image h-full w-full object-cover"
                onError={(event) => {
                  event.currentTarget.src = "/placeholder.png";
                }}
              />
            </div>
            <div className="overflow-hidden rounded-[28px] bg-surface-200">
              <img
                src={secondaryImage}
                alt={secondaryCategory ? `${secondaryCategory.name} category selection` : "Monitor category selection"}
                loading="lazy"
                className="catalog-image h-full w-full object-cover"
                onError={(event) => {
                  event.currentTarget.src = "/placeholder.png";
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StoreExperience;
