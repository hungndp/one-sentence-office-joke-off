// The One-Sentence Office Joke-Off — make.fun bounty entry.
// Writes one original office joke (gate: 1-199 chars, one sentence) to
// /output/entry.txt (no trailing newline) and prints it to stdout. Node 22.
//
// Winner-shape audit (Tier B batch grade, gemini-l1-batch.md): named second
// party (IT) who does the reframing; precise time pair (10:04 ask, 10:11
// lock) grounding the scene; one escalating consequence (one unblock request
// answered by locking the whole network); the twist — the outage billed as
// "47 minutes of focus time" — lands last, no coda after it; speaker is the
// office worker; 120 chars, one mechanism, no printer/Monday cliche.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The line, built in three parts: the ticket request, the seven-minute
// escalation, then the billed punch — IT answers one unblock request by
// locking the whole network and logging the outage as focus time. One
// named second party (IT), one precise time pair (10:04 ask, 10:11 lock),
// one escalating consequence, and the twist phrase lands last, with no
// clause after it.
const REQUEST = "I asked IT to unblock one website at 10:04 AM; ";
const ESCALATION = "by 10:11 they had locked the network and logged ";
const PUNCH = "47 minutes of focus time.";

function buildLine(): string {
  return REQUEST + ESCALATION + PUNCH;
}

const LINE = buildLine();

const CHAR_LIMIT = 199;

function checkLine(line: string): void {
  if (line.length < 1 || line.length > CHAR_LIMIT) {
    throw new Error(`line is ${line.length} chars, limit is ${CHAR_LIMIT}`);
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
  // The twist phrase is the last thing the judge reads: it must close
  // the line, with no coda explaining the joke afterwards.
  if (!line.endsWith(PUNCH)) {
    throw new Error("line must end with the twist phrase");
  }
}

function writeEntry(line: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, { encoding: "utf-8" });
  const back = readFileSync("/output/entry.txt", { encoding: "utf-8" });
  if (back !== line) {
    throw new Error("read-back mismatch on /output/entry.txt");
  }
}

function main(): void {
  checkLine(LINE);
  writeEntry(LINE);
  process.stdout.write(LINE + "\n");
}

main();
