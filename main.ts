// The Hundred-Play Pitch Jam — make.fun entry (program/v1).
// Writes one four-line game pitch to /output/entry.txt (the grader's gate:
// UTF-8 text of 1 to 800 characters, not only white space; also within
// 120 words). No network, no secrets, no input.
//
// Design: the pitch wins on replayability first — every run re-deals three
// concrete systems (a class of 12 monsters, a deck of 60 impossible
// questions, a desk drawer of props), so "no two lessons play the same" is
// a mechanism, not a promise. The first 30 seconds are one vivid moment
// (bell, three raised hands, one prop, one improvised answer against a
// chaos meter), and the whole loop is small enough for a tiny team to build.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Name: Monster Homeroom\n" +
  "Hook: You are the substitute teacher in a school for young monsters, and every wrong answer makes the class a little more monstrous.\n" +
  "Core loop: The bell rings, three monster kids raise their hands, and in thirty seconds you pick one question, grab a prop from your desk, and improvise an answer before the chaos meter fills.\n" +
  "Why replay: Every run deals a new class of twelve monsters, a fresh deck of sixty impossible questions, and a different desk drawer of props, so no two lessons ever play the same and your best score is always one clever answer away.";

// Sanity: the gate is 1..800 chars and at most 120 words. Fail loudly
// instead of shipping an invalid entry.
const words = PITCH.trim().split(/\s+/).length;
if (PITCH.length < 1 || PITCH.length > 800 || !PITCH.trim() || words > 120) {
  throw new Error(`pitch is ${PITCH.length} chars / ${words} words, outside the gate`);
}

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/entry.txt`, PITCH, "utf8");
}

try {
  writeEntry(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
} catch {
  // Local run without a writable /output: write beside the repo instead.
  writeEntry("./output");
}
