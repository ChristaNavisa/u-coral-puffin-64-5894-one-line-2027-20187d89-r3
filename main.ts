// One Line, 2027 (round 3) — a single-sentence prediction about AI in 2027.
// This program writes the prediction verbatim to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const PREDICTION =
  "On 9 May 2027, an AI lawyer wins its first jury trial and 12,000 junior associates update their LinkedIn to 'open to work'.";

function validatePrediction(text: string): string {
  if (text.length < 1 || text.length > 200) {
    throw new Error(
      `prediction must be 1 to 200 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("prediction must not be only whitespace");
  }
  return text;
}

function main(): void {
  const text = validatePrediction(PREDICTION);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, { encoding: "utf8" });
}

main();
