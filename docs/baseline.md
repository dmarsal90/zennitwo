# Baseline

- Source: `dmarsal90/ecommerce-front`, branch `main`, SHA `031d77f`.
- Destination: `dmarsal90/zennitwo` (independent public repo, not a fork).
- Checks on the unmodified copy: `pnpm lint`, `pnpm typecheck`, `pnpm test` (6 tests) and `pnpm build` pass.
- `pnpm build` needs `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (see `.env.example`); it was run with placeholder values.
- `next build` reports a known vulnerability in Next.js 16.4.3. Dependencies are not upgraded in this project by default; pending a separate decision.
