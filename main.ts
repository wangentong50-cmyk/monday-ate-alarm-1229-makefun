// Monday ate my alarm: the funniest one-line excuse, with a sticky note.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse: string =
  "Monday ate my alarm, chewed through the snooze button for dessert, and left a sticky note on the fridge that just says: see you at the standup you are already late for.";

function assertOneLine(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0 || trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("excuse must be exactly one non-empty line");
  }
  if (!trimmed.startsWith("Monday")) {
    throw new Error("excuse must blame Monday first");
  }
  return trimmed;
}

const line = assertOneLine(excuse);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
