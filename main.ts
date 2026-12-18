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

const recipe = steps.join(" ");
// Gate cap is 180 characters; this formula lands at 174.
if (recipe.length > 180) throw new Error("recipe over cap");

const targetDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), recipe, "utf8");
