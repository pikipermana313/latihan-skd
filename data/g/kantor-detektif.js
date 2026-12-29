/* Misi Kantor Detektif (Silogisme, Analitis, Induktif, Analogi Kata). Format: GM.logika di assets/game/logika.js, papan di assets/game/peraga.js. Opsi pertama selalu benar. */
{
const { R, T, TB, B, O, L, VN, SP } = GM.peraga, S = 'Silogisme', A = 'Penalaran Analitis', I = 'Penalaran Induktif', K = 'Analogi Kata', W = GM.W;

/* ---------- Silogisme ---------- */
{
const div = ['Sudah_divaksin', 'g', .9, 0, 1.9], per = ['Perawat', 'b', .6, -.2, 1, .3], peg = ['Pegawai', 'a', -1.2, -.2, 1.35, -.3, -1.35];
GM.logika('detektif', S, 'sil-kuantor', 'Semua, sebagian, dan tidak ada', {
  buka: 'Saya Pak Bram. Detektif yang baik hanya menyimpulkan <b>yang pasti</b>. Alat kita: gambar lingkaran.',
  kenali: [['catat', 'Premis', '<b>Pernyataan yang dianggap benar</b>. Ini bahan untuk menyimpulkan.', 'papan'], ['bicara', 'Simpulan', 'Pernyataan baru yang <b>pasti benar</b> berdasarkan premis.'], ['#Semua', 'Semua', '<b>Tanpa kecuali</b>. Lingkarannya berada di dalam lingkaran lain.'], ['venn', 'Sebagian', '<b>Paling sedikit satu</b>. Kedua lingkaran beririsan.'], ['#Tidak|ada', 'Tidak ada', '<b>Nol</b>. Kedua lingkaran terpisah.']],
  contoh: { soal: 'Semua perawat sudah divaksin. Sebagian pegawai adalah perawat.', tahap: [
    [L([div, per]), '<b>Semua perawat</b> sudah divaksin: lingkaran perawat masuk <b>seluruhnya</b>.'],
    [L([div, per, peg]), '<b>Sebagian pegawai</b> adalah perawat: lingkaran pegawai <b>memotong</b> lingkaran perawat.'],
    [L([div, per, peg], [['*', 'r', -.12, -.25]]), 'Orang di irisan ini <b>pegawai sekaligus perawat</b>. Ia pasti sudah divaksin.'],
    [[L([div, per, peg], [['*', 'r', -.12, -.25]]), T('Sebagian pegawai sudah divaksin', 'y')], 'Simpulan pasti: <b>sebagian pegawai sudah divaksin</b>. Pegawai lain belum diketahui.']] },
  bersama: { soal: 'Semua kucing punya ekor. Tidak ada katak yang punya ekor.', tahap: [
    { v: L([['Berekor', 'g', 0, 0, 1.7]]), q: 'Di mana lingkaran kucing?', p: 'Kata kuncinya “semua”.', o: ['Di dalam “berekor”', 'Memotong “berekor”', 'Terpisah dari “berekor”'], vb: L([['Berekor', 'g', 0, 0, 1.7], ['Kucing', 'b', 0, -.3, .9]]), j: '<b>Semua</b> kucing berekor, jadi masuk seluruhnya.' },
    { v: L([['Berekor', 'g', 0, 0, 1.7], ['Kucing', 'b', 0, -.3, .9]]), q: 'Di mana lingkaran katak?', p: 'Kata kuncinya “tidak ada”.', o: ['Terpisah dari “berekor”', 'Di dalam “berekor”', 'Memotong “berekor”'], vb: L([['Berekor', 'g', -1.3, 0, 1.7], ['Kucing', 'b', -1.3, -.3, .9], ['Katak', 'r', 1.7, 0, 1.1]]), j: '<b>Tidak ada</b> katak yang berekor, jadi terpisah.' },
    { v: L([['Berekor', 'g', -1.3, 0, 1.7], ['Kucing', 'b', -1.3, -.3, .9], ['Katak', 'r', 1.7, 0, 1.1]]), q: 'Simpulan yang pasti benar?', p: 'Apakah lingkaran kucing dan katak bersentuhan?', o: ['Tidak ada kucing yang merupakan katak', 'Sebagian kucing adalah katak', 'Semua yang berekor adalah kucing'], j: 'Kedua lingkaran terpisah: <b>tidak ada kucing yang merupakan katak</b>.' }] },
  sendiri: [
    { v: L([['Lulus', 'g', 0, 0, 1.7], ['Rajin', 'b', 0, -.3, .9]]), q: 'Semua yang rajin lulus. Mana yang pasti benar?', o: ['Sebagian yang lulus adalah orang rajin', ['Semua yang lulus rajin', 'Lingkaran “lulus” lebih besar. Mungkin ada yang lulus <b>tetapi tidak rajin</b>.'], 'Tidak ada yang lulus tanpa rajin'], s: 'Lingkaran “lulus” lebih besar daripada “rajin”.', j: 'Orang rajin ada di dalam “lulus”, jadi <b>sebagian yang lulus rajin</b>. Arahnya tidak boleh dibalik penuh.' },
    { v: L([['Guru', 'b', -1, 0, 1.4, -.5], ['Penulis', 'a', .9, 0, 1.4, -.25], ['Penyanyi', 'p', 2.7, 0, 1.2, .5]]), q: 'Sebagian guru adalah penulis. Sebagian penulis adalah penyanyi. Simpulannya?', o: ['Tidak ada simpulan pasti tentang guru dan penyanyi', 'Sebagian guru adalah penyanyi', 'Tidak ada guru yang penyanyi', 'Semua penulis adalah guru'], s: 'Lingkaran guru dan penyanyi bisa bertemu, bisa juga tidak.', j: 'Dua premis “sebagian” <b>tidak menghasilkan simpulan pasti</b>.' },
    { v: L([['Memakai_helm', 'g', .6, 0, 1.8], ['Kurir', 'b', .8, -.2, .95, .2], ['Mahasiswa', 'a', -1.1, -.2, 1.35, -.3, -1.35]]), q: 'Semua kurir memakai helm. Sebagian mahasiswa adalah kurir. Mana yang pasti?', o: ['Sebagian mahasiswa memakai helm', 'Semua mahasiswa memakai helm', 'Sebagian mahasiswa tidak memakai helm', 'Semua yang memakai helm adalah kurir'], s: 'Lihat mahasiswa yang juga kurir.', j: 'Mahasiswa yang kurir pasti memakai helm. Sisanya <b>tidak diketahui</b>.' }],
  ringkas: [['#Semua', 'Lingkaran <b>di dalam</b>'], ['venn', 'Sebagian = <b>beririsan</b>'], ['#Tidak|ada', 'Lingkaran <b>terpisah</b>'], ['larang', '“Semua A itu B” <b>tidak boleh dibalik</b>']]
});
}

GM.logika('detektif', S, 'sil-kondisi', 'Jika-maka (bersyarat)', {
  buka: 'Kasus ini berisi rantai <b>“jika …, maka …”</b>. Kita ikuti rantainya maju dan mundur.',
  kenali: [['#P → Q', 'Jika P, maka Q', 'Bila P terjadi, <b>Q pasti terjadi</b>.'], ['#P ✓|Q ✓', 'Modus ponens', 'P terjadi, maka <b>Q terjadi</b>. Maju mengikuti panah.'], ['#Q ×|P ×', 'Modus tollens', 'Q tidak terjadi, maka <b>P tidak terjadi</b>. Mundur dengan “tidak”.'], ['rantai', 'Rantai (silogisme)', 'P → Q dan Q → R, maka <b>P → R</b>.'], ['tolak', 'Ingkaran', 'Pernyataan <b>kebalikan nilainya</b>. Yang benar menjadi salah.']],
  contoh: { soal: 'Jika hujan, jalan basah. Jika jalan basah, lalu lintas lambat. Ternyata lalu lintas tidak lambat.', tahap: [
    [R('b:Hujan → b:Jalan|basah → b:Lalu_lintas|lambat'), 'Susun premis menjadi <b>rantai</b>.'],
    [R('b:Hujan → b:Jalan|basah → r:TIDAK|lambat'), 'Faktanya: ujung rantai <b>tidak terjadi</b>.'],
    [R('b:Hujan ← r:TIDAK|basah ← r:TIDAK|lambat'), 'Mundur satu langkah: jalan <b>tidak basah</b>. Kalau basah, pasti lambat.'],
    [R('r:TIDAK|hujan ← r:TIDAK|basah ← r:TIDAK|lambat'), 'Mundur lagi: <b>tidak hujan</b>. Inilah simpulannya.']] },
  bersama: { soal: 'Jika Ani lulus, ia bekerja. Jika Ani bekerja, ia menabung.', tahap: [
    { v: R('b:Lulus → b:Bekerja → b:Menabung'), q: 'Ani lulus. Apa yang pasti?', p: 'Maju mengikuti panah sampai ujung.', o: ['Ani menabung', 'Ani tidak bekerja', 'Belum bisa disimpulkan'], vb: R('g:Lulus → g:Bekerja → g:Menabung'), j: 'Lulus → bekerja → <b>menabung</b>.' },
    { v: R('b:Lulus → b:Bekerja → r:TIDAK|menabung'), q: 'Ani tidak menabung. Apa yang pasti?', p: 'Mundur sambil menambahkan “tidak”.', o: ['Ani tidak lulus', 'Ani lulus', 'Ani bekerja', 'Belum bisa disimpulkan'], vb: R('r:TIDAK|lulus ← r:TIDAK|bekerja ← r:TIDAK|menabung'), j: 'Mundur sampai awal: <b>Ani tidak lulus</b>.' },
    { v: R('b:Lulus → b:Bekerja → g:Menabung'), q: 'Ani menabung. Apa yang pasti?', p: 'Mungkinkah ia menabung karena hal lain?', o: ['Belum bisa disimpulkan', 'Ani lulus', 'Ani bekerja', 'Ani tidak lulus'], j: 'Panah <b>tidak boleh dibalik</b>. Orang bisa menabung tanpa bekerja.' }] },
  sendiri: [
    { v: R('b:Rajin → b:Naik|pangkat'), q: 'Jika Budi rajin, ia naik pangkat. Budi tidak naik pangkat. Jadi …', o: ['Budi tidak rajin', 'Budi rajin', 'Budi mungkin rajin', 'Tidak ada simpulan'], s: 'Q tidak terjadi, mundur ke P.', vb: R('r:TIDAK|rajin ← r:TIDAK|naik_pangkat'), j: 'Modus tollens: <b>Budi tidak rajin</b>.' },
    { v: R('b:Rajin → b:Naik|pangkat'), q: 'Jika Budi rajin, ia naik pangkat. Budi tidak rajin. Jadi …', o: ['Tidak ada simpulan pasti', ['Budi tidak naik pangkat', 'Premis tidak berkata bahwa rajin adalah <b>satu-satunya jalan</b>.'], 'Budi naik pangkat'], s: 'Panah hanya berlaku saat P terjadi.', j: 'Dari “tidak P”, <b>tidak bisa</b> disimpulkan “tidak Q”.' },
    { v: R('b:Alarm|bunyi → b:Pintu|terkunci'), q: 'Ingkaran dari “Jika alarm berbunyi, maka pintu terkunci”?', o: ['Alarm berbunyi dan pintu tidak terkunci', 'Jika alarm tidak berbunyi, pintu tidak terkunci', 'Alarm tidak berbunyi dan pintu terkunci', 'Jika alarm berbunyi, pintu tidak terkunci'], s: 'Ingkaran P → Q adalah “P dan bukan Q”.', vb: R('g:Alarm|bunyi dan r:Pintu_TIDAK|terkunci'), j: 'Janji itu dilanggar bila <b>P terjadi, tetapi Q tidak</b>.' }],
  ringkas: [['#P → Q', 'P terjadi, <b>Q pasti</b>'], ['#Q ×|P ×', 'Mundur dengan <b>“tidak”</b>'], ['larang', 'Q terjadi: <b>P belum tentu</b>'], ['tolak', 'Ingkaran: <b>P dan bukan Q</b>']]
});

GM.logika('detektif', S, 'sil-atau', 'Atau, dan, serta ingkaran', {
  buka: 'Saksi berkata “dan”, saksi lain berkata “atau”. Satu kata kecil bisa <b>mengubah seluruh kasus</b>.',
  kenali: [['#dan', 'Dan (konjungsi)', 'Benar hanya bila <b>keduanya benar</b>.'], ['#atau', 'Atau (disjungsi)', 'Benar bila <b>paling sedikit satu</b> benar.'], ['tolak', 'Ingkaran (negasi)', '<b>Membalik nilai</b> pernyataan: benar menjadi salah.'], ['putar', 'Hukum De Morgan', 'Saat diingkari, <b>“dan” menjadi “atau”</b>, begitu pula sebaliknya.'], ['#=', 'Setara (ekuivalen)', 'Dua kalimat yang <b>nilainya selalu sama</b>.']],
  contoh: { soal: 'Apa ingkaran dari “Budi membawa payung dan jas hujan”?', tahap: [
    [R('b:Payung dan b:Jas_hujan'), 'Pernyataan ini menuntut <b>keduanya</b> dibawa.'],
    [TB(['Payung|Jas hujan|Payung dan jas', 'Ya|Ya|g:Benar', 'Ya|Tidak|r:Salah', 'Tidak|Ya|r:Salah', 'Tidak|Tidak|r:Salah'], { h: 1 }), 'Cukup <b>satu yang tertinggal</b>, pernyataannya sudah salah.'],
    [R('r:TIDAK|payung y:atau r:TIDAK|jas_hujan'), 'Ingkari tiap bagian, lalu ubah <b>dan menjadi atau</b>.'],
    [T('Budi tidak membawa payung|atau tidak membawa jas hujan', 'y'), 'Inilah ingkarannya. Bukan “tidak membawa keduanya”.']] },
  bersama: { soal: 'Pelaku masuk lewat pintu atau jendela. Pintunya terbukti terkunci dari dalam, jadi bukan lewat pintu.', tahap: [
    { v: R('b:Pintu atau b:Jendela'), q: 'Berapa jalan yang harus benar?', p: 'Arti “atau”: paling sedikit …', o: ['Paling sedikit satu', 'Harus dua-duanya', 'Boleh tidak ada'], j: '“Atau” menuntut <b>paling sedikit satu</b> yang benar.' },
    { v: R('r:BUKAN|pintu atau b:Jendela'), q: 'Pintu sudah dicoret. Simpulannya?', p: 'Harus tersisa satu yang benar.', o: ['Pelaku lewat jendela', 'Pelaku tidak masuk', 'Belum bisa disimpulkan'], vb: R('r:BUKAN|pintu → g:Jendela'), j: 'Satu dicoret, <b>yang lain pasti benar</b>.' },
    { v: R('b:Pintu atau b:Jendela'), q: 'Ingkaran dari “lewat pintu atau jendela”?', p: '“Atau” berubah menjadi “dan”.', o: ['Tidak lewat pintu dan tidak lewat jendela', 'Tidak lewat pintu atau tidak lewat jendela', 'Lewat pintu dan jendela'], vb: R('r:BUKAN|pintu y:dan r:BUKAN|jendela'), j: 'Ingkaran “P atau Q” = <b>bukan P dan bukan Q</b>.' }] },
  sendiri: [
    { v: R('b:Rapat|dimulai dan b:Semua|hadir'), q: 'Ingkaran “Rapat dimulai dan semua anggota hadir”?', o: ['Rapat tidak dimulai atau ada anggota yang tidak hadir', 'Rapat tidak dimulai dan semua anggota tidak hadir', 'Rapat tidak dimulai atau semua anggota tidak hadir', 'Rapat dimulai, tetapi tidak ada yang hadir'], s: 'Dan → atau. Ingkaran “semua” adalah “ada yang tidak”.', vb: R('r:Rapat_TIDAK|dimulai y:atau r:ADA_yang|tidak_hadir'), j: 'Ingkaran “semua” adalah <b>“ada yang tidak”</b>, bukan “semua tidak”.' },
    { v: R('b:Belajar → b:Lulus'), q: '“Jika belajar, maka lulus” setara dengan …', o: ['Tidak belajar atau lulus', 'Belajar dan tidak lulus', 'Belajar atau lulus', 'Jika lulus, maka belajar'], s: 'P → Q setara dengan “bukan P atau Q”.', vb: R('r:TIDAK|belajar y:atau g:Lulus'), j: 'P → Q setara dengan <b>bukan P atau Q</b>.' },
    { v: R('b:Teh atau b:Kopi'), q: 'Tamu memesan teh atau kopi. Ia tidak memesan kopi. Jadi …', o: ['Ia memesan teh', 'Ia tidak memesan apa pun', 'Ia memesan keduanya', 'Belum bisa disimpulkan'], s: 'Harus ada satu yang benar.', vb: R('g:Teh atau r:BUKAN|kopi'), j: 'Kopi dicoret, jadi pasti <b>teh</b>.' }],
  ringkas: [['#dan', 'Harus <b>dua-duanya</b> benar'], ['#atau', '<b>Paling sedikit satu</b> benar'], ['putar', 'Ingkaran: <b>dan ↔ atau</b>'], ['#Semua|↓|Ada tidak', 'Ingkaran “semua” = <b>ada yang tidak</b>']]
});

/* ---------- Analitis ---------- */
GM.logika('detektif', A, 'ana-urut', 'Urutan dan posisi', {
  buka: 'Lima saksi duduk berderet. Dari beberapa petunjuk, kita tentukan <b>siapa duduk di mana</b>.',
  kenali: [['#1 2 3', 'Posisi', '<b>Nomor tempat</b>: kursi, lantai, atau giliran.'], ['rahasia', 'Syarat pasti', 'Langsung menyebut tempat. Contoh: “Citra di kursi 3”. <b>Kerjakan dulu</b>.'], ['konflik', 'Syarat relatif', 'Membandingkan dua orang. Contoh: “Ani sebelum Budi”.'], ['rantai', 'Tepat sebelum', '<b>Menempel tanpa jarak</b>. Perlakukan sebagai satu blok.']],
  contoh: { soal: 'Citra di kursi 3. Eka di kursi paling kanan. Ani tepat di kiri Budi. Di mana Dedi?', tahap: [
    [O('? ? ? ? ?', { n: 1 }), 'Buat <b>lima kursi kosong</b> dari kiri ke kanan.'],
    [O('? ? g:Citra ? g:Eka', { n: 1 }), 'Isi syarat <b>pasti</b>: Citra di 3, Eka di 5.'],
    [[O('? ? g:Citra ? g:Eka', { n: 1 }), R('b:Ani b:Budi', { i: 'p' })], 'Ani dan Budi menempel. Mereka butuh <b>dua kursi bersebelahan</b>.'],
    [O('b:Ani b:Budi g:Citra ? g:Eka', { n: 1 }), 'Yang bersebelahan hanya kursi <b>1 dan 2</b>.'],
    [O('b:Ani b:Budi g:Citra y:Dedi g:Eka', { n: 1 }), 'Sisanya untuk <b>Dedi: kursi 4</b>.']] },
  bersama: { soal: 'Lomba lari: Gita finis ke-2. Hadi tepat setelah Gita. Indah terakhir. Joko finis setelah Fajar.', tahap: [
    { v: O('? ? ? ? ?', { n: 1 }), q: 'Syarat mana yang diisi lebih dulu?', p: 'Cari yang langsung menyebut posisi.', o: ['Gita ke-2 dan Indah terakhir', 'Joko setelah Fajar', 'Hadi tepat setelah Gita'], vb: O('? g:Gita ? ? g:Indah', { n: 1 }), j: 'Isi yang <b>pasti</b> dulu: Gita di 2, Indah di 5.' },
    { v: O('? g:Gita ? ? g:Indah', { n: 1 }), q: 'Di mana Hadi?', p: '“Tepat setelah” berarti menempel.', o: ['Urutan 3', 'Urutan 1', 'Urutan 4'], vb: O('? g:Gita b:Hadi ? g:Indah', { n: 1 }), j: 'Tepat setelah 2 adalah <b>3</b>.' },
    { v: O('? g:Gita b:Hadi ? g:Indah', { n: 1 }), q: 'Siapa juara pertama?', p: 'Sisa tempat: 1 dan 4. Joko setelah Fajar.', o: ['Fajar', 'Joko', 'Belum pasti'], vb: O('y:Fajar g:Gita b:Hadi y:Joko g:Indah', { n: 1 }), j: 'Fajar lebih dulu daripada Joko: <b>Fajar 1, Joko 4</b>.' }] },
  sendiri: [
    { v: O('? ? ? ?', { n: ['Lt 1', 'Lt 2', 'Lt 3', 'Lt 4'] }), q: 'Toni di lantai 1. Rani tepat di atas Sinta. Umar bukan di lantai 4. Di lantai berapa Umar?', o: ['Lantai 2', 'Lantai 3', 'Lantai 4', 'Belum pasti'], s: 'Rani dan Sinta perlu dua lantai berurutan: 2–3 atau 3–4.', vb: O('g:Toni y:Umar b:Sinta b:Rani', { n: ['Lt 1', 'Lt 2', 'Lt 3', 'Lt 4'] }), j: 'Kalau Sinta 2 dan Rani 3, Umar terpaksa di 4. Itu dilarang. Jadi <b>Umar di lantai 2</b>.' },
    { v: R('b:Ani … b:Budi … b:Citra'), q: 'Empat orang antre. Ani sebelum Budi. Budi sebelum Citra. Dedi bebas. Mana yang pasti benar?', o: ['Ani sebelum Citra', ['Ani paling depan', 'Dedi bisa berada di depan Ani.'], ['Budi tepat setelah Ani', '“Sebelum” <b>tidak berarti menempel</b>.'], 'Dedi paling belakang'], s: 'Pasti = benar di semua susunan yang mungkin.', vb: [O('b:Ani b:Budi b:Citra y:Dedi'), O('y:Dedi b:Ani b:Budi b:Citra')], j: 'Di mana pun Dedi berdiri, <b>Ani tetap sebelum Citra</b>.' }],
  ringkas: [['#_ _ _ _', 'Buat <b>kotak posisi</b>'], ['rahasia', 'Isi <b>syarat pasti</b> dulu'], ['rantai', 'Tepat sebelum = <b>satu blok</b>'], ['timbang', 'Pasti = benar di <b>semua susunan</b>']]
});

GM.logika('detektif', A, 'ana-kelompok', 'Pengelompokan dan syarat pemilihan', {
  buka: 'Kita membentuk tim penyelidik. Ada aturannya, dan <b>satu pelanggaran saja</b> membuat tim gugur.',
  kenali: [['orang', 'Calon dan tim', 'Dari beberapa <b>calon</b>, hanya sebagian masuk <b>tim</b>.'], ['#A → B', 'Jika A, maka B', 'A ikut, <b>B wajib ikut</b>. B boleh ikut tanpa A.'], ['tolak', 'Tidak boleh bersama', 'Paling banyak <b>salah satu</b> yang ikut.'], ['#A ↔ B', 'Jika dan hanya jika', '<b>Ikut dua-duanya atau tidak sama sekali</b>.'], ['#1', 'Tepat satu', '<b>Harus ada satu</b>, tidak boleh dua, tidak boleh nol.']],
  kotak: { lolos: ['Tim sah', 'Sah', W.g], gugur: ['Tim gugur', 'Gugur', W.r] },
  contoh: { soal: 'Pilih 3 orang. Aturan 1: jika Ani ikut, Budi ikut. Aturan 2: Citra dan Dedi tidak bersama. Aturan 3: Eka wajib ikut.', tahap: [
    [TB(['Tim|Aturan 1|Aturan 2|Aturan 3', 'Ani Budi Dedi|?|?|?', 'Ani Citra Eka|?|?|?', 'Citra Dedi Eka|?|?|?', 'Budi Citra Eka|?|?|?'], { h: 1 }), 'Jangan menyusun dari nol. <b>Uji tiap pilihan</b> dengan aturan.'],
    [TB(['Tim|Aturan 1|Aturan 2|Aturan 3', 'Ani Budi Dedi|?|?|r:Gugur', 'Ani Citra Eka|?|?|g:Lolos', 'Citra Dedi Eka|?|?|g:Lolos', 'Budi Citra Eka|?|?|g:Lolos'], { h: 1 }), 'Mulai dari yang termudah, aturan 3. Tim <b>tanpa Eka</b> gugur.'],
    [TB(['Tim|Aturan 1|Aturan 2|Aturan 3', 'Ani Budi Dedi|–|–|r:Gugur', 'Ani Citra Eka|?|g:Lolos|g:Lolos', 'Citra Dedi Eka|?|r:Gugur|g:Lolos', 'Budi Citra Eka|?|g:Lolos|g:Lolos'], { h: 1 }), 'Aturan 2: <b>Citra dan Dedi bersama</b>, gugur.'],
    [TB(['Tim|Aturan 1|Aturan 2|Aturan 3', 'Ani Budi Dedi|–|–|r:Gugur', 'Ani Citra Eka|r:Gugur|g:Lolos|g:Lolos', 'Citra Dedi Eka|–|r:Gugur|g:Lolos', 'y:Budi Citra Eka|g:Lolos|g:Lolos|g:Lolos'], { h: 1 }), 'Aturan 1: Ani ikut <b>tanpa Budi</b>, gugur. Tersisa <b>Budi, Citra, Eka</b>.']] },
  bersama: { soal: 'Pilih 3 dari Fajar, Gita, Hadi, Indah, Joko. Fajar dan Gita: tepat satu ikut. Jika Hadi ikut, Joko ikut. Jika Gita ikut, Indah tidak ikut.', tahap: [
    { v: O('b:Fajar g:Gita b:Hadi b:Indah b:Joko'), q: 'Gita dipilih. Siapa yang pasti tidak ikut?', p: 'Periksa aturan yang menyebut Gita.', o: ['Fajar dan Indah', 'Hanya Fajar', 'Hadi dan Joko', 'Hanya Indah'], vb: O('r:Fajar g:Gita b:Hadi r:Indah b:Joko'), j: 'Tepat satu dari Fajar dan Gita, dan Gita <b>melarang Indah</b>.' },
    { v: O('r:Fajar g:Gita b:Hadi r:Indah b:Joko'), q: 'Jadi, siapa anggota tim?', p: 'Butuh 3 orang. Yang tersisa hanya dua.', o: ['Gita, Hadi, Joko', 'Gita, Hadi, Indah', 'Gita, Joko, Fajar'], vb: O('g:Gita g:Hadi g:Joko'), j: '<b>Gita, Hadi, Joko</b>. Hadi ikut dan Joko juga ikut, jadi sah.' },
    { v: O('g:Fajar r:Gita g:Hadi ? ?'), q: 'Kalau yang dipilih Fajar dan Hadi, siapa orang ketiga?', p: 'Hadi menuntut seseorang.', o: ['Joko', 'Indah', 'Gita', 'Bebas'], vb: O('g:Fajar g:Hadi g:Joko'), j: 'Jika Hadi ikut, <b>Joko wajib ikut</b>.' }] },
  main: [{ t: 'pilah', berdiri: [-.6, .5], judul: 'Periksa tim', tanya: 'Aturan: Ani ikut → Budi ikut. Citra dan Dedi tidak bersama. Eka wajib.', tempat: { lolos: 'Sah', gugur: 'Gugur' }, butir: [
    ['map', 'orang', 'Ani, Budi, Eka', 'lolos', 'Ani ikut <b>bersama Budi</b>, dan ada Eka. Sah.'], ['map', 'orang', 'Budi, Dedi, Eka', 'lolos', 'Budi <b>boleh ikut tanpa Ani</b>. Sah.'], ['map', 'orang', 'Ani, Dedi, Eka', 'gugur', 'Ani ikut <b>tanpa Budi</b>.'], ['map', 'orang', 'Budi, Citra, Dedi', 'gugur', 'Citra dan Dedi bersama, <b>Eka juga tidak ada</b>.']] }],
  sendiri: [
    { v: O('Rani Sari Toni Umar Vina'), q: 'Pilih 3 orang. Jika Rani ikut, Sari tidak. Toni wajib. Umar ikut jika dan hanya jika Vina ikut. Tim yang sah?', o: ['Toni, Umar, Vina', 'Rani, Toni, Umar', 'Rani, Sari, Toni', 'Sari, Umar, Vina'], s: 'Coret yang tanpa Toni, lalu yang memisahkan Umar dan Vina.', vb: O('g:Toni g:Umar g:Vina'), j: 'Toni ada, Umar dan Vina <b>ikut dua-duanya</b>.' },
    { v: R('b:Ani|ikut → b:Budi|ikut'), q: 'Jika Ani ikut, Budi ikut. Budi tidak ikut. Jadi …', o: ['Ani tidak ikut', 'Ani ikut', 'Belum pasti'], s: 'Mundur dengan “tidak”.', vb: R('r:Ani|TIDAK ← r:Budi|TIDAK'), j: 'Kalau Ani ikut, Budi pasti ikut. Jadi <b>Ani tidak ikut</b>.' }],
  ringkas: [['cari', 'Mulai dari <b>opsi jawaban</b>'], ['tolak', 'Langgar <b>satu aturan</b> = gugur'], ['#A → B', 'B <b>boleh ikut</b> tanpa A'], ['#A ↔ B', '<b>Dua-duanya</b> atau tidak sama sekali']]
});

GM.logika('detektif', A, 'ana-cocok', 'Pencocokan data dan tabel', {
  buka: 'Tiga orang, tiga pekerjaan. Kita pakai <b>tabel coret</b> untuk memasangkannya.',
  kenali: [['tabel', 'Tabel coret', '<b>Baris</b> berisi orang, <b>kolom</b> berisi pilihan.'], ['tolak', 'Eliminasi', '<b>Mencoret</b> yang tidak mungkin sampai tersisa satu.'], ['#×', 'Petunjuk negatif', 'Memakai kata <b>“bukan”</b>. Langsung beri tanda silang.'], ['#Ya', 'Petunjuk pasti', 'Begitu satu kotak “Ya”, <b>coret sisa baris dan kolomnya</b>.']],
  contoh: { soal: 'Ani, Budi, dan Citra adalah guru, perawat, dan polisi. Ani bukan guru. Citra bukan guru dan bukan polisi.', tahap: [
    [TB(['|Guru|Perawat|Polisi', 'Ani|||', 'Budi|||', 'Citra|||'], { h: 1, k: 1 }), 'Buat tabelnya. Tiap orang punya <b>satu pekerjaan berbeda</b>.'],
    [TB(['|Guru|Perawat|Polisi', 'Ani|r:×||', 'Budi|||', 'Citra|r:×||r:×'], { h: 1, k: 1 }), 'Masukkan petunjuk “bukan” sebagai <b>tanda silang</b>.'],
    [TB(['|Guru|Perawat|Polisi', 'Ani|r:×|r:×|', 'Budi||r:×|', 'Citra|r:×|g:Ya|r:×'], { h: 1, k: 1 }), 'Citra tinggal satu pilihan: <b>perawat</b>. Coret perawat untuk yang lain.'],
    [TB(['|Guru|Perawat|Polisi', 'Ani|r:×|r:×|g:Ya', 'Budi|g:Ya|r:×|r:×', 'Citra|r:×|g:Ya|r:×'], { h: 1, k: 1 }), 'Ani tinggal <b>polisi</b>, sehingga Budi <b>guru</b>.']] },
  bersama: { soal: 'Dewi, Eko, dan Fani berasal dari Medan, Solo, dan Ambon. Fani dari Ambon. Eko bukan dari Solo.', tahap: [
    { v: TB(['|Medan|Solo|Ambon', 'Dewi|||', 'Eko||r:×|', 'Fani|||g:Ya'], { h: 1, k: 1 }), q: 'Fani dari Ambon. Kotak mana yang ikut dicoret?', p: 'Satu kota hanya untuk satu orang.', o: ['Ambon untuk Dewi dan Eko', 'Hanya Ambon untuk Dewi', 'Medan untuk Eko'], vb: TB(['|Medan|Solo|Ambon', 'Dewi|||r:×', 'Eko||r:×|r:×', 'Fani|r:×|r:×|g:Ya'], { h: 1, k: 1 }), j: 'Coret <b>sisa kolom Ambon</b> dan sisa baris Fani.' },
    { v: TB(['|Medan|Solo|Ambon', 'Dewi|||r:×', 'Eko||r:×|r:×', 'Fani|r:×|r:×|g:Ya'], { h: 1, k: 1 }), q: 'Eko berasal dari mana?', p: 'Lihat kotak kosong di baris Eko.', o: ['Medan', 'Solo', 'Ambon'], vb: TB(['|Medan|Solo|Ambon', 'Dewi|r:×||r:×', 'Eko|g:Ya|r:×|r:×', 'Fani|r:×|r:×|g:Ya'], { h: 1, k: 1 }), j: 'Hanya <b>Medan</b> yang tersisa.' },
    { v: TB(['|Medan|Solo|Ambon', 'Dewi|r:×||r:×', 'Eko|g:Ya|r:×|r:×', 'Fani|r:×|r:×|g:Ya'], { h: 1, k: 1 }), q: 'Dewi berasal dari mana?', p: 'Tinggal satu kota.', o: ['Solo', 'Medan', 'Ambon'], vb: TB(['|Medan|Solo|Ambon', 'Dewi|r:×|g:Ya|r:×', 'Eko|g:Ya|r:×|r:×', 'Fani|r:×|r:×|g:Ya'], { h: 1, k: 1 }), j: 'Dewi dari <b>Solo</b>.' }] },
  sendiri: [
    { v: TB(['Calon|Usia|Nilai|Kerja', 'Rani|29|78|3 th', 'Sari|33|90|5 th', 'Toni|28|85|2 th', 'Umar|25|88|1 th'], { h: 1, k: 1 }), q: 'Syarat: usia paling tinggi 30, nilai minimal 80, pengalaman minimal 2 tahun. Siapa yang lolos?', o: ['Toni', 'Rani', 'Sari', 'Umar'], s: 'Coret yang melanggar satu syarat saja.', vb: TB(['Calon|Usia|Nilai|Kerja', 'Rani|29|r:78|3 th', 'Sari|r:33|90|5 th', 'g:Toni|g:28|g:85|g:2 th', 'Umar|25|88|r:1 th'], { h: 1, k: 1 }), j: 'Rani kurang nilai, Sari lewat usia, Umar kurang pengalaman. <b>Toni lolos</b>.' },
    { v: TB(['|Teh|Kopi|Susu', 'Rani|||', 'Sari|||', 'Tono|||'], { h: 1, k: 1 }), q: 'Tiap orang memesan minuman berbeda. Rani bukan kopi. Tono bukan kopi dan bukan teh. Siapa memesan kopi?', o: ['Sari', 'Rani', 'Tono', 'Belum pasti'], s: 'Lihat kolom kopi: siapa yang tidak dicoret?', vb: TB(['|Teh|Kopi|Susu', 'Rani|g:Ya|r:×|r:×', 'Sari|r:×|g:Ya|r:×', 'Tono|r:×|r:×|g:Ya'], { h: 1, k: 1 }), j: 'Rani dan Tono dicoret dari kopi. Tersisa <b>Sari</b>.' }],
  ringkas: [['tabel', 'Buat <b>tabel coret</b>'], ['#×', '“Bukan” = <b>silang</b>'], ['#Ya', 'Satu “Ya”, <b>coret baris dan kolomnya</b>'], ['cari', 'Seleksi: gugurkan yang <b>melanggar syarat</b>']]
});

GM.logika('detektif', A, 'ana-peringkat', 'Peringkat dan perbandingan', {
  buka: 'Siapa paling tinggi, siapa paling rendah? Ubah kalimat menjadi <b>tanda lebih besar</b>.',
  kenali: [['grafik', 'Peringkat', '<b>Urutan</b> dari yang tertinggi sampai terendah.'], ['#A > B', 'Lebih tinggi', 'A lebih tinggi daripada B ditulis <b>A &gt; B</b>.'], ['putar', 'Balik kalimat', '“C lebih pendek daripada B” sama dengan <b>B &gt; C</b>.'], ['tanya', 'Belum diketahui', 'Dua orang yang <b>tidak dihubungkan petunjuk</b> tidak bisa dibandingkan.']],
  contoh: { soal: 'Ani lebih tinggi daripada Budi. Citra lebih pendek daripada Budi. Dedi lebih tinggi daripada Ani.', tahap: [
    [R('b:Ani > b:Budi'), 'Kalimat pertama: <b>Ani &gt; Budi</b>.'],
    [R('b:Ani > b:Budi > g:Citra'), 'Citra lebih pendek daripada Budi, jadi letakkan <b>di kanan Budi</b>.'],
    [R('a:Dedi > b:Ani > b:Budi > g:Citra'), 'Dedi lebih tinggi daripada Ani, jadi letakkan <b>di kiri Ani</b>.'],
    [B('a:Dedi:4 b:Ani:3 b:Budi:2 g:Citra:1', { v: 'ke-1 ke-2 ke-3 ke-4' }), 'Rantainya lengkap. <b>Dedi tertinggi, Citra terpendek</b>.']] },
  bersama: { soal: 'Beras lebih berat daripada gula. Tepung lebih berat daripada beras. Garam lebih ringan daripada gula.', tahap: [
    { v: R('b:Beras > b:Gula'), q: 'Di mana letak tepung?', p: 'Tepung lebih berat daripada beras.', o: ['Di kiri beras', 'Di antara beras dan gula', 'Di kanan gula'], vb: R('a:Tepung > b:Beras > b:Gula'), j: 'Yang lebih berat diletakkan <b>di kiri</b>.' },
    { v: R('a:Tepung > b:Beras > b:Gula'), q: 'Di mana letak garam?', p: 'Lebih ringan daripada gula.', o: ['Di kanan gula', 'Di kiri tepung', 'Di antara beras dan gula'], vb: R('a:Tepung > b:Beras > b:Gula > g:Garam'), j: 'Paling ringan, <b>di ujung kanan</b>.' },
    { v: B('a:Tepung:4 b:Beras:3 b:Gula:2 g:Garam:1', { v: '? ? ? ?' }), q: 'Mana yang terberat kedua?', p: 'Baca dari kiri.', o: ['Beras', 'Tepung', 'Gula', 'Garam'], vb: B('a:Tepung:4 y:Beras:3 b:Gula:2 g:Garam:1', { v: 'ke-1 ke-2 ke-3 ke-4' }), j: 'Setelah tepung adalah <b>beras</b>.' }] },
  main: [{ t: 'urut', judul: 'Susun podium', teks: 'Lani lebih cepat daripada Miko. Nino lebih lambat daripada Miko. Oki lebih cepat daripada Lani. Siapa <b>tercepat</b>?', butir: ['Oki', 'Lani', 'Miko', 'Nino'], salah: 'Rantainya: <b>Oki &gt; Lani &gt; Miko &gt; Nino</b>.', jelas: 'Oki &gt; Lani &gt; Miko &gt; Nino.' }],
  sendiri: [
    { v: [R('b:Eka > b:Fajar', { i: 'a' }), R('g:Gita > b:Fajar', { i: 'b' })], q: 'Eka lebih tua daripada Fajar. Gita lebih tua daripada Fajar. Mana yang pasti benar?', o: ['Fajar paling muda', ['Eka lebih tua daripada Gita', 'Tidak ada petunjuk yang <b>menghubungkan Eka dan Gita</b>.'], 'Gita paling tua', 'Eka dan Gita seumur'], s: 'Eka dan Gita belum bisa dibandingkan.', vb: B('b:Eka:3 g:Gita:3 y:Fajar:1', { v: '? ? termuda' }), j: 'Keduanya lebih tua daripada Fajar, jadi <b>Fajar paling muda</b>.' },
    { v: R('b:Hadi > b:Indah > b:Joko'), q: 'Nilai Hadi di atas Indah. Joko di bawah Indah. Kiki di atas Hadi. Siapa peringkat kedua?', o: ['Hadi', 'Kiki', 'Indah', 'Joko'], s: 'Letakkan Kiki di kiri Hadi.', vb: R('a:Kiki > y:Hadi > b:Indah > b:Joko'), j: 'Kiki &gt; Hadi &gt; Indah &gt; Joko. Kedua: <b>Hadi</b>.' }],
  ringkas: [['#A > B', 'Ubah kalimat menjadi <b>tanda</b>'], ['putar', '“Lebih pendek” <b>dibalik</b>'], ['rantai', 'Satukan menjadi <b>satu rantai</b>'], ['tanya', 'Tidak terhubung = <b>belum diketahui</b>']]
});

/* ---------- Induktif ---------- */
GM.logika('detektif', I, 'ind-generalisasi', 'Generalisasi dari data', {
  buka: 'Kali ini kita menyimpulkan dari beberapa kasus. Hasilnya <b>kemungkinan kuat, bukan kepastian</b>.',
  kenali: [['orang', 'Sampel', '<b>Sebagian orang atau kasus</b> yang benar-benar diperiksa.'], ['dunia', 'Populasi', '<b>Seluruh kelompok</b> yang ingin disimpulkan.'], ['grafik', 'Generalisasi', 'Menarik simpulan umum <b>dari sampel</b>.'], ['#umumnya', 'Kata aman', '<b>Cenderung, umumnya, kemungkinan, sebagian besar</b>.'], ['larang', 'Kata mutlak', '<b>Semua, pasti, selalu, hanya</b>. Hampir selalu salah.']],
  kotak: { pas: ['Sesuai data', 'Sesuai', W.g], lebih: ['Berlebihan', 'Lebih', W.r] },
  contoh: { soal: 'Dari 50 pembeli kantin yang ditanya, 43 orang menyukai menu baru.', tahap: [
    [B('g:Suka:43 r:Tidak:7'), 'Lihat datanya: <b>sebagian besar</b> suka, tetapi tidak semua.'],
    [L([['Semua_pembeli', 'b', 0, 0, 1.9], ['Ditanya', 'y', .3, -.4, .75]], [['50', 'w', .3, -.5]]), 'Yang ditanya hanya <b>50 orang</b>. Pembeli lain belum diketahui.'],
    [[T('Semua pembeli menyukai menu baru', 'r'), T('Pembeli kantin cenderung|menyukai menu baru', 'w')], 'Kata <b>“semua”</b> melebihi data. Coret.'],
    [[T('Semua pembeli menyukai menu baru', 'r'), T('Pembeli kantin cenderung|menyukai menu baru', 'g')], '<b>“Cenderung”</b> sebanding dengan data. Ini simpulan yang tepat.']] },
  bersama: { soal: 'Di 9 dari 10 sekolah di Kabupaten Melati, pojok baca membuat peminjaman buku naik.', tahap: [
    { v: B('g:Naik:9 r:Tetap:1'), q: 'Seberapa kuat datanya?', p: '9 dari 10.', o: ['Sebagian besar', 'Semua', 'Sebagian kecil'], j: '9 dari 10 berarti <b>sebagian besar</b>.' },
    { v: L([['Semua_sekolah', 'b', 0, 0, 1.9], ['Kab._Melati', 'y', 0, -.4, .9]], [['10', 'w', 0, -.5]]), q: 'Data ini berlaku untuk siapa?', p: 'Di mana datanya diambil?', o: ['Sekolah di kabupaten itu', 'Semua sekolah di Indonesia', 'Semua perpustakaan'], j: 'Datanya hanya dari <b>Kabupaten Melati</b>.' },
    { v: B('g:Naik:9 r:Tetap:1'), q: 'Simpulan yang paling tepat?', p: 'Cari kata aman dan cakupan yang pas.', o: ['Pojok baca cenderung menaikkan peminjaman di kabupaten itu', 'Pojok baca pasti menaikkan peminjaman di mana pun', 'Hanya pojok baca yang menaikkan peminjaman'], j: 'Katanya <b>“cenderung”</b> dan cakupannya <b>sesuai data</b>.' }] },
  main: [{ t: 'pilah', berdiri: [-.6, .5], judul: 'Periksa simpulan', tanya: 'Data: 18 dari 20 warga RW 3 yang ditanya rutin memilah sampah.', tempat: { pas: 'Sesuai data', lebih: 'Berlebihan' }, butir: [
    ['kertas', 'catat', 'Sebagian besar warga yang ditanya memilah sampah', 'pas', '18 dari 20 memang <b>sebagian besar</b>.'], ['kertas', 'catat', 'Warga RW 3 kemungkinan besar terbiasa memilah sampah', 'pas', 'Memakai kata <b>“kemungkinan”</b> dan tetap di RW 3.'], ['kertas', 'catat', 'Semua warga RW 3 memilah sampah', 'lebih', 'Ada 2 orang yang <b>tidak</b>. “Semua” salah.'], ['kertas', 'catat', 'Warga seluruh kota rajin memilah sampah', 'lebih', 'Datanya <b>hanya dari RW 3</b>.']] }],
  sendiri: [
    { v: B('g:Tumbuh:27 r:Mati:3'), q: 'Dari 30 bibit merek X yang ditanam, 27 tumbuh. Simpulan yang tepat?', o: ['Bibit merek X umumnya tumbuh baik', 'Semua bibit merek X pasti tumbuh', 'Bibit merek lain lebih buruk', 'Bibit merek X tidak pernah mati'], s: 'Coret kata mutlak dan hal yang tidak ada datanya.', j: '27 dari 30 mendukung kata <b>“umumnya”</b>.' },
    { v: L([['Semua_warga', 'b', 0, 0, 1.9], ['Mau_mengisi', 'y', 0, -.4, .9]], [['200', 'w', 0, -.5]]), q: 'Survei sukarela di aplikasi olahraga: 90% pengisi rutin berolahraga. Mengapa tidak berlaku untuk semua warga?', o: ['Pengisinya pengguna aplikasi olahraga', 'Angka 90% terlalu kecil', 'Survei tidak boleh memakai aplikasi', 'Semua warga malas berolahraga'], s: 'Siapa yang memakai aplikasi olahraga?', j: 'Sampelnya <b>tidak mewakili</b> semua warga.' }],
  ringkas: [['grafik', 'Lihat <b>seberapa banyak</b>'], ['dunia', 'Jangan melebihi <b>cakupan data</b>'], ['#umumnya', 'Pilih <b>cenderung, umumnya</b>'], ['larang', 'Coret <b>semua, pasti, hanya</b>']]
});

GM.logika('detektif', I, 'ind-sebab', 'Sebab-akibat dan korelasi', {
  buka: 'Dua hal terjadi bersamaan. Apakah yang satu <b>menyebabkan</b> yang lain? Jangan buru-buru menuduh.',
  kenali: [['grafik', 'Korelasi', 'Dua hal <b>naik atau turun bersamaan</b>.'], ['#A → B', 'Sebab-akibat', 'A benar-benar <b>membuat</b> B terjadi.'], ['orang', 'Faktor ketiga', 'Penyebab lain yang <b>memengaruhi keduanya</b>.'], ['timbang', 'Pembanding', 'Kelompok yang <b>tidak diberi perlakuan</b>, untuk memastikan sebabnya.']],
  contoh: { soal: 'Saat penjualan es krim naik, jumlah orang tenggelam juga naik.', tahap: [
    [B('g:Es_krim:80 r:Tenggelam:60', { v: 'naik naik' }), 'Keduanya <b>naik bersamaan</b>. Ini korelasi.'],
    [R('g:Es_krim|naik → r:Tenggelam|naik'), 'Apakah es krim membuat orang tenggelam? <b>Tidak masuk akal</b>.'],
    [R('g:Es_krim|naik ← y:Cuaca|panas → r:Tenggelam|naik'), 'Ada <b>faktor ketiga</b>: cuaca panas. Orang membeli es krim dan juga berenang.'],
    [T('Bersamaan belum tentu sebab-akibat', 'y'), 'Korelasi <b>tidak sama</b> dengan sebab-akibat.']] },
  bersama: { soal: 'Bulan ini kantor memasang AC baru dan juga memberi bonus. Produktivitas naik.', tahap: [
    { v: R('b:AC|baru → g:Produktivitas|naik'), q: 'Apa lagi yang berubah pada bulan yang sama?', p: 'Baca lagi ceritanya.', o: ['Pemberian bonus', 'Jumlah pegawai', 'Jam kerja'], vb: R('b:AC|baru → g:Produktivitas|naik ← a:Bonus'), j: 'Ada <b>dua perubahan bersamaan</b>.' },
    { v: R('b:AC|baru → g:Produktivitas|naik ← a:Bonus'), q: 'Apa penyebab kenaikannya?', p: 'Bisakah keduanya dipisahkan?', o: ['Belum bisa dipastikan', 'Pasti AC baru', 'Pasti bonus'], j: 'Dua perubahan bersamaan membuat sebabnya <b>belum pasti</b>.' },
    { v: R('b:AC|saja … a:Bonus|saja'), q: 'Bagaimana cara memastikannya?', p: 'Pisahkan kedua perubahan.', o: ['Bandingkan ruangan yang hanya mendapat satu perubahan', 'Tanyakan kepada direktur', 'Tambah AC dan bonus lagi'], vb: TB(['Ruang|AC|Bonus', 'A|g:Ya|r:Tidak', 'B|r:Tidak|g:Ya', 'C|r:Tidak|r:Tidak'], { h: 1 }), j: '<b>Uji terpisah</b> dengan pembanding.' }] },
  sendiri: [
    { v: R('b:Ukuran|sepatu … g:Kemampuan|membaca'), q: 'Anak SD bersepatu lebih besar ternyata lebih lancar membaca. Penjelasan terbaik?', o: ['Usia memengaruhi keduanya', 'Sepatu besar membuat anak pintar', 'Membaca membuat kaki tumbuh', 'Semua itu kebetulan'], s: 'Cari faktor ketiga.', vb: R('b:Ukuran|sepatu ← y:Usia → g:Kemampuan|membaca'), j: 'Anak yang <b>lebih tua</b> berkaki lebih besar dan lebih lancar membaca.' },
    { v: R('b:Obat|X → g:Sembuh'), q: 'Dari 100 pasien flu yang minum obat X, 90 sembuh dalam seminggu. Data apa yang paling dibutuhkan?', o: ['Berapa yang sembuh tanpa obat X', 'Harga obat X', 'Warna kemasan obat X', 'Nama dokter pasien'], s: 'Flu bisa sembuh sendiri.', vb: B('b:Obat:90 r:Tanpa:0', { v: '90 ?', maks: 100 }), j: 'Tanpa <b>kelompok pembanding</b>, pengaruh obat belum terbukti.' }],
  ringkas: [['grafik', 'Bersamaan <b>belum tentu</b> menyebabkan'], ['orang', 'Cari <b>faktor ketiga</b>'], ['#A + B', 'Dua perubahan = <b>belum pasti</b>'], ['timbang', 'Perlu <b>pembanding</b>']]
});

GM.logika('detektif', I, 'ind-prediksi', 'Prediksi dan keputusan berdasar data', {
  buka: 'Detektif juga menebak langkah berikutnya. Caranya: <b>lihat pola yang berulang</b>.',
  kenali: [['grafik', 'Tren', '<b>Arah umum</b> data: naik, turun, atau tetap.'], ['hari30', 'Pola musiman', 'Naik turun yang <b>berulang pada waktu tertentu</b>.'], ['cari', 'Prediksi', '<b>Perkiraan beralasan</b> dari pola data. Bukan kepastian.'], ['timbang', 'Tindakan proporsional', 'Langkah yang <b>sebanding</b> dengan kuatnya data.']],
  contoh: { soal: 'Permintaan jas hujan di toko selama tiga tahun.', tahap: [
    [TB(['Tahun|Mei|Agu|Nov', '2023|20|15|80', '2024|22|14|85', '2025|21|16|90'], { h: 1, k: 1 }), 'Baca mendatar dulu. Ada bulan yang <b>selalu tinggi</b>.'],
    [TB(['Tahun|Mei|Agu|Nov', '2023|20|15|y:80', '2024|22|14|y:85', '2025|21|16|y:90'], { h: 1, k: 1 }), 'Setiap <b>November</b> permintaan melonjak. Polanya berulang tiga kali.'],
    [B('b:2023:80 b:2024:85 b:2025:90 y:2026:95', { v: '80 85 90 sekitar_95' }), 'November naik sekitar 5 tiap tahun. Perkiraan berikutnya <b>sekitar 95</b>.'],
    [[T('Tambah stok menjelang November', 'g'), T('Lalu pantau penjualannya', 'b')], 'Tindakan yang tepat: <b>siapkan, lalu pantau</b>.']] },
  bersama: { soal: 'Jumlah pengunjung perpustakaan tiap hari.', tahap: [
    { v: B('b:Sen:40 b:Sel:42 b:Rab:41 b:Kam:43 y:Sab:95'), q: 'Pola apa yang terlihat?', p: 'Hari mana yang berbeda jauh?', o: ['Sabtu jauh lebih ramai', 'Tiap hari sama', 'Senin paling ramai'], j: '<b>Sabtu</b> lebih dari dua kali hari lain.' },
    { v: B('b:Sab_1:90 b:Sab_2:97 b:Sab_3:94 b:Sab_4:95'), q: 'Empat Sabtu terakhir seperti ini. Sabtu depan diperkirakan …', p: 'Pakai kata perkiraan.', o: ['Sekitar 90 sampai 97 orang', 'Tepat 100 orang', 'Pasti sepi', 'Sekitar 40 orang'], j: 'Perkiraan berupa <b>kisaran</b>, bukan angka pasti.' },
    { v: B('b:Sen:40 b:Sel:42 b:Rab:41 b:Kam:43 y:Sab:95'), q: 'Keputusan yang paling beralasan?', p: 'Yang sebanding dengan data.', o: ['Menambah petugas pada hari Sabtu', 'Menutup perpustakaan hari Senin', 'Membangun gedung baru besok'], j: 'Tambah petugas <b>hanya saat dibutuhkan</b>, lalu evaluasi.' }] },
  sendiri: [
    { v: B('r:Jan:30 r:Feb:26 b:Mar:18 b:Apr:14'), q: 'Keluhan pelanggan turun setelah jalur pengaduan baru dibuka Maret. Langkah terbaik?', o: ['Lanjutkan jalur itu dan pantau hasilnya', 'Hentikan karena sudah berhasil', 'Nyatakan keluhan tidak akan muncul lagi', 'Hapus semua jalur lama hari ini'], s: 'Pilih yang proporsional.', j: 'Datanya baru dua bulan. <b>Lanjutkan sambil memantau</b>.' },
    { v: B('b:2022:50 b:2023:58 b:2024:66 b:2025:74 r:2026:0', { v: '50 58 66 74 ?' }), q: 'Jika polanya berlanjut, perkiraan 2026?', o: ['Sekitar 82', 'Sekitar 74', 'Pasti 100', 'Sekitar 90'], s: 'Hitung kenaikan tiap tahun.', vb: B('b:2022:50 b:2023:58 b:2024:66 b:2025:74 y:2026:82', { v: '50 58 66 74 ±82' }), j: 'Naik 8 tiap tahun: 74 + 8 = <b>sekitar 82</b>.' }],
  ringkas: [['hari30', 'Cari <b>pola berulang</b>'], ['#±95', 'Perkiraan, <b>bukan angka pasti</b>'], ['timbang', 'Tindakan <b>sebanding</b> dengan data'], ['cari', 'Selalu <b>pantau</b> hasilnya']]
});

GM.logika('detektif', I, 'ind-argumen', 'Memperkuat dan memperlemah argumen', {
  buka: 'Di sidang, bukti baru bisa <b>menguatkan</b> atau <b>meruntuhkan</b> dugaan. Kita belajar membedakannya.',
  kenali: [['catat', 'Alasan', '<b>Data atau fakta</b> yang dipakai pembicara.', 'papan'], ['bicara', 'Simpulan', 'Hal yang <b>ingin dibuktikan</b>. Sering diawali kata “jadi”.'], ['rantai', 'Memperkuat', 'Membuat hubungan alasan dan simpulan <b>makin meyakinkan</b>.'], ['palu', 'Memperlemah', 'Menunjukkan <b>penyebab lain</b> atau contoh yang berlawanan.'], ['larang', 'Tidak berkaitan', 'Topiknya mirip, tetapi <b>tidak menyentuh simpulan</b>.']],
  kotak: { kuat: ['Memperkuat', 'Kuat', W.g], lemah: ['Memperlemah', 'Lemah', W.r], lepas: ['Tidak berkaitan', 'Lepas', W.b] },
  contoh: { soal: 'Kecelakaan turun setelah lampu jalan dipasang. Jadi, lampu membuat jalan lebih aman.', tahap: [
    [[T('Kecelakaan turun setelah|lampu jalan dipasang', 'b'), T('Jadi, lampu membuat|jalan aman', 'y')], 'Pisahkan dulu: biru <b>alasan</b>, kuning <b>simpulan</b>.'],
    [[T('Jadi, lampu membuat|jalan aman', 'y'), T('Di jalan tanpa lampu baru,|kecelakaan tidak turun', 'g')], '<b>Memperkuat</b>: yang membedakan kedua jalan itu memang lampunya.'],
    [[T('Jadi, lampu membuat|jalan aman', 'y'), T('Pada bulan yang sama,|polisi mulai berjaga di sana', 'r')], '<b>Memperlemah</b>: ada penyebab lain, yaitu penjagaan polisi.'],
    [[T('Jadi, lampu membuat|jalan aman', 'y'), T('Lampu itu buatan dalam negeri', 'u')], '<b>Tidak berkaitan</b>: asal lampu tidak ada hubungannya dengan kecelakaan.']] },
  bersama: { soal: 'Penjualan kantin naik setelah ada menu baru. Jadi, menu baru menarik pembeli.', tahap: [
    { v: T('Penjualan naik setelah ada menu baru.|Jadi, menu baru menarik pembeli.', 'b'), q: 'Mana simpulannya?', p: 'Cari kata “jadi”.', o: ['Menu baru menarik pembeli', 'Penjualan kantin naik', 'Kantin punya menu baru'], vb: [T('Penjualan naik', 'b'), T('Jadi, menu baru|menarik pembeli', 'y')], j: 'Yang ingin dibuktikan: <b>menu baru menarik pembeli</b>.' },
    { v: [T('Penjualan naik', 'b'), T('Jadi, menu baru|menarik pembeli', 'y')], q: 'Fakta mana yang memperkuat?', p: 'Cari yang menghubungkan kenaikan dengan menu baru.', o: ['Sebagian besar pembeli memesan menu baru', 'Kantin buka pukul 07.00', 'Harga menu lama tidak berubah'], j: 'Kenaikannya memang <b>berasal dari menu baru</b>.' },
    { v: [T('Penjualan naik', 'b'), T('Jadi, menu baru|menarik pembeli', 'y')], q: 'Fakta mana yang memperlemah?', p: 'Cari penyebab lain.', o: ['Kantin sebelah tutup pada pekan yang sama', 'Menu baru dimasak setiap pagi', 'Banyak pembeli memuji menu baru'], j: 'Pembeli bisa datang karena <b>kantin sebelah tutup</b>, bukan karena menu.' }] },
  main: [{ t: 'pilah', berdiri: [-.6, .5], judul: 'Pilah buktinya', tanya: 'Simpulan: pelatihan membuat pegawai bekerja lebih cepat. Bukti ini …', tempat: { kuat: 'Memperkuat', lemah: 'Memperlemah', lepas: 'Tidak berkaitan' }, butir: [
    ['kertas', 'grafik', 'Pegawai yang tidak ikut pelatihan tetap lambat', 'kuat', 'Pembandingnya jelas: yang berbeda hanya <b>pelatihannya</b>.'], ['kertas', 'layar', 'Komputer kantor diganti pada minggu yang sama', 'lemah', 'Ada <b>penyebab lain</b>.'], ['kertas', 'gedung', 'Pelatihan diadakan di lantai dua', 'lepas', 'Tempatnya <b>tidak berpengaruh</b> pada simpulan.'], ['kertas', 'jam', 'Kantor cabang juga lebih cepat setelah pelatihan serupa', 'kuat', 'Hasilnya <b>berulang</b> di tempat lain.']] }],
  sendiri: [
    { v: [T('Siswa yang sarapan nilainya|lebih tinggi', 'b'), T('Jadi, sarapan|menaikkan nilai', 'y')], q: 'Mana yang paling memperlemah simpulan itu?', o: ['Siswa yang sarapan juga belajar lebih lama', 'Sarapan mereka biasanya nasi', 'Nilai diambil dari ujian akhir', 'Siswa yang mulai sarapan nilainya naik'], s: 'Cari penyebab lain dari nilai tinggi.', vb: [T('Belajar lebih lama', 'r'), T('Nilai lebih tinggi', 'b')], j: 'Nilainya bisa naik karena <b>belajar lebih lama</b>.' },
    { v: [T('Sampah berkurang setelah|warga diberi tempat pilah', 'b'), T('Jadi, tempat pilah|mengurangi sampah', 'y')], q: 'Mana yang paling memperkuat simpulan itu?', o: ['Di RT tanpa tempat pilah, sampah tidak berkurang', 'Tempat pilah berwarna hijau dan kuning', 'Banyak warga sedang mudik pada bulan itu', 'Warga pernah meminta tempat pilah'], s: 'Cari pembanding yang keadaannya sama.', vb: [T('Ada tempat pilah: berkurang', 'g'), T('Tanpa tempat pilah: tetap', 'r')], j: 'Ada <b>pembanding</b>. “Warga mudik” justru memperlemah.' }],
  ringkas: [['bicara', 'Temukan <b>simpulannya</b> dulu'], ['rantai', 'Kuat: ada <b>pembanding</b> atau <b>berulang</b>'], ['palu', 'Lemah: ada <b>penyebab lain</b>'], ['larang', 'Topik mirip <b>belum tentu</b> berkaitan']]
});

/* ---------- Analogi kata ---------- */
GM.logika('detektif', K, 'ak-makna', 'Analogi: sinonim, antonim, dan tingkat', {
  buka: 'Sandi kali ini berupa pasangan kata. Kuncinya satu: <b>buat kalimat penghubung</b>.',
  kenali: [['#A : B', 'Analogi', '<b>Kesamaan hubungan</b>. A : B = C : D berarti hubungan keduanya sama.'], ['#=', 'Sinonim', 'Kata yang <b>artinya sama</b>. Pandai = pintar.'], ['#↔', 'Antonim', 'Kata yang <b>artinya berlawanan</b>. Panas ↔ dingin.'], ['jalur', 'Tingkat', 'Kata kedua <b>lebih kuat</b> daripada kata pertama. Hangat lalu panas.']],
  kotak: { sama: ['Sinonim', 'Sama', W.g], lawan: ['Antonim', 'Lawan', W.r], tingkat: ['Tingkat', 'Tingkat', W.b] },
  contoh: { soal: 'Hangat : Panas = Sejuk : …', tahap: [
    [[R('b:Hangat : b:Panas'), R('g:Sejuk : ?')], 'Lihat pasangan pertama dulu.'],
    [[R('b:Hangat : b:Panas'), T('Panas lebih kuat daripada hangat', 'y')], 'Buat kalimat: <b>“B lebih kuat daripada A”</b>. Ini hubungan tingkat.'],
    [[R('g:Sejuk : ?'), T('… lebih kuat daripada sejuk', 'y')], 'Pakai kalimat yang <b>sama persis</b> untuk pasangan kedua.'],
    [[R('b:Hangat : b:Panas'), R('g:Sejuk : r:Dingin')], 'Jawabannya <b>dingin</b>. Bukan “hangat”, karena itu lawan, bukan tingkat.']] },
  bersama: { soal: 'Rajin : Malas = Hemat : …', tahap: [
    { v: R('b:Rajin : b:Malas'), q: 'Hubungan rajin dan malas?', p: 'Artinya sama atau berlawanan?', o: ['Antonim', 'Sinonim', 'Tingkat'], j: '<b>Berlawanan arti</b>.' },
    { v: [R('b:Rajin : b:Malas'), R('g:Hemat : ?')], q: 'Pasangan untuk hemat?', p: 'Cari lawan kata hemat.', o: ['Boros', 'Irit', 'Kaya', 'Cermat'], vb: [R('b:Rajin : b:Malas'), R('g:Hemat : r:Boros')], j: 'Lawan hemat adalah <b>boros</b>. “Irit” justru sinonimnya.' }] },
  main: [{ t: 'pilah', berdiri: [-.6, .5], judul: 'Kenali hubungan', tanya: 'Hubungan apa ini?', tempat: { sama: 'Sinonim', lawan: 'Antonim', tingkat: 'Tingkat' }, butir: [
    ['kertas', '#A : B', 'Cepat : Lekas', 'sama', 'Artinya <b>sama</b>.'], ['kertas', '#A : B', 'Naik : Turun', 'lawan', 'Artinya <b>berlawanan</b>.'], ['kertas', '#A : B', 'Gerimis : Hujan lebat', 'tingkat', 'Kata kedua <b>lebih kuat</b>.'], ['kertas', '#A : B', 'Senang : Gembira', 'sama', 'Artinya <b>sama</b>.'], ['kertas', '#A : B', 'Suka : Tergila-gila', 'tingkat', 'Kata kedua <b>lebih kuat</b>.']] }],
  sendiri: [
    { v: [R('b:Besar : b:Raksasa'), R('g:Dingin : ?')], q: 'Kata yang tepat?', o: ['Beku', 'Panas', 'Sejuk', 'Hangat'], s: 'Raksasa lebih kuat daripada besar.', vb: [R('b:Besar : b:Raksasa'), R('g:Dingin : r:Beku')], j: 'Hubungannya <b>tingkat</b>. Beku lebih kuat daripada dingin, sedangkan sejuk lebih lemah.' },
    { v: R('b:Pandai : b:Pintar'), q: 'Pasangan yang hubungannya sama?', o: ['Bohong : Dusta', 'Pandai : Bodoh', 'Sakit : Sembuh', 'Guru : Murid'], s: 'Pandai dan pintar bersinonim.', vb: [R('b:Pandai : b:Pintar'), R('g:Bohong : g:Dusta')], j: 'Bohong dan dusta juga <b>sinonim</b>.' },
    { v: R('b:Kemarau : b:Kekeringan'), q: 'Kemarau dapat menyebabkan kekeringan. Pasangan yang sama?', o: ['Hujan deras : Banjir', ['Banjir : Hujan deras', 'Hubungannya benar, tetapi <b>urutannya terbalik</b>.'], 'Kering : Basah', 'Musim : Cuaca'], s: 'Sebab dulu, baru akibat.', j: '<b>Sebab : akibat</b>, dan urutannya tidak boleh terbalik.' },
    { v: [T('Suka menjadi cinta|bila makin kuat', 'b'), T('… menjadi …|bila makin kuat', 'g')], q: 'Soalnya kini berupa kalimat. Pasangan yang tepat?', o: ['takut ; ngeri', ['ngeri ; takut', 'Hubungannya benar, tetapi <b>urutannya terbalik</b>.'], 'takut ; berani', 'pandai ; pintar'], s: 'Kata kedua harus lebih kuat daripada kata pertama.', vb: [T('Suka menjadi cinta', 'b'), T('Takut menjadi ngeri', 'g')], j: 'Hubungannya <b>tingkat</b>. Caranya sama, hanya bentuk soalnya yang berupa kalimat.' }],
  ringkas: [['bicara', 'Buat <b>kalimat penghubung</b>'], ['#A : B', 'Pakai kalimat <b>sama persis</b>'], ['jalur', 'Tingkat = <b>lebih kuat</b>'], ['putar', 'Jaga <b>urutannya</b>']]
});

GM.logika('detektif', K, 'ak-fungsi', 'Analogi: fungsi, alat, dan pelaku', {
  buka: 'Di meja bukti ada alat, pelaku, dan hasil kerja. Kita cari <b>pasangan yang setara</b>.',
  kenali: [['palu', 'Alat : fungsi', 'A <b>dipakai untuk</b> B. Termometer : mengukur suhu.'], ['orang', 'Pelaku : hasil', 'A <b>menghasilkan</b> B. Penulis : buku.'], ['toko', 'Pelaku : tempat', 'A <b>bekerja di</b> B. Guru : sekolah.'], ['cari', 'Hubungan spesifik', 'Kalau dua pilihan cocok, <b>perjelas kalimatnya</b>.']],
  kotak: { alat: ['Alat dan fungsi', 'Alat', W.b], hasil: ['Pelaku dan hasil', 'Hasil', W.g], tempat: ['Pelaku dan tempat', 'Tempat', W.r] },
  contoh: { soal: 'Termometer : Suhu = Timbangan : …', tahap: [
    [[R('b:Termometer : b:Suhu'), R('g:Timbangan : ?')], 'Mulai dari pasangan yang lengkap.'],
    [[R('b:Termometer : b:Suhu'), T('Termometer dipakai|untuk mengukur suhu', 'y')], 'Kalimatnya: <b>“A dipakai untuk mengukur B”</b>.'],
    [[R('g:Timbangan : ?'), T('Timbangan dipakai|untuk mengukur …', 'y')], 'Pakai kalimat yang sama untuk timbangan.'],
    [[R('b:Termometer : b:Suhu'), R('g:Timbangan : r:Berat')], 'Jawabannya <b>berat</b>.']] },
  bersama: { soal: 'Hakim : Vonis = Arsitek : …', tahap: [
    { v: R('b:Hakim : b:Vonis'), q: 'Kalimat penghubung yang tepat?', p: 'Vonis adalah hasil kerja hakim.', o: ['A menghasilkan B', 'A dipakai untuk B', 'A bekerja di B', 'A adalah lawan B'], j: 'Hakim <b>menghasilkan</b> vonis.' },
    { v: [R('b:Hakim : b:Vonis'), R('g:Arsitek : ?')], q: 'Arsitek menghasilkan …', p: 'Bukan alatnya, bukan tempatnya.', o: ['Rancangan bangunan', 'Penggaris', 'Kantor', 'Tukang'], vb: [R('b:Hakim : b:Vonis'), R('g:Arsitek : r:Rancangan|bangunan')], j: 'Hasil kerja arsitek adalah <b>rancangan bangunan</b>.' }] },
  main: [{ t: 'pilah', berdiri: [-.6, .5], judul: 'Kenali hubungan', tanya: 'Hubungan apa ini?', tempat: { alat: 'Alat : fungsi', hasil: 'Pelaku : hasil', tempat: 'Pelaku : tempat' }, butir: [
    ['kertas', '#A : B', 'Gunting : Memotong', 'alat', 'Gunting <b>dipakai untuk</b> memotong.'], ['kertas', '#A : B', 'Pelukis : Lukisan', 'hasil', 'Pelukis <b>menghasilkan</b> lukisan.'], ['kertas', '#A : B', 'Petani : Sawah', 'tempat', 'Petani <b>bekerja di</b> sawah.'], ['kertas', '#A : B', 'Teleskop : Melihat bintang', 'alat', 'Teleskop <b>dipakai untuk</b> melihat bintang.'], ['kertas', '#A : B', 'Komponis : Lagu', 'hasil', 'Komponis <b>menghasilkan</b> lagu.']] }],
  sendiri: [
    { v: R('b:Jam : b:Waktu'), q: 'Jam dipakai untuk mengukur waktu. Pasangan yang sama?', o: ['Meteran : Panjang', 'Waktu : Jam', 'Pensil : Kertas', 'Penjahit : Baju'], s: 'Cari alat ukur dan yang diukur.', vb: [R('b:Jam : b:Waktu'), R('g:Meteran : g:Panjang')], j: 'Meteran <b>mengukur</b> panjang.' },
    { v: [R('b:Koki : b:Dapur'), R('g:Pilot : ?')], q: 'Kata yang tepat?', o: ['Kokpit', 'Pesawat tempur', 'Penumpang', 'Terbang'], s: 'Dapur adalah ruang kerja koki.', vb: [R('b:Koki : b:Dapur'), R('g:Pilot : r:Kokpit')], j: 'Ruang kerja pilot adalah <b>kokpit</b>.' },
    { v: R('b:Gergaji : b:Kayu'), q: 'Gergaji memotong kayu. Pasangan yang hubungannya paling mirip?', o: ['Gunting : Kain', 'Palu : Paku', 'Kayu : Meja', 'Tukang : Gergaji'], s: 'Perjelas kalimatnya: A dipakai untuk memotong B.', vb: [R('b:Gergaji : b:Kayu'), R('g:Gunting : g:Kain')], j: 'Palu <b>memukul</b> paku, sedangkan gunting <b>memotong</b> kain.' },
    { v: R('b:Petani : b:Cangkul : b:Sawah'), q: 'Sekarang tiga kata. Pasangan yang hubungannya sama?', o: ['Koki : Wajan : Dapur', ['Koki : Dapur : Wajan', 'Kata-katanya benar, tetapi <b>urutannya tertukar</b>.'], 'Guru : Murid : Sekolah', 'Penulis : Buku : Perpustakaan'], s: 'Pelaku, lalu alatnya, lalu tempat kerjanya.', vb: [R('b:Petani : b:Cangkul : b:Sawah'), R('g:Koki : g:Wajan : g:Dapur', { i: 'p' })], j: '<b>Pelaku : alat : tempat kerja</b>. Murid dan buku bukan alat.' }],
  ringkas: [['palu', 'Alat: <b>dipakai untuk</b>'], ['orang', 'Pelaku: <b>menghasilkan</b>'], ['toko', 'Tempat: <b>bekerja di</b>'], ['cari', 'Dua cocok? <b>Perjelas kalimat</b>']]
});

GM.logika('detektif', K, 'ak-bagian', 'Analogi: bagian, tempat, dan asal', {
  buka: 'Kasus terakhir: benda, <b>bagiannya</b>, tempatnya, dan asalnya.',
  kenali: [['mobil', 'Bagian : keseluruhan', 'A adalah <b>bagian dari</b> B. Roda : mobil.'], ['parsel', 'Benda : tempat simpan', 'A <b>disimpan di</b> B. Padi : lumbung.'], ['tanaman', 'Hasil : asal', 'A <b>berasal dari</b> B. Susu : sapi.'], ['peta', 'Negara : ibu kota', 'B adalah <b>pusat pemerintahan</b> A. Jepang : Tokyo.']],
  kotak: { bagian: ['Bagian', 'Bagian', W.b], tempat: ['Tempat', 'Tempat', W.g], asal: ['Asal', 'Asal', W.r] },
  contoh: { soal: 'Roda : Mobil = Halaman : …', tahap: [
    [[R('b:Roda : b:Mobil'), R('g:Halaman : ?')], 'Lihat pasangan pertama.'],
    [[R('b:Roda : b:Mobil'), T('Roda adalah bagian dari mobil', 'y')], 'Kalimatnya: <b>“A adalah bagian dari B”</b>.'],
    [[R('g:Halaman : ?'), T('Halaman adalah bagian dari …', 'y')], 'Pakai kalimat yang sama.'],
    [[R('b:Roda : b:Mobil'), R('g:Halaman : r:Buku')], 'Jawabannya <b>buku</b>.']] },
  bersama: { soal: 'Padi : Lumbung = Mobil : …', tahap: [
    { v: R('b:Padi : b:Lumbung'), q: 'Kalimat penghubung yang tepat?', p: 'Lumbung adalah bangunan penyimpanan.', o: ['A disimpan di B', 'A adalah bagian dari B', 'A dibuat di B', 'A berasal dari B'], j: 'Padi <b>disimpan di</b> lumbung.' },
    { v: [R('b:Padi : b:Lumbung'), R('g:Mobil : ?')], q: 'Mobil disimpan di …', p: 'Bukan bagian, bukan pabriknya.', o: ['Garasi', 'Roda', 'Jalan', 'Pabrik'], vb: [R('b:Padi : b:Lumbung'), R('g:Mobil : r:Garasi')], j: 'Tempat menyimpan mobil adalah <b>garasi</b>.' }] },
  main: [{ t: 'pilah', berdiri: [-.6, .5], judul: 'Kenali hubungan', tanya: 'Hubungan apa ini?', tempat: { bagian: 'Bagian dari', tempat: 'Disimpan di', asal: 'Berasal dari' }, butir: [
    ['kertas', '#A : B', 'Jari : Tangan', 'bagian', 'Jari <b>bagian dari</b> tangan.'], ['kertas', '#A : B', 'Uang : Brankas', 'tempat', 'Uang <b>disimpan di</b> brankas.'], ['kertas', '#A : B', 'Madu : Lebah', 'asal', 'Madu <b>berasal dari</b> lebah.'], ['kertas', '#A : B', 'Atap : Rumah', 'bagian', 'Atap <b>bagian dari</b> rumah.'], ['kertas', '#A : B', 'Baju : Lemari', 'tempat', 'Baju <b>disimpan di</b> lemari.']] }],
  sendiri: [
    { v: [R('b:Jepang : b:Tokyo'), R('g:Thailand : ?')], q: 'Kata yang tepat?', o: ['Bangkok', 'Manila', 'Hanoi', 'Phuket'], s: 'Tokyo adalah ibu kota Jepang.', vb: [R('b:Jepang : b:Tokyo'), R('g:Thailand : r:Bangkok')], j: 'Ibu kota Thailand adalah <b>Bangkok</b>.' },
    { v: R('b:Susu : b:Sapi'), q: 'Susu berasal dari sapi. Pasangan yang sama?', o: ['Telur : Ayam', 'Ayam : Telur', 'Sapi : Rumput', 'Susu : Gelas'], s: 'Hasil dulu, lalu asalnya.', vb: [R('b:Susu : b:Sapi'), R('g:Telur : g:Ayam')], j: 'Telur <b>berasal dari</b> ayam. “Ayam : Telur” terbalik.' },
    { v: R('b:Ikan : b:Akuarium'), q: 'Ikan dipelihara di akuarium. Pasangan yang sama?', o: ['Burung : Sangkar', 'Burung : Sayap', 'Sangkar : Burung', 'Ikan : Sungai'], s: 'Tempat memelihara hewan.', vb: [R('b:Ikan : b:Akuarium'), R('g:Burung : g:Sangkar')], j: 'Burung <b>dipelihara di</b> sangkar.' },
    { v: [T('Buku terdiri atas halaman', 'b'), T('… terdiri atas …', 'g')], q: 'Pasangan yang melengkapi kalimat kedua?', o: ['kalimat ; kata', ['kata ; kalimat', 'Terbalik. Kalimat yang <b>tersusun dari</b> kata.'], 'penulis ; buku', 'rak ; perpustakaan'], s: 'Keseluruhan dulu, baru bagiannya.', vb: [T('Buku terdiri atas halaman', 'b'), T('Kalimat terdiri atas kata', 'g')], j: '<b>Keseluruhan : bagian</b>. Perhatikan urutannya dalam kalimat.' }],
  ringkas: [['mobil', '<b>Bagian dari</b>'], ['parsel', '<b>Disimpan di</b>'], ['tanaman', '<b>Berasal dari</b>'], ['putar', 'Awas <b>urutan terbalik</b>']]
});
}
