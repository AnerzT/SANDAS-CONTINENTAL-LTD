import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";

import { site } from "../content/site";
import { SiteHeader } from "../src/components/shell/site-header";

test("the home link displays the configured logo with an accessible name", () => {
  const html = renderToStaticMarkup(<SiteHeader />);
  assert.ok(html.includes(site.logo.src));
  assert.match(html, /aria-label="Sandas Continental home"/);
  assert.match(html, /<img[^>]*alt=""/);
});
