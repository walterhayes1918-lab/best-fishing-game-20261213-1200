// THE POND REMEMBERS — make.fun entry point.
//
// The game is one self-contained HTML file under game/, with four frozen
// screenshot states under screenshots/. This entry copies both trees into
// the output directory the grader provides and writes the dossier the
// blind judges read, built by the vendored kit helper.
//
// Polish round (2026-12-14): side-view presentation rebuild, same memory
// rule, same ablation numbers. Screenshots are the new frozen states.
//
// Output contract: MAKEFUN_OUTPUT_DIR names the destination. The directory
// itself is never removed (the scorer sandbox forbids that); only the
// entries inside it are cleared before writing.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function prepareOutput(dir: string): void {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function copyTree(name: string): void {
  cpSync(join(repoRoot, name), join(outputDir, name), { recursive: true });
}

prepareOutput(outputDir);
copyTree('game');
copyTree('screenshots');

const dossier = buildDossier(repoRoot, {
  text_max_bytes: 4 * 1024 * 1024,
  screenshots: { max: 4, max_bytes: 1024 * 1024 },
  game_max_files: 64,
  game_max_bytes: 4 * 1024 * 1024,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);

console.log(
  `THE POND REMEMBERS: game + screenshots copied, dossier ${dossier.byteLength} bytes -> ${outputDir}`,
);
