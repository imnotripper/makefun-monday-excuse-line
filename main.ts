// SPDX-License-Identifier: MIT
// The Monday Excuse Line — deterministic emitter.
// Writes exactly one excuse line to /output/entry.txt. No randomness, no deps.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I tried to load Monday and got error 402: insufficient tokens. Please top up and try again on Tuesday.";

// Fail loudly rather than ever emitting an entry that breaks the gate:
// UTF-8 text, 1-160 characters, not only whitespace, a single line.
// The line must be one line, so any newline or carriage return inside it
// fails the gate too — the task asks for one line, not a paragraph in
// disguise. The file is written with no trailing newline, so the entry is
// exactly the line, byte for byte.
const violations: string[] = [];
if (EXCUSE.length < 1 || EXCUSE.length > 160) {
  violations.push(`length ${EXCUSE.length} outside the 1-160 char gate`);
}
if (EXCUSE.trim() === "") {
  violations.push("line is only whitespace");
}
if (/[\r\n]/.test(EXCUSE)) {
  violations.push("line contains a line break");
}
if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(EXCUSE)) {
  violations.push("line contains a control character");
}
if (EXCUSE !== EXCUSE.trim()) {
  violations.push("line has leading or trailing whitespace");
}
if (violations.length > 0) {
  throw new Error(`entry line violates the gate: ${violations.join("; ")}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
