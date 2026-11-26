// One Word for the Boss — make.fun entry
// The program writes exactly one word describing the boss to /output/entry.txt.
// The word is a plain string literal here: no secrets, no imports, no evaluation.
//
// The word: "seagull" — the boss who flies in, makes a lot of noise, craps
// all over your work, and flies out again. Deliberately not the first word
// anyone reaches for ("micromanager", "tyrant"); the seagull is the boss
// every office recognises the moment they hear it.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "seagull";
const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, WORD, "utf8");
