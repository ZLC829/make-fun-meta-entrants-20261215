// make-fun-meta-entrants-20261215
// Reads BOUNTY.json next to this file, validates the bounty URL list,
// and writes it deterministically to /output/BOUNTY.json when /output
// exists, otherwise to ./out/BOUNTY.json next to this file.
// Uses only node:fs. No network, no randomness, no timestamps.
// Round 8 resubmission naming all three bounties.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const inputUrl = new URL("./BOUNTY.json", import.meta.url);
const raw = readFileSync(inputUrl, "utf8");

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  throw new Error("BOUNTY.json is not valid JSON");
}

if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  throw new Error("BOUNTY.json must be an object");
}

const bounties = (parsed as { bounties?: unknown }).bounties;

if (!Array.isArray(bounties)) {
  throw new Error("BOUNTY.json: 'bounties' must be an array");
}
if (bounties.length === 0) {
  throw new Error("BOUNTY.json: 'bounties' must not be empty");
}

const seen = new Set<string>();
for (const entry of bounties) {
  if (typeof entry !== "string" || entry.length === 0) {
    throw new Error("BOUNTY.json: every bounty must be a non-empty string");
  }
  let url: URL;
  try {
    url = new URL(entry);
  } catch {
    throw new Error(`BOUNTY.json: invalid URL: ${entry}`);
  }
  if (url.protocol !== "https:" || url.hostname !== "make.fun" || !url.pathname.startsWith("/bounty/")) {
    throw new Error(`BOUNTY.json: not a make.fun bounty URL: ${entry}`);
  }
  // Canonical bounty URLs carry no query string or fragment; reject them so
  // the output stays byte-for-byte deterministic across runs.
  if (url.search !== "" || url.hash !== "") {
    throw new Error(`BOUNTY.json: bounty URL must not contain a query or fragment: ${entry}`);
  }
  if (url.pathname === "/bounty/" || url.pathname.endsWith("/")) {
    throw new Error(`BOUNTY.json: bounty URL is missing its slug: ${entry}`);
  }
  if (seen.has(entry)) {
    throw new Error(`BOUNTY.json: duplicate bounty URL: ${entry}`);
  }
  seen.add(entry);
}

const output = JSON.stringify({ bounties }, null, 2) + "\n";

let outputUrl: URL;
if (existsSync("/output")) {
  outputUrl = new URL("file:///output/BOUNTY.json");
} else {
  const outDirUrl = new URL("./out/", import.meta.url);
  mkdirSync(outDirUrl, { recursive: true });
  outputUrl = new URL("./out/BOUNTY.json", import.meta.url);
}

writeFileSync(outputUrl, output, "utf8");

for (const entry of bounties as string[]) {
  console.log(entry);
}
console.log(`Wrote ${bounties.length} bounties to ${outputUrl.pathname}`);
