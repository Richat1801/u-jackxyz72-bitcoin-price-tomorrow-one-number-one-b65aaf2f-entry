// Writes the authored one-number Bitcoin call to /output/entry.txt.
// Deterministic: stdlib only, no network, no clock, no randomness.
// The output is byte-identical to forecast.txt on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const call = readFileSync(join(dir, "forecast.txt"), "utf8");

const length = [...call].length;
if (length < 1 || length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${length}`);
}

// The format is one number, one reason: the call must open the text as
// "BTC $<price>" and the whole entry must be a single line — a range,
// a second price call, or a multi-line essay is not a call.
if (!call.startsWith("BTC $")) {
  throw new Error("entry must open with the price call (BTC $...)");
}
if (call.trimEnd().includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", call, "utf8");

const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== call) {
  throw new Error("entry.txt does not match forecast.txt after writing");
}
console.log(`wrote /output/entry.txt (${length} characters)`);
