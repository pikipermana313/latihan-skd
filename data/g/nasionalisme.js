/* Misi game Nasionalisme di Museum Kebangsaan. Isi mengikuti data/m/nasionalisme.js; format langkah: lihat data/g/integritas.js.
 * Ruangan dibuat dengan GM.ruang (assets/game/perabot.js), nama adegan = id bab.
 */
{
const { r, y, g, b, o, p, a, k } = GM.W, siapa = 'laras', tema = 'museum', pintu = 'Museum';
const MASUK = { dari: [4.6, -4.2, 0], ke: [3, -1.2], anda: [.5, -1.2] }, KELUAR = [4.6, -4.2];

GM.ruang('nas-identitas', { tema, pintu, siapa, benda: {
  pasal: ['papan', 'A', 'Papan pasal', { j: 'Simbol negara', k: [[r, '35'], [b, '36'], [y, '36A'], [g, '36B']] }], garuda: ['papan', 'B', 'Garuda Pancasila', { j: 'Garuda Pancasila', w: k, k: [[y, '17'], [r, '8'], [b, '45']] }],
  bahasa: ['rak', 'C', 'Rak bahasa'], biola: ['biola', 'D', 'Biola Supratman'], bendera: ['bendera', 'E', 'Merah Putih'], rupiah: ['vitrin', 'F', 'Rupiah', { isi: 'uang', s: 'Rupiah' }] } });
GM.ruang('nas-cinta', { tema, pintu, siapa, benda: {
  papan: ['papan', 'A', 'Empat istilah', { j: 'Cinta tanah air', k: [[r, 'Bangga'], [g, 'Peduli']] }], batik: ['batik', 'B', 'Kain batik'], gamelan: ['gamelan', 'C', 'Gamelan'],
  komodo: ['komodo', 'D', 'Komodo'], pohon: ['pohon', 'E', 'Taman puspa'], hindari: ['kotak', 'F', 'Kotak "Hindari"', { s: 'Hindari', w: r }], sehat: ['kotak', 'G', 'Kotak "Sikap sehat"', { s: 'Sehat', w: g }] } });
GM.ruang('nas-sejarah', { tema: 'kayu', pintu, siapa, benda: {
  papan: ['papan', 'A', 'Garis waktu', { j: 'Garis waktu', k: [[r, '1908'], [y, '1928'], [b, '1945'], [g, '1957']] }], peta: ['peta', 'B', 'Peta perjuangan'], rak: ['rak', 'C', 'Rak organisasi'],
  naskah: ['vitrin', 'E', 'Naskah proklamasi', { isi: 'naskah', s: '1945' }], biola: ['biola', 'D', 'Kongres Pemuda'], sebelum: ['patung', 'F', 'Sebelum 1908', { s: 'Sebelum' }], sesudah: ['buku', 'G', 'Sesudah 1908', { s: 'Sesudah' }] } });
GM.ruang('nas-global', { tema: 'biru', pintu, siapa, benda: {
  papan: ['papan', 'A', 'Papan bebas aktif', { j: 'Bebas aktif', w: b, k: [[b, 'Bebas'], [g, 'Aktif']] }], peta: ['peta', 'B', 'Peta laut', { titik: 1, j: 'Wilayah laut' }], globe: ['globe', 'E', 'Bola dunia'],
  rak: ['lempeng', 'C', 'Peran dunia', { s: ['1955', 'KAA'], w: r }], pohon: ['pohon', 'D', 'Taman'], tolak: ['kotak', 'F', 'Tolak', { s: 'Tolak', w: r }], ambil: ['kotak', 'G', 'Ambil', { s: 'Ambil', w: g }] } });
GM.ruang('nas-persatuan', { tema, pintu, siapa, benda: {
  papan: ['papan', 'A', 'Tahap konflik', { j: 'Tiga tahap', k: [[g, 'Cegah'], [r, 'Henti'], [b, 'Pulih']] }], peta: ['peta', 'B', 'Peta Nusantara'], sofa: ['sofa', 'C', 'Ruang musyawarah'],
  beringin: ['pohon', 'D', 'Pohon beringin'], meja: ['meja', 'E', 'Meja mediasi', { s: 'Mediasi' }], horizontal: ['loket', 'F', 'Horizontal', { s: 'Horizontal', w: b }], vertikal: ['loket', 'G', 'Vertikal', { s: 'Vertikal', w: r }] } });

GM.misi.museum = [
{ id: 'nas-identitas', n: 'Identitas nasional', adegan: 'nas-identitas', langkah: [
  { t: 'dialog', siapa, mood: 'senang', teks: 'Selamat datang di Museum Kebangsaan. Hari ini Anda menjadi <b>pemandu</b>. Kenali dulu simbol negara kita.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['satu', 'Identitas nasional', '<b>Ciri khas</b> yang membuat bangsa Indonesia dikenali dan berbeda dari bangsa lain.'],
    ['bendera', 'Simbol negara', 'Tanda resmi negara: <b>bendera, bahasa, lambang, dan lagu kebangsaan</b>.', 'bendera'],
    ['buku', 'UU 24/2009', 'Undang-undang yang mengatur <b>bendera, bahasa, lambang negara, dan lagu kebangsaan</b>.', 'pasal'],
    ['lambang', 'Garuda Pancasila', '<b>Lambang negara</b>, dengan semboyan Bhinneka Tunggal Ika.', 'garuda'],
    ['uang', 'Rupiah', '<b>Mata uang negara</b>. Wajib dipakai untuk pembayaran di wilayah Indonesia, dengan pengecualian tertentu.', 'rupiah'],
    ['bicara', 'Bahasa negara', 'Bahasa Indonesia dipakai dalam <b>peraturan, dokumen resmi, pendidikan, dan pelayanan publik</b>.', 'bahasa']] },
  { t: 'belajar', benda: {
    bendera: ['bendera', 'Bendera Merah Putih', '<p>Ukurannya <b>2 : 3</b>. Merah di atas, putih di bawah, sama besar.</p><p>Dikibarkan dari <b>matahari terbit sampai terbenam</b>. Setengah tiang berarti <b>berkabung</b>.</p>'],
    garuda: ['lambang', 'Bulu Garuda', '<p>Jumlah bulunya melambangkan <b>17-8-1945</b>.</p><p>Tiap sayap <b>17</b>, ekor <b>8</b>, pangkal ekor <b>19</b>, leher <b>45</b>. Perancangnya <b>Sultan Hamid II</b>.</p>'],
    biola: ['nada', 'Indonesia Raya', '<p>Ciptaan <b>W.R. Supratman</b>. Pertama diperdengarkan dengan biola pada <b>28 Oktober 1928</b>.</p><p>Saat lagu ini dinyanyikan, semua <b>berdiri tegak dengan sikap hormat</b>.</p>'] } },
  { t: 'cocok', judul: 'Pasangkan pasal', teks: 'Pasal UUD 1945 mana yang mengatur simbol ini?', pasang: [['Bendera Merah Putih', 'Pasal 35'], ['Bahasa Indonesia', 'Pasal 36'], ['Garuda Pancasila', 'Pasal 36A'], ['Indonesia Raya', 'Pasal 36B'], ['Mata uang', 'Pasal 23B']], jelas: 'Ingat urutannya: <b>35 bendera, 36 bahasa, 36A lambang, 36B lagu</b>. Mata uang terpisah di <b>Pasal 23B</b>.' },
  { t: 'cari', di: 'bendera', judul: 'Periksa pemakaian bendera', teks: 'Ketuk <b>tiga</b> perlakuan yang dilarang.', baris: [
    ['Merah di atas, putih di bawah', 0, 'Susunan ini benar.'], ['Bendera kusam tetap dikibarkan', 1, 'Bendera yang <b>rusak atau kusam</b> dilarang dikibarkan.'], ['Dikibarkan pada 17 Agustus', 0, 'Mengibarkannya pada tanggal ini justru wajib.'],
    ['Diberi tulisan nama museum', 1, 'Bendera <b>tidak boleh ditambah tulisan atau gambar</b>.'], ['Dipakai untuk membungkus barang', 1, 'Bendera <b>dilarang menjadi pembungkus</b>.'], ['Setengah tiang saat berkabung', 0, 'Setengah tiang memang tanda berkabung.']], jelas: 'Bendera dijaga kehormatannya: <b>tidak kusam, tidak ditulisi, tidak menjadi pembungkus atau iklan</b>.' },
  { t: 'datang', siapa: 'tamu', mood: 'senang', ...MASUK, judul: 'Pengunjung bertanya', teks: 'Raka, pemilik kafe wisata, ingin meminta saran…' },
  { t: 'pilih', siapa: 'tamu', teks: '"Tamu kafe saya kebanyakan turis. Papan nama dan menu saya tulis dalam bahasa asing saja. Bagaimana menurut Anda?"', opsi: [
    ['Utamakan bahasa Indonesia, lalu sertakan bahasa asing', 1, 'Bahasa Indonesia <b>diutamakan</b>, bahasa asing <b>mendampingi</b>. Turis tetap terlayani.'],
    ['Hapus semua bahasa asing', 0, 'Terlalu jauh. Bahasa asing <b>boleh mendampingi</b> pada keadaan yang diatur.'],
    ['Biarkan saja karena tamunya turis', 0, 'Ini mengabaikan <b>kedudukan bahasa negara</b>.']] },
  { t: 'pergi', siapa: 'tamu', ke: KELUAR, teks: '"Baik, papan namanya akan saya ganti."' }
], ringkas: [['#35|36', '<b>35</b> bendera, <b>36</b> bahasa'], ['#36A|36B', '<b>36A</b> lambang, <b>36B</b> lagu kebangsaan'], ['nada', '<b>W.R. Supratman</b>, 28 Oktober 1928'], ['bicara', '<b>Utamakan</b> bahasa Indonesia, bahasa asing mendampingi']] },

{ id: 'nas-cinta', n: 'Cinta tanah air', adegan: 'nas-cinta', langkah: [
  { t: 'dialog', siapa, mood: 'senang', teks: 'Ruangan ini berisi kekayaan Indonesia. Cinta tanah air dibuktikan dengan <b>tindakan</b>, bukan hanya ucapan.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['bendera', 'Nasionalisme', 'Paham yang menempatkan <b>kesetiaan pada bangsa dan negara</b>, sambil tetap menghargai bangsa lain.', 'papan'],
    ['perisai', 'Patriotisme', 'Kerelaan <b>berjuang dan berkorban</b> bagi tanah air.'],
    ['larang', 'Chauvinisme', 'Cinta bangsa <b>berlebihan sampai merendahkan</b> bangsa lain. Harus dihindari.', 'hindari'],
    ['konflik', 'Xenofobia', '<b>Takut atau benci</b> pada orang asing. Harus dihindari.', 'hindari'],
    ['dunia', 'UNESCO', 'Badan PBB untuk <b>pendidikan, ilmu, dan budaya</b>. Badan ini mengakui warisan budaya dunia.'],
    ['toko', 'UMKM', '<b>Usaha Mikro, Kecil, dan Menengah</b>, misalnya perajin dan warung.']] },
  { t: 'belajar', benda: {
    batik: ['budaya', 'Batik dan warisan dunia', '<p>Batik diakui UNESCO pada <b>2 Oktober 2009</b>. Tanggal itu menjadi <b>Hari Batik Nasional</b>.</p><p>Angklung 2010, Tari Saman 2011, pencak silat 2019, gamelan 2021.</p>'],
    komodo: ['tanaman', 'Satwa dan puspa', '<p>Satwa nasional: <b>komodo</b>. Satwa langka: <b>elang jawa</b>.</p><p>Puspa bangsa: <b>melati putih</b>. Puspa pesona: <b>anggrek bulan</b>. Puspa langka: <b>padma raksasa</b>.</p>'],
    gamelan: ['nada', 'Empat langkah memajukan budaya', '<p>UU 5/2017: <b>pelindungan, pengembangan, pemanfaatan, pembinaan</b>.</p><p>Budaya tidak cukup disimpan. Budaya perlu dipraktikkan dan diwariskan.</p>'] } },
  { t: 'pilah', berdiri: [-.6, .5], judul: 'Pilah sikap', tanya: 'Sikap sehat atau perlu dihindari?', tempat: { sehat: 'Sikap sehat', hindari: 'Hindari' }, butir: [
    ['bendera', 'bendera', 'Bangga pada Indonesia dan tetap menghargai negara lain', 'sehat', 'Inilah <b>nasionalisme</b> yang sehat.'],
    ['kertas', 'larang', 'Merasa bangsa sendiri paling hebat dan merendahkan bangsa lain', 'hindari', 'Ini <b>chauvinisme</b>.'],
    ['kertas', 'konflik', 'Membenci semua orang asing', 'hindari', 'Ini <b>xenofobia</b>.'],
    ['map', 'perisai', 'Rela berkorban waktu dan tenaga demi tanah air', 'sehat', 'Ini <b>patriotisme</b>.']] },
  { t: 'cocok', judul: 'Lengkapi label koleksi', teks: 'Pilih nama yang tepat.', pasang: [['Satwa nasional', 'Komodo'], ['Satwa langka', 'Elang jawa'], ['Puspa bangsa', 'Melati putih'], ['Puspa pesona', 'Anggrek bulan']], pengecoh: ['Padma raksasa'], kecoh: '<b>Padma raksasa</b> adalah puspa langka.', jelas: '<b>Komodo</b> satwa nasional, <b>melati putih</b> puspa bangsa.' },
  { t: 'datang', siapa: 'wulan', mood: 'sedih', ...MASUK, judul: 'Warga desa datang', teks: 'Wulan membawa kabar dari desa penenun…' },
  { t: 'pilih', siapa: 'wulan', mood: 'sedih', teks: '"Anak muda di desa saya meninggalkan tenun karena dianggap kuno. Apa yang sebaiknya kami lakukan?"', opsi: [
    ['Latih anak muda membuat desain masa kini, jaga maknanya, lalu jual daring', 1, 'Tenun <b>lestari, berkembang, dan memberi penghasilan</b>. Keterampilannya juga diwariskan.'],
    ['Wajibkan warga memakai tenun setiap hari', 0, 'Ini hanya <b>memaksa</b> dan tidak menumbuhkan rasa cinta.'],
    ['Simpan semua tenun di museum', 0, 'Kainnya aman, tetapi <b>keterampilannya tidak diwariskan</b>.']] },
  { t: 'pergi', siapa: 'wulan', ke: KELUAR, teks: '"Ide yang bagus. Saya ajak para perajin."' }
], ringkas: [['bendera', '<b>Bangga</b> tanpa merendahkan bangsa lain'], ['larang', 'Hindari <b>chauvinisme</b> dan <b>xenofobia</b>'], ['budaya', 'Batik: UNESCO, <b>2 Oktober 2009</b>'], ['tanaman', '<b>Lindungi, kembangkan, manfaatkan, bina</b>']] },

{ id: 'nas-sejarah', n: 'Sejarah pergerakan nasional', adegan: 'nas-sejarah', langkah: [
  { t: 'dialog', siapa, teks: 'Garis waktu museum ini berantakan. Bantu saya <b>menyusunnya kembali</b> sebelum pengunjung datang.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['orang', 'Pergerakan nasional', 'Masa saat perjuangan dilakukan lewat <b>organisasi</b> untuk seluruh bangsa, bukan per daerah.', 'papan'],
    ['buku', 'Boedi Oetomo', 'Organisasi yang lahir <b>20 Mei 1908</b>. Tanggalnya menjadi Hari Kebangkitan Nasional.', 'rak'],
    ['larang', 'Nonkooperasi', '<b>Tidak mau bekerja sama</b> dengan pemerintah kolonial. Contohnya sikap PNI.'],
    ['catat', 'BPUPKI', 'Badan yang <b>menyelidiki persiapan kemerdekaan</b>. Membahas dasar negara dan rancangan UUD.', 'naskah'],
    ['gedung', 'PPKI', 'Panitia pengganti BPUPKI. Pada 18 Agustus 1945 panitia ini <b>mengesahkan UUD 1945</b>.', 'naskah'],
    ['tentara', 'Agresi militer', '<b>Serangan militer Belanda</b> setelah Indonesia merdeka, yaitu pada 1947 dan 1948.'],
    ['dunia', 'KMB', '<b>Konferensi Meja Bundar</b> di Den Haag. Setelahnya, Belanda mengakui kedaulatan Indonesia.']] },
  { t: 'belajar', benda: {
    papan: ['jam', 'Empat tonggak', '<p><b>1908</b> sadar berorganisasi. <b>1928</b> tekad persatuan.</p><p><b>1945</b> negara merdeka. <b>1957</b> wilayah darat dan laut menjadi utuh.</p>'],
    rak: ['buku', 'Organisasi dan tokohnya', '<p><b>1908</b> Boedi Oetomo: Soetomo. <b>1912</b> Muhammadiyah: Ahmad Dahlan. <b>1912</b> Indische Partij: Tiga Serangkai.</p><p><b>1922</b> Taman Siswa: Ki Hajar Dewantara. <b>1927</b> PNI: Soekarno.</p>'],
    biola: ['nada', 'Kongres Pemuda II', '<p><b>27–28 Oktober 1928</b>, dipimpin Soegondo Djojopoespito. Rumusan ikrar oleh Mohammad Yamin.</p><p>Hasilnya <b>Sumpah Pemuda</b>: satu tanah air, satu bangsa, satu bahasa persatuan.</p>'] } },
  { t: 'pilah', berdiri: [-.6, .5], judul: 'Pilah ciri perjuangan', tanya: 'Sebelum atau sesudah 1908?', tempat: { sebelum: 'Sebelum 1908', sesudah: 'Sesudah 1908' }, butir: [
    ['map', 'api', 'Perang fisik di daerah masing-masing', 'sebelum', 'Sebelum 1908 perjuangan bersifat <b>kedaerahan</b>.'],
    ['buku', 'orang', 'Berjuang lewat organisasi, pendidikan, dan pers', 'sesudah', 'Sesudah 1908 perjuangan <b>terorganisasi</b>.'],
    ['kertas', 'lencana', 'Bergantung pada satu raja atau ulama', 'sebelum', 'Akibatnya, perlawanan <b>mudah dipecah</b>.'],
    ['buku', 'buku', 'Dipimpin kaum terpelajar', 'sesudah', '<b>Kaum terpelajar</b> memimpin pergerakan nasional.']] },
  { t: 'urut', judul: 'Menuju proklamasi', teks: 'Peristiwa mana yang terjadi paling awal?', butir: ['Sidang pertama BPUPKI', 'Piagam Jakarta', 'PPKI dibentuk', 'Rengasdengklok', 'Proklamasi', 'UUD 1945 disahkan'], salah: 'Ingat urutannya: <b>BPUPKI, Piagam Jakarta, PPKI</b>, lalu proklamasi.', jelas: '29 Mei, 22 Juni, 7 Agustus, 16 Agustus, <b>17 Agustus</b>, 18 Agustus 1945.' },
  { t: 'urut', judul: 'Jalur perundingan', teks: 'Perundingan mana yang pertama?', butir: ['Linggarjati', 'Renville', 'Roem–Royen', 'KMB'], salah: 'Ingat tahunnya: Linggarjati <b>1947</b>, Renville <b>1948</b>, lalu dua perundingan pada <b>1949</b>.', jelas: 'Urutannya <b>Linggarjati, Renville, Roem–Royen, KMB</b>.' },
  { t: 'pilih', siapa, judul: 'Bu Laras bertanya', teks: 'Apa makna utama Sumpah Pemuda?', opsi: [
    ['Identitas kebangsaan di atas identitas daerah', 1, 'Pemuda <b>tidak menghapus asal-usulnya</b>, tetapi mengikat diri sebagai satu bangsa.'],
    ['Indonesia merdeka secara hukum', 0, 'Kemerdekaan baru dinyatakan pada <b>17 Agustus 1945</b>.'],
    ['Semua budaya daerah dihapus', 0, 'Sumpah Pemuda <b>menyatukan</b>, bukan menghapus keragaman.']] }
], ringkas: [['#1908', 'Boedi Oetomo: <b>kebangkitan nasional</b>'], ['#1928', 'Sumpah Pemuda: <b>persatuan</b>'], ['#1945', 'Proklamasi: <b>kemerdekaan</b>'], ['#1957', 'Deklarasi Djuanda: <b>laut dan darat utuh</b>']] },

{ id: 'nas-global', n: 'Nasionalisme di era global', adegan: 'nas-global', langkah: [
  { t: 'dialog', siapa, mood: 'senang', teks: 'Ruangan ini menunjukkan peran Indonesia di dunia. Kuncinya: <b>saring, bukan tutup</b>.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['dunia', 'Globalisasi', 'Keadaan saat <b>negara-negara makin terhubung</b> lewat perdagangan, budaya, dan teknologi.', 'globe'],
    ['timbang', 'Bebas aktif', '<b>Bebas</b> menentukan sikap sendiri. <b>Aktif</b> ikut mewujudkan perdamaian dunia.', 'papan'],
    ['orang', 'KAA', '<b>Konferensi Asia Afrika</b> di Bandung, 1955. Hasilnya Dasasila Bandung.', 'rak'],
    ['satu', 'Gerakan Non-Blok', 'Kelompok negara yang <b>tidak memihak blok kekuatan besar</b>. Berdiri pada 1961.'],
    ['kapal', 'ZEE', '<b>Zona Ekonomi Eksklusif</b>, laut sampai 200 mil tempat negara berhak atas sumber daya alamnya.', 'peta'],
    ['buku', 'UNCLOS', '<b>Konvensi Hukum Laut PBB</b> tahun 1982. Konvensi ini mengakui konsep negara kepulauan.'],
    ['orang', 'Diaspora', 'Orang Indonesia yang <b>tinggal di luar negeri</b>.']] },
  { t: 'belajar', benda: {
    papan: ['timbang', 'Bukan netral dan diam', '<p>Gagasan bebas aktif disampaikan <b>Mohammad Hatta</b> pada 1948.</p><p>Dasarnya Pembukaan UUD 1945: menolak penjajahan dan ikut menjaga <b>ketertiban dunia</b>.</p>'],
    globe: ['dunia', 'Peran Indonesia', '<p><b>1955</b> KAA di Bandung. <b>1961</b> Gerakan Non-Blok. <b>1967</b> ASEAN di Bangkok, diwakili <b>Adam Malik</b>.</p><p>Pendiri ASEAN: Indonesia, Malaysia, Singapura, Thailand, Filipina.</p>'],
    peta: ['kapal', 'Batas laut', '<p>Laut teritorial <b>12 mil</b>: kedaulatan penuh.</p><p>Zona tambahan <b>24 mil</b>: pengawasan. ZEE <b>200 mil</b>: hak atas sumber daya alam.</p>'] } },
  { t: 'pilah', berdiri: [-.6, .5], judul: 'Saring pengaruh luar', tanya: 'Ambil atau tolak?', tempat: { ambil: 'Ambil', tolak: 'Tolak' }, butir: [
    ['buku', 'buku', 'Ilmu dan teknologi baru', 'ambil', 'Ilmu dan teknologi <b>memajukan bangsa</b>.'],
    ['parsel', 'toko', 'Gaya hidup konsumtif demi gengsi', 'tolak', '<b>Konsumtif</b> adalah risiko globalisasi.'],
    ['map', 'jam', 'Etos kerja disiplin', 'ambil', 'Nilai ini <b>sejalan dengan Pancasila</b>.'],
    ['ponsel', 'palsu', 'Ajakan kebencian dari akun luar negeri', 'tolak', 'Ini <b>bertentangan dengan Pancasila</b>.']] },
  { t: 'cocok', judul: 'Pasangkan peran', teks: 'Apa nama atau angkanya?', pasang: [['Bandung, 1955', 'Konferensi Asia Afrika'], ['Bangkok, 1967', 'ASEAN'], ['Beograd, 1961', 'Gerakan Non-Blok'], ['Batas laut teritorial', '12 mil'], ['Batas ZEE', '200 mil']], jelas: '<b>KAA 1955, GNB 1961, ASEAN 1967</b>. Laut teritorial 12 mil, ZEE 200 mil.' },
  { t: 'datang', siapa: 'tamu', ...MASUK, judul: 'Peserta pameran', teks: 'Raka akan mewakili Indonesia di pameran luar negeri…' },
  { t: 'pilih', siapa: 'tamu', teks: '"Panitia meminta pakaian formal internasional saat pembukaan. Saya ingin menampilkan Indonesia. Bagaimana?"', opsi: [
    ['Ikuti aturan, pakai aksesori batik bila diizinkan, tonjolkan budaya di stan', 1, 'Anda <b>menghormati aturan forum</b> dan tetap <b>percaya diri</b> dengan budaya sendiri.'],
    ['Tolak aturan panitia', 0, 'Kita perlu <b>menghormati aturan</b> forum internasional.'],
    ['Sembunyikan identitas supaya diterima', 0, 'Terbuka pada dunia <b>tidak berarti kehilangan jati diri</b>.']] },
  { t: 'pergi', siapa: 'tamu', ke: KELUAR, teks: '"Siap. Stan saya akan penuh budaya Indonesia."' }
], ringkas: [['timbang', '<b>Bebas aktif</b> bukan netral dan diam'], ['dunia', 'KAA <b>1955</b>, GNB <b>1961</b>, ASEAN <b>1967</b>'], ['kapal', 'Laut teritorial <b>12</b> mil, ZEE <b>200</b> mil'], ['cari', '<b>Saring</b> pengaruh luar, jangan menutup diri']] },

{ id: 'nas-persatuan', n: 'Persatuan dan kerukunan', adegan: 'nas-persatuan', langkah: [
  { t: 'dialog', siapa, teks: 'Dua kelompok pemuda sedang bersitegang. Sebelum membantu mereka, pelajari dulu <b>cara merawat persatuan</b>.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['satu', 'Integrasi nasional', 'Proses <b>menyatukan</b> berbagai kelompok menjadi satu bangsa.', 'peta'],
    ['budaya', 'Etnosentrisme', 'Menganggap <b>budaya sendiri paling baik</b> dan menilai budaya lain dengan ukuran sendiri.'],
    ['keluarga', 'Primordialisme', '<b>Terlalu terikat</b> pada kelompok asal, seperti suku atau daerah.'],
    ['palsu', 'Stereotip', '<b>Cap umum</b> yang dikenakan pada semua anggota kelompok.'],
    ['timbang', 'Mediasi', 'Berunding dengan bantuan <b>pihak netral</b>. Keputusan tetap di tangan para pihak.', 'meja'],
    ['palu', 'Arbitrase', 'Pihak ketiga memberi <b>putusan yang mengikat</b>.'],
    ['orang', 'Rekonsiliasi', '<b>Memulihkan hubungan</b> setelah konflik.']] },
  { t: 'belajar', benda: {
    papan: ['jalur', 'Tiga tahap menangani konflik', '<p><b>Pencegahan:</b> menjaga damai. <b>Penghentian:</b> menghentikan kekerasan.</p><p><b>Pemulihan:</b> rekonsiliasi, rehabilitasi, rekonstruksi. Dasarnya UU 7/2012.</p>'],
    meja: ['timbang', 'Cara damai', '<p><b>Negosiasi:</b> berunding langsung. <b>Mediasi:</b> dibantu pihak netral.</p><p><b>Arbitrase:</b> pihak ketiga memutus. <b>Musyawarah:</b> mencari mufakat bersama.</p>'],
    beringin: ['beringin', 'Persatuan bukan penyeragaman', '<p>Beringin adalah lambang <b>sila ketiga</b>.</p><p>Persatuan berarti mau <b>hidup bersama</b> dan mendahulukan kepentingan bangsa.</p>'] } },
  { t: 'pilah', berdiri: [-.6, .5], judul: 'Pilah jenis integrasi', tanya: 'Horizontal atau vertikal?', tempat: { horizontal: 'Horizontal', vertikal: 'Vertikal' }, butir: [
    ['map', 'orang', 'Warga dari berbagai suku bergotong royong', 'horizontal', '<b>Antarkelompok yang setara</b>: horizontal.'],
    ['kertas', 'presiden', 'Pemerintah mendengarkan usul rakyat', 'vertikal', '<b>Pemerintah dengan rakyat</b>: vertikal.'],
    ['map', 'peta', 'Pusat dan daerah bekerja sama', 'vertikal', '<b>Pusat dengan daerah</b>: vertikal.'],
    ['buku', 'budaya', 'Pemeluk berbagai agama hidup rukun', 'horizontal', 'Menyatukan perbedaan <b>agama</b>: horizontal.']] },
  { t: 'cocok', judul: 'Kenali sikapnya', teks: 'Sikap apa yang tampak?', pasang: [['Menilai adat lain dengan ukuran adat sendiri', 'Etnosentrisme'], ['"Semua orang dari daerah itu pasti kasar"', 'Stereotip'], ['Menolak melayani orang karena sukunya', 'Diskriminasi'], ['Ingin memisahkan daerah dari negara', 'Separatisme']], jelas: 'Stereotip ada di <b>penilaian</b>, diskriminasi ada di <b>perlakuan</b>.' },
  { t: 'datang', siapa: 'bima', mood: 'curiga', ...MASUK, judul: 'Kabar panas', teks: 'Bima datang tergesa membawa ponsel…' },
  { t: 'pilih', siapa: 'bima', mood: 'curiga', teks: '"Ada unggahan yang menuduh kelompok kami mencuri dana kegiatan! Belum tentu benar. Apa langkah pertama?"', opsi: [
    ['Tahan diri, jangan sebarkan, lalu periksa catatan dana bersama', 1, 'Emosi <b>mereda dulu</b>, lalu sumber masalah diperiksa bersama tokoh netral.'],
    ['Balas unggahan itu dengan tuduhan lain', 0, 'Membalas hanya <b>memperluas konflik</b>.'],
    ['Hukum pihak yang dituduh', 0, 'Belum ada <b>bukti</b>. Menghukum sekarang memperuncing konflik.']] },
  { t: 'pergi', siapa: 'bima', ke: KELUAR, teks: '"Baik, saya ajak kedua pihak bertemu."' },
  { t: 'urut', judul: 'Menghadapi hoaks', teks: 'Apa yang dilakukan pertama kali?', butir: ['Tahan diri', 'Periksa sumber', 'Bandingkan fakta', 'Laporkan', 'Klarifikasi santun'], salah: 'Mulai dari <b>diri sendiri</b>, lalu periksa. Setelah terbukti palsu, barulah laporkan.', jelas: '<b>Tahan, periksa, bandingkan, laporkan, klarifikasi</b>.' }
], ringkas: [['jalur', '<b>Cegah, hentikan, pulihkan</b>'], ['timbang', 'Mediator <b>membantu</b>, arbiter <b>memutus</b>'], ['beringin', 'Beringin: <b>sila ketiga</b>'], ['telepon', 'Hoaks: <b>tahan diri dulu</b>, lalu periksa']] }
];
}
