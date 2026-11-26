// Fortune Cookie Funnies for Engineers — make.fun bounty entry.
//
// Writes one fortune-cookie line for a software engineer to
// /output/entry.txt: a single line, 1-120 characters, deterministic,
// no network, no reads outside this repository.
//
// The line runs three beats: a Friday 4:59 PM deploy that succeeds
// (setup), the one failing test bearing your name (turn), and the test
// patiently waiting since 2019 (closer that recontextualises it).
// Specificity: a concrete time (4:59 PM), a year (2019), and the test
// itself as the prop.

import { mkdirSync, writeFileSync } from "node:fs";

const FORTUNE =
  "Your deploy will succeed at 4:59 PM on Friday. The one failing test is named after you. It has waited since 2019.";

// The gate only accepts 1-120 characters, so enforce it here too.
if (FORTUNE.length < 1 || FORTUNE.length > 120) {
  throw new Error(`Fortune must be 1-120 characters, got ${FORTUNE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORTUNE + "\n", "utf8");
