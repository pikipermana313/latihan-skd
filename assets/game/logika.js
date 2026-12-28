/* Kota Logika (materi TIU): perabot tambahan, peta kota, dan perakit misi.
 * GM.logika(gedung, topik, id, judul, { buka, kenali, contoh, bersama, main, sendiri, ringkas, kotak })
 *   judul harus sama dengan nama jenis di data/jenis.js; kotak = { id: [label, tulisan, warna] } untuk langkah pilah (paling banyak tiga).
 *   main = langkah tambahan (pilah, urut, cocok, cari) di antara coba bersama dan coba sendiri.
 */
{
const { b, tulis, grup, halang, W } = GM, P = GM.perabot, KANAN = Math.PI / 2, { rindang, jendelaGedung, mobil } = GM.alat;

/* ---------- Perabot ---------- */
P.brankas = g => { b(g, '#5b6670', 0, 0, 0, 1.9, 2.3, 1.2); b(g, '#8399ab', 0, .15, .56, 1.6, 2, .14); b(g, W.y, .1, .95, .64, .7, .16, .1); b(g, W.y, .1, .68, .64, .16, .7, .1); b(g, W.k, -.55, .8, .64, .14, .5, .08); return 2.9; };
P.koin = g => { b(g, '#6d4327', 0, 0, 0, 2, .5, 1.1); [[-.6, 4], [0, 7], [.6, 5]].forEach(([x, n]) => { for (let i = 0; i < n; i++) b(g, i % 2 ? W.y : '#e0a92b', x, .5 + i * .16, 0, .48, .15, .48); }); return 2.2; };
P.kereta = g => { b(g, '#6d4327', 0, 0, 0, 3, .12, 1.1); for (const x of [-1.2, -.4, .4, 1.2]) b(g, W.k, x, .12, .3, .5, .5, .4); b(g, W.b, 0, .45, 0, 3, 1.3, 1); b(g, W.y, 0, .85, .03, 3.02, .16, 1); for (const x of [-1, -.2, .6]) b(g, W.B, x, 1.1, .5, .55, .42, .05); b(g, '#dfe6f3', 0, 1.75, 0, 2.8, .14, .9); return 2.4; };
P.jamBesar = g => { b(g, W.k, 0, 0, 0, .7, .2, .7); b(g, W.k, 0, .2, 0, .18, 1.6, .18); b(g, W.k, 0, 1.7, 0, 1.2, 1.2, .3); b(g, '#ffffff', 0, 1.8, .13, 1, 1, .1); b(g, W.k, 0, 2.25, .19, .08, .42, .04); b(g, W.r, .16, 2.24, .19, .36, .08, .04); return 3.4; };
P.kios = (g, o = {}) => { b(g, W.o, 0, 0, 0, 2.4, .9, 1); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) b(g, [W.r, W.a, W.g, W.y][(i + j) % 4], -.85 + i * .56, .9, -.2 + j * .45, .42, .3, .36); for (const x of [-1.15, 1.15]) b(g, '#6d4327', x, .9, -.4, .12, 1.5, .12); for (let i = 0; i < 6; i++) b(g, i % 2 ? '#ffffff' : o.w || W.r, -1.12 + i * .45, 2.3, 0, .45, .16, 1.4); return 3; };
P.lukisan = (g, o = {}) => { for (const x of [-.6, .6]) b(g, W.o, x, 0, 0, .12, 2.6, .12); b(g, W.o, 0, .8, .1, 1.7, .1, .24); b(g, '#6d4327', 0, .9, .08, 1.7, 1.5, .1); b(g, '#ffffff', 0, 1, .13, 1.5, 1.3, .08); (o.m ? [[W.b, -.35, 1.15, .5, .5], [W.r, .35, 1.6, .5, .5], [W.y, .35, 1.1, .4, .3]] : [[W.r, -.4, 1.5, .5, .5], [W.g, .3, 1.15, .6, .3], [W.p, .35, 1.75, .35, .35]]).forEach(([w, x, y, a, t]) => b(g, w, x, y, .18, a, t, .04)); return 3; };
P.kubus = g => { b(g, W.s, 0, 0, 0, 1.4, .4, 1.4); const w = [W.r, W.y, W.b, W.g, '#ffffff', W.a]; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) b(g, w[(i * 2 + j + k * 3) % 6], -.42 + i * .42, .45 + j * .42, -.42 + k * .42, .39, .39, .39); return 2.4; };
P.bukti = (g, o) => { b(g, W.o, 0, 1.05, -.55, 2.9, 2.2, .14); b(g, '#d9b98f', 0, 1.15, -.5, 2.66, 2, .14); tulis(g, o.j, W.k, '#ffffff', 0, 2.82, -.41, 2.5, .48); for (const [x, y, w] of [[-.9, 1.9, '#ffffff'], [0, 1.35, W.y], [.9, 1.85, W.B]]) { b(g, w, x, y, -.4, .62, .6, .05); b(g, W.r, x, y + .5, -.36, .1, .1, .06); } b(g, W.r, -.45, 2.05, -.34, .9, .04, .03); b(g, W.r, .45, 2, -.34, .9, .04, .03); return 3.5; };
P.kaca = g => { b(g, '#6d4327', 0, 0, 0, 1.3, .6, 1); b(g, W.k, 0, 1.5, 0, 1.3, .16, .2); b(g, W.k, 0, 2.5, 0, 1.3, .16, .2); for (const x of [-.6, .6]) b(g, W.k, x, 1.6, 0, .16, 1, .2); b(g, W.B, 0, 1.6, 0, 1.1, .95, .06); b(g, W.o, 0, .6, 0, .22, .95, .22); return 3.1; };

/* ---------- Gedung ---------- */
const KOTA = {
  detektif: { siapa: 'bram', pintu: 'Detektif', tema: ['kayu', 'biru'], hias: [['rak', 'B'], ['kaca', 'C'], ['lemari', 'B', { s: 'Arsip' }], ['kaca', 'C']], papan: 'bukti' },
  bank: { siapa: 'mira', pintu: 'Bank Angka', tema: ['hijau', 'putih'], hias: [['brankas', 'B'], ['koin', 'C'], ['koin', 'B'], ['brankas', 'C']], papan: 'papan' },
  stasiun: { siapa: 'joko', pintu: 'Peron 1', tema: ['biru', 'kayu'], hias: [['kereta', 'B'], ['jamBesar', 'C'], ['jamBesar', 'B'], ['loket', 'C', { s: 'Tiket', w: W.b }]], papan: 'papan' },
  pasar: { siapa: 'tuti', pintu: 'Pasar Kota', tema: ['museum', 'hijau'], hias: [['kios', 'B'], ['karung', 'C'], ['kios', 'B', { w: W.g }], ['timbangan', 'C']], papan: 'papan' },
  galeri: { siapa: 'gilang', pintu: 'Galeri', tema: ['ungu', 'putih'], hias: [['lukisan', 'B'], ['kubus', 'C'], ['lukisan', 'B', { m: 1 }], ['patung', 'C']], papan: 'papan' }
};
/* misi dari jenis soal di luar patokan (sama dengan SKD.jenisSimpan di data/jenis.js) tidak dipasang */
const SIMPAN = ['num-pangkat', 'num-statistik', 'num-bilangan', 'kuan-bangun', 'cer-jadwal', 'cer-himpunan'];
GM.logika = (gedung, topik, id, n, o) => {
  if (SIMPAN.includes(id)) return;
  const K = KOTA[gedung], l = GM.misi[gedung] = GM.misi[gedung] || [], u = l.length % 2, siapa = K.siapa, benda = { papan: [K.papan, 'A', 'Papan pelajaran', { j: topik, k: [[W.r], [W.y], [W.b]] }] };
  Object.entries(o.kotak || {}).forEach(([i, [label, s, w]], k) => benda[i] = ['kotak', 'DGF'[k], label, { s, w }]);
  GM.ruang(id, { tema: K.tema[u], pintu: K.pintu, siapa, benda, hias: [K.hias[u * 2], K.hias[u * 2 + 1]] });
  l.push({ id, n, topik, adegan: id, ringkas: o.ringkas, langkah: [{ t: 'dialog', siapa, mood: 'senang', teks: o.buka, tombol: 'Mulai' }, { t: 'kenali', istilah: o.kenali }, { t: 'contoh', ...o.contoh }, { t: 'bersama', ...o.bersama }, ...(o.main || []), { t: 'sendiri', butir: o.sendiri }] });
};

/* ---------- Peta ---------- */
GM.adegan.kotaLogika = () => {
  const R = GM.R(); b(R, '#8cc98a', 0, -.6, 0, 25, .6, 20); b(R, '#6b5a8a', 0, -1.6, 0, 25, 1, 20);
  const jln = '#59646e', trot = '#e6e1f0';
  /* jalan dan rel kereta */
  b(R, trot, 0, 0, 0, 24.9, .05, 3); b(R, jln, 0, .02, 0, 24.9, .06, 2.1); for (let i = -11; i < 12; i += 1.6) b(R, '#ffffff', i, .04, 0, .8, .06, .1);
  b(R, '#b9a684', 0, 0, 9, 24.9, .08, 1.5); for (let i = -12; i <= 12; i += .7) b(R, '#6d4327', i, .06, 9, .22, .08, 1.2); for (const z of [8.65, 9.35]) b(R, '#8399ab', 0, .14, z, 24.9, .08, .1);
  let g;
  /* Kantor Detektif */
  g = grup('detektif', -8, -5.4, [-8, -1.9], 4.9, 'Kantor Detektif'); b(g, trot, 0, 0, 1.4, 5.6, .06, 3.6); b(g, '#a4604a', 0, 0, 0, 4.6, 3.4, 3); b(g, '#6d3a2c', 0, 3.4, 0, 5, .3, 3.4); jendelaGedung(g, -1.5, 1.9, 1.52, 4, 1, 1, 1, W.y); jendelaGedung(g, -.9, .6, 2.32, 3, 2, .9, 1.3, W.y, 1); b(g, W.k, 0, 0, 1.52, 1, 1.5, .06); tulis(g, 'Detektif', W.k, '#ffffff', 0, 3.05, 1.53, 2.6, .5); for (const [x, y, a, t] of [[0, 3.8, .9, .16], [0, 4.6, .9, .16], [-.45, 3.9, .16, .8], [.45, 3.9, .16, .8]]) b(g, W.k, x, y, .5, a, t, .2); b(g, W.B, 0, 3.92, .5, .8, .7, .06); halang(-8, -5.4, 5, 4.4);
  /* Bank Angka */
  g = grup('bank', -.6, -6, [-.6, -1.9], 4.7, 'Bank Angka'); b(g, trot, 0, 0, 1.6, 6, .06, 4); for (let i = 0; i < 2; i++) b(g, '#ffffff', 0, i * .16, 1.8 - i * .25, 5 - i * .3, .16, 1.5); b(g, '#e2f0e6', 0, 0, -.2, 4.6, 2.9, 3); for (let i = 0; i < 5; i++) b(g, '#ffffff', -1.9 + i * .95, .3, 1.65, .32, 2.35, .32); b(g, W.g, 0, 2.65, .4, 5.1, .4, 3.4); b(g, W.g, 0, 3.05, .4, 3.6, .3, 3); tulis(g, 'Bank Angka', W.G, '#ffffff', 0, 2.85, 2.12, 3, .38); b(g, W.y, 0, 3.35, .6, 1.1, 1.1, .3); tulis(g, '123', W.y, W.k, 0, 3.9, .77, 1, .7); b(g, '#6d4327', 0, .3, 1.32, 1, 1.7, .06); halang(-.6, -6, 5.2, 5);
  /* Galeri Bentuk */
  g = grup('galeri', 7.4, -5.4, [7.4, -1.9], 4.7, 'Galeri Bentuk'); b(g, trot, 0, 0, 1.2, 5.8, .06, 4); b(g, '#ffffff', -1.1, 0, 0, 2.4, 2.6, 3); b(g, W.p, 1.2, 0, 0, 2.3, 3.4, 3); b(g, W.y, -1.1, 2.6, 0, 1.4, 1.1, 1.8); b(g, W.r, 1.2, 3.4, .3, 1.1, .8, 1.1); b(g, W.B, -1.1, .4, 1.52, 1.8, 1.5, .06); b(g, W.k, 1.2, 0, 1.52, 1, 1.6, .06); tulis(g, 'Galeri', '#ffffff', W.p, 1.2, 2.55, 1.53, 1.9, .55); for (const [w, z] of [[W.r, -.8], [W.y, 0], [W.b, .8]]) b(g, w, 2.37, 1.2, z, .06, .6, .6); halang(7.4, -5.4, 5.2, 4.2);
  /* Pasar Kota */
  g = grup('pasar', 6.6, 4.6, [5, 1.9], 3.6, 'Pasar Kota'); b(g, '#d8c39a', 0, 0, 0, 6.6, .06, 4.6); [[-1.9, -.6, W.r], [.2, -.6, W.g], [2.2, -.6, W.a], [-.9, 1.4, W.b], [1.4, 1.4, W.p]].forEach(([x, z, w], n) => { b(g, W.o, x, .06, z, 1.5, .7, .8); for (let i = 0; i < 3; i++) b(g, [W.r, W.y, W.a, W.g][(i + n) % 4], x - .45 + i * .45, .76, z, .36, .24, .5); for (const q of [-.68, .68]) b(g, '#6d4327', x + q, .06, z - .4, .1, 2, .1); for (let i = 0; i < 4; i++) b(g, i % 2 ? '#ffffff' : w, x - .6 + i * .4, 2, z, .4, .14, 1.3); }); halang(6.6, 4.6, 6, 3.6);
  /* Stasiun Deret */
  g = grup('stasiun', -5.6, 5.4, [-5.6, 1.9], 4.6, 'Stasiun Deret'); b(g, trot, 0, 0, .3, 8, .3, 4.4); b(g, '#e3ecf5', 0, .3, -.2, 5.6, 2, 2.4); b(g, W.b, 0, 2.3, -.2, 6.2, .3, 3); b(g, '#e3ecf5', 0, 2.6, -.2, 1.6, 1.1, 1.6); b(g, W.b, 0, 3.7, -.2, 1.9, .25, 1.9); b(g, '#ffffff', 0, 2.75, .62, .9, .9, .05); b(g, W.k, 0, 3.15, .66, .07, .36, .04); b(g, W.r, .13, 3.14, .66, .3, .07, .04); jendelaGedung(g, -2.1, .9, 1.02, 2, 1, .9, 1); jendelaGedung(g, 1.2, .9, 1.02, 2, 1, .9, 1); jendelaGedung(g, -.9, .9, 2.82, 3, 1, .8, 1, W.B, 1); b(g, W.k, 0, .3, 1.02, 1, 1.4, .06); tulis(g, 'Stasiun Deret', W.b, '#ffffff', 0, 2.45, 1.32, 3.2, .3); halang(-5.6, 5.4, 6.2, 3.4);
  /* taman kubus */
  g = new THREE.Group(); g.position.set(.6, 0, 5); R.add(g); b(g, trot, 0, 0, 0, 3.4, .1, 3.4); b(g, '#8fd074', 0, .05, 0, 2.8, .1, 2.8); P.kubus(g); halang(.6, 5, 1.8, 1.8);
  for (const [x, z, s] of [[-11.4, -8.4, 1.2], [-11.5, -2.6, 1], [-4.4, -8.4, 1.1], [-4.4, -2.7, .9], [3.6, -8.6, 1.2], [3.5, -2.8, .9], [11.4, -8.4, 1.1], [11.3, -2.4, .9], [-11.2, 2.8, 1], [-11.5, 6.8, 1], [2.2, 3, .8], [11.4, 2.6, .8], [11.4, 7, 1], [2.3, 7.2, .9]]) rindang(x, z, s);
  const kend = [[W.r, 1, 3], [W.b, -1, -6]].map(([w, arah, x]) => { const q = new THREE.Group(); mobil(q, w); q.scale.setScalar(.62); q.rotation.y = arah * KANAN; q.position.set(x, .08, -arah * .55); R.add(q); q.userData.arah = arah; q.traverse(m => m.userData.gerak = 1); return q; });
  const sepur = [0, 1, 2].map(i => { const q = new THREE.Group(); b(q, W.k, 0, .2, 0, 2.4, .2, .8); b(q, i ? '#dfe6f3' : W.r, 0, .4, 0, 2.6, 1, 1); b(q, W.b, 0, .55, 0, 2.62, .16, 1.02); for (const x of [-.8, 0, .8]) b(q, W.B, x, .85, .5, .5, .36, .04); b(q, W.k, 0, 1.4, 0, 2.4, .1, .8); q.position.set(-i * 2.8, 0, 9); R.add(q); return q; }); let sx = 6;
  return {
    batas: [12, 8], mulai: [-2.6, 1.4, .7], bayang: 17, fok: { x: -.2, y: .6, z: .4, l: 25, t: 21 }, langit: '#b9c9f2',
    tiap(wk, dt) {
      const p = GM.anda() && GM.anda().g.position;
      for (const q of kend) { const s = q.userData.arah, d = p ? (p.x - q.position.x) * s : 9; if (p && Math.abs(p.z - q.position.z) < .9 && d > 0 && d < 2.6) continue; q.position.x += s * dt * 2.2; if (q.position.x * s > 11.6) q.position.x = -11.6 * s; }
      sx += dt * 3.4; if (sx > 30) sx = -10; sepur.forEach((q, i) => { q.position.x = sx - i * 2.8; q.visible = Math.abs(q.position.x) < 11.3; });
    }
  };
};
}
