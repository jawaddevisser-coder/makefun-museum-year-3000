// Museum of the year 3000 — one line, at most 200 characters.
// Exhibit 47: a device future visitors will find absurd.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Exhibit 47: a 'smartphone'. Visitors are asked not to laugh. It needed charging every day and still could not find the Wi-Fi.";

const MAX = 200;
if (LINE.length < 1 || LINE.length > MAX || !LINE.trim()) {
  console.error(`line must be 1-${MAX} chars, got ${LINE.length}`);
  process.exit(1);
}
// A museum label starts with its exhibit number, or it is not a label.
if (!LINE.startsWith("Exhibit")) {
  console.error("line must open with the exhibit label");
  process.exit(1);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE);
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
