import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Mercury enters your on-call rotation this week: a 3 a.m. page, a one-line fix, and a postmortem that blames the stars.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
