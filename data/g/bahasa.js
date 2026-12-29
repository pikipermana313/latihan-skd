/* Misi game Bahasa Indonesia di Kantor Redaksi. Isi mengikuti data/m/bahasa.js; format langkah: lihat data/g/integritas.js. */
{
const { r, y, g, b, o, p, a, k } = GM.W, siapa = 'yusuf', tema = 'ungu', pintu = 'Redaksi';
const MASUK = { dari: [4.6, -4.2, 0], ke: [3, -1.2], anda: [.5, -1.2] }, KELUAR = [4.6, -4.2];

GM.ruang('bhs-efektif', { tema, pintu, siapa, benda: {
  papan: ['papan', 'A', 'Papan S dan P', { j: 'Kalimat efektif', w: p, k: [[r, 'Subjek'], [b, 'Predikat']] }], layar: ['layar', 'B', 'Kata berpasangan', { k: [[g, 'tidak'], [y, 'tetapi']] }], rak: ['rak', 'C', 'Rak redaksi'],
  ketik: ['mesinTik', 'E', 'Mesin tik'], koran: ['koran', 'D', 'Tumpukan koran'], sunting: ['kotak', 'F', 'Perlu disunting', { s: 'Sunting', w: r }], cetak: ['cetak', 'G', 'Mesin cetak'] } });
GM.ruang('bhs-ejaan', { tema: 'biru', pintu, siapa, benda: {
  papan: ['papan', 'A', 'Papan huruf kapital', { j: 'Huruf kapital', w: b, k: [[r, 'A'], [y, 'a']] }], koma: ['layar', 'B', 'Papan tanda baca', { k: [[r, ','], [y, ':'], [g, '-']] }], eyd: ['rak', 'C', 'Rak EYD V'],
  komputer: ['komputer', 'E', 'Naskah berita', { s: 'Naskah' }], koran: ['koran', 'D', 'Koran lama'], serangkai: ['kotak', 'F', 'Ditulis serangkai', { s: 'Serangkai', w: b }], pisah: ['kotak', 'G', 'Ditulis terpisah', { s: 'Terpisah', w: g }] } });
GM.ruang('bhs-kata', { tema: 'kayu', pintu, siapa, benda: {
  papan: ['papan', 'A', 'Huruf yang luluh', { j: 'Huruf luluh', w: p, k: [[r, 'K'], [y, 'T'], [g, 'S'], [b, 'P']] }], gabung: ['layar', 'B', 'Gabungan kata', { k: [[g, 'kerja'], [b, 'sama']] }], kbbi: ['buku', 'E', 'KBBI', { s: 'KBBI' }],
  rak: ['rak', 'C', 'Rak kamus'], ketik: ['mesinTik', 'D', 'Mesin tik'], salah: ['sampah', 'F', 'Tidak baku'], baku: ['kotak', 'G', 'Kata baku', { s: 'Baku', w: g }] } });
GM.ruang('bhs-paragraf', { tema, pintu, siapa, benda: {
  papan: ['papan', 'A', 'Letak kalimat utama', { j: 'Kalimat utama', w: p, k: [[r, 'Awal'], [b, 'Akhir']] }], layar: ['layar', 'B', 'Jenis paragraf', { k: [[r, 'Kisah'], [y, 'Info'], [g, 'Ajak']] }], rak: ['rak', 'C', 'Rak bacaan'],
  meja: ['meja', 'E', 'Meja sunting', { s: 'Sunting' }], koran: ['koran', 'D', 'Koran hari ini'], akhir: ['kotak', 'F', 'Induktif', { s: 'Induktif', w: b }], awal: ['kotak', 'G', 'Deduktif', { s: 'Deduktif', w: r }] } });
GM.ruang('bhs-makna', { tema: 'hijau', pintu, siapa, benda: {
  papan: ['papan', 'A', 'Papan makna', { j: 'Makna kata', w: g, k: [[b, 'Asli'], [o, 'Kiasan']] }], layar: ['layar', 'B', 'Padanan istilah', { k: [[r, 'unduh'], [g, 'unggah']] }], kamus: ['rak', 'C', 'Rak kamus'],
  tukar: ['buku', 'E', 'Kata yang tertukar', { s: 'Tertukar', w: o }], komputer: ['komputer', 'D', 'Meja penerjemah', { s: 'Istilah' }], kiasan: ['kotak', 'F', 'Konotatif', { s: 'Konotatif', w: o }], asli: ['kotak', 'G', 'Denotatif', { s: 'Denotatif', w: b }] } });

GM.misi.redaksi = [
{ id: 'bhs-efektif', n: 'Kalimat efektif', adegan: 'bhs-efektif', langkah: [
  { t: 'dialog', siapa, mood: 'senang', teks: 'Selamat datang di Kantor Redaksi. Anda menjadi <b>penyunting</b>. Kalimat yang berbelit tidak boleh naik cetak.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['bicara', 'Kalimat efektif', 'Kalimat yang <b>dipahami pembaca persis</b> seperti maksud penulis.', 'papan'],
    ['orang', 'Subjek', '<b>Siapa atau apa</b> yang dibicarakan. Dalam "Pegawai menulis surat", subjeknya <b>pegawai</b>.', 'papan'],
    ['catat', 'Predikat', '<b>Apa yang dilakukan</b> atau keadaannya. Dalam "Pegawai menulis surat", predikatnya <b>menulis</b>.', 'papan'],
    ['larang', 'Mubazir', '<b>Berlebihan</b>. Dua kata bermakna sama dipakai sekaligus, misalnya "agar supaya".', 'sunting'],
    ['timbang', 'Paralel', 'Bentuk kata dalam perincian <b>sejajar</b>: mencatat, melaporkan, mengarsipkan.'],
    ['konflik', 'Ambigu', 'Kalimat yang <b>bermakna ganda</b>.']] },
  { t: 'belajar', benda: {
    papan: ['orang', 'Subjek yang hilang', '<p>Salah: "<b>Dalam</b> rapat itu membahas anggaran."</p><p>Benar: "Rapat itu membahas anggaran." Kata depan di awal <b>menghapus subjek</b>.</p>'],
    layar: ['rantai', 'Kata berpasangan', '<p><b>tidak</b> ..., <b>tetapi</b> ...</p><p><b>bukan</b> ..., <b>melainkan</b> ...</p><p><b>baik</b> ... <b>maupun</b> ...</p>'],
    ketik: ['nyatakan', 'Enam ciri', '<p><b>Sepadan, paralel, hemat, cermat, logis, padu</b>.</p><p>Yang paling pendek belum tentu efektif. Maknanya harus tetap lengkap.</p>'] } },
  { t: 'pilah', berdiri: [-.6, .5], judul: 'Periksa kalimat', tanya: 'Siap cetak atau perlu disunting?', tempat: { cetak: 'Siap cetak', sunting: 'Sunting' }, butir: [
    ['kertas', 'catat', '"Para warga-warga hadir di balai desa."', 'sunting', '<b>Para</b> dan kata ulang sama-sama jamak. Cukup "Para warga hadir".'],
    ['kertas', 'catat', '"Rapat itu membahas anggaran."', 'cetak', 'Subjek <b>rapat itu</b>, predikat <b>membahas</b>. Sudah jelas.'],
    ['kertas', 'catat', '"Pegawai yang melayani warga dengan ramah."', 'sunting', 'Kata <b>yang</b> menghilangkan predikat. Perbaiki: "Pegawai itu melayani warga dengan ramah."'],
    ['kertas', 'catat', '"Meskipun hujan, ia tetap datang."', 'cetak', 'Cukup <b>satu penghubung</b>. Tidak perlu ditambah "tetapi".']] },
  { t: 'cocok', judul: 'Temukan penyakitnya', teks: 'Ciri apa yang dilanggar?', pasang: [['"Waktu dan tempat kami persilakan."', 'Kelogisan'], ['"Tugasnya mencatat, pelaporan, dan mengarsipkan."', 'Keparalelan'], ['"Mobil kepala dinas yang mewah itu dijual."', 'Kecermatan'], ['"Bekerja keras agar supaya berhasil."', 'Kehematan']], jelas: 'Waktu tidak bisa dipersilakan (<b>logis</b>), bentuk harus sejajar (<b>paralel</b>), jangan bermakna ganda (<b>cermat</b>), jangan mubazir (<b>hemat</b>).' },
  { t: 'datang', siapa: 'dimas', mood: 'sedih', ...MASUK, judul: 'Naskah masuk', teks: 'Dimas membawa pengumuman yang harus diperbaiki…' },
  { t: 'pilih', siapa: 'dimas', mood: 'sedih', teks: '"Kepada seluruh peserta diharapkan agar supaya mengisi daftar hadir." Bagaimana memperbaikinya?', opsi: [
    ['Seluruh peserta diharapkan mengisi daftar hadir.', 1, 'Kata <b>kepada</b> dihapus supaya subjeknya muncul. <b>Agar supaya</b> juga mubazir.'],
    ['Kepada seluruh peserta diharapkan mengisi daftar hadir.', 0, 'Kata <b>kepada</b> masih menghapus subjek.'],
    ['Seluruh peserta diharapkan agar supaya mengisi daftar hadir.', 0, '<b>Agar supaya</b> masih mubazir.']] },
  { t: 'pergi', siapa: 'dimas', ke: KELUAR, teks: '"Jauh lebih jelas. Saya kirim ke percetakan."' }
], ringkas: [['orang', 'Cari <b>subjek dan predikat</b>'], ['larang', 'Coret kata <b>mubazir</b>'], ['rantai', '<b>tidak–tetapi, bukan–melainkan</b>'], ['timbang', 'Perincian harus <b>sejajar</b>']] },

{ id: 'bhs-ejaan', n: 'Ejaan dan tanda baca', adegan: 'bhs-ejaan', langkah: [
  { t: 'dialog', siapa, teks: 'Besok koran terbit, dan naskahnya masih penuh salah ejaan. Pakai pedoman <b>EYD Edisi V</b>.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['buku', 'EYD Edisi V', '<b>Ejaan Bahasa Indonesia yang Disempurnakan</b>, pedoman ejaan yang berlaku sekarang.', 'eyd'],
    ['#A a', 'Huruf kapital', '<b>Huruf besar</b>, misalnya pada awal kalimat dan nama diri.', 'papan'],
    ['jalur', 'Kata depan', 'Kata <b>di, ke, dari</b> yang menunjukkan tempat atau arah. Ditulis terpisah.', 'pisah'],
    ['serah', 'Awalan', 'Imbuhan di depan kata, misalnya <b>di-</b> pada "dibaca". Ditulis serangkai.', 'serangkai'],
    ['catat', 'Anak kalimat', 'Bagian yang <b>tidak bisa berdiri sendiri</b>, misalnya "karena hujan".', 'koma'],
    ['bicara', 'Sapaan', 'Kata untuk <b>memanggil lawan bicara</b>: "Kapan Bapak berangkat?"', 'papan']] },
  { t: 'belajar', benda: {
    papan: ['#A a', 'Kapital atau tidak?', '<p><b>Gubernur Papua Barat</b>, tetapi "ia menjadi <b>gubernur</b>".</p><p><b>batik Cirebon</b> (asal daerah), tetapi <b>jeruk bali</b> (nama jenis).</p>'],
    koma: ['#,', 'Kapan memakai koma?', '<p>"<b>Karena hujan,</b> rapat ditunda." Anak kalimat di depan: pakai koma.</p><p>"Rapat ditunda karena hujan." Di belakang: <b>tanpa koma</b>.</p>'],
    eyd: ['#di', 'Uji cepat kata di', '<p>Bisa diganti <b>dari</b>? Tulis terpisah: di pasar, dari pasar.</p><p>Bisa menjadi <b>me-</b>? Tulis serangkai: ditulis, menulis.</p>'] } },
  { t: 'pilah', berdiri: [-.6, .5], judul: 'Pisah atau rangkai?', tanya: 'Bagaimana penulisannya?', tempat: { pisah: 'Terpisah', serangkai: 'Serangkai' }, butir: [
    ['kertas', '#di +|rumah', 'di + rumah', 'pisah', '<b>di rumah</b>. Menunjukkan tempat.'],
    ['kertas', '#di +|baca', 'di + baca', 'serangkai', '<b>dibaca</b>. Kata kerja pasif, dari membaca.'],
    ['kertas', '#ke +|luar kota', 'ke + luar kota', 'pisah', '<b>ke luar kota</b>. Menunjukkan arah.'],
    ['kertas', '#ke +|tua', 'ke + tua, artinya pemimpin', 'serangkai', '<b>ketua</b>. Di sini ke- adalah imbuhan.'],
    ['kertas', '#di +|antara', 'di + antara', 'pisah', '<b>di antara</b>. Menunjukkan letak.']] },
  { t: 'cari', di: 'komputer', judul: 'Periksa naskah berita', teks: 'Ketuk <b>empat</b> baris yang salah ejaan.', baris: [
    ['Oleh karena itu kepala desa bertindak.', 1, 'Perlu koma: "<b>Oleh karena itu,</b> kepala desa bertindak."'], ['Warga berkumpul dibalai desa.', 1, 'Kata depan ditulis terpisah: <b>di balai desa</b>.'], ['Ia membeli jeruk bali di pasar.', 0, 'Benar. Jeruk bali adalah nama jenis.'],
    ['Ia mahir berbahasa Indonesia.', 0, 'Benar. Kata bahasa ditulis kecil, Indonesia berkapital.'], ['Rapat ditunda, karena hujan.', 1, 'Anak kalimat di belakang <b>tanpa koma</b>.'], ['Lomba ini diikuti pelajar seIndonesia.', 1, 'Memakai tanda hubung: <b>se-Indonesia</b>.']], jelas: 'Empat kesalahan tadi paling sering diuji: <b>koma, kata depan di, anak kalimat, dan tanda hubung</b>.' },
  { t: 'cocok', judul: 'Pilih tanda baca', teks: 'Tanda apa yang dipakai?', pasang: [['Sebelum perincian: "alat berikut ... meja, kursi, dan papan"', 'Titik dua (:)'], ['Kata ulang: anak ... anak', 'Tanda hubung (-)'], ['Rentang tahun: 2024 ... 2026', 'Tanda pisah (–)'], ['Dua kalimat setara tanpa kata penghubung', 'Titik koma (;)']], jelas: 'Tanda hubung <b>pendek</b> untuk kata, tanda pisah <b>panjang</b> untuk rentang.' }
], ringkas: [['#di|rumah', 'Tempat: <b>terpisah</b>'], ['#dibaca', 'Kata kerja: <b>serangkai</b>'], ['#,', 'Anak kalimat <b>di depan</b> memakai koma'], ['#se-|ke-20', 'Memakai <b>tanda hubung</b>']] },

{ id: 'bhs-kata', n: 'Kata baku dan imbuhan', adegan: 'bhs-kata', langkah: [
  { t: 'dialog', siapa, teks: 'Ruangan ini bengkel kata. Kata tidak baku masuk <b>tempat sampah</b>, kata baku masuk kotak hijau.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['nyatakan', 'Kata baku', 'Kata yang bentuk dan ejaannya <b>sesuai kaidah</b>.', 'baku'],
    ['buku', 'KBBI', '<b>Kamus Besar Bahasa Indonesia</b>, rujukan kata baku.', 'kbbi'],
    ['serah', 'Imbuhan', 'Tambahan pada kata dasar, misalnya <b>me-, ber-, -kan, -i</b>.', 'gabung'],
    ['larang', 'Luluh', 'Huruf awal kata dasar <b>hilang</b> saat bertemu awalan. Contoh: sapu menjadi menyapu.', 'papan'],
    ['rantai', 'Bentuk terikat', 'Unsur yang <b>tidak berdiri sendiri</b>, misalnya antar-, pasca-, non-. Ditulis serangkai.'],
    ['#pun|per', 'Partikel', 'Kata kecil seperti <b>pun, per, -lah, -kah</b>.']] },
  { t: 'belajar', benda: {
    papan: ['#K T|S P', 'K, T, S, P', '<p><b>Luluh</b> bila diikuti huruf vokal: kelola → <b>mengelola</b>, taati → <b>menaati</b>.</p><p><b>Tetap</b> bila diikuti konsonan: <b>memproses, mengkritik</b>.</p>'],
    gabung: ['rantai', 'Gabungan kata', '<p>Awalan saja, <b>tetap terpisah</b>: bertanggung jawab.</p><p>Awalan dan akhiran, <b>serangkai</b>: mempertanggungjawabkan.</p>'],
    kbbi: ['buku', 'Kapan pun terpisah?', '<p>Berarti juga atau saja, <b>terpisah</b>: siapa pun, apa pun.</p><p>Pada kata penghubung, <b>serangkai</b>: meskipun, walaupun, adapun.</p>'] } },
  { t: 'pilah', berdiri: [-.6, .5], judul: 'Pilah kata', tanya: 'Baku atau tidak baku?', tempat: { baku: 'Baku', salah: 'Tidak baku' }, butir: [
    ['kertas', '#apotek', 'apotek', 'baku', '<b>Apotek</b>, bukan apotik.'],
    ['kertas', '#resiko', 'resiko', 'salah', 'Yang baku <b>risiko</b>.'],
    ['kertas', '#silahkan', 'silahkan', 'salah', 'Yang baku <b>silakan</b>.'],
    ['kertas', '#praktik', 'praktik', 'baku', '<b>Praktik</b>, bukan praktek.'],
    ['kertas', '#merubah', 'merubah', 'salah', 'Dari kata dasar ubah: <b>mengubah</b>.'],
    ['kertas', '#kuitansi', 'kuitansi', 'baku', '<b>Kuitansi</b>, bukan kwitansi.']] },
  { t: 'cocok', judul: 'Rakit kata', teks: 'Apa bentuk yang benar?', pasang: [['me- + pengaruh + -i', 'memengaruhi'], ['me- + sukses + -kan', 'menyukseskan'], ['me- + proses', 'memproses'], ['me- + cat', 'mengecat']], pengecoh: ['mempengaruhi', 'mensukseskan'], kecoh: 'Huruf <b>p</b> dan <b>s</b> harus luluh bila diikuti vokal.', jelas: 'Kata bersuku satu mendapat <b>menge-</b>: mengecat, mengebom.' },
  { t: 'cari', di: 'ketik', judul: 'Periksa ketikan', teks: 'Ketuk <b>tiga</b> baris yang salah.', baris: [
    ['Siapapun boleh mendaftar.', 1, 'Bukan kata penghubung, jadi terpisah: <b>siapa pun</b>.'], ['Bus antarkota berangkat pagi.', 0, 'Benar. Bentuk terikat antar- ditulis serangkai.'], ['Ia bertanggungjawab penuh.', 1, 'Hanya awalan, jadi terpisah: <b>bertanggung jawab</b>.'],
    ['Meskipun lelah, ia bekerja.', 0, 'Benar. Meskipun adalah kata penghubung.'], ['Surat itu segera di tindak lanjuti.', 1, 'Ada awalan dan akhiran, jadi serangkai: <b>ditindaklanjuti</b>.']], jelas: 'Siapa pun <b>terpisah</b>, bertanggung jawab <b>terpisah</b>, ditindaklanjuti <b>serangkai</b>.' }
], ringkas: [['#K T|S P', 'Luluh sebelum <b>vokal</b>'], ['nyatakan', '<b>risiko, silakan, praktik, mengubah</b>'], ['rantai', '<b>bertanggung jawab</b>, mempertanggungjawabkan'], ['#siapa|pun', 'Terpisah, tetapi <b>meskipun</b> serangkai']] },

{ id: 'bhs-paragraf', n: 'Paragraf dan penalaran bacaan', adegan: 'bhs-paragraf', langkah: [
  { t: 'dialog', siapa, teks: 'Angin mengacak naskah di meja saya. Bantu <b>menyusun kembali paragrafnya</b>.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['cari', 'Gagasan utama', '<b>Inti pembicaraan</b> paragraf. Disebut juga ide pokok.', 'papan'],
    ['bintang', 'Kalimat utama', 'Kalimat yang <b>memuat gagasan utama</b>. Biasanya paling umum.', 'papan'],
    ['catat', 'Kalimat penjelas', '<b>Contoh, data, alasan</b>, atau rincian.'],
    ['#1|▼', 'Deduktif', 'Kalimat utama di <b>awal</b>, lalu rincian.', 'awal'],
    ['#▲|1', 'Induktif', 'Rincian dulu, kalimat utama di <b>akhir</b>.', 'akhir'],
    ['rantai', 'Padu', 'Semua kalimat <b>membahas satu topik</b> yang sama.']] },
  { t: 'belajar', benda: {
    papan: ['jalur', 'Tanda kalimat utama', '<p>Di akhir, biasanya diawali <b>jadi, dengan demikian,</b> atau <b>oleh karena itu</b>.</p><p>Jika di awal dan ditegaskan lagi di akhir, polanya <b>campuran</b>.</p>'],
    layar: ['buku', 'Lima jenis paragraf', '<p><b>Narasi</b> bercerita. <b>Deskripsi</b> menggambarkan. <b>Eksposisi</b> menjelaskan.</p><p><b>Argumentasi</b> meyakinkan dengan bukti. <b>Persuasi</b> mengajak.</p>'],
    meja: ['nyatakan', 'Menyusun kalimat acak', '<p>Kalimat pembuka <b>tidak memakai kata rujukan</b> seperti itu, tersebut, atau namun.</p><p>Simpulan ditaruh <b>di akhir</b>.</p>'] } },
  { t: 'urut', judul: 'Susun paragraf', teks: 'Kalimat mana yang menjadi pembuka?', butir: ['Desa Sukamaju membuka bank sampah.', 'Di tempat itu, warga menyetor sampah terpilah.', 'Hasil penjualannya lalu menjadi tabungan.', 'Dengan demikian, sampah menjadi penghasilan.'], salah: 'Pembuka <b>tidak memakai rujukan</b> seperti "itu" atau "-nya". Kalimat "dengan demikian" ada di akhir.', jelas: 'Pembuka bersifat umum, lalu <b>rujukan mengikuti</b> benda yang dirujuk, dan simpulan menutup.' },
  { t: 'cari', di: 'koran', judul: 'Temukan kalimat tidak padu', teks: 'Topiknya bank sampah. Ketuk <b>satu</b> kalimat yang menyimpang.', baris: [
    ['(1) Bank sampah mengurangi tumpukan sampah desa.', 0, 'Ini justru kalimat utamanya.'], ['(2) Warga memilah sampah dari rumah.', 0, 'Kalimat ini menjelaskan bank sampah.'], ['(3) Hasil penjualannya menjadi tabungan.', 0, 'Kalimat ini menjelaskan manfaat bank sampah.'], ['(4) Kantor desa dicat ulang tahun lalu.', 1, 'Isinya bisa saja benar, tetapi <b>tidak membahas bank sampah</b>.']], jelas: 'Tentukan <b>topiknya dulu</b>, lalu cari kalimat yang membahas hal lain.' },
  { t: 'pilah', berdiri: [-.6, .5], judul: 'Deduktif atau induktif?', tanya: 'Di mana kalimat utamanya?', tempat: { awal: 'Deduktif', akhir: 'Induktif' }, butir: [
    ['kertas', 'catat', '"Olahraga menyehatkan tubuh. Jantung lebih kuat. Tidur lebih nyenyak."', 'awal', 'Pernyataan umum ada <b>di awal</b>.'],
    ['kertas', 'catat', '"Antrean lewat ponsel. Berkas diperiksa cepat. Dengan demikian, layanan makin mudah."', 'akhir', '<b>Dengan demikian</b> menandai simpulan di akhir.'],
    ['kertas', 'catat', '"Pasar itu ramai. Pembeli berdesakan. Pedagang sibuk melayani."', 'awal', 'Kalimat pertama <b>paling umum</b>.'],
    ['kertas', 'catat', '"Sungai meluap. Jalan terendam. Jadi, desa itu dilanda banjir."', 'akhir', '<b>Jadi</b> menandai simpulan di akhir.']] },
  { t: 'cocok', judul: 'Kenali jenis paragraf', teks: 'Apa jenisnya?', pasang: [['Mengajak pembaca menanam pohon', 'Persuasi'], ['Menceritakan perjalanan secara berurutan', 'Narasi'], ['Menggambarkan suasana pantai', 'Deskripsi'], ['Menjelaskan cara kerja mesin', 'Eksposisi'], ['Meyakinkan dengan data dan alasan', 'Argumentasi']], jelas: 'Lihat <b>tujuan penulisnya</b>: bercerita, menggambarkan, menjelaskan, meyakinkan, atau mengajak.' }
], ringkas: [['#1|▼', 'Deduktif: utama di <b>awal</b>'], ['#▲|1', 'Induktif: utama di <b>akhir</b>'], ['rantai', 'Satu paragraf, <b>satu topik</b>'], ['cari', 'Jawab <b>berdasarkan teks</b>']] },

{ id: 'bhs-makna', n: 'Makna kata dan istilah', adegan: 'bhs-makna', langkah: [
  { t: 'dialog', siapa, teks: 'Satu kata yang keliru bisa mengubah isi berita. Di meja ini Anda memeriksa <b>makna kata</b>.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['buku', 'Denotatif', 'Makna <b>sebenarnya</b>. Contoh: meja hijau berarti meja berwarna hijau.', 'asli'],
    ['bintang', 'Konotatif', 'Makna <b>kiasan</b>. Contoh: meja hijau berarti pengadilan.', 'kiasan'],
    ['satu', 'Sinonim dan antonim', '<b>Sinonim</b>: maknanya mirip. <b>Antonim</b>: maknanya berlawanan.'],
    ['#bisa|bisa', 'Homonim', 'Tulisan dan bunyi sama, makna <b>tidak berkaitan</b>: bisa (dapat) dan bisa (racun).'],
    ['orang', 'Polisemi', 'Satu kata, beberapa makna yang <b>masih berkaitan</b>: kepala desa, kepala surat.'],
    ['tanaman', 'Hiponim', 'Kata <b>khusus</b> di bawah kata umum: melati adalah hiponim bunga.', 'kamus'],
    ['cari', 'Konteks', '<b>Isi kalimat di sekitarnya</b> yang membantu menentukan makna.']] },
  { t: 'belajar', benda: {
    papan: ['jalur', 'Makna bisa berubah', '<p><b>Meluas:</b> bapak. <b>Menyempit:</b> sarjana.</p><p><b>Ameliorasi</b> membaik: istri. <b>Peyorasi</b> memburuk: gerombolan.</p>'],
    layar: ['layar', 'Padanan istilah asing', '<p>download <b>unduh</b>, upload <b>unggah</b>, online <b>daring</b>, offline <b>luring</b>.</p><p>link <b>tautan</b>, e-mail <b>surel</b>, feedback <b>umpan balik</b>.</p>'],
    tukar: ['konflik', 'Kata yang sering tertukar', '<p><b>Acuh</b> berarti peduli. <b>Bergeming</b> berarti diam. <b>Absen</b> berarti tidak hadir.</p><p><b>Pukul</b> menunjukkan saat, <b>jam</b> menunjukkan lamanya.</p>'] } },
  { t: 'pilah', berdiri: [-.6, .5], judul: 'Asli atau kiasan?', tanya: 'Denotatif atau konotatif?', tempat: { asli: 'Denotatif', kiasan: 'Konotatif' }, butir: [
    ['kertas', 'palu', '"Kasus itu dibawa ke meja hijau."', 'kiasan', 'Meja hijau berarti <b>pengadilan</b>.'],
    ['kertas', 'toko', '"Ia membeli meja hijau untuk ruang tamu."', 'asli', 'Benar-benar <b>meja berwarna hijau</b>.'],
    ['kertas', 'tolak', '"Ia dikenal ringan tangan membantu tetangga."', 'kiasan', 'Ringan tangan berarti <b>suka menolong</b>.'],
    ['kertas', 'tanaman', '"Bunga itu mekar di taman."', 'asli', 'Bunga di sini <b>tumbuhan sebenarnya</b>.']] },
  { t: 'cocok', judul: 'Terjemahkan istilah', teks: 'Apa padanannya?', pasang: [['download', 'unduh'], ['upload', 'unggah'], ['workshop', 'lokakarya'], ['stakeholder', 'pemangku kepentingan'], ['offline', 'luring']], pengecoh: ['daring'], kecoh: '<b>Daring</b> adalah padanan online, yaitu dalam jaringan.', jelas: 'Unduh <b>turun</b> ke perangkat, unggah <b>naik</b> ke internet.' },
  { t: 'cocok', judul: 'Istilah pemerintahan', teks: 'Istilah apa yang dimaksud?', pasang: [['Kewajiban mempertanggungjawabkan', 'akuntabilitas'], ['Kesenjangan atau perbedaan', 'disparitas'], ['Melibatkan semua', 'inklusif'], ['Menyeluruh', 'komprehensif'], ['Mengurangi dampak buruk', 'mitigasi']], jelas: 'Cari petunjuk di <b>kalimatnya</b>. "Mengurangi disparitas antardaerah" berarti mengurangi kesenjangan.' },
  { t: 'pilih', siapa, judul: 'Pak Yusuf bertanya', teks: '"Ia tidak acuh pada keluhan warga." Apa artinya?', opsi: [
    ['Ia tidak peduli', 1, '<b>Acuh berarti peduli</b>, jadi tidak acuh berarti tidak peduli.'],
    ['Ia sangat peduli', 0, 'Ingat, <b>acuh berarti peduli</b>. Di sini ada kata tidak.'],
    ['Ia tidak hadir', 0, 'Tidak hadir adalah arti kata <b>absen</b>.']] }
], ringkas: [['buku', 'Denotatif <b>asli</b>, konotatif <b>kiasan</b>'], ['layar', '<b>Unduh, unggah, daring, luring</b>'], ['orang', 'Acuh = <b>peduli</b>, bergeming = <b>diam</b>'], ['cari', 'Tebak arti dari <b>konteks</b>']] }
];
/* Jenis Makna kata tidak ada di patokan TWK (SKD.jenisSimpan di data/jenis.js): misinya disimpan, tidak ditampilkan. */
GM.misi.redaksi = GM.misi.redaksi.filter(m => m.id !== 'bhs-makna');
}
