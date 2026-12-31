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
pnpm test
pnpm format:check
pnpm build
pnpm start
```

## Structure

- `src/app`: App Router routes, metadata, and global styles.
- `src/features`: feature-specific components and future feature modules.
- `src/components/shell`: shared navigation, footer and contact shortcut.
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

## MDX content

Product entries are discovered from `content/products/*.mdx` by the server-only
`getProducts()` and `getProductBySlug(slug)` functions in
`src/lib/content/products.ts`. They validate every file, require the slug to
match the filename and report invalid filenames and fields. Featured products
sort first, followed by slug. A missing valid slug returns `undefined`; invalid
slugs and invalid files throw. Run `pnpm test` to validate the seeded content.

Each product has YAML frontmatter matching `productSchema` in
`src/lib/content/schemas.ts`. Every field is required: use `null` for unknown
`heroImage`, `logoImage`, `externalUrl` or `launchDate`, and `[]` for empty
feature, screenshot, changelog and FAQ lists. Dates use `YYYY-MM-DD`; image
paths are root-relative or HTTP(S) URLs. See the example entry for the complete
shape. The example is illustrative, not an announced product. Schemas for the
other content types are exported from the same module.

For content-file bodies, use `SafeMdx` from
`src/components/content/safe-mdx.tsx` or `renderSafeMdx()` from
`src/lib/content/render-mdx.ts`. This deliberately supports the Markdown subset
of MDX, not JSX, JavaScript expressions or imports: those are never evaluated.
Raw HTML (including HTML comments) is discarded and the resulting HTML is
sanitized. Do not import content files through Next's MDX compiler or render
their raw body as HTML; those paths do not provide this safety boundary.

Tailwind and shadcn/ui foundations use CSS variables for the dark palette.
Inter and Instrument Serif are self-hosted through Fontsource. MDX is configured
for future editorial pages. Framer Motion is available for motion, with reduced
motion respected on the homepage. No database or application backend is included.
See [the design system](docs/DESIGN_SYSTEM.md) for visual tokens and component
usage.

The shared navigation lives in `src/lib/navigation.ts`. Its non-home routes
currently have minimal placeholder pages in `src/app/[section]`; replace these
with dedicated routes as their content is built. Corporate social profiles
remain empty until confirmed. The footer displays an RC number only when it is
present and its `company-registration` compliance badge is verified.
