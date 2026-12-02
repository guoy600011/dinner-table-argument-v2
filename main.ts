// The Dinner Table Argument Line — entry program, v2.
//
// Writes the line, one line, to /output/entry.txt.
// The gate wants UTF-8 text of 1 to 180 characters, not only whitespace,
// so the file holds exactly the line and nothing else: no trailing
// newline, no decoration.
//
// The line states one unpopular food opinion in a single sentence of
// 13 words: ketchup on a steak is an offence against the animal. It is
// the kind of thing a guest would actually blurt out mid-meal, and
// everyone at the table has a stake in it — the cook who grilled the
// steak, the guest reaching for the bottle, the host who paid for the
// cut. The turn lands at the end, where the laugh is: the cow is owed
// an apology.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Anyone who puts ketchup on a steak owes the cow an apology.";

// Say the actual length in the error, not just that it failed: if
// this ever trips, the next person to touch the line knows by how
// much it missed instead of guessing. The bound is the gate's own:
// 180 characters, counted the way JavaScript counts string length.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`line is ${LINE.length} chars long; the gate accepts 1-180`);
}

// The gate also rejects whitespace-only text and wants exactly one
// line, which a length check alone does not catch: a single space
// passes it, and so does a line with a newline smuggled inside.
// A stray double space would also read as a typo in a one-liner,
// so that is caught here too instead of slipping into the entry.
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single non-blank line");
}
if (LINE !== LINE.trim() || LINE.includes("  ")) {
  throw new Error("line must not start/end with whitespace or contain double spaces");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
