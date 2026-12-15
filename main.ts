// make-fun-meta-entrants-20261215
// Reads BOUNTY.json beside this file, validates bounty URLs, writes
// deterministic JSON to /output when present, else ./out beside this file.
// Names all three round 8 bounties for the entrants meta.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const raw = readFileSync(new URL("./BOUNTY.json", import.meta.url), "utf8");
const parsed = JSON.parse(raw) as { bounties?: unknown };
if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.bounties) || parsed.bounties.length === 0) {
  throw new Error("BOUNTY.json must contain a non-empty bounties array");
}
const seen = new Set<string>();
for (const entry of parsed.bounties) {
  if (typeof entry !== "string" || entry.length === 0) throw new Error("bounty must be a non-empty string");
  const url = new URL(entry);
  if (url.protocol !== "https:" || url.hostname !== "make.fun" || !url.pathname.startsWith("/bounty/") || url.pathname === "/bounty/") {
    throw new Error(`not a make.fun bounty URL: ${entry}`);
  }
  if (seen.has(entry)) throw new Error(`duplicate bounty URL: ${entry}`);
  seen.add(entry);
}
const output = JSON.stringify({ bounties: parsed.bounties }, null, 2) + "\n";
if (existsSync("/output")) {
  writeFileSync("/output/BOUNTY.json", output, "utf8");
} else {
  mkdirSync(new URL("./out/", import.meta.url), { recursive: true });
  writeFileSync(new URL("./out/BOUNTY.json", import.meta.url), output, "utf8");
}
console.log(output.trim());
