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
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
