import type { HTMLAttributes } from "react";
import { cva } from "class-variance-authority";

import type { Product } from "@/lib/content/schemas";
import { cn } from "@/lib/utils";

const statusBadgeVariants = cva(
  "inline-flex items-center gap-2 border px-3 py-1.5 text-label font-medium",
  {
    variants: {
      status: {
        available: "border-primary/40 bg-primary/10 text-primary",
        "in-development": "border-border bg-surface text-foreground",
        "coming-soon": "border-primary/40 bg-primary/10 text-primary",
        planned: "border-border bg-transparent text-muted-foreground",
      },
    },
    defaultVariants: {
      status: "planned",
    },
  },
);

type ProductStatus = "available" | "in-development" | "coming-soon" | "planned";

const statusLabels: Record<ProductStatus, string> = {
  available: "Available",
  "in-development": "In development",
  "coming-soon": "Coming soon",
  planned: "Planned",
};

interface StatusBadgeProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  "children"
> {
  status: ProductStatus;
}

export function StatusBadge({ className, status, ...props }: StatusBadgeProps) {
  return (
    <span className={cn(statusBadgeVariants({ status }), className)} {...props}>
      {statusLabels[status]}
    </span>
  );
}

const productBadgeStatus = {
  live: "available",
  in_development: "in-development",
  coming_soon: "coming-soon",
} as const;

export function getProductStatusLabel(status: Product["status"]) {
  return statusLabels[productBadgeStatus[status]];
}

export function ProductStatusBadge({ status }: { status: Product["status"] }) {
  return <StatusBadge status={productBadgeStatus[status]} />;
}
