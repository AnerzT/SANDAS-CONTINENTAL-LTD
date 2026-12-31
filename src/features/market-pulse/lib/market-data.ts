import "server-only";

import { z } from "zod";

import { marketPulseFallback } from "@content/market-pulse";
import { site } from "@content/site";

export const MARKET_REVALIDATE_SECONDS = 15 * 60;
export const MARKET_FRESHNESS_MS = 30 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 5000;
const FUTURE_CLOCK_TOLERANCE_MS = 60 * 1000;

const instrumentKeys = [
  "brent",
  "wti",
  "bonnyLight",
  "officialUsdNgn",
  "parallelUsdNgn",
  "dangotePms",
] as const;

export type MarketKey = (typeof instrumentKeys)[number];
export type MarketFreshness = "fresh" | "stale" | "future" | "unavailable";

export interface MarketQuote {
  key: MarketKey;
  label: string;
  unit: string;
  value: number | null;
  asOf: string | null;
  source: string | null;
  changePercent: number | null;
  freshness: MarketFreshness;
  fromFallback: boolean;
}

export interface MarketPulseResult {
  quotes: MarketQuote[];
  usedFallback: boolean;
}

const apiQuoteSchema = z
  .object({
    unit: z.string().min(1),
    value: z.number().positive().finite().nullable(),
    asOf: z.string().datetime({ offset: true }).nullable(),
    source: z.string().trim().min(1).nullable(),
    changePercent: z.number().finite().nullable().optional(),
  })
  .refine(
    ({ value, asOf, source, changePercent }) =>
      (value === null &&
        asOf === null &&
        source === null &&
        changePercent == null) ||
      (value !== null && asOf !== null && source !== null),
    "A quote requires a value, timestamp and source together.",
  );

const apiResponseSchema = z.object({
  brent: apiQuoteSchema.optional(),
  wti: apiQuoteSchema.optional(),
  bonnyLight: apiQuoteSchema.optional(),
  officialUsdNgn: apiQuoteSchema.optional(),
  parallelUsdNgn: apiQuoteSchema.optional(),
  dangotePms: apiQuoteSchema.optional(),
});

function makeQuote(
  key: MarketKey,
  data:
    z.infer<typeof apiQuoteSchema> | (typeof marketPulseFallback)[MarketKey],
  fromFallback: boolean,
  now: number,
): MarketQuote {
  const freshness =
    data.value === null || data.asOf === null
      ? "unavailable"
      : Date.parse(data.asOf) > now + FUTURE_CLOCK_TOLERANCE_MS
        ? "future"
        : now - Date.parse(data.asOf) > MARKET_FRESHNESS_MS
          ? "stale"
          : "fresh";

  return {
    key,
    label: marketPulseFallback[key].label,
    unit: marketPulseFallback[key].unit,
    value: data.value,
    asOf: data.asOf,
    source: data.source,
    changePercent: data.changePercent ?? null,
    freshness,
    fromFallback,
  };
}

function fallbackResult(now: number): MarketPulseResult {
  return {
    quotes: instrumentKeys.map((key) =>
      makeQuote(key, marketPulseFallback[key], true, now),
    ),
    usedFallback: true,
  };
}

export async function loadMarketPulse(
  apiUrl: string | undefined,
  request: typeof fetch = fetch,
  now = Date.now(),
): Promise<MarketPulseResult> {
  if (!apiUrl) {
    console.warn(
      "Market Pulse: no FuelIQ API URL is configured; using fallback data.",
    );
    return fallbackResult(now);
  }

  const urlResult = z
    .string()
    .url()
    .regex(/^https?:\/\//i)
    .safeParse(apiUrl);
  if (!urlResult.success) {
    console.error("Market Pulse: invalid FuelIQ API URL; using fallback data.");
    return fallbackResult(now);
  }

  try {
    const response = await request(apiUrl, {
      headers: { Accept: "application/json" },
      next: { revalidate: MARKET_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!response.ok) {
      console.error(
        `Market Pulse: FuelIQ returned HTTP ${response.status}; using fallback data.`,
      );
      return fallbackResult(now);
    }

    const result = apiResponseSchema.safeParse(await response.json());
    if (!result.success) {
      console.error(
        "Market Pulse: invalid FuelIQ response; using fallback data.",
      );
      return fallbackResult(now);
    }

    const invalidQuote = instrumentKeys.some((key) => {
      const quote = result.data[key];
      return (
        quote &&
        (quote.unit !== marketPulseFallback[key].unit ||
          (quote.asOf !== null &&
            Date.parse(quote.asOf) > now + FUTURE_CLOCK_TOLERANCE_MS))
      );
    });
    if (invalidQuote) {
      console.error(
        "Market Pulse: invalid quote unit or timestamp; using fallback data.",
      );
      return fallbackResult(now);
    }

    const quotes = instrumentKeys.map((key) => {
      const quote = result.data[key];
      return quote && quote.value !== null
        ? makeQuote(key, quote, false, now)
        : makeQuote(key, marketPulseFallback[key], true, now);
    });

    return { quotes, usedFallback: quotes.some((quote) => quote.fromFallback) };
  } catch {
    console.error(
      "Market Pulse: FuelIQ request failed or timed out; using fallback data.",
    );
    return fallbackResult(now);
  }
}

export function getFuelIqApiUrl() {
  return process.env.FUELIQ_API_URL ?? process.env.NEXT_PUBLIC_FUELIQ_API_URL;
}

export function getMarketPulse() {
  if (site.flagship.status !== "live") {
    const now = Date.now();
    return Promise.resolve({
      quotes: instrumentKeys.map((key) =>
        makeQuote(
          key,
          {
            ...marketPulseFallback[key],
            value: null,
            asOf: null,
            source: null,
            changePercent: null,
          },
          true,
          now,
        ),
      ),
      usedFallback: true,
    });
  }
  return loadMarketPulse(getFuelIqApiUrl());
}
