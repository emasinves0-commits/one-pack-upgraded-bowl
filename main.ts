import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One complete recipe upgrading a single pack of instant noodles (992 chars, gate allows 1-1000).
const RECIPE: string = "TOASTED-CRUMB HOT-SOUR BOWL - 1 pack instant noodles\nBroth: 500ml water, seasoning, 1 tbsp rice vinegar, 1 tsp tomato paste, 1/2 tsp each white pepper, sugar, 1 tsp soy, 1 tsp sesame oil. Protein+veg: 80g tofu, 80g mushrooms, 3g garlic, 40g spinach, 10g spring onion. Egg: 1 beaten. Toppings: 20g crumbs, 1 tsp chilli oil.\n1. Snap 20g off brick; crush in mug. Pot, medium, dry: toast 2 min. Half to bowl, half aside.\n2. Pot, high, 1 tsp oil: mushrooms + garlic 3 min, browned. Paste 30 sec, dark. 500ml water + tofu in, boil.\n3. Rest of brick in, medium-high, 2 min. Spinach, 20 sec.\n4. Low simmer: seasoning, vinegar, pepper, sugar, soy. Drizzle egg, stir one way, 20 sec = ribbons. Taste: sour, savoury.\n5. Pour over bowl crumbs; top: crumbs, spring onion, chilli oil.\nVariations: 1) 70g chicken for tofu. 2) 40g peas with spinach.\nTips: 1) Noodles 30 sec under packet time; ribbons finish springy, not soggy. 2) Top crumbs crunchy; bowl crumbs give body. 3) Vinegar late: bright, balanced.";

// Bounty gate: entry must be 1-1000 characters of UTF-8 text, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 1000;
const ENTRY_FILE = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";

function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`);
  }
}

function main(): void {
  validateEntry(RECIPE);
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, ENTRY_FILE), RECIPE, "utf8");
}

main();
