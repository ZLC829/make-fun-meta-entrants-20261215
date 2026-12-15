// make-fun-meta-entrants-20261215
// Entrants meta entry: reads the three entered bounty URLs (todo, warning,
// shoes) from BOUNTY.json beside this file, validates them, and writes the
// result JSON to /output/result.json when /output exists, otherwise to
// out/result.json beside this file, and prints the JSON to stdout.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const raw = readFileSync(new URL("./BOUNTY.json", import.meta.url), "utf8");
const parsed = JSON.parse(raw) as { bounties?: unknown };

if (
  !parsed ||
  typeof parsed !== "object" ||
  !Array.isArray(parsed.bounties) ||
  parsed.bounties.length === 0
) {
  throw new Error("BOUNTY.json must contain a non-empty bounties array");
}

const seen = new Set<string>();
for (const entry of parsed.bounties) {
  if (typeof entry !== "string" || entry.length === 0) {
    throw new Error("each bounty must be a non-empty string");
  }
  const url = new URL(entry);
  if (
    url.protocol !== "https:" ||
    url.hostname !== "make.fun" ||
    !url.pathname.startsWith("/bounty/") ||
    url.pathname === "/bounty/"
  ) {
    throw new Error(`not a make.fun bounty URL: ${entry}`);
  }
  if (seen.has(entry)) {
    throw new Error(`duplicate bounty URL: ${entry}`);
  }
  seen.add(entry);
}

const result = { bounties: parsed.bounties as string[] };
const output = JSON.stringify(result, null, 2) + "\n";

if (existsSync("/output")) {
  writeFileSync("/output/result.json", output, "utf8");
} else {
  mkdirSync(new URL("./out/", import.meta.url), { recursive: true });
  writeFileSync(new URL("./out/result.json", import.meta.url), output, "utf8");
}

console.log(JSON.stringify(result));
