import { ArrowRight, ArrowUpRight, Image as ImageIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { site } from "@content/site";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container, EditorialGrid } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductStatusBadge } from "@/components/ui/status-badge";
import type { Product } from "@/lib/content/schemas";

export function ProductsSection({ products }: { products: Product[] }) {
  return (
    <section id="products" className="scroll-mt-8 border-t border-white/10">
      <Container className="py-section">
        <SectionHeading
          eyebrow="Our products / 01"
          title={
            <>
              Built for the markets <span className="italic">we serve.</span>
            </>
          }
          description="Our product portfolio brings a practical technology perspective to complex markets. Explore the work in development and the ideas taking shape."
        />
        <EditorialGrid className="mt-14">
          {products.map((product) => (
            <Card
              as="article"
              key={product.slug}
              className="col-span-12 flex flex-col p-7 sm:p-9 md:col-span-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <Eyebrow>{product.category}</Eyebrow>
                <ProductStatusBadge status={product.status} />
              </div>
              <h3 className="mt-10 font-serif text-editorial">
                {product.name}
              </h3>
              <p className="mt-3 text-sm text-primary">{product.tagline}</p>
              <p className="mt-5 max-w-lg flex-1 text-sm leading-7 text-muted-foreground">
                {product.shortDescription}
              </p>
              <Link
                href={`/products/${product.slug}`}
                className="mt-8 inline-flex w-fit items-center gap-2 border-b border-primary/50 pb-1 text-sm font-medium hover:text-primary"
              >
                Explore {product.name}{" "}
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </Card>
          ))}
        </EditorialGrid>
      </Container>
    </section>
  );
}

export function FlagshipSection({ product }: { product: Product }) {
  return (
    <section
      id="flagship"
      className="scroll-mt-8 border-y border-white/10 bg-surface"
    >
      <Container className="py-section">
        <EditorialGrid className="items-start">
          <div className="col-span-12 lg:col-span-5">
            <Eyebrow>Flagship product / 02</Eyebrow>
            <h2 className="mt-6 font-serif text-section">{product.name}</h2>
            <p className="mt-3 text-primary">{product.tagline}</p>
            <div className="mt-6">
              <ProductStatusBadge status={product.status} />
            </div>
            <p className="mt-7 max-w-md leading-8 text-muted-foreground">
              {product.longDescription}
            </p>
            <Button asChild variant="outline" className="mt-8">
              <a href={product.externalUrl ?? site.flagship.website}>
                Visit {product.name}{" "}
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </Button>
            <p className="mt-5 text-xs leading-6 text-muted-foreground">
              {product.name} is a product of {site.legalName}.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <Eyebrow>
              {product.status === "live"
                ? "What it brings together"
                : "What it is being designed to do"}
            </Eyebrow>
            <div className="mt-5 grid gap-px border border-border bg-border sm:grid-cols-2">
              {product.keyFeatures.map((feature, index) => (
                <article key={feature.title} className="bg-card p-7">
                  <span className="text-xs tracking-widest text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-8 font-serif text-2xl">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </EditorialGrid>

        <div className="mt-16 border-t border-white/10 pt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <Eyebrow>Product imagery</Eyebrow>
              <h3 className="mt-3 font-serif text-editorial">
                A closer look at {product.name}.
              </h3>
            </div>
            <p className="text-xs text-muted-foreground">
              {product.screenshots.length
                ? "Product screenshots"
                : "Imagery will be shared when available."}
            </p>
          </div>
          {product.screenshots.length ? (
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              {product.screenshots.map((screenshot) => (
                <figure
                  key={screenshot.src}
                  className="border border-border bg-background p-3"
                >
                  <Image
                    src={screenshot.src}
                    alt={screenshot.alt}
                    width={1440}
                    height={900}
                    unoptimized
                    className="h-auto w-full"
                  />
                </figure>
              ))}
            </div>
          ) : (
            <div className="mt-7 flex min-h-56 flex-col items-center justify-center border border-dashed border-border bg-background p-8 text-center">
              <ImageIcon
                aria-hidden="true"
                className="text-primary"
                size={25}
                strokeWidth={1.4}
              />
              <p className="mt-5 font-serif text-2xl">
                Product imagery coming soon
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                No screenshots have been published yet.
              </p>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
