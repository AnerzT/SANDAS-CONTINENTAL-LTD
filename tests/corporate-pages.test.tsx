import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";

import ImpactPage from "../src/app/impact/page";
import LifePage from "../src/app/life/page";
import { InvestorInquiryForm } from "../src/features/investors/components/inquiry-form";

test("life and impact pages present honest editorial content", () => {
  const life = renderToStaticMarkup(<LifePage />);
  assert.match(life, /Photography placeholder/);
  assert.match(life, /Company photography has not yet been supplied/);
  assert.match(life, /href="\/careers"/);
  const impact = renderToStaticMarkup(<ImpactPage />);
  assert.match(impact, /not measured outcomes/);
  assert.match(impact, /not yet live/);
});

test("investor form presents labelled fields and direct-email fallback", () => {
  const html = renderToStaticMarkup(
    <InvestorInquiryForm contactEmail="corporate@example.com" />,
  );
  assert.match(html, /name="name"/);
  assert.match(html, /name="email"/);
  assert.match(html, /name="organization"/);
  assert.match(html, /name="message"/);
  assert.match(html, /method="post"/);
  assert.match(
    html,
    /mailto:corporate@example\.com\?subject=Investor%20Inquiry/,
  );
});
