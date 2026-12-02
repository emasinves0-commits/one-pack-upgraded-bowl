// Entry program for the one-pack bowl bounty: emits the recipe text file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const bowlText: string = "CRUMB HOT-SOUR BOWL - 1 pack instant noodles\n500ml water, seasoning, 1 tbsp rice vinegar, 1 tsp tomato paste, 1/2 tsp each white pepper, sugar, 1 tsp soy, 5g butter, 1 tsp sesame oil, 80g tofu, 80g mushrooms, 5g garlic, 40g spinach, 10g spring onion, 1 egg beaten, 20g crumbs, 1 tsp chilli flakes.\n1. Snap 20g off, crush. Pot, medium, dry: toast 2 min, golden. Half in bowl, half aside.\n2. Same pot, high: butter, mushrooms 3 min, hard-browned. Garlic + paste 30 sec, dark. Vinegar splash. Water + tofu in, boil.\n3. Rest of brick in, medium-high, 90 sec. Lift noodles out; low simmer.\n4. Seasoning, vinegar, pepper, sugar, soy in. Drizzle egg, stir one way 20 sec = ribbons. Spinach 20 sec. Taste: sour, savoury.\n5. Noodles back 30 sec; pour over crumbs. Sesame oil, chilli flakes, spring onion over.\nVariations: 1) 70g chicken for tofu (boil 3 min). 2) 40g peas with spinach.\nTips: 1) Two-stage: springy, never soggy. 2) Bowl crumbs rich-soft; top crunchy. 3) Vinegar late: bright, balanced.";

// The bounty accepts a plain-text entry between 1 and 1000 characters,
// and whitespace alone does not count as an entry.
function checkLength(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry length ${text.length} outside 1..1000`);
  }
}

function emitEntry(): void {
  checkLength(bowlText);
  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "entry.txt"), bowlText, "utf8");
}

emitEntry();
