import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: "article" | "div";
}

export function Card({ as: Element = "div", className, ...props }: CardProps) {
  return (
    <Element
      className={cn(
        "border border-border bg-card text-card-foreground shadow-card transition-shadow hover:shadow-glow motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}
