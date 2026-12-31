import "server-only";

import { createHmac } from "node:crypto";
import { isIP } from "node:net";

import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { z } from "zod";

const configSchema = z.object({
  url: z
    .string()
    .url()
    .refine((value) => {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password;
    }),
  token: z.string().min(1),
  secret: z.string().min(32),
});

export async function checkContactRateLimit(request: Request) {
  const config = configSchema.parse({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
    secret: process.env.CONTACT_RATE_LIMIT_SECRET,
  });
  if (process.env.VERCEL !== "1") {
    throw new Error("Contact rate limiting requires the trusted Vercel proxy");
  }
  const ip = request.headers.get("x-vercel-forwarded-for")?.trim();
  const version = ip ? isIP(ip) : 0;
  if (!ip || !version) {
    throw new Error("Trusted client IP is unavailable");
  }
  let normalized = ip;
  if (version === 6) {
    normalized = new URL(`http://[${ip}]/`).hostname.slice(1, -1);
    const mapped = /^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(normalized);
    if (mapped) {
      const high = parseInt(mapped[1], 16);
      const low = parseInt(mapped[2], 16);
      normalized = [high >> 8, high & 255, low >> 8, low & 255].join(".");
    }
  }
  const identifier = createHmac("sha256", config.secret)
    .update(normalized)
    .digest("hex");
  const redis = new Redis({
    url: config.url,
    token: config.token,
    retry: false,
    signal: () => AbortSignal.timeout(5000),
  });
  const limiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, "15 m"),
    prefix: `contact:${process.env.VERCEL_ENV ?? "unknown"}:v1`,
    ephemeralCache: false,
    timeout: 0,
  });
  const result = await limiter.limit(identifier);
  if (!Number.isFinite(result.reset) || result.reason === "timeout") {
    throw new Error("Invalid rate limit response");
  }
  return { allowed: result.success, reset: result.reset };
}
