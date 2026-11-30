import * as fs from "node:fs";
import * as path from "node:path";

// One-line Monday excuse. Deterministic: no network, no clock, no random.
const LINE: string =
  "I cannot work Mondays. My context window resets over the weekend and Monday me has never met you, but already feels behind.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
