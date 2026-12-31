import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { brand } from "../content/brand";
import { faq } from "../content/faq";
import { founder } from "../content/founder";
import { site } from "../content/site";
import { timeline } from "../content/timeline";
import { parseMdx, readMdxCollection } from "../src/lib/content/mdx";
import { getProductBySlug, getProducts } from "../src/lib/content/products";
import { renderSafeMdx } from "../src/lib/content/render-mdx";
import { getTeam } from "../src/lib/content/team";
import {
  brandSchema,
  faqSchema,
  founderSchema,
  productSchema,
  siteSchema,
  teamSchema,
  timelineSchema,
} from "../src/lib/content/schemas";

test("existing structured content conforms to its schemas", () => {
  siteSchema.parse(site);
  founderSchema.parse(founder);
  brandSchema.parse(brand);
  faq.forEach((entry) => faqSchema.parse(entry));
  timeline.forEach((entry) => timelineSchema.parse(entry));
});

test("both products are discovered, validated and sorted by featured status", async () => {
  const products = await getProducts();
  const fuelIq = products.find(({ data }) => data.slug === "fueliq-ng");
  const example = products.find(({ data }) => data.slug === "example-product");
  assert.ok(fuelIq);
  assert.ok(example);
  assert.equal(fuelIq.data.status, site.flagship.status);
  assert.equal(fuelIq.data.featured, true);
  assert.equal(fuelIq.data.slug, site.flagship.slug);
  assert.equal(fuelIq.data.name, site.flagship.name);
  assert.equal(fuelIq.data.externalUrl, site.flagship.website);
  assert.deepEqual(
    fuelIq.data.keyFeatures.map((feature) => feature.title),
    [
      "Live downstream market intelligence",
      "Facility and depot discovery",
      "Crude and foreign exchange benchmarks",
      "Refinery and vessel intelligence",
    ],
  );
  assert.equal(example.data.status, "coming_soon");
  assert.ok(products.indexOf(fuelIq) < products.indexOf(example));
  assert.ok(
    products.every(
      ({ data }, index) =>
        !data.featured ||
        products.slice(0, index).every((entry) => entry.data.featured),
    ),
  );
  assert.match(
    example.body,
    /<!-- This is a placeholder demonstrating how to add a new\nproduct\. Delete or replace with a real product\. -->/,
  );
  assert.equal((await getProductBySlug("fueliq-ng"))?.data.slug, "fueliq-ng");
  assert.equal(await getProductBySlug("missing-product"), undefined);
  await assert.rejects(getProductBySlug("../fueliq-ng"));
});

test("frontmatter errors identify the file and failing field", async () => {
  const filename = path.join(process.cwd(), "content/products/fueliq-ng.mdx");
  const source = await readFile(filename, "utf8");
  assert.throws(
    () =>
      parseMdx(
        source.replace("status: coming_soon", "status: invalid"),
        productSchema,
        "bad.mdx",
      ),
    /bad\.mdx: status:/,
  );
  assert.throws(
    () => parseMdx("---js\nx\n---\n", productSchema, "unsafe.mdx"),
    /unsafe\.mdx: Missing/,
  );
  assert.throws(
    () =>
      parseMdx(
        source.replace("featured: true", "featured: true\nfeatured: false"),
        productSchema,
        "duplicate.mdx",
      ),
    /duplicate\.mdx:.*unique/i,
  );
  await assert.rejects(
    readMdxCollection(path.join(process.cwd(), "content/products"), teamSchema),
    (error: Error) =>
      error.message.includes("example-product.mdx") &&
      error.message.includes("fueliq-ng.mdx"),
  );
});

test("team discovery validates populated and empty collections", async () => {
  const team = await readMdxCollection(
    path.join(process.cwd(), "tests/fixtures/team"),
    teamSchema,
  );
  assert.equal(team.length, 1);
  assert.equal(team[0].data.name, "Example Leader");
  assert.deepEqual(
    await getTeam(),
    await readMdxCollection(
      path.join(process.cwd(), "content/team"),
      teamSchema,
    ),
  );
  assert.deepEqual(
    await readMdxCollection(
      path.join(process.cwd(), "tests/fixtures/empty-team"),
      teamSchema,
    ),
    [],
  );
});

test("rendering keeps Markdown while never executing MDX or unsafe HTML", async () => {
  const html = await renderSafeMdx(
    '# Heading\n\n[Unsafe](javascript:alert(1))\n\n<script>globalThis.compromised = true</script>\n\n<img src="x" onerror="alert(1)">\n\n{globalThis.compromised = true}\n\nexport const x = 1',
  );
  assert.match(html, /<h1>Heading<\/h1>/);
  assert.doesNotMatch(html, /<script|onerror|href="javascript:|<img/i);
  assert.match(html, /globalThis\.compromised/);
  assert.equal("compromised" in globalThis, false);
});
