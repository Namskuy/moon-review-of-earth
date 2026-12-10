// One Line: The Moon's Review of Earth
// Writes exactly one line (136 chars) in the Moon's voice to entry.txt.
// The line is a constant: the entry must be deterministic and byte-identical
// on every run, so no randomness, no clock, no environment input is used.
//
// The line (funnel winner, see FUNNEL.md): the Moon's secret is the real
// 3.8 cm/year lunar recession — four billion years of pulling tides, and it
// is quietly leaving while the one species that waves back hasn't noticed.
// Tides + lights + staring-back species: all three brief elements in one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I pulled your tides four billion years, watched your lights blink on, and I drift 3.8 centimetres a year. The waving ape hasn't noticed.";

// Gate guard: the sealed scorer accepts 1–140 chars of non-whitespace UTF-8.
// Fail loudly here rather than shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
