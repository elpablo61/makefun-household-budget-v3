// Dompet Hartono — app.js: pengkabelan: navigasi hash, ganti bulan, semua aksi pengguna.
// Tidak menyimpan logika hitung di sini; hitung ada di data.js, tampil di render.js.
import { muatState, simpanState, resetState, labelBulan, bulanSebelumnya, bulanBerikutnya, KATEGORI } from './data.js';
import { renderDashboard, renderTransaksi, renderAnggaran, renderTagihan, renderTujuan } from './render.js';

const HALAMAN = {
  dashboard: { judul: 'Ringkasan bulan ini', sub: 'Uang masuk, uang keluar, dan sisa untuk ditabung keluarga Hartono.' },
  transaksi: { judul: 'Transaksi', sub: 'Catat pemasukan dan pengeluaran, lalu cari atau saring sesukamu.' },
  anggaran: { judul: 'Anggaran per kategori', sub: 'Batas belanja tiap kategori dan seberapa jauh sudah terpakai.' },
  tagihan: { judul: 'Tagihan rutin', sub: 'Semua tagihan yang jatuh tempo bulan ini dan status lunasnya.' },
  tujuan: { judul: 'Tujuan tabungan', sub: 'Impian keluarga yang ditabung sedikit demi sedikit.' },
};

let state = muatState();
let filterTransaksi = { kategori: '', cari: '' };
let idBerikutnya = Math.max(0, ...state.transaksi.map((x) => x.id)) + 1;

const judulEl = document.getElementById('judul-halaman');
const subEl = document.getElementById('sub-halaman');
const isiEl = document.getElementById('isi-halaman');
const labelBulanEl = document.getElementById('label-bulan');

function halamanAktif() {
  const h = location.hash.replace('#', '');
  return Object.prototype.hasOwnProperty.call(HALAMAN, h) ? h : 'dashboard';
}

function tampilkan() {
  const h = halamanAktif();
  judulEl.textContent = HALAMAN[h].judul;
  subEl.textContent = HALAMAN[h].sub;
  labelBulanEl.textContent = labelBulan(state.bulan);
  document.querySelectorAll('nav.menu a').forEach((a) => {
    a.classList.toggle('aktif', a.getAttribute('href') === '#' + h);
  });
  if (h === 'dashboard') isiEl.innerHTML = renderDashboard(state);
  else if (h === 'transaksi') isiEl.innerHTML = renderTransaksi(state, filterTransaksi);
  else if (h === 'anggaran') isiEl.innerHTML = renderAnggaran(state);
  else if (h === 'tagihan') isiEl.innerHTML = renderTagihan(state);
  else if (h === 'tujuan') isiEl.innerHTML = renderTujuan(state);
  isiEl.querySelectorAll('input[type="date"][name="tanggal"]').forEach((el) => {
    if (!el.value) el.value = state.bulan + '-01';
  });
}

function segarkan() {
  simpanState(state);
  tampilkan();
}

// Tambah transaksi baru dari formulir.
isiEl.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const form = ev.target;
  if (form.id === 'form-transaksi') {
    const data = new FormData(form);
    state.transaksi.push({
      id: idBerikutnya++,
      tanggal: String(data.get('tanggal')),
      uraian: String(data.get('uraian')).trim(),
      kategori: String(data.get('kategori')),
      jenis: String(data.get('jenis')),
      jumlah: Math.max(0, Math.round(Number(data.get('jumlah')) || 0)),
    });
    segarkan();
  } else if (form.id === 'form-tujuan') {
    const data = new FormData(form);
    const idBaru = Math.max(0, ...state.tujuan.map((g) => g.id)) + 1;
    state.tujuan.push({
      id: idBaru,
      nama: String(data.get('nama')).trim(),
      target: Math.max(0, Math.round(Number(data.get('target')) || 0)),
      terkumpul: Math.max(0, Math.round(Number(data.get('awal')) || 0)),
      tenggat: String(data.get('tenggat')),
      catatan: 'Tujuan baru keluarga Hartono.',
    });
    segarkan();
  } else if (form.classList.contains('form-anggaran')) {
    const data = new FormData(form);
    state.anggaran[form.dataset.kategori] = Math.max(0, Math.round(Number(data.get('limit')) || 0));
    segarkan();
  } else if (form.classList.contains('form-tambah-goal')) {
    const data = new FormData(form);
    const goal = state.tujuan.find((g) => g.id === Number(form.dataset.goal));
    if (goal) goal.terkumpul += Math.max(0, Math.round(Number(data.get('tambah')) || 0));
    segarkan();
  }
});

// Klik: hapus/ubah transaksi, tandai tagihan lunas.
isiEl.addEventListener('click', (ev) => {
  const tombol = ev.target.closest('button');
  if (!tombol) return;
  if (tombol.dataset.hapus) {
    const id = Number(tombol.dataset.hapus);
    state.transaksi = state.transaksi.filter((x) => x.id !== id);
    segarkan();
  } else if (tombol.dataset.edit) {
    const x = state.transaksi.find((y) => y.id === Number(tombol.dataset.edit));
    if (!x) return;
    const jumlahBaru = window.prompt('Jumlah baru untuk "' + x.uraian + '" (Rp):', String(x.jumlah));
    if (jumlahBaru === null) return;
    const n = Math.round(Number(jumlahBaru));
    if (Number.isFinite(n) && n > 0) { x.jumlah = n; segarkan(); }
  } else if (tombol.dataset.lunas) {
    const tag = state.tagihan.find((y) => y.id === Number(tombol.dataset.lunas));
    if (tag) { tag.lunas = true; segarkan(); }
  } else if (tombol.dataset.batalLunas) {
    const tag = state.tagihan.find((y) => y.id === Number(tombol.dataset.batalLunas));
    if (tag) { tag.lunas = false; segarkan(); }
  }
});

// Filter transaksi: ketik cari / pilih kategori (tetap di halaman yang sama).
isiEl.addEventListener('input', (ev) => {
  if (ev.target.id === 'cari-transaksi') {
    filterTransaksi.cari = ev.target.value;
    const posisi = ev.target.selectionStart;
    tampilkan();
    const ulang = document.getElementById('cari-transaksi');
    if (ulang) { ulang.focus(); ulang.setSelectionRange(posisi, posisi); }
  }
});
isiEl.addEventListener('change', (ev) => {
  if (ev.target.id === 'filter-kategori') {
    filterTransaksi.kategori = ev.target.value;
    tampilkan();
  }
});

// Navigasi bulan: mundur / maju satu bulan.
document.getElementById('bulan-mundur').addEventListener('click', () => {
  state.bulan = bulanSebelumnya(state.bulan);
  segarkan();
});
document.getElementById('bulan-maju').addEventListener('click', () => {
  state.bulan = bulanBerikutnya(state.bulan);
  segarkan();
});

// Kembalikan data contoh (tombol di kaki halaman).
document.getElementById('reset-data').addEventListener('click', () => {
  if (window.confirm('Kembalikan semua data ke contoh awal Keluarga Hartono? Perubahanmu akan hilang.')) {
    state = resetState();
    idBerikutnya = Math.max(0, ...state.transaksi.map((x) => x.id)) + 1;
    filterTransaksi = { kategori: '', cari: '' };
    segarkan();
  }
});

window.addEventListener('hashchange', tampilkan);
tampilkan();
