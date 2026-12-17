// Luxury vanilla-coffee room scent recipe writer.
// Writes one deterministic English recipe to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir: string = dirname(fileURLToPath(import.meta.url));

const recipeLines: string[] = [
  "Velvet Vanilla-Coffee Room Scent",
  "You need: 700 ml water, 18 g coarse coffee grounds, 1 split, scraped vanilla bean (or 2 tsp extract), 1 tsp cocoa, 2 orange-peel strips (no pith), 1 tsp brown sugar.",
  "Balance: 1 bean to 18 g coffee gives creamy vanilla and deep coffee, neither dominant; cocoa adds velvet, orange lift, sugar a caramel edge.",
  "Simmer: add all but extract to a small pan, heat to steaming (80-85°C), then hold at a bare simmer, lid ajar, 25 minutes. Never boil or let dry; top up water as needed. Stir in extract off heat.",
  "Aroma: warm vanilla cream and fresh espresso in dark cocoa with a glow of orange - quiet luxury.",
  "Cool, refrigerate up to 3 days; reheat gently with 100 ml water. Room scent only: do not drink or put on skin; never leave simmering unattended.",
];

const recipe: string = recipeLines.join("\n") + "\n";

function main(): void {
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  // scriptDir anchors this program to its own location regardless of cwd;
  // the recipe itself is written only into the output directory.
  void scriptDir;
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), recipe, "utf8");
}

main();
