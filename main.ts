import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "Today I'll drink the water, answer that message, and be in bed by ten like a functioning adult, I tell the bathroom mirror, toothpaste on my chin, still wearing yesterday's shirt.";

// One sentence, well under the 240-character gate; no second thought.
const checked: string = line.length <= 240 ? line : line.slice(0, 240);

function main(): void {
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "output";
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), checked + "\n", "utf8");
  } catch {
    try {
      mkdirSync("output", { recursive: true });
      writeFileSync(join("output", "entry.txt"), checked + "\n", "utf8");
    } catch {
      // Nothing else sensible to do; still exit cleanly below.
    }
  }
}

main();
