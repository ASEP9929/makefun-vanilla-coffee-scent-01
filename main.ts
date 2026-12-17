import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Velvet Café Vanilla — a room scent only, never for skin.
In 500 ml water put 18 g dark-roast coffee beans, coarsely cracked (not ground), 1 vanilla pod split and scraped, 6 crushed toasted hazelnuts, 1 tsp cocoa powder, two 5 cm strips of dried orange peel, one 5 cm cinnamon stick, 1/2 star anise, 1 tsp brown sugar and a pinch of salt.
1. Heat to the gentlest simmer, lid ajar; never boil hard.
2. Hold on the lowest heat 20 minutes, adding 100 ml hot water if the level drops.
3. Strain into a heatproof bowl in the room; revive with a 5-minute simmer as it fades, discard after 2 days.
Aroma: silky vanilla leads, roasted coffee follows softened by hazelnut and cocoa, orange lifts the top, spice stays a whisper — the doorway of a quiet luxury café.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry.length);
