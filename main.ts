// Santa's Late Delivery Excuse — make.fun entry.
// The program writes one line to /output/entry.txt: the excuse Santa
// gives at the door for a late Christmas delivery. Deterministic:
// every run writes the same line.
//
// Candidates considered (judged on: on-topic excuse, fresh twist,
// short setup with a fast turn, Santa's own voice, clean wording):
//  1. CAPTCHA chimney — modern security gag, Santa frazzled, quick turn.
//  2. Elves unionized at midnight, cookie overtime — warm but longer setup.
//  3. Naughty list kept buffering — cute, but the delay cause is vague.
//  4. Mrs. Claus hid my boots over last year's soot — cozy, slower laugh.
//  5. Reindeer followed Rudolph into a drive-thru — visual, setup-heavy.
//  6. Porch light off, delivered to the neighbor twice — neat, mild twist.
//  7. Strict "finish what's poured" milk policy — charming, low surprise.
// Winner: #1. It is plainly Santa apologising for being late, the
// two-factor chimney is a fresh image, and the reindeer failing the
// "select all the sleighs" test lands the turn at the very end.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const EXCUSE =
  "Sorry I'm late — your chimney has two-factor authentication " +
  "and the reindeer kept failing the 'select all the sleighs' test.";

// The gate wants UTF-8 text of 1 to 140 characters, not only
// whitespace, on one line. Fail loudly here rather than ship a line
// the gate would refuse.
function checkExcuse(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("excuse must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  const characters = [...line].length;
  if (characters > 140) {
    throw new Error(`excuse is ${characters} characters, over the 140 cap`);
  }
}

// The grader reads /output/entry.txt. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output so the entry can be
// tested locally without touching the real output directory.
function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

function main(): void {
  checkExcuse(EXCUSE);
  const path = outputPath();
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, EXCUSE + "\n", "utf8");
  console.log(`wrote ${[...EXCUSE].length} characters to ${path}`);
}

main();
