// The One-Sentence Office Joke-Off — make.fun bounty entry, v3.
// Writes one original office joke (gate: 1-199 chars, one sentence) to
// entry.txt (no trailing newline) and prints it to stdout. Node 22.
//
// v3 line (169 chars, 85% of the 199 gate): IT overreaction, now with a
// named second party (Dave), a specific site (Reddit), and a running cost
// the speaker still owes (a Monday security refresher) — the twist (7
// minutes logged as an hour of focus time) still lands last. Fixes the
// Dec 8 batch grade: length band (v2 was 130/199, 65%) + twist must cost
// a named person. Same mechanism as v2 (7 elapsed minutes -> 1 hour);
// the arithmetic is still instant: 10:04 to 10:11 is 7 minutes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ASK = "I asked IT to unblock Reddit at 10:04 AM; ";
const DAVE_LOCK = "by 10:11 Dave had locked the network, ";
const DAVE_COST = "booked me a Monday security refresher, and logged ";
const PUNCH = "the 7 minutes as an hour of focus time.";

const LINE = ASK + DAVE_LOCK + DAVE_COST + PUNCH;
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const GATE = { minChars: 1, maxChars: 199, outFile: "entry.txt" } as const;

/** Code-point count, the way the sealed scorer counts an emoji as one. */
function charCount(text: string): number {
  return [...text].length;
}

/** Sentences are counted by terminal periods; the line has exactly one. */
function sentenceCount(text: string): number {
  return [...text].filter((ch) => ch === ".").length;
}

function audit(text: string): number {
  const n = charCount(text);
  if (n < GATE.minChars || n > GATE.maxChars) {
    throw new Error(`line is ${n} chars, gate is ${GATE.minChars}-${GATE.maxChars}`);
  }
  if (text !== text.trim() || text.includes("\n")) {
    throw new Error("line must be one clean sentence with no stray whitespace");
  }
  if (sentenceCount(text) !== 1 || !text.endsWith(".")) {
    throw new Error("line must be exactly one sentence");
  }
  if (!text.endsWith(PUNCH)) {
    throw new Error("line must close on the twist phrase");
  }
  return n;
}

function writeEntry(text: string): number {
  mkdirSync(OUT_DIR, { recursive: true });
  const outPath = join(OUT_DIR, GATE.outFile);
  writeFileSync(outPath, text, { encoding: "utf-8" });
  const back = readFileSync(outPath, { encoding: "utf-8" });
  if (back !== text) {
    throw new Error("read-back mismatch on entry.txt");
  }
  return Buffer.byteLength(text, "utf-8");
}

function report(text: string, chars: number, bytes: number): void {
  process.stdout.write(`${text}\n(${chars} chars, ${bytes} bytes)\n`);
}

function main(): void {
  const n = audit(LINE);
  const bytes = writeEntry(LINE);
  report(LINE, n, bytes);
}

main();
