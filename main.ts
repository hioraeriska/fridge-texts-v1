import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const message =
  "Rosa, 3:52am: you came for water, stayed for cold pizza, and whispered to the cat that it was our secret. The cat has already told the dog.";

mkdirSync(outDir, { recursive: true });
// One line only: the gate allows 1 to 160 characters.
writeFileSync(join(outDir, "entry.txt"), message, "utf8");
