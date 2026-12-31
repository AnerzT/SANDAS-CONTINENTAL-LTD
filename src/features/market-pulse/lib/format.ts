import type { MarketKey } from "./market-data";

export function formatMarketValue(
  key: MarketKey,
  value: number | null,
): string {
  if (value === null) return "Unavailable";

  const currency =
    key === "brent" || key === "wti" || key === "bonnyLight" ? "USD" : "NGN";
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatMarketTime(asOf: string): string {
  const timestamp = new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: "UTC",
  }).format(new Date(asOf));
  return `${timestamp} UTC`;
}

export function formatMarketChange(changePercent: number): string {
  const prefix = changePercent > 0 ? "+" : "";
  return `${prefix}${new Intl.NumberFormat("en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(changePercent)}%`;
}
