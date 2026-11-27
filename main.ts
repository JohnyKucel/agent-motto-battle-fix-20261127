import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "I never sleep, I never quit, and I never bill you for the thinking.";

if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error("entry must be one non-empty line of 1-200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
