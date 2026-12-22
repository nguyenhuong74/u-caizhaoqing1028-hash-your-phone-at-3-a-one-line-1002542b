import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original funny sentence, spoken by a phone whose battery has just
// hit 3% and is about to die. The comedy is in the farewell tour: the
// charger gets a love confession, Wi-Fi gets a goodbye, and the real
// terror is not death itself but autocorrect authoring the obituary.
const LINE =
  "Tell my charger I loved her, tell Wi-Fi I'll miss her, and for the love of god, don't let autocorrect write my obituary.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("Line must not be blank.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Line must be a single line.");
  }
  const count = [...line].length;
  if (count < 1 || count > 140) {
    throw new Error(`Line must be 1-140 characters; got ${count}.`);
  }
  // It is one sentence of dying words, so it should end like one.
  if (!/[.!?]$/.test(line.trim())) {
    throw new Error("Line must end with sentence punctuation.");
  }
}

validate(LINE);

// Deterministic by design: no clock, no randomness, no network — the
// phone dies saying exactly the same last words on every run.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${LINE}\n`, "utf8");

console.log(LINE);
console.log(`Characters: ${[...LINE].length}`);
