# CampusDrop ⚡

**Student deals that drop tonight.** CampusDrop is a limited-time deals and merch-drop store for university
students: a nightly countdown, a waitlist, a filterable store with student prices and live stock, a slide-over cart,
and Stripe **test-mode** checkout. It was built live with Claude Code during a webinar.

> Demo store: no real payments are taken and nothing ships.

## Stack

| Concern    | Choice                                                                    |
| ---------- | ------------------------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, React Server Components), TypeScript strict       |
| Styling    | SCSS Modules + CSS custom-property design tokens (no Tailwind, no UI kit) |
| Validation | zod (env, API input)                                                      |
| Payments   | Stripe Checkout (test mode) with a labelled demo fallback                 |
| Icons / QR | lucide-react, qrcode.react                                                |
| Tests      | Vitest + Testing Library (unit), Playwright (e2e, mobile + dark mode)     |
| Quality    | ESLint (next), Prettier, stylelint (standard-scss)                        |
| Hosting    | Vercel                                                                    |

## Architecture

```mermaid
flowchart LR
  subgraph Browser
    UI[Server-rendered pages] --> CC[Client islands<br/>Countdown · Cart · ThemeToggle · Waitlist]
    CC -- localStorage --> LS[(cart + theme)]
  end
  subgraph "Next.js on Vercel"
    P[app/ routes<br/>/, /store, /store/slug SSG] --> D[data/ getProducts · getProduct]
    W[POST /api/waitlist] --> Z{zod + rate limit} --> M[(in-memory waitlist)]
    C[POST /api/checkout] --> Z2{zod + rate limit} --> PR[priceCart<br/>server-side prices] --> D
    PR -->|STRIPE_SECRET_KEY set| S[Stripe Checkout test mode]
    PR -->|no key| DEMO[/checkout/success?demo=1/]
    OK[/checkout/success/] --> V[verify session is paid]
  end
  CC -- fetch --> W
  CC -- fetch --> C
  S -- redirect --> OK
```

```
src/
  app/                 routes, layout, error/loading/not-found, api/*, OG image, sitemap, robots
  components/ui/       primitives: Button, Badge, Input, Drawer, Accordion, Countdown, StockBar, ThemeToggle
  components/feature/  landing/, store/, cart/, checkout/, layout/
  lib/                 constants, env (only reader of process.env), cart reducer, checkout pricing, stripe, format
  data/                typed static catalogue, testimonials, FAQs
  styles/              tokens, themes, mixins, functions, reset, globals
tests/unit, tests/e2e
```

Key rules: Server Components by default; money is integer cents; prices are always re-computed on the server;
secrets never reach the client (only `NEXT_PUBLIC_*`); the catalogue sits behind `getProducts()` so it can move
to a CMS or database without UI changes.

## Styling system

- **`_tokens.scss`**: every colour, spacing step, radius, shadow, font size (fluid `clamp()`), z-index and duration
  is a CSS custom property on `:root`. Component modules use `var(--token)` only, and stylelint bans hex colours there.
- **`_themes.scss`**: dark overrides under `[data-theme="dark"]`, plus `prefers-color-scheme: dark` guarded by
  `:root:not([data-theme="light"])`. A tiny inline script applies the saved theme before first paint, so there is no flash.
- **`_mixins.scss`**: `bp($size)` mobile-first breakpoints, `focus-ring`, `visually-hidden`, `card`, `truncate`, `container`.
- **`_functions.scss`**: `rem()`.
- Motion uses transform and opacity only and is disabled under `prefers-reduced-motion`.

## Claude Code agent workspace

This repo teaches Claude Code its own rules. Everything lives in version control:

| Path                            | Purpose                                                                                     |
| ------------------------------- | ------------------------------------------------------------------------------------------- |
| `CLAUDE.md`                     | Project guide loaded every session; imports the coding rules and maps them onto this app    |
| `.claude/rules/coding-rules.md` | Team coding rules (layering, DRY, typing, error handling, styling, dependencies)            |
| `.claude/settings.json`         | Attribution off (no AI co-author lines) and a small command allow-list                      |
| `.claude/agents/`               | `frontend-builder`, `backend-builder`, `test-engineer`, `code-reviewer`, `security-auditor` |
| `.claude/skills/`               | `/rules-audit`, `/new-component`, `/release`                                                |

Layering: route handlers (controllers) → `src/server/services` → `src/data` (repositories); components call
typed client functions in `src/services`, never `fetch` directly.

## Local setup

```bash
npm install
cp .env.example .env.local   # optional; works without any keys
npm run dev                  # http://localhost:3000
```

### Environment variables

| Name                                 | Required | Purpose                                                                                                                   |
| ------------------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`               | optional | Canonical URL for metadata, sitemap, QR code and Stripe redirects. Defaults to Vercel's production domain, then localhost |
| `STRIPE_SECRET_KEY`                  | no       | Stripe **test** key (`sk_test_…`). Without it, checkout uses the demo flow                                                |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | no       | Reserved for client-side Stripe features                                                                                  |

## Scripts

| Script                                       | Does                                                                                |
| -------------------------------------------- | ----------------------------------------------------------------------------------- |
| `npm run dev`                                | Dev server                                                                          |
| `npm run build` / `start`                    | Production build / serve                                                            |
| `npm run lint` · `lint:styles` · `typecheck` | ESLint · stylelint · `tsc --noEmit`                                                 |
| `npm test`                                   | Vitest unit tests                                                                   |
| `npm run test:e2e`                           | Playwright (mobile dark + desktop light). Set `E2E_BASE_URL` to test a deployed URL |
| `npm run verify`                             | lint + stylelint + typecheck + unit tests + build                                   |

## Deploy (Vercel)

```bash
npx vercel link                       # project: techlearn, connect the GitHub repo
npx vercel env add NEXT_PUBLIC_SITE_URL production   # e.g. https://techlearn.vercel.app
npx vercel env add STRIPE_SECRET_KEY production      # optional, sk_test_ only
npx vercel --prod
```

Pushes to `main` auto-deploy once the project is connected to GitHub.
