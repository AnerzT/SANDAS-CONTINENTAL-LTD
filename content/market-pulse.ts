import { z } from "zod";

import fallbackData from "./market-pulse-fallback.json";

const instrumentSchema = z
  .object({
    label: z.string().min(1),
    unit: z.string().min(1),
    value: z.number().positive().finite().nullable(),
    asOf: z.string().datetime({ offset: true }).nullable(),
    source: z.string().trim().min(1).nullable(),
  })
  .strict()
  .refine(
    ({ value, asOf, source }) =>
      (value === null && asOf === null && source === null) ||
      (value !== null && asOf !== null && source !== null),
    "A value requires an as-of timestamp and source; otherwise all three must be null.",
  );

export const marketPulseFallbackSchema = z
  .object({
    brent: instrumentSchema,
    wti: instrumentSchema,
    bonnyLight: instrumentSchema,
    officialUsdNgn: instrumentSchema,
    parallelUsdNgn: instrumentSchema,
    dangotePms: instrumentSchema,
  })
  .strict();

export type MarketPulseFallback = z.infer<typeof marketPulseFallbackSchema>;
export type MarketInstrument = z.infer<typeof instrumentSchema>;

export const marketPulseFallback: MarketPulseFallback =
  marketPulseFallbackSchema.parse(fallbackData);
