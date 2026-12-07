// Ember Post — hand-in program, revised. Node 22 stdlib only.
// Copies game/ and screenshots/ from this repository into the output
// directory (MAKEFUN_OUTPUT_DIR outside the grader, /output inside it),
// then writes the dossier exactly as buildDossier produces it, so the
// gate's rebuild matches byte for byte. Deterministic: entries are
// copied in sorted name order, file bytes are never touched.
//
// Grader safety: the output directory is a root-owned mount point, so
// it is never removed, renamed, or chmodded — only entries inside it
// are cleaned. Repository paths resolve from this file's location (or
// MAKEFUN_BOT_DIR), never from the process cwd, which is / in the
// grader. The repository is read-only there, so copied files land
// 0444; each copy is chmodded 0644 and each created directory 0755.
import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const root = process.env.MAKEFUN_BOT_DIR || fileURLToPath(new URL('.', import.meta.url));

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(src, dest) {
  mkdirSync(dest, { recursive: true });
  chmodSync(dest, 0o755);
  const names = readdirSync(src).sort();
  for (const name of names) {
    const from = join(src, name);
    const to = join(dest, name);
    if (statSync(from).isDirectory()) copyTree(from, to);
    else {
      cpSync(from, to);
      chmodSync(to, 0o644);
    }
  }
}

mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
copyTree(join(root, 'game'), join(outDir, 'game'));
if (existsSync(join(root, 'screenshots'))) {
  copyTree(join(root, 'screenshots'), join(outDir, 'screenshots'));
}
const dossier = buildDossier(outDir, CAPS);
writeFileSync(join(outDir, 'dossier.json'), dossier);
chmodSync(join(outDir, 'dossier.json'), 0o644);
// end of hand-in
