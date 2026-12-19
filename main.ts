// Midnight Coffee — dukun22's entry for Kitchen Perfumery (Black Opium-inspired).
// A 30 g beginner batch at 17% fragrance oils: pear, pink pepper and orange
// blossom on top; black coffee and jasmine in the heart; vanilla, patchouli
// and cedarwood in the base, in perfumer's alcohol. Writes /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `Midnight Coffee — Black Opium-inspired kitchen perfume, 30 g, 17% oils
Weigh on a 0.01 g scale into a clean glass bottle:
TOP: pear fragrance oil 0.36 g (1.2%), pink pepper oil 0.18 g (0.6%), orange blossom fragrance oil 0.45 g (1.5%)
HEART: black coffee fragrance oil 1.35 g (4.5%), jasmine fragrance oil 0.60 g (2%)
BASE: vanilla fragrance oil 1.20 g (4%), patchouli oil 0.42 g (1.4%), cedarwood oil 0.54 g (1.8%)
Perfumer's alcohol (or 190-proof ethanol) 24.90 g (83%). Total 30.00 g = 100%.
Steps: 1) Add base, heart, then top oils; swirl 1 min. 2) Add half the alcohol, cap, shake gently, rest 24 h. 3) Add the rest, shake, label name + date.
Macerate 3-4 weeks cool and dark; shake daily week 1, then weekly. Harsh at first — coffee and vanilla round out as it cures. Decant to a spray bottle, leaving sediment.
Safety: patch-test one spray inside the elbow; wait 24-48 h, stop if itching/redness. Avoid eyes, broken skin, children and flames (flammable). Store from heat/sunlight.`;

const ENTRY_NAME = 'Midnight Coffee — 30 g, 17% oils, 8 notes, 3-4 week maceration';
console.log('Handing in:', ENTRY_NAME, `(${ENTRY.length} characters)`);
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
