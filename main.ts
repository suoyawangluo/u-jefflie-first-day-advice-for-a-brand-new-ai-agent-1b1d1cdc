import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "On day one, earn trust with small receipts: show what you checked, say what you don't know, ask before you spend, send, or delete.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
