"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/content/schemas";

export function ProductScreenshots({
  screenshots,
  productName,
}: {
  screenshots: Product["screenshots"];
  productName: string;
}) {
  const [index, setIndex] = useState(0);
  if (!screenshots.length) return null;

  function move(direction: number) {
    setIndex(
      (current) =>
        (current + direction + screenshots.length) % screenshots.length,
    );
  }

  const screenshot = screenshots[index];
  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`${productName} screenshots`}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget || screenshots.length < 2)
          return;
        if (event.key === "ArrowRight") {
          event.preventDefault();
          move(1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          move(-1);
        }
      }}
    >
      <figure
        role="group"
        aria-roledescription="slide"
        aria-label={`${index + 1} of ${screenshots.length}`}
        className="border border-border bg-background p-3 sm:p-5"
      >
        <div className="relative aspect-[8/5]">
          <Image
            src={screenshot.src}
            alt={screenshot.alt}
            fill
            sizes="(min-width: 1280px) 1200px, 100vw"
            unoptimized
            className="object-contain"
          />
        </div>
      </figure>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <p
          aria-live="polite"
          aria-atomic="true"
          className="text-sm text-muted-foreground"
        >
          Screenshot {index + 1} of {screenshots.length}: {screenshot.alt}
        </p>
        {screenshots.length > 1 && (
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => move(-1)}
              aria-label="Previous screenshot"
            >
              <ArrowLeft aria-hidden="true" size={16} />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => move(1)}
              aria-label="Next screenshot"
            >
              <ArrowRight aria-hidden="true" size={16} />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
