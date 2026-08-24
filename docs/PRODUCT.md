# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Repository evidence indicates that TechPad serves people shopping for PC accessories and peripherals for gaming, work, content creation, and general desk setups. The primary audience is inferred from the catalog and existing landing copy; no narrower demographic has been confirmed.

## Product Purpose

TechPad is a full-stack ecommerce store for discovering, comparing, purchasing, and tracking PC accessories. Success means a shopper can move from category or search discovery to a secure checkout and later review the order status.

## Positioning

TechPad brings keyboards, mice, headsets, monitors, mousepads, cables, and webcams into one focused PC-peripherals catalog with live inventory, persistent carts, checkout, and order tracking.

## Operating Context

Shoppers browse on the public storefront, search or enter a category, inspect product imagery and details, add in-stock items to a persistent cart, authenticate, provide a delivery address, complete checkout, and review order history. Administrators manage products, categories, users, orders, inventory, analytics, and store settings.

## Capabilities and Constraints

- React 19 and Vite frontend with responsive Tailwind CSS.
- MongoDB-backed product, category, user, cart, order, and store-settings data.
- JWT authentication, social and verification work currently present in the worktree, persistent cart, checkout, and order tracking.
- Product and category imagery is remote and data-driven.
- Currency, contact details, legal content, social URLs, shipping, and tax settings are data-driven.
- Existing route slugs, authentication behavior, cart behavior, API contracts, and admin workflows must remain stable during the landing redesign.

## Brand Commitments

- Product name and wordmark: TechPad.
- Existing icon asset: `client/public/icon.svg`.
- Existing visual identity is cobalt blue with a restrained orange accent and cool slate neutrals. The user explicitly requested that the landing redesign follow these brand theme colors.
- Voice is direct, product-focused, and performance-oriented.

## Evidence on Hand

- Product description and core features: `README.md`.
- Seed catalog and category imagery: `server/src/seed.ts`.
- Live product data: `client/src/utils/handlers.ts` and `client/src/components/landing/FeaturedProducts.tsx`.
- Live category data: `client/src/context/category/CategoryProvider.tsx`.
- Store-managed contact, social, currency, legal, shipping, and tax settings: `client/src/context/currency/CurrencyContext.tsx`.
- No repository-backed aggregate customer count, verified testimonial source, guaranteed promotion timer, or sale price evidence was found. Future UI must not present those as factual claims.

## Product Principles

- Put real products and product imagery ahead of invented marketing claims.
- Make category and search discovery immediately available.
- Keep purchase state, inventory state, and next actions clear.
- Preserve trust through transparent loading, empty, error, auth, and cart states.
- Keep the storefront fast and usable across mobile and desktop.

## Accessibility & Inclusion

Preserve semantic landmarks, keyboard navigation, visible focus, descriptive image alternatives, reduced-motion support, and WCAG AA contrast across the storefront.
