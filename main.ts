import * as fs from "node:fs";
import * as path from "node:path";

const LINES = [
  "Name: Wrong Rules",
  "Hook: Every run, one law of physics quietly changes — and nobody tells you.",
  "Core loop: In the first 30 seconds you drop into a tiny arena and test the world: jump, shoot, drink the water, and learn which rule flipped before it kills you.",
  "Why replay: The flipped rule is drawn from a deck of 40 — gravity, bullets heal, doors eat keys — and your best time is ranked per rule, so each run is a new puzzle, not a new map.",
];

const OUTPUT_PATH = "/output/entry.txt";

function validateAndWrite(text: string): { charCount: number; wordCount: number } {
  // Gate guards: exactly 4 lines, 1–800 chars, ≤120 words.
  if (LINES.length !== 4) {
    throw new Error(`expected exactly 4 lines, got ${LINES.length}`);
  }
  const charCount = text.trimEnd().length;
  if (charCount < 1 || charCount > 800) {
    throw new Error(`char count ${charCount} outside 1–800`);
  }
  const wordCount = text.trim().split(/\s+/).length;
  if (wordCount > 120) {
    throw new Error(`word count ${wordCount} exceeds 120`);
  }

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, text, "utf8");

  // Read-back check: the written file must match the pitch exactly.
  const written = fs.readFileSync(OUTPUT_PATH, "utf8");
  if (written !== text) {
    throw new Error("read-back mismatch: /output/entry.txt does not match the pitch");
  }

  return { charCount, wordCount };
}

function main(): void {
  const text = LINES.join("\n") + "\n";
  const { charCount, wordCount } = validateAndWrite(text);
  console.log(`Wrote ${OUTPUT_PATH}: ${LINES.length} lines, ${charCount} chars, ${wordCount} words`);
}

main();
