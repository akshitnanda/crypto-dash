# Pulse Ledger

A portfolio-ready crypto price tracker MVP built with Next.js, TypeScript, Tailwind CSS, and CoinGecko.

Routes:

- `/` for the demo/landing page
- `/dashboard` for the live app
- `/coin/[coinId]` for focused asset views

## What this app includes

- Dashboard homepage with summary cards
- Live or near-real-time prices for 18 tracked coins
- Searchable and sortable market table
- Favorites/watchlist persisted in local storage
- Coin detail panel on the dashboard
- Dedicated coin detail route at `/coin/[coinId]`
- Simple 7 day historical chart
- Top gainers and top losers sections
- Last updated timestamp
- Loading, error, and empty states
- Local fallback data when the external API is unavailable

## Folder structure

```text
crypto-dash/
  .github/
    workflows/
      ci.yml
  app/
    api/
      crypto/
        history/[coinId]/route.ts
        markets/route.ts
    coin/[coinId]/page.tsx
    dashboard/page.tsx
    globals.css
    layout.tsx
    loading.tsx
    not-found.tsx
    page.tsx
  src/
    components/
      dashboard/
      layout/
      ui/
    config/
      coins.ts
    hooks/
      use-coin-history.ts
      use-market-snapshot.ts
      use-watchlist.ts
    lib/
      formatters.ts
      storage.ts
      time.ts
    mocks/
      history-fallback.ts
      market-fallback.ts
    services/
      crypto/
        coingecko.ts
        mapper.ts
        types.ts
    types/
      api.ts
  .env.example
  package.json
  README.md
```

## Local setup

### Exact commands

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

Use `http://localhost:3000/dashboard` if you want to jump straight into the app.

### Useful scripts

```powershell
npm run dev
npm run lint
npm run typecheck
npm run build
npm run start
```

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `COINGECKO_BASE_URL` | No | Override the API base URL if you later proxy or swap providers. |
| `COINGECKO_DEMO_API_KEY` | No | Optional CoinGecko demo key. The app works without it for local MVP use. |
| `NEXT_PUBLIC_REFRESH_INTERVAL_MS` | No | Client refresh interval for the dashboard snapshot. |

## Architecture notes

- `app/` handles routes and server entry points.
- `app/api/crypto/*` acts as the backend boundary for the UI.
- `src/services/crypto` owns external API calls and response mapping.
- `src/mocks` provides fallback market and chart data.
- `src/hooks` keeps polling, chart loading, and watchlist logic out of the page layer.
- `src/components` stays presentation-focused.

This keeps the MVP lean while preserving a clean separation you can carry into AWS later.

## GitHub push checklist

This repo now includes:

- a landing/demo page for first impressions
- a dedicated app route for the real dashboard
- a CI workflow at `.github/workflows/ci.yml`
- a `LICENSE`
- an `.env.example`

### Exact GitHub commands

If you have not connected a remote yet:

```powershell
git init -b main
git add .
git commit -m "feat: add pulse ledger crypto dashboard MVP"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

If the repo is already initialized and you only need the remote:

```powershell
git add .
git commit -m "feat: polish github-ready demo and dashboard"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

## Sample API response mapping

### Upstream sample

```json
{
  "id": "bitcoin",
  "symbol": "btc",
  "name": "Bitcoin",
  "current_price": 70345,
  "market_cap": 1407299285769,
  "market_cap_rank": 1,
  "total_volume": 20072345176,
  "price_change_percentage_24h": -0.48332,
  "last_updated": "2026-03-21T22:40:02.805Z"
}
```

### Internal model

```ts
{
  id: "bitcoin",
  symbol: "BTC",
  name: "Bitcoin",
  image: "...",
  currentPrice: 70345,
  marketCap: 1407299285769,
  marketCapRank: 1,
  totalVolume: 20072345176,
  priceChange24h: -0.48332,
  lastUpdated: "2026-03-21T22:40:02.805Z"
}
```

Why do this mapping:

- The UI gets a stable, typed shape.
- Provider-specific naming stays isolated.
- Swapping APIs later becomes much easier.

## Build phases

### Phase 1: Structure and contracts

1. What we are building
   A clean file layout, typed crypto models, and route-handler boundaries.
2. Why we are building it this way
   It gives the UI a stable internal contract instead of coupling pages directly to CoinGecko.
3. Tradeoffs chosen
   Slightly more setup now in exchange for easier scaling and cleaner testing later.
4. Common mistakes to avoid
   Do not fetch raw third-party payloads in every component. Do not skip a fallback path.

### Phase 2: MVP implementation

1. What we are building
   The dashboard, favorites, detail panel, chart, movers, search, sorting, and empty/error states.
2. Why we are building it this way
   It delivers the most visible value with minimal libraries and a realistic full-stack shape.
3. Tradeoffs chosen
   We used route handlers plus client polling instead of a heavier data library. The chart is intentionally simple.
4. Common mistakes to avoid
   Do not over-nest state in the page. Do not mix formatting logic with fetch logic. Do not add too many dependencies too early.

### Phase 3: Cleanup and growth path

1. What we are building
   Better docs, environment setup, and a migration path toward deployment.
2. Why we are building it this way
   A portfolio project should be understandable by another engineer in a few minutes.
3. Tradeoffs chosen
   We stayed focused on a polished MVP instead of shipping dark mode, alerts, and portfolio math all at once.
4. Common mistakes to avoid
   Do not start cloud deployment before the local boundaries are clear. Do not add AWS-specific code into the MVP too soon.

## Design choices

- Next.js App Router keeps routing, server rendering, and route handlers in one framework.
- Tailwind keeps styling fast without adding a component library too early.
- Recharts is a simple charting choice for an MVP.
- CoinGecko is a practical free/public source for learning.
- Local fallback data protects the developer experience during rate limits or API outages.

## Cleanup and refactor suggestions

- Extract shared query helpers for route handlers if you add more crypto endpoints.
- Add response validation with Zod if you want stricter runtime guarantees.
- Move watchlist persistence to a user account model once authentication exists.
- Introduce server caching or a small KV layer before higher-traffic deployment.
- Add tests around mapper functions and fallback behavior first.

## Future backlog

- Dark mode toggle
- Price threshold alert UI
- Portfolio holdings tracker
- News or sentiment panel
- More chart ranges: 24h, 30d, 90d
- Smarter caching and rate-limit protection
- Authentication and saved cloud watchlists
- E2E tests with Playwright

## AWS migration path

Keep this order:

1. Deploy the Next.js app as-is.
2. Put the route handlers behind a hosted environment.
3. Add caching at the edge or in a server-side store.
4. Move favorites and portfolio data from local storage to DynamoDB.
5. Add auth only after the anonymous local flow feels solid.
