import assert from "node:assert/strict";
import test from "node:test";

import { site } from "../content/site";
import { handleInvestorInquiry } from "../src/features/investors/lib/handle-inquiry";
import { investorInquirySchema } from "../src/features/investors/lib/inquiry";
import {
  investorMessage,
  sendInvestorInquiry,
  SmtpConfigurationError,
} from "../src/features/investors/lib/smtp";

const inquiry = {
  name: "  Example Investor  ",
  email: "investor@example.com",
  organization: "Example Organization",
  role: "",
  message: "I would like to discuss the portfolio.",
};

function request(body: string, contentType = "application/json") {
  return new Request("https://example.com/api/investor-inquiries", {
    method: "POST",
    headers: { "content-type": contentType },
    body,
  });
}

test("valid inquiries use the fixed corporate recipient and subject", async () => {
  const parsed = investorInquirySchema.parse(inquiry);
  const mail = investorMessage(parsed, "sender@example.com");
  assert.equal(mail.to, site.contact.email);
  assert.equal(mail.from, "sender@example.com");
  assert.equal(mail.replyTo, inquiry.email);
  assert.equal(mail.subject, "Investor Inquiry");
  assert.match(mail.text, /Name: Example Investor/);
  assert.match(mail.text, /Role: Not provided/);

  let received: unknown;
  const response = await handleInvestorInquiry(
    request(JSON.stringify(inquiry)),
    async (data) => {
      received = data;
    },
  );
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.deepEqual(received, parsed);
});

test("invalid, oversized and header-injection inputs never reach delivery", async () => {
  let sent = false;
  const send = async () => {
    sent = true;
  };
  for (const [body, contentType, status] of [
    [JSON.stringify({ ...inquiry, email: "invalid" }), "application/json", 400],
    [
      JSON.stringify({ ...inquiry, name: "Name\r\nBcc: other@example.com" }),
      "application/json",
      400,
    ],
    [
      JSON.stringify({ ...inquiry, to: "other@example.com" }),
      "application/json",
      400,
    ],
    ["{", "application/json", 400],
    ["x".repeat(33 * 1024), "application/json", 413],
    ["name=example", "application/x-www-form-urlencoded", 415],
  ] as const) {
    const response = await handleInvestorInquiry(
      request(body, contentType),
      send,
    );
    assert.equal(response.status, status);
  }
  assert.equal(sent, false);
});

test("missing configuration and delivery failures are reported without success", async () => {
  const originalHost = process.env.SMTP_HOST;
  delete process.env.SMTP_HOST;
  try {
    await assert.rejects(
      sendInvestorInquiry(investorInquirySchema.parse(inquiry)),
      SmtpConfigurationError,
    );
  } finally {
    if (originalHost === undefined) delete process.env.SMTP_HOST;
    else process.env.SMTP_HOST = originalHost;
  }
  const unavailable = await handleInvestorInquiry(
    request(JSON.stringify(inquiry)),
    async () => {
      throw new SmtpConfigurationError();
    },
  );
  assert.equal(unavailable.status, 503);
  const failure = await handleInvestorInquiry(
    request(JSON.stringify(inquiry)),
    async () => {
      throw new Error("SMTP failure");
    },
  );
  assert.equal(failure.status, 502);
  assert.match((await failure.json()).error, /could not confirm delivery/i);
});
