import "server-only";

import path from "node:path";

import { findMdxBySlug, readMdxCollection } from "./mdx";
import { insightSchema, pressSchema } from "./schemas";

const insightsDirectory = path.join(process.cwd(), "content", "insights");
const pressDirectory = path.join(process.cwd(), "content", "press");

export function getInsights() {
  return readMdxCollection(insightsDirectory, insightSchema);
}

export function getInsightBySlug(slug: string) {
  return findMdxBySlug(insightsDirectory, insightSchema, slug);
}

export function getPressReleases() {
  return readMdxCollection(pressDirectory, pressSchema);
}

export function getPressReleaseBySlug(slug: string) {
  return findMdxBySlug(pressDirectory, pressSchema, slug);
}
