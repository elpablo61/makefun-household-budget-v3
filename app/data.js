// Dompet Hartono — data.js: data awal (seed) keluarga Hartono + simpanan localStorage.
// Satu-satunya sumber data aplikasi. Semua angka Rupiah nyata dan konsisten
// antar halaman: transaksi, anggaran, tagihan, dan tujuan tabungan.
export const KUNCI_SIMpan = 'dompet-hartono-v3';

export const KELUARGA = {
  nama: 'Keluarga Hartono',
  kepala: 'Budi Hartono',
  pasangan: 'Sari Hartono',
  anak: ['Dimas (12 tahun)', 'Kirana (8 tahun)'],
  kota: 'Bandung',
};

export const KATEGORI = [
  'Belanja',
  'Listrik & Air',
  'Sekolah Anak',
  'Transport',
  'Kesehatan',
  'Hiburan',
  'Makan di Luar',
  'Lainnya',
];

export const WARNA_KATEGORI = {
  'Belanja': '#0e7a5f',
  'Listrik & Air': '#2b6cb0',
  'Sekolah Anak': '#805ad5',
  'Transport': '#d97706',
  'Kesehatan': '#c0392b',
  'Hiburan': '#db2777',
  'Makan di Luar': '#65a30d',
  'Lainnya': '#64748b',
};

// Pemasukan tetap tiap bulan: gaji Budi Rp 6.500.000 + gaji Sari Rp 2.000.000.
export const PEMASUKAN_TETAP = [
  { tanggal: '01', uraian: 'Gaji Budi Hartono', jumlah: 6500000 },
  { tanggal: '01', uraian: 'Gaji Sari Hartono', jumlah: 2000000 },
];

function t(id, tanggal, uraian, kategori, jenis, jumlah) {
  return { id, tanggal, uraian, kategori, jenis, jumlah };
}

export function dataAwal() {
  return {
    bulan: '2026-11',
    transaksi: [
      // --- November 2026: pemasukan ---
      t(1, '2026-11-01', 'Gaji Budi Hartono', 'Gaji', 'masuk', 6500000),
      t(2, '2026-11-01', 'Gaji Sari Hartono', 'Gaji', 'masuk', 2000000),
      // --- November 2026: pengeluaran ---
      t(3, '2026-11-01', 'SPP Dimas bulan November', 'Sekolah Anak', 'keluar', 650000),
      t(4, '2026-11-02', 'Langganan streaming keluarga', 'Hiburan', 'keluar', 99000),
      t(5, '2026-11-03', 'Belanja mingguan pasar & supermarket', 'Belanja', 'keluar', 450000),
      t(6, '2026-11-04', 'Pulsa & paket data', 'Lainnya', 'keluar', 120000),
      t(7, '2026-11-05', 'Bensin motor', 'Transport', 'keluar', 250000),
      t(8, '2026-11-06', 'Makan malam di luar bersama keluarga', 'Makan di Luar', 'keluar', 185000),
      t(9, '2026-11-07', 'Belanja mingguan pasar & supermarket', 'Belanja', 'keluar', 380000),
      t(10, '2026-11-08', 'Nonton bioskop akhir pekan', 'Hiburan', 'keluar', 150000),
      t(11, '2026-11-09', 'Buku & alat tulis Kirana', 'Sekolah Anak', 'keluar', 350000),
      t(12, '2026-11-11', 'Periksa dokter anak Kirana', 'Kesehatan', 'keluar', 220000),
      t(13, '2026-11-12', 'Belanja mingguan pasar & supermarket', 'Belanja', 'keluar', 520000),
      t(14, '2026-11-14', 'Les matematika Dimas', 'Sekolah Anak', 'keluar', 180000),
      t(15, '2026-11-15', 'Tagihan air PDAM', 'Listrik & Air', 'keluar', 145000),
      t(16, '2026-11-15', 'Makan siang keluarga di luar', 'Makan di Luar', 'keluar', 240000),
      t(17, '2026-11-16', 'Bensin motor', 'Transport', 'keluar', 180000),
      t(18, '2026-11-18', 'Belanja mingguan pasar & supermarket', 'Belanja', 'keluar', 310000),
      t(19, '2026-11-19', 'Laundry kiloan', 'Lainnya', 'keluar', 75000),
      t(20, '2026-11-20', 'Tagihan listrik PLN', 'Listrik & Air', 'keluar', 385000),
      t(21, '2026-11-21', 'Tol & parkir', 'Transport', 'keluar', 120000),
      t(22, '2026-11-22', 'Obat & vitamin', 'Kesehatan', 'keluar', 135000),
      t(23, '2026-11-23', 'Makan malam di luar', 'Makan di Luar', 'keluar', 160000),
      t(24, '2026-11-24', 'Belanja mingguan pasar & supermarket', 'Belanja', 'keluar', 275000),
      t(25, '2026-11-26', 'Ojek online antar anak', 'Transport', 'keluar', 90000),
      // --- Oktober 2026: pemasukan ---
      t(26, '2026-10-01', 'Gaji Budi Hartono', 'Gaji', 'masuk', 6500000),
      t(27, '2026-10-01', 'Gaji Sari Hartono', 'Gaji', 'masuk', 2000000),
      // --- Oktober 2026: pengeluaran ---
      t(28, '2026-10-01', 'SPP Dimas bulan Oktober', 'Sekolah Anak', 'keluar', 650000),
      t(29, '2026-10-02', 'Langganan streaming keluarga', 'Hiburan', 'keluar', 99000),
      t(30, '2026-10-03', 'Belanja mingguan pasar & supermarket', 'Belanja', 'keluar', 485000),
      t(31, '2026-10-05', 'Bensin motor', 'Transport', 'keluar', 260000),
      t(32, '2026-10-07', 'Makan malam di luar', 'Makan di Luar', 'keluar', 210000),
      t(33, '2026-10-10', 'Belanja mingguan pasar & supermarket', 'Belanja', 'keluar', 430000),
      t(34, '2026-10-12', 'Seragam sekolah Kirana', 'Sekolah Anak', 'keluar', 420000),
      t(35, '2026-10-14', 'Periksa gigi Dimas', 'Kesehatan', 'keluar', 310000),
      t(36, '2026-10-15', 'Tagihan air PDAM', 'Listrik & Air', 'keluar', 150000),
      t(37, '2026-10-17', 'Belanja mingguan pasar & supermarket', 'Belanja', 'keluar', 510000),
      t(38, '2026-10-19', 'Bensin motor & servis ringan', 'Transport', 'keluar', 340000),
      t(39, '2026-10-20', 'Tagihan listrik PLN', 'Listrik & Air', 'keluar', 410000),
      t(40, '2026-10-22', 'Makan siang keluarga di luar', 'Makan di Luar', 'keluar', 275000),
      t(41, '2026-10-24', 'Belanja mingguan pasar & supermarket', 'Belanja', 'keluar', 395000),
      t(42, '2026-10-25', 'Mainan & buku anak', 'Hiburan', 'keluar', 185000),
      t(43, '2026-10-27', 'Obat flu keluarga', 'Kesehatan', 'keluar', 165000),
      t(44, '2026-10-28', 'Cicilan motor', 'Lainnya', 'keluar', 875000),
    ],
    anggaran: {
      'Belanja': 2500000,
      'Listrik & Air': 600000,
      'Sekolah Anak': 1200000,
      'Transport': 800000,
      'Kesehatan': 500000,
      'Hiburan': 400000,
      'Makan di Luar': 500000,
      'Lainnya': 300000,
    },
    tagihan: [
      { id: 1, nama: 'SPP Dimas', jumlah: 650000, jatuhTempo: '2026-11-01', lunas: true },
      { id: 2, nama: 'Langganan streaming', jumlah: 99000, jatuhTempo: '2026-11-02', lunas: true },
      { id: 3, nama: 'BPJS Kesehatan keluarga', jumlah: 210000, jatuhTempo: '2026-11-05', lunas: true },
      { id: 4, nama: 'Internet rumah', jumlah: 350000, jatuhTempo: '2026-11-10', lunas: true },
      { id: 5, nama: 'Air PDAM', jumlah: 145000, jatuhTempo: '2026-11-15', lunas: true },
      { id: 6, nama: 'Listrik PLN', jumlah: 385000, jatuhTempo: '2026-11-20', lunas: true },
      { id: 7, nama: 'Iuran RT', jumlah: 50000, jatuhTempo: '2026-11-01', lunas: true },
      { id: 8, nama: 'Cicilan motor', jumlah: 875000, jatuhTempo: '2026-11-28', lunas: false },
    ],
    tujuan: [
      { id: 1, nama: 'Dana darurat', target: 10000000, terkumpul: 4250000, tenggat: '2027-06-30', catatan: 'Cadangan 3 bulan pengeluaran pokok.' },
      { id: 2, nama: 'Liburan ke Yogyakarta', target: 5000000, terkumpul: 1800000, tenggat: '2027-01-15', catatan: 'Tiket kereta, hotel 3 malam, dan jajan anak-anak.' },
      { id: 3, nama: 'Laptop untuk Dimas', target: 7500000, terkumpul: 2100000, tenggat: '2027-03-31', catatan: 'Untuk tugas sekolah dan belajar coding.' },
    ],
  };
}

// Muat state: dari localStorage bila ada, kalau tidak dari seed di atas.
export function muatState() {
  try {
    const mentah = localStorage.getItem(KUNCI_SIMpan);
    if (mentah) {
      const parsed = JSON.parse(mentah);
      if (parsed && Array.isArray(parsed.transaksi)) return parsed;
    }
  } catch (e) { /* penyimpanan tidak tersedia: pakai seed */ }
  return dataAwal();
}

// Simpan state apa adanya; gagal simpan tidak boleh merusak tampilan.
export function simpanState(state) {
  try { localStorage.setItem(KUNCI_SIMpan, JSON.stringify(state)); } catch (e) { /* abaikan */ }
}

export function resetState() {
  try { localStorage.removeItem(KUNCI_SIMpan); } catch (e) { /* abaikan */ }
  return dataAwal();
}

// Semua transaksi pada bulan "yyyy-mm".
export function transaksiBulan(state, bulan) {
  return state.transaksi.filter((x) => x.tanggal.slice(0, 7) === bulan);
}

export function ringkasanBulan(state, bulan) {
  let masuk = 0;
  let keluar = 0;
  for (const x of transaksiBulan(state, bulan)) {
    if (x.jenis === 'masuk') masuk += x.jumlah;
    else keluar += x.jumlah;
  }
  return { masuk, keluar, sisa: masuk - keluar };
}

// Total keluar per kategori pada satu bulan.
export function keluarPerKategori(state, bulan) {
  const hasil = {};
  for (const k of KATEGORI) hasil[k] = 0;
  for (const x of transaksiBulan(state, bulan)) {
    if (x.jenis === 'keluar' && Object.prototype.hasOwnProperty.call(hasil, x.kategori)) {
      hasil[x.kategori] += x.jumlah;
    }
  }
  return hasil;
}

// Bulan sebelumnya dalam format "yyyy-mm".
export function bulanSebelumnya(bulan) {
  const [y, m] = bulan.split('-').map(Number);
  const d = new Date(y, m - 2, 1);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
}

export function bulanBerikutnya(bulan) {
  const [y, m] = bulan.split('-').map(Number);
  const d = new Date(y, m, 1);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
}

export const NAMA_BULAN = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export function labelBulan(bulan) {
  const [y, m] = bulan.split('-').map(Number);
  return NAMA_BULAN[m - 1] + ' ' + y;
}
