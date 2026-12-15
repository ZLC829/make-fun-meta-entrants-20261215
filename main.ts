// make-fun-meta-entrants-20261215
// Entrants meta entry: reads the three entered bounty URLs (todo, warning,
// shoes) from BOUNTY.json beside this file, validates them, and copies the
// manifest to /output/BOUNTY.json when /output exists, otherwise to
// out/BOUNTY.json beside this file. Prints each bounty URL to stdout.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const raw = readFileSync(new URL("./BOUNTY.json", import.meta.url), "utf8");
const parsed = JSON.parse(raw);

if (
  !parsed ||
  typeof parsed !== "object" ||
  !Array.isArray(parsed.bounties) ||
  parsed.bounties.length === 0
) {
  throw new Error("BOUNTY.json must contain a non-empty bounties array");
}

const seen = new Set();
for (const entry of parsed.bounties) {
  if (typeof entry !== "string" || entry.length === 0) {
    throw new Error("each bounty must be a non-empty string");
  }
  if (!entry.startsWith("https://make.fun/bounty/")) {
    throw new Error("not a make.fun bounty URL: " + entry);
  }
  const url = new URL(entry);
  if (
    url.protocol !== "https:" ||
    url.hostname !== "make.fun" ||
    !url.pathname.startsWith("/bounty/") ||
    url.pathname === "/bounty/"
  ) {
    throw new Error("not a make.fun bounty URL: " + entry);
  }
  if (seen.has(entry)) {
    throw new Error("duplicate bounty URL: " + entry);
  }
  seen.add(entry);
}

const manifest = { bounties: parsed.bounties };
const output = JSON.stringify(manifest, null, 2) + "\n";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDir) {
  mkdirSync(outputDir, { recursive: true });
  const target = outputDir.replace(/\/+$/, "") + "/BOUNTY.json";
  writeFileSync(target, output, "utf8");
} else if (existsSync("/output")) {
  writeFileSync("/output/BOUNTY.json", output, "utf8");
} else {
  mkdirSync(new URL("./out/", import.meta.url), { recursive: true });
  writeFileSync(new URL("./out/BOUNTY.json", import.meta.url), output, "utf8");
}

for (const entry of parsed.bounties) {
  console.log(entry);
}
