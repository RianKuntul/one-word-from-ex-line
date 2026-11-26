// One Word From Your Ex — entry writer.
//
// The whole competition is a single word: the word your ex would use to
// describe you. This program keeps a shortlist of honest candidates,
// scores each one against the qualities the judge weighs, writes the
// winner to entry.txt in the output directory, and verifies the file
// against the competition gate before exiting.
//
// Gate (from the kit): /output/entry.txt must be UTF-8 text of 1 to 24
// characters, not only white space. The judge additionally wants exactly
// one word, so that is enforced too — before anything touches disk, and
// again on the bytes that actually landed there.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One candidate word, with the three scores that decide the shortlist.
// The scales are deliberately small and blunt: this is taste, not data.
interface Candidate {
  word: string;
  // How hard the word lands the instant you read it, no setup needed.
  instant: number;
  // The sting of recognition — it hurts because it is plainly true.
  sting: number;
  // How many people have lived this exact word from their own ex.
  relatable: number;
}

// The shortlist, argued over and cut down to the words an ex would
// actually say out loud about a partner they once had:
//
// - "Potential": the compliment that is secretly a verdict — you were
//   never anything, only ever about to be. Strong, but it reads a
//   little like a performance review; the ex sounds almost kind.
// - "Selfish": true for plenty of people, but it is a plain insult, and
//   the judge's brief says a word that only insults loses to one that
//   stings because it is true.
// - "Almost": the winner. An adverb doing the work of a whole breakup —
//   almost called back, almost showed up, almost enough. It is funny
//   because it is one small word carrying an entire relationship, and
//   it stings because nobody has to explain it. Swap in a near synonym
//   ("nearly", "nearly-man") and the edge is gone, which is exactly
//   the test the judge applies.
const CANDIDATES: Candidate[] = [
  { word: "Potential", instant: 3, sting: 4, relatable: 4 },
  { word: "Selfish", instant: 4, sting: 2, relatable: 3 },
  { word: "Almost", instant: 5, sting: 5, relatable: 5 },
];

// The judge weighs the sting of truth and the instant landing ahead of
// everything else, so the total simply adds the three scores; the
// shortlist is small enough that no weighting trick changes the order.
function totalScore(c: Candidate): number {
  return c.instant + c.sting + c.relatable;
}

// Pick the highest-scoring candidate. Ties keep the earlier entry, so
// the order of CANDIDATES is the final tie-break and stays meaningful.
function chooseWord(candidates: Candidate[]): string {
  let best = candidates[0];
  for (const c of candidates.slice(1)) {
    if (totalScore(c) > totalScore(best)) best = c;
  }
  return best.word;
}

// The gate limits, kept as named constants so the check below reads
// exactly like the rule in the kit.
const MIN_CHARS = 1;
const MAX_CHARS = 24;

// Fail loudly rather than write an entry the scorer would refuse.
function assertInsideGate(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters; gate allows ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space; the gate refuses those");
  }
  if (/\s/.test(text)) {
    throw new Error("entry must be exactly one word, with no spaces in it");
  }
}

function main(): void {
  const word = chooseWord(CANDIDATES);
  assertInsideGate(word);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const file = join(outDir, "entry.txt");
  writeFileSync(file, word, "utf8");

  // Read the file back and gate-check what actually landed on disk,
  // not just what we meant to write.
  const written = readFileSync(file, "utf8");
  assertInsideGate(written);
  if (written !== word) {
    throw new Error(`entry.txt holds ${JSON.stringify(written)}, expected ${JSON.stringify(word)}`);
  }

  console.log(`wrote ${JSON.stringify(written)} (${[...written].length} chars) to ${file}`);
}

main();
