// Dompet Hartono — main.ts (Node 22, pustaka standar saja).
//
// Tugas program ini satu saja: menyerahkan situs ke penilai. Ia menyalin
// folder app/ dan screenshots/ dari samping file ini ke direktori keluaran,
// lalu menulis dossier.json di sana dengan buildDossier dari pustaka
// make.fun yang sudah di-vendor di vendor/makefun-frontend.ts.
//
// Di luar kontainer penilai, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Dua kali jalan harus menghasilkan byte yang sama persis.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const akarRepo = fileURLToPath(new URL('.', import.meta.url));
const keluaran = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(keluaran, { recursive: true });
cpSync(join(akarRepo, 'app'), join(keluaran, 'app'), { recursive: true });
mkdirSync(join(keluaran, 'screenshots'), { recursive: true });
if (existsSync(join(akarRepo, 'screenshots'))) {
  cpSync(join(akarRepo, 'screenshots'), join(keluaran, 'screenshots'), { recursive: true });
}

// Batas-batas yang dipakai penilai untuk dossier: teks paling banyak
// 160 KiB, paling banyak 4 tangkapan layar @ 256 KiB, app/ paling banyak
// 993 berkas dan 16 MiB — semuanya dijaga di sini supaya dossier yang
// ditulis sama dengan yang ditulis ulang oleh penilai.
const dossier = buildDossier(keluaran, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(keluaran, 'dossier.json'), dossier);

// Ringkasan ke stderr saja (stdout tetap bersih, isi /output tak berubah
// sehingga dua kali jalan tetap menghasilkan byte yang sama persis).
process.stderr.write('Dompet Hartono: dossier.json ' + dossier.length + ' byte ditulis ke ' + keluaran + '\n');
