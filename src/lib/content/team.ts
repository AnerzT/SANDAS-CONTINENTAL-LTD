import "server-only";

import path from "node:path";

import { readMdxCollection } from "./mdx";
import { teamSchema } from "./schemas";

const teamDirectory = path.join(process.cwd(), "content", "team");

export function getTeam() {
  return readMdxCollection(teamDirectory, teamSchema);
}
