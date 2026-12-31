import assert from "node:assert/strict";
import test from "node:test";

import type { ComplianceBadge } from "../content/site";
import { getVerifiedRc } from "../src/lib/company";
import { getWhatsAppUrl } from "../src/lib/whatsapp";

test("WhatsApp link uses the corporate number and inquiry message", () => {
  const url = new URL(getWhatsAppUrl());
  assert.equal(url.origin + url.pathname, "https://wa.me/2348034632200");
  assert.equal(
    url.searchParams.get("text"),
    "Hello Sandas Continental Ltd, I have an inquiry about...",
  );
  assert.equal(
    new URL(getWhatsAppUrl("Hello & thank you")).searchParams.get("text"),
    "Hello & thank you",
  );
});

test("RC is shown only when the company registration is verified", () => {
  const informational: ComplianceBadge = {
    id: "company-registration",
    label: "Company registration",
    status: "informational",
    description: "Not verified",
  };
  const verified: ComplianceBadge = {
    id: "company-registration",
    label: "Company registration",
    status: "verified",
    description: "Verified",
    evidenceUrl: "https://example.com/evidence",
  };
  assert.equal(getVerifiedRc("12345", [informational]), null);
  assert.equal(getVerifiedRc(null, [verified]), null);
  assert.equal(
    getVerifiedRc("12345", [{ ...verified, id: "tax-identification" }]),
    null,
  );
  assert.equal(getVerifiedRc("12345", [verified]), "12345");
});
