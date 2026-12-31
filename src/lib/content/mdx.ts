import "server-only";

import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

import { parseDocument } from "yaml";
import { z } from "zod";

import { slugSchema } from "./schemas";

export interface ContentEntry<T> {
  data: T;
  body: string;
}

function errorMessage(error: unknown): string {
  if (error instanceof z.ZodError) {
    return error.issues
      .map(
        (issue) => `${issue.path.join(".") || "frontmatter"}: ${issue.message}`,
      )
      .join("; ");
  }
  return error instanceof Error ? error.message : String(error);
}

export function parseMdx<T>(
  source: string,
  schema: z.ZodType<T>,
  filename: string,
): ContentEntry<T> {
  try {
    const match = source
      .replace(/^\uFEFF/, "")
      .match(/^---[ \t]*\r?\n([\s\S]*?)^---[ \t]*(?:\r?\n|$)/m);
    if (!match || match.index !== 0) {
      throw new Error("Missing or unterminated YAML frontmatter");
    }

    const document = parseDocument(match[1], {
      schema: "core",
      uniqueKeys: true,
    });
    if (document.errors.length || document.warnings.length) {
      throw new Error(
        [...document.errors, ...document.warnings]
          .map((issue) => issue.message)
          .join("; "),
      );
    }
    const frontmatter: unknown = document.toJS({ maxAliasCount: 0 });
    return {
      data: schema.parse(frontmatter),
      body: source.replace(/^\uFEFF/, "").slice(match[0].length),
    };
  } catch (error) {
    throw new Error(`${filename}: ${errorMessage(error)}`, { cause: error });
  }
}

export async function readMdxFile<T>(
  filename: string,
  schema: z.ZodType<T>,
): Promise<ContentEntry<T>> {
  let source: string;
  try {
    source = await readFile(filename, "utf8");
  } catch (error) {
    throw new Error(`${filename}: ${errorMessage(error)}`, { cause: error });
  }
  return parseMdx(source, schema, filename);
}

export async function readMdxCollection<T extends { slug: string }>(
  directory: string,
  schema: z.ZodType<T>,
): Promise<ContentEntry<T>[]> {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    throw new Error(`${directory}: ${errorMessage(error)}`, { cause: error });
  }
  const files = entries
    .filter((entry) => entry.name.endsWith(".mdx"))
    .sort((a, b) => a.name.localeCompare(b.name));
  const results = await Promise.allSettled(
    files.map(async (entry) => {
      const filename = path.join(directory, entry.name);
      if (!entry.isFile()) {
        throw new Error(`${filename}: Expected a regular MDX file`);
      }
      const content = await readMdxFile(filename, schema);
      if (content.data.slug !== entry.name.slice(0, -4)) {
        throw new Error(`${filename}: slug must match the filename`);
      }
      return content;
    }),
  );
  const failures = results.filter((result) => result.status === "rejected");
  if (failures.length) {
    throw new Error(
      `Invalid content files:\n${failures.map((result) => errorMessage(result.reason)).join("\n")}`,
    );
  }
  return results.flatMap((result) =>
    result.status === "fulfilled" ? [result.value] : [],
  );
}

export async function findMdxBySlug<T extends { slug: string }>(
  directory: string,
  schema: z.ZodType<T>,
  slug: string,
): Promise<ContentEntry<T> | undefined> {
  slugSchema.parse(slug);
  const entries = await readMdxCollection(directory, schema);
  return entries.find((entry) => entry.data.slug === slug);
}
