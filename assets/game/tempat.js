/* Adegan 3D: peta kota dan lima ruangan Kantor Pelayanan.
 * Ruangan: x -6..6, z -5..5. Dinding di z=-5 (belakang) dan x=-6 (kiri), kamera dari depan kanan.
 * Tiap fungsi mengembalikan { mulai:[x,z,arah], pemandu:[x,z,arah], tangga:[x,z], langit, terang, fok }.
 */
{
const { b, tulis, grup, halang, W } = GM, A = GM.adegan, KANAN = Math.PI / 2;
const r = () => GM.R();
const baru = (x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry || 0; r().add(g); return g; };

/* ---------- Perabot ---------- */
function petak(x0, z0, a, d, w1, w2, u = 1) { for (let i = 0; i < a / u; i++) for (let j = 0; j < d / u; j++) b(r(), (i + j) % 2 ? w1 : w2, x0 + u * (i + .5), -.05, z0 + u * (j + .5), u, .06, u); }
function cangkang({ lantai = ['#e6cfa4', '#f0ddb8'], dinding = ['#f7efe0', '#ecdfc9'], lis = W.r, jendela = [-2.9, 3.3], pintu = 'Pintu', pandang = '#a6e0f5' } = {}) {
  const R = r(); b(R, '#6fb457', 0, -1.1, 0, 15.4, .8, 13.4); b(R, W.o, 0, -1.9, 0, 15.4, .8, 13.4); b(R, '#a87d4e', 0, -.3, 0, 12.4, .25, 10.4); petak(-6, -5, 12, 10, ...lantai);
  b(R, dinding[0], 0, 0, -5.15, 12.6, 4.2, .3); b(R, dinding[1], -6.15, 0, 0, .3, 4.2, 10.6); b(R, lis, 0, 0, -4.97, 12, .35, .08); b(R, lis, -5.97, 0, 0, .08, .35, 10); b(R, '#ffffff', 0, 4.2, -5.15, 12.7, .18, .4); b(R, '#ffffff', -6.15, 4.2, 0, .4, .18, 10.7);
  for (const z of jendela) { b(R, W.o, -5.98, 1.3, z, .12, 1.9, 2.2); b(R, pandang, -5.93, 1.45, z, .1, 1.6, 1.9); b(R, '#ffffff', -5.88, 1.45, z, .08, 1.6, .1); b(R, '#ffffff', -5.88, 2.2, z, .08, .1, 1.9); b(R, '#6fb457', -5.9, 1.45, z + .4, .08, .4, .9); }
  b(R, '#6d4327', 4.6, 0, -4.98, 1.9, 3.1, .12); b(R, '#a9683b', 4.6, 0, -4.92, 1.55, 2.9, .12); b(R, W.y, 5.15, 1.3, -4.84, .14, .14, .12); b(R, lis, 4.6, .01, -4, 1.7, .05, 1.2);
  tulis(R, pintu, W.b, '#ffffff', 4.6, 3.5, -4.96, 1.9, .43);
}
function pohon(x, z, s = 1) { const R = r(); b(R, '#c4643a', x, 0, z, .7 * s, .6 * s, .7 * s); for (const [a, y, c, u, w] of [[0, .6, 0, .75, '#2f8f4e'], [.25, 1.1, .1, .6, '#46ad62'], [-.22, 1.2, -.12, .55, '#2f8f4e'], [.05, 1.6, .05, .5, '#5cc277']]) b(R, w, x + a * s, y * s, z + c * s, u * s, u * s, u * s); halang(x, z, .7 * s, .7 * s); }
function rindang(x, z, s = 1) { const R = r(); b(R, '#6d4327', x, 0, z, .3 * s, 1.1 * s, .3 * s); b(R, '#3f9a55', x, 1 * s, z, 1.4 * s, .8 * s, 1.4 * s); b(R, '#55b869', x, 1.8 * s, z, .95 * s, .6 * s, .95 * s); halang(x, z, .3 * s, .3 * s); }
function meja(p, x, z, a, d, w = '#a9683b') { b(p, w, x, .85, z, a, .14, d); for (const i of [-1, 1]) for (const j of [-1, 1]) b(p, '#6d4327', x + i * (a / 2 - .15), 0, z + j * (d / 2 - .15), .16, .85, .16); }
function monitor(p, x, y, z, w = W.b) { b(p, '#24303c', x, y, z, .5, .1, .35); b(p, '#24303c', x, y + .1, z, .12, .2, .12); b(p, '#24303c', x, y + .25, z, 1.15, .75, .12); b(p, '#5fd0ee', x, y + .33, z + .06, 1, .6, .04); b(p, w, x - .2, y + .4, z + .09, .3, .2, .03); b(p, W.y, x + .2, y + .4, z + .09, .3, .4, .03); }
function kursi(x, z, w, ry) { const g = baru(x, z, ry); b(g, w, 0, .5, 0, .75, .12, .75); b(g, w, 0, .6, -.32, .75, .75, .12); b(g, '#5b6670', 0, 0, 0, .14, .5, .14); halang(x, z, .6, .6); }
function bendera(x, z) { const R = r(); b(R, W.y, x, 0, z, .55, .15, .55); b(R, '#e9c46a', x, .15, z, .1, 3.3, .1); b(R, W.r, x + .55, 2.85, z, 1.05, .36, .06); b(R, '#ffffff', x + .55, 2.49, z, 1.05, .36, .06); }
function jam(x) { const R = r(); b(R, '#24303c', x, 3, -4.96, .9, .9, .1); b(R, '#ffffff', x, 3.09, -4.9, .72, .72, .08); b(R, '#24303c', x, 3.43, -4.85, .07, .3, .06); b(R, W.r, x + .11, 3.42, -4.84, .28, .07, .06); }
function sampah(x, z, berdiri) { const g = grup('sampah', x, z, berdiri, 1.6, 'Tempat sampah'); b(g, '#5b6670', 0, 0, 0, .75, .85, .75); b(g, '#7d8994', 0, .85, 0, .85, .12, .85); b(g, '#24303c', 0, .97, 0, .4, .05, .4); halang(x, z, .75, .75); }
/* papan di dinding belakang, berisi kertas atau gambar */
function papanDinding(id, x, berdiri, label, judul, warna, isi) { const g = grup(id, x, -4.9, berdiri, 3.5, label); b(g, W.o, 0, 1.15, 0, 2.6, 1.95, .14); b(g, warna[0], 0, 1.28, .04, 2.35, 1.7, .14); tulis(g, judul, '#ffffff', warna[1], 0, 2.62, .13, 2.1, .46); isi(g); return g; }
const kertas = g => { for (const [x, w] of [[-.75, '#fff3a6'], [0, '#bfe8f5'], [.75, '#ffc9bd']]) { b(g, w, x, 1.45, .1, .6, .72, .05); b(g, W.r, x, 2.08, .13, .09, .09, .06); for (let i = 0; i < 3; i++) b(g, '#5b6670', x, 1.6 + i * .14, .11, .4, .045, .05); } };
function lemari(p, w1, w2) { b(p, w1, 0, 0, 0, 1.7, 2.7, .8); for (let i = 0; i < 4; i++) { b(p, w2, 0, .12 + i * .64, .4, 1.5, .54, .06); b(p, '#e8eef2', 0, .42 + i * .64, .44, .4, .1, .06); } }
function rakBuku(p) { b(p, '#6d4327', 0, 0, -.1, 2.1, 3, .7); for (let i = 0; i < 4; i++) { b(p, '#3f2616', 0, .15 + i * .72, .24, 1.9, .58, .04); for (let j = 0; j < 7; j++) b(p, [W.r, W.b, W.y, W.g, '#ffffff', W.a, W.p][(j * 3 + i) % 7], -.8 + j * .26, .15 + i * .72, .3, .2, .4 + (j * 7 + i) % 3 * .06, .14); } }

GM.cangkang = cangkang;
GM.alat = { rindang, jendelaGedung, mobil };
/* ---------- 1. Loket ---------- */
A.loket = () => {
  cangkang({ pintu: 'Pintu warga' }); const R = r(), k = 2.5;
  b(R, W.b, k, 0, .9, .9, 1.15, 4.6); b(R, '#2f7fd6', k + .47, .2, .9, .06, .75, 4.2); b(R, '#ffffff', k, 1.15, .9, 1.2, .14, 4.9); tulis(R, 'Loket pelayanan', '#ffffff', W.b, k + .53, .58, .9, 3.7, .62, KANAN); halang(k, .9, 1.2, 4.9);
  b(R, '#24303c', k - .1, 1.29, 2.5, .12, .6, .9); b(R, '#ffffff', k + .1, 1.29, -.4, .5, .12, .6); b(R, '#e9c46a', k + .1, 1.41, -.4, .4, .05, .5);
  for (const z of [2, 3.1, 4.2]) kursi(5.4, z, W.a, -KANAN);
  pohon(-5.3, 4.4); pohon(2.7, -4.4); bendera(-5.3, -4.3); jam(-.95);
  papanDinding('papan', -3.1, [-3.1, -3.6], 'Papan aturan', 'Gratifikasi', [W.O, W.r], kertas);
  let g = grup('arsip', .9, -4.5, [.9, -3.3], 2.1, 'Lemari arsip'); lemari(g, '#5f7486', '#8399ab'); b(g, W.O, -.3, 2.7, 0, .8, .45, .6); b(g, W.b, .5, 2.7, 0, .16, .5, .5); b(g, W.r, .68, 2.7, 0, .16, .44, .5); halang(.9, -4.5, 1.7, .8);
  g = grup('komputer', -1.8, 3, [-1.8, 1.7], 2.3, 'Meja kerja'); meja(g, 0, 0, 2.6, 1.3); monitor(g, -.4, .99, .1); b(g, W.r, .95, .99, .35, .22, .28, .22); halang(-1.8, 3, 2.6, 1.3);
  g = grup('upg', -5.5, .3, [-4.2, .3], 2.9, 'Kotak lapor UPG'); b(g, '#6d4327', 0, 0, 0, .8, .7, 1.3); b(g, W.g, 0, .7, 0, .85, 1.05, 1.4); b(g, W.G, .05, 1.76, 0, .35, .03, .9); tulis(g, 'UPG', W.G, '#ffffff', .44, 1.25, 0, 1.15, .58, KANAN); tulis(g, ['Lapor', 'gratifikasi'], W.G, '#ffffff', -.4, 2.65, 0, 1.9, .68, KANAN); halang(-5.5, .3, .9, 1.4);
  sampah(.7, 4.2, [.7, 3.1]);
  return { mulai: [.9, .9, KANAN], pemandu: [-1.4, -1.6, .8], tangga: [-1.9, .2] };
};

/* ---------- 2. Ruang rapat ---------- */
A.rapat = () => {
  cangkang({ lantai: ['#b9cbb8', '#cbdac8'], dinding: ['#eef3ea', '#dfe8da'], lis: W.g, jendela: [3.2], pintu: 'Ruang rapat' }); const R = r();
  let g = grup('meja', .6, 1, [-1.9, 1], 1.7, 'Meja rapat'); b(g, '#8a5a38', 0, .85, 0, 3.8, .16, 1.9); b(g, '#6d4327', -1.3, 0, 0, .3, .85, 1.2); b(g, '#6d4327', 1.3, 0, 0, .3, .85, 1.2); for (const [x, z] of [[-1.1, .4], [0, -.4], [1.1, .4]]) { b(g, '#ffffff', x, 1.01, z, .5, .04, .6); b(g, W.y, x + .4, 1.01, z, .14, .22, .14); } halang(.6, 1, 3.8, 1.9);
  for (const x of [-.6, .7, 2]) { kursi(x, -.5, W.g, 0); kursi(x, 2.5, W.g, Math.PI); }
  papanDinding('papan', -3.2, [-3.2, -3.6], 'Papan tulis', 'Konflik kepentingan', ['#ffffff', W.G], g => { b(g, '#ffd5cd', -.55, 1.45, .1, .9, .8, .05); b(g, '#d5f0dc', .55, 1.45, .1, .9, .8, .05); b(g, W.r, -.55, 1.65, .13, .5, .4, .05); b(g, W.g, .55, 1.65, .13, .5, .4, .05); });
  g = grup('buku', 0, -4.5, [0, -3.4], 2.2, 'Rak aturan'); rakBuku(g); halang(0, -4.5, 2.1, .8);
  g = grup('foto', -5.9, -.9, [-4.6, -.9], 3.3, 'Bagan hubungan'); b(g, W.o, 0, 1, 0, .12, 2, 2.6); b(g, '#fff3d6', .05, 1.12, 0, .12, 1.76, 2.35); for (const [y, z, w] of [[2.2, 0, W.r], [1.3, -.75, W.b], [1.3, 0, W.y], [1.3, .75, W.g]]) { b(g, w, .12, y, z, .06, .4, .46); b(g, '#d79a68', .15, y + .14, z, .06, .2, .22); } b(g, W.k, .11, 1.95, 0, .04, .06, 1.55); for (const z of [-.75, 0, .75]) b(g, W.k, .11, 1.7, z, .04, .28, .06);
  g = grup('ketua', -4.6, 3.6, [-3, 3.3], 2.3, 'Meja ketua panitia'); meja(g, 0, 0, 1.4, 2, W.g); b(g, W.r, 0, .99, -.5, .8, .3, .6); b(g, '#ffffff', 0, 1.29, -.5, .5, .04, .3); tulis(g, 'Ketua', '#ffffff', W.G, .72, .55, 0, 1.4, .5, KANAN); halang(-4.6, 3.6, 1.4, 2);
  g = baru(5.1, 3.7); b(g, '#ffffff', 0, 0, 0, .9, 1.1, .9); b(g, W.y, 0, 1.1, 0, .5, .12, .5); b(g, W.y, 0, 1.2, 0, .16, .3, .16); b(g, W.y, 0, 1.5, 0, .6, .5, .6); b(g, W.y, 0, 1.6, 0, .95, .22, .14); tulis(g, 'Lomba', W.b, '#ffffff', 0, .6, .46, .8, .36); tulis(g, 'Lomba', W.b, '#ffffff', .46, .6, 0, .8, .36, KANAN); halang(5.1, 3.7, .9, .9);
  sampah(2.4, 4.3, [1.4, 4.3]); pohon(2, -4.4); 
  return { mulai: [-2, 2.6, 0], pemandu: [-2.6, -1.9, .8], tangga: [-3, .6] };
};

/* ---------- 3. Ruang data ---------- */
A.data = () => {
  cangkang({ lantai: ['#9fb6cc', '#b5c8da'], dinding: ['#e3ecf5', '#cfdcea'], lis: W.b, jendela: [], pintu: 'Ruang data' }); const R = r();
  let g = grup('layar', -3.1, -4.9, [-3.1, -3.5], 3.6, 'Layar capaian'); b(g, W.k, 0, 1, 0, 3.2, 2.2, .16); b(g, '#24476b', 0, 1.12, .04, 2.95, 1.95, .16); [[.5, W.B], [.8, W.B], [1.05, W.y], [1.35, W.r]].forEach(([t, w], i) => b(g, w, -.95 + i * .62, 1.3, .12, .42, t, .06)); b(g, '#ffffff', 0, 1.25, .12, 2.6, .05, .05);
  g = grup('printer', .3, -4.3, [.3, -3], 2, 'Printer laporan'); b(g, '#5b6670', 0, 0, 0, 1.6, .8, 1); b(g, '#e8eef2', 0, .8, 0, 1.4, .6, .9); b(g, W.k, 0, 1, .44, 1, .16, .06); b(g, '#ffffff', 0, .98, .7, .8, .04, .6); b(g, W.g, .5, 1.4, .2, .16, .05, .16); b(g, W.r, .25, 1.4, .2, .16, .05, .16); halang(.3, -4.3, 1.6, 1);
  g = grup('brankas', -5.4, -1.3, [-4, -1.3], 2.5, 'Brankas kuitansi'); b(g, '#3c4b58', 0, 0, 0, 1, 1.8, 1.5); b(g, '#5b6670', .5, .15, 0, .06, 1.5, 1.2); b(g, W.y, .56, .8, -.2, .06, .34, .34); b(g, W.y, .56, .7, .35, .08, .5, .1); halang(-5.4, -1.3, 1, 1.5);
  for (const [x, z, w] of [[2.4, 3, W.g], [-.8, 3, W.r]]) { const q = baru(x, z); meja(q, 0, 0, 2.2, 1.2, '#d5dde4'); monitor(q, 0, .99, -.1, w); halang(x, z, 2.2, 1.2); }
  g = grup('keuangan', -4.7, 2.9, [-3.2, 2.7], 2.5, 'Bagian keuangan'); meja(g, 0, 0, 1.4, 2.2, W.a); b(g, '#24303c', 0, .99, -.4, .5, .2, .4); b(g, W.g, 0, .99, .5, .5, .3, .7); b(g, '#ffffff', 0, 1.29, .5, .2, .02, .72); tulis(g, 'Keuangan', '#ffffff', '#9c4d00', .72, .55, 0, 1.8, .5, KANAN); halang(-4.7, 2.9, 1.4, 2.2);
  for (const x of [2.3, 3.1]) { b(R, '#24303c', x, 0, -4.4, .7, 2.6, .8); for (let i = 0; i < 6; i++) { b(R, '#3c4b58', x, .2 + i * .39, -3.99, .6, .3, .05); b(R, i % 2 ? W.y : '#4de08a', x + .2, .3 + i * .39, -3.95, .08, .08, .04); } } halang(2.7, -4.4, 1.6, .9);
  sampah(5.2, .4, [4.2, .4]); pohon(-5.3, -4.2); jam(1.4);
  return { mulai: [1.2, 1, KANAN], pemandu: [-1.6, -1.8, .8], tangga: [-1.3, .4] };
};

/* ---------- 4. Halaman kantor ---------- */
function mobil(g, w, plat) { b(g, w, 0, .4, 0, 1.6, .65, 3.2); b(g, w, 0, 1.05, -.2, 1.45, .6, 1.8); b(g, W.B, .73, 1.12, -.2, .04, .42, 1.5); b(g, W.B, 0, 1.12, .71, 1.2, .42, .04); for (const x of [-.72, .72]) for (const z of [-1, 1]) { b(g, '#1c1f24', x, .08, z, .3, .7, .7); b(g, '#c3ccd3', x + Math.sign(x) * .15, .3, z, .04, .28, .28); } b(g, W.y, -.5, .7, 1.61, .3, .2, .04); b(g, W.y, .5, .7, 1.61, .3, .2, .04); if (plat) tulis(g, plat, W.r, '#ffffff', 0, .55, 1.63, .6, .22); }
A.halaman = () => {
  const R = r(); b(R, '#6fb457', 0, -.9, 0, 15.4, .85, 13.4); b(R, W.o, 0, -1.7, 0, 15.4, .8, 13.4); petak(-6, -4, 12, 9, '#d3d7da', '#e2e5e7');
  b(R, '#f7efe0', 0, 0, -5.3, 12.6, 3.6, 1.6); b(R, W.b, 0, 3.6, -5.3, 13, .3, 2); b(R, '#ffffff', 0, 0, -4.4, 12.6, .3, .3);
  for (const x of [-5, -3.2, 2.6, 5]) { b(R, W.b, x, 1.2, -4.48, 1.3, 1.5, .08); b(R, W.B, x, 1.3, -4.43, 1.1, 1.3, .08); b(R, '#ffffff', x, 1.3, -4.38, .08, 1.3, .06); }
  tulis(R, 'Kantor Pelayanan', W.b, '#ffffff', -1, 3.1, -4.47, 4.6, .7);
  let g = grup('tugu', -3.4, -1.5, [-2.2, -.5], 3.6, 'Tugu sembilan nilai'); b(g, '#8399ab', 0, 0, 0, 1.6, .4, 1.6); b(g, '#a9b8c4', 0, .4, 0, 1.15, .4, 1.15); b(g, '#e8eef2', 0, .8, 0, .7, 1.5, .7); b(g, W.y, 0, 2.3, 0, .9, .3, .9); b(g, W.r, 0, 2.6, 0, .5, .5, .5); tulis(g, '9', '#e8eef2', W.r, 0, 1.6, .36, .6, .8); tulis(g, '9', '#e8eef2', W.r, .36, 1.6, 0, .6, .8, KANAN); halang(-3.4, -1.5, 1.6, 1.6);
  g = grup('mobil', 4.2, .2, [2.7, .6], 2.5, 'Mobil dinas'); mobil(g, '#24476b', 'DINAS'); halang(4.2, .2, 1.8, 3.4); b(R, '#ffffff', 3, .015, .2, .08, .02, 4); b(R, '#ffffff', 5.4, .015, .2, .08, .02, 4);
  g = grup('papan', .4, -3.3, [.4, -2.1], 3.1, 'Papan BerAKHLAK'); b(g, W.S, -1.3, 0, 0, .16, 2.4, .16); b(g, W.S, 1.3, 0, 0, .16, 2.4, .16); b(g, W.r, 0, 1, .02, 3, 1.4, .14); tulis(g, 'BerAKHLAK', W.r, '#ffffff', 0, 2.05, .11, 2.7, .6); 'BAKHLAK'.split('').forEach((c, i) => b(g, [W.y, W.w, W.B, '#8be0a4', W.a, W.w, W.y][i], -1.05 + i * .35, 1.2, .1, .26, .4, .05)); halang(.4, -3.3, 3, .4);
  g = grup('kasir', -5.1, 2.4, [-3.6, 2.4], 3.1, 'Loket bendahara'); b(g, W.g, 0, 0, 0, 1.3, 1.1, 2); b(g, '#ffffff', .1, 1.1, 0, 1.5, .12, 2.1); b(g, W.g, -.5, 1.2, 0, .3, 1.2, 2); b(g, W.y, 0, 2.4, 0, 1.7, .25, 2.3); tulis(g, 'Bendahara', '#ffffff', W.G, .67, .6, 0, 1.7, .5, KANAN); halang(-5.1, 2.4, 1.5, 2.2);
  g = grup('bangku', .2, 1.9, [.2, .9], 1.5, 'Bangku taman'); b(g, W.a, 0, .5, 0, 2.2, .14, .8); b(g, W.a, 0, .75, .38, 2.2, .5, .1); b(g, W.S, -.8, 0, 0, .14, .5, .7); b(g, W.S, .8, 0, 0, .14, .5, .7); halang(.2, 1.9, 2.2, .9);
  g = grup('amal', -1.6, 4.3, [-2.6, 3.7], 1.9, 'Kotak sumbangan'); b(g, W.p, 0, 0, 0, .8, 1.1, .8); b(g, W.k, 0, 1.1, 0, .4, .03, .1); tulis(g, 'Sumbangan', '#ffffff', W.p, 0, .65, .41, .75, .3); halang(-1.6, 4.3, .8, .8);
  rindang(-5.3, -2.9, 1.1); rindang(5.4, 4.2, 1.1); rindang(2.6, 4.4, .9); bendera(-1.7, -3.4);
  return { mulai: [-.9, -.3, .7], pemandu: [1.4, -.9, -.5], tangga: [-1.3, .7] };
};

/* ---------- 5. Kantor pengawas (sore) ---------- */
A.pengawas = () => {
  cangkang({ lantai: ['#c9a27a', '#d8b48c'], dinding: ['#f3dcc0', '#e6c8a4'], lis: W.p, jendela: [-1.2], pintu: 'Pengawas', pandang: '#ff9d5c' }); const R = r();
  papanDinding('alur', -3.2, [-3.2, -3.6], 'Papan alur lapor', 'Alur melapor', ['#ffffff', W.p], g => [W.r, W.a, W.y, W.g, W.b].forEach((w, i) => { b(g, w, -.88 + i * .44, 1.42 + i * .13, .1, .34, .34, .06); if (i < 4) b(g, W.k, -.66 + i * .44, 1.62 + i * .13, .1, .12, .06, .05); }));
  let g = grup('saluran', .2, -4.4, [.2, -3.1], 2.9, 'Peta saluran'); b(g, '#6d4327', 0, 0, 0, 2.4, .9, .9); [[W.b, -.8], [W.r, 0], [W.g, .8]].forEach(([w, x]) => { b(g, w, x, .9, 0, .7, .9, .7); b(g, W.k, x, 1.8, 0, .4, .03, .1); b(g, '#ffffff', x, 1.2, .36, .44, .3, .03); }); halang(.2, -4.4, 2.4, .9);
  g = grup('perisai', -5.9, 1.4, [-4.6, 1.4], 3.5, 'Poster LPSK'); b(g, W.b, 0, .9, 0, .1, 2.4, 1.8); b(g, '#ffffff', .05, 1.6, 0, .06, .8, 1); b(g, '#ffffff', .05, 1.35, 0, .06, .3, .7); b(g, W.g, .09, 1.6, 0, .06, .6, .2); b(g, W.g, .09, 1.8, 0, .06, .2, .6); tulis(g, 'LPSK', W.b, '#ffffff', .07, 2.85, 0, 1.5, .5, KANAN);
  g = grup('inspektorat', -4.3, 3.9, [-2.6, 3.6], 2.4, 'Meja inspektorat'); meja(g, 0, 0, 1.6, 1.9, W.p); b(g, '#ffffff', 0, .99, -.4, .7, .1, .5); b(g, W.y, 0, 1.09, -.4, .6, .06, .42); b(g, '#24303c', .1, .99, .5, .3, .5, .3); b(g, W.y, .1, 1.49, .5, .5, .2, .5); tulis(g, 'Inspektorat', '#ffffff', W.p, .82, .55, 0, 1.7, .46, KANAN); halang(-4.3, 3.9, 1.6, 1.9);
  g = grup('mading', 5.1, 2.6, [3.8, 2.6], 2.9, 'Mading kantor'); b(g, W.S, 0, 0, -.9, .14, 2.3, .14); b(g, W.S, 0, 0, .9, .14, 2.3, .14); b(g, W.O, 0, .9, 0, .14, 1.4, 2.2); for (const [y, z, w] of [[1.1, -.6, W.y], [1.5, 0, '#ffffff'], [1.1, .55, W.B]]) b(g, w, .08, y, z, .05, .55, .5); halang(5.1, 2.6, .4, 2.2);
  g = grup('meja', 1.4, 1.9, [1.4, .7], 2.2, 'Meja kerja'); meja(g, 0, 0, 2.4, 1.3); monitor(g, -.4, .99, .1, W.r); halang(1.4, 1.9, 2.4, 1.3);
  sampah(1.9, 4.4, [.9, 4.4]); pohon(2.6, -4.4); jam(1.9);
  return { mulai: [0, .4, .6], pemandu: [-1.8, -1.8, .8], tangga: [-2.2, .6], langit: '#f0a56b', terang: .56, sinar: '#ffd9a8' };
};

/* ---------- Peta kota ---------- */
function jendelaGedung(g, x0, y0, z, n, t, jx, jy, w = W.B, kanan) { for (let i = 0; i < n; i++) for (let j = 0; j < t; j++) kanan ? b(g, w, z, y0 + j * jy, x0 + i * jx, .06, .5, .45) : b(g, w, x0 + i * jx, y0 + j * jy, z, .45, .5, .06); }
A.kota = () => {
  const R = r(); b(R, '#7cc462', 0, -.6, 0, 25, .6, 20); b(R, W.o, 0, -1.6, 0, 25, 1, 20);
  const jln = '#59646e', trot = '#d9dde0';
  b(R, trot, 0, 0, 0, 24.9, .05, 3); b(R, jln, 0, .02, 0, 24.9, .06, 2.1); b(R, trot, 0, 0, 0, 3, .05, 19.9); b(R, jln, 0, .02, 0, 2.1, .06, 19.9);
  for (let i = -11; i < 12; i += 1.6) if (Math.abs(i) > 2.6) { b(R, '#ffffff', i, .04, 0, .8, .06, .1); if (Math.abs(i) < 9.6) b(R, '#ffffff', 0, .04, i, .1, .06, .8); }
  /* taman tengah dikelilingi bundaran */
  b(R, trot, 0, 0, 0, 7.4, .06, 7.4); b(R, jln, 0, .025, 0, 6.6, .06, 6.6);
  b(R, trot, 0, .03, 0, 3.7, .1, 3.7); b(R, '#8fd074', 0, .06, 0, 3, .1, 3); b(R, '#ffffff', 0, .1, 0, 1.6, .25, 1.6); b(R, '#e8eef2', 0, .35, 0, 1, .3, 1); b(R, '#ffffff', 0, .65, 0, .42, 3, .42); b(R, '#e8eef2', 0, 3.6, 0, .9, .14, .9); b(R, W.y, 0, 3.74, 0, .5, .3, .5); b(R, W.y, 0, 4.04, 0, .28, .3, .28); halang(0, 0, 1.6, 1.6);
  /* Kantor Pelayanan */
  let g = grup('pelayanan', -6.3, -5, [-6.3, -1.9], 4.7, 'Kantor Pelayanan'); b(g, trot, 0, 0, 1.6, 6.4, .06, 3); b(g, '#f7efe0', 0, 0, 0, 5.4, 3.4, 3.2); b(g, W.b, 0, 3.4, 0, 5.8, .35, 3.6); b(g, W.b, 0, 1.55, 2, 2.6, .16, 1); b(g, '#ffffff', -1.1, 0, 2.3, .18, 1.55, .18); b(g, '#ffffff', 1.1, 0, 2.3, .18, 1.55, .18); b(g, W.B, 0, 0, 1.62, 1.3, 1.45, .06); b(g, W.r, 0, .06, 2.4, 1.3, .03, 1.4);
  for (const x of [-2, 2]) jendelaGedung(g, x - .4, .5, 1.62, 2, 1, .8, 1); jendelaGedung(g, -2.4, 1.95, 1.62, 1, 1, 1, 1); jendelaGedung(g, 2.4, 1.95, 1.62, 1, 1, 1, 1); jendelaGedung(g, -1, .5, 2.72, 3, 2, 1, 1.4, W.B, 1); tulis(g, 'Kantor Pelayanan', W.b, '#ffffff', 0, 2.75, 1.63, 3.8, .75); halang(-6.3, -5, 5.6, 4.6);
  /* Museum */
  g = grup('museum', 5.8, -6, [5.8, -1.9], 4.6, 'Museum Kebangsaan'); b(g, trot, 0, 0, 1.6, 6, .06, 4); for (let i = 0; i < 3; i++) b(g, '#ffffff', 0, i * .16, 1.9 - i * .25, 5.2 - i * .3, .16, 1.6); b(g, '#fff1dc', 0, 0, -.2, 5, 2.9, 3); for (let i = 0; i < 6; i++) b(g, '#ffffff', -2.1 + i * .84, .45, 1.8, .3, 2.2, .3); b(g, W.r, 0, 2.65, .5, 5.5, .35, 3.6); b(g, '#fff1dc', 0, 3, .5, 4.2, .35, 3.2); b(g, W.r, 0, 3.35, .5, 2.8, .35, 2.9); tulis(g, 'Museum', W.r, '#ffffff', 0, 2.83, 2.32, 2.6, .34); b(g, '#6d4327', 0, .45, 1.32, 1, 1.7, .06); halang(5.8, -6, 5.6, 5);
  /* Gedung Konstitusi */
  g = grup('konstitusi', 7.6, 5, [6.2, 1.9], 4.3, 'Gedung Konstitusi'); b(g, trot, 0, 0, 0, 5.6, .06, 5); b(g, '#e8eef2', 0, 0, 0, 4.6, 1.9, 3.8); b(g, '#ffffff', 0, 1.9, 0, 5, .25, 4.2); for (let i = 0; i < 4; i++) b(g, W.a, 0, 2.15 + i * .28, 0, 2.8 - i * .5, .28, 2.8 - i * .5); b(g, W.y, 0, 3.27, 0, .2, .7, .2); for (let i = 0; i < 5; i++) { b(g, '#ffffff', 2.4, 0, -1.6 + i * .8, .25, 1.9, .25); b(g, '#ffffff', -1.8 + i * .9, 0, 2, .25, 1.9, .25); } jendelaGedung(g, -1.35, .6, 1.92, 4, 1, .9, 1); jendelaGedung(g, -1.2, .6, 2.32, 4, 1, .8, 1, W.B, 1); halang(7.6, 5, 5, 4.2);
  /* Pos Siaga */
  g = grup('siaga', -8.3, 5, [-6.8, 1.9], 4.9, 'Pos Siaga'); b(g, '#c9b98c', 0, 0, .3, 5.4, .06, 5); b(g, '#6f8a4b', .6, 0, .2, 3.4, 1.7, 3); b(g, '#4f6a35', .6, 1.7, .2, 3.7, .25, 3.3); for (let i = 0; i < 4; i++) b(g, i % 2 ? '#8aa35f' : '#5d7a3e', -.6 + i * .8, .3 + (i % 2) * .6, 1.72, .6, .4, .05); b(g, W.k, .6, 0, 1.73, .9, 1.2, .06); b(g, '#6d4327', -1.8, 0, -.6, .9, 2.9, .9); b(g, '#4f6a35', -1.8, 2.9, -.6, 1.6, .9, 1.6); b(g, W.B, -1.8, 3.15, .22, 1.2, .45, .05); b(g, W.B, -.98, 3.15, -.6, .05, .45, 1.2); b(g, W.r, -1.8, 3.8, -.6, .5, .35, .5); halang(-8.3, 5, 5, 4);
  /* Kantor Redaksi */
  g = grup('redaksi', -3.4, 7, [-4, 1.6], 3.9, 'Kantor Redaksi'); b(g, trot, 0, 0, 0, 3.8, .06, 4); b(g, W.p, 0, 0, 0, 3, 2.7, 3); b(g, '#ffffff', 0, 2.7, 0, 3.2, .2, 3.2); jendelaGedung(g, -.9, .5, 1.52, 3, 2, .9, 1.1); jendelaGedung(g, -.9, .5, 1.52, 3, 2, .9, 1.1, W.B, 1); b(g, '#ffffff', 0, 2.9, .4, 1.7, .9, .12); tulis(g, 'Berita', '#ffffff', W.k, 0, 3.55, .47, 1.4, .35); b(g, W.r, -.4, 3.02, .47, .6, .3, .03); b(g, W.S, .4, 3.02, .47, .6, .1, .03); b(g, W.S, .4, 3.2, .47, .6, .1, .03); halang(-3.4, 7, 3.2, 3.2);
  for (const [x, z, s] of [[-11, -8, 1.2], [-9.8, -2.4, 1], [-2.4, -8.6, 1.2], [-2.2, -3.4, .9], [2.3, -3, .9], [2.4, -8.8, 1.1], [10.6, -8.5, 1.2], [10.9, -3, 1], [3.2, 3, .9], [3, 8.6, 1.1], [-5.8, 8.8, 1], [-11.4, 8.8, 1.1], [11.3, 8.9, 1], [-11.6, 2.6, .8], [2.6, 5.6, 1]]) rindang(x, z, s);
  /* kendaraan dan warga */
  const kend = [[W.y, 1, 0], [W.r, -1, 5], [W.g, 1, -7]].map(([w, arah, x]) => { const q = new THREE.Group(); mobil(q, w); q.scale.setScalar(.62); q.rotation.y = arah * KANAN; q.position.set(x, .08, -arah * .55); r().add(q); q.userData.arah = arah; return q; });
  return {
    batas: [12, 9.5], mulai: [-4.6, 1.5, .7], bayang: 17, fok: { x: -.4, y: .6, z: .2, l: 25, t: 21 },
    /* mobil berhenti kalau pemain di jalan di depannya */
    tiap(wk, dt) { const p = GM.anda() && GM.anda().g.position; for (const q of kend) { const s = q.userData.arah, d = p ? (p.x - q.position.x) * s : 9; if (p && Math.abs(p.z - q.position.z) < .9 && d > 0 && d < 2.6) continue; q.position.x += s * dt * 2.2; if (q.position.x * s > 12.2) q.position.x = -12.2 * s; const f = Math.max(0, Math.min(1, (4.6 - Math.abs(q.position.x)) / 1.6)); q.position.z = -s * (.55 + 2 * f * f * (3 - 2 * f)); } }
  };
};
}
