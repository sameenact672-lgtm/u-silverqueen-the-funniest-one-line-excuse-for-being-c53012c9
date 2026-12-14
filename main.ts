import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late: I snoozed my alarm with the confidence of someone who'd never met me before.";

// Self-check against the gate before writing: 1-140 characters, one line,
// not only white space, and a single sentence ending with a full stop.
const chars = [...line].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}
if (!line.trim() || /[\r\n]/.test(line)) {
  throw new Error("entry must be one non-blank line");
}
if (!line.endsWith(".") || line.slice(0, -1).includes(".")) {
  throw new Error("entry must be a single sentence ending with a full stop");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
