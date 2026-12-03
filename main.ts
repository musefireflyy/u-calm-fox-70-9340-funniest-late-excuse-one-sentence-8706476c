// Funniest Late Excuse: one sentence, judged.
// This program writes the entry text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Final excuse: the satnav moves the meeting in time, and rush hour
// turns the tables by complaining about the narrator.
const excuse =
  "Sorry I'm late — my GPS insisted the meeting had moved to 2009, and by the time I argued it back to today, rush hour had already filed a complaint about me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
