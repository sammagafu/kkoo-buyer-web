# KKOO Buyer Web

Vue 3 + Vite buyer experience for KKOO: marketing landing, marketplace, eats, groceries, parcel & send (buy-for-me), hotels, rides, and Share & Earn.

| Environment | URL |
|-------------|-----|
| Production | `https://kkooapp.co.tz` and `https://www.kkooapp.co.tz` |
| API | `https://api.kkooapp.co.tz/api/v1` |

## Key Features

- **Buyer Verticals & Express Delivery**: Marketplace (`/marketplace`), Eats (`/eats`), Groceries (`/grocery`), Send / Buy-for-Me (`/send`), Parcels (`/parcel`), Rides (`/ride`), and Hotels (`/booking`). Express delivery is enabled across **all service areas** (the legacy 5 km cap has been removed).
- **Live Road-Routing Maps**: Interactive road-routing maps on live ride tracking (`/rides/:id`) and live order tracking (`/orders/:id`), using the same logistics backend as the Flutter buyer app (place search, fare quote, ride creation, live rider position). Service cities load dynamically from `GET /logistics/markets/` — see [PHASE2_AND_MARKETS.md](../kkoo-buyers-app/docs/PHASE2_AND_MARKETS.md).
- **Share & Earn Payouts**: Referral and affiliate reward tracking with payout requests directly from the buyer account.
- **Unified Typography**: Standardized `Poppins` typography (`--kkoo-font-primary` / `--kkoo-font-display`) across marketing, authentication, and buyer app surfaces.

## Brand Logo Policy

> **No black logo anywhere.** Only the two official brand SVGs are used across the app:
>
> - **Light surfaces** → **Purple + Gold** (`src/assets/images/logo-light.svg` / `public/logo-icon.svg`)
> - **Dark surfaces** → **Gold + Off-white** (`src/assets/images/logo-dark.svg` / `public/logo-icon-dark.svg`)

`LogoBox.vue` accepts `variant?: 'auto' | 'light' | 'dark'` (default `'auto'` follows `layout.theme`). Fixed-surface chrome pins the matching variant explicitly:

- `LeftSideBar.vue` binds `:variant` to `leftSideBarColor` so the dark purple sidebar always renders Gold + Off-white.
- `AuthCard.vue` passes `variant="light"` so off-white auth forms always render Purple + Gold even in dark mode.
- `LhHeader.vue` and `LhFooter.vue` switch between `houseLogoLight` and `houseLogoDark` based on active theme.

## Routes (Canonical)

| Path | Vertical |
|------|----------|
| `/` | Landing |
| `/marketplace` | Shop / marketplace |
| `/eats` | Food delivery |
| `/grocery` | Groceries |
| `/send` | Buy-for-me / proxy shopping |
| `/ride` | Rides (tracking on `/rides/:id`) |
| `/orders` | Orders (live map tracking on `/orders/:id`) |

Legacy `/web/*` paths redirect to the canonical routes above. See [src/router/routes/README.md](src/router/routes/README.md) for route module conventions.

## Local Development

```bash
cp .env.example .env.local
npm install
npm run dev
```

Dev server proxies `/api` → **`http://localhost:8000`**.  
Platform architecture & cross-app matrix: [../docs/CROSS_APP_INTEGRATION.md](../docs/CROSS_APP_INTEGRATION.md).

## Build

```bash
npm run build
```

## Deploy (Production)

Push to `main` → CI (test + build + e2e) → SSH deploy:

1. `git pull` in `/home/sammy/kkoo-buyer`
2. `docker compose -f docker-compose.prod.yml up -d --build web-buyer` from `/home/sammy/kkooapp-backend-fiber`

Host nginx terminates TLS and proxies `kkooapp.co.tz` → `127.0.0.1:5175` (buyer container).

**GitHub Actions secrets** (Settings → Secrets → Actions):

| Secret | Required | Default / example |
|--------|----------|-------------------|
| `DO_HOST` | yes | `kkooapp.co.tz` |
| `DO_USER` | yes | `sammy` |
| `DO_SSH_KEY` | yes | private key PEM for `sammy` |
| `DO_BUYER_DIR` | no | `/home/sammy/kkoo-buyer` |
| `DO_COMPOSE_DIR` | no | `/home/sammy/kkooapp-backend-fiber` |

Do **not** set `DO_WEB_DIR` — production does not rsync to host nginx docroots.

Manual redeploy: **Actions → Deploy Buyer Web (manual) → Run workflow**.
