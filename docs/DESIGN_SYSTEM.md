# Sandas Continental design system

The visual language is a dark, editorial corporate publication: generous
space, restrained rules, serif headlines and purposeful emerald accents. It is
not a dashboard or a light/dark theme switcher. Tokens live in
[`globals.css`](../src/app/globals.css); their Tailwind mappings are in
[`tailwind.config.ts`](../tailwind.config.ts).

## Color and elevation

| Role                     | Value     | Tailwind                    |
| ------------------------ | --------- | --------------------------- |
| Page background          | `#0B1724` | `bg-background`             |
| Surface                  | `#0F1E2E` | `bg-surface`                |
| Card                     | `#132538` | `bg-card`                   |
| Emerald accent and focus | `#4FC194` | `text-primary`, `ring-ring` |
| Muted text               | `#94A3B8` | `text-muted-foreground`     |

Use `text-foreground` for primary copy and `border-border` for structural
rules. Use emerald for emphasis, links and focus, not as a large decorative
wash. `shadow-card` adds subtle depth; `shadow-glow` adds restrained emerald
light on interaction. Avoid decorative gradients as a default.

## Typography

Inter is the interface and body face (`font-sans`); Instrument Serif is the
display and quotation face (`font-serif`). Both are self-hosted. Use
`text-display` for the primary editorial headline (fluid 56–96px),
`text-section` for section headings (40–56px), `text-editorial` for card
headings (30–36px), and `text-label` for compact labels (11px). Body copy
normally uses Tailwind's 16px `text-base` and a comfortable line height. Keep
headings sentence case; reserve italics for short editorial emphasis.

## Spacing, grid and breakpoints

Tailwind's default 4px-based spacing scale is available throughout. Common
steps are `2` (8px), `4` (16px), `6` (24px), `8` (32px), `12` (48px) and
`16` (64px). Use `py-section` for standard sections (80px, 96px from `md`)
and `py-section-large` for major openings (96px, 112px from `md`).

`Container` is fluid, capped at 1280px including gutters. Horizontal gutters
are 24px by default, 32px from `md`, and 48px from `lg`. `EditorialGrid`
always has twelve equal columns; children choose spans using `col-span-*`.
Column gaps are 16px by default, 24px from `md`, and 32px from `lg`; row gaps
are 32px by default. Stack content with `col-span-12`, and introduce columns
only where content has room.

Tailwind's default minimum-width breakpoints apply: `sm` 640px, `md` 768px,
`lg` 1024px, `xl` 1280px and `2xl` 1536px. Design for the content between
breakpoints as well as the breakpoints themselves.

## Components

All components below live in `src/components/ui`. They accept `className` and
normal HTML attributes; compose rather than copying their styling.

```tsx
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container, EditorialGrid } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusBadge } from "@/components/ui/status-badge";

<Container>
  <SectionHeading
    eyebrow="Our focus / 01"
    title={
      <>
        Built for <em>industry.</em>
      </>
    }
    description="An editorial introduction."
  />
  <EditorialGrid className="mt-12">
    <Card as="article" className="col-span-12 p-8 md:col-span-6">
      <Eyebrow>Energy</Eyebrow>
      <h3 className="mt-4 font-serif text-editorial">Petroleum supply</h3>
      <StatusBadge status="planned" className="mt-6" />
    </Card>
  </EditorialGrid>
  <Button asChild className="mt-8">
    <a href="#contact">Contact us</a>
  </Button>
</Container>;
```

`Button` supports `default`, `secondary`, `outline` and `ghost` variants, plus
`default` and `sm` sizes. Use an actual button for actions and `asChild` with
an anchor for navigation. Native `disabled` is for buttons; do not use it to
disable a link. Interactive elements retain visible emerald keyboard focus.
`SectionHeading` defaults to an `h2`; use `headingAs="h3"` when appropriate.
`StatusBadge` requires `available`, `in-development`, `coming-soon` or `planned` and always
renders a text label, so meaning does not depend on color. Only show a status
when it is factually confirmed; the example is not a product announcement.

Respect reduced-motion preferences and maintain a logical heading hierarchy.
Do not replace focus outlines without an equally visible focus indicator.
