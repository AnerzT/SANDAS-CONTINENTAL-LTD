import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";

import { site } from "../content/site";
import { founder } from "../content/founder";
import manifest from "../src/app/manifest";
import robots from "../src/app/robots";
import sitemap from "../src/app/sitemap";
import { readMdxCollection } from "../src/lib/content/mdx";
import { getProducts } from "../src/lib/content/products";
import {
  founderSchema,
  insightSchema,
  pressSchema,
} from "../src/lib/content/schemas";
import {
  canonicalUrl,
  createMetadata,
  faqPageJsonLd,
  founderPersonJsonLd,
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
  for (const route of ["/life", "/impact", "/investors"]) {
    assert.ok(actualUrls.includes(site.website + route));
  }
  for (const product of products) {
    assert.ok(
      actualUrls.includes(`${site.website}/products/${product.data.slug}`),
    );
  }
  assert.ok(fixtureUrls.includes(`${site.website}/insights/sample-insight`));
  assert.ok(fixtureUrls.includes(`${site.website}/press/sample-release`));
  assert.equal(new Set(actualUrls).size, actualUrls.length);
});

test("founder Person data requires verified identity and only includes supplied details", () => {
  const record = founderSchema.parse(founder);
  assert.equal(founderPersonJsonLd(record), null);
  assert.equal(founderPersonJsonLd({ ...record, name: "Test Name" }), null);
  assert.equal(
    founderPersonJsonLd({ ...record, status: "verified", name: null }),
    null,
  );
  const person = founderPersonJsonLd({
    ...record,
    status: "verified",
    name: "Test Name",
    title: "Test Title",
    portraitImage: "/portrait.png",
    socialLinks: [{ label: "Test", url: "https://example.com/profile" }],
  });
  assert.deepEqual(person, {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Test Name",
    url: `${site.website}/founder`,
    jobTitle: "Test Title",
    image: `${site.website}/portrait.png`,
    sameAs: ["https://example.com/profile"],
  });
  const minimal = founderPersonJsonLd({
    ...record,
    status: "verified",
    name: "Test Name",
    title: null,
    portraitImage: null,
    socialLinks: [],
  });
  assert.ok(minimal);
  assert.equal("jobTitle" in minimal, false);
  assert.equal("image" in minimal, false);
  assert.equal("sameAs" in minimal, false);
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
  assert.deepEqual(manifest().icons?.[0], {
    src: site.logo.src,
    sizes: "any",
    type: "image/svg+xml",
  });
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
