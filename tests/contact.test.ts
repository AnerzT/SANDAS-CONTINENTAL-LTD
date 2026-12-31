import assert from "node:assert/strict";
import test from "node:test";

import { site } from "../content/site";
import {
  contactSchema,
  type ContactInquiry,
} from "../src/features/contact/lib/contact";
import { handleContact } from "../src/features/contact/lib/handle-contact";
import { checkContactRateLimit } from "../src/features/contact/lib/rate-limit";
import { contactMessage } from "../src/features/contact/lib/send-contact";
import { SmtpConfigurationError } from "../src/lib/server/smtp";

const inquiry = {
  name: "  Example Name ",
  email: "sender@example.com",
  company: "",
  category: "partnerships",
  message: "We would like to discuss a partnership.",
  website: "",
};

function request(body: string, type = "application/json") {
  return new Request("https://example.test/api/contact", {
    method: "POST",
    headers: { "content-type": type },
    body,
  });
}

test("valid corporate messages use the server-controlled recipient", async () => {
  const parsed = contactSchema.parse(inquiry);
  const mail = contactMessage(parsed, "sender@example.com");
  assert.equal(mail.to, site.contact.email);
  assert.equal(mail.replyTo, inquiry.email);
  assert.equal(mail.subject, "Corporate Contact: Partnerships");
  let received: ContactInquiry | undefined;
  const response = await handleContact(request(JSON.stringify(inquiry)), {
    checkRateLimit: async () => ({ allowed: true, reset: Date.now() + 1000 }),
    sendContact: async (value) => {
      received = value;
    },
  });
  assert.equal(response.status, 200);
  assert.deepEqual(received, parsed);
});

test("honeypot, product support, invalid data and recipient overrides never send", async () => {
  let sent = false;
  const dependencies = {
    checkRateLimit: async () => ({ allowed: true, reset: Date.now() + 1000 }),
    sendContact: async () => {
      sent = true;
    },
  };
  for (const [body, contentType, status] of [
    [JSON.stringify({ ...inquiry, website: "spam" }), "application/json", 400],
    [
      JSON.stringify({ ...inquiry, category: "fueliq-support" }),
      "application/json",
      400,
    ],
    [
      JSON.stringify({ ...inquiry, to: "other@example.com" }),
      "application/json",
      400,
    ],
    [
      JSON.stringify({ ...inquiry, name: "Name\r\nBcc: other@example.com" }),
      "application/json",
      400,
    ],
    [JSON.stringify({ ...inquiry, email: "invalid" }), "application/json", 400],
    ["{", "application/json", 400],
    ["x".repeat(33 * 1024), "application/json", 413],
    ["name=example", "application/x-www-form-urlencoded", 415],
  ] as const) {
    assert.equal(
      (await handleContact(request(body, contentType), dependencies)).status,
      status,
    );
  }
  assert.equal(sent, false);
});

test("rate limiting and delivery failures fail closed", async () => {
  let sent = false;
  const sendContact = async () => {
    sent = true;
  };
  const limited = await handleContact(request(JSON.stringify(inquiry)), {
    checkRateLimit: async () => ({
      allowed: false,
      reset: Date.now() + 60_000,
    }),
    sendContact,
  });
  assert.equal(limited.status, 429);
  assert.ok(Number(limited.headers.get("retry-after")) > 0);
  const unavailable = await handleContact(request(JSON.stringify(inquiry)), {
    checkRateLimit: async () => {
      throw new Error("offline");
    },
    sendContact,
  });
  assert.equal(unavailable.status, 503);
  assert.equal(sent, false);

  const missingSmtp = await handleContact(request(JSON.stringify(inquiry)), {
    checkRateLimit: async () => ({ allowed: true, reset: Date.now() + 1000 }),
    sendContact: async () => {
      throw new SmtpConfigurationError();
    },
  });
  assert.equal(missingSmtp.status, 503);
  const smtpError = await handleContact(request(JSON.stringify(inquiry)), {
    checkRateLimit: async () => ({ allowed: true, reset: Date.now() + 1000 }),
    sendContact: async () => {
      throw new Error("mail error");
    },
  });
  assert.equal(smtpError.status, 502);
  assert.match((await smtpError.json()).error, /could not confirm delivery/i);
});

test("shared limiter enforces five attempts across independent instances without exposing IPs", async () => {
  const names = [
    "VERCEL",
    "VERCEL_ENV",
    "UPSTASH_REDIS_REST_URL",
    "UPSTASH_REDIS_REST_TOKEN",
    "CONTACT_RATE_LIMIT_SECRET",
  ] as const;
  const oldValues = names.map((name) => process.env[name]);
  const originalFetch = globalThis.fetch;
  const counts = new Map<string, number>();
  const commands: unknown[][] = [];
  process.env.VERCEL = "1";
  process.env.VERCEL_ENV = "preview";
  process.env.UPSTASH_REDIS_REST_URL = "https://redis.example.test";
  process.env.UPSTASH_REDIS_REST_TOKEN = "test-token";
  process.env.CONTACT_RATE_LIMIT_SECRET = "x".repeat(32);
  globalThis.fetch = async (_url, options) => {
    const body = JSON.parse(String(options?.body)) as unknown[][];
    const command = body[0];
    commands.push(command);
    const key = String(command[3]);
    const limit = Number(command[5]);
    const count = counts.get(key) ?? 0;
    if (count < limit) counts.set(key, count + 1);
    return Response.json([
      { result: [count < limit ? limit - count - 1 : -1, limit] },
    ]);
  };
  try {
    const ipRequest = (ip: string) =>
      new Request("https://example.test", {
        headers: { "x-vercel-forwarded-for": ip },
      });
    for (let attempt = 0; attempt < 5; attempt++) {
      assert.equal(
        (await checkContactRateLimit(ipRequest("198.51.100.10"))).allowed,
        true,
      );
    }
    assert.equal(
      (await checkContactRateLimit(ipRequest("::ffff:198.51.100.10"))).allowed,
      false,
    );
    assert.equal(
      (await checkContactRateLimit(ipRequest("198.51.100.11"))).allowed,
      true,
    );
    assert.ok(
      commands.every(
        (command) => Number(command[5]) === 5 && Number(command[7]) === 900_000,
      ),
    );
    assert.ok(
      commands.every(
        (command) => !JSON.stringify(command).includes("198.51.100."),
      ),
    );
    await assert.rejects(
      checkContactRateLimit(new Request("https://example.test")),
    );
    process.env.VERCEL = "0";
    await assert.rejects(checkContactRateLimit(ipRequest("198.51.100.10")));
    process.env.VERCEL = "1";
    globalThis.fetch = async () => {
      throw new Error("offline");
    };
    await assert.rejects(checkContactRateLimit(ipRequest("198.51.100.12")));
  } finally {
    globalThis.fetch = originalFetch;
    names.forEach((name, index) => {
      if (oldValues[index] === undefined) delete process.env[name];
      else process.env[name] = oldValues[index];
    });
  }
});
