# Route Modules

- **`index.ts`** — composes `allRoutes` in order; **do not** register the catch-all error route before specific routes.
- **`meta.ts`** — document title helpers (`setTitle`, `setLandingTitle`, `baseBrand`) for buyer app vs marketing pages.
- **`buyer-verticals.ts`** — buyer shopping, eats, grocery, send, parcel, ride, booking, checkout, orders, rewards, and wallet routes (`buyer.*`).
- **`marketing-pages.ts`** — public landing, trust, support, legal, and partner pages (`pages.*`).
- **`account.ts`** — buyer profile, OAuth consent, and account settings (`account.*`).
- **`auth.ts`** — WhatsApp OTP sign-in, sign-up, and auth callbacks (`auth.*`).
- **`public-microsite.ts`** — shareable public seller/creator storefront microsites.
- **`url-aliases.ts`** — legacy `/web/*` redirects to canonical buyer routes.
- **`errors.ts`** — 404 and catch-all fallback routes.

When adding a route:

1. Edit the relevant module (or create a new module and register it in `index.ts` before `errorRoutes`).
2. Keep route **names** stable (`buyer.*`, `pages.*`, `account.*`, `auth.*`) so navigation menus and cross-app links do not break.
