import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";

import ContactPage from "../src/app/contact/page";

test("contact page separates corporate and FuelIQ NG channels", () => {
  const html = renderToStaticMarkup(<ContactPage />);
  assert.match(html, /Corporate &amp; Legal/);
  assert.match(html, /FuelIQ NG Support/);
  assert.match(html, /mailto:sandascontinental@gmail\.com/);
  assert.match(html, /mailto:support@fueliq\.ng/);
  assert.match(html, /mailto:sales@fueliq\.ng/);
  assert.match(html, /mailto:press@fueliq\.ng/);
  assert.match(html, /tel:08034632200/);
  assert.match(html, /https:\/\/fueliq\.ng/);
  assert.match(html, /name="category"/);
  assert.match(html, /value="fueliq-support"/);
  assert.match(html, /<input[^>]*id="contact-website"[^>]*tabindex="-1"/i);
});
