---
name: release
description: Ship CampusDrop to production, running verify, e2e, a git identity check, push to main (which auto-deploys on Vercel), then production checks. Use only when the user types /release.
disable-model-invocation: true
---

# Release CampusDrop

Run each step in order and stop at the first failure. Report each step in one line.

1. **Clean tree**: `git status --short`. If there are uncommitted changes, list them and ask whether to
   commit them first (Conventional Commit message, no AI attribution).
2. **Verify**: `npm run verify`. It must exit 0.
3. **E2E (local)**: `npx playwright test`. All tests in `mobile-dark` and `desktop-light` must pass.
4. **Identity check**:
   - `gh api user --jq .login` must equal `git config user.name`.
   - `git config user.email` must be the owner's address or their `<id>+<login>@users.noreply.github.com`.
   - `git log origin/main..HEAD --format='%an <%ae>%n%b'` must contain only that identity and no
     `Co-Authored-By`, "Generated with Claude Code" or other AI attribution. If any is found, stop and
     report it. Never rewrite history without the user's explicit approval.
5. **Push**: `git push origin main`. Vercel builds every push to `main`.
6. **Wait for the deployment**: poll `gh api repos/{owner}/{repo}/commits/$(git rev-parse HEAD)/status --jq .state`
   every 10s, for up to 5 minutes, until it is `success` or `failure`. On failure, give the Vercel URL
   from the status and stop.
7. **Production checks** (the production URL is `NEXT_PUBLIC_SITE_URL`, or ask the user):
   - `/`, `/store`, `/store/ramen-box` and `/sitemap.xml` return 200.
   - The sitemap's first `<loc>` and the QR code target in the home page HTML are the production URL, never
     `localhost`.
   - The `x-frame-options` and `content-security-policy` headers are present.
   - `E2E_BASE_URL=<production URL> npx playwright test` passes.
8. **Recap**: the commit SHA, the live URL, and the test summary lines.
