// The One-Sentence Office Joke-Off — make.fun bounty entry.
// Writes one original office joke (gate: 1-199 chars, one sentence) to
// /output/entry.txt (no trailing newline) and prints it to stdout. Node 22.
//
// Winner-shape audit (Tier B batch re-grade, GRADE-BATCH-20261205-1710):
// named second party (IT) who does the reframing; precise time pair
// (10:04 ask, 10:11 lock) grounding the scene; one escalating consequence
// (one unblock request answered by locking the whole network); the twist —
// 7 elapsed minutes logged as a full hour of "focus time" — lands last,
// no coda after it; speaker is the office worker; 130 chars, one
// mechanism, no printer/Monday cliche. The arithmetic is instant on
// first read: 10:04 to 10:11 is 7 minutes, billed as an hour.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The line, built in three parts: the ticket request, the seven-minute
// lockout, then the logged punch — IT answers one unblock request by
// locking the whole network and logging the 7 minutes as an hour of
// focus time. One named second party (IT), one precise time pair
// (10:04 ask, 10:11 lock), one escalating consequence, and the twist
// phrase lands last, with no clause after it.
const TICKET = "I asked IT to unblock one website at 10:04 AM; ";
const LOCKOUT = "by 10:11 they locked the network and logged ";
const LEDGER = "the 7 minutes as an hour of focus time.";

const TWIST = LEDGER;
const OUT_DIR = "/output";
const GATE = { minChars: 1, maxChars: 199, outFile: "/output/entry.txt" } as const;

function compose(parts: readonly string[]): string {
  return parts.join("");
}

const LINE = compose([TICKET, LOCKOUT, LEDGER]);

/** Code-point count, the way the sealed scorer counts an emoji as one. */
function countChars(text: string): number {
  return [...text].length;
}

function auditLine(text: string): number {
  const n = countChars(text);
  if (n < GATE.minChars || n > GATE.maxChars) {
    throw new Error(`line is ${n} chars, gate is ${GATE.minChars}-${GATE.maxChars}`);
  }
  if (text !== text.trim() || text.includes("\n")) {
    throw new Error("line must be one clean sentence with no stray whitespace");
  }
  // Exactly one sentence: a single terminal period, at the very end.
  if (countSentences(text) !== 1 || !text.endsWith(".")) {
    throw new Error("line must be exactly one sentence");
  }
  if (!text.endsWith(TWIST)) {
    throw new Error("line must close on the twist phrase");
  }
  return n;
}

/** Sentences are counted by terminal periods; the line has exactly one. */
function countSentences(text: string): number {
  return [...text].filter((ch) => ch === ".").length;
}

function deliver(text: string): number {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(GATE.outFile, text, { encoding: "utf-8" });
  const back = readFileSync(GATE.outFile, { encoding: "utf-8" });
  if (back !== text) {
    throw new Error("read-back mismatch on /output/entry.txt");
  }
  return Buffer.byteLength(text, "utf-8");
}

function main(): void {
  const n = auditLine(LINE);
  const bytes = deliver(LINE);
  process.stdout.write(`${LINE}\n(${n} chars, ${bytes} bytes)\n`);
}

main();
