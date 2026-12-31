import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";

import { WhatsAppButton } from "../src/components/shell/whatsapp-button";

test("floating contact trigger is an accessible, initially closed icon button", () => {
  const html = renderToStaticMarkup(
    <WhatsAppButton
      phone="08034632200"
      whatsappUrl="https://wa.me/2348034632200"
    />,
  );
  assert.match(html, /aria-label="Contact us by phone or WhatsApp"/);
  assert.match(html, /aria-expanded="false"/);
  assert.doesNotMatch(html, />Chat on WhatsApp</);
});
