# CampusDrop: agent guide

Student deals and merch-drop store. Next.js 16 (App Router) + TypeScript strict + SCSS Modules with CSS
custom-property design tokens. No Tailwind, no CSS-in-JS, no UI kits. Deployed on Vercel from `main`.

## Coding rules (mandatory)

@.claude/rules/coding-rules.md

## Rules → this repo

The rules above are written for Nx monorepos. In this single Next.js app they map like this:

| Rule concept               | Where it lives here                                                                                                       |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Shared libraries (Nx libs) | `src/components/ui/` (UI primitives), `src/lib/` (utilities, constants, env), `src/types/` (shared types)                 |
| Feature code ("apps")      | `src/app/` routes and `src/components/feature/*`. Features may import `ui`, `lib`, `types`, `services`; never the reverse |
| Controllers                | `src/app/api/**/route.ts`: rate-limit, `parseBody(schema)`, call one service, return a response. Nothing else             |
| Services (server)          | `src/server/services/*`: business rules (pricing, stock checks, order status, Stripe orchestration)                       |
| Repositories               | `src/data/*`: catalogue and waitlist storage queries only (`getProducts`, `getProduct`, `addToWaitlist`)                  |
| Third-party integrations   | `src/lib/stripe.ts` (Stripe client only); new vendors get their own module                                                |
| Frontend API service layer | `src/services/*`: typed client functions (`joinWaitlist`, `startCheckout`). Components never call `fetch`                 |
| Centralized error handling | Server: `src/lib/api.ts` (`parseBody`, `rateLimitGuard`) and `logError`. Client: `postJson` in `src/lib/http.ts`          |
| Logging                    | `logError(context, error)` from `src/lib/logger.ts`; never an empty `catch`                                               |
| Config                     | `src/lib/env.ts` is the only reader of `process.env` (zod-validated)                                                      |
| Styling                    | One `*.module.scss` per component; tokens via `var(--token)`; mixins via `@use "mixins" as *`                             |
| Lists (FlatList rule)      | Web: render server-side; paginate or virtualize if a list can exceed ~50 items                                            |

## Commands

```bash
npm run dev          # local dev server
npm run verify       # lint + stylelint + typecheck + unit tests + build (must pass before every commit)
npm run test:e2e     # Playwright: mobile-dark + desktop-light. E2E_BASE_URL=<url> to test a deployment
```

## Conventions

- Server Components by default; `"use client"` only where interactivity needs it.
- Money is integer cents. Prices are always recomputed on the server; never trust client prices.
- Constants live in `src/lib/constants.ts` (`as const` maps with derived types). No magic strings or numbers.
- TSDoc on exported functions only. No `any`. No commented-out code.
- Every `localStorage` access is wrapped in try/catch and logs on failure.

## Git

- Conventional Commits (`feat:`, `fix:`, `refactor:`, `test:`, `docs:`, `chore:`), small and meaningful.
- Commits are authored only by the repo owner's GitHub identity. **No `Co-Authored-By` trailer, no
  "Generated with Claude Code" line, no AI attribution** in commits or PR descriptions.
- Never commit `.env*` (except `.env.example`), keys, or `node_modules`.

## Deploy notes

- Vercel project `tech-learn` builds `main` of `Huraira78/TechLearn`; every push to `main` deploys.
- `NEXT_PUBLIC_SITE_URL` is a **Config** (not Secret) variable. Changing any env var needs a redeploy.
  If unset, `env.ts` falls back to Vercel's `VERCEL_PROJECT_PRODUCTION_URL`.
- `STRIPE_SECRET_KEY` must be a **Secret** and an `sk_test_` key; without it checkout runs in demo mode.

## Project agents and skills

- Agents (`.claude/agents/`): `frontend-builder`, `backend-builder`, `test-engineer`, `code-reviewer`,
  `security-auditor`.
- Skills (`.claude/skills/`): `/rules-audit` (check code against the rules), `/new-component` (scaffold a
  rule-compliant component), `/release` (verify → e2e → identity check → push → production check).
