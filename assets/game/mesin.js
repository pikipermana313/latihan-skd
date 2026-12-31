/* Mesin game materi: gambar piksel, balok 3D, tokoh, kamera, panel, dan jenis langkah misi.
 * Adegan (ruangan) ada di assets/game/tempat.js. Isi misi ada di data/g/<topik>.js.
 * Semua janji (Promise) selesai lewat bingkai gambar atau tombol, jadi keluar dari misi cukup memanggil bersih().
 */
const GM = { adegan: {}, misi: {} };
{
const $ = i => document.getElementById(i), stage = $('stage');
const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
GM.$ = $;

/* ---------- Gambar piksel ---------- */
const kanvas = (w, t, f) => { const c = document.createElement('canvas'); c.width = w; c.height = t; f(c.getContext('2d')); return c; };
const kotak = (g, w, x, y, a, b) => { g.fillStyle = w; g.fillRect(x, y, a, b); };
const W = { r: '#d93a2b', y: '#ffd84a', k: '#182838', w: '#ffffff', g: '#2f9a68', G: '#0f5c38', b: '#1667c7', B: '#a6e0f5', s: '#8399ab', S: '#5b6670', o: '#8a5a38', O: '#d8a765', p: '#7d5bb5', a: '#e88b2d', h: '#d79a68', H: '#24180f' };
/* ikon 24x24: "warna x y lebar tinggi" */
const IKON = {
  kado: 'r 4 9 16 12,y 11 9 2 12,y 4 13 16 2,y 7 5 4 4,y 13 5 4 4,r 9 7 2 2,r 13 7 2 2',
  tolak: 'r 5 9 14 11,y 11 9 2 11,y 5 13 14 2,y 7 5 4 4,y 13 5 4 4/x',
  lapor: 'g 4 11 16 10,G 7 11 10 2,w 8 3 8 8,S 10 5 4 1,S 10 7 4 1,w 8 16 8 2',
  hari30: 'w 3 4 18 17,r 3 4 18 5,k 7 2 2 4,k 15 2 2 4,k 6 11 5 1,k 10 11 1 8,k 7 14 4 1,k 6 18 5 1,k 13 11 5 1,k 13 18 5 1,k 13 11 1 8,k 17 11 1 8',
  timbang: 'o 11 4 2 15,o 7 19 10 2,k 4 5 16 2,S 4 7 1 5,S 8 7 1 5,S 15 7 1 5,S 19 7 1 5,y 3 12 7 2,y 14 12 7 2,y 4 14 5 1,y 15 14 5 1',
  uang: 'g 2 6 18 10,w 4 8 14 6,g 9 8 4 6,G 4 17 18 2,G 20 8 2 11',
  parsel: 'O 3 12 18 9,o 3 15 18 1,o 3 18 18 1,r 5 6 5 6,g 10 4 4 8,a 14 7 5 5,y 11 2 2 2',
  amplop: 'w 2 6 20 13,s 2 6 20 1,s 4 8 2 1,s 6 10 2 1,s 8 12 2 1,s 10 13 4 1,s 14 12 2 1,s 16 10 2 1,s 18 8 2 1,r 10 11 4 4',
  konflik: 'h 3 4 6 6,b 2 11 8 9,h 15 4 6 6,p 14 11 8 9,H 3 3 6 2,H 15 3 6 2,r 11 3 2 9,r 11 14 2 2',
  buku: 'b 3 4 9 16,b 12 4 9 16,w 4 5 7 13,w 13 5 7 13,k 11 4 2 17,S 5 8 5 1,S 5 11 5 1,S 14 8 5 1,S 14 11 5 1,S 5 14 5 1,S 14 14 5 1',
  keluarga: 'h 3 6 5 5,g 2 12 7 9,h 16 6 5 5,r 15 12 7 9,h 10 11 4 4,y 9 16 6 5,H 3 5 5 2,H 16 5 5 2,H 10 10 4 2',
  nyatakan: 'w 2 3 20 12,w 5 15 4 4,k 5 6 14 2,k 5 10 9 2',
  mundur: 'o 12 2 10 20,O 14 4 6 16,y 14 12 2 2,g 2 10 7 4,g 1 11 2 2,g 4 7 2 10,g 3 9 2 6',
  serah: 'y 8 3 8 9,w 9 5 6 1,w 9 7 6 1,h 1 13 8 4,h 15 13 8 4,b 1 17 5 4,p 18 17 5 4',
  catat: 'w 4 2 13 20,S 6 5 9 1,S 6 8 9 1,S 6 11 9 1,S 6 14 6 1,a 17 6 3 11,k 17 17 3 2,r 17 4 3 2',
  grafik: 'w 2 3 20 18,k 4 5 1 14,k 4 18 16 1,s 7 13 3 5,b 11 10 3 8,g 15 6 3 12',
  palsu: 'w 2 3 20 18,k 4 5 1 14,k 4 18 16 1,s 7 13 3 5,b 11 10 3 8,r 15 6 3 12/x',
  kuitansi: 'w 5 2 14 18,w 5 20 2 2,w 9 20 2 2,w 13 20 2 2,w 17 20 2 2,k 8 5 8 2,S 8 9 5 1,S 15 9 1 1,S 8 12 5 1,S 15 12 1 1,r 8 15 8 2',
  layar: 'k 2 4 20 13,B 4 6 16 9,k 10 17 4 3,k 7 20 10 1,b 6 11 3 4,g 10 9 3 6,r 14 7 3 8',
  mobil: 'k 1 11 22 6,r 1 10 22 6,r 5 5 13 6,B 7 6 4 4,B 12 6 5 4,k 4 15 5 5,k 15 15 5 5,s 6 17 1 1,s 17 17 1 1,y 21 11 2 2',
  nilai: 'y 11 2 2 3,y 10 5 4 3,y 2 8 20 3,y 4 11 16 2,y 6 13 12 3,y 5 16 5 3,y 14 16 5 3,y 4 19 3 2,y 17 19 3 2',
  lencana: 'r 6 2 5 8,w 13 2 5 8,y 7 9 10 11,y 5 11 14 7,a 10 12 4 5',
  telepon: 'k 7 1 10 22,B 8 4 8 14,w 11 19 2 2,r 10 8 4 4,r 11 7 2 6',
  jam: 'k 3 3 18 18,w 5 5 14 14,k 11 7 2 6,r 12 11 5 2',
  amanah: 'O 3 8 18 12,o 3 12 18 2,y 10 11 4 5,o 8 4 8 2,o 8 4 2 4,o 14 4 2 4',
  cari: 'k 3 3 12 12,B 5 5 8 8,o 14 14 3 3,o 16 16 3 3,o 18 18 4 4',
  jalur: 's 2 15 6 6,b 9 10 6 11,g 16 4 6 17,w 4 17 2 2,w 11 12 2 2,w 11 16 2 2,w 18 6 2 2,w 18 10 2 2,w 18 14 2 2',
  rahasia: 'S 7 3 10 2,S 7 3 2 8,S 15 3 2 8,y 4 10 16 11,k 11 13 2 5',
  perisai: 'b 4 3 16 10,b 5 13 14 3,b 7 16 10 3,b 10 19 4 2,w 7 9 3 3,w 9 11 3 3,w 11 9 3 3,w 13 7 3 3',
  gedung: 's 3 7 18 14,k 2 5 20 2,B 5 9 4 3,B 10 9 4 3,B 15 9 4 3,B 5 14 4 3,B 15 14 4 3,o 10 14 4 7',
  bendera: 'o 4 2 2 20,r 6 3 15 6,w 6 9 15 6,k 6 15 15 1',
  lambang: 'y 4 3 16 10,y 5 13 14 3,y 7 16 10 3,y 10 19 4 2,r 6 5 6 5,w 12 5 6 5,w 6 10 6 4,r 12 10 6 4,k 9 8 6 4,y 11 9 2 2',
  nada: 'k 9 4 2 13,k 17 3 2 12,k 9 3 10 3,k 5 15 6 5,k 13 13 6 5',
  bicara: 'w 2 4 20 12,w 6 16 5 4,r 5 7 14 3,k 5 11 14 1,k 5 13 9 1',
  peta: 'b 1 4 22 16,g 3 6 3 5,g 5 10 3 3,g 7 15 6 2,g 9 7 4 5,g 14 8 2 5,g 18 9 4 5,g 14 15 3 1',
  dunia: 'b 6 3 12 18,b 3 6 18 12,g 7 5 5 5,g 5 9 4 5,g 13 9 6 4,g 11 15 5 4',
  budaya: 'o 3 3 18 18,y 5 5 3 3,y 11 5 3 3,y 17 5 2 3,y 8 8 3 3,y 14 8 3 3,y 5 11 3 3,y 11 11 3 3,y 17 11 2 3,y 8 14 3 3,y 14 14 3 3,y 5 17 3 2,y 11 17 3 2,y 17 17 2 2',
  tanaman: 'o 11 12 2 6,g 6 4 6 6,g 12 3 6 6,g 9 7 6 6,a 6 18 12 4',
  orang: 'h 3 5 4 4,r 2 10 6 10,h 10 4 4 4,y 9 9 6 11,h 17 5 4 4,g 16 10 6 10',
  satu: 'h 2 9 5 5,h 17 9 5 5,h 9 2 6 5,h 9 17 6 5,r 7 7 10 10,w 9 9 6 6',
  toko: 'r 2 4 20 5,w 6 4 4 5,w 14 4 4 5,O 3 9 18 12,b 5 12 6 5,o 14 12 5 9',
  gembokRusak: 'r 3 3 18 18,w 7 7 10 3,w 7 14 10 3',
  larang: 'r 6 2 12 3,r 3 5 3 14,r 18 5 3 14,r 6 19 12 3,r 7 7 3 3,r 10 10 4 4,r 14 14 3 3',
  tentara: 'g 5 3 14 5,g 3 8 18 2,h 6 10 12 7,k 8 11 2 2,k 14 11 2 2,G 4 17 16 6',
  medis: 'w 3 3 18 18,r 10 6 4 12,r 6 10 12 4',
  api: 'r 6 8 12 13,r 9 3 5 6,a 8 12 8 9,y 10 15 4 6',
  kapal: 'w 11 2 2 13,r 13 3 7 5,w 4 6 7 8,o 2 15 20 4,o 5 19 14 2,b 1 21 22 2',
  suara: 'b 3 9 18 12,k 8 9 8 2,w 9 2 6 7,r 10 4 4 2,w 6 14 12 4',
  bintang: 'y 11 1 2 4,y 10 5 4 3,y 1 8 22 3,y 4 11 16 3,y 5 14 14 3,y 4 17 5 3,y 15 17 5 3,y 3 20 3 2,y 18 20 3 2',
  rantai: 'y 2 5 9 3,y 2 14 9 3,y 2 8 3 6,y 8 8 3 6,a 11 8 11 3,a 11 14 11 3,a 19 11 3 3,a 13 11 3 3',
  beringin: 'g 5 2 14 5,g 2 6 20 6,o 10 12 4 8,g 3 12 2 4,g 7 12 2 3,g 15 12 2 3,g 19 12 2 4,o 7 20 10 2',
  banteng: 'w 1 3 3 5,w 20 3 3 5,w 3 6 4 3,w 17 6 4 3,k 6 6 12 9,k 8 15 8 6,r 8 9 2 2,r 14 9 2 2,w 9 18 2 1,w 13 18 2 1',
  padi: 'y 4 3 3 4,y 7 6 3 4,y 4 9 3 4,y 7 12 3 4,g 6 5 1 16,w 14 4 5 5,w 13 10 5 5,w 16 14 4 4,g 15 9 1 12',
  palu: 'o 3 6 12 7,y 5 6 2 7,O 12 12 3 3,O 14 14 3 3,O 16 16 5 5,o 2 19 10 3',
  presiden: 'w 3 8 18 13,r 2 5 20 3,r 8 2 8 3,k 10 13 4 8,B 5 11 3 5,B 16 11 3 5',
  viral: 'k 7 1 10 22,w 8 4 8 14,r 10 8 2 2,r 12 8 2 2,r 10 10 4 2,r 11 12 2 1/x',
  kereta: 'b 3 6 18 11,y 3 12 18 2,B 5 8 4 3,B 10 8 4 3,B 15 8 4 3,k 5 17 4 4,k 15 17 4 4,k 2 21 20 1',
  kalkulator: 'k 5 2 14 20,B 7 4 10 4,w 7 10 2 2,w 11 10 2 2,r 15 10 2 2,w 7 14 2 2,w 11 14 2 2,y 15 14 2 6,w 7 18 6 2',
  apel: 'r 5 8 14 9,r 7 17 10 4,r 7 6 4 3,r 13 6 4 3,o 11 3 2 5,g 13 3 5 2,w 7 10 2 3',
  gelas: 'S 6 3 2 18,S 16 3 2 18,S 6 19 12 2,b 8 9 8 10,B 8 9 8 1',
  palet: 'O 4 6 16 13,O 6 4 12 17,r 7 8 3 3,y 12 6 3 3,b 15 10 3 3,g 7 14 3 3,k 13 15 3 3',
  koin: 'a 6 3 12 18,a 3 6 18 12,y 7 5 10 14,y 5 7 14 10,a 11 7 2 10,a 9 8 6 2,a 9 14 6 2',
  venn: 'b 2 7 12 10,b 4 5 8 14,a 10 7 12 10,a 12 5 8 14,p 10 7 4 10',
  putar: 'b 6 3 10 3,b 4 5 3 12,b 6 17 11 3,b 16 13 3 6,b 14 1 2 7,b 16 2 2 5,b 18 3 2 3',
  tabel: 'w 2 3 20 18,k 2 3 20 4,s 8 7 1 14,s 15 7 1 14,s 2 11 20 1,s 2 16 20 1,r 16 17 5 3',
  gambar: 'o 2 3 20 18,w 4 5 16 14,b 6 8 5 5,r 13 8 5 5,g 9 14 6 4',
  tanya: 'y 3 3 18 18,k 8 5 8 3,k 14 7 3 5,k 11 11 4 3,k 11 13 3 2,k 11 17 3 3'
};
/* nama ikon berawalan # digambar sebagai tulisan besar, misalnya '#Pasal|35' (tanda | = baris baru) */
const ikonTeks = s => kanvas(96, 96, g => {
  kotak(g, W.b, 0, 0, 96, 96); kotak(g, '#ffffff', 7, 7, 82, 82); const l = s.split('|'); let u = Math.floor(80 / l.length); g.fillStyle = W.k; g.textAlign = 'center'; g.textBaseline = 'middle';
  const h = () => g.font = '700 ' + u + 'px "Atkinson Hyperlegible",Arial,sans-serif'; h(); while (u > 8 && Math.max(...l.map(x => g.measureText(x).width)) > 74) { u--; h(); }
  const j = Math.min(76 / l.length, u * 1.15); l.forEach((x, i) => g.fillText(x, 48, 50 + (i - (l.length - 1) / 2) * j));
});
const ikon = (nama, latar) => nama[0] === '#' ? ikonTeks(nama.slice(1)) : kanvas(24, 24, g => {
  kotak(g, latar || '#8ed4ea', 0, 0, 24, 24);
  const [isi, x] = (IKON[nama] || '').split('/');
  isi.split(',').forEach(s => { const q = s.split(' '); if (q.length === 5) kotak(g, W[q[0]], +q[1], +q[2], +q[3], +q[4]); });
  if (x) for (let i = 0; i < 19; i++) kotak(g, W.k, 2 + i, 2 + i, 3, 3);
});
const bintang = (n, kosong = '#b9c4cc') => {
  const c = kanvas(36, 11, g => { for (let i = 0; i < 3; i++) for (const [a, y, l] of [[5, 0, 1], [4, 1, 3], [4, 2, 3], [0, 3, 11], [1, 4, 9], [2, 5, 7], [2, 6, 7], [2, 7, 7], [1, 8, 4], [6, 8, 4], [1, 9, 2], [8, 9, 2]]) kotak(g, i < n ? '#f2a900' : kosong, i * 12 + a, y, l, 1); });
  c.className = 'bintang'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', n + ' dari 3 bintang'); return c;
};
function wajah(g, o, m, kedip, buka) {
  kotak(g, o.kulit, 0, 0, 16, 16); kotak(g, o.rambut, 0, 0, 16, 4); kotak(g, o.rambut, 0, 4, 2, 4); kotak(g, o.rambut, 14, 4, 2, 4);
  if (o.jilbab) { kotak(g, o.jilbab, 0, 0, 16, 4); kotak(g, o.jilbab, 0, 0, 3, 16); kotak(g, o.jilbab, 13, 0, 3, 16); kotak(g, o.jilbab, 3, 14, 10, 2); }
  const t = '#1c1512', a = '#5a4030', b = '#8c2b22';
  kotak(g, '#fff', 3, 7, 4, 3); kotak(g, '#fff', 9, 7, 4, 3); kotak(g, t, 5, 7, 2, 3); kotak(g, t, 9, 7, 2, 3); kotak(g, '#fff', 5, 7, 1, 1); kotak(g, '#fff', 9, 7, 1, 1);
  if (kedip) { kotak(g, o.kulit, 3, 7, 4, 3); kotak(g, o.kulit, 9, 7, 4, 3); kotak(g, t, 3, 9, 4, 1); kotak(g, t, 9, 9, 4, 1); }
  if (m === 'curiga') { kotak(g, t, 3, 6, 4, 1); kotak(g, t, 9, 5, 4, 1); }
  else if (m === 'sedih') { kotak(g, t, 5, 5, 2, 1); kotak(g, t, 3, 6, 2, 1); kotak(g, t, 9, 5, 2, 1); kotak(g, t, 11, 6, 2, 1); }
  else { kotak(g, a, 4, 5, 3, 1); kotak(g, a, 9, 5, 3, 1); }
  if (buka) { kotak(g, b, 5, 11, 6, 3); kotak(g, '#ffffff', 6, 11, 4, 1); }
  else if (m === 'senang') { kotak(g, b, 4, 11, 1, 1); kotak(g, b, 11, 11, 1, 1); kotak(g, b, 5, 12, 6, 1); kotak(g, '#e98f7a', 3, 10, 1, 1); kotak(g, '#e98f7a', 12, 10, 1, 1); }
  else if (m === 'sedih') { kotak(g, b, 6, 12, 4, 1); kotak(g, b, 5, 13, 1, 1); kotak(g, b, 10, 13, 1, 1); }
  else kotak(g, b, 6, 12, 4, 1);
  if (o.kumis) kotak(g, o.rambut, 5, 11, 6, 1);
  if (o.kacamata) for (const x of [2, 9]) { kotak(g, t, x, 6, 5, 1); kotak(g, t, x, 10, 5, 1); kotak(g, t, x, 6, 1, 5); kotak(g, t, x + 4, 6, 1, 5); }
}
const ORANG = {
  anda: { nama: 'Anda, pegawai baru', kulit: '#d79a68', rambut: '#24180f', baju: '#c9ab72', celana: '#4b3a2a' },
  ratna: { nama: 'Bu Ratna, kepala kantor', kulit: '#c98a5b', rambut: '#24180f', jilbab: '#7d5bb5', baju: '#c9ab72', celana: '#4b3a2a' },
  darma: { nama: 'Pak Darma, warga', kulit: '#b87a4c', rambut: '#4a4642', baju: '#2f9a68', celana: '#2d4a78', kumis: 1 },
  sari: { nama: 'Sari, sepupu Anda', kulit: '#d79a68', rambut: '#24180f', jilbab: '#e88b2d', baju: '#2f7fd6', celana: '#24303c' },
  hendra: { nama: 'Pak Hendra, kepala bidang', kulit: '#c08355', rambut: '#6a6a6a', baju: '#c9ab72', celana: '#4b3a2a', kacamata: 1 },
  laras: { nama: 'Bu Laras, pemandu museum', kulit: '#c98a5b', rambut: '#24180f', jilbab: '#d93a2b', baju: '#8a5a38', celana: '#24303c' },
  surya: { nama: 'Pak Surya, kepala pos', kulit: '#b87a4c', rambut: '#4f6a35', baju: '#6f8a4b', celana: '#4f6a35' },
  nadia: { nama: 'Bu Nadia, ahli konstitusi', kulit: '#d79a68', rambut: '#3a2414', baju: '#24476b', celana: '#24303c', kacamata: 1 },
  yusuf: { nama: 'Pak Yusuf, redaktur', kulit: '#c08355', rambut: '#6a6a6a', baju: '#7d5bb5', celana: '#24303c', kumis: 1 },
  tamu: { nama: 'Raka, pengunjung', kulit: '#d79a68', rambut: '#24180f', baju: '#e88b2d', celana: '#2d4a78' },
  wulan: { nama: 'Wulan, warga', kulit: '#c98a5b', rambut: '#24180f', jilbab: '#2f9a68', baju: '#ffd84a', celana: '#24303c' },
  seno: { nama: 'Pak Seno, nelayan', kulit: '#a8683c', rambut: '#24180f', baju: '#5fb3dd', celana: '#6d4327', kumis: 1 },
  dimas: { nama: 'Dimas, wartawan muda', kulit: '#b87a4c', rambut: '#24180f', baju: '#1667c7', celana: '#24303c' },
  bima: { nama: 'Bima, rekan kerja', kulit: '#b87a4c', rambut: '#3a2414', baju: '#c9ab72', celana: '#4b3a2a' },
  bram: { nama: 'Pak Bram, detektif', kulit: '#c08355', rambut: '#6d4327', baju: '#b08a52', celana: '#3a2414', kumis: 1 },
  mira: { nama: 'Bu Mira, kepala bank', kulit: '#d79a68', rambut: '#24180f', jilbab: '#2f9a68', baju: '#0f5c38', celana: '#24303c' },
  joko: { nama: 'Pak Joko, kepala stasiun', kulit: '#b87a4c', rambut: '#d93a2b', baju: '#24476b', celana: '#24303c', kumis: 1 },
  tuti: { nama: 'Bu Tuti, pedagang', kulit: '#c98a5b', rambut: '#24180f', jilbab: '#d93a2b', baju: '#ffd84a', celana: '#6d4327' },
  gilang: { nama: 'Gilang, pelukis', kulit: '#d79a68', rambut: '#7d5bb5', baju: '#ffffff', celana: '#24303c', kacamata: 1 },
  lestari: { nama: 'Bu Lestari, kepala balai', kulit: '#d79a68', rambut: '#24180f', jilbab: '#0f5c38', baju: '#2f9a68', celana: '#24303c' },
  andre: { nama: 'Pak Andre, ketua tim', kulit: '#a8683c', rambut: '#24180f', baju: '#1667c7', celana: '#24303c', kacamata: 1 },
  made: { nama: 'Bli Made, pegiat budaya', kulit: '#b87a4c', rambut: '#8a3f22', baju: '#ffffff', celana: '#6d4327', kumis: 1 },
  citra: { nama: 'Citra, ahli TI', kulit: '#d79a68', rambut: '#3a2414', baju: '#7d5bb5', celana: '#24303c', kacamata: 1 },
  agung: { nama: 'Pak Agung, penjaga pos', kulit: '#c08355', rambut: '#24180f', baju: '#d93a2b', celana: '#ffffff', kumis: 1 }
};
GM.ORANG = ORANG; GM.wajah = wajah;

/* ---------- Dunia 3D ---------- */
const ren = new THREE.WebGLRenderer({ antialias: true });
ren.setPixelRatio(Math.min(devicePixelRatio, 2)); ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap; stage.appendChild(ren.domElement);
const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, 1, 200);
const langit = new THREE.HemisphereLight('#ffffff', '#dccfbd', .64), mata = new THREE.DirectionalLight('#fff3da', .62), tepi = new THREE.DirectionalLight('#9fc4ff', .16);
mata.position.set(9, 15, 7); mata.castShadow = true; mata.shadow.mapSize.set(2048, 2048); mata.shadow.bias = -.0006; mata.shadow.normalBias = .03; tepi.position.set(-8, 6, -9); sc.add(langit, mata, tepi);
/* sisi balok menggelap ke bawah supaya benda tampak bervolume dan menapak */
const G = new THREE.BoxGeometry(1, 1, 1); { const q = G.attributes.position, w = []; for (let i = 0; i < q.count; i++) { const c = q.getY(i) > 0 ? 1 : .8; w.push(c, c, c * (c < 1 ? 1.05 : 1)); } G.setAttribute('color', new THREE.Float32BufferAttribute(w, 3)); }
const MAT = {}, V = new THREE.Vector3();
const mt = w => MAT[w] || (MAT[w] = Object.assign(new THREE.MeshLambertMaterial({ color: w, vertexColors: true }), { userData: { w } }));
const MI = new THREE.MeshLambertMaterial({ color: '#ffffff', vertexColors: true });
/* balok yang bergerak kena angin, dihitung kartu grafis: daun bergoyang, kain bendera berkibar. Tandai balok dengan angin(balok, 'daun' | 'kain') */
const waktu = { value: 0 }, ANGIN = {};
for (const [n, rumus] of [['daun', 'transformed.x += sin(uT * 1.5 + pw.x * 1.7 + pw.z) * .035 * pw.y / length(instanceMatrix[0].xyz);'], ['kain', 'transformed.z += sin(uT * 4. - pw.x * 3.2 - pw.z * 3.2) * .09 / length(instanceMatrix[2].xyz);']]) {
  const m = ANGIN[n] = MI.clone(); m.onBeforeCompile = q => { q.uniforms.uT = waktu; q.vertexShader = 'uniform float uT;\n' + q.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\nvec4 pw = modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.);\n' + rumus + '\n#endif'); }; m.customProgramCacheKey = () => n;
}
const angin = (m, n) => { m.userData.angin = n; return m; };
let R, benda = {}, halangan = [], batas = [6, 5], semua = [], anda, pemandu, bawaan, sementara, info = {}, pmd = 'ratna';

/* balok: x,z = tengah; y = alas */
function b(p, w, x, y, z, a, t, d) { const m = new THREE.Mesh(G, mt(w)); m.scale.set(a, t, d); m.position.set(x, y + t / 2, z); m.castShadow = m.receiveShadow = true; p.add(m); return m; }
function tekstur(c) { const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; return t; }
function gambarDi(p, c, x, y, z, a, t, ry) { const m = new THREE.Mesh(new THREE.PlaneGeometry(a, t), new THREE.MeshLambertMaterial({ map: tekstur(c) })); m.position.set(x, y, z); m.rotation.y = ry || 0; p.add(m); return m; }
/* tulisan dibuat dengan 80 piksel per satuan supaya tajam */
function tulis(p, teks, latar, warna, x, y, z, a, t, ry) {
  const baris = [].concat(teks), w = Math.round(a * 80), hh = Math.round(t * 80);
  return gambarDi(p, kanvas(w, hh, g => {
    kotak(g, latar, 0, 0, w, hh); g.fillStyle = warna; g.textAlign = 'center'; g.textBaseline = 'middle';
    let u = Math.floor(hh / baris.length * .78); const huruf = () => g.font = '700 ' + u + 'px "Atkinson Hyperlegible",Arial,sans-serif';
    huruf(); while (u > 8 && Math.max(...baris.map(s => g.measureText(s).width)) > w * .92) { u--; huruf(); }
    baris.forEach((s, i) => g.fillText(s, w / 2, hh * (i + .5) / baris.length + 1));
  }), x, y, z, a, t, ry);
}
/* satukan semua balok satu grup menjadi satu gambar supaya ringan di HP */
function padatkan(g) {
  g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), l = [];
  g.traverse(m => { if (m.isMesh && m.geometry === G && m.material.userData.w && !m.userData.gerak) l.push(m); });
  for (const jenis of [undefined, 'daun', 'kain']) {
    const k = l.filter(m => m.userData.angin === jenis); if (!k.length) continue;
    const im = new THREE.InstancedMesh(G, ANGIN[jenis] || MI, k.length), c = new THREE.Color(), x = new THREE.Matrix4();
    k.forEach((m, i) => { im.setMatrixAt(i, x.multiplyMatrices(inv, m.matrixWorld)); im.setColorAt(i, c.set(m.material.userData.w)); m.parent.remove(m); });
    im.castShadow = im.receiveShadow = true; im.frustumCulled = false; g.add(im);
  }
}
const halang = (x, z, a, d) => halangan.push([x - a / 2 - .35, x + a / 2 + .35, z - d / 2 - .35, z + d / 2 + .35]);
/* benda bertugas: berdiri = [x,z] tempat tokoh berdiri, tinggi = letak label */
function grup(id, x, z, berdiri, tinggi, label) { const g = new THREE.Group(); g.position.set(x, 0, z); g.userData.id = id; R.add(g); benda[id] = { g, berdiri, tinggi, label }; return g; }

const PROP = {
  kado(g) { b(g, W.r, 0, 0, 0, .62, .5, .62); b(g, W.y, 0, 0, 0, .14, .52, .65); b(g, W.y, 0, 0, 0, .65, .52, .14); b(g, W.y, -.14, .52, 0, .2, .16, .14); b(g, W.y, .14, .52, 0, .2, .16, .14); },
  amplop(g) { b(g, '#ffffff', 0, .1, 0, .7, .1, .5); b(g, W.r, 0, .19, 0, .16, .04, .16); },
  uang(g) { b(g, W.g, 0, .05, 0, .7, .22, .4); b(g, '#ffffff', 0, .05, 0, .18, .24, .42); },
  buku(g) { b(g, W.r, 0, .05, 0, .62, .2, .5); b(g, '#ffffff', .03, .09, 0, .6, .12, .46); },
  kertas(g) { b(g, '#ffffff', 0, .1, 0, .55, .04, .7); for (let i = 0; i < 3; i++) b(g, W.S, 0, .14, -.2 + i * .18, .38, .02, .05); },
  ponsel(g) { b(g, W.k, 0, .1, 0, .36, .1, .66); b(g, '#5fd0ee', 0, .2, 0, .28, .02, .5); },
  bendera(g) { b(g, W.r, 0, .24, 0, .7, .14, .5); b(g, '#ffffff', 0, .1, 0, .7, .14, .5); },
  map(g) { b(g, W.y, 0, .08, 0, .66, .12, .5); b(g, '#ffffff', 0, .2, 0, .56, .03, .42); },
  parsel(g) { b(g, W.O, 0, 0, 0, .8, .32, .6); b(g, W.r, -.2, .32, 0, .24, .26, .3); b(g, W.g, .06, .32, 0, .2, .38, .2); b(g, W.a, .28, .32, 0, .18, .2, .24); }
};
function prop(nama) { if (bawaan) sc.remove(bawaan); bawaan = null; semua.forEach(o => o.bawa = false); if (!nama) return; bawaan = new THREE.Group(); PROP[nama](bawaan); sc.add(bawaan); }

function tokoh(id, x, z, ry) {
  const o = ORANG[id], g = new THREE.Group(), tb = new THREE.Group(); g.add(tb); sc.add(g); g.position.set(x, 0, z); g.rotation.y = ry || 0;
  const sendi = (px, py, w, a, t, d, u) => { const s = new THREE.Group(); s.position.set(px, py, 0); b(s, w, 0, -t, 0, a, t, d); b(s, u, 0, -t - .18, 0, a, .18, d); tb.add(s); return s; };
  const kk = sendi(-.2, .75, o.celana, .34, .62, .36, '#1c1512'), kn = sendi(.2, .75, o.celana, .34, .62, .36, '#1c1512');
  b(tb, o.baju, 0, .75, 0, .86, .85, .46); b(tb, '#ffffff', .22, 1.25, .24, .22, .14, .03);
  const lk = sendi(-.56, 1.56, o.baju, .24, .55, .34, o.kulit), ln = sendi(.56, 1.56, o.baju, .24, .55, .34, o.kulit);
  const c = kanvas(16, 16, q => wajah(q, o, 'biasa')), tx = tekstur(c), rb = mt(o.jilbab || o.rambut), kl = mt(o.jilbab || o.kulit);
  const kp = new THREE.Mesh(new THREE.BoxGeometry(.92, .92, .86), [kl, kl, rb, kl, new THREE.MeshLambertMaterial({ map: tx }), rb]); kp.position.y = 2.08; kp.castShadow = true; tb.add(kp);
  b(tb, o.jilbab || o.rambut, 0, 2.5, -.03, .98, .14, .94); b(tb, o.jilbab || o.rambut, 0, 1.95, -.44, .98, .6, .1);
  if (o.peci) { b(tb, '#15110f', 0, 2.5, -.02, .8, .34, .76); }
  const wj = c.getContext('2d');
  const r = { id, g, tb, kk, kn, lk, ln, kp, bawa: false, jalan: 0, loncat: 0, rasa: 'biasa', kedip: 1 + Math.random() * 3, bicara: 0, mood(m) { r.rasa = m; r.muka(); }, muka(k, bk) { wajah(wj, o, r.rasa, k, bk); tx.needsUpdate = true; } };
  semua.push(r); return r;
}
const cariTokoh = id => semua.find(o => o.id === id);
function buang(o) { sc.remove(o.g); semua = semua.filter(x => x !== o); }

/* ---------- Gerak, jalur, kamera ---------- */
const gerak = new Set();
function tween(ms, f) { return new Promise(ok => { if (diam) ms = 1; let t = 0; const j = dt => { t += dt * 1000; const k = Math.min(t / ms, 1); f(k); if (k === 1) { gerak.delete(j); ok(); } }; gerak.add(j); }); }
const jeda = ms => tween(ms, () => {});
function hadap(o, x, z) { const a = Math.atan2(x - o.g.position.x, z - o.g.position.z), s = o.g.rotation.y; let d = (a - s) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return tween(150, k => o.g.rotation.y = s + d * k); }
const kena = (x, z) => info.darat && !info.darat(x, z) || halangan.some(h => x > h[0] && x < h[1] && z > h[2] && z < h[3]);
function lurus(a, c) { const n = Math.ceil(Math.hypot(c[0] - a[0], c[1] - a[1]) / .15); for (let i = 1; i < n; i++) if (kena(a[0] + (c[0] - a[0]) * i / n, a[1] + (c[1] - a[1]) * i / n)) return false; return true; }
/* jalur menghindari perabot: BFS di petak setengah satuan, lalu diluruskan */
function jalur(a, c) {
  if (lurus(a, c)) return [c];
  const s = .5, k = (i, j) => i + ',' + j, asal = [Math.round(a[0] / s), Math.round(a[1] / s)], tuju = [Math.round(c[0] / s), Math.round(c[1] / s)], dari = { [k(...asal)]: null }, q = [asal]; let ada = false;
  while (q.length) {
    const n = q.shift(); if (n[0] === tuju[0] && n[1] === tuju[1]) { ada = true; break; }
    for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const x = n[0] + i, z = n[1] + j, akhir = x === tuju[0] && z === tuju[1];
      if (k(x, z) in dari || Math.abs(x * s) > batas[0] || Math.abs(z * s) > batas[1] || (!akhir && kena(x * s, z * s))) continue;
      dari[k(x, z)] = n; q.push([x, z]);
    }
  }
  if (!ada) return [c];
  const p = []; for (let n = tuju; n; n = dari[k(...n)]) p.unshift([n[0] * s, n[1] * s]);
  p[0] = a; p[p.length - 1] = c; const h = []; let i = 0;
  while (i < p.length - 1) { let j = p.length - 1; while (j > i + 1 && !lurus(p[i], p[j])) j--; h.push(p[j]); i = j; }
  return h;
}
async function jalan(o, x, z) {
  const p = o.g.position; if (Math.hypot(x - p.x, z - p.z) < .05) return;
  /* di map besar jarak jauh ditempuh lebih cepat, paling lama sekitar 2,5 detik */
  const rute = jalur([p.x, p.z], [x, z]), laju = info.cepat ? Math.max(5, rute.reduce((s, q, i) => s + Math.hypot(q[0] - (i ? rute[i - 1][0] : p.x), q[1] - (i ? rute[i - 1][1] : p.z)), 0) / 2.5) : 5;
  for (const [tx, tz] of rute) { const a = p.x, c = p.z, j = Math.hypot(tx - a, tz - c); await hadap(o, tx, tz); o.jalan = 1; await tween(j / laju * 1000, k => { p.x = a + (tx - a) * k; p.z = c + (tz - c) * k; }); }
  o.jalan = 0;
}
const fok = { x: 0, y: 1, z: 0, l: 15, t: 13 }, ke = { ...fok }; let awalFok = { ...fok }, putar = 0, yaw = 0;
const sorot = (x, y, z, l, t) => Object.assign(ke, { x, y, z, l, t: t || l * .8 }), lepas = () => Object.assign(ke, awalFok);
new ResizeObserver(() => { const w = stage.clientWidth, t = stage.clientHeight; if (!w || !t) return; ren.setSize(w, t); cam.aspect = w / t; }).observe(stage);
const q0 = (el, tampak) => { el.style.visibility = tampak ? '' : 'hidden'; };
let lama = performance.now(), wk = 0, pelan = 0;
/* kedip, mulut bergerak saat bicara, isyarat tangan, dan kepala menggeleng */
function hidup(o, dt) {
  o.kedip -= dt; const tutup = o.kedip < .12, bk = o.bicara > 0 && Math.sin(wk * 17) > 0; if (o.kedip < 0) o.kedip = 2 + Math.random() * 3; if (o.bicara > 0) o.bicara -= dt;
  if (tutup !== o.tutup || bk !== o.bk) { o.tutup = tutup; o.bk = bk; o.muka(tutup, bk); }
  const u = Math.min(1, dt * 9), sedih = o.rasa === 'sedih'; let px = sedih ? .22 : 0, py = 0, pz = 0;
  if (o.bicara > 0) { px = Math.sin(wk * 5) * .06; pz = Math.sin(wk * 2.6) * .07; if (!o.bawa && !o.jalan && !o.loncat) { o.ln.rotation.x = -.75 + Math.sin(wk * 6) * .3; o.lk.rotation.x = -.15 + Math.sin(wk * 4) * .15; } }
  if (o.geleng > 0) { o.geleng -= dt; py = Math.sin(o.geleng * 16) * .35; }
  o.kp.rotation.x += (px - o.kp.rotation.x) * u; o.kp.rotation.y += (py - o.kp.rotation.y) * Math.min(1, dt * 20); o.kp.rotation.z += (pz - o.kp.rotation.z) * u;
  const nafas = o.jalan ? 0 : Math.sin(wk * 2 + o.g.id) * .012; o.tb.scale.set(1 - nafas * .5, 1 + nafas, 1 - nafas * .5);
}
/* HP lambat: turunkan ketajaman, lalu matikan bayangan. Jeda di atas 250 ms berarti halaman tidak tampil, bukan lambat. */
let lambat = 0, hitungan = 0, ringan = 0;
function hemat(ms) {
  if (ms > 250 || document.hidden) return; lambat += ms; if (++hitungan < 100) return; const r = lambat / hitungan; lambat = hitungan = 0;
  if (r > 36 && ringan < 2) { ringan++; if (ringan === 1) ren.setPixelRatio(1); else { mata.castShadow = false; GM.ringan = 1; } }
}
/* kamera datang dari jauh dan menyamping, lalu mendekat pelan */
function pembuka(l = 1.7) { if (diam || info.geser) return; Object.assign(fok, { ...ke, y: ke.y + 2.5, l: ke.l * l, t: ke.t * l }); yaw = -.75; pelan = 2.2; }
function bingkai(n) {
  requestAnimationFrame(bingkai);
  const asli = n - lama, dt = Math.max(0, Math.min(asli / 1000, .05)); lama = n; wk += dt; if (!diam) waktu.value = wk; hemat(asli);
  for (const j of [...gerak]) j(dt);
  if (info.tiap && !diam) info.tiap(wk, dt);
  kendali(dt);
  if (GM.suasana) GM.suasana(wk, dt);
  for (const o of semua) {
    const s = o.jalan ? Math.sin(wk * 13) * .65 : 0; o.kk.rotation.x = s; o.kn.rotation.x = -s; o.lk.rotation.x = o.bawa ? -1.35 : o.loncat ? -2.7 : -s; o.ln.rotation.x = o.bawa ? -1.35 : o.loncat ? -2.7 : s;
    o.tb.position.y = o.jalan ? Math.abs(s) * .1 : o.loncat ? Math.abs(Math.sin(wk * 7)) * .35 : 0; o.kp.position.y = 2.08 + (diam ? 0 : Math.sin(wk * 2.2 + o.g.id) * .015);
    if (!diam) hidup(o, dt);
    if (o.bawa && bawaan) { bawaan.position.set(0, 1.18, .72).applyAxisAngle(V.set(0, 1, 0), o.g.rotation.y).add(o.g.position); bawaan.rotation.y = o.g.rotation.y; }
  }
  if (pelan > 0) pelan -= dt; const k = diam ? 1 : 1 - Math.exp(-dt * (pelan > 0 ? 1.7 : 4.5)); for (const i in fok) fok[i] += (ke[i] - fok[i]) * k; yaw += (putar - yaw) * k;
  const tg = Math.tan(cam.fov * Math.PI / 360), d = Math.max(fok.t / 2 / tg, fok.l / 2 / (tg * cam.aspect)), a = .74 + yaw + (diam || info.geser ? 0 : Math.sin(wk * .3) * .02), e = .6;
  cam.position.set(fok.x + Math.sin(a) * Math.cos(e) * d, fok.y + Math.sin(e) * d, fok.z + Math.cos(a) * Math.cos(e) * d); cam.far = info.geser ? d * 4 + 80 : d + 80; cam.updateProjectionMatrix(); cam.lookAt(fok.x, fok.y, fok.z);
  ren.render(sc, cam);
  const w = stage.clientWidth, t = stage.clientHeight;
  const letak = [];
  for (const el of tanda) {
    if (info.geser) { const sesuai = fok.l > info.dekat && el.classList.contains('pulau'); q0(el, sesuai); if (!sesuai) continue; }
    const q = benda[el.dataset.id], c = q.label3d || q.g.position; V.set(c.x, q.tinggi + (diam ? 0 : Math.sin(wk * 3) * .06), c.z).project(cam);
    if (info.geser) { const ada = Math.abs(V.x) < 1.04 && Math.abs(V.y) < 1.04; q0(el, ada); if (!ada) continue; }
    const m = el.offsetWidth / 2 + 4, x = Math.max(m, Math.min(w - m, (V.x + 1) / 2 * w)), y = Math.max(el.offsetHeight + 4, Math.min(t - 14, (1 - V.y) / 2 * t));
    letak.push({ el, x, y, a: el.offsetWidth, t: el.offsetHeight });
  }
  /* label yang bertumpuk digeser ke bawah label di atasnya */
  letak.sort((p, q) => p.y - q.y).forEach((p, i) => {
    for (let n = 0; n < i; n++) { const q = letak[n]; if (Math.abs(p.x - q.x) < (p.a + q.a) / 2 + 4 && p.y - p.t < q.y + 4 && q.y - q.t < p.y + 4) { p.y = q.y + p.t + 5; n = -1; } }
    p.el.style.transform = `translate(${p.x}px,${p.y}px) translate(-50%,-100%)`;
  });
}

/* ---------- Tanda dan ketukan ---------- */
let tanda = [], pilih = null;
/* daftar: [[id, label, kelas], ...]; label boleh dua baris (dipisah \n), baris kedua kecil; hasilnya id yang diketuk */
function ketuk(daftar) {
  copot();
  return new Promise(ok => {
    /* di map besar yang sedang jauh, ketukan di mana saja pada pulau berarti memilih pulaunya */
    pilih = (id, p) => { if (p && info.wilayah && fok.l > info.dekat) id = info.wilayah(p); if (daftar.some(d => d[0] === id)) { copot(); ok(id); } };
    tanda = daftar.map(([id, label, kelas]) => { const e = document.createElement('button'); e.className = 'tanda ' + (kelas || ''); e.dataset.id = id; const [atas, bawah] = (label || benda[id].label).split('\n'); e.textContent = atas; if (bawah) { const s = document.createElement('small'); s.textContent = bawah; e.append(s); } e.onclick = () => pilih && pilih(id); stage.appendChild(e); return e; });
  });
}
function copot() { tanda.forEach(e => e.remove()); tanda = []; pilih = null; }
/* Di ruangan: geser memutar pandangan. Di map besar: geser memindahkan peta, cubit atau roda tetikus untuk zoom. */
let tekan = null, jarak = 0; const jari = new Map(), sinar = new THREE.Raycaster(), jepit = (x, a, c) => Math.max(a, Math.min(c, x));
function pindah(dx, dy) {
  const tg = Math.tan(cam.fov * Math.PI / 360), a = .74 + yaw, s = 2 * tg * Math.max(fok.t / 2 / tg, fok.l / 2 / (tg * cam.aspect)) / stage.clientHeight, v = dy / Math.sin(.6);
  fok.x = ke.x = jepit(fok.x - (dx * Math.cos(a) + v * Math.sin(a)) * s, -info.batas[0], info.batas[0]); fok.z = ke.z = jepit(fok.z - (v * Math.cos(a) - dx * Math.sin(a)) * s, -info.batas[1], info.batas[1]);
}
/* f < 1 mendekat, f > 1 menjauh; x,y = titik layar yang dipertahankan, dihitung dari tengah */
function zum(f, x = 0, y = 0, langsung) {
  if (!info.geser) return; const l = jepit(ke.l * f, 9, awalFok.l); if (l >= awalFok.l) { lepas(); return; }
  f = l / ke.l; if (langsung) { pindah(-x, -y); fok.l *= f; fok.t *= f; pindah(x, y); } ke.l = l; ke.t *= f;
}
const tengah = (x, y) => { const r = stage.getBoundingClientRect(); return [x - r.left - r.width / 2, y - r.top - r.height / 2]; };
for (const [i, f] of [['dekat', .62], ['jauh', 1.6]]) $(i).onclick = () => zum(f);
stage.addEventListener('wheel', e => { if (!info.geser) return; e.preventDefault(); zum(Math.exp(jepit(e.deltaY * (e.deltaMode ? 30 : 1), -240, 240) * .0015), ...tengah(e.clientX, e.clientY), 1); }, { passive: false });
stage.addEventListener('pointerdown', e => {
  const tombol = e.target.closest('button'); if (tombol && !(info.geser && tombol.classList.contains('tanda'))) return;
  jari.set(e.pointerId, [e.clientX, e.clientY]); if (jari.size === 2) { const [p, q] = [...jari.values()]; jarak = Math.hypot(p[0] - q[0], p[1] - q[1]); if (tekan) { tekan.g = 1; if (tekan.tokoh) { tekan.tokoh = false; setTuas(0, 0); } } for (const i of jari.keys()) stage.setPointerCapture(i); return; }
  tekan = { x: e.clientX, y: e.clientY, p: putar, g: 0, tombol };
  /* menyeret tokohnya sendiri = berjalan mengikuti jari */
  if (info.geser && pilih && !tombol && fok.l <= info.dekat) { const q = letakAnda(); tekan.tokoh = Math.hypot(q[0] - e.clientX, q[1] - e.clientY) < 42; }
  if (!tombol) stage.setPointerCapture(e.pointerId);
});
stage.addEventListener('pointermove', e => {
  const l = jari.get(e.pointerId); if (!l || !tekan) return; const dx = e.clientX - l[0], dy = e.clientY - l[1];
  if (!tekan.g && Math.hypot(e.clientX - tekan.x, e.clientY - tekan.y) <= 8) return;
  if (!tekan.g) { tekan.g = 1; stage.setPointerCapture(e.pointerId); }
  jari.set(e.pointerId, [e.clientX, e.clientY]);
  if (!info.geser) { putar = jepit(tekan.p - (e.clientX - tekan.x) * .004, -.55, .55); return; }
  if (tekan.tokoh && jari.size === 1) { const q = letakAnda(); setTuas((e.clientX - q[0]) / 70, (e.clientY - q[1]) / 70); return; }
  if (jari.size === 1) { pindah(dx, dy); return; }
  if (jari.size === 2) { const [p, q] = [...jari.values()], j = Math.hypot(p[0] - q[0], p[1] - q[1]); pindah(dx / 2, dy / 2); if (j > 0 && jarak > 0) zum(jarak / j, ...tengah((p[0] + q[0]) / 2, (p[1] + q[1]) / 2), 1); jarak = j; }
});
/* jari yang dilepas di luar panggung (sebelum bergerak) tetap harus dilupakan */
const angkat = e => { jari.delete(e.pointerId); if (tekan && tekan.tokoh) setTuas(0, 0); if (!jari.size) tekan = null; };
addEventListener('pointercancel', angkat); addEventListener('pointerup', angkat);
stage.addEventListener('pointerup', e => {
  const q = tekan; if (!q || q.g || q.tombol || jari.size > 1 || !jari.has(e.pointerId) || !pilih) return; const r = stage.getBoundingClientRect();
  sinar.setFromCamera({ x: (e.clientX - r.left) / r.width * 2 - 1, y: 1 - (e.clientY - r.top) / r.height * 2 }, cam);
  const k = sinar.intersectObjects(info.bebas && pemandu ? [R, pemandu.g] : [R], true)[0]; let o = k && k.object; while (o && !o.userData.id) o = o.parent; if (k) pilih(o && o.userData.id, k.point);
});

/* ---------- Tokoh dikendalikan pemain (hanya di map besar) ---------- */
/* tuas = arah di layar, panjang 0..1; berasal dari lingkaran kanan bawah, seretan pada tokoh, atau papan tik */
const tuas = { x: 0, y: 0 }, tombolArah = new Set(), ARAH = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], KeyW: [0, -1], KeyS: [0, 1], KeyA: [-1, 0], KeyD: [1, 0] };
let melangkah = false, dekatId = null, rute = null;
function setTuas(x, y) { const n = Math.max(1, Math.hypot(x, y)); tuas.x = x / n; tuas.y = y / n; $('tombolTuas').style.transform = `translate(${tuas.x * 34}px,${tuas.y * 34}px)`; }
/* jarak tokoh ke gedung, dihitung dari sisi mana pun yang terdekat (atau dari titik di depan pintu) */
function jarakGedung(id) {
  const q = benda[id], p = anda.g.position, x = q.g.position.x, z = q.g.position.z, h = q.batas || (q.batas = halangan.find(h => x > h[0] && x < h[1] && z > h[2] && z < h[3]) || [x, x, z, z]);
  return Math.min(Math.hypot(Math.max(h[0] - p.x, 0, p.x - h[1]), Math.max(h[2] - p.z, 0, p.z - h[3])), Math.hypot(q.berdiri[0] - p.x, q.berdiri[1] - p.z));
}
function kendali(dt) {
  const boleh = !!((info.geser || info.bebas) && pilih && anda); $('tuas').hidden = !boleh;
  if (!boleh) { if (melangkah) { melangkah = false; setTuas(0, 0); } if (dekatId) { dekatId = null; $('masuk').hidden = true; } if (rute) { rute = null; if (anda) anda.jalan = 0; } return; }
  let { x, y } = tuas; for (const t of tombolArah) { x += ARAH[t][0]; y += ARAH[t][1]; }
  const n = Math.hypot(x, y), p = anda.g.position;
  if (n > .15) {
    const a = .74 + yaw, v = Math.min(1, n) * 7 * dt / n, dx = (x * Math.cos(a) + y * Math.sin(a)) * v, dz = (y * Math.cos(a) - x * Math.sin(a)) * v;
    /* menabrak: coba bergeser menyusuri salah satu sumbu; kalau sudah terjepit, boleh keluar asal tetap di darat */
    const jepitan = kena(p.x, p.z), bisa = (i, j) => (!info.bebas || dalam(i, j)) && (jepitan ? !info.darat || info.darat(i, j) : !kena(i, j)); rute = null;
    if (bisa(p.x + dx, p.z + dz)) { p.x += dx; p.z += dz; } else if (bisa(p.x + dx, p.z)) p.x += dx; else if (bisa(p.x, p.z + dz)) p.z += dz;
    let d = (Math.atan2(dx, dz) - anda.g.rotation.y) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; anda.g.rotation.y += d * Math.min(1, dt * 12);
    if (info.geser) { if (ke.l > info.dekat) { ke.l = 18; ke.t = 16; } ke.x = p.x; ke.y = .8; ke.z = p.z; } anda.jalan = 1; melangkah = true;
  } else if (rute) ikutRute(dt); else if (melangkah) { anda.jalan = 0; melangkah = false; }
  /* di ruangan jelajah kamera sedikit mengikuti tokoh; di pulau yang luas mengikuti penuh */
  if (info.bebas) { const luas = awalFok.l > 20, f = luas ? 1 : .3; ke.x = awalFok.x + (p.x - awalFok.x) * f; ke.z = awalFok.z + (p.z - awalFok.z) * f; ke.y = awalFok.y; ke.l = luas ? 17 : awalFok.l; ke.t = luas ? 15 : awalFok.t; }
  let id = null, j = 1.4; for (const el of tanda) if (!el.classList.contains('pulau')) { const r = jarakGedung(el.dataset.id); if (r < j) { j = r; id = el.dataset.id; } }
  if (id !== dekatId) { dekatId = id; $('masuk').hidden = !id; if (id) { $('masuk').textContent = info.bebas ? 'Buka' : 'Masuk'; $('masuk').setAttribute('aria-label', (info.bebas ? 'Buka ' : 'Masuk ke ') + benda[id].label); } if (info.bebas) tanda.forEach(e => e.classList.toggle('dekat', e.dataset.id === id)); }
}
/* ---------- Jelajah bebas di ruangan ---------- */
const dalam = (x, z) => info.pijak ? info.pijak(x, z) : Math.abs(x) < batas[0] - .55 && Math.abs(z) < batas[1] - .55;
function ikutRute(dt) {
  const p = anda.g.position, [x, z] = rute.t[0], dx = x - p.x, dz = z - p.z, j = Math.hypot(dx, dz), v = (awalFok.l > 20 ? 9 : 5.5) * dt; anda.jalan = 1; melangkah = true;
  let d = (Math.atan2(dx, dz) - anda.g.rotation.y) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; if (j > .02) anda.g.rotation.y += d * Math.min(1, dt * 12);
  if (j > v) { p.x += dx / j * v; p.z += dz / j * v; return; } p.x = x; p.z = z; rute.t.shift(); if (rute.t.length) return;
  const q = benda[rute.id]; rute = null; anda.jalan = 0; melangkah = false; if (q) hadap(anda, q.g.position.x, q.g.position.z);
}
/* daftar seperti ketuk(). Benda hanya terbuka bila tokoh sudah di dekatnya; benda yang jauh didatangi dulu, lantai yang diketuk dituju. */
function bebas(daftar) {
  copot(); info.bebas = 1; dekatId = null; rute = null;
  return new Promise(ok => {
    const ke1 = (x, z, id) => { const p = anda.g.position; rute = { t: jalur([p.x, p.z], [x, z]), id }; };
    pilih = (id, p) => { if (daftar.some(d => d[0] === id)) { if (id !== dekatId) { ke1(...benda[id].berdiri, id); return; } copot(); ok(id); } else if (p && dalam(p.x, p.z) && !kena(p.x, p.z)) ke1(p.x, p.z); };
    tanda = daftar.map(([id, label, kelas]) => { const e = document.createElement('button'); e.className = 'tanda titik ' + (kelas || ''); e.dataset.id = id; e.textContent = label; e.onclick = () => pilih && pilih(id); stage.appendChild(e); return e; });
  });
}
$('masuk').onclick = () => { if (dekatId && pilih) pilih(dekatId); };
{
  const el = $('tuas'); let jariTuas = null;
  const arah = e => { const r = el.getBoundingClientRect(); setTuas((e.clientX - r.left - r.width / 2) / 40, (e.clientY - r.top - r.height / 2) / 40); };
  el.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); jariTuas = e.pointerId; el.setPointerCapture(e.pointerId); arah(e); });
  el.addEventListener('pointermove', e => { if (e.pointerId === jariTuas) arah(e); });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(t, e => { if (e.pointerId === jariTuas) { jariTuas = null; setTuas(0, 0); } });
}
addEventListener('keydown', e => {
  if (!(info.geser || info.bebas) || e.ctrlKey || e.metaKey || e.altKey) return;
  if (ARAH[e.code]) { if (pilih) { tombolArah.add(e.code); e.preventDefault(); } } else if (e.code === 'Enter' && dekatId && pilih && document.activeElement === document.body) pilih(dekatId);
});
addEventListener('keyup', e => tombolArah.delete(e.code)); addEventListener('blur', () => tombolArah.clear());
/* letak tokoh di layar, dari sudut kiri atas halaman */
function letakAnda() { const r = stage.getBoundingClientRect(); V.set(anda.g.position.x, 1.2, anda.g.position.z).project(cam); return [r.left + (V.x + 1) / 2 * r.width, r.top + (1 - V.y) / 2 * r.height]; }

/* ---------- Panel ---------- */
function panel({ siapa = 'anda', mood = 'biasa', gambar, judul, kelas = '', html = '', tombol = [], lebar }) {
  $('isi').className = lebar ? 'lebar' : ''; const w = $('wajah');
  if (gambar) { const k = ikon(gambar); w.width = w.height = k.width; w.getContext('2d').drawImage(k, 0, 0); } else { w.width = w.height = 16; wajah(w.getContext('2d'), ORANG[siapa], mood); }
  document.querySelectorAll('.dok').forEach(d => d.remove());
  $('teks').innerHTML = `<h2 class="${kelas}">${judul || ORANG[siapa].nama}</h2>${html}`; if (GM.saatPanel) GM.saatPanel({ siapa, mood, gambar, kelas, html }); $('aksi').replaceChildren(); $('panel').scrollTop = 0;
  return new Promise(ok => tombol.forEach((t, i) => {
    const o = typeof t === 'string' ? { teks: t } : t; if (o.sub) { const s = document.createElement('h3'); s.textContent = o.sub; $('aksi').append(s); }
    const e = document.createElement(o.href ? 'a' : 'button');
    if (o.href) e.href = o.href; else e.onclick = () => { if (o.mati) return; GM.bunyi('klik'); $('aksi').replaceChildren(); ok(i); };
    e.textContent = o.teks; if (o.isi) { const s = document.createElement('span'); s.append(o.isi); e.append(s); } if (o.mati) e.setAttribute('aria-disabled', 'true');
    e.className = (o.kelas || '') + ((tombol.length === 1 && !o.href) || o.utama ? ' utama' : ''); $('aksi').append(e);
  }));
}
const acak = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- Adegan ---------- */
function bersih() {
  if (GM.tutupPeraga) GM.tutupPeraga(1);
  gerak.clear(); copot(); prop(); [...semua].forEach(buang); if (sementara) sc.remove(sementara); sementara = null;
  if (R) { sc.remove(R); R.traverse(m => { if (m.isInstancedMesh) m.dispose(); else if (m.material && m.material.map) { m.material.map.dispose(); m.material.dispose(); m.geometry.dispose(); } }); }
  R = new THREE.Group(); sc.add(R); benda = {}; halangan = []; batas = [6, 5]; pemandu = null; putar = 0;
}
/* rakit satu kawasan memakai koordinatnya sendiri, lalu geser ke tempatnya di map besar */
function geser(dx, dz, f) {
  const induk = R, nh = halangan.length, lama = new Set(Object.keys(benda)), w = new THREE.Group(); R = new THREE.Group(); const hasil = f() || {}, anak = [...R.children]; R = induk;
  for (const g of anak) { if (g.isMesh || g.userData.id) { g.position.x += dx; g.position.z += dz; R.add(g); } else { padatkan(g); w.add(g); } }
  w.position.set(dx, 0, dz); R.add(w); halangan.slice(nh).forEach(h => { h[0] += dx; h[1] += dx; h[2] += dz; h[3] += dz; });
  Object.keys(benda).forEach(id => { if (!lama.has(id)) benda[id].berdiri = [benda[id].berdiri[0] + dx, benda[id].berdiri[1] + dz]; }); return hasil;
}
/* hentikan gerak yang sedang berjalan tanpa memasang ulang adegan */
function henti() { gerak.clear(); copot(); if (anda) { anda.jalan = 0; anda.mood('biasa'); } }
function langitGradasi(w, senja) { return new THREE.CanvasTexture(kanvas(4, 256, g => { const q = g.createLinearGradient(0, 0, 0, 256), c = new THREE.Color(w); q.addColorStop(0, '#' + c.clone().multiplyScalar(.8).getHexString()); q.addColorStop(.5, w); q.addColorStop(1, senja || '#' + c.clone().lerp(new THREE.Color('#fff4d8'), .75).getHexString()); g.fillStyle = q; g.fillRect(0, 0, 4, 256); })); }
function pasang(nama) {
  bersih(); info = GM.adegan[nama]() || {}; pmd = info.siapa || 'ratna'; if (info.batas) batas = info.batas;
  Object.values(benda).forEach(q => padatkan(q.g)); const statis = new THREE.Group();
  [...R.children].forEach(m => { if (m.isMesh) statis.add(m); }); R.add(statis); padatkan(statis);
  if (sc.background && sc.background.isTexture) sc.background.dispose(); sc.background = info.geser || info.cepat ? new THREE.Color(info.langit || '#8ed4ea') : langitGradasi(info.langit || '#79c6ea', info.senja); langit.intensity = (info.terang || .64) * .74; mata.intensity = .64; mata.color.set(info.sinar || '#fff3da');
  const s = info.bayang || 11, jauh = s > 20 ? 3 : 1; mata.position.set(9 * jauh, 15 * jauh, 7 * jauh); Object.assign(mata.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 50 * (jauh > 1 ? 2.2 : 1) }); mata.shadow.camera.updateProjectionMatrix();
  $('zoom').hidden = !info.geser; awalFok = Object.assign({ x: -.2, y: 1.1, z: 0, l: 15.5, t: 13.4 }, info.fok); Object.assign(fok, awalFok); lepas();
  if (GM.hiasUdara) GM.hiasUdara(info);
  anda = tokoh('anda', info.mulai[0], info.mulai[1], info.mulai[2]);
  if (info.pemandu) { pemandu = tokoh(pmd, ...info.pemandu); halang(info.pemandu[0], info.pemandu[1], .5, .5); }
}

/* ---------- Langkah misi ---------- */
/* skor: bintang yang ditetapkan langkah tertentu (Kota Bijak memakai jumlah poin); null = dihitung dari jumlah salah */
let salah = 0, skor = null;
let ambang = [1, 3];   // misi panjang boleh memakai batas salah sendiri: m.batas
const nilai = () => skor || (salah <= ambang[0] ? 3 : salah <= ambang[1] ? 2 : 1);
GM.tetapkanNilai = n => { skor = n; GM.gantiNilai(n); };
function catatSalah() { salah++; GM.gantiNilai(nilai()); }
const keliru = (html, t = 'Coba lagi') => { anda.mood('sedih'); anda.geleng = .8; GM.bunyi('salah'); return panel({ mood: 'sedih', judul: 'Kurang tepat', kelas: 'buruk', html: `<p>${html}</p>`, tombol: [t] }).then(() => anda.mood('biasa')); };
const benar = (html, t = 'Lanjut', lebar) => { anda.mood('senang'); anda.loncat = anda.bawa ? 0 : 1; GM.bunyi('benar'); GM.percik(anda.g.position); return panel({ mood: 'senang', judul: 'Tepat', kelas: 'baik', lebar, html: `<p>${html}</p>`, tombol: [t] }).then(() => { anda.loncat = 0; anda.mood('biasa'); }); };
async function keBenda(id, l = 6.5) { const q = benda[id], p = q.g.position; sorot(p.x, 1.5, p.z, l); await jalan(anda, ...q.berdiri); await hadap(anda, p.x, p.z); }
async function lempar(id) { anda.bawa = false; const a = bawaan.position.clone(), q = benda[id], p = q.g.position, y = q.jatuh || 1; await tween(550, k => bawaan.position.set(a.x + (p.x - a.x) * k, a.y + (y - a.y) * k + Math.sin(k * Math.PI) * 1.4, a.z + (p.z - a.z) * k)); prop(); }
/* anak tangga bernomor untuk urutan dan pasangan yang benar */
const TANGGA = ['#d93a2b', '#e88b2d', '#ffd84a', '#2f9a68', '#1667c7', '#7d5bb5'];
function mulaiTangga(n) { if (sementara) sc.remove(sementara); sementara = new THREE.Group(); sc.add(sementara); const [x, z] = info.tangga || [0, 0]; sementara.position.set(x, 0, z); sorot(x + (n - 1) * .3, 1.2, z, 8.5); }
async function anakTangga(i, n) {
  const g = new THREE.Group(), t = .35 + i * .3, w = TANGGA[i % 6]; GM.bunyi('nada', i); b(g, w, 0, 0, 0, .72, t, .8); tulis(g, '' + (i + 1), w, i === 2 ? '#182838' : '#ffffff', 0, t + .012, 0, .6, .6).rotation.x = -Math.PI / 2;
  g.position.x = i * .74 - (n - 1) * .37; sementara.add(g); await tween(380, k => g.position.y = (1 - k * k) * 4);
}

const LANGKAH = GM.LANGKAH = {
  dialog: s => { const o = cariTokoh(s.siapa); if (o) o.mood(s.mood || 'biasa'); if (s.sorot) sorot(...s.sorot); return panel({ siapa: s.siapa, mood: s.mood, judul: s.judul, html: `<p>${s.teks}</p>`, tombol: [s.tombol || 'Lanjut'] }); },
  /* pengenalan istilah di awal misi; istilah: [ikon, nama, penjelasan, id benda yang disorot (boleh kosong)] */
  async kenali(s) {
    for (let i = 0; i < s.istilah.length;) {
      const [gambar, nama, html, id] = s.istilah[i], akhir = i === s.istilah.length - 1; if (id) { const p = benda[id].g.position; sorot(p.x, 1.6, p.z, 7.5); } else lepas();
      const k = await panel({ gambar, judul: nama, html: `<p>${html}</p><p class="ke">Kenali istilah: ${i + 1} dari ${s.istilah.length}</p>`, tombol: [{ teks: akhir ? 'Mulai belajar' : 'Lanjut', utama: 1 }, ...(i ? [{ teks: 'Kembali' }] : [])] });
      i += k ? -1 : 1;
    }
    lepas();
  },
  /* benda: { id: [ikon, judul, html, id foto, cara ingat] }; dua yang terakhir boleh kosong. Foto selalu tampil bersama pembahasannya. */
  async belajar(s) {
    const id = Object.keys(s.benda), tahu = [];
    while (tahu.length < id.length) {
      lepas(); panel({ siapa: pmd, judul: `Pelajari benda: ${tahu.length} dari ${id.length}`, html: `<p>${tahu.length ? 'Lanjutkan ke benda berikutnya.' : 'Ketuk benda bertanda kuning. Geser gambar untuk memutar pandangan.'}</p>` });
      const p = await ketuk(id.map(i => [i, '', tahu.includes(i) ? 'sudah' : ''])); panel({ judul: benda[p].label, html: '<p>Berjalan ke sana…</p>' });
      await keBenda(p); const [gambar, judul, html, foto, kait] = s.benda[p], isi = GM.isi(html) + (kait ? GM.kait(kait) : ''); await panel({ gambar, judul, lebar: !!foto || html.includes('data-f='), html: foto ? `<div class="berfoto">${GM.htmlFoto(foto)}<div>${isi}</div></div>` : isi, tombol: ['Mengerti'] }); if (!tahu.includes(p)) tahu.push(p);
    }
    lepas();
  },
  async datang(s) {
    lepas(); panel({ html: `<p>${s.teks || 'Ada yang datang…'}</p>`, judul: s.judul || 'Ada tamu' }); const o = tokoh(s.siapa, ...s.dari); o.mood(s.mood || 'biasa'); if (s.prop) { prop(s.prop); o.bawa = true; }
    await Promise.all([jalan(o, ...s.ke), jalan(anda, ...s.anda)]); await Promise.all([hadap(o, ...s.anda), hadap(anda, ...s.ke)]); sorot((s.ke[0] + s.anda[0]) / 2, 1.4, (s.ke[1] + s.anda[1]) / 2, 7);
  },
  async pergi(s) { const o = cariTokoh(s.siapa); o.mood(s.mood || 'senang'); lepas(); const kata = t => panel({ siapa: s.siapa, mood: s.mood || 'senang', html: `<p>${s.teks}</p>`, tombol: t }); if (s.teks) kata(); await jalan(o, ...s.ke); if (o.bawa) prop(); buang(o); if (s.teks) await kata(['Lanjut']); },
  /* opsi: [teks, benar, alasan, efek]; efek 'ambil' = barang pindah ke tangan Anda */
  async pilih(s) {
    const tamu = cariTokoh(s.siapa);
    for (;;) {
      const op = acak(s.opsi), i = await panel({ siapa: s.siapa, mood: s.mood, judul: s.judul, html: `<p>${s.teks}</p>`, tombol: op.map(o => o[0]) }), o = op[i];
      if (o[1]) { await benar(o[2]); return; }
      catatSalah(); if (o[3] === 'ambil' && tamu) { tamu.bawa = false; anda.bawa = true; } else if (tamu) tamu.mood('curiga');
      await jeda(350); await keliru(o[2]); if (o[3] === 'ambil' && tamu) { anda.bawa = false; tamu.bawa = true; } if (tamu) tamu.mood(s.mood || 'biasa');
    }
  },
  /* membawa barang ke tempat yang tepat; tempat: {id: [label, benar, alasan]} */
  async bawa(s) {
    prop(s.prop); const q = benda[s.dari], p = q.g.position; bawaan.position.set(p.x + .5, q.taruh || 1, p.z); lepas();
    sorot(p.x, 1.2, p.z, 7); await panel({ mood: 'curiga', judul: s.judul, html: `<p>${s.teks}</p>`, tombol: [s.tombol || 'Ambil'] }); await keBenda(s.dari); anda.bawa = true;
    for (;;) {
      lepas(); panel({ mood: 'curiga', judul: 'Bawa ke mana?', html: `<p>${s.tanya}</p>` }); const id = await ketuk(Object.keys(s.tempat).map(i => [i, s.tempat[i][0]]));
      panel({ html: '<p>Berjalan ke sana…</p>', judul: s.tempat[id][0] }); await keBenda(id, 7); if (s.tempat[id][1]) { await lempar(id); await benar(s.tempat[id][2]); lepas(); return; } catatSalah(); await keliru(s.tempat[id][2], 'Cari tempat lain');
    }
  },
  /* satu berkas berjalan dari lembaga ke lembaga; tahap: [ikon, cerita, id tujuan, judul, penjelasan, prop (boleh kosong)] */
  async antar(s) {
    const jejak = new THREE.Group(), n = s.tahap.length; sc.add(jejak); if (sementara) sc.remove(sementara); sementara = jejak; let kini = null; const lewat = [];
    for (let i = 0; i < n; i++) {
      const [gambar, cerita, id, judul, html, pr] = s.tahap[i]; if (!i || pr) prop(pr || s.prop); anda.bawa = true;
      for (;;) {
        lepas(); panel({ gambar, judul: `${s.judul} (${i + 1} dari ${n})`, html: `<p>${cerita}</p><p><b>${s.tanya || 'Ke lembaga mana berkas ini dibawa?'}</b></p>` }); const k = await ketuk(s.tempat.map(t => [t, benda[t].label]));
        if (k === id) break; catatSalah(); await keliru(`<b>${benda[k].label}</b>: ${GM.lembaga[k].singkat} Cari lembaga yang tugasnya cocok dengan tahap ini.`);
      }
      panel({ html: '<p>Mengantar berkas…</p>', judul: benda[id].label }); const tuju = benda[id].berdiri;
      /* titik kuning di tanah menunjukkan jalur yang sudah ditempuh */
      if (kini && kini !== id) { let dari = benda[kini].berdiri; for (const q of jalur(dari, tuju)) { const m = Math.floor(Math.hypot(q[0] - dari[0], q[1] - dari[1]) / .8); for (let j = 1; j <= m; j++) b(jejak, W.y, dari[0] + (q[0] - dari[0]) * j / m, .06, dari[1] + (q[1] - dari[1]) * j / m, .26, .05, .26); dari = q; } }
      await keBenda(id, 11); const ke2 = s.tahap.slice(0, i).filter(t => t[2] === id).length, u = new THREE.Group(); b(u, W.k, 0, 0, 0, .86, .1, .86); tulis(u, '' + (i + 1), W.y, W.k, 0, .11, 0, .74, .74).rotation.x = -Math.PI / 2; u.position.set(tuju[0] - 1.3 - ke2, .06, tuju[1]); jejak.add(u);
      kini = id; lewat.push(`<b>${benda[id].label}</b>: ${judul[0].toLowerCase() + judul.slice(1)}`); anda.mood('senang'); await panel({ gambar, judul, kelas: 'baik', html: `<p>${html}</p>`, tombol: ['Lanjut'] }); anda.mood('biasa');
    }
    prop(); lepas(); await panel({ mood: 'senang', judul: 'Alurnya lengkap', kelas: 'baik', lebar: 1, html: `<ol>${lewat.map(x => `<li>${x}</li>`).join('')}</ol>${s.jelas ? `<p>${s.jelas}</p>` : ''}`, tombol: ['Lanjut'] });
    sc.remove(jejak); sementara = null;
  },
  /* memilah barang ke dua tempat; butir: [prop, ikon, teks, id tempat, alasan] */
  async pilah(s) {
    lepas(); await jalan(anda, ...(s.berdiri || info.mulai)); let n = 0;
    for (const [pr, gambar, teks, id, alasan] of acak(s.butir)) {
      n++; prop(pr); anda.bawa = true;
      for (;;) {
        panel({ gambar, judul: `${s.judul} (${n} dari ${s.butir.length})`, html: `<p><b>${teks}</b></p><p>${s.tanya}</p>` }); const k = await ketuk(Object.keys(s.tempat).map(i => [i, s.tempat[i]]));
        await hadap(anda, benda[k].g.position.x, benda[k].g.position.z); if (k === id) { await lempar(k); await panel({ gambar, judul: 'Tepat', kelas: 'baik', html: `<p>${alasan}</p>`, tombol: ['Lanjut'] }); break; }
        catatSalah(); await keliru(alasan);
      }
    }
  },
  /* menyusun langkah berurutan */
  async urut(s) {
    mulaiTangga(s.butir.length); let sisa = acak(s.butir);
    for (let i = 0; i < s.butir.length; i++) {
      const susun = s.butir.slice(0, i).map(x => `<li>${x}</li>`).join('');
      for (;;) {
        const k = await panel({ siapa: pmd, judul: s.judul, html: `<p>${i ? 'Apa langkah berikutnya?' : s.teks}</p>${susun && `<ol>${susun}</ol>`}`, tombol: sisa.length > 1 ? sisa : [{ teks: sisa[0] }] });
        if (sisa[k] === s.butir[i]) { sisa = sisa.filter((_, j) => j !== k); await anakTangga(i, s.butir.length); break; }
        catatSalah(); await keliru(s.salah);
      }
    }
    await benar(s.jelas); sc.remove(sementara); lepas();
  },
  /* memasangkan; pasang: [[petunjuk, jawaban], ...] */
  async cocok(s) {
    mulaiTangga(s.pasang.length); const daftar = acak(s.pasang); let sisa = acak(s.pasang.map(p => p[1])).concat(s.pengecoh || []);
    for (let i = 0; i < daftar.length; i++) for (;;) {
      const k = await panel({ siapa: pmd, judul: `${s.judul} (${i + 1} dari ${daftar.length})`, html: `<p>${s.teks}</p><p><b>${daftar[i][0]}</b></p>`, tombol: sisa });
      if (sisa[k] === daftar[i][1]) { sisa = sisa.filter((_, j) => j !== k); await anakTangga(i, daftar.length); break; }
      const pas = s.pasang.find(p => p[1] === sisa[k]); catatSalah(); await keliru(pas ? `<b>${sisa[k]}</b> cocok untuk: ${pas[0]}` : s.kecoh || 'Pilihan itu tidak cocok dengan petunjuknya.');
    }
    await benar(s.jelas); sc.remove(sementara); lepas();
  },
  /* mencari baris bermasalah di dokumen; baris: [teks, bermasalah, alasan] */
  async cari(s) {
    if (s.di) await keBenda(s.di, 7); const total = s.baris.filter(x => x[1]).length; let ketemu = 0;
    panel({ gambar: 'cari', judul: `${s.judul} (0 dari ${total})`, html: `<p>${s.teks}</p>` });
    await new Promise(ok => {
      const d = document.createElement('div'); d.className = 'dok'; $('aksi').after(d);
      s.baris.forEach(([teks, cacat, alasan]) => {
        const e = document.createElement('button'); e.textContent = teks; d.append(e);
        e.onclick = () => {
          if (e.className || ketemu === total) return; e.className = cacat ? 'cacat' : 'aman'; if (cacat) ketemu++; else catatSalah();
          $('teks').innerHTML = `<h2 class="${cacat ? 'baik' : 'buruk'}">${cacat ? 'Ketemu' : 'Baris ini benar'} (${ketemu} dari ${total})</h2><p>${alasan}</p>`; $('panel').scrollTop = 0;
          if (ketemu === total) { const l = document.createElement('button'); l.className = 'utama'; l.textContent = 'Lanjut'; l.onclick = ok; $('aksi').replaceChildren(l); }
        };
      });
    });
    await benar(s.jelas); lepas();
  }
};

/* ---------- Rangkuman tiap segmen ---------- */
/* disusun dari data langkahnya sendiri; langkah yang tidak ada di sini (dialog, pilih, bawa, sendiri, ...) sudah berhenti dengan penjelasan dan tombol */
const awalKalimat = h => {   // kalimat pertama saja; yang terlalu pendek ditambah kalimat kedua
  const d = document.createElement('div'); d.innerHTML = h.replace(/<(?=\/?(p|li|br|ul|ol|tr|td)\b)/g, ' <'); const t = d.textContent.replace(/\s+/g, ' ').trim(), k = t.split(/(?<=[.!?]["”]?) (?=["“A-Z])/); let r = k.shift(); while (k.length && r.length < 45) r += ' ' + k.shift(); return r;
};
const butirKe = (l, jenis = 'ul') => `<${jenis}>${l.map(x => `<li>${x}</li>`).join('')}</${jenis}>`;
const RANGKUM = {
  kenali: s => butirKe(s.istilah.map(q => `<b>${q[1]}</b>: ${awalKalimat(q[2])}`)),
  belajar: s => butirKe(Object.values(s.benda).map(q => [...q, q[3] || (/data-f="(\w+)/.exec(q[2]) || [])[1]]).map(q => `${q[q.length - 1] ? `<img class="kecil" src="gambar/sejarah/${q[q.length - 1]}.webp" alt="">` : ''}<b>${q[1]}</b>: ${awalKalimat(q[2])}`)),
  pilah: s => Object.keys(s.tempat).map(id => [s.tempat[id], s.butir.filter(q => q[3] === id)]).filter(q => q[1].length).map(q => `<p><b>${q[0]}</b></p>${butirKe(q[1].map(x => x[2]))}`).join(''),
  urut: s => butirKe(s.butir, 'ol'),
  cocok: s => butirKe(s.pasang.map(q => `<b>${q[1]}</b>: ${q[0]}`)),
  cari: s => butirKe(s.baris.filter(q => q[1]).map(q => `<b>${q[0]}</b><br>${q[2]}`)),
  contoh: s => butirKe(s.tahap.map(q => q[1]), 'ol'),
  bersama: s => butirKe(s.tahap.map(q => q.j), 'ol'),
  lihat: s => butirKe(s.b.map((q, i) => `<b>Poin ${i * 2 + 1}</b>: ${q[0]}.<br>Akibatnya: ${q[1]}`).reverse()),
  tangga: s => butirKe(s.b.map((q, i) => `<b>Poin ${5 - i}</b>: ${q[0]}`))
}, JUDUL = { kenali: 'istilah', belajar: 'yang dipelajari', pilah: 'hasil memilah', urut: 'urutannya', cocok: 'pasangannya', cari: 'yang bermasalah', contoh: 'langkah caranya', bersama: 'langkah penyelesaian', lihat: 'tiga tindakan', tangga: 'tangga poin' };
/* true = pemain ingin mengulang segmen itu */
async function rangkum(s) {
  if (!RANGKUM[s.t]) return false; if (!['contoh', 'bersama'].includes(s.t)) lepas();
  const ulang = ['kenali', 'belajar', 'contoh', 'lihat'].includes(s.t), p = panel({ lebar: 1, judul: `Rangkuman: ${JUDUL[s.t]}`, html: `<div class="rangkum">${RANGKUM[s.t](s)}</div>`, tombol: [{ teks: 'Lanjut', utama: 1 }, ...(ulang ? [{ teks: 'Ulangi bagian ini' }] : [])] });
  /* tombol dikunci sebentar supaya ketukan beruntun tidak melewati rangkuman */
  const t = [...$('aksi').children]; t.forEach(e => e.disabled = true); setTimeout(() => t.forEach(e => e.disabled = false), 900);
  return await p === 1;
}
async function jalankan(m) {
  salah = 0; skor = null; ambang = m.batas || [1, 3]; GM.gantiNilai(3); let awal = 0; pasang(m.adegan); pembuka(); if (GM.ingatLagi) await GM.ingatLagi(m); if (m.langkah.some(s => s.t === 'babak')) { [awal, salah] = await GM.titikLanjut(m); GM.gantiNilai(nilai()); }
  for (let i = awal; i < m.langkah.length; i++) { if (GM.titikLanjut) GM.titikLanjut(m, i, salah); $('maju').innerHTML = m.langkah.map((_, j) => `<i class="${j < i ? 'ok' : ''}"></i>`).join(''); if (GM.tutupPeraga && !['contoh', 'bersama', 'sendiri', 'tipe'].includes(m.langkah[i].t)) GM.tutupPeraga(); do await LANGKAH[m.langkah[i].t](m.langkah[i]); while (await rangkum(m.langkah[i])); }
  $('maju').innerHTML = m.langkah.map(() => '<i class="ok"></i>').join(''); if (GM.tutupPeraga) GM.tutupPeraga(); prop(); lepas(); GM.bunyi('menang'); GM.percik(anda.g.position, 70); anda.mood('senang'); anda.loncat = 1; if (pemandu) { pemandu.mood('senang'); pemandu.loncat = 1; }
  return nilai();
}
GM.bunyi = GM.percik = () => {};
Object.assign(GM, { diam, angin, kanvas, tekstur, pembuka, prop, jeda, bebas, keBenda, mt, nilai, setHalang: () => halangan, pmdGanti: id => { pmd = id; }, b, tulis, grup, halang, tokoh, ketuk, panel, pasang, padatkan, geser, henti, bersih, jalankan, RANGKUM, jalan, jalur, jarakGedung, zum, hadap, sorot, lepas, ikon, bintang, copot, W, sc, cariTokoh, buang, acak, tween, benar, keliru, catatSalah, pmd: () => pmd, pemandu: () => pemandu, info: () => info, R: () => R, anda: () => anda, benda: () => benda, mulai: () => requestAnimationFrame(bingkai) });
}
