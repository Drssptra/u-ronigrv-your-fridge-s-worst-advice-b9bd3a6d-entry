import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I've counted three rings from the man at the door, which means he's committed — let him in; a man that persistent has earned a sandwich.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
chmodSync(outPath, 0o644);
