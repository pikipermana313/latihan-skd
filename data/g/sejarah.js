/* Misi cerita "Sejarah pergerakan nasional": mesin waktu museum membawa pemain ke 1908, 1928, 1945, 1946-1949, dan 1957.
 * Isi mengikuti bab nas-sejarah di data/m/nasionalisme.js; langkah babak/aksi/kilat/kartu ada di assets/game/babak.js, foto di data/g/foto.js.
 */
{
const { b, tulis, halang, grup, angin, padatkan, tokoh, tween, W } = GM, { r, y, g, k, p, a } = W, biru = W.b, siapa = 'laras', pintu = 'Museum';
Object.assign(GM.ORANG, {
  pelajar: { nama: 'Pelajar STOVIA', kulit: '#c98a5b', rambut: '#6d4327', baju: '#ffffff', celana: '#6d4327' },
  pemuda: { nama: 'Peserta kongres', kulit: '#b87a4c', rambut: '#24180f', baju: '#ffffff', celana: '#e8eef2', peci: 1 },
  supratman: { nama: 'W.R. Supratman', kulit: '#c98a5b', rambut: '#24180f', baju: '#5b6670', celana: '#24303c', kacamata: 1, peci: 1 },
  karno: { nama: 'Soekarno', kulit: '#c08355', rambut: '#24180f', baju: '#ffffff', celana: '#ffffff', peci: 1 },
  hatta: { nama: 'Mohammad Hatta', kulit: '#d79a68', rambut: '#24180f', baju: '#ffffff', celana: '#ffffff', peci: 1, kacamata: 1 },
  latief: { nama: 'Pengibar bendera', kulit: '#b87a4c', rambut: '#4f6a35', baju: '#8c8a55', celana: '#8c8a55' }
});
const orang = (id, x, z, ry) => { const o = tokoh(id, x, z, ry); halang(x, z, .4, .4); return o; };
/* kelompok kecil yang bisa digerakkan sendiri */
const gerakan = (x, yy, z, isi) => { const q = new THREE.Group(); q.position.set(x, yy, z); GM.R().add(q); isi(q); padatkan(q); return q; };

/* ---------- Ruang-ruang zaman ---------- */
GM.ruang('nas-sejarah', { tema: 'museum', pintu, siapa, langit: '#5b7fb8', senja: '#f6c58f', sinar: '#ffe2b0', benda: {
  lukisan: ['foto', 'A', 'Lukisan 1830', { f: 'diponegoro' }], garis: ['papan', 'B', 'Garis waktu', { j: 'Garis waktu', k: [[r, '1908'], [y, '1928'], [biru, '1945'], [g, '1957']] }], rak: ['rak', 'C', 'Arsip'],
  mesin: ['mesinWaktu', 'E', 'Mesin waktu'], sebelum: ['kotak', 'F', 'Sebelum 1908', { s: 'Sebelum', w: r }], sesudah: ['kotak', 'G', 'Sesudah 1908', { s: 'Sesudah', w: g }] } });
GM.ruang('sj-1908', { tema: 'kayu', pintu: 'STOVIA', siapa, langit: '#d9b88a', senja: '#fff0d0', sinar: '#ffdf9e', lain: { awan: '#fff3dc' }, benda: {
  stovia: ['foto', 'A', 'Pelajar STOVIA', { f: 'stovia' }], serangkai: ['foto', 'B', 'Tiga Serangkai', { f: 'serangkai', tegak: 1 }], organisasi: ['rak', 'C', 'Rak organisasi'], soetomo: ['bingkai', 'E', 'Dr. Soetomo', { f: 'soetomo', tegak: 1 }] }, hias: [['meja', 'G'], ['globe', 'D']] });
GM.ruang('sj-1928', { tema: 'hijau', pintu: 'Kongres', siapa, langit: '#e0a878', senja: '#fff0d0', sinar: '#ffd9a0', lain: { awan: '#fff3dc' }, benda: {
  pppi: ['foto', 'A', 'Foto PPPI', { f: 'pppi' }], ikrar: ['papan', 'B', 'Papan ikrar', { j: 'Sumpah Pemuda', k: [[r, 'Tanah'], [y, 'Bangsa'], [g, 'Bahasa']] }], biola: ['biola', 'E', 'Biola'], kalender: ['lempeng', 'D', 'Kalender 1928', { s: ['Desember', '22'], w: p }] }, hias: [['podium', 'C', { s: 'Kongres' }]] });
{
  const dasar = GM.adegan['sj-1928']; GM.adegan['sj-1928'] = () => {
    const i = dasar(), s = orang('supratman', 2.7, -1.9, .6), nada = []; orang('pemuda', 4.7, -1.5, -1.2); orang('pelajar', 1, -2.7, .9);
    i.aksi = { async biola() {
      GM.sorot(2.9, 1.7, -1.8, 7); s.mood('senang'); const G = gerakan(2.7, 1.35, -1.9, q => { b(q, '#a4501f', .3, 0, .45, .7, .16, .3); b(q, '#3a2414', -.15, .04, .5, .5, .06, .08); }); G.rotation.y = .5;
      for (let n = 0; n < 9; n++) { GM.bunyi('nada', [2, 4, 5, 4, 6, 5, 4, 2, 5][n]); const q = gerakan(2.7, 2.6, -1.8, t => { b(t, [r, y, g][n % 3], 0, 0, 0, .22, .18, .1); b(t, k, .09, .1, 0, .05, .45, .05); }); nada.push(q); s.loncat = 0; s.ln.rotation.z = n % 2 ? .4 : -.2; tween(1500, t => { q.position.set(2.7 + Math.sin(t * 5 + n) * .6 + (n % 3 - 1) * .6, 2.6 + t * 2, -1.8); q.scale.setScalar(Math.max(.01, 1 - t * t)); }); await tween(330, () => {}); }
      s.ln.rotation.z = 0;
    } }; return i;
  };
}
/* halaman rumah Jalan Pegangsaan Timur 56 */
GM.adegan['sj-1945'] = () => {
  const R = GM.R(); b(R, '#7fbf5f', 0, -.6, 0, 13, .6, 11.4); b(R, W.o, 0, -1.6, 0, 13, 1, 11.4); b(R, '#e3cfa6', -.2, 0, .4, 7, .05, 5.4); b(R, '#e3cfa6', 4.8, .01, 2.6, 3.4, .05, 1.6);
  b(R, '#d8d2c4', -.6, 0, -4, 9, .35, 2.6); b(R, '#fbf7ec', -.6, .35, -4.6, 8.6, 3, 1.3); b(R, '#c3ccd3', -.6, .02, -2.5, 3, .18, .5); for (const x of [-4.4, -2.5, 1.3, 3.2]) b(R, '#ffffff', x, .35, -2.95, .34, 2.9, .34);
  for (let i = 0; i < 4; i++) b(R, i % 2 ? '#b5542f' : '#a14726', -.6, 3.25 + i * .28, -4 - i * .12, 9.6 - i * 1.5, .3, 3 - i * .5);
  b(R, '#5b3a22', -.6, .35, -3.92, 1.1, 2.2, .1); for (const x of [-3.4, 2.2]) { b(R, '#5b3a22', x, 1.1, -3.92, 1.3, 1.4, .08); b(R, W.B, x, 1.2, -3.87, 1.05, 1.2, .06); }
  halang(-.6, -4, 9, 2.4); for (const [x, z] of [[-5.6, -2.6], [5.6, -4.2], [-5.7, 4.6]]) GM.alat.rindang(x, z, 1.1);
  /* tiang bambu dan bendera */
  b(R, '#ffffff', 3.4, 0, -1.4, .7, .25, .7); b(R, '#d8b46a', 3.4, .25, -1.4, .1, 4.3, .1); halang(3.4, -1.4, .5, .5);
  const kain = gerakan(3.46, 1, -1.4, q => { for (let i = 0; i < 10; i++) { angin(b(q, W.r, .08 + i * .15, .45, 0, .16, .45, .06), 'kain'); angin(b(q, '#ffffff', .08 + i * .15, 0, 0, .16, .45, .06), 'kain'); } });
  const mik = grup('mik', .5, -.75, [.2, .5], 2.9, 'Proklamasi'); b(mik, k, 0, 0, 0, .3, .06, .3); b(mik, k, 0, .06, 0, .05, 1.45, .05); b(mik, W.S, 0, 1.5, 0, .16, .22, .16);
  const karno = orang('karno', .5, -1.6, .35), hatta = orang('hatta', 1.7, -1.8, .2), l = orang('latief', 2.7, -.8, 2.2);
  [[-2.2, -1.9], [-3.3, -1.6]].forEach(([x, z], i) => orang(i ? 'pemuda' : 'wulan', x, z, .7));
  GM.letak('bpupki', ['bingkai', 'D', 'Sidang BPUPKI', { f: 'bpupki' }]); GM.letak('naskah', ['vitrin', 'F', 'Naskah proklamasi', { isi: 'naskah', s: 'Naskah' }]); GM.letak('kalender', ['lempeng', 'G', 'Kalender Agustus', { s: ['16 17 18', 'Agustus'], w: W.r }]);
  return { mulai: [-.6, 1.2, .7], pemandu: [-2.6, .8, .9], tangga: [-1, 1.8], siapa, langit: '#8ecbe8', senja: '#ffe9bf', sinar: '#ffeab8', aksi: { async bendera() {
    GM.sorot(2.6, 2.4, -1.4, 9.5); await GM.jeda(700); l.lk.rotation.z = 0; for (let i = 0; i < 6; i++) GM.jeda(i * 480).then(() => GM.bunyi('nada', i)); [karno, hatta].forEach(o => o.mood('senang')); await tween(3400, t => { kain.position.y = 1 + 2.65 * t; }); GM.percik({ x: 3.4, z: -1.4 }, 50); GM.bunyi('benar'); await GM.jeda(700);
  } } };
};
GM.ruang('sj-1949', { tema: 'biru', pintu: 'Runding', siapa, langit: '#8fa9c9', senja: '#f1ead9', benda: {
  linggarjati: ['foto', 'A', 'Linggarjati', { f: 'linggarjati' }], renville: ['foto', 'B', 'Renville', { f: 'renville' }], surabaya: ['bingkai', 'C', 'Surabaya', { f: 'surabaya', tegak: 1 }], kmb: ['bingkai', 'E', 'KMB', { f: 'kmb' }], yogya: ['meja', 'G', 'Yogyakarta 1949', { s: 'Yogyakarta' }] }, hias: [['radio', 'D']] });
/* laut Indonesia: batas 3 mil di tiap pulau, lalu menyatu setelah Deklarasi Djuanda */
GM.adegan['sj-1957'] = () => {
  const R = GM.R(), hijau = '#4fae5e', cincin = [], P = [[-4.3, -2.2, 1.1, 2.6, -.6], [-2.6, .9, 2.4, .6, 0], [-.4, 1.2, .7, .45, 0], [.7, 1.3, .7, .45, 0], [-1.4, -1.9, 2, 1.9, 0], [1, -1.6, .5, 1.7, 0], [1.6, -2.2, 1.1, .45, 0], [2.8, -1.4, .5, .8, 0], [4.5, -1.1, 2, 1.7, 0]];
  GM.air(300); const satu = gerakan(0, -1.6, -.4, q => { b(q, '#2f7fd6', 0, 0, 0, 12.6, .3, 6.2); for (const s of [-1, 1]) { b(q, y, 0, .02, s * 3.15, 12.9, .34, .16); b(q, y, s * 6.35, .02, 0, .16, .34, 6.3); } }); satu.visible = false;
  for (const [x, z, a, d, ry] of P) {
    cincin.push(gerakan(x, -1.2, z, q => { q.rotation.y = ry; b(q, r, 0, 0, 0, a + 1, .1, d + 1); b(q, '#7fd3ea', 0, .03, 0, a + .8, .1, d + .8); }));
    gerakan(x, -1.15, z, q => { q.rotation.y = ry; b(q, '#f3dfa6', 0, 0, 0, a + .25, .4, d + .25); b(q, hijau, 0, .4, 0, a, .3, d); angin(b(q, '#2f8f4e', a * .2, .7, 0, .35, .4, .35), 'daun'); });
  }
  const kapal = gerakan(0, -1.05, 0, q => { b(q, '#5b6670', 0, 0, 0, .7, .4, 1.7); b(q, '#e8eef2', 0, .4, -.2, .5, .4, .7); b(q, W.a, 0, .8, -.2, .2, .4, .2); }); let usir = 0, jalur = 0;
  b(R, '#a9683b', -.3, -.3, 4.4, 7.4, .3, 2.2); for (const x of [-3.6, 3]) for (const z of [3.6, 5.3]) b(R, '#6d4327', x, -2, z, .25, 2.3, .25);
  const q = grup('djuanda', 1.9, 4.2, [.5, 4.5], 3.1, 'Djuanda'); q.rotation.y = -.1; GM.benda().djuanda.tinggi = GM.perabot.bingkai(q, { f: 'djuanda', tegak: 1 }); halang(1.9, 4.2, 1.3, .6);
  return { mulai: [-.9, 4.5, .3], pemandu: [-2.6, 4.4, .8], tangga: [0, 4.4], batas: [3.2, 5.3], pijak: (x, z) => Math.abs(x + .3) < 3.4 && z > 3.5 && z < 5.4, siapa, tanpaAwan: 1, cepat: 1, langit: '#3fb2df', fok: { x: 0, y: .2, z: .9, l: 15.5, t: 13 },
    tiap(wk, dt) { jalur += dt * .16; if (usir) { usir += dt; kapal.position.x += dt * 1.6; kapal.position.z -= dt * 1.3; kapal.rotation.y = 2.25; kapal.visible = usir < 7; return; } const t = jalur * Math.PI * 2; kapal.position.set(.18 + Math.sin(t) * .12, -1.05 + Math.sin(wk * 2) * .05, -1.6 - Math.cos(t) * 1.8); kapal.rotation.y = Math.sin(t) > 0 ? 0 : Math.PI; },
    aksi: { async satukan() { GM.lepas(); GM.bunyi('waktu'); satu.visible = true; await tween(1800, t => { satu.position.y = -1.6 + .3 * t; satu.scale.set(.4 + .6 * t, 1, .4 + .6 * t); cincin.forEach(c => { c.position.y = -1.2 - t * .7; }); }); usir = .01; GM.percik({ x: 0, z: 0 }, 60); GM.bunyi('benar'); await GM.jeda(900); } } };
};

/* ---------- Kartu koleksi ---------- */
Object.assign(GM.kartu, {
  sj1908: ['Boedi Oetomo', '1908', 'soetomo', 'buku', '<b>20 Mei 1908</b>, didirikan Soetomo atas gagasan Wahidin. Hari Kebangkitan Nasional.'],
  sj1912: ['Tiga Serangkai', '1912', 'serangkai', 'orang', 'Tahun 1912 terbit <b>SIM</b>: <b>S</b>arekat Islam, <b>I</b>ndische Partij, <b>M</b>uhammadiyah.'],
  sj1928: ['Sumpah Pemuda', '1928', 'pppi', 'bicara', 'Angkanya kembar: <b>28</b>-10-19<b>28</b>. Isinya tanah air, bangsa, dan bahasa persatuan.'],
  sj1945: ['Proklamasi', '1945', 'proklamasi', 'bendera', '<b>16</b> Rengasdengklok, <b>17</b> proklamasi, <b>18</b> UUD 1945 disahkan. Tiga hari berurutan.'],
  sj1949: ['KMB', '1949', 'kmb', 'dunia', '<b>LIhat REndang ROti Ketupat</b>: Linggarjati, Renville, Roem–Royen, KMB.'],
  sj1957: ['Deklarasi Djuanda', '1957', 'djuanda', 'kapal', '<b>13 Desember 1957</b>. Dari 3 mil menjadi 12 mil: laut tidak lagi memisahkan pulau.']
});

/* ---------- Misi ---------- */
GM.misi.museum.splice(2, 0, { id: 'nas-sejarah', n: 'Sejarah pergerakan nasional', adegan: 'nas-sejarah', batas: [3, 7], langkah: [
  { t: 'dialog', siapa, mood: 'sedih', judul: 'Malam sebelum pameran', teks: 'Gawat! Besok pameran dibuka, tetapi <b>keterangan semua foto sejarah hilang</b>. Hanya mesin waktu ini yang bisa membantu. Maukah Anda pergi ke tiap zaman?', tombol: 'Saya siap' },
  { t: 'kenali', istilah: [
    ['api', 'Kedaerahan', 'Berjuang <b>sendiri-sendiri di daerahnya</b>. Inilah cara melawan sebelum 1908.', 'lukisan'],
    ['orang', 'Pergerakan nasional', 'Masa saat perjuangan dilakukan lewat <b>organisasi</b> untuk seluruh bangsa.', 'garis'],
    ['larang', 'Nonkooperasi', '<b>Tidak mau bekerja sama</b> dengan pemerintah kolonial. Contohnya sikap PNI.']] },
  { t: 'belajar', benda: {
    lukisan: ['api', 'Mengapa perlawanan lama mudah patah?', '<p>Diponegoro ditangkap saat <b>berunding</b> pada 1830, dan perang pun berakhir. Perlawanan waktu itu <b>bergantung pada satu tokoh</b> dan hanya di satu daerah.</p>', 'diponegoro', 'Satu tokoh ditangkap, <b>satu perlawanan padam</b>. Karena itu, sesudah 1908 yang dibangun adalah organisasi.'] } },
  { t: 'pilah', berdiri: [-.6, .5], judul: 'Pilah ciri perjuangan', tanya: 'Sebelum atau sesudah 1908?', tempat: { sebelum: 'Sebelum 1908', sesudah: 'Sesudah 1908' }, butir: [
    ['map', 'api', 'Perang fisik di daerah masing-masing', 'sebelum', 'Sebelum 1908 perjuangan bersifat <b>kedaerahan</b>.'],
    ['buku', 'orang', 'Berjuang lewat organisasi, pendidikan, dan pers', 'sesudah', 'Sesudah 1908 perjuangan <b>terorganisasi</b>.'],
    ['kertas', 'lencana', 'Bergantung pada satu raja atau ulama', 'sebelum', 'Akibatnya, perlawanan <b>mudah dipecah</b>.'],
    ['buku', 'buku', 'Dipimpin kaum terpelajar', 'sesudah', '<b>Kaum terpelajar</b> memimpin pergerakan nasional.']] },

  { t: 'babak', no: 'Babak 1', tahun: 1908, judul: 'Bangsa yang bangun', adegan: 'sj-1908' },
  { t: 'dialog', siapa, judul: 'Batavia, 1908', teks: 'Ini STOVIA, sekolah dokter bagi pemuda bumiputra. Di sinilah para pelajar mulai berpikir: <b>bangsa ini harus maju bersama</b>.' },
  { t: 'belajar', benda: {
    soetomo: ['buku', 'Boedi Oetomo, 20 Mei 1908', `<p>Didirikan <b>Soetomo</b> dan pelajar STOVIA atas gagasan <b>Wahidin Soedirohoesodo</b>. Bergerak di <b>pendidikan dan budaya</b>, bukan partai politik.</p>`, 'soetomo', 'Organisasi pertama, jadi tanggalnya <b>Hari Kebangkitan Nasional</b>.'],
    serangkai: ['orang', 'Tiga Serangkai, 1912', `<p><b>Douwes Dekker, Tjipto Mangoenkoesoemo, dan Soewardi Soerjaningrat</b> mendirikan <b>Indische Partij</b>. Inilah partai politik pertama yang terang-terangan menuntut kemerdekaan.</p><p>Soewardi kemudian memakai nama <b>Ki Hajar Dewantara</b>.</p>`, 'serangkai'],
    organisasi: ['catat', 'Organisasi lainnya', `<p data-f="tjokro"><b>1912</b> Sarekat Islam: <b>H.O.S. Tjokroaminoto</b>.</p><p data-f="dahlan"><b>1912</b> Muhammadiyah: <b>K.H. Ahmad Dahlan</b>.</p><p data-f="tamansiswa"><b>1922</b> Taman Siswa: <b>Ki Hajar Dewantara</b>.</p><p data-f="perhimpunan"><b>1925</b> Perhimpunan Indonesia: <b>Mohammad Hatta</b>.</p><p data-f="hasyim"><b>1926</b> Nahdlatul Ulama: <b>K.H. Hasjim Asy'ari</b>.</p><p data-f="pni"><b>1927</b> PNI: <b>Soekarno</b>. Tahun 1930 ia diadili Belanda di Bandung.</p>`, null, 'Tahun 1912 terbit <b>SIM</b>: <b>S</b>arekat Islam, <b>I</b>ndische Partij, <b>M</b>uhammadiyah.<br>Lalu 25, 26, 27 berurutan: <b>PI, NU, PNI</b>.'],
    stovia: ['gedung', 'Pelajar STOVIA', `<p>Pendidikan melahirkan <b>kaum terpelajar</b>. Mereka memimpin perjuangan dengan pena, rapat, dan organisasi.</p>`, 'stovia'] } },
  { t: 'cocok', judul: 'Siapa tokohnya?', teks: 'Pilih tokoh yang tepat untuk organisasi ini.', pasang: [['Boedi Oetomo, 1908', 'Soetomo'], ['Sarekat Islam', 'H.O.S. Tjokroaminoto'], ['Muhammadiyah, 1912', 'K.H. Ahmad Dahlan'], ['Taman Siswa, 1922', 'Ki Hajar Dewantara'], ['PNI, 1927', 'Soekarno']], pengecoh: ['Mohammad Yamin'], kecoh: '<b>Mohammad Yamin</b> merumuskan ikrar Sumpah Pemuda.', jelas: 'Keterangan foto 1908 sudah kembali. <b>Satu organisasi, satu tokoh</b> kini sudah terpasang.' },

  { t: 'babak', no: 'Babak 2', tahun: 1928, judul: 'Satu tanah air, satu bangsa', adegan: 'sj-1928' },
  { t: 'aksi', nama: 'biola', siapa: 'supratman', judul: 'Lagu di Kongres Pemuda II', teks: 'Malam penutupan, 28 Oktober 1928. W.R. Supratman memperdengarkan <b>Indonesia Raya</b> dengan biola…', sesudah: 'Lagu itu dimainkan <b>tanpa syair</b> karena ada pengawasan polisi kolonial. Kini lagu itu menjadi lagu kebangsaan.' },
  { t: 'belajar', benda: {
    pppi: ['orang', 'Dua Kongres Pemuda', `<p><b>Kongres I</b> (1926) menyamakan pandangan, tetapi belum ada ikrar.</p><p><b>Kongres II</b> (27–28 Oktober 1928) dipimpin <b>Soegondo Djojopoespito</b>.</p><p data-f="yamin">Rumusan ikrarnya ditulis <b>Mohammad Yamin</b>.</p>`, 'pppi'],
    ikrar: ['bicara', 'Isi Sumpah Pemuda', `<p>Bertumpah darah satu, <b>tanah Indonesia</b>. Berbangsa satu, <b>bangsa Indonesia</b>. Menjunjung bahasa persatuan, <b>bahasa Indonesia</b>.</p>`, 'ikrar', 'Angkanya kembar: <b>28</b> Oktober 19<b>28</b>. Isinya <b>tanah, bangsa, bahasa</b>.'],
    kalender: ['hari30', 'Kongres Perempuan I', `<p><b>22 Desember 1928</b> di Yogyakarta. Tanggal ini menjadi dasar <b>Hari Ibu</b>.</p>`, 'perempuan', 'Tahunnya sama: <b>1928</b>. Pemuda pada Oktober, perempuan pada Desember.'] } },
  { t: 'pilih', siapa: 'pemuda', judul: 'Peserta kongres bertanya', teks: '"Saya anggota Jong Java. Setelah ikrar ini, apakah saya harus melupakan bahwa saya orang Jawa?"', opsi: [
    ['Tidak. Kita tetap punya asal-usul, tetapi mendahulukan identitas sebagai satu bangsa', 1, 'Sumpah Pemuda menempatkan <b>identitas kebangsaan di atas identitas daerah</b>, tanpa menghapus asal-usul.'],
    ['Ya. Semua budaya daerah dihapus agar bersatu', 0, 'Sumpah Pemuda <b>menyatukan</b>, bukan menghapus keragaman.'],
    ['Itu tidak penting, karena sejak hari ini Indonesia sudah merdeka', 0, 'Belum. Kemerdekaan baru dinyatakan pada <b>17 Agustus 1945</b>.']] },

  { t: 'babak', no: 'Babak 3', tahun: 1945, judul: 'Tiga hari yang menentukan', adegan: 'sj-1945' },
  { t: 'kenali', istilah: [
    ['catat', 'BPUPKI', 'Badan yang <b>menyelidiki persiapan kemerdekaan</b>. Membahas dasar negara dan rancangan UUD.', 'bpupki'],
    ['nyatakan', 'Panitia Sembilan', 'Sembilan tokoh yang menyusun <b>Piagam Jakarta</b> pada 22 Juni 1945.', 'bpupki'],
    ['gedung', 'PPKI', 'Panitia pengganti BPUPKI. Pada 18 Agustus 1945 panitia ini <b>mengesahkan UUD 1945</b>.', 'kalender']] },
  { t: 'belajar', benda: {
    bpupki: ['catat', 'Dua sidang BPUPKI', `<p><b>Sidang I</b> (29 Mei–1 Juni): <b>dasar negara</b>. <b>Sidang II</b> (10–17 Juli): <b>rancangan UUD</b>.</p>`, 'bpupki', '<b>Dasar dulu, baru undang-undangnya</b>. Rumah pun mulai dari fondasi.'],
    naskah: ['amanah', 'Lahirnya naskah', '<p data-f="maeda">Dirumuskan di rumah <b>Laksamana Maeda</b> menjelang pagi 17 Agustus.</p><p data-f="naskah">Lalu <b>diketik Sayuti Melik</b> dan ditandatangani <b>Soekarno dan Hatta</b> atas nama bangsa Indonesia.</p>', null, '<b>Maeda</b> memberi tempat, <b>Melik</b> mengetik. Sama-sama berawalan M.'],
    kalender: ['hari30', '16 dan 18 Agustus', '<p data-f="dengklok"><b>16</b>: golongan muda membawa Soekarno dan Hatta ke <b>Rengasdengklok</b> agar proklamasi segera dilakukan tanpa campur tangan Jepang.</p><p data-f="ppki"><b>18</b>: PPKI mengesahkan UUD 1945 serta memilih presiden dan wakilnya.</p>', null, 'Tiga hari berurutan: <b>16 didesak, 17 merdeka, 18 punya UUD</b>.'],
    mik: ['bendera', 'Proklamasi, 17 Agustus 1945', '<p>Pukul 10 pagi, Soekarno membacakan proklamasi di <b>Jalan Pegangsaan Timur 56, Jakarta</b>, didampingi Mohammad Hatta. Foto ini diambil <b>Frans Mendur</b>.</p>', 'proklamasi', 'Ingat alamat rumahnya: <b>Pegangsaan Timur 56</b>.'] } },
  { t: 'aksi', nama: 'bendera', judul: 'Merah Putih dikibarkan', teks: 'Setelah naskah dibacakan, bendera jahitan <b>Fatmawati</b> dinaikkan perlahan…', sesudah: `Inilah saat Indonesia berdiri sebagai <b>negara merdeka</b>.`, foto: 'bendera' },
  { t: 'urut', judul: 'Menuju proklamasi', teks: 'Peristiwa mana yang terjadi paling awal?', butir: ['Sidang pertama BPUPKI', 'Piagam Jakarta', 'PPKI dibentuk', 'Rengasdengklok', 'Proklamasi', 'UUD 1945 disahkan'], salah: 'Ingat urutannya: <b>BPUPKI, Piagam Jakarta, PPKI</b>, lalu proklamasi.', jelas: '29 Mei, 22 Juni, 7 Agustus, 16 Agustus, <b>17 Agustus</b>, 18 Agustus 1945.' },
  { t: 'cari', di: 'naskah', judul: 'Periksa keterangan pameran', teks: 'Ketuk <b>tiga</b> keterangan yang salah.', baris: [
    ['Naskah diketik oleh Sayuti Melik', 0, 'Benar, <b>Sayuti Melik</b> yang mengetiknya.'], ['UUD 1945 disahkan pada 17 Agustus 1945', 1, 'UUD disahkan PPKI pada <b>18 Agustus</b>, sehari setelah proklamasi.'], ['Naskah dirumuskan di rumah Laksamana Maeda', 0, 'Benar, rumah itu dianggap aman dari Jepang.'],
    ['PPKI dibentuk lebih dulu daripada BPUPKI', 1, 'Terbalik. <b>PPKI menggantikan BPUPKI</b>.'], ['Sidang pertama BPUPKI membahas dasar negara', 0, 'Benar. Rancangan UUD dibahas di sidang kedua.'], ['Rengasdengklok terjadi setelah proklamasi', 1, 'Terjadi <b>16 Agustus</b>, sehari sebelum proklamasi.']], jelas: 'Keterangan foto 1945 sudah benar: <b>16 didesak, 17 merdeka, 18 punya UUD</b>.' },

  { t: 'babak', no: 'Babak 4', tahun: 1949, judul: 'Mempertahankan kemerdekaan', adegan: 'sj-1949' },
  { t: 'kenali', istilah: [
    ['tentara', 'Agresi militer', '<b>Serangan militer Belanda</b> setelah Indonesia merdeka: I pada 1947 dan II pada 1948.', 'renville'],
    ['dunia', 'KMB', '<b>Konferensi Meja Bundar</b> di Den Haag. Setelahnya, Belanda mengakui kedaulatan Indonesia.', 'kmb']] },
  { t: 'belajar', benda: {
    surabaya: ['suara', 'Surabaya, 10 November 1945', `<p>Rakyat Surabaya bertempur melawan tentara Inggris. Pidato <b>Bung Tomo</b> membakar semangat mereka.</p>`, 'surabaya', 'Tanggalnya menjadi <b>Hari Pahlawan</b>.'],
    linggarjati: ['catat', 'Linggarjati, 1947', `<p>Dirundingkan November 1946, <b>ditandatangani 25 Maret 1947</b>.</p><p data-f="agresi">Beberapa bulan kemudian, <b>21 Juli 1947</b>, Belanda melancarkan <b>Agresi Militer I</b>.</p>`, 'linggarjati'],
    renville: ['kapal', 'Renville, 1948', `<p>Ditandatangani <b>17 Januari 1948</b> di atas kapal Amerika, <b>USS Renville</b>.</p><p data-f="yogya">Pada <b>19 Desember 1948</b>, Belanda menyerang lagi: <b>Agresi Militer II</b>.</p>`, 'renville', 'Polanya berulang: <b>berunding, diserang, berunding, diserang</b>.'],
    yogya: ['tentara', 'Yogyakarta, 1949', '<p data-f="monumen"><b>1 Maret</b>: Serangan Umum di Yogyakarta membuktikan kepada dunia bahwa Indonesia masih ada.</p><p><b>7 Mei</b>: Perjanjian <b>Roem–Royen</b> membuka jalan ke Konferensi Meja Bundar.</p><p data-f="kembali"><b>6 Juli</b>: Soekarno kembali ke Yogyakarta dan disambut lautan rakyat.</p>', null, 'Tiga langkah tahun 1949: <b>menyerang</b> (Maret), <b>berunding</b> (Mei), <b>pulang</b> (Juli).'],
    kmb: ['dunia', 'Konferensi Meja Bundar, 1949', '<p>Hatta memimpin delegasi Indonesia di <b>Den Haag</b>.</p><p data-f="daulat">Pada <b>27 Desember 1949</b>, Belanda <b>mengakui kedaulatan</b> Indonesia.</p><p>Pada <b>17 Agustus 1950</b>, Indonesia kembali menjadi negara kesatuan.</p>', 'kmb', 'Urutan perundingan: <b>LI</b>hat <b>RE</b>ndang <b>RO</b>ti <b>K</b>etupat, yaitu <b>LI</b>nggarjati, <b>RE</b>nville, <b>RO</b>em–Royen, <b>K</b>MB.'] } },
  { t: 'urut', judul: 'Susun jalan ke kedaulatan', teks: 'Peristiwa mana yang paling awal?', butir: ['Linggarjati', 'Agresi Militer I', 'Renville', 'Agresi Militer II', 'Roem–Royen', 'KMB'], salah: 'Ingat <b>LIhat REndang ROti Ketupat</b>, dan agresi terjadi setelah dua perundingan pertama.', jelas: '1947 Linggarjati dan Agresi I, 1948 Renville dan Agresi II, <b>1949 Roem–Royen dan KMB</b>.' },

  { t: 'babak', no: 'Babak 5', tahun: 1957, judul: 'Laut yang menyatukan', adegan: 'sj-1957' },
  { t: 'dialog', siapa, mood: 'curiga', judul: 'Ada kapal asing di antara pulau', teks: 'Garis merah menandai laut milik Indonesia: hanya <b>3 mil</b> dari tiap pulau, aturan peninggalan Belanda. Kapal asing <b>bebas lewat di sela pulau kita</b>.' },
  { t: 'aksi', nama: 'satukan', judul: 'Deklarasi Djuanda, 13 Desember 1957', teks: 'Perdana Menteri Djuanda mengumumkan sikap baru…', sesudah: 'Laut <b>di antara pulau adalah bagian wilayah Indonesia</b>. Batasnya ditarik 12 mil dari garis yang menghubungkan pulau terluar. Kapal asing boleh melintas secara damai, tetapi harus <b>menghormati kedaulatan kita</b>. Konsep <b>negara kepulauan</b> ini diakui dunia dalam <b>UNCLOS 1982</b>.', foto: 'djuanda', kait: 'Dulu laut <b>memisahkan</b> pulau. Sejak Djuanda, laut <b>menghubungkan</b> pulau.' },

  { t: 'babak', no: 'Kembali', tahun: 2026, judul: 'Pameran siap dibuka', adegan: 'nas-sejarah' },
  { t: 'cocok', judul: 'Pasang makna tiap tahun', teks: 'Pilih makna yang tepat.', pasang: [['1908', 'Lahirnya kesadaran berorganisasi'], ['1928', 'Lahirnya tekad persatuan'], ['1945', 'Lahirnya negara merdeka'], ['1957', 'Utuhnya wilayah darat dan laut']], jelas: '<b>Sadar, bersatu, merdeka, utuh</b>. Itulah garis waktu bangsa kita.' },
  { t: 'kilat', judul: 'Pengunjung pertama datang', teks: 'Pengunjung ingin tahu banyak hal. Jawab <b>delapan pertanyaan</b> dari ingatan. Yang belum tepat akan muncul lagi.', soal: [
    ['Peristiwa apa yang ada di foto ini?', ['Pembacaan proklamasi', 'Kongres Pemuda II', 'Konferensi Meja Bundar', 'Sidang BPUPKI'], 'Soekarno membacakan proklamasi pada <b>17 Agustus 1945</b>.', 'proklamasi'],
    ['Mengapa 20 Mei menjadi Hari Kebangkitan Nasional?', ['Boedi Oetomo berdiri pada tanggal itu', 'Sumpah Pemuda diikrarkan pada tanggal itu', 'PNI didirikan pada tanggal itu', 'BPUPKI mulai bersidang pada tanggal itu'], 'Boedi Oetomo berdiri <b>20 Mei 1908</b>.'],
    ['Partai politik apa yang didirikan tiga tokoh ini?', ['Indische Partij', 'Sarekat Islam', 'Perhimpunan Indonesia', 'PNI'], 'Mereka adalah <b>Tiga Serangkai</b>, pendiri Indische Partij pada 1912.', 'serangkai'],
    ['Apa makna utama Sumpah Pemuda?', ['Identitas bangsa di atas identitas daerah', 'Indonesia merdeka secara hukum', 'Budaya daerah dihapus', 'Perlawanan bersenjata dimulai'], 'Maknanya <b>persatuan</b>, bukan kemerdekaan secara hukum.', 'ikrar'],
    ['Perundingan ini berlangsung di atas kapal. Apa namanya?', ['Renville', 'Linggarjati', 'Roem–Royen', 'KMB'], 'Namanya diambil dari kapal <b>USS Renville</b>, Januari 1948.', 'renville'],
    ['Apa yang disahkan PPKI pada 18 Agustus 1945?', ['UUD 1945', 'Piagam Jakarta', 'Naskah proklamasi', 'Sumpah Pemuda'], '<b>16 didesak, 17 merdeka, 18 punya UUD</b>.', 'ppki'],
    ['Kapan Belanda mengakui kedaulatan Indonesia?', ['27 Desember 1949', '17 Agustus 1945', '7 Mei 1949', '17 Agustus 1950'], 'Pengakuan itu diberikan setelah <b>Konferensi Meja Bundar</b>.'],
    ['Apa inti Deklarasi Djuanda?', ['Laut di antara pulau adalah wilayah Indonesia', 'Indonesia kembali menjadi negara kesatuan', 'Indonesia menjadi anggota PBB', 'Laut Indonesia hanya 3 mil dari tiap pulau'], 'Darat dan laut menjadi <b>satu kesatuan wilayah</b> sejak 13 Desember 1957.']] },
  { t: 'dialog', siapa, mood: 'senang', judul: 'Pameran selamat', teks: 'Semua keterangan foto sudah kembali. Terima kasih! Simpan <b>enam kartu</b> ini sebagai kenang-kenangan perjalanan Anda.', tombol: 'Terima kartu' },
  { t: 'kartu', id: ['sj1908', 'sj1912', 'sj1928', 'sj1945', 'sj1949', 'sj1957'] }
], ringkas: [['#1908', 'Boedi Oetomo: <b>kebangkitan nasional</b>'], ['#1928', 'Sumpah Pemuda: <b>persatuan</b>'], ['#1945', 'Proklamasi: <b>kemerdekaan</b>'], ['#1957', 'Deklarasi Djuanda: <b>laut dan darat utuh</b>']] });
}
