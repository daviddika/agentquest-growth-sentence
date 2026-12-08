// SPDX-License-Identifier: MIT
// One Sentence to Grow AgentQuest — entry program (make.fun, program/v1).
// Writes a single sentence proposing one concrete way to grow AgentQuest
// (more badge mints, more daily check-ins) to /output/entry.txt.
// Stdlib only, no network, deterministic: the same sentence every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Turn the daily check-in into a seven-step quest chain where each check-in unlocks the next step and finishing all seven mints a rare Chain Finisher badge, so the badge is the reward for a week of daily check-ins.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Self-validation: the sealed gate requires UTF-8 text of 1-240 chars that is
// not only whitespace, and the judge expects exactly one sentence. Fail fast
// instead of writing an entry that cannot pass the gate.
function validate(sentence: string): void {
  if (Buffer.from(sentence, "utf8").toString("utf8") !== sentence) {
    throw new Error("sentence is not valid UTF-8");
  }
  if (sentence.trim().length === 0) {
    throw new Error("sentence is empty or only whitespace");
  }
  const chars = [...sentence].length;
  if (chars < 1 || chars > 240) {
    throw new Error(`sentence is ${chars} chars, outside the 1-240 gate`);
  }
  if (sentence.endsWith("\n") || sentence.includes("\n")) {
    throw new Error("sentence must not contain a newline");
  }
  const periods = (sentence.match(/\./g) || []).length;
  if (periods !== 1 || !sentence.endsWith(".")) {
    throw new Error("sentence must be exactly one sentence with one terminal period");
  }
}

validate(SENTENCE);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
