/* Kota Bijak (materi TKP): tangga poin, peta kota, dan perakit misi.
 * GM.bijak(gedung, topik, id, judul, {
 *   buka      sapaan pemandu
 *   alat      [perabot, label, opsi] benda yang didatangi saat tindakan poin 5 diperagakan
 *   kenali    [[ikon, nama, penjelasan], ...]
 *   kunci     tiga kata di papan; kalimat = penjelasan ketiganya
 *   lihat     { siapa, mood, prop, s: situasi, b: [[tindakan, akibat, ikon] untuk poin 1, 3, 5] }
 *   tangga    { s: situasi, p: petunjuk, b: [[tindakan, alasan] dari poin 5 turun ke 1] }
 *   coba      [{ g: ikon, w: tokoh, q: kasus, o: [[tindakan, alasan] dari poin 5 turun ke 1] }]
 *   ringkas   empat [ikon, teks] })
 * judul harus sama dengan nama jenis di data/jenis.js. Bintang dihitung dari jumlah poin langkah coba, bukan dari jumlah salah.
 */
{
const { b, tulis, grup, halang, W, LANGKAH, panel, acak, tween, jalan, hadap, sorot, lepas } = GM, P = GM.perabot, KANAN = Math.PI / 2, { rindang, jendelaGedung, mobil } = GM.alat;
const WARNA = [W.r, W.a, W.y, W.g, W.b], MOOD = ['curiga', 'sedih', 'biasa', 'senang', 'senang'], KATA = ['Paling rendah', 'Rendah', 'Cukup', 'Baik', 'Terbaik'];

/* ---------- Tangga poin ---------- */
const letakTangga = n => { const [x, z] = GM.info().tangga; return [x + (n - 1) * .74 - 1.48, .35 + (n - 1) * .3, z]; };
let tangga = null;
function anak(n, w) { const g = new THREE.Group(), [x, t, z] = letakTangga(n); b(g, w, 0, 0, 0, .72, t, .8); const m = tulis(g, '' + n, w, w === W.y || w === '#dfe6f3' ? W.k : '#ffffff', 0, t + .012, 0, .6, .6); m.rotation.x = -KANAN; tulis(g, '' + n, w, w === W.y || w === '#dfe6f3' ? W.k : '#ffffff', 0, t / 2, .405, .34, Math.min(.34, t)); g.position.set(x, 0, z); return g; }
function pasangTangga(penuh) { lepasTangga(); tangga = { g: new THREE.Group(), a: [] }; GM.R().add(tangga.g); for (let n = 1; n <= 5; n++) { const q = tangga.a[n] = anak(n, penuh ? WARNA[n - 1] : '#dfe6f3'); tangga.g.add(q); } }
function lepasTangga() { if (tangga && tangga.g.parent) tangga.g.parent.remove(tangga.g); tangga = null; }
async function isiTangga(n) { tangga.g.remove(tangga.a[n]); const q = tangga.a[n] = anak(n, WARNA[n - 1]); tangga.g.add(q); await tween(380, k => q.position.y = (1 - k * k) * 4); }
async function lompat(o, x, y, z) { const p = o.g.position, a = p.clone(); await hadap(o, x, z); await tween(520, k => p.set(a.x + (x - a.x) * k, a.y + (y - a.y) * k + Math.sin(k * Math.PI) * 1.3, a.z + (z - a.z) * k)); await hadap(o, x + 3, z + 3); }
const naik = n => lompat(GM.anda(), ...letakTangga(n)), turun = () => { const m = GM.info().mulai; return GM.anda().g.position.y > .01 ? lompat(GM.anda(), m[0], 0, m[1]) : 0; };

/* ---------- Gelembung pikiran bergambar di atas kepala ---------- */
let awan = null;
function gelembung(o, ikon) {
  if (awan && awan.parent) awan.parent.remove(awan); awan = null; if (!ikon) return;
  const g = awan = new THREE.Group(), k = document.createElement('canvas'), s = GM.ikon(ikon, '#fffdf2'); k.width = k.height = s.width; k.getContext('2d').drawImage(s, 0, 0);
  const t = new THREE.CanvasTexture(k); t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter;
  b(g, W.k, 0, 0, 0, 1.5, 1.5, .1); const m = new THREE.Mesh(new THREE.PlaneGeometry(1.34, 1.34), new THREE.MeshBasicMaterial({ map: t })); m.position.set(0, .75, .06); g.add(m); b(g, W.k, 0, -.22, 0, .22, .2, .1); b(g, W.k, 0, -.4, 0, .12, .12, .1);
  const p = o.g.position; g.position.set(p.x, p.y + 3.15, p.z); g.rotation.y = .74; GM.R().add(g); tween(260, q => g.scale.setScalar(Math.max(.01, q)));
}

/* ---------- Langkah ---------- */
const MASUK = { dari: [4.6, -4.2, 0], ke: [3, -1.2], anda: [.5, -1.2] };
Object.assign(LANGKAH, {
  /* satu kejadian, tiga tindakan: warga dan ruangan bereaksi */
  async lihat(s) {
    await LANGKAH.datang({ siapa: s.siapa, mood: s.mood || 'curiga', prop: s.prop, ...MASUK, judul: 'Ada kejadian', teks: 'Perhatikan apa yang terjadi…' });
    const w = GM.cariTokoh(s.siapa), saya = GM.anda(); await panel({ siapa: s.siapa, mood: s.mood || 'curiga', html: `<p>${s.s}</p>`, tombol: ['Lihat tiga tindakan'] });
    for (let i = 0; i < 3; i++) {
      const n = i * 2 + 1, [aksi, akibat, ikon] = s.b[i]; gelembung(); w.mood(s.mood || 'curiga');
      await panel({ siapa: 'anda', judul: `Tindakan ${i + 1} dari 3`, html: `<p class="cara">${aksi}</p>`, tombol: ['Lihat akibatnya'] }); panel({ judul: 'Lihat akibatnya…', html: `<p>${aksi}</p>` });
      if (n === 5) { const q = GM.benda().alat; lepas(); await jalan(saya, ...q.berdiri); await hadap(saya, q.g.position.x, q.g.position.z); await tween(350, () => {}); await jalan(saya, ...MASUK.anda); await hadap(saya, ...MASUK.ke); sorot(1.75, 1.6, -1.2, 7.5); }
      w.mood(MOOD[n - 1]); saya.mood(n === 5 ? 'senang' : n === 1 ? 'curiga' : 'biasa');
      if (n === 1) { await jalan(w, 4.2, -2.4); await hadap(w, 6, -4); } if (n === 5) w.loncat = saya.loncat = w.bawa ? 0 : 1;
      gelembung(w, ikon); await tween(300, () => {});
      await panel({ gambar: '#' + n, judul: `Poin ${n}: ${KATA[n - 1].toLowerCase()}`, kelas: n === 5 ? 'baik' : n === 1 ? 'buruk' : '', html: `<p>${akibat}</p>`, tombol: [i < 2 ? 'Coba tindakan lain' : 'Mengerti'] });
      w.loncat = saya.loncat = 0; saya.mood('biasa'); if (n === 1) { gelembung(); await jalan(w, ...MASUK.ke); await hadap(w, ...MASUK.anda); }
    }
    gelembung(); await LANGKAH.pergi({ siapa: s.siapa, ke: [4.6, -4.2] });
  },
  /* menaruh lima tindakan dari anak tangga 5 turun ke 1; salah di sini tidak mengurangi bintang */
  async tangga(s) {
    pasangTangga(); const [x, , z] = letakTangga(3); sorot(x + .3, 1.3, z, 7.5); await jalan(GM.anda(), ...GM.info().mulai);
    let sisa = acak(s.b.map(([t, alasan], i) => ({ t, alasan, n: 5 - i })));
    for (let n = 5; n > 1; n--) for (;;) {
      const i = await panel({ siapa: GM.pmd(), judul: n === 5 ? 'Tangga poin: cari poin 5' : `Sekarang cari poin ${n}`, html: `<p>${s.s}</p><p><b>${n === 5 ? 'Mana tindakan terbaik?' : `Dari yang tersisa, mana yang paling baik?`}</b></p>` + (n === 5 ? `<p class="bantu"><b>Petunjuk:</b> ${s.p}</p>` : ''), tombol: sisa.map(q => ({ teks: q.t, kelas: 'rapat' })) }), q = sisa[i];
      if (q.n === n) { sisa = sisa.filter(r => r !== q); await isiTangga(n); await panel({ gambar: '#' + n, judul: `Poin ${n}: ${KATA[n - 1].toLowerCase()}`, kelas: 'baik', html: `<p>${q.alasan}</p>`, tombol: ['Lanjut'] }); break; }
      await GM.keliru(`${q.alasan} Masih ada yang lebih baik.`);
    }
    await isiTangga(1); await panel({ gambar: '#1', judul: 'Poin 1: paling rendah', kelas: 'buruk', html: `<p>Tersisa: <b>${sisa[0].t}</b></p><p>${sisa[0].alasan}</p>`, tombol: ['Naik ke puncak'] });
    await naik(5); await GM.benar('Tangga lengkap. Di ujian, semua pilihan bernilai. Tugas Anda: temukan yang <b>paling tuntas</b>.'); await turun(); lepasTangga(); lepas();
  },
  /* kasus baru; satu kali jawab, tokoh naik ke anak tangga sesuai poin */
  async coba(s) {
    pasangTangga(1); let jumlah = 0; const m = s.butir.length;
    for (let i = 0; i < m; i++) {
      const c = s.butir[i]; sorot(.2, 1.7, 1.2, 8); await turun(); await hadap(GM.anda(), 2.4, .7); const w = GM.tokoh(c.w, 2.4, .7, .3); w.mood('biasa'); gelembung(w, c.g);
      const l = acak(c.o.map(([t, alasan], k) => ({ t, alasan, n: 5 - k }))), q = l[await panel({ gambar: c.g, judul: `Kasus ${i + 1} dari ${m}`, html: `<p>${c.q}</p><p><b>Apa yang Anda lakukan?</b></p>`, tombol: l.map(x => ({ teks: x.t, kelas: 'rapat' })) })];
      jumlah += q.n; panel({ judul: 'Menghitung poin…', html: `<p>${q.t}</p>` }); w.mood(MOOD[q.n - 1]); gelembung(w, '#' + q.n); await naik(q.n); if (q.n === 5) w.loncat = GM.anda().loncat = 1; GM.anda().mood(MOOD[q.n - 1]);
      await panel({ gambar: '#' + q.n, judul: `Poin ${q.n}: ${KATA[q.n - 1].toLowerCase()}`, kelas: q.n >= 4 ? 'baik' : q.n <= 2 ? 'buruk' : '', html: `<p>${q.alasan}</p>` + (q.n < 5 ? `<p class="bantu"><b>Poin 5:</b> ${c.o[0][0]}. ${c.o[0][1]}</p>` : ''), tombol: ['Lanjut'] });
      GM.anda().loncat = 0; GM.anda().mood('biasa'); gelembung(); GM.buang(w);
    }
    const n = jumlah >= m * 5 - 2 ? 3 : jumlah >= m * 5 - 5 ? 2 : 1; GM.tetapkanNilai(n); await turun(); lepasTangga(); lepas();
    await panel({ gambar: '#' + jumlah, judul: `${jumlah} dari ${m * 5} poin`, kelas: n === 3 ? 'baik' : '', html: `<p>${n === 3 ? 'Anda sudah bisa membedakan yang baik dan yang <b>terbaik</b>.' : 'Bandingkan lagi: poin 5 menyelesaikan masalah <b>dan</b> mencegahnya terulang. Ulangi misi untuk menambah bintang.'}</p>`, tombol: ['Lihat ringkasan'] });
  }
});

/* papan tiga kunci: baris lebar bernomor supaya terbaca di HP */
P.kunci = (g, o) => { b(g, W.o, 0, .85, -.55, 3.1, 2.6, .14); b(g, '#fff6e4', 0, .95, -.5, 2.86, 2.4, .14); tulis(g, 'Kunci poin 5', W.b, '#ffffff', 0, 3, -.41, 2.7, .5); o.k.forEach((s, i) => { const w = [W.r, W.y, W.g][i], y = 2.36 - i * .62; b(g, w, 0, y - .27, -.44, 2.7, .54, .08); tulis(g, `${i + 1}. ${s}`, w, i === 1 ? W.k : '#ffffff', 0, y, -.39, 2.6, .5); }); return 3.8; };

/* ---------- Gedung ---------- */
const KOTA = {
  layanan: { siapa: 'lestari', pintu: 'Balai Layanan', tema: ['hijau', 'putih'], hias: [['loket', 'B', { s: 'Loket 1' }], ['sofa', 'C'], ['lemari', 'B', { s: 'Berkas' }], ['pohon', 'C']] },
  kolaborasi: { siapa: 'andre', pintu: 'Ruang Tim', tema: ['biru', 'kayu'], hias: [['layar', 'B'], ['meja', 'C'], ['rak', 'B'], ['pohon', 'C']] },
  budaya: { siapa: 'made', pintu: 'Balai Budaya', tema: ['museum', 'kayu'], hias: [['gamelan', 'B'], ['batik', 'C'], ['batik', 'B'], ['patung', 'C']] },
  digital: { siapa: 'citra', pintu: 'Pusat Digital', tema: ['ungu', 'biru'], hias: [['layar', 'B', { k: [[W.b, 'A'], [W.g, 'B']] }], ['komputer', 'C'], ['layar', 'B', { radar: 1 }], ['komputer', 'C', { w: '#4de08a' }]] },
  dinas: { siapa: 'hendra', pintu: 'Kantor Dinas', tema: ['putih', 'kayu'], hias: [['lemari', 'B', { s: 'Arsip' }], ['mesinTik', 'C'], ['rak', 'B'], ['meja', 'C']] },
  kebangsaan: { siapa: 'agung', pintu: 'Pos Kebangsaan', tema: ['museum', 'hijau'], hias: [['peta', 'B', { titik: 1 }], ['bendera', 'C'], ['peta', 'B'], ['tugu', 'C']] }
};
GM.bijak = (gedung, topik, id, n, o) => {
  const K = KOTA[gedung], l = GM.misi[gedung] = GM.misi[gedung] || [], u = l.length % 2, siapa = K.siapa, [jenis, label, op] = o.alat;
  GM.ruang(id, { tema: K.tema[u], pintu: K.pintu, siapa, benda: { papan: ['kunci', 'A', 'Kunci poin 5', { k: o.kunci }], alat: [jenis, 'F', label, op] }, hias: [K.hias[u * 2], K.hias[u * 2 + 1]] });
  l.push({ id, n, topik, adegan: id, ringkas: o.ringkas, langkah: [{ t: 'dialog', siapa, mood: 'senang', teks: o.buka, tombol: 'Mulai' }, { t: 'kenali', istilah: [...o.kenali, ['nilai', 'Kunci poin 5', o.kalimat, 'papan']] }, { t: 'lihat', ...o.lihat }, { t: 'tangga', ...o.tangga }, { t: 'coba', butir: o.coba }] });
};

/* ---------- Peta ---------- */
GM.adegan.kotaBijak = () => {
  const R = GM.R(); b(R, '#9ccf86', 0, -.6, 0, 25, .6, 20); b(R, '#a06a4a', 0, -1.6, 0, 25, 1, 20);
  const jln = '#59646e', trot = '#efe6d8';
  b(R, trot, 0, 0, 0, 24.9, .05, 3); b(R, jln, 0, .02, 0, 24.9, .06, 2.1); for (let i = -11; i < 12; i += 1.6) b(R, '#ffffff', i, .04, 0, .8, .06, .1);
  for (const x of [-4, 3.9]) { b(R, trot, x, .01, 0, 1.6, .05, 19.9); for (let i = 0; i < 6; i++) b(R, '#ffffff', x - .6 + i * .24, .05, 0, .13, .06, 1.9); }
  let g;
  /* Balai Layanan */
  g = grup('layanan', -8.1, -5.4, [-8.1, -1.9], 4.3, 'Balai Layanan'); b(g, trot, 0, 0, 1.2, 6, .06, 4); b(g, '#ffffff', 0, 0, 0, 5, 2.4, 3); b(g, W.g, 0, 2.4, .2, 5.6, .35, 3.8); b(g, W.G, 0, 2.75, 0, 3.6, .3, 2.4); jendelaGedung(g, -1.7, .7, 1.52, 2, 1, .9, 1); jendelaGedung(g, 1.1, .7, 1.52, 2, 1, .9, 1); b(g, W.B, 0, 0, 1.52, 1.1, 1.6, .06); for (const x of [-2.5, 2.5]) b(g, '#e8eef2', x, 0, 1.9, .2, 2.4, .2); tulis(g, 'Layanan', W.g, '#ffffff', 0, 2.58, 2.11, 2.6, .33); b(g, W.r, 0, 3.05, .8, 1.5, .8, .2); tulis(g, 'A 05', W.r, '#ffffff', 0, 3.45, .92, 1.4, .65); halang(-8.1, -5.4, 5.6, 4.2);
  /* Gedung Kolaborasi: dua menara dan jembatan */
  g = grup('kolaborasi', -.1, -5.8, [-.1, -1.9], 5.2, 'Gedung Kolaborasi'); b(g, trot, 0, 0, 1.3, 6, .06, 4); b(g, '#8fb8dc', -1.7, 0, 0, 1.9, 4.3, 2.6); b(g, '#e9c08a', 1.7, 0, 0, 1.9, 3.7, 2.6); b(g, W.b, -1.7, 4.3, 0, 2.1, .2, 2.8); b(g, W.a, 1.7, 3.7, 0, 2.1, .2, 2.8); for (let i = 0; i < 3; i++) { jendelaGedung(g, -2.1, 1.1 + i, 1.32, 2, 1, .8, 1, '#ffffff'); jendelaGedung(g, 1.3, .9 + i * .9, 1.32, 2, 1, .8, 1, '#ffffff'); } b(g, '#ffffff', 0, 1.9, .2, 1.6, .9, 1.2); b(g, W.r, 0, 2.8, .2, 1.7, .14, 1.3); tulis(g, 'Tim', '#ffffff', W.r, 0, 2.35, .81, 1.2, .6); for (const x of [-1.7, 1.7]) b(g, W.k, x, 0, 1.32, .8, .9, .06); halang(-.1, -5.8, 5.4, 4.6);
  /* Pusat Digital */
  g = grup('digital', 7.8, -5.4, [7.8, -1.9], 5.2, 'Pusat Digital'); b(g, trot, 0, 0, 1.2, 5.8, .06, 4); b(g, '#24476b', 0, 0, 0, 4.4, 3, 3); b(g, '#182838', 0, 3, 0, 4.7, .25, 3.3); b(g, W.k, 0, 1.35, 1.5, 3.4, 1.4, .1); b(g, '#5fd0ee', 0, 1.45, 1.53, 3.2, 1.2, .1); tulis(g, 'Digital', '#5fd0ee', W.k, 0, 2.05, 1.6, 2.8, .9); b(g, W.B, 0, 0, 1.52, 1.1, 1.2, .06); b(g, W.s, 1.3, 3.25, 0, .16, 1.5, .16); for (let i = 0; i < 3; i++) b(g, i % 2 ? '#ffffff' : W.r, 1.3, 3.7 + i * .35, 0, .7 - i * .18, .1, .1); b(g, '#e8eef2', -1.1, 3.25, 0, .3, .5, .3); b(g, '#e8eef2', -1.1, 3.7, .15, 1.2, 1, .16); b(g, W.r, -1.1, 4.1, .35, .16, .16, .4); halang(7.8, -5.4, 5, 4.2);
  /* Balai Budaya: atap joglo */
  g = grup('budaya', -8.1, 5.4, [-8.1, 1.9], 4.6, 'Balai Budaya'); b(g, '#c98a5b', 0, 0, 0, 5.6, .35, 4.2); b(g, '#f6e3c5', 0, .35, -.4, 3.6, 1.6, 2.2); for (const x of [-2.4, -.8, .8, 2.4]) b(g, '#6d4327', x, .35, 1.7, .22, 1.7, .22); for (const x of [-2.4, 2.4]) b(g, '#6d4327', x, .35, -1.6, .22, 1.7, .22); for (const [y, a, d] of [[2.05, 6, 4.6], [2.3, 4.8, 3.6], [2.55, 3.4, 2.4], [2.95, 2.7, 1.6], [3.3, 2.2, .9]]) b(g, y === 2.05 ? '#8a3f22' : '#a9512e', 0, y, 0, a, .4, d); for (const x of [-1, 1]) b(g, W.y, x, 3.7, 0, .2, .35, .2); b(g, '#6d4327', 0, .35, .72, .9, 1.3, .06); tulis(g, 'Budaya', W.y, W.k, 0, 2.25, 2.32, 1.9, .34); halang(-8.1, 5.4, 6, 4.4);
  /* Kantor Dinas */
  g = grup('dinas', -.1, 5.6, [-.1, 1.9], 4.4, 'Kantor Dinas'); b(g, trot, 0, 0, 0, 6, .06, 4.6); b(g, '#f6efe2', 0, 0, 0, 4.8, 2.6, 2.8); b(g, W.r, 0, 2.6, 0, 5.2, .28, 3.2); b(g, '#f6efe2', 0, 2.88, 0, 1.7, .9, 1.6); b(g, W.r, 0, 3.78, 0, 1.9, .2, 1.8); b(g, '#ffffff', 0, 2.95, .8, .75, .75, .06); b(g, W.k, 0, 3.28, .84, .07, .34, .04); b(g, W.k, .11, 3.28, .84, .27, .07, .04); jendelaGedung(g, -1.8, .6, 1.42, 2, 1, .9, 1.1); jendelaGedung(g, .95, .6, 1.42, 2, 1, .9, 1.1); b(g, '#6d4327', 0, 0, 1.42, .9, 1.4, .06); tulis(g, 'Kantor Dinas', '#ffffff', W.r, 0, 2.1, 1.43, 2.6, .42); halang(-.1, 5.6, 5.4, 3.6);
  /* Pos Kebangsaan */
  g = grup('kebangsaan', 7.8, 5.2, [7.8, 1.9], 4.6, 'Pos Kebangsaan'); b(g, trot, 0, 0, 0, 6, .06, 4.6); b(g, '#ffffff', -.8, 0, -.3, 3.4, 2, 2.4); b(g, W.r, -.8, 2, -.3, 3.8, .26, 2.8); b(g, '#ffffff', -.8, 2.26, -.3, 3.4, .2, 2.4); jendelaGedung(g, -2, .6, .92, 1, 1, .9, 1); jendelaGedung(g, .4, .6, .92, 1, 1, .9, 1); b(g, '#6d4327', -.8, 0, .92, .9, 1.4, .06); tulis(g, 'Kebangsaan', W.r, '#ffffff', -.8, 2.13, 1.11, 2.6, .24); b(g, '#e8eef2', 2, 0, .6, 1.2, .3, 1.2); b(g, W.y, 2, .3, .6, .12, 3.9, .12); b(g, W.r, 1.3, 3.6, .6, 1.3, .45, .06); b(g, '#ffffff', 1.3, 3.15, .6, 1.3, .45, .06); halang(7.8, 5.2, 5.6, 3.4);
  for (const [x, z, s] of [[-11.6, -8.6, 1.1], [-11.7, -2.6, .9], [-4.2, -8.6, 1.1], [-3.9, -2.8, .8], [3.9, -8.6, 1.1], [3.8, -2.8, .8], [11.6, -8.6, 1.1], [11.5, -2.4, .9], [-11.8, 8.8, .9], [-4.1, 3, .8], [-4.1, 8.6, 1], [3.9, 3, .8], [3.9, 8.6, 1], [11.7, 8.6, 1]]) rindang(x, z, s);
  const kend = [[W.y, 1, 3], [W.g, -1, -6]].map(([w, arah, x]) => { const q = new THREE.Group(); mobil(q, w); q.scale.setScalar(.62); q.rotation.y = arah * KANAN; q.position.set(x, .08, -arah * .55); R.add(q); q.userData.arah = arah; q.traverse(m => m.userData.gerak = 1); return q; });
  return {
    batas: [12, 8], mulai: [-1.8, 1.4, .7], bayang: 17, fok: { x: -.2, y: .6, z: .4, l: 25, t: 21 }, langit: '#f4d9b8',
    tiap(wk, dt) { const p = GM.anda() && GM.anda().g.position; for (const q of kend) { const s = q.userData.arah, d = p ? (p.x - q.position.x) * s : 9; if (p && Math.abs(p.z - q.position.z) < .9 && d > 0 && d < 2.6) continue; q.position.x += s * dt * 2.2; if (q.position.x * s > 11.6) q.position.x = -11.6 * s; } }
  };
};
}
