import assert from "node:assert/strict";
import test from "node:test";

import { marketPulseFallback } from "../content/market-pulse";
import { site } from "../content/site";
import {
  MARKET_FRESHNESS_MS,
  MARKET_REVALIDATE_SECONDS,
  getFuelIqApiUrl,
  getMarketPulse,
  loadMarketPulse,
} from "../src/features/market-pulse/lib/market-data";
import {
  formatMarketChange,
  formatMarketTime,
  formatMarketValue,
} from "../src/features/market-pulse/lib/format";

const now = Date.parse("2026-12-31T12:00:00Z");

function validPayload() {
  const data = structuredClone(marketPulseFallback);
  for (const quote of Object.values(data)) {
    quote.value = 123.45;
    quote.asOf = new Date(now - 5 * 60 * 1000).toISOString();
    quote.source = "Example source";
    quote.changePercent = 1.25;
  }
  data.wti.changePercent = -2.5;
  return data;
}

function response(data: unknown, status = 200): typeof fetch {
  return async () =>
    new Response(JSON.stringify(data), {
      status,
      headers: { "content-type": "application/json" },
    });
}

test("valid responses are revalidated every fifteen minutes and retain supplied changes", async () => {
  let revalidate: number | false | undefined;
  const request: typeof fetch = async (_url, init) => {
    revalidate = init?.next?.revalidate;
    assert.ok(init?.signal);
    return new Response(JSON.stringify(validPayload()), { status: 200 });
  };
  const result = await loadMarketPulse(
    "https://example.com/data",
    request,
    now,
  );
  assert.equal(revalidate, MARKET_REVALIDATE_SECONDS);
  assert.equal(result.usedFallback, false);
  assert.equal(result.quotes.length, 6);
  assert.equal(result.quotes[0].freshness, "fresh");
  assert.equal(result.quotes[0].changePercent, 1.25);
  assert.equal(result.quotes[1].changePercent, -2.5);
});

test("missing and unavailable instruments use fallback without discarding valid quotes", async () => {
  const data = validPayload();
  data.wti.value = null;
  data.wti.asOf = null;
  data.wti.source = null;
  data.wti.changePercent = null;
  const payload = Object.fromEntries(
    Object.entries(data).filter(([key]) => key !== "brent"),
  );
  const result = await loadMarketPulse(
    "https://example.com/data",
    response(payload),
    now,
  );
  assert.equal(result.usedFallback, true);
  assert.equal(result.quotes[0].value, null);
  assert.equal(result.quotes[1].value, null);
  assert.equal(result.quotes[2].value, 123.45);
  assert.equal(result.quotes[0].freshness, "unavailable");
});

test("invalid data, HTTP failures and request timeouts use the static fallback", async () => {
  const invalid = validPayload();
  invalid.brent.unit = "unknown";
  const future = validPayload();
  future.brent.asOf = new Date(now + 2 * 60 * 1000).toISOString();
  const valid = validPayload();
  const malformed = {
    ...valid,
    brent: { ...valid.brent, value: "not-a-price" },
  };
  const timeout: typeof fetch = async () => {
    throw new DOMException("Timed out", "TimeoutError");
  };
  for (const request of [
    response(invalid),
    response(future),
    response(malformed),
    response({}, 503),
    timeout,
  ]) {
    const result = await loadMarketPulse(
      "https://example.com/data",
      request,
      now,
    );
    assert.ok(result.usedFallback);
    assert.ok(
      result.quotes.every(
        (quote) => quote.value === null && quote.asOf === null,
      ),
    );
  }
});

test("freshness and display formatting preserve unavailable values", async () => {
  const data = validPayload();
  data.brent.asOf = new Date(now - MARKET_FRESHNESS_MS - 1).toISOString();
  const result = await loadMarketPulse(
    "https://example.com/data",
    response(data),
    now,
  );
  assert.equal(result.quotes[0].freshness, "stale");
  assert.equal(formatMarketValue("brent", null), "Unavailable");
  assert.equal(formatMarketChange(1.25), "+1.25%");
  assert.equal(formatMarketChange(-2.5), "-2.50%");
  assert.match(formatMarketTime("2026-12-31T12:00:00Z"), /12:00 UTC$/);
});

test("server URL takes precedence over the public compatibility fallback", (t) => {
  const oldServer = process.env.FUELIQ_API_URL;
  const oldPublic = process.env.NEXT_PUBLIC_FUELIQ_API_URL;
  t.after(() => {
    if (oldServer === undefined) delete process.env.FUELIQ_API_URL;
    else process.env.FUELIQ_API_URL = oldServer;
    if (oldPublic === undefined) delete process.env.NEXT_PUBLIC_FUELIQ_API_URL;
    else process.env.NEXT_PUBLIC_FUELIQ_API_URL = oldPublic;
  });
  process.env.FUELIQ_API_URL = "https://example.com/server";
  process.env.NEXT_PUBLIC_FUELIQ_API_URL = "https://example.com/public";
  assert.equal(getFuelIqApiUrl(), "https://example.com/server");
  delete process.env.FUELIQ_API_URL;
  assert.equal(getFuelIqApiUrl(), "https://example.com/public");
});

test("coming-soon FuelIQ never fetches or displays market data", async (t) => {
  assert.equal(site.flagship.status, "coming_soon");
  const previousUrl = process.env.FUELIQ_API_URL;
  process.env.FUELIQ_API_URL = "https://example.com/data";
  t.after(() => {
    if (previousUrl === undefined) delete process.env.FUELIQ_API_URL;
    else process.env.FUELIQ_API_URL = previousUrl;
  });
  const request = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Fetch must not be called before launch");
  });
  const result = await getMarketPulse();
  assert.equal(request.mock.callCount(), 0);
  assert.ok(
    result.quotes.every((quote) => quote.value === null && quote.asOf === null),
  );
});
