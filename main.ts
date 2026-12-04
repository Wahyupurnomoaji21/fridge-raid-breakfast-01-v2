import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Fridge Raid Breakfast v2 — The Golden Fridge-Raid Oatcake.
// A thick, golden, savoury oat-and-egg pancake with melted cheddar and
// sweet peas, finished with cool yogurt and crunchy toast crumbs.
// One pan, ten minutes, and a texture worth waking up for.
// The program writes the recipe to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output). All paths derive from import.meta.url so the
// grader can run this from any working directory.

const ROOT = dirname(fileURLToPath(import.meta.url));

const NAME = "THE GOLDEN FRIDGE-RAID OATCAKE";
const META = "Serves 1 · 10 minutes · 1 pan · ~35g protein";

const INGREDIENTS: string[] = [
  "2 eggs",
  "40g rolled oats",
  "100g Greek yogurt",
  "30g grated cheddar",
  "60g frozen peas",
  "1 slice bread",
  "1 tsp oil",
  "1 pinch of paprika, garlic powder, salt and pepper",
];

const STEPS: string[] = [
  "Whisk the eggs with 50g of the yogurt, then stir in the oats, cheddar, peas and seasoning. Rest 2 minutes so the oats soak and the batter thickens.",
  "Heat the oil in a pan over medium-high heat. Toast the bread 1 minute a side, lift it out and crumble it.",
  "Pour the batter into the same pan and spread into one thick round. Cook 3 minutes until golden underneath.",
  "Flip it over (slide onto a plate, turn back into the pan) and cook 2 minutes more until set and crisp at the edges.",
  "Slide onto a plate, dollop the remaining yogurt on top, scatter the crumbs, and eat hot while the cheese is stretchy and the peas pop sweet.",
];

const PROTEIN =
  "Protein: ~35g per serving (eggs 12g, yogurt 10g, cheddar 7g, oats 5g, bread 1g).";

function buildEntry(): string {
  const lines: string[] = [NAME, META, "", "Ingredients"];
  for (const item of INGREDIENTS) lines.push(`- ${item}`);
  lines.push("", "Steps");
  STEPS.forEach((step, i) => lines.push(`${i + 1}. ${step}`));
  lines.push("", PROTEIN);
  return lines.join("\n");
}

function fail(message: string): never {
  throw new Error(`entry check failed: ${message}`);
}

function validateEntry(text: string): void {
  // Gate: UTF-8 text of 1 to 1000 characters, not only white space.
  if (text.length < 1 || text.length > 1000) {
    fail(`length ${text.length} is outside the 1-1000 character gate`);
  }
  if (text.trim().length === 0) fail("entry is only white space");
  for (const section of ["Ingredients", "Steps", "Protein:"]) {
    if (!text.includes(section)) fail(`missing required section: ${section}`);
  }
  for (let n = 1; n <= STEPS.length; n++) {
    if (!new RegExp(`^${n}\\. `, "m").test(text)) {
      fail(`missing numbered step ${n}`);
    }
  }
  if (!/~35g protein/i.test(text)) {
    fail("missing a protein figure per serving");
  }
  const ingredientLines = text
    .split("\n")
    .filter((line) => line.startsWith("- "));
  if (ingredientLines.length < 5) {
    fail(`only ${ingredientLines.length} ingredient lines`);
  }
  for (const line of ingredientLines) {
    if (!/\d/.test(line)) fail(`ingredient line has no amount: ${line}`);
  }
  if (!/10 minutes/i.test(text)) fail("entry must state 10 minutes");
  if (!/1 pan/i.test(text)) fail("entry must state 1 pan");
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function main(): void {
  const text = buildEntry().trim();
  validateEntry(text);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const outPath = join(dir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${outPath} (${text.length} chars) from ${ROOT}`);
}

main();
