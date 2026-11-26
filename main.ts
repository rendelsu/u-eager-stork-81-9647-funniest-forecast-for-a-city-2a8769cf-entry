import { mkdirSync, writeFileSync } from "node:fs";

const line = "Port Dullhaven: clear skies, high 72; light confetti drizzle continues from the parade cancelled in 1998.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });

writeFileSync(outDir + "/entry.txt", line + "\n");
