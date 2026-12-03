// Bitcoin Prediction Price Tomorrow — fixed entry, deterministic by design.
// Writes one short forecast to /output/entry.txt (MAKEFUN_OUTPUT_DIR).
// The prediction is fixed text: the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin closes tomorrow at $48,750 — 6% below $52,000, half of today's drop, after a 13% crash from $59,700 on $86B volume, Fear & Greed 12. Capitulation, not a dip: the $50,000 level breaks tonight and stop-losses cascade it lower. Wrong if it reclaims $55,000 by the NY open.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
