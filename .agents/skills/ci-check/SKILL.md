---
name: ci-check
description: >-
  Use this skill to run local test suites, linters, type checkers, and secret key scans
  to ensure code will pass GitHub Actions checks and contain no exposed credentials before pushing.
---

# Local CI Check Runbook

Run these checks in order:
1. **File Headers:** Verify every modified/new code file in `src/` and `scripts/` contains the author header:
   `Author: Domonick Mack`
2. **Secrets Scan:** Scan codebase and staged diffs for exposed secrets, API keys, private tokens, or tracked `.env` files (`AIza`, `sk-`, `ghp_`, `BEGIN PRIVATE KEY`).
3. **Linting & Formatting:** Run `npm run lint`.
4. **Type Checking:** Run `npm run typecheck` (`tsc --noEmit`).
5. **Unit Tests:** Run `npm test` (or `docker compose exec web npm test`).
6. **Production Build:** Run `npm run build`.
