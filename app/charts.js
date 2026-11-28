// Dompet Hartono — charts.js: grafik SVG buatan sendiri, tanpa library.
// Donat pembagian pengeluaran per kategori + batang perbandingan dua bulan.
import { rupiahSingkat } from './format.js';

// Donat: data = [{label, nilai, warna}]. Mengembalikan string SVG.
export function donatPengeluaran(data, ukuran = 220) {
  const total = data.reduce((s, d) => s + d.nilai, 0);
  const cx = ukuran / 2;
  const cy = ukuran / 2;
  const r = ukuran / 2 - 14;
  const rDalam = r * 0.62;
  if (total <= 0) {
    return '<svg width="' + ukuran + '" height="' + ukuran + '" viewBox="0 0 ' + ukuran + ' ' + ukuran + '" role="img" aria-label="Belum ada pengeluaran">'
      + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#e8efec" stroke-width="26"/>'
      + '<text x="' + cx + '" y="' + cy + '" text-anchor="middle" font-size="13" fill="#5f6f68">Belum ada data</text></svg>';
  }
  let sudut = -Math.PI / 2;
  let potongan = '';
  for (const d of data) {
    if (d.nilai <= 0) continue;
    const porsi = d.nilai / total;
    const sudutAkhir = sudut + porsi * Math.PI * 2;
    // Satu kategori menelan 100%: busur awal==akhir (degenerate) tidak
    // menggambar apa-apa di SVG, jadi gambar lingkaran penuh saja.
    if (porsi >= 0.999) {
      potongan += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + d.warna + '"/>';
      sudut = sudutAkhir;
      continue;
    }
    const x1 = cx + r * Math.cos(sudut);
    const y1 = cy + r * Math.sin(sudut);
    const x2 = cx + r * Math.cos(sudutAkhir);
    const y2 = cy + r * Math.sin(sudutAkhir);
    const besar = porsi > 0.5 ? 1 : 0;
    potongan += '<path d="M ' + cx + ' ' + cy + ' L ' + x1.toFixed(1) + ' ' + y1.toFixed(1)
      + ' A ' + r + ' ' + r + ' 0 ' + besar + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1)
      + ' Z" fill="' + d.warna + '"/>';
    sudut = sudutAkhir;
  }
  const tengah = '<circle cx="' + cx + '" cy="' + cy + '" r="' + rDalam + '" fill="#fff"/>'
    + '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="12" fill="#5f6f68">Total keluar</text>'
    + '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#1d2b26">' + rupiahSingkat(total) + '</text>';
  return '<svg width="' + ukuran + '" height="' + ukuran + '" viewBox="0 0 ' + ukuran + ' ' + ukuran + '" role="img" aria-label="Donat pengeluaran per kategori">' + potongan + tengah + '</svg>';
}

// Label nilai di ujung batang: di luar batang bila muat, di dalam ujung
// batang (teks putih, rata kanan) bila batang hampir selebar grafik.
function labelBatang(xLuar, xDalam, y, teks) {
  if (xLuar > 488) {
    return '<text x="' + (xDalam - 6) + '" y="' + y + '" font-size="11" fill="#fff" text-anchor="end">' + teks + '</text>';
  }
  return '<text x="' + xLuar + '" y="' + y + '" font-size="11" fill="#5f6f68">' + teks + '</text>';
}

// Batang perbandingan dua bulan: [{label, a, b}] dengan a = bulan lalu, b = bulan ini.
export function batangBanding(baris, labelA, labelB) {
  const maks = Math.max(1, ...baris.flatMap((b) => [b.a, b.b]));
  const lebar = 560;
  const tinggiBar = 18;
  const jarak = 46;
  const tinggi = 30 + baris.length * jarak;
  let isi = '<text x="0" y="14" font-size="12" fill="#5f6f68">' + labelA + ' (abu) vs ' + labelB + ' (hijau)</text>';
  baris.forEach((b, i) => {
    const y = 30 + i * jarak;
    const wA = Math.max(2, (b.a / maks) * (lebar - 170));
    const wB = Math.max(2, (b.b / maks) * (lebar - 170));
    // Label nilai di ujung batang. Kalau batang hampir selebar grafik
    // (mis. pemasukan Rp 8,5 jt = nilai maks), label di luar viewBox
    // terpotong — pindahkan ke dalam ujung batang, teks putih rata kanan.
    const teksA = labelBatang(154 + wA, 150 + wA, y + 13, rupiahSingkat(b.a));
    const teksB = labelBatang(154 + wB, 150 + wB, y + 35, rupiahSingkat(b.b));
    isi += '<text x="0" y="' + (y + 12) + '" font-size="12" fill="#1d2b26">' + b.label + '</text>'
      + '<rect x="150" y="' + y + '" width="' + wA.toFixed(0) + '" height="' + tinggiBar + '" rx="4" fill="#b9c8c0"/>'
      + '<rect x="150" y="' + (y + 22) + '" width="' + wB.toFixed(0) + '" height="' + tinggiBar + '" rx="4" fill="#0e7a5f"/>'
      + teksA + teksB;
  });
  return '<svg width="100%" viewBox="0 0 ' + lebar + ' ' + tinggi + '" role="img" aria-label="Perbandingan pengeluaran dua bulan">' + isi + '</svg>';
}
