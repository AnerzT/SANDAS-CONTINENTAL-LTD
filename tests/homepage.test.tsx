import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";

import { site } from "../content/site";
import {
  ComplianceBadges,
  InsightsSection,
} from "../src/features/home/components/company-sections";
import {
  FlagshipSection,
  ProductsSection,
} from "../src/features/home/components/product-sections";
import type { Insight, Product } from "../src/lib/content/schemas";

const product: Product = {
  slug: site.flagship.slug,
  name: site.flagship.name,
  tagline: "A test product",
  shortDescription: "A product in development",
  longDescription: "A product being developed for the market.",
  category: "Energy",
  status: "coming_soon",
  heroImage: null,
  logoImage: null,
  accentColor: "#4FC194",
  externalUrl: site.flagship.website,
  keyFeatures: [{ title: "Test feature", description: "Planned capability." }],
  launchDate: null,
  featured: true,
  screenshots: [],
  changelog: [],
  faq: [],
};

test("product cards render the supplied order, links and accurate statuses", () => {
  const html = renderToStaticMarkup(
    <ProductsSection
      products={[
        product,
        {
          ...product,
          slug: "another-product",
          name: "Another product",
          status: "live",
        },
        {
          ...product,
          slug: "developing-product",
          name: "Developing product",
          status: "in_development",
        },
      ]}
    />,
  );
  assert.ok(html.indexOf("FuelIQ NG") < html.indexOf("Another product"));
  assert.match(html, /href="\/products\/fueliq-ng"/);
  assert.match(html, /href="\/products\/another-product"/);
  assert.match(html, /Coming soon/);
  assert.match(html, /Available/);
  assert.match(html, /In development/);
});

test("compliance badges distinguish pending, informational and verified evidence", () => {
  const html = renderToStaticMarkup(
    <ComplianceBadges
      badges={[
        {
          id: "pending",
          label: "Pending item",
          status: "pending",
          description: "Awaiting review.",
        },
        {
          id: "info",
          label: "Informational item",
          status: "informational",
          description: "Not supplied.",
        },
        {
          id: "verified",
          label: "Verified item",
          status: "verified",
          description: "Evidence provided.",
          evidenceUrl: "https://example.com/evidence",
        },
      ]}
    />,
  );
  assert.match(html, />pending</);
  assert.match(html, />informational</);
  assert.match(html, />verified</);
  assert.equal((html.match(/View evidence/g) ?? []).length, 1);
  assert.match(html, /href="https:\/\/example.com\/evidence"/);
});

test("flagship displays supplied capabilities and only supplied screenshots", () => {
  const html = renderToStaticMarkup(<FlagshipSection product={product} />);
  assert.ok(html.includes(site.flagship.website));
  assert.match(html, /Test feature/);
  assert.match(html, /Product imagery coming soon/);

  const withScreenshot = renderToStaticMarkup(
    <FlagshipSection
      product={{
        ...product,
        screenshots: [{ src: "/example.png", alt: "Example product screen" }],
      }}
    />,
  );
  assert.match(withScreenshot, /src="\/example.png"/);
  assert.match(withScreenshot, /alt="Example product screen"/);
  assert.doesNotMatch(withScreenshot, /Product imagery coming soon/);
});

test("insights are hidden when empty and show up to three newest entries", () => {
  assert.equal(renderToStaticMarkup(<InsightsSection insights={[]} />), "");
  const insight = (slug: string, publishedAt: string): Insight => ({
    slug,
    title: slug,
    excerpt: "Example excerpt",
    publishedAt,
    author: null,
    coverImage: null,
    tags: [],
  });
  const html = renderToStaticMarkup(
    <InsightsSection
      insights={[
        insight("oldest", "2024-01-01"),
        insight("newest", "2025-03-01"),
        insight("second", "2025-02-01"),
        insight("third", "2025-01-01"),
      ]}
    />,
  );
  assert.ok(
    html.indexOf("/insights/newest") < html.indexOf("/insights/second"),
  );
  assert.ok(html.indexOf("/insights/second") < html.indexOf("/insights/third"));
  assert.ok(!html.includes("/insights/oldest"));
});
