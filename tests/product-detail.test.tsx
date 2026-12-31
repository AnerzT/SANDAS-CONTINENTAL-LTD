import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";

import { ProductDetail } from "../src/features/products/components/product-detail";
import { ProductScreenshots } from "../src/features/products/components/product-screenshots";
import { relatedProducts } from "../src/features/products/lib/related-products";
import type { Product } from "../src/lib/content/schemas";

const product: Product = {
  slug: "first",
  name: "First product",
  tagline: "A test product",
  shortDescription: "A short description",
  longDescription: "A detailed description",
  category: "Energy",
  status: "coming_soon",
  heroImage: null,
  logoImage: null,
  accentColor: "#4FC194",
  externalUrl: null,
  keyFeatures: [],
  launchDate: null,
  featured: true,
  screenshots: [],
  changelog: [],
  faq: [],
};

test("product detail hides empty sections and shows corporate enquiry link", () => {
  const html = renderToStaticMarkup(
    <ProductDetail product={product} related={[]} body={<p>MDX body</p>} />,
  );
  assert.match(html, /First product/);
  assert.match(html, /Coming soon/);
  assert.match(html, /A detailed description/);
  assert.match(html, /MDX body/);
  assert.match(html, /href="\/contact"/);
  for (const id of ["features", "screenshots", "changelog", "faq", "related"]) {
    assert.ok(!html.includes(`id="${id}"`));
    assert.ok(!html.includes(`href="#${id}"`));
  }
  assert.doesNotMatch(html, /Visit First product/);
});

test("product detail displays supplied media, sections, FAQ and related products", () => {
  const full: Product = {
    ...product,
    logoImage: "/logo.png",
    heroImage: "/hero.png",
    externalUrl: "https://example.com/",
    keyFeatures: [{ title: "Test feature", description: "Planned feature" }],
    screenshots: [{ src: "/screen.png", alt: "Example screen" }],
    changelog: [
      { date: "2025-01-01", description: "Older update" },
      { date: "2026-01-01", description: "Recent update" },
    ],
    faq: [{ question: "A question?", answer: "An answer." }],
  };
  const related = { ...product, slug: "second", name: "Second product" };
  const html = renderToStaticMarkup(
    <ProductDetail product={full} related={[related]} body={<p>Details</p>} />,
  );
  for (const id of ["features", "screenshots", "changelog", "faq", "related"]) {
    assert.ok(html.includes(`id="${id}"`));
    assert.ok(html.includes(`href="#${id}"`));
  }
  assert.match(html, /alt="First product logo"/);
  assert.match(html, /alt="First product product image"/);
  assert.match(html, /alt="Example screen"/);
  assert.match(html, /href="https:\/\/example.com\/"/);
  assert.match(html, /<details/);
  assert.match(html, /<summary/);
  assert.match(html, /A question\?/);
  assert.match(html, /An answer\./);
  assert.match(html, /href="\/products\/second"/);
  assert.ok(html.indexOf("Recent update") < html.indexOf("Older update"));
});

test("screenshots show controls only when there are multiple images", () => {
  const one = [{ src: "/one.png", alt: "First screenshot" }];
  const single = renderToStaticMarkup(
    <ProductScreenshots productName="Example" screenshots={one} />,
  );
  assert.match(single, /Screenshot 1 of 1/);
  assert.doesNotMatch(single, /Next screenshot/);
  const multiple = renderToStaticMarkup(
    <ProductScreenshots
      productName="Example"
      screenshots={[...one, { src: "/two.png", alt: "Second screenshot" }]}
    />,
  );
  assert.match(multiple, /Previous screenshot/);
  assert.match(multiple, /Next screenshot/);
  assert.match(multiple, /Screenshot 1 of 2/);
  assert.equal(
    renderToStaticMarkup(
      <ProductScreenshots productName="Example" screenshots={[]} />,
    ),
    "",
  );
});

test("related products exclude the current item and prefer matching categories", () => {
  const same = { ...product, slug: "same", featured: false };
  const different = {
    ...product,
    slug: "different",
    category: "Other",
    featured: true,
  };
  assert.deepEqual(
    relatedProducts(product, [different, product, same]).map(
      (entry) => entry.slug,
    ),
    ["same", "different"],
  );
  assert.deepEqual(relatedProducts(product, [product]), []);
});
