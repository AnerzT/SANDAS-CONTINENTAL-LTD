import type { HTMLAttributes, ReactNode } from "react";

import { EditorialGrid } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/utils";

interface SectionHeadingProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "title"
> {
  eyebrow: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  headingAs?: "h2" | "h3";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  headingAs: Heading = "h2",
  className,
  ...props
}: SectionHeadingProps) {
  return (
    <EditorialGrid className={cn("items-start", className)} {...props}>
      <Eyebrow className="col-span-12 lg:col-span-4">{eyebrow}</Eyebrow>
      <div className="col-span-12 lg:col-span-8">
        <Heading className="max-w-2xl font-serif text-section">{title}</Heading>
        {description && (
          <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    </EditorialGrid>
  );
}
