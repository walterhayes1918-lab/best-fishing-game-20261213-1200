// PIP & THE OLD ONE — entry point.
// The game is one self-contained HTML file under game/. This entry copies the
// playable build (and its screenshots) into the output directory so the
// grader can open exactly what was judged, offline, with no dependencies.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

// Clear the entries inside the output dir, never the directory itself:
// removing /output outright fails in the scorer sandbox (EACCES).
mkdirSync(out, { recursive: true });
for (const name of readdirSync(out)) {
  rmSync(join(out, name), { recursive: true, force: true });
}

cpSync(join(here, "game"), join(out, "game"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}
cpSync(join(here, "README.md"), join(out, "README.md"));

console.log("PIP & THE OLD ONE: game written to", out);
console.log("Open game/index.html — hold to charge, release to cast.");
console.log("Dodge on the way down, snag on the way up, switch lure colour (1/2/3)");
console.log("when the fish learn it. Ten casts. The Old One is waiting at the bottom.");
