import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Eyebrow({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-medium uppercase text-primary text-label",
        className,
      )}
      {...props}
    />
  );
}
