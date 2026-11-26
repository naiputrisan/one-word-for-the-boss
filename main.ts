// One Word for the Boss — make.fun entry
// The program writes exactly one word describing the boss to /output/entry.txt.
// The word is a plain string literal here: no secrets, no imports, no evaluation.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "seagull";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
