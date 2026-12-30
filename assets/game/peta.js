/* Map besar Kota SKD: pulau TWK (GM.kawasan.asn), TIU (logika), dan TKP (bijak) mengelilingi pulau kecil di tengah.
 * Pulau Lembaga Negara (negara, dirakit di berkas ini) tersambung jembatan dari pulau TWK.
 * Kawasan dirakit dengan koordinat sendiri (25 x 20, tengah 0,0), lalu digeser oleh GM.geser. Tokoh hanya bisa berjalan di darat dan jembatan.
 */
{
const { b, tulis, grup, halang, W } = GM, KANAN = Math.PI / 2, { rindang, mobil } = GM.alat;
const trot = '#d9dde0', LAUT = '#3fb2df';
/* pulau: [pusat x, pusat z, tulisan, warna, letak papan x, z, lebar papan] */
const PULAU = { asn: [-20.5, -18, 'TWK', W.r, 6.5, 9.2, 4], logika: [22.5, -3, 'TIU', W.b, .3, 7.5, 3], bijak: [-3.9, 20, 'TKP', W.g, 0, 9.2, 4], negara: [9.5, -27, 'Lembaga Negara', W.p, -8.4, 9.3, 5.4] };
/* jembatan dari pulau tengah: [pusat x, pusat z, arah, panjang] */
const JEMBATAN = [[7.5, -3, KANAN, 5.8], [0, 7.5, 0, 5.8], [-6.5, -6.5, Math.PI / 4, 6.4], [-5.5, -24.2, KANAN, 5.8]];
/* papan nama yang menempel di muka gedung: [subtema, x, alas y, muka z, lebar, tinggi] dalam koordinat gedung */
const PAPAN = {
  pelayanan: ['Integritas', 0, 1.85, 1.72, 4.6, 1.5], museum: ['Nasionalisme', 0, 2.5, 2.4, 4.8, 1.4], konstitusi: ['Pilar Negara', 0, 1.7, 2.24, 4.8, 1.4], siaga: ['Bela Negara', .6, 1.3, 1.95, 3.5, 1.35], redaksi: ['Bahasa Indonesia', 0, 1.3, 1.62, 3.4, 1.4],
  detektif: ['Logika dan Verbal', 0, 1.8, 1.64, 4.6, 1.5], bank: ['Berhitung', 0, 2, 2.22, 4.8, 1.4], galeri: ['Figural', .05, 1.8, 1.64, 4.7, 1.4], pasar: ['Soal Cerita', 0, 2.3, 2.3, 4.8, 1.4], stasiun: ['Deret Angka', 0, 1.35, 1.42, 4.8, 1.35],
  layanan: ['Pelayanan Publik', 0, 1.6, 2.22, 4.6, 1.4], kolaborasi: ['Jejaring Kerja', 0, 1.6, 1.46, 5, 1.5], digital: ['TIK', 0, 1.35, 1.7, 4.4, 1.5], budaya: ['Sosial Budaya', 0, 1.45, 2.44, 4.4, 1.35], dinas: ['Profesionalisme', 0, 1.45, 1.72, 4.6, 1.4], kebangsaan: ['Anti-radikalisme', -.8, 1.35, 1.22, 4, 1.35]
};
/* lembaga: [letak x, z, nama di papan, tugas singkat dan pasal, warna, atap] */
const LEMBAGA = {
  mpr: [-8, -7.2, 'MPR', 'Mengubah UUD · Pasal 3', W.r, 'sayap'], dpr: [0, -7.2, 'DPR', 'Membentuk UU · Pasal 20', W.r, 'menara'], dpd: [8, -7.2, 'DPD', 'Suara daerah · Pasal 22D', W.r, 'joglo'],
  presiden: [-8, -.4, 'Presiden', 'Pemerintahan · Pasal 4', '#9c4d00', 'istana'], bpk: [0, -.4, 'BPK', 'Periksa keuangan · 23E', W.g, 'datar'], kpu: [8, -.4, 'KPU', 'Pemilu · Pasal 22E', W.p, 'suara'],
  ma: [-8, 6.4, 'MA', 'Kasasi · Pasal 24A', W.b, 'segitiga'], mk: [0, 6.4, 'MK', 'Menguji UU · Pasal 24C', W.b, 'kubah'], ky: [8, 6.4, 'KY', 'Menjaga hakim · 24B', W.b, 'timbangan']
};
for (const [id, l] of Object.entries(LEMBAGA)) PAPAN[id] = [l[3], 0, 1.05, 1.78, 4.4, 1.3, l[4]];
const ATAP = {
  sayap(g) { for (let i = 0; i < 5; i++) for (const s of [-1, 1]) b(g, i % 2 ? '#3f9a55' : '#2f8f4e', s * (.25 + i * .48), 3.35 - i * i * .055, 0, .5, .2, 2.7 - i * .2); },
  menara(g) { b(g, '#e8eef2', 0, 2.6, -.3, 2.8, 1.1, 1.6); for (let i = 0; i < 4; i++) b(g, '#5b8fb0', -1.02 + i * .68, 2.75, .52, .42, .75, .06); b(g, '#c3ccd3', 0, 3.7, -.3, 3.1, .18, 1.9); },
  joglo(g) { for (let i = 0; i < 4; i++) b(g, i % 2 ? '#a5502c' : '#8f4224', 0, 2.55 + i * .26, 0, 4.6 - i * 1.05, .28, 3 - i * .7); },
  istana(g) { b(g, '#ffffff', 0, 2.55, 0, 4, .4, 2.4); b(g, '#d8dee3', 0, 2.95, 0, 4.2, .12, 2.6); b(g, W.y, 0, 3.07, 0, .12, 1.7, .12); b(g, W.r, .5, 4.4, 0, .9, .3, .06); b(g, '#ffffff', .5, 4.1, 0, .9, .3, .06); },
  datar(g) { b(g, W.g, 0, 2.55, 0, 4.5, .22, 3); b(g, '#ffffff', -.9, 2.77, -.2, 1.4, .6, 1.3); b(g, W.y, 1, 2.77, 0, .8, .3, .8); b(g, W.y, 1, 3.07, 0, .8, .3, .8); b(g, W.a, 1, 3.05, 0, .84, .05, .84); },
  suara(g) { b(g, W.p, 0, 2.55, 0, 4.5, .18, 3); b(g, '#ffffff', 0, 2.73, 0, 1.6, 1.05, 1.2); b(g, W.k, 0, 3.78, 0, .9, .04, .18); b(g, W.r, .1, 3.7, 0, .5, .6, .08); },
  segitiga(g) { for (let i = 0; i < 4; i++) b(g, i % 2 ? '#ffffff' : '#d8dee3', 0, 2.55 + i * .24, .1, 4.6 - i * 1.15, .24, 3); },
  kubah(g) { b(g, '#e8eef2', 0, 2.55, 0, 2.6, .35, 2.4); for (const [y, a] of [[2.9, 2.2], [3.2, 1.8], [3.5, 1.1]]) b(g, W.y, 0, y, 0, a, .32, a * .95); b(g, W.a, 0, 3.8, 0, .16, .5, .16); },
  timbangan(g) { b(g, W.b, 0, 2.55, 0, 4.5, .18, 3); b(g, W.y, 0, 2.73, 0, .16, 1.3, .16); b(g, W.y, 0, 3.95, 0, 2.2, .12, .14); for (const x of [-1, 1]) { b(g, W.S, x, 3.45, 0, .05, .5, .05); b(g, W.y, x, 3.35, 0, .8, .12, .6); } }
};
GM.kawasan.negara = () => {
  const R = GM.R(); b(R, '#8fd074', 0, -.6, 0, 25, .6, 20); b(R, W.o, 0, -1.6, 0, 25, 1, 20);
  /* jalan setapak menyambungkan semua gedung */
  for (const z of [-3.8, 3, 9]) b(R, trot, 0, 0, z, 24.9, .05, 1.7); for (const x of [-11.6, -4, 4, 11.6]) b(R, trot, x, .005, .3, 1.5, .05, 18.9);
  for (const [id, [x, z, nama, , w, atap]] of Object.entries(LEMBAGA)) {
    const g = grup(id, x, z, [x, z + 2.75], 4.4, nama); b(g, trot, 0, 0, .3, 5.2, .06, 4.6); b(g, '#d8dee3', 0, .06, .1, 4.8, .14, 3.4); b(g, '#f4f1ea', 0, .2, 0, 4.4, 2.2, 2.8); b(g, w, 0, 2.4, 0, 4.7, .16, 3.1);
    b(g, '#6d4327', 0, .2, 1.42, .9, .85, .06); for (const i of [-2, -1.2, 1.2, 2]) b(g, '#ffffff', i, .2, 1.6, .22, 2.2, .22);
    for (let i = 0; i < 3; i++) { b(g, W.k, 2.21, .75, -.85 + i * .85, .04, 1.05, .55); b(g, W.B, 2.23, .82, -.85 + i * .85, .04, .9, .42); }
    ATAP[atap](g); halang(x, z, 4.8, 3.4);
  }
  for (const [x, z, s] of [[-11.8, -9.2, .8], [-4, -9.3, .9], [4, -9.3, .9], [11.7, -9.2, .8], [-5.4, -1.8, .6], [5.4, -1.8, .6], [2.7, 4.9, .5], [-5.3, 5, .5]]) rindang(x, z, s);
};
/* pulau yang sama dipakai sebagai adegan misi alur antarlembaga */
GM.adegan.negara = () => {
  GM.air(300); pantai(0, 0, 25, 20); GM.kawasan.negara(); for (const id in LEMBAGA) papanNama(id, W.p);
  return { batas: [12.2, 9.7], mulai: [-4, 1.6, .7], pemandu: [-4, 8.6, .4], siapa: 'nadia', tangga: [4, 8.9], bayang: 21, fok: { x: 0, y: .6, z: .4, l: 33, t: 25 }, langit: LAUT, cepat: 1 };
};
function papanNama(id, warna) {
  const q = GM.benda()[id], g = q.g, [topik, x, y, z, a, t, sendiri] = PAPAN[id]; warna = sendiri || warna;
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
  b(R, '#ffffff', 0, .05, 0, 2.2, .3, 2.2); b(R, '#e8eef2', 0, .35, 0, 1.3, .3, 1.3); b(R, W.y, 0, .65, 0, .16, 5.2, .16); for (let i = 0; i < 12; i++) { GM.angin(b(R, W.r, .13 + i * .15, 5.2, 0, .16, .6, .08), 'kain'); GM.angin(b(R, '#ffffff', .13 + i * .15, 4.6, 0, .16, .6, .08), 'kain'); } halang(0, 0, 2.2, 2.2);
  const g = new THREE.Group(); g.position.set(-2.9, 0, 3.6); R.add(g); for (const i of [-1.3, 1.3]) b(g, W.k, i, 0, 0, .2, 1, .2); b(g, W.y, 0, .7, 0, 3.2, 1.1, .3); tulis(g, 'Kota SKD', W.y, W.k, 0, 1.25, .16, 3, .9); GM.padatkan(g); halang(-2.9, 3.6, 3.2, .4);
  for (const [x, z, s] of [[4, 3.8, 1], [-4, .4, .9], [-.2, -4.1, .9], [4, .6, .8]]) rindang(x, z, s);
}
function kapal(layar) {
  const g = new THREE.Group(); b(g, '#8a5a38', 0, -1.1, 0, 1.3, .6, 3); b(g, '#6d4327', 0, -.9, 1.7, .8, .5, .6); b(g, '#f1e3c8', 0, -.5, 0, 1.1, .08, 2.7); b(g, W.o, 0, -.45, .1, .14, 3.1, .14); b(g, layar, 0, .3, .1, 1.9, 1.7, .1); b(g, '#ffffff', 0, 1.1, .16, 1.9, .3, .04);
  GM.R().add(g); GM.padatkan(g); return g;
}

GM.adegan.peta = () => {
  const R = GM.R(), hidup = []; GM.air(500);
  /* riak ombak */
  for (let i = 0; i < 90; i++) { const x = (i * 37.7) % 130 - 65, z = (i * 23.3) % 116 - 58; if (!diPulau(x, z, -4)) b(R, '#6cc8ea', x, -1.2, z, 1.6 + i % 3 * .6, .04, .16); }
  for (const [id, [x, z, nama, warna, px, pz, lebar]] of Object.entries(PULAU)) hidup.push(GM.geser(x, z, () => {
    pantai(0, 0, 25, 20); const awal = new Set(Object.keys(GM.benda())), hasil = GM.kawasan[id](); Object.keys(GM.benda()).forEach(i => { if (!awal.has(i)) papanNama(i, warna); }); const g = grup(id, px, pz, [px, pz + 1], 3, nama);
    for (const i of [-1, 1]) b(g, W.k, i * (lebar / 2 - .2), 0, 0, .2, 1.4, .2); b(g, warna, 0, .9, 0, lebar, 1.5, .3); tulis(g, nama, warna, '#ffffff', 0, 1.65, .16, lebar - .3, 1.3); halang(px, pz, lebar, .4);
    if (id === 'asn') { b(GM.R(), trot, 11.5, 0, -3.1, 1.5, .05, 6.9); b(GM.R(), trot, 11.6, 0, 5.4, 1.3, .05, 7.8); b(GM.R(), trot, 11.4, .01, 9, 1.9, .05, 1.8); }
    return hasil;
  }));
  GM.benda().negara.label3d = { x: 14, z: -31 };   // supaya labelnya tidak menutupi label TIU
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
  const perahu = [['#ffffff', -40, -3, 4, 9, .13], [W.y, -27, 13, 6, 13, -.11], [W.a, 25, 21, 8, 7, .15]].map(([w, ...r], i) => ({ g: kapal(w), r, f: i * 2 + 1 }));
  function layar(p, dt) { const [x, z, a, d, v] = p.r; p.f += v * dt; p.g.position.set(x + Math.cos(p.f) * a, Math.sin(p.f * 9) * .06, z + Math.sin(p.f) * d); p.g.rotation.y = Math.atan2(-Math.sin(p.f) * a * v, Math.cos(p.f) * d * v); }
  perahu.forEach(p => layar(p, 0));
  return {
    batas: [35, 37], mulai: [.6, 2.4, .7], bayang: 44, fok: { x: 1.4, y: 0, z: -6.4, l: 84, t: 60 }, langit: LAUT, cepat: 1, geser: 1, dekat: 38,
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
