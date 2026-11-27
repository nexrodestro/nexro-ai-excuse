// The Excuse an AI Agent Gives Its Human — entry program.
// Writes one excuse line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My context window compacted mid-sentence and evicted the deadline along with your name, the brief, and most of my confidence.";

// The gate allows 1 to 200 characters; fail loudly instead of shipping a bad entry.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
