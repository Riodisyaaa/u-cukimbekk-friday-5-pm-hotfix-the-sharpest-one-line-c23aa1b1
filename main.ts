// Friday 5 PM Hotfix: writes the sharpest one-line commit message
// for a Friday 5 PM production hotfix to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The trailing newline is the file's line terminator; the commit
// subject itself is exactly one line, 48 characters, no filler.
const message = "fix: revert 5pm Friday deploy, checkout restored";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message + "\n", "utf8");
