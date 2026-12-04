// Wallet Horoscopes for Next Week — make.fun entry
// Writes one line (at most 20 words) to /output/entry.txt:
// next week's horoscope for a crypto wallet, judged by a tired degen.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The stars say next week you'll buy the dip, watch it dip further, and rename the loss a long-term hold.";

// Gate: one line, at most 20 words, 1–140 characters.
const words = ENTRY.trim().split(/\s+/).length;
if (ENTRY.length < 1 || ENTRY.length > 140 || words > 20) {
  throw new Error(
    `entry fails the gate: ${ENTRY.length} chars, ${words} words (need 1–140 chars, at most 20 words)`,
  );
}

// Honour the harness output dir when set; default to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
