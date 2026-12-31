import type { ReactNode } from "react";

import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

export function CorporatePageHero({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  action?: ReactNode;
}) {
  return (
    <header className="border-b border-white/10 bg-surface">
      <Container className="py-section-large">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-8 max-w-5xl font-serif text-display">{title}</h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">
          {description}
        </p>
        {action && <div className="mt-8">{action}</div>}
      </Container>
    </header>
  );
}
