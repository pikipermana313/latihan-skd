/* Misi Galeri Bentuk (Figural). Format: GM.logika di assets/game/logika.js, papan di assets/game/peraga.js; sel gambar seperti assets/figural.js.
 * Opsi pertama selalu benar; aturan tiap gambar diperiksa ulang oleh ..\alat-soal\game\kunci-tiu.js. */
{
const { R, T, TB, GS, GA, G9 } = GM.peraga, S = 'Figural Serial', A = 'Figural Analogi', M = 'Figural Penalaran Matriks';
const f = (s, o) => ({ s, z: 30, ...o }), g = x => ({ f: x }), isi = (l, x) => l.map(q => q || x);
/* n titik (paling banyak 9) di tengah sel, jarak u */
const titik = (n, u = 26, z = 8, y0 = 50) => { const b = n <= 3 ? [n] : n === 4 ? [2, 2] : n === 5 ? [3, 2] : n === 6 ? [3, 3] : n === 7 ? [3, 3, 1] : n === 8 ? [3, 3, 2] : [3, 3, 3]; return b.flatMap((k, r) => [...Array(k)].map((_, i) => ({ s: 'circle', z, f: 1, x: 50 + (i - (k - 1) / 2) * u, y: y0 + (r - (b.length - 1) / 2) * u }))); };
const garis = n => [...Array(n)].map((_, i) => ({ s: 'line', z: 30, x: 50 + (i - (n - 1) / 2) * 15 }));

/* ---------- Serial ---------- */
{
const p = r => f('arrow', { r }), sudut = [[22, 22], [78, 22], [78, 78], [22, 78]], sel = (r, i) => [f('triangle', { r, z: 22 }), { s: 'circle', z: 9, f: 1, x: sudut[i][0], y: sudut[i][1] }], l = [sel(0, 0), sel(90, 1), sel(180, 2), null], k = x => f('square', { x, z: 14, f: 1 });
GM.logika('galeri', S, 'fs-rotasi', 'Serial: rotasi dan pergeseran', {
  buka: 'Selamat datang di Galeri Bentuk. Lukisan di sini <b>berputar dan bergeser</b> sedikit demi sedikit.',
  kenali: [['gambar', 'Serial', 'Deret gambar yang <b>berubah dengan pola tetap</b>.'], ['putar', 'Rotasi', '<b>Berputar</b> di tempat. Besarnya dalam derajat: 45°, 90°, 180°.'], ['jam', 'Searah jarum jam', 'Berputar <b>ke kanan</b>, seperti jarum jam: atas, kanan, bawah, kiri.'], ['#→', 'Pergeseran', '<b>Berpindah tempat</b> tanpa berputar.']],
  contoh: { soal: 'Gambar apa berikutnya?', tahap: [
    [GS([p(0), p(45), p(90), p(135), null]), 'Pilih satu unsur dan ikuti. Di sini hanya ada <b>panah</b>.'],
    [GS([p(0), p(45), p(90), p(135), null], '0° b:+45° . . .'), 'Dari gambar 1 ke 2, panah berputar <b>45° searah jarum jam</b>.'],
    [GS([p(0), p(45), p(90), p(135), null], '0° b:+45° b:+45° b:+45° b:+45°'), 'Cek gambar berikutnya: <b>selalu 45°</b>.'],
    [GS([p(0), p(45), p(90), p(135), p(180)], '0° b:+45° b:+45° b:+45° b:+45°'), 'Putar sekali lagi. Panah menunjuk <b>ke bawah</b>.']] },
  bersama: { soal: 'Ada dua unsur: segitiga dan titik. Ikuti satu per satu.', tahap: [
    { v: GS(l), q: 'Bagaimana segitiganya berubah?', p: 'Lihat ujung lancipnya: atas, kanan, bawah.', o: ['Berputar 90° searah jarum jam', 'Berputar 45° searah jarum jam', 'Tidak berubah', 'Berputar 90° berlawanan arah'], vb: GS(l, '0° 90° 180° r:?'), j: 'Ujungnya ke atas, kanan, bawah: <b>90° searah jarum jam</b>.' },
    { v: GS(l), q: 'Ke sudut mana titik berpindah berikutnya?', p: 'Kiri atas, kanan atas, kanan bawah, lalu …', o: ['Kiri bawah', 'Kiri atas', 'Tengah', 'Kanan atas'], j: 'Titik berjalan searah jarum jam ke <b>kiri bawah</b>.' },
    { v: GS(l), q: 'Pilih gambar berikutnya.', p: 'Ujung segitiga ke kiri dan titik di kiri bawah.', o: [g(sel(270, 3)), g(sel(270, 0)), g(sel(0, 3)), g(sel(90, 3))], vb: GS(isi(l, sel(270, 3))), j: 'Kedua unsur cocok: segitiga ke <b>kiri</b>, titik di <b>kiri bawah</b>.' }] },
  sendiri: [
    { v: GS([p(90), p(45), p(0), null]), q: 'Gambar berikutnya?', o: [g(p(315)), g(p(45)), g(p(270)), g(p(0))], s: 'Panah berputar berlawanan arah jarum jam.', vb: GS([p(90), p(45), p(0), p(315)]), j: 'Berputar <b>45° berlawanan arah</b>: menunjuk ke kiri atas.' },
    { v: GS([k(17), k(33), k(50), k(67), null]), q: 'Gambar berikutnya?', o: [g(k(83)), g(k(67)), g(k(50)), g(f('square', { x: 83, z: 14, f: 0 }))], s: 'Perhatikan letak dan isiannya.', vb: GS([k(17), k(33), k(50), k(67), k(83)]), j: 'Bergeser <b>satu langkah ke kanan</b>, isiannya tetap penuh.' }],
  ringkas: [['cari', 'Ikuti <b>satu unsur</b> dulu'], ['putar', 'Ukur putaran: <b>45° atau 90°</b>'], ['jam', 'Cek <b>arahnya</b>'], ['larang', 'Coret opsi yang <b>salah satu unsur</b>']]
});
}

{
const s3 = f('triangle'), s4 = f('square'), s5 = f('pentagon'), s6 = f('hexagon'), l = [titik(1), titik(3), titik(5), null], q = [garis(5), garis(4), garis(3), null], d = [titik(1), titik(2), titik(4), null];
GM.logika('galeri', S, 'fs-jumlah', 'Serial: jumlah bertambah atau berkurang', {
  buka: 'Di ruangan ini tugas Anda sederhana: <b>hitung</b>. Hitung sisi, titik, dan garis.',
  kenali: [['#3', 'Segitiga', 'Bangun bersisi <b>3</b>.'], ['#4', 'Persegi dan belah ketupat', 'Bangun bersisi <b>4</b>.'], ['#5', 'Segi lima', 'Bangun bersisi <b>5</b>.'], ['#6 7', 'Segi enam dan tujuh', 'Bersisi <b>6</b> dan <b>7</b>.'], ['#+1 −1', 'Pola jumlah', 'Jumlahnya <b>bertambah atau berkurang</b> dengan teratur.']],
  contoh: { soal: 'Gambar apa berikutnya?', tahap: [
    [GS([s3, s4, s5, null]), 'Bentuknya berganti-ganti. <b>Hitung sisinya</b>.'],
    [GS([s3, s4, s5, null], '3 4 5 r:?'), 'Sisinya 3, 4, 5: <b>bertambah satu</b>.'],
    [GS([s3, s4, s5, s6], '3 4 5 b:6'), 'Berikutnya bersisi <b>6</b>: segi enam.']] },
  bersama: { soal: 'Perhatikan titik-titiknya.', tahap: [
    { v: GS(l), q: 'Berapa jumlah titik tiap gambar?', p: 'Hitung dari kiri.', o: ['1, 3, 5', '1, 2, 3', '1, 3, 6', '1, 4, 5'], vb: GS(l, '1 3 5 r:?'), j: 'Titiknya <b>1, 3, 5</b>.' },
    { v: GS(l, '1 3 5 r:?'), q: 'Berapa titik di gambar berikutnya?', p: 'Selalu bertambah 2.', o: ['7', '6', '8', '9'], vb: GS(l, '1 3 5 b:7'), j: '5 + 2 = <b>7</b>.' },
    { v: GS(l, '1 3 5 b:7'), q: 'Pilih gambarnya.', p: 'Cari yang tepat 7 titik.', o: [g(titik(7)), g(titik(6)), g(titik(8)), g(titik(9))], vb: GS(isi(l, titik(7)), '1 3 5 b:7'), j: 'Ini yang berisi <b>7 titik</b>.' }] },
  sendiri: [
    { v: GS(q), q: 'Gambar berikutnya?', o: [g(garis(2)), g(garis(3)), g(garis(1)), g(garis(4))], s: 'Garisnya 5, 4, 3.', vb: GS(isi(q, garis(2)), '5 4 3 b:2'), j: 'Berkurang satu: <b>2 garis</b>.' },
    { v: GS(d), q: 'Gambar berikutnya?', o: [g(titik(8)), g(titik(6)), g(titik(5)), g(titik(7))], s: '1, 2, 4. Bertambahnya makin besar.', vb: GS(isi(d, titik(8)), '1 2 4 b:8'), j: 'Dikali 2 tiap langkah: <b>8 titik</b>.' }],
  ringkas: [['#3 4 5 6', 'Hitung <b>jumlah sisi</b>'], ['#1 3 5', 'Tulis <b>angkanya</b> di bawah gambar'], ['#+2', 'Lalu kerjakan seperti <b>deret angka</b>'], ['#×2', 'Bisa juga <b>dikali</b>']]
});
}

{
const c = x => f('circle', { f: x }), q = x => f('square', { f: x }), t = x => f('triangle', { f: x }), l = [c(0), q(2), c(1), q(0), c(2), null], d = x => [f('square', { z: 38 }), f('circle', { z: 15, f: x })];
GM.logika('galeri', S, 'fs-isi', 'Serial: isian dan pola bergantian', {
  buka: 'Cat di lukisan ini berganti-ganti: <b>kosong, setengah, penuh</b>. Temukan gilirannya.',
  kenali: [['#○', 'Kosong', 'Hanya <b>garis tepi</b>.'], ['#◐', 'Setengah', '<b>Separuh</b> bagian terisi.'], ['#●', 'Penuh', '<b>Seluruhnya</b> terisi.'], ['putar', 'Siklus', 'Pola yang <b>kembali ke awal</b> setelah beberapa langkah.']],
  contoh: { soal: 'Gambar apa berikutnya?', tahap: [
    [GS([q(0), q(2), q(1), q(0), q(2), null]), 'Bentuknya tetap persegi. Yang berubah hanya <b>isiannya</b>.'],
    [GS([q(0), q(2), q(1), q(0), q(2), null], 'kosong ½ penuh kosong ½ r:?'), 'Tulis isiannya di bawah gambar.'],
    [GS([q(0), q(2), q(1), q(0), q(2), null], 'b:1 b:2 b:3 g:1 g:2 r:3'), 'Berulang <b>tiap tiga gambar</b>. Yang kosong adalah giliran ke-3.'],
    [GS([q(0), q(2), q(1), q(0), q(2), q(1)], 'b:1 b:2 b:3 g:1 g:2 g:3'), 'Giliran ke-3 adalah <b>penuh</b>.']] },
  bersama: { soal: 'Bentuk dan isian berubah bersamaan. Pisahkan keduanya.', tahap: [
    { v: GS(l), q: 'Bentuk apa berikutnya?', p: 'Lingkaran, persegi, lingkaran, persegi, lingkaran, …', o: ['Persegi', 'Lingkaran', 'Segitiga'], j: 'Berselang dua: giliran <b>persegi</b>.' },
    { v: GS(l, 'kosong ½ penuh kosong ½ r:?'), q: 'Isian apa berikutnya?', p: 'Kosong, setengah, penuh, lalu berulang.', o: ['Penuh', 'Kosong', 'Setengah'], vb: GS(l, 'kosong ½ penuh kosong ½ b:penuh'), j: 'Siklus tiga: giliran <b>penuh</b>.' },
    { v: GS(l), q: 'Pilih gambarnya.', p: 'Persegi dan penuh.', o: [g(q(1)), g(c(1)), g(q(0)), g(q(2))], vb: GS(isi(l, q(1))), j: '<b>Persegi penuh</b> memenuhi kedua pola.' }] },
  sendiri: [
    { v: GS([t(1), t(0), t(1), t(0), null]), q: 'Gambar berikutnya?', o: [g(t(1)), g(t(0)), g(t(2)), g(f('triangle', { f: 1, r: 180 }))], s: 'Berselang dua: penuh, kosong.', vb: GS([t(1), t(0), t(1), t(0), t(1)]), j: 'Giliran <b>penuh</b>, dan arahnya tetap.' },
    { v: GS([d(1), d(2), d(0), d(1), null]), q: 'Gambar berikutnya?', o: [g(d(2)), g(d(0)), g(d(1)), g([f('circle', { z: 38 }), f('square', { z: 15, f: 2 })])], s: 'Bagian dalam: penuh, setengah, kosong, penuh, …', vb: GS([d(1), d(2), d(0), d(1), d(2)]), j: 'Setelah penuh, lingkaran dalam menjadi <b>setengah</b>.' }],
  ringkas: [['#○ ● ○ ●', 'Berselang <b>dua</b>'], ['#○ ◐ ●', 'Siklus <b>tiga</b>'], ['catat', '<b>Tulis isiannya</b>, jangan diingat'], ['cari', 'Bentuk dan isian <b>dipisah</b>']]
});
}

/* ---------- Analogi ---------- */
{
const t = o => f('triangle', o), m = o => f('semi', o), a = (x, y) => [f(x, { z: 38 }), f(y, { z: 14, f: 1 })];
GM.logika('galeri', A, 'fa-transform', 'Analogi gambar: perubahan', {
  buka: 'Gambar pertama berubah menjadi gambar kedua. <b>Lakukan perubahan yang sama</b> pada gambar ketiga.',
  kenali: [['#1→2|3→?', 'Analogi gambar', 'Hubungan gambar 1 dan 2 <b>sama</b> dengan gambar 3 dan jawabannya.'], ['putar', 'Putar', 'Arahnya berubah. <b>180° berarti terbalik</b>.'], ['#◁ ▷', 'Cermin', 'Kiri dan kanan <b>bertukar</b>, seperti di depan kaca.'], ['satu', 'Tukar luar dan dalam', 'Bentuk luar <b>menjadi bentuk dalam</b>, dan sebaliknya.']],
  contoh: { soal: 'Gambar 1 → 2, lalu gambar 3 → ?', tahap: [
    [GA([f('arrow', { r: 0 }), f('arrow', { r: 90 }), t({ f: 1 }), null]), 'Tutup dulu bagian kanan. Lihat <b>gambar 1 dan 2</b>.'],
    [[GA([f('arrow', { r: 0 }), f('arrow', { r: 90 }), t({ f: 1 }), null]), T('Berputar 90° searah jarum jam', 'y')], 'Sebutkan perubahannya: panah <b>berputar 90°</b> ke kanan.'],
    [[GA([f('arrow', { r: 0 }), f('arrow', { r: 90 }), t({ f: 1 }), t({ f: 1, r: 90 })]), T('Berputar 90° searah jarum jam', 'y')], 'Lakukan pada segitiga: ujungnya kini <b>ke kanan</b>. Isiannya tetap penuh.']] },
  bersama: { soal: 'Kali ini ada dua perubahan sekaligus.', tahap: [
    { v: GA([t({}), t({ r: 180, f: 1 }), m({}), null]), q: 'Bagaimana arahnya berubah?', p: 'Ujung segitiga dari atas ke bawah.', o: ['Terbalik (180°)', 'Berputar 90°', 'Tidak berubah'], j: 'Ujungnya kini di bawah: <b>180°</b>.' },
    { v: GA([t({}), t({ r: 180, f: 1 }), m({}), null]), q: 'Bagaimana isiannya berubah?', p: 'Bandingkan bagian dalamnya.', o: ['Kosong menjadi penuh', 'Penuh menjadi kosong', 'Tidak berubah'], j: '<b>Kosong menjadi penuh</b>.' },
    { v: GA([t({}), t({ r: 180, f: 1 }), m({}), null]), q: 'Pilih gambar jawabannya.', p: 'Setengah lingkaran, terbalik, penuh.', o: [g(m({ r: 180, f: 1 })), g(m({ f: 1 })), g(m({ r: 180 })), g(t({ r: 180, f: 1 }))], vb: GA([t({}), t({ r: 180, f: 1 }), m({}), m({ r: 180, f: 1 })]), j: 'Terbalik <b>dan</b> penuh. Bentuknya tetap setengah lingkaran.' }] },
  sendiri: [
    { v: GA([f('circle', { z: 36 }), f('circle', { z: 16 }), f('pentagon', { z: 36, f: 2 }), null]), q: 'Gambar yang tepat?', o: [g(f('pentagon', { z: 16, f: 2 })), g(f('pentagon', { z: 16 })), g(f('circle', { z: 16, f: 2 })), g(f('pentagon', { z: 36, f: 1 }))], s: 'Yang berubah hanya ukurannya.', vb: GA([f('circle', { z: 36 }), f('circle', { z: 16 }), f('pentagon', { z: 36, f: 2 }), f('pentagon', { z: 16, f: 2 })]), j: '<b>Mengecil</b>, isian tetap setengah.' },
    { v: GA([a('square', 'circle'), a('circle', 'square'), a('triangle', 'star'), null]), q: 'Gambar yang tepat?', o: [g(a('star', 'triangle')), g(a('triangle', 'star')), g(a('star', 'star')), g(a('circle', 'triangle'))], s: 'Bandingkan bentuk luar dan dalam.', vb: GA([a('square', 'circle'), a('circle', 'square'), a('triangle', 'star'), a('star', 'triangle')]), j: 'Luar dan dalam <b>bertukar</b>.' }],
  ringkas: [['bicara', 'Sebutkan perubahan <b>dengan kata</b>'], ['putar', 'Cek <b>arah</b>'], ['#○ → ●', 'Cek <b>isian</b>'], ['satu', 'Cek <b>ukuran dan luar-dalam</b>']]
});
}

{
const b = (s, x) => f(s, { f: x }), e = s => [[30, 30], [70, 30], [30, 70], [70, 70]].map(([x, y]) => ({ s, x, y, z: 14 })), n = (s, x) => [f(s, { z: 38 }), f('circle', { z: 12, f: x })];
GM.logika('galeri', A, 'fa-bentuk', 'Analogi gambar: bentuk dan isian', {
  buka: 'Kali ini <b>bentuknya</b> yang berubah, dan catnya ikut dibalik.',
  kenali: [['#3 → 4', 'Tambah sisi', 'Segitiga menjadi persegi: sisinya <b>bertambah satu</b>.'], ['#5 → 4', 'Kurang sisi', 'Segi lima menjadi persegi: sisinya <b>berkurang satu</b>.'], ['#○ ↔ ●', 'Isian dibalik', '<b>Kosong menjadi penuh</b>, penuh menjadi kosong.'], ['#1 → 4', 'Banyaknya berubah', 'Satu bentuk menjadi <b>beberapa bentuk kecil</b>.']],
  contoh: { soal: 'Gambar 1 → 2, lalu gambar 3 → ?', tahap: [
    [GA([b('triangle', 0), b('square', 1), b('pentagon', 1), null]), 'Hitung sisi gambar 1 dan 2.'],
    [[GA([b('triangle', 0), b('square', 1), b('pentagon', 1), null]), R('3 → b:4 _ kosong → b:penuh')], 'Sisinya <b>bertambah satu</b> dan isiannya <b>dibalik</b>.'],
    [[GA([b('triangle', 0), b('square', 1), b('pentagon', 1), null]), R('5 → b:6 _ penuh → b:kosong')], 'Terapkan: 5 menjadi <b>6</b>, penuh menjadi <b>kosong</b>.'],
    [GA([b('triangle', 0), b('square', 1), b('pentagon', 1), b('hexagon', 0)]), 'Jawabannya <b>segi enam kosong</b>.']] },
  bersama: { soal: 'Cari aturannya, lalu terapkan.', tahap: [
    { v: GA([b('hexagon', 1), b('pentagon', 0), b('square', 0), null]), q: 'Jumlah sisinya?', p: 'Segi enam menjadi segi lima.', o: ['Berkurang satu', 'Bertambah satu', 'Tetap'], j: '6 menjadi 5: <b>berkurang satu</b>.' },
    { v: GA([b('hexagon', 1), b('pentagon', 0), b('square', 0), null]), q: 'Gambar 3 kosong. Isian jawabannya?', p: 'Pada gambar 1 ke 2, isiannya dibalik.', o: ['Penuh', 'Kosong', 'Setengah'], j: 'Dibalik: kosong menjadi <b>penuh</b>.' },
    { v: GA([b('hexagon', 1), b('pentagon', 0), b('square', 0), null]), q: 'Pilih gambar jawabannya.', p: 'Bersisi 3 dan penuh.', o: [g(b('triangle', 1)), g(b('triangle', 0)), g(b('pentagon', 1)), g(b('square', 1))], vb: GA([b('hexagon', 1), b('pentagon', 0), b('square', 0), b('triangle', 1)]), j: '<b>Segitiga penuh</b>.' }] },
  sendiri: [
    { v: GA([f('circle'), e('circle'), f('diamond'), null]), q: 'Gambar yang tepat?', o: [g(e('diamond')), g(e('circle')), g(e('diamond').slice(0, 3)), g(e('diamond').map(x => ({ ...x, f: 1 })))], s: 'Satu bentuk menjadi empat yang kecil.', vb: GA([f('circle'), e('circle'), f('diamond'), e('diamond')]), j: '<b>Empat belah ketupat kecil</b>, tetap kosong.' },
    { v: GA([n('triangle', 1), n('square', 0), n('pentagon', 0), null]), q: 'Gambar yang tepat?', o: [g(n('hexagon', 1)), g(n('hexagon', 0)), g(n('square', 1)), g(n('heptagon', 1))], s: 'Sisi luar bertambah satu. Lingkaran dalam dibalik.', vb: GA([n('triangle', 1), n('square', 0), n('pentagon', 0), n('hexagon', 1)]), j: 'Luar menjadi <b>segi enam</b>, dalam menjadi <b>penuh</b>.' }],
  ringkas: [['#3 → 4', '<b>Hitung sisi</b>'], ['#○ ↔ ●', 'Cek isian <b>dibalik atau tetap</b>'], ['#1 → 4', 'Cek <b>banyaknya</b>'], ['larang', 'Aturannya sama, <b>bukan bentuknya</b>']]
});
}

{
const n = (s, k) => [f(s, { z: 42 }), ...titik(k, 15, 5, s === 'triangle' ? 58 : 50)], kanan = { 0: [78, 50], 90: [50, 78], 180: [22, 50], 270: [50, 22] }, p = (r, balik) => [f('arrow', { r }), { s: 'circle', z: 9, f: 1, x: kanan[balik ? (r + 180) % 360 : r][0], y: kanan[balik ? (r + 180) % 360 : r][1] }], d = (x, y) => [f(x, { z: 40 }), f(y, { z: 15 })];
/* jaring-jaring: daftar petak [kolom, baris], sisi u, ditaruh di tengah sel */
const jar = (...p) => { const u = 21, a = Math.max(...p.map(q => q[0])) + 1, t = Math.max(...p.map(q => q[1])) + 1; return [{ s: 'net', p: p.map(([x, y]) => [(x - a / 2) * u, (y - t / 2) * u, u, u]) }]; }, deret4 = [[0, 1], [1, 1], [2, 1], [3, 1]];
const l5 = [jar([0, 0], ...deret4, [0, 2]), jar([1, 0], ...deret4, [2, 2]), jar([0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]), jar([0, 0], ...deret4, [2, 0]), jar([0, 0], ...deret4, [3, 2])];
const l1 = [n('triangle', 3), n('square', 4), n('pentagon', 5), n('hexagon', 5), n('diamond', 4)], l2 = [p(0), p(90), p(180), p(90, 1), p(270)], l3 = ['square', 'hexagon', 'diamond', 'pentagon', 'hexagon'].map((s, i) => f(s, { r: i === 4 ? 90 : 0 })), l4 = [d('circle', 'circle'), d('square', 'square'), d('triangle', 'triangle'), d('pentagon', 'circle'), d('hexagon', 'hexagon')], G = i => ['Gambar ' + i, ...[1, 2, 3, 4, 5].filter(x => x !== i).map(x => 'Gambar ' + x)];
GM.logika('galeri', A, 'fa-beda', 'Ketidaksamaan (cari yang berbeda)', {
  buka: 'Satu dari lima lukisan ini <b>palsu</b>. Empat lainnya mengikuti aturan yang sama.',
  kenali: [['gambar', 'Ketidaksamaan', 'Mencari <b>satu gambar yang berbeda</b> dari empat lainnya.'], ['catat', 'Aturan bersama', 'Sifat yang <b>dimiliki empat gambar</b>. Cari ini dulu.'], ['cari', 'Unsur kecil', 'Pembedanya sering <b>titik, arah, atau jumlah</b>, bukan bentuk besarnya.'], ['kado', 'Jaring-jaring', 'Kubus yang <b>dibuka rata</b>. Enam petaknya harus menutup enam sisi yang berbeda.']],
  contoh: { soal: 'Gambar mana yang berbeda?', tahap: [
    [GS(l1, '1 2 3 4 5'), 'Bentuk luarnya memang berbeda-beda. Itu <b>belum tentu</b> aturannya.'],
    [[GS(l1, '1 2 3 4 5'), TB(['Gambar|1|2|3|4|5', 'Sisi|3|4|5|6|4', 'Titik|3|4|5|5|4'], { h: 1, k: 1 })], '<b>Hitung</b> sisi dan titiknya, lalu tulis.'],
    [[GS(l1, '1 2 3 r:4 5'), TB(['Gambar|1|2|3|r:4|5', 'Sisi|3|4|5|r:6|4', 'Titik|3|4|5|r:5|4'], { h: 1, k: 1 })], 'Aturannya: <b>titik = sisi</b>. Gambar <b>4</b> melanggar.']] },
  bersama: { soal: 'Lima panah dengan satu titik.', tahap: [
    { v: GS(l2, '1 2 3 4 5'), q: 'Pada gambar 1, titik ada di sisi mana panah?', p: 'Bayangkan Anda berjalan searah panah.', o: ['Di kanan', 'Di kiri', 'Di depan'], j: 'Titiknya di <b>sebelah kanan</b> arah panah.' },
    { v: GS(l2, '1 2 3 4 5'), q: 'Gambar mana yang titiknya di kiri panah?', p: 'Bandingkan gambar 2 dan 4. Panahnya sama-sama ke kanan.', o: G(4), vb: GS(l2, '1 2 3 r:4 5'), j: 'Gambar <b>4</b>. Panah ke kanan, tetapi titiknya di atas, yaitu di kirinya.' }] },
  sendiri: [
    { v: GS(l3, '1 2 3 4 5'), q: 'Gambar mana yang berbeda?', o: G(4), s: 'Hitung sisinya. Genap atau ganjil?', vb: GS(l3, '4 6 4 r:5 6'), j: 'Empat gambar bersisi <b>genap</b>. Gambar 4 bersisi 5.' },
    { v: GS(l4, '1 2 3 4 5'), q: 'Gambar mana yang berbeda?', o: G(4), s: 'Bandingkan bentuk luar dan dalam.', vb: GS(l4, '1 2 3 r:4 5'), j: 'Empat gambar punya bentuk luar dan dalam <b>sama</b>. Gambar 4 tidak.' },
    { v: GS(l5, '1 2 3 4 5'), q: 'Empat gambar dapat dilipat menjadi kubus. Gambar mana yang tidak?', o: G(4), s: 'Deret 4 petak menjadi dinding. Tutup dan alasnya harus di sisi yang berlawanan.', vb: GS(l5, '1 2 3 r:4 5'), j: 'Pada gambar 4, dua petak ada di <b>sisi yang sama</b>. Tutupnya dobel, alasnya terbuka.' }],
  ringkas: [['catat', 'Cari aturan <b>empat gambar</b>'], ['#3 4 5', '<b>Hitung</b> sisi dan titik'], ['putar', 'Cek <b>arah</b> dan letak'], ['cari', 'Perhatikan <b>unsur kecil</b>']]
});
}

/* ---------- Matriks ---------- */
{
const b = (s, x = 0) => f(s, { f: x, z: 32 }), C = 'circle', K = 'square', J = 'triangle';
const m1 = [b(C), b(K), b(J), b(K), b(J), b(C), b(J), b(C), null], m2 = [b(C, 0), b(K, 1), b(J, 2), b(K, 2), b(J, 0), b(C, 1), b(J, 1), b(C, 2), null], m3 = [b('star', 1), b('diamond', 1), b('hexagon', 1), b('hexagon', 0), b('star', 0), b('diamond', 0), b('diamond', 2), b('hexagon', 2), null];
GM.logika('galeri', M, 'fm-latin', 'Matriks: bentuk dan isian bergilir', {
  buka: 'Sembilan lukisan dalam kotak 3 × 3. Satu hilang. <b>Yang belum muncul</b> adalah jawabannya.',
  kenali: [['#3×3', 'Matriks', '<b>Tiga baris dan tiga kolom</b> gambar.'], ['#→', 'Baris', 'Dibaca <b>mendatar</b>.'], ['#↓', 'Kolom', 'Dibaca <b>dari atas ke bawah</b>.'], ['tabel', 'Bergilir (persegi latin)', 'Setiap bentuk muncul <b>tepat sekali</b> di tiap baris dan kolom.']],
  contoh: { soal: 'Gambar apa di kotak kosong?', tahap: [
    [G9(m1), 'Mulai dari baris yang lengkap.'],
    [G9(m1, [0, 1, 2]), 'Baris 1: <b>lingkaran, persegi, segitiga</b>. Masing-masing sekali.'],
    [G9(m1, [6, 7]), 'Baris 3 baru punya segitiga dan lingkaran. <b>Kurang persegi</b>.'],
    [G9(m1, [2, 5]), 'Cek kolom 3: segitiga dan lingkaran. <b>Kurang persegi</b> juga.'],
    [G9(isi(m1, b(K)), [8]), 'Baris dan kolom sepakat: <b>persegi</b>.']] },
  bersama: { soal: 'Sekarang bentuk dan isian sama-sama bergilir.', tahap: [
    { v: G9(m2, [6, 7]), q: 'Bentuk apa yang belum muncul di baris 3?', p: 'Sudah ada segitiga dan lingkaran.', o: ['Persegi', 'Segitiga', 'Lingkaran'], j: 'Kurang <b>persegi</b>.' },
    { v: G9(m2, [6, 7]), q: 'Isian apa yang belum muncul di baris 3?', p: 'Sudah ada penuh dan setengah.', o: ['Kosong', 'Penuh', 'Setengah'], j: 'Kurang <b>kosong</b>.' },
    { v: G9(m2, [2, 5]), q: 'Pilih gambarnya, lalu cek dengan kolom 3.', p: 'Persegi dan kosong.', o: [g(b(K, 0)), g(b(K, 1)), g(b(J, 0)), g(b(C, 0))], vb: G9(isi(m2, b(K, 0)), [8]), j: '<b>Persegi kosong</b> cocok di baris dan kolom.' }] },
  sendiri: [
    { v: G9(m3), q: 'Gambar di kotak kosong?', o: [g(b('star', 2)), g(b('star', 1)), g(b('star', 0)), g(b('hexagon', 2))], s: 'Bentuknya bergilir. Isiannya sama dalam satu baris.', vb: G9(isi(m3, b('star', 2)), [8]), j: 'Baris 3 kurang <b>bintang</b>, dan isian baris 3 selalu <b>setengah</b>.' }],
  ringkas: [['#→', 'Periksa <b>baris</b>'], ['#↓', 'Cocokkan dengan <b>kolom</b>'], ['cari', 'Cari yang <b>belum muncul</b>'], ['#○ + □', 'Bentuk dan isian <b>dipisah</b>']]
});
}

{
const p = r => f('arrow', { r: (r + 360) % 360 }), kisi = h => [...Array(8)].map((_, i) => h(i % 3, i / 3 | 0)).concat([null]), m1 = kisi((c, r) => p(c * 45 + r * 90)), m2 = kisi((c, r) => p(90 - c * 45 + r * 90)), d = (c, r) => f('circle', { x: 20 + 30 * c, y: 20 + 30 * r, z: 12, f: 1 }), m3 = kisi(d), t = (c, r) => f('triangle', { r: c * 90, f: [0, 2, 1][r] }), m4 = kisi(t);
GM.logika('galeri', M, 'fm-gerak', 'Matriks: rotasi dan pergeseran', {
  buka: 'Di matriks terakhir, gambarnya <b>bergerak</b> saat Anda berjalan ke kanan dan ke bawah.',
  kenali: [['#→', 'Gerak baris', 'Perubahan saat <b>pindah ke kanan</b>.'], ['#↓', 'Gerak kolom', 'Perubahan saat <b>pindah ke bawah</b>. Boleh berbeda dari gerak baris.'], ['putar', 'Rotasi', '<b>Berputar</b>. Ukur dari arah panah.'], ['#• →', 'Pergeseran', '<b>Berpindah tempat</b> tanpa berputar.']],
  contoh: { soal: 'Panah apa di kotak kosong?', tahap: [
    [G9(m1), 'Cari dulu gerak ke kanan.'],
    [G9(m1, [0, 1, 2]), 'Baris 1: panah berputar <b>45° searah jarum jam</b> tiap langkah.'],
    [G9(m1, [0, 3, 6]), 'Kolom 1: ke bawah berputar <b>90° searah jarum jam</b>.'],
    [G9(m1, [6, 7]), 'Baris 3: ke bawah, kiri bawah, lalu putar 45° lagi menjadi <b>kiri</b>.'],
    [G9(isi(m1, p(270)), [2, 5, 8]), 'Cek kolom 3: kanan, bawah, <b>kiri</b>. Tiap langkah 90°. Cocok.']] },
  bersama: { soal: 'Arah putar baris dan kolom bisa berbeda.', tahap: [
    { v: G9(m2, [0, 1, 2]), q: 'Gerak ke kanan pada baris 1?', p: 'Kanan, kanan atas, atas.', o: ['45° berlawanan arah jarum jam', '45° searah jarum jam', '90° searah jarum jam'], j: 'Berputar ke kiri: <b>45° berlawanan arah</b>.' },
    { v: G9(m2, [2, 5]), q: 'Gerak ke bawah pada kolom 3?', p: 'Atas, lalu kanan.', o: ['90° searah jarum jam', '90° berlawanan arah jarum jam', '45° searah jarum jam'], j: 'Atas ke kanan: <b>90° searah jarum jam</b>.' },
    { v: G9(m2, [2, 5]), q: 'Pilih panah di kotak kosong.', p: 'Dari kanan, putar 90° searah jarum jam.', o: [g(p(180)), g(p(90)), g(p(270)), g(p(135))], vb: G9(isi(m2, p(180)), [8]), j: 'Panah menunjuk <b>ke bawah</b>.' }] },
  sendiri: [
    { v: G9(m3), q: 'Gambar di kotak kosong?', o: [g(d(2, 2)), g(d(1, 2)), g(d(2, 1)), g(d(0, 2))], s: 'Ke kanan bergeser kanan. Ke bawah bergeser turun.', vb: G9(isi(m3, d(2, 2)), [8]), j: 'Titik berada di <b>pojok kanan bawah</b>.' },
    { v: G9(m4), q: 'Gambar di kotak kosong?', o: [g(t(2, 2)), g(t(1, 2)), g(t(2, 0)), g(t(2, 1))], s: 'Arah berubah menurut kolom. Isian berubah menurut baris.', vb: G9(isi(m4, t(2, 2)), [8]), j: 'Kolom 3 <b>terbalik</b> dan baris 3 <b>penuh</b>.' }],
  ringkas: [['#→', 'Ukur gerak <b>ke kanan</b>'], ['#↓', 'Ukur gerak <b>ke bawah</b>'], ['timbang', 'Jawaban harus cocok <b>dua arah</b>'], ['putar', 'Arah baris dan kolom <b>boleh beda</b>']]
});
}

{
const di = (n, f) => ({ s: 'square', z: 12, f, x: 22 + 28 * ((n - 1) % 3), y: 22 + 28 * ((n - 1) / 3 | 0) }), k = (...n) => n.map(i => di(i, 1)), w = (h, p) => [...h.map(i => di(i, 1)), ...p.map(i => di(i, 0))];
const m1 = [k(1, 3, 5), k(5, 9), k(1, 3, 9), k(2, 4), k(4, 8), k(2, 8), k(3, 6, 7), k(1, 6), null], m2 = [w([1, 4], [2]), w([3, 6], [2]), w([2], [3, 6]), w([7], [4, 8]), w([9], [6, 8]), w([6, 8], [9]), w([1, 5], [7]), w([3, 5], [9]), null];
const m3 = [k(1, 5), k(5, 9), k(1, 5, 9), k(3), k(3, 7), k(3, 7), k(2, 8), k(4, 8), null], m4 = [k(1, 5, 9), k(3, 5, 9), k(5, 9), k(2, 4, 6), k(4, 7), k(4), k(1, 6, 7, 8), k(3, 6, 8), null];
GM.logika('galeri', M, 'fm-gabung', 'Matriks: gabung, hilang, dan cermin', {
  buka: 'Di ruang ini, lukisan ketiga <b>lahir dari dua lukisan sebelumnya</b>. Cari tahu caranya.',
  kenali: [['#A + B', 'Gabung', 'Gambar 1 dan 2 <b>ditumpuk</b> menjadi gambar 3.'], ['#sama|hilang', 'Sama hilang', 'Kotak yang ada di <b>kedua gambar</b> dihapus.'], ['venn', 'Irisan', 'Hanya kotak yang ada di <b>kedua gambar</b> yang tersisa.'], ['#→ | ←', 'Cermin', 'Kiri menjadi kanan, atau atas menjadi bawah.'], ['#■ ↔ □', 'Balik warna', 'Penuh menjadi kosong, kosong menjadi penuh.']],
  contoh: { soal: 'Gambar apa di kotak kosong?', tahap: [
    [G9(m1), 'Tanyakan satu hal: <b>apa nasib kotak yang sama?</b>'],
    [G9(m1, [0, 1, 2]), 'Baris 1: kotak <b>tengah</b> ada di gambar 1 dan 2. Di gambar 3 kotak itu <b>hilang</b>.'],
    [G9(m1, [3, 4, 5]), 'Baris 2: kotak kiri tengah ada di keduanya, lalu <b>hilang</b> juga. Aturannya cocok.'],
    [G9(m1, [6, 7]), 'Baris 3: kotak <b>kanan tengah</b> ada di keduanya, jadi hilang. Sisanya digabung.'],
    [G9(isi(m1, k(1, 3, 7)), [8]), 'Tersisa kiri atas, kanan atas, dan kiri bawah.']] },
  bersama: { soal: 'Banyak kotaknya tetap tiga. Berarti bukan digabung.', tahap: [
    { v: G9(m2, [0, 1]), q: 'Apa yang terjadi dari gambar 1 ke gambar 2?', p: 'Dua kotak penuh di kiri pindah ke mana?', o: ['Dicerminkan kiri-kanan', 'Dicerminkan atas-bawah', 'Warnanya dibalik'], j: 'Kolom kiri pindah ke kanan: <b>cermin kiri-kanan</b>.' },
    { v: G9(m2, [1, 2]), q: 'Lalu dari gambar 2 ke gambar 3?', p: 'Tempatnya sama. Apa yang berubah?', o: ['Warnanya dibalik', 'Dicerminkan kiri-kanan', 'Kotak yang sama hilang'], j: 'Penuh menjadi kosong dan sebaliknya: <b>warna dibalik</b>.' },
    { v: G9(m2, [6, 7]), q: 'Pilih gambar untuk kotak kosong.', p: 'Tempat sama dengan gambar 2, warnanya dibalik.', o: [g(w([9], [3, 5])), g(w([3, 5], [9])), g(w([7], [1, 5])), g(w([3], [5, 9]))], vb: G9(isi(m2, w([9], [3, 5])), [8]), j: 'Kanan bawah <b>penuh</b>, dua lainnya <b>kosong</b>.' }] },
  sendiri: [
    { v: G9(m3), q: 'Gambar di kotak kosong?', o: [g(k(2, 4, 8)), g(k(2, 4)), g(k(8)), g(k(2, 4, 6, 8))], s: 'Di baris 1, kotak yang sama hilang atau tetap?', vb: G9(isi(m3, k(2, 4, 8)), [8]), j: 'Kotak yang sama <b>tetap ada</b>. Aturannya <b>tumpuk</b>.' },
    { v: G9(m4), q: 'Gambar di kotak kosong?', o: [g(k(6, 8)), g(k(1, 3, 7)), g(k(1, 3, 6, 7, 8)), g(k(6))], s: 'Gambar 3 selalu paling sepi. Kotak mana yang tersisa?', vb: G9(isi(m4, k(6, 8)), [8]), j: 'Hanya kotak yang ada di <b>kedua gambar</b> yang tersisa: irisan.' }],
  ringkas: [['tanya', 'Apa nasib <b>kotak yang sama</b>?'], ['#ramai|sepi', 'Ramai = <b>tumpuk</b>, sepi = <b>irisan</b>'], ['#3 → 3', 'Banyaknya tetap: <b>cermin</b> atau <b>warna</b>'], ['#↓', 'Baris gagal? Coba <b>kolom</b>']]
});
}
}
