/* Misi Stasiun Deret (Deret Angka). Format: GM.logika di assets/game/logika.js, tampilan papan di assets/game/peraga.js. Opsi pertama selalu benar. */
{
const { R, T, D, TB } = GM.peraga, H = 'Deret Angka';

GM.logika('stasiun', H, 'der-aritm', 'Selisih tetap dan selisih bertingkat', {
  buka: 'Tiap gerbong kereta ini punya nomor. Tugas Anda menemukan <b>nomor gerbong berikutnya</b>.',
  kenali: [['kereta', 'Deret', 'Angka yang <b>berurutan menurut pola</b>.'], ['#U₁ U₂', 'Suku', '<b>Tiap angka</b> dalam deret. Gerbong pertama = suku ke-1.'], ['#+3', 'Selisih (beda)', 'Jarak dari <b>satu suku ke suku berikutnya</b>.'], ['#+3 +6|+9', 'Selisih bertingkat', 'Selisihnya <b>ikut berubah</b> dengan pola sendiri.']],
  contoh: { soal: 'Lanjutkan deret 2, 5, 11, 20, 32, …', tahap: [
    [D('2 5 11 20 32 ?'), 'Angkanya naik pelan. Coba cari <b>selisihnya</b>.'],
    [D('2 5 11 20 32 ?', { b: '+3 +6 +9 +12' }), 'Selisihnya 3, 6, 9, 12. <b>Tidak tetap</b>, tetapi berpola.'],
    [D('2 5 11 20 32 ?', { b: '+3 +6 +9 +12 .', bb: '+3 +3 +3' }), 'Cari selisih dari selisihnya: <b>selalu +3</b>.'],
    [D('2 5 11 20 32 ?', { b: '+3 +6 +9 +12 +15', bb: '+3 +3 +3 +3' }), 'Selisih berikutnya 12 + 3 = <b>15</b>.'],
    [D('2 5 11 20 32 y:47', { b: '+3 +6 +9 +12 +15', bb: '+3 +3 +3 +3' }), '32 + 15 = <b>47</b>.']] },
  bersama: { soal: 'Lanjutkan deret 4, 6, 10, 16, 24, …', tahap: [
    { v: D('4 6 10 16 24 ?'), q: 'Selisih antarsukunya?', p: 'Kurangkan tiap angka dengan angka di kirinya.', o: ['2, 4, 6, 8', '2, 4, 8, 16', '2, 2, 2, 2', '2, 3, 4, 5'], vb: D('4 6 10 16 24 ?', { b: '+2 +4 +6 +8' }), j: 'Selisihnya <b>2, 4, 6, 8</b>.' },
    { v: D('4 6 10 16 24 ?', { b: '+2 +4 +6 +8' }), q: 'Selisih berikutnya?', p: 'Selisihnya selalu naik 2.', o: ['+10', '+8', '+12', '+16'], vb: D('4 6 10 16 24 ?', { b: '+2 +4 +6 +8 +10', bb: '+2 +2 +2 +2' }), j: '8 + 2 = <b>10</b>.' },
    { v: D('4 6 10 16 24 ?', { b: '+2 +4 +6 +8 +10', bb: '+2 +2 +2 +2' }), q: 'Nomor gerbong berikutnya?', p: '24 ditambah 10.', o: ['34', '32', '36', '40'], vb: D('4 6 10 16 24 y:34', { b: '+2 +4 +6 +8 +10', bb: '+2 +2 +2 +2' }), j: '24 + 10 = <b>34</b>.' }] },
  sendiri: [
    { v: D('85 78 71 64 ?'), q: 'Suku berikutnya?', o: ['57', '58', '56', '71'], s: 'Selisihnya tetap, tetapi turun.', vb: D('85 78 71 64 y:57', { b: '−7 −7 −7 −7' }), j: 'Turun 7 tiap langkah: 64 − 7 = <b>57</b>.' },
    { v: D('3 4 7 12 19 ?'), q: 'Suku berikutnya?', o: ['28', '26', '30', '31'], s: 'Selisihnya 1, 3, 5, 7.', vb: D('3 4 7 12 19 y:28', { b: '+1 +3 +5 +7 +9', bb: '+2 +2 +2 +2' }), j: 'Selisih berikutnya 9: 19 + 9 = <b>28</b>.' },
    { v: D('50 49 46 41 ? 25'), q: 'Angka yang hilang?', o: ['34', '36', '33', '32'], s: 'Turunnya 1, 3, 5, lalu 7.', vb: D('50 49 46 41 y:34 25', { b: '−1 −3 −5 −7 −9' }), j: '41 − 7 = <b>34</b>. Cek: 34 − 9 = 25.' }],
  ringkas: [['#+3 +3', 'Mulai dari <b>selisih</b>'], ['#+3 +6|+9', 'Belum tetap? Cari <b>selisih dari selisih</b>'], ['#−7', 'Selisih boleh <b>turun</b>'], ['cari', 'Cek ulang dengan <b>suku terakhir</b>']]
});

GM.logika('stasiun', H, 'der-kali', 'Kali, bagi, dan campuran', {
  buka: 'Kereta ini melaju cepat. Kalau angkanya <b>meloncat jauh</b>, curigai perkalian.',
  kenali: [['#×2', 'Rasio', '<b>Pengali tetap</b> dari satu suku ke suku berikutnya.'], ['#3 6 12', 'Deret geometri', 'Deret yang <b>rasionya tetap</b>.'], ['#÷3', 'Pola bagi', 'Angkanya <b>mengecil cepat</b>, misalnya 81, 27, 9.'], ['#×2 +1', 'Pola campuran', '<b>Kali, lalu tambah atau kurang</b>.']],
  contoh: { soal: 'Lanjutkan deret 2, 3, 7, 22, 89, …', tahap: [
    [D('2 3 7 22 89 ?'), 'Dari 22 langsung ke 89. Loncatannya besar, jadi ada <b>perkalian</b>.'],
    [D('2 3 7 22 89 ?', { b: '. . . ×4_+1' }), 'Uji suku besar dulu. 22 × 4 = 88, <b>kurang 1</b> untuk menjadi 89.'],
    [D('2 3 7 22 89 ?', { b: '×1_+1 ×2_+1 ×3_+1 ×4_+1' }), 'Uji ke depan: pengalinya <b>1, 2, 3, 4</b>, selalu ditambah 1.'],
    [D('2 3 7 22 89 y:446', { b: '×1_+1 ×2_+1 ×3_+1 ×4_+1 ×5_+1' }), 'Berikutnya 89 × 5 + 1 = <b>446</b>.']] },
  bersama: { soal: 'Lanjutkan deret 3, 7, 15, 31, …', tahap: [
    { v: D('3 7 15 31 ?'), q: 'Kira-kira 31 berapa kali 15?', p: '15 × 2 = 30.', o: ['2 kali, lebih 1', '3 kali, kurang 1', '2 kali tepat', '1 kali, lebih 2'], vb: D('3 7 15 31 ?', { b: '. . ×2_+1' }), j: '15 × 2 + 1 = <b>31</b>.' },
    { v: D('3 7 15 31 ?', { b: '. . ×2_+1' }), q: 'Apakah pola itu cocok untuk 3 → 7 dan 7 → 15?', p: '3 × 2 + 1 dan 7 × 2 + 1.', o: ['Ya, keduanya cocok', 'Hanya 3 → 7', 'Hanya 7 → 15', 'Tidak ada'], vb: D('3 7 15 31 ?', { b: '×2_+1 ×2_+1 ×2_+1' }), j: 'Cocok semua. Polanya <b>× 2 + 1</b>.' },
    { v: D('3 7 15 31 ?', { b: '×2_+1 ×2_+1 ×2_+1 ×2_+1' }), q: 'Suku berikutnya?', p: '31 × 2 + 1.', o: ['63', '62', '47', '61'], vb: D('3 7 15 31 y:63', { b: '×2_+1 ×2_+1 ×2_+1 ×2_+1' }), j: '62 + 1 = <b>63</b>.' }] },
  sendiri: [
    { v: D('5 15 45 135 ?'), q: 'Suku berikutnya?', o: ['405', '270', '395', '225'], s: 'Bagi 15 dengan 5, lalu 45 dengan 15.', vb: D('5 15 45 135 y:405', { b: '×3 ×3 ×3 ×3' }), j: 'Rasio 3: 135 × 3 = <b>405</b>.' },
    { v: D('4 10 28 82 ?'), q: 'Suku berikutnya?', o: ['244', '246', '164', '242'], s: 'Uji × 3, lalu lihat selisihnya.', vb: D('4 10 28 82 y:244', { b: '×3_−2 ×3_−2 ×3_−2 ×3_−2' }), j: 'Pola × 3 − 2: 82 × 3 − 2 = <b>244</b>.' },
    { v: D('480 240 80 20 ?'), q: 'Suku berikutnya?', o: ['4', '10', '5', '2'], s: 'Pembaginya 2, 3, 4, …', vb: D('480 240 80 20 y:4', { b: '÷2 ÷3 ÷4 ÷5' }), j: 'Dibagi 2, 3, 4, lalu <b>5</b>: 20 ÷ 5 = <b>4</b>.' }],
  ringkas: [['#3 → 81', 'Loncat jauh = <b>perkalian</b>'], ['#89 ÷ 22', 'Uji dari <b>suku yang besar</b>'], ['#×2 +1', 'Lihat <b>sisa</b> setelah dikali'], ['#×1 ×2|×3', 'Pengalinya bisa <b>ikut naik</b>']]
});

GM.logika('stasiun', H, 'der-fibo', 'Jumlah atau hasil dua suku sebelumnya', {
  buka: 'Di kereta ini, <b>dua gerbong bekerja sama</b> membentuk gerbong berikutnya.',
  kenali: [['#1 1 2|3 5 8', 'Fibonacci', 'Tiap suku adalah <b>jumlah dua suku sebelumnya</b>.'], ['#a + b', 'Pola jumlah', 'Suku ke-3 = suku ke-1 <b>+</b> suku ke-2.'], ['#a × b', 'Pola hasil kali', 'Suku ke-3 = suku ke-1 <b>×</b> suku ke-2. Angkanya meledak cepat.'], ['#a + b + 1', 'Variasi', 'Kadang hasilnya <b>ditambah atau dikurangi</b> angka tetap.']],
  contoh: { soal: 'Lanjutkan deret 3, 4, 7, 11, 18, …', tahap: [
    [D('3 4 7 11 18 ?'), 'Selisihnya 1, 3, 4, 7. Mirip <b>deretnya sendiri</b>.'],
    [[D('b:3 b:4 y:7 11 18 ?'), R('b:3 + b:4 = y:7', { i: 'p' })], 'Uji: 3 + 4 = <b>7</b>. Cocok.'],
    [[D('3 b:4 b:7 y:11 18 ?'), R('b:4 + b:7 = y:11', { i: 'p' })], '4 + 7 = <b>11</b>. Cocok lagi.'],
    [[D('3 4 7 b:11 b:18 y:29'), R('b:11 + b:18 = y:29', { i: 'p' })], 'Berikutnya 11 + 18 = <b>29</b>.']] },
  bersama: { soal: 'Lanjutkan deret 2, 3, 6, 18, 108, …', tahap: [
    { v: D('b:2 b:3 y:6 18 108 ?'), q: 'Hubungan 2 dan 3 dengan 6?', p: '2 + 3 = 5, jadi bukan jumlah.', o: ['2 × 3', '2 + 3', '3 + 3 + 1', '3² − 2'], vb: [D('b:2 b:3 y:6 18 108 ?'), R('b:2 × b:3 = y:6', { i: 'p' })], j: '2 × 3 = <b>6</b>.' },
    { v: D('2 b:3 b:6 y:18 108 ?'), q: 'Apakah 3 dan 6 juga begitu?', p: '3 × 6 = …', o: ['Ya, 3 × 6 = 18', 'Tidak, 3 + 6 = 9', 'Tidak, 6 × 6 = 36'], vb: [D('2 b:3 b:6 y:18 108 ?'), R('b:3 × b:6 = y:18', { i: 'p' })], j: 'Pola terbukti: <b>hasil kali dua suku</b>.' },
    { v: D('2 3 6 b:18 b:108 ?'), q: 'Suku berikutnya?', p: '18 × 108 = 18 × 100 + 18 × 8.', o: ['1.944', '126', '1.844', '648'], vb: D('2 3 6 b:18 b:108 y:1.944'), j: '1.800 + 144 = <b>1.944</b>.' }] },
  sendiri: [
    { v: D('5 8 13 21 34 ?'), q: 'Suku berikutnya?', o: ['55', '47', '53', '68'], s: '21 + 34.', vb: D('5 8 13 b:21 b:34 y:55'), j: '21 + 34 = <b>55</b>.' },
    { v: D('1 3 5 9 15 ?'), q: 'Suku berikutnya?', o: ['25', ['24', 'Uji lagi: 1 + 3 = 4, tetapi sukunya 5. Ada <b>tambahan 1</b>.'], '21', '27'], s: '1 + 3 + 1 = 5.', vb: [D('1 3 5 b:9 b:15 y:25'), R('b:9 + b:15 + 1 = y:25', { i: 'p' })], j: 'Pola a + b + 1: 9 + 15 + 1 = <b>25</b>.' },
    { v: D('50 31 19 12 ?'), q: 'Suku berikutnya?', o: ['7', '5', '8', '6'], s: '50 − 31 = 19.', vb: [D('50 31 b:19 b:12 y:7'), R('b:19 − b:12 = y:7', { i: 'p' })], j: 'Pola selisih dua suku: 19 − 12 = <b>7</b>.' }],
  ringkas: [['#a + b', 'Uji <b>jumlah</b> dua suku'], ['#a × b', 'Uji <b>hasil kali</b> bila meledak'], ['#a − b', 'Mengecil? Uji <b>selisih</b>'], ['#+1', 'Waspada <b>tambahan tetap</b>']]
});

GM.logika('stasiun', H, 'der-lompat', 'Dua deret berselang (lompat)', {
  buka: 'Kadang dua kereta <b>digabung berselang-seling</b>. Kalau angkanya naik turun, pisahkan dulu.',
  kenali: [['#1 3 5', 'Suku ganjil', 'Gerbong di <b>urutan 1, 3, 5</b>, bukan angka ganjil.'], ['#2 4 6', 'Suku genap', 'Gerbong di <b>urutan 2, 4, 6</b>.'], ['jalur', 'Larik', '<b>Satu deret kecil</b> di dalam deret besar.'], ['putar', 'Berselang', 'Dua larik muncul <b>bergantian</b>.']],
  contoh: { soal: 'Lanjutkan deret 3, 20, 5, 18, 8, 16, 12, …', tahap: [
    [D('3 20 5 18 8 16 12 ?', { polos: 1 }), 'Naik, turun, naik, turun. Ini tanda <b>dua deret</b>.'],
    [D('b:3 g:20 b:5 g:18 b:8 g:16 b:12 ?', { polos: 1 }), 'Warnai bergantian: <b>biru</b> urutan ganjil, <b>hijau</b> urutan genap.'],
    [D('b:3 g:20 b:5 g:18 b:8 g:16 b:12 ?', { atas: '+2 +3 +4' }), 'Larik biru: 3, 5, 8, 12. Selisihnya <b>2, 3, 4</b>.'],
    [D('b:3 g:20 b:5 g:18 b:8 g:16 b:12 ?', { atas: '+2 +3 +4', bawah: '−2 −2 −2' }), 'Larik hijau: 20, 18, 16. Selalu <b>turun 2</b>.'],
    [D('b:3 g:20 b:5 g:18 b:8 g:16 b:12 y:14', { atas: '+2 +3 +4', bawah: '−2 −2 −2' }), 'Yang kosong giliran hijau: 16 − 2 = <b>14</b>.']] },
  bersama: { soal: 'Lanjutkan deret 2, 30, 4, 25, 8, 20, 16, …, …', tahap: [
    { v: D('b:2 g:30 b:4 g:25 b:8 g:20 b:16 ? ?', { polos: 1 }), q: 'Pola larik biru?', p: 'Baca hanya 2, 4, 8, 16.', o: ['× 2', '+ 2', '+ 4', '× 4'], vb: D('b:2 g:30 b:4 g:25 b:8 g:20 b:16 ? ?', { atas: '×2 ×2 ×2 ×2' }), j: 'Selalu <b>× 2</b>.' },
    { v: D('b:2 g:30 b:4 g:25 b:8 g:20 b:16 ? ?', { atas: '×2 ×2 ×2 ×2' }), q: 'Pola larik hijau?', p: 'Baca hanya 30, 25, 20.', o: ['− 5', '− 4', '÷ 2', '+ 5'], vb: D('b:2 g:30 b:4 g:25 b:8 g:20 b:16 ? ?', { atas: '×2 ×2 ×2 ×2', bawah: '−5 −5 −5' }), j: 'Selalu <b>turun 5</b>.' },
    { v: D('b:2 g:30 b:4 g:25 b:8 g:20 b:16 ? ?', { atas: '×2 ×2 ×2 ×2', bawah: '−5 −5 −5' }), q: 'Dua suku berikutnya, berurutan?', p: 'Giliran hijau dulu, baru biru.', o: [['15 dan 32'], ['32 dan 15', 'Angkanya benar, tetapi <b>urutannya terbalik</b>.'], '15 dan 24', '10 dan 32'], vb: D('b:2 g:30 b:4 g:25 b:8 g:20 b:16 y:15 y:32', { atas: '×2 ×2 ×2 ×2', bawah: '−5 −5 −5' }), j: 'Hijau 20 − 5 = <b>15</b>, biru 16 × 2 = <b>32</b>.' }] },
  sendiri: [
    { v: D('7 50 10 45 13 40 ?', { polos: 1 }), q: 'Suku berikutnya?', o: ['16', '35', '15', '43'], s: 'Urutan ke-7 ikut larik 7, 10, 13.', vb: D('b:7 g:50 b:10 g:45 b:13 g:40 y:16', { atas: '+3 +3 +3', bawah: '−5 −5' }), j: 'Larik ganjil naik 3: 13 + 3 = <b>16</b>.' },
    { v: D('1 5 3 10 9 20 27 ?', { polos: 1 }), q: 'Suku berikutnya?', o: ['40', '81', '30', '54'], s: 'Urutan ke-8 ikut larik 5, 10, 20.', vb: D('b:1 g:5 b:3 g:10 b:9 g:20 b:27 y:40', { atas: '×3 ×3 ×3', bawah: '×2 ×2 ×2' }), j: 'Larik genap × 2: 20 × 2 = <b>40</b>.' }],
  ringkas: [['#↑ ↓ ↑', 'Naik turun = <b>dua deret</b>'], ['palet', '<b>Warnai</b> berselang-seling'], ['jalur', 'Kerjakan <b>satu larik</b> dulu'], ['#15 , 32', 'Jaga <b>urutan</b> jawabannya']]
});

GM.logika('stasiun', H, 'der-vert', 'Deret vertikal dan pola khusus', {
  buka: 'Papan jadwal ini ditulis <b>ke bawah</b>. Isinya bilangan-bilangan istimewa.',
  kenali: [['tabel', 'Deret vertikal', 'Deret yang <b>dibaca dari atas ke bawah</b>. Caranya tetap sama.'], ['#1 4 9|16 25', 'Bilangan kuadrat', '1², 2², 3², 4², 5²: bilangan <b>dikali dirinya sendiri</b>.'], ['#1 8 27|64 125', 'Bilangan kubik', '1³, 2³, 3³, 4³, 5³: dikali <b>tiga kali</b>.'], ['#2 3 5 7|11 13', 'Bilangan prima', 'Hanya bisa dibagi <b>1 dan dirinya sendiri</b>.']],
  contoh: { soal: 'Lanjutkan deret ke bawah: 2, 5, 10, 17, 26, …', tahap: [
    [TB(['2', '5', '10', '17', '26', '?']), 'Baca dari atas. Angkanya <b>dekat dengan bilangan kuadrat</b>.'],
    [TB(['Suku|Kuadrat', '2|b:1', '5|b:4', '10|b:9', '17|b:16', '26|b:25', '?|b:36'], { h: 1 }), 'Tulis bilangan kuadrat di sampingnya: 1, 4, 9, 16, 25, <b>36</b>.'],
    [TB(['Suku|Kuadrat|Beda', '2|b:1|g:+1', '5|b:4|g:+1', '10|b:9|g:+1', '17|b:16|g:+1', '26|b:25|g:+1', '?|b:36|g:+1'], { h: 1 }), 'Setiap suku <b>lebih 1</b> dari kuadratnya.'],
    [TB(['Suku|Kuadrat|Beda', '2|b:1|g:+1', '5|b:4|g:+1', '10|b:9|g:+1', '17|b:16|g:+1', '26|b:25|g:+1', 'y:37|b:36|g:+1'], { h: 1 }), 'Suku berikutnya 36 + 1 = <b>37</b>.']] },
  bersama: { soal: 'Lanjutkan deret ke bawah: 0, 7, 26, 63, …', tahap: [
    { v: TB(['0', '7', '26', '63', '?']), q: 'Angka 26 dan 63 dekat dengan bilangan apa?', p: 'Ingat 27 dan 64.', o: ['Kubik: 27 dan 64', 'Kuadrat: 25 dan 49', 'Prima: 29 dan 61', 'Kelipatan 10'], vb: TB(['Suku|Kubik', '0|b:1', '7|b:8', '26|b:27', '63|b:64', '?|b:?'], { h: 1 }), j: '27 = 3³ dan 64 = 4³. <b>Bilangan kubik</b>.' },
    { v: TB(['Suku|Kubik', '0|b:1', '7|b:8', '26|b:27', '63|b:64', '?|b:?'], { h: 1 }), q: 'Kubik berikutnya?', p: '5 × 5 × 5.', o: ['125', '100', '81', '128'], vb: TB(['Suku|Kubik', '0|b:1', '7|b:8', '26|b:27', '63|b:64', '?|b:125'], { h: 1 }), j: '5³ = <b>125</b>.' },
    { v: TB(['Suku|Kubik', '0|b:1', '7|b:8', '26|b:27', '63|b:64', '?|b:125'], { h: 1 }), q: 'Jadi, suku yang dicari?', p: 'Tiap suku kurang 1 dari kubiknya.', o: ['124', '126', '125', '99'], vb: TB(['Suku|Kubik', '0|b:1', '7|b:8', '26|b:27', '63|b:64', 'y:124|b:125'], { h: 1 }), j: '125 − 1 = <b>124</b>.' }] },
  sendiri: [
    { v: TB(['2', '3', '5', '7', '11', '?']), q: 'Suku berikutnya?', o: ['13', '15', '12', '14'], s: 'Semuanya bilangan prima.', vb: TB(['2', '3', '5', '7', '11', 'y:13']), j: 'Prima setelah 11 adalah <b>13</b>.' },
    { v: TB(['81', '64', '49', '36', '?']), q: 'Suku berikutnya?', o: ['25', '23', '27', '16'], s: '9², 8², 7², 6², …', vb: TB(['81|9²', '64|8²', '49|7²', '36|6²', 'y:25|5²']), j: '5² = <b>25</b>.' },
    { v: TB(['3', '6', '11', '18', '27', '?']), q: 'Suku berikutnya?', o: ['38', '36', '40', '37'], s: 'Bandingkan dengan 1, 4, 9, 16, 25. Lebih berapa?', vb: TB(['3|1 + 2', '6|4 + 2', '11|9 + 2', '18|16 + 2', '27|25 + 2', 'y:38|36 + 2']), j: 'Kuadrat ditambah 2: 36 + 2 = <b>38</b>.' }],
  ringkas: [['tabel', 'Ke bawah = <b>sama saja</b>'], ['#1 4 9|16 25', 'Hafalkan <b>kuadrat</b>'], ['#1 8 27|64', 'Hafalkan <b>kubik</b>'], ['#n² + 1', 'Bisa <b>bergeser</b> sedikit']]
});

GM.logika('stasiun', H, 'der-tabel', 'Pola tabel dan matriks angka', {
  buka: 'Angka di papan ini disusun dalam tabel. <b>Setiap baris memakai rumus yang sama</b>.',
  kenali: [['tabel', 'Baris dan kolom', '<b>Baris</b> mendatar, <b>kolom</b> tegak.'], ['#3×3', 'Matriks', 'Angka yang <b>disusun dalam kotak</b> baris dan kolom.'], ['#a b → c', 'Rumus baris', 'Dua angka pertama <b>menghasilkan</b> angka ketiga.'], ['cari', 'Baris lengkap', 'Baris <b>tanpa tanda tanya</b>. Mulailah dari sini.']],
  contoh: { soal: 'Cari angka pengganti tanda tanya.', tahap: [
    [TB(['4|5|11', '6|7|29', '3|8|?']), 'Dua baris pertama lengkap. Cari rumusnya di sana.'],
    [[TB(['b:4|b:5|y:11', '6|7|29', '3|8|?']), R('b:4 × b:5 = 20 _ b:4 + b:5 = 9', { i: 'p' })], '11 di antara 9 dan 20. Kebetulan 20 − 9 = <b>11</b>.'],
    [[TB(['4|5|11', 'b:6|b:7|y:29', '3|8|?']), R('42 − 13 = y:29', { i: 'p' })], 'Uji baris kedua: 6 × 7 = 42, 6 + 7 = 13, <b>42 − 13 = 29</b>. Cocok.'],
    [[TB(['4|5|11', '6|7|29', 'b:3|b:8|y:13']), R('24 − 11 = y:13', { i: 'p' })], 'Baris ketiga: 3 × 8 = 24, 3 + 8 = 11, <b>24 − 11 = 13</b>.']] },
  bersama: { soal: 'Cari angka pengganti tanda tanya.', tahap: [
    { v: TB(['b:5|b:3|y:16', '7|2|45', '9|4|?']), q: 'Hubungan 5 dan 3 dengan 16?', p: '5² = 25 dan 3² = 9.', o: ['5² − 3²', '5 × 3 + 2', '5 + 3', '5² − 3'], vb: [TB(['b:5|b:3|y:16', '7|2|45', '9|4|?']), R('25 − 9 = y:16', { i: 'p' })], j: '25 − 9 = <b>16</b>. (5 × 3 + 1 juga 16, jadi harus diuji.)' },
    { v: TB(['5|3|16', 'b:7|b:2|y:45', '9|4|?']), q: 'Apakah cocok di baris kedua?', p: '7² − 2² = 49 − 4.', o: ['Cocok, hasilnya 45', 'Tidak, hasilnya 47', 'Tidak, hasilnya 14'], vb: [TB(['5|3|16', 'b:7|b:2|y:45', '9|4|?']), R('49 − 4 = y:45', { i: 'p' })], j: 'Cocok. Rumusnya <b>a² − b²</b>.' },
    { v: TB(['5|3|16', '7|2|45', 'b:9|b:4|?']), q: 'Angka yang dicari?', p: '81 − 16.', o: ['65', '77', '36', '56'], vb: TB(['5|3|16', '7|2|45', 'b:9|b:4|y:65']), j: '81 − 16 = <b>65</b>.' }] },
  sendiri: [
    { v: TB(['12|5|17', '9|14|23', '8|?|20']), q: 'Angka pengganti tanda tanya?', o: ['12', '28', '10', '14'], s: 'Kolom 3 = kolom 1 + kolom 2.', vb: TB(['12|5|17', '9|14|23', '8|y:12|20']), j: '20 − 8 = <b>12</b>.' },
    { v: TB(['2|3|10', '4|5|18', '6|1|?']), q: 'Angka pengganti tanda tanya?', o: ['14', '12', '7', '13'], s: 'Jumlahkan dua angka, lalu bandingkan dengan kolom 3.', vb: [TB(['2|3|10', '4|5|18', '6|1|y:14']), R('( b:6 + b:1 ) × 2', { i: 'p' })], j: '(a + b) × 2: (6 + 1) × 2 = <b>14</b>.' },
    { v: TB(['2|4|8', '3|6|12', '5|10|?']), q: 'Angka pengganti tanda tanya?', o: ['20', '15', '25', '50'], s: 'Baca mendatar: selalu × 2.', vb: TB(['2|4|8', '3|6|12', '5|10|y:20']), j: 'Tiap baris × 2: 10 × 2 = <b>20</b>.' }],
  ringkas: [['tabel', 'Mulai dari <b>baris lengkap</b>'], ['#a × b', 'Uji <b>kali, tambah, kurang</b>'], ['#a² − b²', 'Uji <b>selisih kuadrat</b>'], ['cari', 'Wajib cocok di <b>baris kedua</b>']]
});

GM.logika('stasiun', H, 'der-suken', 'Mencari suku ke-n dan jumlah n suku', {
  buka: 'Kereta ini punya puluhan gerbong. Kita cari nomor gerbong yang jauh <b>tanpa menghitung satu per satu</b>.',
  kenali: [['#Un', 'Un', '<b>Suku ke-n</b>. U₂₀ berarti gerbong ke-20.'], ['#a', 'Suku awal (a)', 'Angka di <b>gerbong pertama</b>.'], ['#b', 'Beda (b)', '<b>Selisih tetap</b> antargerbong.'], ['#Sn', 'Sn', '<b>Jumlah</b> n suku pertama.'], ['#r', 'Rasio (r)', '<b>Pengali tetap</b> pada deret geometri.']],
  contoh: { soal: 'Deret 5, 8, 11, 14, … Berapa suku ke-20?', tahap: [
    [D('5 8 11 14 … ?', { b: '+3 +3 +3 . .' }), 'Suku awal <b>a = 5</b>, beda <b>b = 3</b>.'],
    [[D('5 8 11 14 … ?', { b: '+3 +3 +3 . .' }), TB(['Gerbong ke-|1|2|3|20', 'Kali +3|0|1|2|y:19'], { k: 1 })], 'Gerbong ke-2 melompat 1 kali, ke-3 melompat 2 kali. Gerbong ke-20 melompat <b>19 kali</b>.'],
    [[R('b:5 + y:19 × g:3'), R('b:5 + 57 = r:62', { i: 'p' })], '5 + 19 × 3 = <b>62</b>.'],
    [T('Un = a + (n − 1) × b', 'y'), 'Inilah rumusnya. <b>n dikurangi 1</b> karena gerbong pertama tidak melompat.']] },
  bersama: { soal: 'Deret 4, 9, 14, 19, … Cari suku ke-15, lalu jumlah 15 suku pertama.', tahap: [
    { v: D('4 9 14 19 … ?', { b: '+5 +5 +5 . .' }), q: 'Untuk sampai ke suku ke-15, melompat berapa kali?', p: 'n − 1.', o: ['14 kali', '15 kali', '16 kali', '5 kali'], vb: R('b:4 + y:14 × g:5'), j: '15 − 1 = <b>14</b> kali.' },
    { v: R('b:4 + y:14 × g:5'), q: 'Suku ke-15?', p: '14 × 5 = 70.', o: ['74', '79', '70', '90'], vb: R('b:4 + 70 = r:74'), j: '4 + 70 = <b>74</b>.' },
    { v: [T('Sn = n ÷ 2 × (a + Un)', 'y'), R('15 ÷ 2 × ( b:4 + r:74 )')], q: 'Jumlah 15 suku pertama?', p: '4 + 74 = 78. Lalu 78 ÷ 2 = 39, kali 15.', o: ['585', '1.170', '555', '624'], vb: R('15 × 39 = y:585'), j: '15 × 39 = <b>585</b>.' }] },
  sendiri: [
    { v: D('100 96 92 88 … ?', { b: '−4 −4 −4 . .' }), q: 'Suku ke-12?', o: ['56', '52', '60', '48'], s: '100 − 11 × 4.', vb: R('100 − 11 × 4 = y:56'), j: '100 − 44 = <b>56</b>.' },
    { v: D('3 6 12 24 … ?', { b: '×2 ×2 ×2 . .' }), q: 'Suku ke-8?', o: ['384', '768', '192', '256'], s: 'Un = a × r pangkat (n − 1). 2 pangkat 7 = 128.', vb: R('3 × 128 = y:384'), j: '3 × 2⁷ = 3 × 128 = <b>384</b>.' },
    { v: [D('1 2 3 … 40', { b: '+1 +1 . .' }), T('S₄₀ = ?', 'r')], q: 'Jumlah 1 + 2 + 3 + … + 40?', o: ['820', '800', '840', '1.640'], s: '40 ÷ 2 × (1 + 40).', vb: R('20 × 41 = y:820'), j: '20 × 41 = <b>820</b>.' }],
  ringkas: [['#a+(n−1)b', 'Suku ke-n <b>aritmetika</b>'], ['#n/2(a+Un)', '<b>Jumlah</b> n suku'], ['#a×rⁿ⁻¹', 'Suku ke-n <b>geometri</b>'], ['#n − 1', 'Lompatan selalu <b>kurang satu</b>']]
});
}
