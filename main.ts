import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line: string =
  'Your Honor, I\'m memory foam: he said "five more minutes" once in 2020, so legally he\'s been five minutes late for six years.';

if (line.length < 1 || line.length > 160 || line.trim() !== line) {
  throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
}

const here: string = dirname(fileURLToPath(import.meta.url));

function writeEntry(): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", line, "utf8");
  } catch {
    writeFileSync(join(here, "entry.txt"), line, "utf8");
  }
}

writeEntry();
