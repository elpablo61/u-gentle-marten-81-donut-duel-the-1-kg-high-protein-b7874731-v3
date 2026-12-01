import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `1 kg High-Protein Donuts — soft, tall, crisp, never greasy.

Dough (24): 1000 g high-protein flour, 11 g instant yeast, 120 g sugar, 15 g salt, 2 eggs (100 g), 450 ml warm milk (35°C), 80 g soft butter.

1. Mix flour, yeast, sugar, salt. Add eggs and milk; knead 12 min until smooth and stretchy (windowpane). Knead in butter 3 min more. Rest 15 min so strong flour relaxes.
2. Proof 60–90 min until doubled. Roll 1.5 cm thick, cut 8 cm rings. Proof 30–45 min until puffy; poke test: dent springs back slowly.
3. Fry at 175°C, 60–90 sec per side, 3–4 at a time, until deep gold. Drain on a rack.

Toppings: (a) Vanilla glaze — 200 g icing sugar + 3 tbsp milk + 1 tsp vanilla; dip warm. (b) Cinnamon sugar — toss hot donuts in 100 g sugar + 2 tsp cinnamon.

Tips: 1) Keep oil at 175°C (thermometer!) — cooler oil soaks in and turns greasy. 2) Never crowd the pot — the oil temperature crashes and the rise stalls. 3) Glaze while warm, cool on a rack, so the crumb stays soft, never soggy.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Gate: entry.txt must be 1–1000 chars of UTF-8 text; this recipe is kept under it.
// Guard: refuse to write an entry outside the 1–1000 char window.
if (recipe.length < 1 || recipe.length > 1000) throw new Error(`entry length ${recipe.length} outside 1-1000 chars`);
writeFileSync(`${outDir}/entry.txt`, recipe, "utf8");
