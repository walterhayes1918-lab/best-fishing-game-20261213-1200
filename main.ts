// Entry point for THE POND REMEMBERS on make.fun.
//
// The deliverable is a static, offline game plus its screenshots. This
// script refreshes the output folder with both and asks the vendored
// helper to describe them in a dossier. The output folder itself is
// kept in place; only what sits inside it is replaced.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");

if (out === here || out.startsWith(here + sep)) {
  console.error("Output directory must live outside the repository: " + out);
  process.exit(1);
}

mkdirSync(out, { recursive: true });
for (const entry of readdirSync(out)) {
  rmSync(join(out, entry), { recursive: true, force: true });
}

for (const part of ["game", "screenshots"]) {
  const from = join(here, part);
  if (!existsSync(from)) {
    console.error("Missing required directory: " + from);
    process.exit(1);
  }
  cpSync(from, join(out, part), { recursive: true });
}

const dossier = await buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});

const dossierFile = join(out, "dossier.json");
if (!existsSync(dossierFile) && dossier !== undefined) {
  const body =
    typeof dossier === "string" ? dossier
    : ArrayBuffer.isView(dossier) ? new TextDecoder().decode(dossier as ArrayBufferView)
    : JSON.stringify(dossier, null, 2);
  writeFileSync(dossierFile, body.endsWith("\n") ? body : body + "\n");
}
if (!existsSync(dossierFile)) {
  console.error("No dossier.json was produced; failing the build.");
  process.exit(1);
}
console.log("THE POND REMEMBERS built into " + out);
console.log("game files: " + readdirSync(join(out, "game")).length +
            ", screenshots: " + readdirSync(join(out, "screenshots")).length);
