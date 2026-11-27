// Statistik Indonesia — program penyerahan (Node 22, pustaka standar saja).
//
// Menyalin situs statis di app/ dan tangkapan layar di screenshots/ dari
// sebelah berkas ini ke direktori keluaran, lalu menulis dossier.json di sana
// dengan buildDossier dari vendor/makefun-frontend.ts (salinan kit, tidak diubah).
// Penilai membangun ulang dossier dari berkas yang sama dan membandingkannya
// byte demi byte, jadi program ini tidak boleh mengubah apa pun selama penyalinan.
//
// Di luar kontainer penilai, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Batas yang dipakai penilai untuk dossier: teks paling banyak 160 KiB,
// paling banyak 4 tangkapan layar @ 256 KiB, app/ paling banyak 993 entri
// dan 16 MiB. Program ini menulis seluruh /output di bawah batas platform
// (1.000 entri, 64 MiB) yang dipakai bersama app/, screenshots/, dan dossier.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
