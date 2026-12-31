import type { ReactNode } from "react";

import { SafeMdx } from "@/components/content/safe-mdx";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

export function ContentPage({
  eyebrow,
  title,
  description,
  body,
  badge,
}: {
  eyebrow: string;
  title: string;
  description: string;
  body: string;
  badge?: ReactNode;
}) {
  return (
    <Container className="min-h-[45vh] py-section-large">
      <article className="max-w-3xl">
        <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
        {badge && <div className="mb-5">{badge}</div>}
        <h1 className="font-serif text-display">{title}</h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          {description}
        </p>
        <div className="mt-10 space-y-6 leading-8 text-foreground [&_a]:text-primary [&_a]:underline [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-editorial [&_p]:mt-5">
          <SafeMdx body={body} />
        </div>
      </article>
    </Container>
  );
}
