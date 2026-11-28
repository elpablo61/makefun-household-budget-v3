// Dompet Hartono — render.js: mengubah state menjadi HTML tiap halaman.
// Satu fungsi render per halaman; semuanya membaca dari data.js + format.js.
import { KATEGORI, WARNA_KATEGORI, keluarPerKategori, ringkasanBulan, bulanSebelumnya, labelBulan, transaksiBulan } from './data.js';
import { rupiah, rupiahSingkat, persen, tanggalPendek } from './format.js';
import { donatPengeluaran, batangBanding } from './charts.js';

function lolosHtml(teks) {
  return String(teks ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ---- Dashboard ----
export function renderDashboard(state) {
  const bulan = state.bulan;
  const ring = ringkasanBulan(state, bulan);
  const lalu = bulanSebelumnya(bulan);
  const ringLalu = ringkasanBulan(state, lalu);
  const perKat = keluarPerKategori(state, bulan);
  const tingkatTabung = ring.masuk > 0 ? ring.sisa / ring.masuk : 0;

  const selisihKeluar = ringLalu.keluar > 0 ? (ring.keluar - ringLalu.keluar) / ringLalu.keluar : 0;
  const arah = selisihKeluar <= 0
    ? '<span class="naik">▼ hemat ' + persen(Math.abs(selisihKeluar)) + ' dari ' + labelBulan(lalu) + '</span>'
    : '<span class="turun">▲ naik ' + persen(selisihKeluar) + ' dari ' + labelBulan(lalu) + '</span>';

  const dataDonat = KATEGORI.map((k) => ({ label: k, nilai: perKat[k], warna: WARNA_KATEGORI[k] }))
    .filter((d) => d.nilai > 0)
    .sort((a, b) => b.nilai - a.nilai);
  const legenda = dataDonat.map((d) =>
    '<li><span class="titik" style="background:' + d.warna + '"></span>' + lolosHtml(d.label)
    + ' — <b>' + rupiah(d.nilai) + '</b> (' + persen(d.nilai / ring.keluar) + ')</li>').join('');

  const anggaranMini = KATEGORI.map((k) => {
    const limit = state.anggaran[k] || 0;
    const pakai = perKat[k];
    const p = limit > 0 ? pakai / limit : 0;
    const kelas = p > 1 ? 'lewat' : (p > 0.85 ? 'waspada' : '');
    return '<div class="baris-anggaran"><div class="atas"><span>' + lolosHtml(k) + '</span><span><b>' + rupiah(pakai)
      + '</b> / ' + rupiah(limit) + '</span></div><div class="bar-luar"><div class="bar-dalam ' + kelas
      + '" style="width:' + Math.min(100, Math.round(p * 100)) + '%"></div></div></div>';
  }).join('');

  const tagihanBulanIni = state.tagihan.filter((x) => x.jatuhTempo.slice(0, 7) === bulan);
  const belumLunas = tagihanBulanIni.filter((x) => !x.lunas);
  const tagihanHtml = tagihanBulanIni.map((x) =>
    '<div class="tagihan-baris"><div><div class="nama">' + lolosHtml(x.nama) + '</div><div class="meta">Jatuh tempo '
    + tanggalPendek(x.jatuhTempo) + ' · ' + rupiah(x.jumlah) + '</div></div>'
    + '<span class="lencana ' + (x.lunas ? 'lunas' : 'menanti') + '">' + (x.lunas ? 'Lunas' : 'Menanti') + '</span></div>').join('');

  const tujuanMini = state.tujuan.map((g) => {
    const p = g.target > 0 ? g.terkumpul / g.target : 0;
    return '<div class="tujuan"><div class="atas"><b>' + lolosHtml(g.nama) + '</b><span class="target">'
      + rupiah(g.terkumpul) + ' / ' + rupiah(g.target) + '</span></div>'
      + '<div class="bar-luar"><div class="bar-dalam" style="width:' + Math.round(p * 100) + '%"></div></div></div>';
  }).join('');

  const banding = batangBanding(
    [
      { label: 'Pemasukan', a: ringLalu.masuk, b: ring.masuk },
      { label: 'Pengeluaran', a: ringLalu.keluar, b: ring.keluar },
      { label: 'Sisa', a: Math.max(0, ringLalu.sisa), b: Math.max(0, ring.sisa) },
    ],
    labelBulan(lalu), labelBulan(bulan),
  );

  return ''
    + '<div class="grid grid-3">'
    + '<div class="kartu ringkas masuk"><div class="label">Pemasukan ' + labelBulan(bulan) + '</div><div class="angka">' + rupiah(ring.masuk) + '</div><div class="ket">Gaji Budi Rp 6,5 jt + gaji Sari Rp 2 jt</div></div>'
    + '<div class="kartu ringkas keluar"><div class="label">Pengeluaran ' + labelBulan(bulan) + '</div><div class="angka">' + rupiah(ring.keluar) + '</div><div class="ket">' + arah + '</div></div>'
    + '<div class="kartu ringkas sisa"><div class="label">Sisa untuk ditabung</div><div class="angka">' + rupiah(ring.sisa) + '</div><div class="ket">Tingkat tabungan ' + persen(tingkatTabung) + ' dari pemasukan</div></div>'
    + '</div>'
    + '<div class="grid grid-2" style="margin-top:16px">'
    + '<div class="kartu"><h3>Pengeluaran per kategori</h3><div class="donut-wrap">' + donatPengeluaran(dataDonat) + '<ul class="legenda">' + legenda + '</ul></div></div>'
    + '<div class="kartu"><h3>Anggaran bulan ini</h3>' + anggaranMini + '<p><a href="#anggaran">Atur semua anggaran →</a></p></div>'
    + '</div>'
    + '<div class="grid grid-2" style="margin-top:16px">'
    + '<div class="kartu"><h3>Tagihan bulan ini</h3>' + tagihanHtml
    + '<p>' + (belumLunas.length === 0 ? 'Semua tagihan sudah lunas. 🎉' : '<b>' + belumLunas.length + ' tagihan menanti:</b> ' + belumLunas.map((x) => lolosHtml(x.nama) + ' ' + rupiah(x.jumlah)).join(', ') + '.') + '</p><p><a href="#tagihan">Lihat semua tagihan →</a></p></div>'
    + '<div class="kartu"><h3>Tujuan tabungan</h3>' + tujuanMini + '<p><a href="#tujuan">Kelola tujuan tabungan →</a></p></div>'
    + '</div>'
    + '<div class="kartu" style="margin-top:16px"><h3>Perbandingan dengan bulan lalu</h3>' + banding + '</div>'
    + '<div class="tips"><b>💡 Tips bulan ini:</b> Belanja sudah ' + rupiah(perKat['Belanja']) + ' dari anggaran '
    + rupiah(state.anggaran['Belanja']) + '. Sisa ' + rupiah(ring.sisa) + ' bulan ini bisa langsung dipindah ke Dana Darurat sebelum habis untuk jajan.</div>';
}

// ---- Transaksi ----
export function renderTransaksi(state, filter) {
  let daftar = transaksiBulan(state, state.bulan).slice().sort((a, b) => b.tanggal.localeCompare(a.tanggal));
  if (filter.kategori) daftar = daftar.filter((x) => x.kategori === filter.kategori);
  if (filter.cari) {
    const q = filter.cari.toLowerCase();
    daftar = daftar.filter((x) => x.uraian.toLowerCase().includes(q));
  }
  const totalMasuk = daftar.filter((x) => x.jenis === 'masuk').reduce((s, x) => s + x.jumlah, 0);
  const totalKeluar = daftar.filter((x) => x.jenis === 'keluar').reduce((s, x) => s + x.jumlah, 0);

  const opsiKat = ['<option value="">Semua kategori</option>']
    .concat(['Gaji'].concat(KATEGORI).map((k) => '<option value="' + k + '"' + (filter.kategori === k ? ' selected' : '') + '>' + k + '</option>'))
    .join('');

  const baris = daftar.map((x) =>
    '<tr><td>' + tanggalPendek(x.tanggal) + '</td><td>' + lolosHtml(x.uraian) + '</td>'
    + '<td><span class="lencana">' + lolosHtml(x.kategori) + '</span></td>'
    + '<td class="jumlah ' + (x.jenis === 'masuk' ? 'masuk' : 'keluar') + '">' + (x.jenis === 'masuk' ? '+' : '−') + ' ' + rupiah(x.jumlah) + '</td>'
    + '<td><button class="btn btn-kecil" data-edit="' + x.id + '">Ubah</button> '
    + '<button class="btn btn-kecil btn-bahaya" data-hapus="' + x.id + '">Hapus</button></td></tr>').join('');

  return ''
    + '<div class="kartu"><h3>Tambah transaksi</h3>'
    + '<form class="form-tambah" id="form-transaksi">'
    + '<label>Tanggal<input type="date" name="tanggal" required value="' + state.bulan + '-01"></label>'
    + '<label>Jenis<select name="jenis"><option value="keluar">Pengeluaran</option><option value="masuk">Pemasukan</option></select></label>'
    + '<label class="lebar">Uraian<input type="text" name="uraian" required maxlength="80" placeholder="cth. Belanja mingguan di pasar"></label>'
    + '<label>Kategori<select name="kategori">' + KATEGORI.map((k) => '<option>' + k + '</option>').join('') + '<option>Gaji</option></select></label>'
    + '<label>Jumlah (Rp)<input type="number" name="jumlah" required min="1000" step="500" placeholder="250000"></label>'
    + '<div class="lebar"><button class="btn btn-primer" type="submit">Simpan transaksi</button></div>'
    + '</form></div>'
    + '<div class="kartu" style="margin-top:16px"><h3>Transaksi ' + labelBulan(state.bulan) + '</h3>'
    + '<div class="filter-bar"><input type="search" id="cari-transaksi" placeholder="Cari uraian… (cth. bensin)" value="' + lolosHtml(filter.cari || '') + '">'
    + '<select id="filter-kategori">' + opsiKat + '</select></div>'
    + '<p class="sub">Menampilkan ' + daftar.length + ' transaksi · Masuk ' + rupiah(totalMasuk) + ' · Keluar ' + rupiah(totalKeluar) + '</p>'
    + '<div class="tabel-gulung"><table><thead><tr><th>Tanggal</th><th>Uraian</th><th>Kategori</th><th style="text-align:right">Jumlah</th><th>Aksi</th></tr></thead><tbody>'
    + (baris || '<tr><td colspan="5" class="kosong">Tidak ada transaksi yang cocok. Coba ubah filter atau kata kunci.</td></tr>')
    + '</tbody></table></div></div>';
}

// ---- Anggaran ----
export function renderAnggaran(state) {
  const perKat = keluarPerKategori(state, state.bulan);
  const totalLimit = KATEGORI.reduce((s, k) => s + (state.anggaran[k] || 0), 0);
  const totalPakai = KATEGORI.reduce((s, k) => s + perKat[k], 0);
  const kartu = KATEGORI.map((k) => {
    const limit = state.anggaran[k] || 0;
    const pakai = perKat[k];
    const p = limit > 0 ? pakai / limit : 0;
    const sisa = limit - pakai;
    const kelas = p > 1 ? 'lewat' : (p > 0.85 ? 'waspada' : '');
    const peringatan = p > 1
      ? '<span class="peringatan">⚠ Lewat anggaran ' + rupiah(Math.abs(sisa)) + '</span>'
      : (p > 0.85 ? '<span class="peringatan amankah">Hampir habis — sisa ' + rupiah(sisa) + '</span>'
        : '<span class="peringatan amankah">Aman — sisa ' + rupiah(sisa) + '</span>');
    return '<div class="kartu"><h3>' + lolosHtml(k) + '</h3>'
      + '<p class="sub">Terpakai <b>' + rupiah(pakai) + '</b> dari ' + rupiah(limit) + ' (' + persen(p) + ')</p>'
      + '<div class="bar-luar"><div class="bar-dalam ' + kelas + '" style="width:' + Math.min(100, Math.round(p * 100)) + '%"></div></div>'
      + '<p>' + peringatan + '</p>'
      + '<form class="form-anggaran" data-kategori="' + lolosHtml(k) + '"><label>Ubah batas bulanan (Rp)<input type="number" name="limit" min="0" step="50000" value="' + limit + '" required></label> '
      + '<button class="btn btn-kecil btn-primer" type="submit">Simpan batas</button></form></div>';
  }).join('');
  return '<p class="sub">Total anggaran ' + labelBulan(state.bulan) + ': <b>' + rupiah(totalLimit) + '</b> · terpakai <b>' + rupiah(totalPakai)
    + '</b> (' + persen(totalLimit > 0 ? totalPakai / totalLimit : 0) + '). Batas bisa diubah kapan saja; grafik langsung menyesuaikan.</p>'
    + '<div class="grid grid-2">' + kartu + '</div>';
}

// ---- Tagihan ----
export function renderTagihan(state) {
  const daftar = state.tagihan.slice().sort((a, b) => a.jatuhTempo.localeCompare(b.jatuhTempo));
  const total = daftar.reduce((s, x) => s + x.jumlah, 0);
  const lunas = daftar.filter((x) => x.lunas).reduce((s, x) => s + x.jumlah, 0);
  const menanti = daftar.filter((x) => !x.lunas);
  const baris = daftar.map((x) =>
    '<div class="tagihan-baris"><div><div class="nama">' + lolosHtml(x.nama) + '</div><div class="meta">Jatuh tempo '
    + tanggalPendek(x.jatuhTempo) + ' · ' + rupiah(x.jumlah) + '</div></div><div>'
    + (x.lunas
      ? '<span class="lencana lunas">Lunas ✓</span> <button class="btn btn-kecil" data-batal-lunas="' + x.id + '">Batalkan</button>'
      : '<span class="lencana menanti">Menanti</span> <button class="btn btn-kecil btn-primer" data-lunas="' + x.id + '">Tandai lunas</button>')
    + '</div></div>').join('');
  const berikut = menanti.length > 0
    ? '<p><b>Segera jatuh tempo:</b> ' + menanti.map((x) => lolosHtml(x.nama) + ' (' + tanggalPendek(x.jatuhTempo) + ', ' + rupiah(x.jumlah) + ')').join('; ') + '.</p>'
    : '<p>Semua tagihan sudah lunas. 🎉</p>';
  return '<p class="sub">Total tagihan rutin bulan ini <b>' + rupiah(total) + '</b> · sudah dibayar <b>' + rupiah(lunas)
    + '</b> · menanti <b>' + rupiah(total - lunas) + '</b>.</p>'
    + '<div class="kartu">' + baris + '</div>' + berikut
    + '<div class="tips"><b>💡 Cara hemat tagihan:</b> listrik bulan ini ' + rupiah(keluarPerKategori(state, state.bulan)['Listrik & Air'])
    + '. Matikan AC satu jam lebih awal tiap malam dan tagihan bulan depan bisa turun sekitar Rp 50.000.</div>';
}

// ---- Tujuan tabungan ----
export function renderTujuan(state) {
  const kartu = state.tujuan.map((g) => {
    const p = g.target > 0 ? g.terkumpul / g.target : 0;
    const kurang = g.target - g.terkumpul;
    return '<div class="kartu"><h3>' + lolosHtml(g.nama) + '</h3>'
      + '<p class="sub">' + lolosHtml(g.catatan) + ' Target selesai ' + tanggalPendek(g.tenggat) + '.</p>'
      + '<p><b>' + rupiah(g.terkumpul) + '</b> dari ' + rupiah(g.target) + ' (' + persen(p) + ')</p>'
      + '<div class="bar-luar"><div class="bar-dalam" style="width:' + Math.round(p * 100) + '%"></div></div>'
      + '<p>' + (kurang > 0 ? 'Kurang <b>' + rupiah(kurang) + '</b> lagi.' : 'Target tercapai! 🎉') + '</p>'
      + '<form class="form-tambah-goal" data-goal="' + g.id + '"><label>Tambah tabungan (Rp)<input type="number" name="tambah" min="1000" step="10000" placeholder="100000" required></label> '
      + '<button class="btn btn-kecil btn-primer" type="submit">Tambah</button></form></div>';
  }).join('');
  return '<p class="sub">Tiga tujuan keluarga Hartono. Setiap rupiah yang ditabung di sini tercatat dan grafiknya langsung bergerak.</p>'
    + '<div class="grid grid-2">' + kartu + '</div>'
    + '<div class="kartu" style="margin-top:16px"><h3>Buat tujuan baru</h3>'
    + '<form class="form-tambah" id="form-tujuan">'
    + '<label>Nama tujuan<input type="text" name="nama" required maxlength="60" placeholder="cth. Renovasi dapur"></label>'
    + '<label>Target (Rp)<input type="number" name="target" required min="10000" step="10000" placeholder="3000000"></label>'
    + '<label>Tenggat<input type="date" name="tenggat" required value="2027-12-31"></label>'
    + '<label>Tabungan awal (Rp)<input type="number" name="awal" min="0" step="10000" value="0"></label>'
    + '<div class="lebar"><button class="btn btn-primer" type="submit">Buat tujuan</button></div>'
    + '</form></div>';
}

export { rupiahSingkat };
