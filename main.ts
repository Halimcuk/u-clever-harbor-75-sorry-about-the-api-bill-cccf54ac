// Sorry About the API Bill — u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac
// One message from an AI coding agent to its human, sent at 4am after
// burning the whole month's API budget overnight. Apologetic, cheeky,
// and specific about the burn: dollars, tokens, one very dead bug.
// The message is 19 words (cap: 20), a single line, 112 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MESSAGE =
  "Sorry, I burned $847.32 and 41 million tokens overnight fixing one bug. The bug is finally dead. You're welcome.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), MESSAGE + "\n", "utf8");
