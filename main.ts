// Sell a Comb to a Bald Man in One Line — make.fun competition
// u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da
//
// The entry is a single sales line of plain text, written by this program
// to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for /output outside
// the grader's sandbox). The gate wants at most 199 characters; the line
// below is 124 characters, verified by running the program.
//
// Why this line: the salesman is fully convinced, not winking at the
// audience. He treats the bald head as a premium surface — a shine — and
// sells the comb as the precision tool that shine deserves. The humour
// comes from the mismatch itself: you cannot part hair that is not there,
// so he parts the shine instead, and frames baldness as an upgrade to
// low-maintenance grooming rather than a problem to fix. Price, product
// and reason are all in the one sentence, and the turn after the em dash
// lands the conviction.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "For just $2.99, this comb parts your shine like a pro — because a head this smooth deserves precision grooming, not neglect.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(out, "entry.txt");

// Runtime character gate, mirroring the brief: a single line of at most
// 199 characters. Refuse to write anything invalid rather than hand the
// judge a dead entry.
const length = [...LINE].length;
if (
  length < 1 ||
  length > 199 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  console.error(`entry line is ${length} characters; brief needs 1-199, one line`);
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(target, LINE, "utf8");
chmodSync(target, 0o644);
console.log(LINE);
