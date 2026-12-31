import { ArrowDownRight, ArrowUpRight, MoveRight } from "lucide-react";

import { site } from "@content/site";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import {
  formatMarketChange,
  formatMarketTime,
  formatMarketValue,
} from "@/features/market-pulse/lib/format";
import { getMarketPulse } from "@/features/market-pulse/lib/market-data";

export async function MarketPulse() {
  const { quotes, usedFallback } = await getMarketPulse();
  const comingSoon = site.flagship.status !== "live";

  return (
    <section
      aria-labelledby="market-pulse-heading"
      className="border-y border-white/10 bg-surface"
    >
      <Container className="py-12 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <Eyebrow className="mb-3">
              {comingSoon
                ? "Coming soon / Energy & currencies"
                : "Energy & currencies"}
            </Eyebrow>
            <h2 id="market-pulse-heading" className="font-serif text-section">
              {comingSoon ? "Market " : "Live Market "}
              <span className="italic">Pulse.</span>
            </h2>
          </div>
          <a
            href={
              comingSoon
                ? `/products/${site.flagship.slug}`
                : site.flagship.website
            }
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary motion-reduce:transition-none"
          >
            Powered by {site.flagship.name}{" "}
            <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        </div>
        {comingSoon ? (
          <p className="mt-5 text-sm text-muted-foreground">
            {site.flagship.name} is coming soon. Market data will appear when it
            launches.
          </p>
        ) : (
          usedFallback && (
            <p className="mt-5 text-sm text-muted-foreground">
              Some live data is unavailable. Fallback data is shown where
              available.
            </p>
          )
        )}
        <p id="market-pulse-scroll-help" className="sr-only">
          Scroll horizontally to explore all market instruments.
        </p>
        <div
          role="region"
          aria-label="Market instruments"
          aria-describedby="market-pulse-scroll-help"
          tabIndex={0}
          className="mt-8 overflow-x-auto border-y border-border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ul className="flex w-max min-w-full">
            {quotes.map((quote) => {
              const change = quote.changePercent;
              const trend =
                change === null
                  ? null
                  : change > 0
                    ? "increased"
                    : change < 0
                      ? "decreased"
                      : "unchanged";
              return (
                <li
                  key={quote.key}
                  className="w-56 shrink-0 border-r border-border px-5 py-6 first:pl-0 last:border-r-0"
                >
                  <article>
                    <h3 className="min-h-10 text-xs font-medium uppercase leading-5 tracking-[0.12em] text-muted-foreground">
                      {quote.label}
                    </h3>
                    <p className="mt-3 font-serif text-3xl">
                      {formatMarketValue(quote.key, quote.value)}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {quote.unit}
                    </p>
                    {change !== null && trend && (
                      <p
                        aria-label={`Change ${trend}: ${formatMarketChange(change)}`}
                        className={
                          change > 0
                            ? "mt-3 flex items-center gap-1 text-xs text-primary"
                            : "mt-3 flex items-center gap-1 text-xs text-foreground"
                        }
                      >
                        {change > 0 ? (
                          <ArrowUpRight aria-hidden="true" size={14} />
                        ) : change < 0 ? (
                          <ArrowDownRight aria-hidden="true" size={14} />
                        ) : (
                          <MoveRight aria-hidden="true" size={14} />
                        )}
                        {formatMarketChange(change)}
                      </p>
                    )}
                    <p className="mt-4 text-xs leading-5 text-muted-foreground">
                      {quote.asOf ? (
                        <>
                          As of{" "}
                          <time dateTime={quote.asOf}>
                            {formatMarketTime(quote.asOf)}
                          </time>
                          {quote.freshness === "stale" && " · Stale"}
                          {quote.freshness === "future" &&
                            " · Timestamp in future"}
                        </>
                      ) : (
                        "No timestamp available"
                      )}
                      {quote.fromFallback &&
                        quote.value !== null &&
                        " · Fallback"}
                    </p>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
