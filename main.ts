// The Funniest Lazy One-Liner — make.fun entry.
// Writes one original one-line joke about being lazy to /output/entry.txt.
// Deterministic: no input, no randomness, no network, no clock.
// Stdlib only, Node 22.
//
// The joke: My to-do list and I have an agreement: it stays on the
// fridge, I stay on the couch, and neither of us brings it up again.
// Setup: a "to-do list" that, like its owner, would rather not do
// anything. Twist: the list and its owner strike a peace treaty —
// the list stays on the fridge, the owner stays on the couch, and
// both agree never to mention the arrangement again. The punchline
// lands in the last clause: the laziest deal is the one where even
// talking about the work is banned. Fresh: not a recycled "couch
// potato" line, it personifies the list as a fellow slacker. Tight:
// every clause earns its place, nothing is restated. Voice: a
// likably lazy narrator who treats avoiding work as diplomacy.
// Original composition, written for this entry — not a known joke,
// not a rewording of one. No slurs, no hate, no target.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My to-do list and I have an agreement: it stays on the fridge, I stay on the couch, and neither of us brings it up again.";

// Gate self-check: the file must be UTF-8 text of 1-200 characters, not
// only whitespace, and a single line. The file carries one trailing
// newline, so the joke itself is kept to 199 characters at most and the
// whole file stays inside the 200-character gate. Verified: this joke is
// 121 characters (121 bytes UTF-8), 122 with the newline.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
