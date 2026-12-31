import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container, EditorialGrid } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ProductStatusBadge } from "@/components/ui/status-badge";
import { ProductScreenshots } from "@/features/products/components/product-screenshots";
import type { Product } from "@/lib/content/schemas";

export function ProductDetail({
  product,
  related,
  body,
}: {
  product: Product;
  related: Product[];
  body: ReactNode;
}) {
  const sections = [
    { id: "overview", label: "Overview", show: true },
    { id: "features", label: "Features", show: product.keyFeatures.length > 0 },
    {
      id: "screenshots",
      label: "Screenshots",
      show: product.screenshots.length > 0,
    },
    { id: "changelog", label: "Changelog", show: product.changelog.length > 0 },
    { id: "faq", label: "FAQ", show: product.faq.length > 0 },
    { id: "related", label: "Related products", show: related.length > 0 },
  ].filter((section) => section.show);

  return (
    <article>
      <header className="border-b border-white/10 bg-surface">
        <Container className="py-section-large">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
          >
            <ArrowRight aria-hidden="true" size={15} className="rotate-180" />
            All products
          </Link>
          <EditorialGrid className="mt-10 items-center">
            <div
              className={
                product.heroImage
                  ? "col-span-12 lg:col-span-6"
                  : "col-span-12 lg:col-span-9"
              }
            >
              <Eyebrow>{product.category}</Eyebrow>
              {product.logoImage && (
                <div className="relative mt-7 h-20 w-full max-w-[14rem]">
                  <Image
                    src={product.logoImage}
                    alt={`${product.name} logo`}
                    fill
                    sizes="224px"
                    unoptimized
                    className="object-contain object-left"
                  />
                </div>
              )}
              <h1 className="mt-6 font-serif text-display">{product.name}</h1>
              <p className="mt-5 max-w-2xl font-serif text-editorial text-primary">
                {product.tagline}
              </p>
              <div className="mt-6">
                <ProductStatusBadge status={product.status} />
              </div>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">
                {product.shortDescription}
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                {product.externalUrl && (
                  <Button asChild>
                    <a href={product.externalUrl}>
                      Visit {product.name}{" "}
                      <ArrowUpRight aria-hidden="true" size={17} />
                    </a>
                  </Button>
                )}
                <Button asChild variant="outline">
                  <Link href="/contact">
                    Corporate enquiries{" "}
                    <ArrowRight aria-hidden="true" size={17} />
                  </Link>
                </Button>
              </div>
            </div>
            {product.heroImage && (
              <div className="col-span-12 lg:col-span-6">
                <div className="relative aspect-[8/5] border border-border">
                  <Image
                    src={product.heroImage}
                    alt={`${product.name} product image`}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    unoptimized
                    className="object-contain"
                  />
                </div>
              </div>
            )}
          </EditorialGrid>
        </Container>
      </header>

      <nav aria-label="Product sections" className="border-b border-border">
        <Container>
          <div className="flex gap-7 overflow-x-auto py-5">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="shrink-0 whitespace-nowrap text-sm text-muted-foreground hover:text-primary"
              >
                {section.label}
              </a>
            ))}
          </div>
        </Container>
      </nav>

      <section id="overview" className="scroll-mt-8 border-b border-white/10">
        <Container className="py-section">
          <EditorialGrid>
            <Eyebrow className="col-span-12 lg:col-span-4">Overview</Eyebrow>
            <div className="col-span-12 lg:col-span-8">
              <h2 className="font-serif text-section">A closer look.</h2>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
                {product.longDescription}
              </p>
              <div className="mt-8 max-w-3xl leading-8 text-foreground [&_a]:text-primary [&_a]:underline [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-editorial [&_h3]:mt-8 [&_h3]:font-serif [&_h3]:text-2xl [&_li]:ml-5 [&_li]:list-disc [&_p]:mt-5">
                {body}
              </div>
            </div>
          </EditorialGrid>
        </Container>
      </section>

      {product.keyFeatures.length > 0 && (
        <section
          id="features"
          className="scroll-mt-8 border-b border-white/10 bg-surface"
        >
          <Container className="py-section">
            <Eyebrow>Key features</Eyebrow>
            <h2 className="mt-5 font-serif text-section">
              {product.status === "live"
                ? "What it brings together."
                : "What it is being designed to do."}
            </h2>
            <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2">
              {product.keyFeatures.map((feature, index) => (
                <div
                  key={`${feature.title}-${index}`}
                  className="bg-card p-7 sm:p-9"
                >
                  <span className="text-xs tracking-widest text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-7 font-serif text-editorial">
                    {feature.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-7 text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {product.screenshots.length > 0 && (
        <section
          id="screenshots"
          className="scroll-mt-8 border-b border-white/10"
        >
          <Container className="py-section">
            <Eyebrow>Product imagery</Eyebrow>
            <h2 className="mb-10 mt-5 font-serif text-section">
              See it in detail.
            </h2>
            <ProductScreenshots
              screenshots={product.screenshots}
              productName={product.name}
            />
          </Container>
        </section>
      )}

      {product.changelog.length > 0 && (
        <section
          id="changelog"
          className="scroll-mt-8 border-b border-white/10 bg-surface"
        >
          <Container className="py-section">
            <EditorialGrid>
              <div className="col-span-12 lg:col-span-4">
                <Eyebrow>Changelog</Eyebrow>
                <h2 className="mt-5 font-serif text-section">
                  Product updates.
                </h2>
              </div>
              <ol className="col-span-12 border-t border-border lg:col-span-8">
                {[...product.changelog]
                  .sort((a, b) => b.date.localeCompare(a.date))
                  .map((entry, index) => (
                    <li
                      key={`${entry.date}-${index}`}
                      className="grid gap-3 border-b border-border py-6 sm:grid-cols-[10rem_1fr]"
                    >
                      <time
                        dateTime={entry.date}
                        className="text-sm text-primary"
                      >
                        {new Intl.DateTimeFormat("en-GB", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                          timeZone: "UTC",
                        }).format(new Date(entry.date))}
                      </time>
                      <p className="text-sm leading-7 text-muted-foreground">
                        {entry.description}
                      </p>
                    </li>
                  ))}
              </ol>
            </EditorialGrid>
          </Container>
        </section>
      )}

      {product.faq.length > 0 && (
        <section id="faq" className="scroll-mt-8 border-b border-white/10">
          <Container className="py-section">
            <EditorialGrid>
              <div className="col-span-12 lg:col-span-4">
                <Eyebrow>Frequently asked questions</Eyebrow>
                <h2 className="mt-5 font-serif text-section">Good to know.</h2>
              </div>
              <div className="col-span-12 border-t border-border lg:col-span-8">
                {product.faq.map((entry, index) => (
                  <details
                    key={`${entry.question}-${index}`}
                    className="group border-b border-border"
                  >
                    <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-medium [&::-webkit-details-marker]:hidden">
                      {entry.question}
                      <Plus
                        aria-hidden="true"
                        size={18}
                        className="shrink-0 text-primary transition-transform group-open:rotate-45 motion-reduce:transition-none"
                      />
                    </summary>
                    <p className="max-w-2xl whitespace-pre-line pb-6 text-sm leading-7 text-muted-foreground">
                      {entry.answer}
                    </p>
                  </details>
                ))}
              </div>
            </EditorialGrid>
          </Container>
        </section>
      )}

      {related.length > 0 && (
        <section id="related" className="scroll-mt-8 bg-surface">
          <Container className="py-section">
            <Eyebrow>Explore more</Eyebrow>
            <h2 className="mt-5 font-serif text-section">Related products.</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Card as="div" key={item.slug} className="flex flex-col p-7">
                  <div>
                    <ProductStatusBadge status={item.status} />
                  </div>
                  <h3 className="mt-7 font-serif text-editorial">
                    {item.name}
                  </h3>
                  <p className="mt-4 flex-1 text-sm leading-7 text-muted-foreground">
                    {item.shortDescription}
                  </p>
                  <Link
                    href={`/products/${item.slug}`}
                    className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-medium hover:text-primary"
                  >
                    View {item.name} <ArrowRight aria-hidden="true" size={16} />
                  </Link>
                </Card>
              ))}
            </div>
          </Container>
        </section>
      )}
    </article>
  );
}
