/* Map besar Kota SKD: pulau TWK (GM.kawasan.asn), TIU (logika), dan TKP (bijak) mengelilingi pulau kecil di tengah.
 * Kawasan dirakit dengan koordinat sendiri (25 x 20, tengah 0,0), lalu digeser oleh GM.geser. Tokoh hanya bisa berjalan di darat dan jembatan.
 */
{
const { b, tulis, grup, halang, W } = GM, KANAN = Math.PI / 2, { rindang, mobil } = GM.alat;
const trot = '#d9dde0', LAUT = '#3fb2df';
/* pulau: [pusat x, pusat z, tulisan, warna, letak papan x, z, lebar papan] */
const PULAU = { asn: [-20.5, -18, 'TWK', W.r, 6.5, 9.2, 4], logika: [22.5, -3, 'TIU', W.b, .3, 7.5, 3], bijak: [-3.9, 20, 'TKP', W.g, 0, 9.2, 4] };
/* jembatan dari pulau tengah: [pusat x, pusat z, arah, panjang] */
const JEMBATAN = [[7.5, -3, KANAN, 5.8], [0, 7.5, 0, 5.8], [-6.5, -6.5, Math.PI / 4, 6.4]];
/* papan nama yang menempel di muka gedung: [subtema, x, alas y, muka z, lebar, tinggi] dalam koordinat gedung */
const PAPAN = {
  pelayanan: ['Integritas', 0, 1.85, 1.72, 4.6, 1.5], museum: ['Nasionalisme', 0, 2.5, 2.4, 4.8, 1.4], konstitusi: ['Pilar Negara', 0, 1.7, 2.24, 4.8, 1.4], siaga: ['Bela Negara', .6, 1.3, 1.95, 3.5, 1.35], redaksi: ['Bahasa Indonesia', 0, 1.3, 1.62, 3.4, 1.4],
  detektif: ['Logika dan Verbal', 0, 1.8, 1.64, 4.6, 1.5], bank: ['Berhitung', 0, 2, 2.22, 4.8, 1.4], galeri: ['Figural', .05, 1.8, 1.64, 4.7, 1.4], pasar: ['Soal Cerita', 0, 2.3, 2.3, 4.8, 1.4], stasiun: ['Deret Angka', 0, 1.35, 1.42, 4.8, 1.35],
  layanan: ['Pelayanan Publik', 0, 1.6, 2.22, 4.6, 1.4], kolaborasi: ['Jejaring Kerja', 0, 1.6, 1.46, 5, 1.5], digital: ['TIK', 0, 1.35, 1.7, 4.4, 1.5], budaya: ['Sosial Budaya', 0, 1.45, 2.44, 4.4, 1.35], dinas: ['Profesionalisme', 0, 1.45, 1.72, 4.6, 1.4], kebangsaan: ['Anti-radikalisme', -.8, 1.35, 1.22, 4, 1.35]
};
function papanNama(id, warna) {
  const q = GM.benda()[id], g = q.g, [topik, x, y, z, a, t] = PAPAN[id]; q.topik = topik;
  b(g, W.k, x, y, z - .08, a, t, .16); b(g, warna, x, y + .07, z, a - .14, t - .14, .08);
  if (id === 'pasar') for (const i of [-1, 1]) b(g, '#6d4327', x + i * (a / 2 - .15), 0, z - .1, .22, y + .2, .22);
  const atas = t * .56, bawah = t * .3;
  for (const m of [tulis(g, q.label, warna, '#ffffff', x, y + t - .09 - atas / 2, z + .05, a - .2, atas), tulis(g, topik, W.y, W.k, x, y + .09 + bawah / 2, z + .05, a - .2, bawah)]) {
    /* warna tetap terang dan huruf tetap halus saat dilihat dari jauh */
    const map = m.material.map; map.minFilter = THREE.LinearMipmapLinearFilter; map.magFilter = THREE.LinearFilter; map.generateMipmaps = true; map.anisotropy = 8; m.material = new THREE.MeshBasicMaterial({ map });
  }
}
GM.pusatKawasan = id => PULAU[id].slice(0, 2);

const diPulau = (x, z, r) => Math.abs(x) < 5 - r && Math.abs(z) < 5 - r || Object.values(PULAU).some(p => Math.abs(x - p[0]) < 12.5 - r && Math.abs(z - p[1]) < 10 - r);
const diJembatan = (x, z) => JEMBATAN.some(([cx, cz, a, p]) => { const u = (x - cx) * Math.sin(a) + (z - cz) * Math.cos(a), v = (x - cx) * Math.cos(a) - (z - cz) * Math.sin(a); return Math.abs(u) < p / 2 + .5 && Math.abs(v) < .95; });

function pantai(x, z, a, d) { const R = GM.R(); b(R, '#7fd3ea', x, -1.2, z, a + 5, .14, d + 5); b(R, '#f3dfa6', x, -1.1, z, a + 2.4, .45, d + 2.4); }
function jembatan([x, z, a, p]) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = a; GM.R().add(g); const n = Math.round(p / .5);
  for (let i = 0; i < n; i++) b(g, i % 2 ? '#b9804e' : '#a9683b', 0, -.06, -p / 2 + (i + .5) * p / n, 2.6, .16, p / n);
  for (const s of [-1.2, 1.2]) { b(g, '#ffffff', s, .75, 0, .14, .14, p); for (let i = 0; i < 4; i++) b(g, W.r, s, -1.3, -p / 2 + .2 + i * (p - .4) / 3, .22, 2.3, .22); }
  GM.padatkan(g);
}
function pulauTengah() {
  const R = GM.R(); pantai(0, 0, 10, 10); b(R, '#86cb74', 0, -.6, 0, 10, .6, 10); b(R, W.o, 0, -1.6, 0, 10, 1, 10);
  b(R, trot, 0, 0, 0, 5.4, .06, 5.4); b(R, trot, 3.5, 0, -3, 3, .05, 1.8); b(R, trot, 2, 0, -2.4, 1.6, .05, 3); b(R, trot, 0, 0, 3.8, 1.8, .05, 2.4); { const m = b(R, trot, -3.4, 0, -3.4, 1.8, .05, 4); m.rotation.y = Math.PI / 4; }
  b(R, '#ffffff', 0, .05, 0, 2.2, .3, 2.2); b(R, '#e8eef2', 0, .35, 0, 1.3, .3, 1.3); b(R, W.y, 0, .65, 0, .16, 5.2, .16); b(R, W.r, .95, 5.2, 0, 1.8, .6, .08); b(R, '#ffffff', .95, 4.6, 0, 1.8, .6, .08); halang(0, 0, 2.2, 2.2);
  const g = new THREE.Group(); g.position.set(-2.9, 0, 3.6); R.add(g); for (const i of [-1.3, 1.3]) b(g, W.k, i, 0, 0, .2, 1, .2); b(g, W.y, 0, .7, 0, 3.2, 1.1, .3); tulis(g, 'Kota SKD', W.y, W.k, 0, 1.25, .16, 3, .9); GM.padatkan(g); halang(-2.9, 3.6, 3.2, .4);
  for (const [x, z, s] of [[4, 3.8, 1], [-4, .4, .9], [-.2, -4.1, .9], [4, .6, .8]]) rindang(x, z, s);
}
function kapal(layar) {
  const g = new THREE.Group(); b(g, '#8a5a38', 0, -1.1, 0, 1.3, .6, 3); b(g, '#6d4327', 0, -.9, 1.7, .8, .5, .6); b(g, '#f1e3c8', 0, -.5, 0, 1.1, .08, 2.7); b(g, W.o, 0, -.45, .1, .14, 3.1, .14); b(g, layar, 0, .3, .1, 1.9, 1.7, .1); b(g, '#ffffff', 0, 1.1, .16, 1.9, .3, .04);
  GM.R().add(g); GM.padatkan(g); return g;
}

GM.adegan.peta = () => {
  const R = GM.R(), hidup = []; b(R, LAUT, 0, -2.2, 0, 500, 1, 500);
  /* riak ombak */
  for (let i = 0; i < 90; i++) { const x = (i * 37.7) % 130 - 65, z = (i * 23.3) % 116 - 58; if (!diPulau(x, z, -4)) b(R, '#6cc8ea', x, -1.2, z, 1.6 + i % 3 * .6, .04, .16); }
  for (const [id, [x, z, nama, warna, px, pz, lebar]] of Object.entries(PULAU)) hidup.push(GM.geser(x, z, () => {
    pantai(0, 0, 25, 20); const awal = new Set(Object.keys(GM.benda())), hasil = GM.kawasan[id](); Object.keys(GM.benda()).forEach(i => { if (!awal.has(i)) papanNama(i, warna); }); const g = grup(id, px, pz, [px, pz + 1], 3, nama);
    for (const i of [-1, 1]) b(g, W.k, i * (lebar / 2 - .2), 0, 0, .2, 1.4, .2); b(g, warna, 0, .9, 0, lebar, 1.5, .3); tulis(g, nama, warna, '#ffffff', 0, 1.65, .16, lebar - .3, 1.3); halang(px, pz, lebar, .4);
    if (id === 'asn') { b(GM.R(), trot, 11.6, 0, 5.4, 1.3, .05, 7.8); b(GM.R(), trot, 11.4, .01, 9, 1.9, .05, 1.8); }
    return hasil;
  }));
  pulauTengah(); JEMBATAN.forEach(jembatan);
  /* mobil berputar balik di ujung jalan: [warna, pulau, letak awal, memutari bundaran] */
  const L = 10.2, J = .55, KELILING = 4 * L + 2 * Math.PI * J;
  const kend = [[W.y, 'asn', 3, 1], [W.r, 'asn', 27, 1], [W.g, 'logika', 8], [W.r, 'logika', 30], [W.b, 'bijak', 5], [W.y, 'bijak', 26]].map(([w, id, s, bundar]) => { const q = new THREE.Group(); mobil(q, w); q.scale.setScalar(.62); R.add(q); GM.padatkan(q); return { q, s, bundar, x: PULAU[id][0], z: PULAU[id][1] }; });
  function letak(m) {
    let s = m.s, x, z, a; const l = Math.PI * J;
    if (s < 2 * L) { x = s - L; z = -J; a = KANAN; } else if ((s -= 2 * L) < l) { const f = s / J; x = L + Math.sin(f) * J; z = -Math.cos(f) * J; a = KANAN - f; }
    else if ((s -= l) < 2 * L) { x = L - s; z = J; a = -KANAN; } else { const f = (s - 2 * L) / J; x = -L - Math.sin(f) * J; z = Math.cos(f) * J; a = -KANAN - f; }
    if (m.bundar) { const f = Math.max(0, Math.min(1, (4.6 - Math.abs(x)) / 1.6)); z += Math.sign(z) * 2 * f * f * (3 - 2 * f); }
    m.q.position.set(m.x + x, .08, m.z + z); m.q.rotation.y = a;
  }
  kend.forEach(letak);
  /* perahu berkeliling di laut: [warna layar, pusat x, z, jari-jari x, z, laju] */
  const perahu = [['#ffffff', 1, -27, 4.5, 11, .13], [W.y, -27, 13, 6, 13, -.11], [W.a, 25, 21, 8, 7, .15]].map(([w, ...r], i) => ({ g: kapal(w), r, f: i * 2 + 1 }));
  function layar(p, dt) { const [x, z, a, d, v] = p.r; p.f += v * dt; p.g.position.set(x + Math.cos(p.f) * a, Math.sin(p.f * 9) * .06, z + Math.sin(p.f) * d); p.g.rotation.y = Math.atan2(-Math.sin(p.f) * a * v, Math.cos(p.f) * d * v); }
  perahu.forEach(p => layar(p, 0));
  return {
    batas: [35, 30], mulai: [.6, 2.4, .7], bayang: 44, fok: { x: -2.8, y: 0, z: -3.6, l: 75, t: 54 }, langit: LAUT, cepat: 1, geser: 1, dekat: 38,
    darat: (x, z) => diPulau(x, z, .3) || diJembatan(x, z),
    wilayah: p => Object.keys(PULAU).find(id => Math.abs(p.x - PULAU[id][0]) < 14 && Math.abs(p.z - PULAU[id][1]) < 11.5),
    /* mobil berhenti kalau pemain di jalan di depannya */
    tiap(wk, dt) {
      const p = GM.anda() && GM.anda().g.position; hidup.forEach(k => k.tiap && k.tiap(wk, dt)); perahu.forEach(q => layar(q, dt));
      for (const m of kend) {
        if (p) { const a = m.q.rotation.y, x = p.x - m.q.position.x, z = p.z - m.q.position.z, d = x * Math.sin(a) + z * Math.cos(a); if (d > 0 && d < 2.6 && Math.abs(x * Math.cos(a) - z * Math.sin(a)) < .9) continue; }
        m.s = (m.s + dt * 2.2) % KELILING; letak(m);
      }
    }
  };
};
}
