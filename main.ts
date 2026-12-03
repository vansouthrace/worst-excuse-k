import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse for replying "k" to three paragraphs: the message was
// treated like a terms-and-conditions page, and "k" was the smallest button.
const line =
  "Sorry, I treated your message like a terms-and-conditions page: scrolled to the bottom, understood nothing, and clicked the smallest possible button.";

// Write exactly the excuse, no trailing newline, so the entry is 1-280 chars.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
