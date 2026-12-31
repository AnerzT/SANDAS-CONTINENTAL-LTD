import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { site } from "@content/site";
import { Button } from "@/components/ui/button";
import { Container, EditorialGrid } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { HeroArt } from "@/features/home/components/hero-art";

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-background">
      <HeroArt />
      <Container className="relative py-20 sm:py-28">
        <EditorialGrid>
          <div className="col-span-12 lg:col-span-10 xl:col-span-9">
            <Eyebrow className="mb-8 sm:mb-10">
              <span className="h-px w-8 bg-primary" />
              {site.displayName} / {site.contact.location}
            </Eyebrow>
            <h1 className="max-w-[21ch] font-serif text-display">
              Building intelligent infrastructure for{" "}
              <span className="italic text-primary">
                Nigeria&apos;s energy economy.
              </span>
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-8 text-muted-foreground sm:mt-10 sm:text-lg">
              We build technology and information systems that make complex
              markets easier to understand, navigate and serve.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button asChild>
                <Link href="/products">
                  Explore our products{" "}
                  <ArrowRight aria-hidden="true" size={17} />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/founder">
                  Meet the founder <ArrowUpRight aria-hidden="true" size={17} />
                </Link>
              </Button>
            </div>
            <div className="mt-14 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6 sm:mt-16">
              <Link
                href={`/products/${site.flagship.slug}`}
                className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border border-primary/30 bg-surface px-3 py-2 text-xs transition-colors hover:border-primary hover:text-primary motion-reduce:transition-none sm:gap-3 sm:px-4 sm:text-sm"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full bg-primary"
                  aria-hidden="true"
                />
                <span className="text-[9px] font-medium uppercase tracking-[0.1em] text-muted-foreground sm:text-[10px] sm:tracking-[0.14em]">
                  Flagship product
                </span>
                <span className="h-4 w-px bg-border" aria-hidden="true" />
                <span className="font-medium">{site.flagship.name}</span>
                <ArrowUpRight aria-hidden="true" size={15} />
              </Link>
              {site.flagship.status !== "live" && (
                <span className="text-xs text-muted-foreground">
                  Coming soon
                </span>
              )}
            </div>
          </div>
        </EditorialGrid>
      </Container>
    </section>
  );
}
