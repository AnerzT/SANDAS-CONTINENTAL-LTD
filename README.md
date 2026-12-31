# Sandas Continental Ltd

The corporate website for Sandas Continental Ltd. This is the parent company
site, not the FuelIQ NG application. The original standalone site remains in
`index.html` for reference; Next.js serves the application in `src/app`.

## Getting started

Use Node.js 20.9 or later and pnpm 10. The `packageManager` field pins the pnpm
version; if using Corepack, enable it or run the commands below with
`corepack pnpm` instead of `pnpm`.

```sh
pnpm install
cp .env.example .env.local
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000).

## Configuration

`NEXT_PUBLIC_SITE_URL` is optional and, when provided, must be an absolute
HTTP(S) URL. It overrides the corporate website in `content/site.ts` as the
metadata base.
It is a public build-time variable; do not put secrets in it. Environment
variables are validated with Zod in `src/lib/env.ts`. Add server-only variables
separately and do not import them into client components.

## Commands

```sh
pnpm lint
pnpm typecheck
pnpm format:check
pnpm build
pnpm start
```

## Structure

- `src/app`: App Router routes, metadata, and global styles.
- `src/features`: feature-specific components and future feature modules.
- `src/components/ui`: shared shadcn/ui-compatible components.
- `src/lib`: shared utilities and environment validation.
- `src/mdx-components.tsx`: MDX component configuration.
- `content`: company facts, editorial content and market data fallback.

Company identity, contact details, registration fields and flagship details
live in `content/site.ts`. Founder content and undated timeline entries are
provisional and must not be presented as verified. Compliance badges distinguish
pending, informational and verified states; verification requires evidence.
Market fallback values are unknown until a source and as-of timestamp are
supplied. Import `marketPulseFallback` from `content/market-pulse.ts` for typed,
validated access; validation cannot independently verify a source.

Tailwind and shadcn/ui foundations use CSS variables for the dark palette.
Inter and Instrument Serif are self-hosted through Fontsource. MDX is configured
for future editorial pages. Framer Motion is available for motion, with reduced
motion respected on the homepage. No database or application backend is included.
See [the design system](docs/DESIGN_SYSTEM.md) for visual tokens and component
usage.
