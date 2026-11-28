// Dompet Hartono — format.js: pemformatan Rupiah dan tanggal untuk tampilan.
export function rupiah(nilai) {
  return 'Rp ' + Number(nilai || 0).toLocaleString('id-ID');
}

export function rupiahSingkat(nilai) {
  const n = Number(nilai || 0);
  if (Math.abs(n) >= 1000000) return 'Rp ' + (n / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  if (Math.abs(n) >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return 'Rp ' + n;
}

export function persen(nilai) {
  return Math.round(nilai * 100) + '%';
}

// "2026-11-20" -> "20 Nov 2026"
export function tanggalPendek(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return d + ' ' + bulan[m - 1] + ' ' + y;
}

export function hariIniISO() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
