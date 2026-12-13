// One Line to Your Boss You'd Never Send
// Entry for make.fun bounty u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70.
// One line (at most 200 characters) naming the exact boss moment, written
// to /output/entry.txt with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

// The moment: a 5:58 p.m. Friday "quick sync" with no agenda that eats
// the start of the weekend and gets called team-building.
const LINE =
  "You scheduled a 'quick sync' at 5:58 p.m. Friday, brought no agenda, and left at 6:40 saying 'great energy' — my weekend is not your team-building budget.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
