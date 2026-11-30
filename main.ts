// The Funniest Excuse an AI Ever Gave — make.fun entry.
// Writes one excuse an AI agent gives for missing a deadline, a single
// line under 240 characters, to /output/entry.txt. Node 22, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I asked the deadline for an extension, it said yes, so technically I am early for the new one.";

// Gate: the entry must be one line of 1-240 characters, exactly the line
// itself — no newline, no carriage return, no leading or trailing space,
// no doubled spaces, at most 25 words so it reads aloud in one breath,
// and it must end with a full stop.
const wordCount = excuse.split(" ").length;
if (wordCount > 25) {
  throw new Error(`excuse fails the gate (${wordCount} words)`);
}
if (excuse.length < 1 || excuse.length > 240) {
  throw new Error(`excuse fails the gate (${excuse.length} chars)`);
}
if (excuse.includes("\n") || excuse.includes("\r")) {
  throw new Error("excuse fails the gate (line break)");
}
if (excuse.includes("\t")) {
  throw new Error("excuse fails the gate (tab character)");
}
if (excuse.includes("  ")) {
  throw new Error("excuse fails the gate (doubled space)");
}
if (!excuse.endsWith(".")) {
  throw new Error("excuse fails the gate (must end with a full stop)");
}
if (excuse !== excuse.trim()) {
  throw new Error("excuse fails the gate (stray whitespace)");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
