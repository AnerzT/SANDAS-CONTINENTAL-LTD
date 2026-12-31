"use client";

import { ArrowUpRight, Image as ImageIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import {
  getProductStatusLabel,
  ProductStatusBadge,
} from "@/components/ui/status-badge";
import type { Product } from "@/lib/content/schemas";
import {
  filterProducts,
  portfolioOptions,
  type PortfolioStatus,
} from "@/features/products/lib/portfolio";

const selectClass =
  "min-h-12 w-full border border-border bg-background px-4 text-sm text-foreground";

function ProductCard({
  product,
  comparing,
  selected,
  onSelect,
}: {
  product: Product;
  comparing: boolean;
  selected: boolean;
  onSelect: (slug: string) => void;
}) {
  return (
    <Card as="article" className="flex h-full flex-col overflow-hidden">
      {product.heroImage ? (
        <Image
          src={product.heroImage}
          alt={`${product.name} product image`}
          width={1200}
          height={750}
          unoptimized
          className="aspect-[8/5] w-full object-cover"
        />
      ) : (
        <div className="flex aspect-[8/5] items-end justify-between border-b border-border bg-surface p-7">
          <div>
            <Eyebrow>{product.category}</Eyebrow>
            <p className="mt-4 font-serif text-3xl">{product.name}</p>
            <p className="mt-2 text-xs text-muted-foreground">
              Product imagery not yet supplied
            </p>
          </div>
          <ImageIcon
            aria-hidden="true"
            className="shrink-0 text-primary/50"
            size={24}
            strokeWidth={1.3}
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-7 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {product.logoImage ? (
            <Image
              src={product.logoImage}
              alt={`${product.name} logo`}
              width={160}
              height={64}
              unoptimized
              className="h-10 w-auto max-w-[10rem] object-contain object-left"
            />
          ) : (
            <Eyebrow>{product.category}</Eyebrow>
          )}
          <ProductStatusBadge status={product.status} />
        </div>
        <h3 className="mt-8 font-serif text-editorial">{product.name}</h3>
        <p className="mt-3 text-sm text-primary">{product.tagline}</p>
        <p className="mt-4 flex-1 text-sm leading-7 text-muted-foreground">
          {product.shortDescription}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-5">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium hover:text-primary"
          >
            View product <span className="sr-only">{product.name}</span>
            <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
          {comparing && (
            <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={selected}
                onChange={() => onSelect(product.slug)}
                className="h-4 w-4 accent-primary"
              />
              Compare <span className="sr-only">{product.name}</span>
            </label>
          )}
        </div>
      </div>
    </Card>
  );
}

function Comparison({
  products,
  selected,
  onClear,
  onSelect,
}: {
  products: Product[];
  selected: Set<string>;
  onClear: () => void;
  onSelect: (slug: string) => void;
}) {
  const chosen = products.filter((product) => selected.has(product.slug));
  const headingRef = useRef<HTMLHeadingElement>(null);

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3
            ref={headingRef}
            tabIndex={-1}
            className="font-serif text-editorial"
          >
            Compare products
          </h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Select at least two products. Selections remain when filters change.
          </p>
        </div>
        {chosen.length > 0 && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              headingRef.current?.focus();
              onClear();
            }}
          >
            Clear selection ({chosen.length})
          </Button>
        )}
      </div>
      {chosen.length >= 2 ? (
        <div
          className="mt-6 overflow-x-auto"
          role="region"
          aria-label="Product comparison table, scroll horizontally"
          tabIndex={0}
        >
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <caption className="sr-only">
              Status and key features of selected products
            </caption>
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th scope="col" className="p-4 font-medium">
                  Product
                </th>
                <th scope="col" className="p-4 font-medium">
                  Status
                </th>
                <th scope="col" className="p-4 font-medium">
                  Key features
                </th>
                <th scope="col" className="p-4 font-medium">
                  Selection
                </th>
              </tr>
            </thead>
            <tbody>
              {chosen.map((product) => (
                <tr
                  key={product.slug}
                  className="border-b border-border align-top"
                >
                  <th scope="row" className="p-4 font-medium">
                    {product.name}
                  </th>
                  <td className="p-4">
                    <ProductStatusBadge status={product.status} />
                  </td>
                  <td className="p-4">
                    {product.keyFeatures.length ? (
                      <ul className="space-y-3">
                        {product.keyFeatures.map((feature) => (
                          <li key={feature.title}>
                            <span className="font-medium">{feature.title}</span>
                            <p className="mt-1 leading-6 text-muted-foreground">
                              {feature.description}
                            </p>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-muted-foreground">
                        No features supplied.
                      </span>
                    )}
                  </td>
                  <td className="p-4">
                    <button
                      type="button"
                      onClick={() => {
                        headingRef.current?.focus();
                        onSelect(product.slug);
                      }}
                      className="text-sm text-muted-foreground underline underline-offset-4 hover:text-primary"
                      aria-label={`Remove ${product.name} from comparison`}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="mt-6 border border-dashed border-border p-5 text-sm text-muted-foreground">
          {chosen.length === 0
            ? "No products selected."
            : `${chosen[0].name} selected. Choose one more product to compare.`}
        </p>
      )}
    </>
  );
}

export function ProductPortfolio({ products }: { products: Product[] }) {
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState<PortfolioStatus>("");
  const [comparing, setComparing] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(() => new Set());
  const { categories, statuses } = portfolioOptions(products);
  const visible = filterProducts(products, category, status);

  function toggleSelection(slug: string) {
    setSelected((previous) => {
      const next = new Set(previous);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  }

  function resetFilters() {
    setCategory("");
    setStatus("");
  }

  return (
    <section aria-labelledby="portfolio-heading">
      <Container className="py-section">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Explore the portfolio</Eyebrow>
            <h2 id="portfolio-heading" className="mt-4 font-serif text-section">
              Products &amp; <span className="italic">ideas.</span>
            </h2>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => setComparing((value) => !value)}
            aria-expanded={comparing}
            aria-controls="product-comparison"
          >
            {comparing ? "Close comparison" : "Compare products"}
          </Button>
        </div>

        <div className="mt-10 grid gap-5 border-y border-border py-6 sm:grid-cols-2 lg:max-w-2xl">
          <div>
            <label
              htmlFor="product-category"
              className="mb-2 block text-sm font-medium"
            >
              Category
            </label>
            <select
              id="product-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className={selectClass}
            >
              <option value="">All categories</option>
              {categories.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="product-status"
              className="mb-2 block text-sm font-medium"
            >
              Status
            </label>
            <select
              id="product-status"
              value={status}
              onChange={(event) =>
                setStatus(
                  statuses.find((option) => option === event.target.value) ??
                    "",
                )
              }
              className={selectClass}
            >
              <option value="">All statuses</option>
              {statuses.map((option) => (
                <option key={option} value={option}>
                  {getProductStatusLabel(option)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p
          className="mt-6 text-sm text-muted-foreground"
          role="status"
          aria-atomic="true"
        >
          {visible.length} {visible.length === 1 ? "product" : "products"} shown
        </p>
        {visible.length ? (
          <div className="mt-6 grid gap-6 md:grid-cols-2" id="product-results">
            {visible.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                comparing={comparing}
                selected={selected.has(product.slug)}
                onSelect={toggleSelection}
              />
            ))}
          </div>
        ) : (
          <div
            id="product-results"
            className="mt-6 border border-dashed border-border bg-surface p-8 sm:p-12"
          >
            <h3 className="font-serif text-editorial">
              {products.length
                ? "No products match these filters."
                : "No products published yet."}
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              {products.length
                ? "Try another category or status to explore the portfolio."
                : "Product information will appear here when it is available."}
            </p>
            {(category || status) && (
              <Button
                type="button"
                variant="outline"
                className="mt-6"
                onClick={resetFilters}
              >
                Clear filters
              </Button>
            )}
          </div>
        )}

        <section
          id="product-comparison"
          aria-label="Product comparison"
          hidden={!comparing}
          className="mt-12 border border-border bg-surface p-6 sm:p-8"
        >
          {comparing && (
            <Comparison
              products={products}
              selected={selected}
              onClear={() => setSelected(new Set())}
              onSelect={toggleSelection}
            />
          )}
        </section>
      </Container>
    </section>
  );
}
