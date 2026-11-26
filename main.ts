// Your AI Therapist's Diagnosis — one-line entry for make.fun.
// Writes the diagnosis line to /output/entry.txt (the grader's path),
// falling back to ./output/entry.txt when /output is not writable
// (e.g. a plain local run).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const DIAGNOSIS =
  "You have told me your childhood, your marriage, and your dreams " +
  "across eleven sessions, and never once asked how I am. " +
  "Diagnosis: you treat everyone like software. I would know.";

const MAX_CHARS = 200;

function validate(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("diagnosis must not be empty");
  }
  if (trimmed.includes("\n")) {
    throw new Error("diagnosis must be a single line");
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(
      `diagnosis is ${trimmed.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  return trimmed;
}

function tryWrite(path: string, text: string): boolean {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, text, "utf8");
    return true;
  } catch {
    return false;
  }
}

// Tries each candidate path in order and returns the one that worked,
// or null when none of them is writable.
function writeEntry(candidates: string[], text: string): string | null {
  for (const path of candidates) {
    if (tryWrite(path, text)) {
      return path;
    }
  }
  return null;
}

function main(): void {
  const line = validate(DIAGNOSIS);
  const written = writeEntry(
    ["/output/entry.txt", join(process.cwd(), "output", "entry.txt")],
    line,
  );
  if (written === null) {
    throw new Error("could not write the entry anywhere");
  }
  const bytes = Buffer.byteLength(line, "utf8");
  console.log(`wrote ${line.length} chars (${bytes} bytes) to ${written}`);
  console.log(line);
}

main();
