import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";

import { brand } from "../content/brand";
import { founder } from "../content/founder";
import { site } from "../content/site";
import { timeline } from "../content/timeline";
import {
  generateStaticParams,
  default as PlaceholderPage,
} from "../src/app/[section]/page";
import { AboutContent } from "../src/features/about/components/about-content";
import {
  brandSchema,
  founderSchema,
  siteSchema,
  teamSchema,
  timelineSchema,
} from "../src/lib/content/schemas";

const props = {
  site: siteSchema.parse(site),
  brand: brandSchema.parse(brand),
  founder: founderSchema.parse(founder),
  timeline: timeline.map((entry) => timelineSchema.parse(entry)),
};

test("about presents provisional details and a founder-led empty team", () => {
  const pendingSite = siteSchema.parse({
    ...site,
    registration: {
      ...site.registration,
      rc: "RC-PENDING",
      tin: "TIN-PENDING",
      incorporatedOn: "2026-03-18",
    },
  });
  const html = renderToStaticMarkup(
    <AboutContent {...props} site={pendingSite} team={[]} />,
  );
  assert.match(html, /founder-led/);
  assert.match(html, /Provisional founder profile/);
  assert.match(html, /18 March 2026/);
  assert.match(html, /Independent registry verification is pending/i);
  assert.doesNotMatch(html, /RC-PENDING/);
  assert.doesNotMatch(html, /TIN-PENDING/);
  assert.match(html, /Tax identification number/);
  assert.match(html, /href="\/careers"/);
  assert.match(html, /href="\/life"/);
});

test("careers resolves as a placeholder without capturing dedicated pages", async () => {
  const params = generateStaticParams();
  assert.ok(params.some(({ section }) => section === "careers"));
  for (const section of ["about", "life", "impact", "investors", "contact"]) {
    assert.ok(!params.some((entry) => entry.section === section));
  }
  const page = await PlaceholderPage({
    params: Promise.resolve({ section: "careers" }),
  });
  assert.match(renderToStaticMarkup(page), /Careers/);
  await assert.rejects(
    PlaceholderPage({ params: Promise.resolve({ section: "not-a-page" }) }),
  );
});

test("about displays supplied leadership and only verified registration numbers", () => {
  const team = [
    teamSchema.parse({
      slug: "example-leader",
      name: "Example Leader",
      title: "Example Title",
      bio: "Example biography.",
      portraitImage: null,
      portraitImageAlt: null,
      socialLinks: [],
    }),
  ];
  const verifiedSite = siteSchema.parse({
    ...site,
    registration: { ...site.registration, rc: "RC-123", tin: "TIN-456" },
    complianceBadges: [
      {
        id: "company-registration",
        label: "Company registration",
        status: "verified",
        description: "Confirmed.",
        evidenceUrl: "https://example.com/registration",
      },
      {
        id: "tax-identification",
        label: "Tax identification",
        status: "verified",
        description: "Confirmed.",
        evidenceUrl: "https://example.com/tax",
      },
    ],
  });
  const html = renderToStaticMarkup(
    <AboutContent {...props} site={verifiedSite} team={team} />,
  );
  assert.match(html, /Example Leader/);
  assert.match(html, /Example biography/);
  assert.doesNotMatch(html, /Additional leadership profiles will appear/);
  assert.match(html, /RC-123/);
  assert.match(html, /TIN-456/);
  assert.match(html, /https:\/\/example.com\/registration/);
});
