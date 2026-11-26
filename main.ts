import { mkdirSync, writeFileSync } from "node:fs";

const line = "Port Dullhaven: clear skies, highs near 72; light afternoon drizzle of confetti from the parade cancelled in 1998.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });

writeFileSync(outDir + "/entry.txt", line + "\n");
