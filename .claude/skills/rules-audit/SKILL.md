---
name: rules-audit
description: Audit CampusDrop code against .claude/rules/coding-rules.md (layering, DRY, typing, error handling, styling, dependencies) and report violations with fixes. Use when asked to check rules or compliance, or before a release; pass a path or "diff" to narrow the scope.
argument-hint: "[path | diff]"
---

# Coding-rules audit

Scope: `$ARGUMENTS`. If it is empty, use all of `src/`. If it is `diff`, use `git diff HEAD` plus
`git diff origin/main...HEAD`.

Read `.claude/rules/coding-rules.md` and the "Rules → this repo" table in `CLAUDE.md`, then check:

| Rule                         | How to check                                                                                    |
| ---------------------------- | ----------------------------------------------------------------------------------------------- |
| Controllers stay thin        | `src/app/api/**/route.ts` only calls `rateLimitGuard`, `parseBody` and one service              |
| Business logic in services   | pricing, stock and Stripe orchestration live in `src/server/services/*`                         |
| Data access in repositories  | catalogue and waitlist storage are touched only in `src/data/*`                                 |
| Components don't call APIs   | `grep -rn "fetch(" src/components src/app --include=*.tsx` finds nothing                        |
| Env centralised              | `grep -rn "process.env" src` matches only `src/lib/env.ts`                                      |
| No swallowed errors          | every `catch` logs through `logError` or returns a meaningful error                             |
| No `any`, no redefined types | `grep -rn ": any\|as any" src`; check for duplicate interfaces                                  |
| Magic strings and numbers    | repeated literals (routes, limits, messages) belong in `src/lib/constants.ts`                   |
| Styling                      | one `.module.scss` per component; no hex colours in modules; `style={{` only for dynamic values |
| Dependencies                 | `src/components/ui` and `src/lib` never import from `src/components/feature` or `src/app`       |
| Size and nesting             | functions over ~50 lines; nesting deeper than 3 levels                                          |

Output a table: `file:line | rule | problem | fix`, most important first, then a one-line verdict.
Fix nothing unless the user asks. When asked, fix in small commits and re-run `npm run verify`.
