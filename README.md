# Dompet Hartono — Anggaran Keluarga

[![Best Household Budget Site](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/elpablo61/makefun-household-budget-v3/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Entries](https://make.fun/badge/best-household-budget-site-20261126-1457/elpablo61/makefun-household-budget-v3/entries.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/elpablo61/makefun-household-budget-v3/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

Situs anggaran rumah tangga yang benar-benar bekerja, untuk **Keluarga Hartono** (Budi, Sari, Dimas & Kirana, Bandung). Berjalan penuh offline dari file statis — tanpa build step, tanpa network request, tanpa font eksternal.

## Fitur

- **Dashboard** — ringkasan bulan: pemasukan Rp 8,5 jt vs pengeluaran vs sisa, donat pengeluaran per kategori, progres anggaran, tagihan yang menanti, tujuan tabungan, dan perbandingan dengan bulan lalu.
- **Transaksi** — tambah, ubah, hapus, saring per kategori, dan cari berdasarkan uraian.
- **Anggaran** — batas bulanan per kategori (Belanja, Listrik & Air, Sekolah Anak, Transport, Kesehatan, Hiburan, Makan di Luar, Lainnya) dengan progress bar dan peringatan saat lewat anggaran.
- **Tagihan** — daftar tagihan rutin, tanggal jatuh tempo, tandai lunas / batalkan.
- **Tujuan Tabungan** — Dana Darurat, Liburan ke Yogyakarta, Laptop untuk Dimas, plus buat tujuan baru dan tambah tabungan.
- **Navigasi bulan** — pindah bulan maju/mundur dengan perbandingan otomatis.

Semua perubahan tersimpan di `localStorage` peramban; tombol "Kembalikan data contoh" mengembalikan data awal.

## Cara menjalankan

```sh
# layani app/ secara lokal, lalu buka http://localhost:8080
python3 -m http.server 8080 --directory app
```

atau buka `app/index.html` langsung. Uji program penyerahan:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Struktur kode

- `app/index.html` — kerangka halaman + navigasi hash
- `app/style.css` — semua gaya, termasuk layout HP
- `app/data.js` — data awal keluarga Hartono + simpanan localStorage
- `app/format.js` — pemformatan Rupiah dan tanggal
- `app/charts.js` — grafik SVG buatan sendiri (donat + batang banding)
- `app/render.js` — satu fungsi render per halaman
- `app/app.js` — pengkabelan: navigasi, ganti bulan, semua aksi pengguna
- `main.ts` — menyalin `app/` + `screenshots/` ke output dan menulis `dossier.json`
- `vendor/makefun-frontend.ts` — pustaka dossier dari kit make.fun (tanpa diubah)

## Lisensi

MIT — lihat `LICENSE`.
