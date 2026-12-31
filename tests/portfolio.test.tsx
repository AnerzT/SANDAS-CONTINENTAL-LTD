import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";

import { ProductPortfolio } from "../src/features/products/components/product-portfolio";
import {
  filterProducts,
  portfolioOptions,
} from "../src/features/products/lib/portfolio";
import type { Product } from "../src/lib/content/schemas";

const featured: Product = {
  slug: "first",
  name: "First product",
  tagline: "A featured product",
  shortDescription: "A short description",
  longDescription: "A longer description",
  category: "Energy",
  status: "coming_soon",
  heroImage: "/product-image.png",
  logoImage: "/product-logo.png",
  accentColor: "#4FC194",
  externalUrl: null,
  keyFeatures: [{ title: "Feature", description: "Feature description" }],
  launchDate: null,
  featured: true,
  screenshots: [],
  changelog: [],
  faq: [],
};
const second: Product = {
  ...featured,
  slug: "second",
  name: "Second product",
  category: "Industry",
  status: "live",
  featured: false,
  heroImage: null,
  logoImage: null,
};
const third: Product = { ...second, slug: "third", name: "Third product" };
const products = [featured, second, third];

test("filter options come from distinct product categories and statuses", () => {
  assert.deepEqual(portfolioOptions(products), {
    categories: ["Energy", "Industry"],
    statuses: ["coming_soon", "live"],
  });
  assert.deepEqual(portfolioOptions([]), { categories: [], statuses: [] });
});

test("filters combine category and status without changing featured-first order", () => {
  assert.deepEqual(filterProducts(products, "", ""), products);
  assert.deepEqual(filterProducts(products, "Industry", ""), [second, third]);
  assert.deepEqual(filterProducts(products, "", "coming_soon"), [featured]);
  assert.deepEqual(filterProducts(products, "Industry", "coming_soon"), []);
  assert.deepEqual(filterProducts(products, "Industry", "live"), [
    second,
    third,
  ]);
});

test("portfolio renders product imagery, accessible controls and empty collection state", () => {
  const html = renderToStaticMarkup(<ProductPortfolio products={products} />);
  assert.ok(html.indexOf("First product") < html.indexOf("Second product"));
  assert.match(html, /href="\/products\/first"/);
  assert.match(html, /src="\/product-image.png"/);
  assert.match(html, /alt="First product logo"/);
  assert.match(html, /Product imagery not yet supplied/);
  assert.match(html, /for="product-category"/);
  assert.match(html, /for="product-status"/);
  assert.match(html, /aria-expanded="false"/);
  assert.match(html, /3 products shown/);

  const empty = renderToStaticMarkup(<ProductPortfolio products={[]} />);
  assert.match(empty, /No products published yet/);
  assert.match(empty, /0 products shown/);
});
