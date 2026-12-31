import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";

import { site } from "../content/site";
import manifest from "../src/app/manifest";
import robots from "../src/app/robots";
import sitemap from "../src/app/sitemap";
import { readMdxCollection } from "../src/lib/content/mdx";
import { getProducts } from "../src/lib/content/products";
import { insightSchema, pressSchema } from "../src/lib/content/schemas";
import {
  canonicalUrl,
  createMetadata,
  faqPageJsonLd,
  organizationJsonLd,
  productJsonLd,
  serializeJsonLd,
} from "../src/lib/seo";
import { buildSitemap } from "../src/lib/sitemap";

test("sitemap uses discovered products and supports discovered editorial content", async () => {
  const products = await getProducts();
  const insights = await readMdxCollection(
    path.join(process.cwd(), "tests/fixtures/insights"),
    insightSchema,
  );
  const press = await readMdxCollection(
    path.join(process.cwd(), "tests/fixtures/press"),
    pressSchema,
  );
  const fixtureUrls = buildSitemap({ products, insights, press }).map(
    (entry) => entry.url,
  );
  const actualUrls = (await sitemap()).map((entry) => entry.url);
  assert.ok(actualUrls.includes(site.website + "/"));
  for (const product of products) {
    assert.ok(
      actualUrls.includes(`${site.website}/products/${product.data.slug}`),
    );
  }
  assert.ok(fixtureUrls.includes(`${site.website}/insights/sample-insight`));
  assert.ok(fixtureUrls.includes(`${site.website}/press/sample-release`));
  assert.equal(new Set(actualUrls).size, actualUrls.length);
});

test("product and FAQ structured data reflect supplied content only", async () => {
  const product = (await getProducts())[0].data;
  const data = productJsonLd(product);
  assert.equal(data.name, product.name);
  assert.equal(data.url, `${site.website}/products/${product.slug}`);
  assert.equal(data.brand.name, site.legalName);
  assert.equal("offers" in data, false);
  assert.equal("image" in data, product.heroImage !== null);
  assert.equal(faqPageJsonLd([]), null);
  const faq = faqPageJsonLd([{ question: "Why?", answer: "</script>Answer" }]);
  assert.ok(faq);
  assert.equal(faq.mainEntity[0].acceptedAnswer.text, "</script>Answer");
  assert.ok(!serializeJsonLd(faq).includes("<"));

  const imageProduct = { ...product, heroImage: "/product-image.png" };
  assert.equal(
    productJsonLd(imageProduct).image,
    `${site.website}/product-image.png`,
  );
  const metadata = createMetadata({
    path: `/products/${product.slug}`,
    title: product.name,
    description: product.shortDescription,
    image: { src: "/product-image.png", alt: "Product image" },
  });
  assert.equal(
    metadata.alternates?.canonical,
    `${site.website}/products/${product.slug}`,
  );
  assert.deepEqual(metadata.openGraph?.images, [
    { url: `${site.website}/product-image.png`, alt: "Product image" },
  ]);
});

test("metadata, robots and manifest use the corporate origin", () => {
  const metadata = createMetadata({ path: "/about", title: "About" });
  assert.equal(metadata.alternates?.canonical, `${site.website}/about`);
  assert.equal(metadata.openGraph?.url, `${site.website}/about`);
  assert.ok(metadata.twitter && "card" in metadata.twitter);
  assert.equal(metadata.twitter.card, "summary_large_image");
  assert.equal(robots().sitemap, `${site.website}/sitemap.xml`);
  assert.equal(manifest().icons?.[0].src, site.logo.src);
  assert.throws(() => canonicalUrl("//example.com"));
  assert.throws(() => canonicalUrl("/about?tracking=1"));
});

test("organization schema contains only supplied identity and safely serializes text", () => {
  const organization = organizationJsonLd();
  assert.equal(organization.name, site.legalName);
  assert.equal(organization.logo, `${site.website}${site.logo.src}`);
  assert.equal(organization.contactPoint.email, site.contact.email);
  assert.deepEqual(
    organization.sameAs,
    site.socialLinks.map((link) => link.url),
  );
  const json = serializeJsonLd({ text: "</script><script>bad()</script>" });
  assert.ok(!json.includes("<"));
  assert.equal(JSON.parse(json).text, "</script><script>bad()</script>");
});
