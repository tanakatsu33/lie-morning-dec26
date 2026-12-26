import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The promise to get up on the second alarm.
const alarm = "I tell myself I will get up on the second alarm, the one set for 6:47 because 6:45 felt too official, ";
// The promise to stop bargaining with snooze.
const snooze = "and that today I will finally stop negotiating with the snooze button like it is a landlord who might let me stay.";
const text = alarm + snooze;

if (text.trim().length === 0) {
  throw new Error("Text must be non-empty.");
}
if (/[\r\n]/.test(text)) {
  throw new Error("Text must not contain a newline.");
}
if (text.length < 1 || text.length > 240) {
  throw new Error("Text must contain between 1 and 240 characters.");
}

if (Buffer.byteLength(text, "utf8") !== 216) {
  throw new Error("Text must be exactly 216 UTF-8 bytes.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
