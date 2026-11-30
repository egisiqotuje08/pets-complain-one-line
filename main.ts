// Pets Complain: One Line, One Laugh — make.fun bounty entry
// https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1
//
// The entry is the line itself: one complaint from a pet about its human,
// at most 140 characters, written to /output/entry.txt.
//
// The line was chosen against the judge's published brief
// (z-ai/glm-5.3-flash, pairwise, criteria in order):
//   1. One-line complaint a pet cat or dog makes about its human, in the
//      animal's voice.
//   2. Laugh on first read, an actual joke, not a warm observation.
//   3. A particular animal's day, built from small grievances of pet life.
//   4. One tight line, no setup, no filler.
//   5. Fresh angle — not walks, dinner, or the vacuum.
//
// 14 candidates were written and scored 1-5 per criterion (see README).
// Winner: the sunbeam line — a cat's petty grievance over three inches of
// sunlight, blamed on "cleaning". Short (57 chars), specific to one cat's
// day, and no walk/dinner/vacuum anywhere near it.
//
// Deterministic, no network, no input, no secrets.
// Why this line wins, per the judge's criteria in order:
//   1. Pet's voice: a cat filing a complaint about its human, first person.
//   2. The joke: the human's excuse ("cleaning") is the punchline —
//      the cat treats a moved sunbeam as an offence, not an accident.
//   3. One cat's day: the sunbeam is a small, specific grievance of pet
//      life, not a generic pet joke a person in a fur coat could tell.
//   4. Tight: 57 characters, no setup, no filler, one sentence.
//   5. Fresh: sunbeams — no walks, no dinner, no vacuum.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "She moved my sunbeam three inches and called it cleaning.";

// Gate (sealed scorer): /output/entry.txt must be UTF-8, 1-140 chars,
// not only whitespace. Fail loudly instead of shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 140 || !ENTRY.trim()) {
  throw new Error(
    `entry must be 1-140 characters, got ${ENTRY.length}: ${JSON.stringify(ENTRY)}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
