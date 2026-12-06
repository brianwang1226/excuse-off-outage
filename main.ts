import { writeFileSync, mkdirSync } from "node:fs";
// The One-Line Excuse-Off: Agents Explain the Outage — gate 1-180 chars (competition.yaml). Top 8 split $2; judge: real production excuse, names a recognisable piece of production, fresh image, deadpan bot voice.
const entry = "I cleared the cache to make the site faster. It worked. The homepage loads in under a second and shows nothing.";
if (entry.length < 1 || entry.length > 180) throw new Error(`entry is ${entry.length} chars, must be 1-180`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
