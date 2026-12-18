// Cold brew concentrate, weighed end to end so a new barista can
// repeat the same cup: ratio, grind size, water temperature, steep,
// double paper strain without squeezing, then a measured serve.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const steps: string[] = [
  "100g coarse 900um coffee + 500g 4C water (1:5) + 0.5g salt;",
  "stir 10s till wet, seal fridge 16h.",
  "Paper-strain twice, never squeeze bitter fines.",
  "Serve 1:1, 100g+100g, 80g ice.",
];

const targetDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), steps.join(" "), "utf8");
