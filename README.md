# Kanakkupilla Website

Official open-source Showcase website for **Kanakkupilla** (`kanakkupilla.in` · dev preview at `dev.kanakkupilla.in`), built on the uniform **Next.js `16.5.3` App Router (`output: 'standalone'`)** architecture under `KanakkupillaFoundation` within the Innvt ecosystem.

## Status

- Public Showcase repository (`Apache-2.0`).
- Explanatory brand, landing, and draft privacy-policy pages only — zero product app, user accounts, or financial transactions run on this website.
- Uses the Next.js App Router (`src/app/(marketing)`, `src/app/(legal)`, `src/app/api/health`).

## Project Structure

```text
public/
src/
  app/
    (legal)/
      privacy/page.tsx
    (marketing)/
      page.tsx
    api/
      health/route.ts
    layout.tsx
    not-found.tsx
  components/
  config/
  styles/
  vendor/innvt/
tests/
```

## Architecture & Security Highlights

- **Framework:** Next.js `16.5.3` App Router (`output: 'standalone'`), React `19.2.4`, TypeScript strict mode, webpack production bundler (`next build --webpack`).
- **Strict Security Headers:** Configures `poweredByHeader: false`, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, and strict CSP (`default-src 'self'`).
- **Container Hardening:** Multi-stage `node:22-alpine` image running as non-root `nextjs:nodejs` (UID/GID `1001`) on port `3000` with `HEALTHCHECK` against `/api/health`.
- **Post-Quantum Security Standard:** Adheres to the NSA CNSA 2.0 policy in [SECURITY.md](SECURITY.md) and `.github/workflows/zero-leak-ci.yml`.

## Local Development & Verification

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
npm run docker:build
```

## Environment

Copy `.env.example` to `.env.local` for local preview configuration:

```text
NEXT_PUBLIC_SITE_URL=https://dev.kanakkupilla.in
NEXT_TELEMETRY_DISABLED=1
```

## Shared Web Design Source

`src/app/layout.tsx` imports the exact vendored Innvt Web token and surface CSS (`design-tokens.css`, `innvt-surfaces.css`), then the product-owned root palette adapter (`kanakkupilla-theme.css`) and existing styles (`globals.css`). No Framework generator or native/App dependency runs in this Website.

The three unchanged token/surface/metric projections under `src/vendor/innvt/` remain MPL-2.0 source (see `src/vendor/innvt/{NOTICE,LICENSES/MPL-2.0.txt,source-manifest.json}`). Website application pages remain informational Showcase content clearly distinguishing in-development App scope from shipped releases (`G065.02.02.05` visual checks tracked separately).

## License

Licensed under the [Apache License 2.0](LICENSE). See [NOTICE](NOTICE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) regarding brand assets and vendored MPL-2.0 token files.
