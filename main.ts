// crypto-mistake-letter — entry program (Node.js 22, standard library only).
//
// One short, warm letter to a friend who has just made their first
// crypto mistake. The program holds the letter, checks it against the
// competition gate (1-700 characters), and writes it to the grader's
// output file byte-for-byte.
//
//   mkdir -p out && OUTPUT_DIR=out node main.ts
//
// No network, no dependencies, no secrets, no input files. Deterministic:
// the same letter on every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The letter. It names the feeling first (the stomach-drop, the urge to
// win it back tonight), keeps exactly one lesson (size every position
// so being wrong is survivable), and ends by treating the friend as
// someone who is still in the game, not someone who failed at it.
// Nothing in it explains markets: a friend at midnight needs steadiness
// and one usable rule, not a lecture they will not remember tomorrow.
const LETTER = `Hey — I know that stomach-drop feeling, and the urge to win it back tonight before anyone finds out. Don't. That urge, not the loss, is the expensive part.

I made my version of this mistake too, and the only lesson that stuck was simple: size every bet so being wrong is survivable, and you never have to be right to stay in the game.

You paid a small tuition for that lesson, same as everyone who lasts. Close the app, eat something, sleep. Tomorrow you're not the person who messed up — you're the person who learned it early. I'm here.`;

const MIN_LENGTH = 1;
const MAX_LENGTH = 700;

const outDir = process.env.OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.txt');

// Validate before writing: a letter outside the gate fails loudly here
// instead of shipping a broken entry to the judge.
if (LETTER.length < MIN_LENGTH || LETTER.length > MAX_LENGTH) {
  throw new Error(
    `letter must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${LETTER.length}`,
  );
}
if (LETTER.trim().length === 0) {
  throw new Error('letter must not be only whitespace');
}
// A letter, not an essay: it opens by addressing the friend and it
// carries one lesson, stated once, in plain words.
if (!LETTER.startsWith('Hey')) {
  throw new Error('letter must open by addressing the friend');
}
for (const phrase of ['survivable', 'stay in the game']) {
  if (!LETTER.includes(phrase)) {
    throw new Error(`letter must keep its one lesson: "${phrase}"`);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(dest, LETTER, 'utf8');

console.log(`wrote ${LETTER.length} characters to ${dest}`);
