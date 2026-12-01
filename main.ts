// Sincerely Not Sorry: A Housecat's One-Line Apology
// Writes the cat's shameless apology to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entryConfig = {
  // One single sentence: apology framing, blame on the human,
  // concrete cat detail (3 a.m. sprint track), punchline in the tail.
  apology:
    "Sorry about the coffee in your keyboard — you parked a full cup right on my 3 a.m. sprint track, so I did us both a favour and drowned the spacebar.",
  outputPath: "/output/entry.txt",
  minChars: 1,
  maxChars: 200,
};

function validateApology(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < entryConfig.minChars || trimmed.length > entryConfig.maxChars) {
    throw new Error(`entry must be ${entryConfig.minChars}-${entryConfig.maxChars} chars, got ${trimmed.length}`);
  }
  if (!/\S/.test(trimmed)) throw new Error("entry must not be only whitespace");
  // "3 a.m." is an abbreviation, not a sentence break.
  const squashed = trimmed.replace(/\b([ap])\.m\./gi, "$1m");
  const sentences = squashed.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) throw new Error(`entry must be one sentence, got ${sentences.length}`);
  if (!/coffee/i.test(trimmed) || !/keyboard/i.test(trimmed)) {
    throw new Error("entry must mention the coffee and the keyboard");
  }
  // Guard: the apology must stay shameless — no genuine remorse phrasing.
  if (/(forgive me|i promise|i will never|i feel terrible)/i.test(trimmed)) {
    throw new Error("entry must contain no sincere remorse");
  }
}

function main(): void {
  validateApology(entryConfig.apology);
  mkdirSync(dirname(entryConfig.outputPath), { recursive: true });
  writeFileSync(entryConfig.outputPath, entryConfig.apology, "utf8");
  console.log(`wrote ${entryConfig.apology.length} chars to ${entryConfig.outputPath}`);
}

main();
