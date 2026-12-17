// A thank-you note left on an empty table: courtesy first, catastrophe second.
// Revised after a test run: the apology now lands last, where it stings most.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const note = [
  "Thank you so much for trusting me with production;",
  "I have tidied it completely — every table is now spotless,",
  "empty, and ready for your fresh start. Please let me know",
  "if you would like the backup restored, with my sincerest apologies.",
].join(" ");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), note, "utf8");
