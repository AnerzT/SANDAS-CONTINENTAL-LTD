import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";

import { founder } from "../content/founder";
import { FounderPageContent } from "../src/features/founder/components/founder-page-content";
import { founderSchema } from "../src/lib/content/schemas";

test("founder page renders the supplied provisional founder content", () => {
  const record = founderSchema.parse(founder);
  const html = renderToStaticMarkup(
    <FounderPageContent founder={record} />,
  ).replaceAll("&#x27;", "'");
  assert.ok(html.includes(record.shortBio));
  assert.ok(html.includes(record.longBio));
  assert.ok(html.includes(record.quote));
  assert.match(html, /Provisional founder content/);
  assert.ok(record.portraitImageAlt && html.includes(record.portraitImageAlt));
  assert.match(html, /Background film not supplied/);
  assert.match(html, /href="\/about"/);
  assert.doesNotMatch(html, /Press mentions/);
  assert.doesNotMatch(html, /\b(education|university|bachelor|master)\b/i);
  assert.doesNotMatch(html, /r[ée]sum[ée]/i);
  assert.doesNotMatch(html, /<time\b/);
});

test("founder page uses supplied identity, portrait, journey and press content", () => {
  const record = founderSchema.parse(founder);
  const verified = founderSchema.parse({
    ...record,
    status: "verified",
    name: "Test Founder",
    title: "Test Title",
    shortBio: "Verified test bio.",
    longBio: "Verified test essay.",
    portraitImage: "/test-portrait.png",
    portraitImageAlt: "Test portrait",
    quote: "Test quotation for the page.",
    quoteAttribution: "Test Founder",
    journey: [
      {
        date: "2025-01-02",
        title: "Test journey",
        description: "Test description",
        status: "verified",
      },
    ],
    principles: [
      {
        title: "Test principle",
        description: "Test principle description",
        status: "verified",
      },
    ],
    inHisOwnWords: [
      {
        title: "Test words",
        text: "Test first-person content.",
        status: "verified",
      },
    ],
    pressMentions: [
      {
        title: "Test article",
        publication: "Test publication",
        url: "https://example.com/article",
      },
    ],
  });
  const html = renderToStaticMarkup(<FounderPageContent founder={verified} />);
  assert.match(html, /<h1[^>]*>Test Founder<\/h1>/);
  assert.match(html, /Test Title/);
  assert.match(html, /alt="Test portrait"/);
  assert.match(html, /dateTime="2025-01-02"/);
  assert.match(html, /Test principle description/);
  assert.match(html, /Test first-person content/);
  assert.match(html, /href="https:\/\/example.com\/article"/);
  assert.match(html, /class="sr-only">Test quotation for the page\./);
  assert.match(html, /aria-hidden="true" class="whitespace-pre-wrap"/);
  assert.doesNotMatch(html, /Provisional founder content/);
});
