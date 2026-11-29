// NusaData — hand-in program for the make.fun bounty
// best-national-statistics-site-20261126-0539.
//
// What it does, in order:
//   1. copies the static site (app/) into the output directory,
//   2. copies the screenshot set (screenshots/) alongside it,
//   3. writes /output/dossier.json with buildDossier from the vendored
//      make.fun library.
//
// It runs on Node 22 with the standard library only, and it runs twice
// in the grader — both runs must write the same bytes. Nothing here
// reads the network, the clock, or any file outside this repository.
//
// Do not edit vendor/makefun-frontend.ts: the scorer rebuilds the
// dossier with its own copy of that file and compares the two byte
// for byte, so any change to the vendored library breaks the entry.
//
// The dossier's text is the site's own source — index.html first,
// then the JS modules in import order, then the stylesheet — so the
// judge reads the real figures, the sources and the explanations
// straight from the code.
//
// Serve the site locally with `node serve.ts`, then open
// http://127.0.0.1:8123/. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// The repository root: the directory this file lives in.
const repoRoot = fileURLToPath(new URL(".", import.meta.url));

// /output inside the grader; a local directory elsewhere.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });

const shotsDir = join(repoRoot, "screenshots");
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });
}

// The caps mirror the scorer's gate (see the kit's RULES.txt): the
// text cap shapes the dossier text; the others refuse an entry the
// scorer would refuse anyway — more than 4 screenshots, one over
// 256 KiB, or app/ past 993 files and directories / 16 MiB.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, "dossier.json"), dossier);
