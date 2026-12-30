/* Misi game Empat Konsensus Kebangsaan di Gedung Konstitusi. Isi mengikuti data/m/konsensus.js; format langkah: lihat data/g/integritas.js. */
{
const { r, y, g, b, o, p, a, k } = GM.W, siapa = 'nadia', tema = 'putih', pintu = 'Konstitusi';
const MASUK = { dari: [4.6, -4.2, 0], ke: [3, -1.2], anda: [.5, -1.2] }, KELUAR = [4.6, -4.2];

GM.ruang('pil-pancasila', { tema, pintu, siapa, benda: {
  sejarah: ['papan', 'A', 'Papan sejarah', { j: 'Tahun 1945', k: [[r, '1 Jun'], [y, '22 Jun'], [b, '18 Agu']] }], sila1: ['lempeng', 'B', '1 Bintang', { s: ['1', 'Bintang'], w: k }], sila2: ['lempeng', 'C', '2 Rantai', { s: ['2', 'Rantai'], w: r }],
  sila3: ['pohon', 'D', '3 Beringin'], sila4: ['lempeng', 'E', '4 Banteng', { s: ['4', 'Banteng'], w: r }], sila5: ['kotak', 'F', '5 Padi kapas', { s: 'Padi kapas', w: g }], naskah: ['buku', 'G', 'Buku Pancasila', { s: 'Pancasila' }] } });
GM.ruang('pil-uud', { tema, pintu, siapa, benda: {
  papan: ['papan', 'A', 'Empat alinea', { j: 'Pembukaan UUD', k: [[r, 'I'], [y, 'II'], [b, 'III'], [g, 'IV']] }], angka: ['layar', 'B', 'Cara mengubah UUD', { k: [[r, '1/3'], [y, '2/3'], [g, '50%+1']] }], rak: ['rak', 'C', 'Rak peraturan'],
  buku: ['buku', 'E', 'Buku UUD 1945', { s: 'UUD 1945' }], ham: ['kotak', 'D', 'Hak asasi', { s: 'HAM', w: r }], ekonomi: ['kotak', 'F', 'Ekonomi dan sosial', { s: '33–34', w: o }], didik: ['kotak', 'G', 'Pendidikan dan budaya', { s: '31–32', w: b }] } });
GM.ruang('pil-lembaga', { tema, pintu, siapa, benda: {
  papan: ['papan', 'A', 'Papan lembaga', { j: 'Saling mengawasi', w: b, k: [[r, 'MPR'], [b, 'DPR'], [g, 'DPD']] }], pimpin: ['layar', 'B', 'Hak DPR', { k: [[r, 'Tanya'], [y, 'Selidik'], [g, 'Pendapat']] }], bpk: ['lemari', 'C', 'BPK', { s: 'BPK' }],
  ky: ['timbangan', 'D', 'Komisi Yudisial'], mk: ['gedung', 'E', 'Mahkamah Konstitusi', { s: 'MK', w: b }], ma: ['gedung', 'F', 'Mahkamah Agung', { s: 'MA', w: r }], palu: ['palu', 'G', 'Palu sidang'] } });
GM.ruang('pil-nkri', { tema: 'biru', pintu, siapa, benda: {
  papan: ['papan', 'A', 'Papan bentuk negara', { j: 'Bentuk negara', k: [[r, '1945'], [y, '1949'], [g, '1950']] }], peta: ['peta', 'B', 'Peta wilayah', { titik: 1, j: 'Wilayah NKRI' }], asas: ['lempeng', 'C', 'Asas otonomi', { s: ['Pasal', '18'], w: b }],
  kapal: ['kapal', 'D', 'Kapal Djuanda'], bendera: ['bendera', 'E', 'Merah Putih'], pusat: ['kotak', 'F', 'Urusan pusat', { s: 'Pusat', w: r }], daerah: ['kotak', 'G', 'Urusan daerah', { s: 'Daerah', w: g }] } });
GM.ruang('pil-bhinneka', { tema: 'ungu', pintu, siapa, benda: {
  papan: ['papan', 'A', 'Papan semboyan', { j: 'Bhinneka Tunggal Ika', w: k, k: [[r, 'Beda'], [g, 'Satu']] }], peta: ['peta', 'B', 'Peta keragaman'], batik: ['gamelan', 'C', 'Kesenian daerah'],
  sutasoma: ['buku', 'E', 'Kakawin Sutasoma', { s: 'Sutasoma', w: p }], beda: ['sofa', 'D', 'Ruang dialog', { w: p }], kurang: ['kotak', 'F', 'Perlu diperbaiki', { s: 'Perbaiki', w: r }], tepat: ['kotak', 'G', 'Sikap tepat', { s: 'Tepat', w: g }] } });

GM.misi.konstitusi = [
{ id: 'pil-pancasila', n: 'Pancasila', adegan: 'pil-pancasila', langkah: [
  { t: 'dialog', siapa, mood: 'senang', teks: 'Selamat datang di Gedung Konstitusi. Di ruangan ini tiap sila punya <b>lambangnya sendiri</b>.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['lambang', 'Pancasila', '<b>Dasar negara</b>, ideologi, dan pandangan hidup bangsa Indonesia.', 'naskah'],
    ['orang', 'BPUPKI', 'Badan yang <b>membahas dasar negara</b>. Ketuanya dr. Radjiman Wedyodiningrat.', 'sejarah'],
    ['catat', 'Panitia Sembilan', 'Sembilan tokoh yang menyusun <b>Piagam Jakarta</b>. Ketuanya Soekarno.', 'sejarah'],
    ['buku', 'Piagam Jakarta', 'Rancangan pembukaan UUD bertanggal <b>22 Juni 1945</b>.', 'sejarah'],
    ['gedung', 'PPKI', 'Panitia yang <b>mengesahkan Pancasila</b> dalam Pembukaan UUD 1945 pada 18 Agustus 1945.'],
    ['timbang', 'Ideologi', 'Kumpulan <b>gagasan dan cita-cita</b> yang memberi arah bagi bangsa.']] },
  { t: 'belajar', benda: {
    sejarah: ['jam', 'Tiga tanggal penting', '<p data-f="pancasila"><b>1 Juni</b>: Soekarno mengusulkan Pancasila.</p><p data-f="piagam"><b>22 Juni</b>: Piagam Jakarta.</p><p data-f="ppki"><b>18 Agustus</b>: disahkan PPKI.</p><p>Demi persatuan, sila pertama diubah menjadi <b>Ketuhanan Yang Maha Esa</b>.</p>'],
    naskah: ['buku', 'Kedudukan Pancasila', '<p><b>Dasar negara</b> dan <b>sumber segala sumber hukum negara</b>.</p><p>Nilai dasarnya <b>tetap</b>. Yang berkembang adalah penjabaran dan penerapannya.</p>'],
  } },
  { t: 'dialog', siapa, sorot: [-1, 1.4, 0, 12], teks: 'Sekarang datangi <b>lima lambang sila</b>. Tiap sila punya kata kunci perilaku yang sering muncul di soal.', tombol: 'Lanjut' },
  { t: 'belajar', benda: {
    sila1: ['bintang', 'Sila 1: agama', '<p><b>Kata kunci:</b> ibadah, toleransi agama, tidak memaksakan <b>agama</b>.</p><p><b>Contoh:</b> memberi rekan waktu untuk beribadah.</p>'],
    sila2: ['rantai', 'Sila 2: martabat manusia', '<p><b>Kata kunci:</b> menolong korban, tenggang rasa, tidak semena-mena, tidak membeda-bedakan.</p><p><b>Contoh:</b> melayani semua warga dengan sopan.</p>'],
    sila3: ['beringin', 'Sila 3: bangsa', '<p><b>Kata kunci:</b> cinta tanah air, rela berkorban untuk negara, bersatu, lintas suku.</p><p><b>Contoh:</b> bersedia ditempatkan di daerah mana pun.</p>'],
    sila4: ['banteng', 'Sila 4: keputusan bersama', '<p><b>Kata kunci:</b> musyawarah, menerima hasil, hak pilih, tidak memaksakan <b>kehendak</b>.</p><p><b>Contoh:</b> menjalankan hasil rapat meski usul sendiri kalah.</p>'],
    sila5: ['padi', 'Sila 5: pembagian dan hak', '<p><b>Kata kunci:</b> merata, gotong royong, hak dan kewajiban seimbang, hemat, kerja keras.</p><p><b>Contoh:</b> melayani sesuai antrean.</p>'] } },
  { t: 'pilah', berdiri: [-.6, .5], judul: 'Cocokkan dengan sila', tanya: 'Kejadian ini mencerminkan sila ke berapa?', tempat: { sila1: '1 Ketuhanan', sila2: '2 Kemanusiaan', sila3: '3 Persatuan', sila4: '4 Kerakyatan', sila5: '5 Keadilan' }, butir: [
    ['buku', 'bintang', 'Memberi tetangga ketenangan saat beribadah', 'sila1', 'Toleransi <b>beragama</b>: sila pertama.'],
    ['parsel', 'rantai', 'Menolong korban kecelakaan karena rasa kemanusiaan', 'sila2', 'Menolong karena <b>kemanusiaan</b>: sila kedua.'],
    ['bendera', 'beringin', 'Bergaul akrab dengan teman dari berbagai suku', 'sila3', 'Rukun <b>antarsuku</b>: sila ketiga.'],
    ['kertas', 'banteng', 'Menerima hasil musyawarah meski semula berbeda pendapat', 'sila4', '<b>Musyawarah</b> dan menerima hasilnya: sila keempat.'],
    ['parsel', 'padi', 'Membagi bantuan secara merata', 'sila5', '<b>Pemerataan</b>: sila kelima.']] },
  { t: 'pilah', berdiri: [-.6, .5], judul: 'Awas tertukar', tanya: 'Cari tujuan perbuatannya. Sila ke berapa?', tempat: { sila1: '1 Ketuhanan', sila2: '2 Kemanusiaan', sila3: '3 Persatuan', sila4: '4 Kerakyatan', sila5: '5 Keadilan' }, butir: [
    ['kertas', 'suara', 'Tidak memaksakan usul sendiri dalam rapat', 'sila4', 'Yang tidak dipaksakan adalah <b>kehendak</b>: sila keempat. Kalau <b>agama</b>, sila pertama.'],
    ['buku', 'tolak', 'Tidak mengajak paksa teman mengikuti agamanya', 'sila1', 'Yang tidak dipaksakan adalah <b>agama</b>: sila pertama.'],
    ['map', 'perisai', 'Berani membela rekan yang diperlakukan sewenang-wenang', 'sila2', 'Membela <b>martabat manusia</b>: sila kedua, walaupun terasa seperti soal keadilan.'],
    ['uang', 'toko', 'Melatih warga miskin berdagang supaya mandiri', 'sila5', 'Tujuannya <b>kesejahteraan yang merata</b>: sila kelima.'],
    ['bendera', 'tentara', 'Menunda urusan pribadi demi tugas negara di perbatasan', 'sila3', '<b>Bangsa di atas kepentingan pribadi</b>: sila ketiga.'],
    ['parsel', 'keluarga', 'Kerja bakti memperbaiki jalan kampung', 'sila5', '<b>Gotong royong</b> untuk kesejahteraan bersama: sila kelima.']] },
  { t: 'urut', judul: 'Sejarah perumusan', teks: 'Peristiwa mana yang paling awal?', butir: ['BPUPKI dibentuk', 'Pidato Soekarno', 'Piagam Jakarta', 'Pengesahan PPKI'], salah: 'Ingat bulannya: <b>April, 1 Juni, 22 Juni, 18 Agustus</b>.', jelas: '29 April, 1 Juni, 22 Juni, <b>18 Agustus 1945</b>.' },
  { t: 'pilih', siapa, judul: 'Bu Nadia bertanya', teks: 'Pancasila disebut ideologi terbuka. Apa yang boleh berkembang?', opsi: [
    ['Penjabaran dan penerapannya', 1, 'Nilai <b>instrumental dan praksis</b> berkembang mengikuti zaman.'],
    ['Bunyi dan nilai dasar kelima sila', 0, 'Nilai dasar bersifat <b>tetap</b>.'],
    ['Tidak ada yang boleh berkembang', 0, 'Kalau begitu Pancasila menjadi <b>tertutup</b>. Penerapannya boleh menyesuaikan zaman.']] }
], ringkas: [['#1|Juni', '<b>Hari Lahir Pancasila</b>'], ['#22|Juni', '<b>Piagam Jakarta</b>, Panitia Sembilan'], ['#18|Agu', '<b>Disahkan</b> PPKI'], ['bintang', 'Agama, martabat, bangsa, keputusan, <b>pembagian</b>']] },

{ id: 'pil-uud', n: 'UUD 1945 dan pasal-pasalnya', adegan: 'pil-uud', langkah: [
  { t: 'dialog', siapa, teks: 'Ini ruang naskah UUD 1945. Pasalnya banyak, jadi kita hafalkan <b>yang paling sering muncul</b>.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['buku', 'UUD NRI Tahun 1945', '<b>Hukum dasar tertulis</b> dan peraturan tertinggi di Indonesia.', 'buku'],
    ['catat', 'Pembukaan', 'Bagian awal UUD yang terdiri atas <b>empat alinea</b>.', 'papan'],
    ['#Pasal|(ayat)', 'Pasal dan ayat', '<b>Pasal</b> adalah nomor aturan. <b>Ayat</b> adalah bagian di dalam pasal, ditulis dalam kurung.'],
    ['jalur', 'Amendemen', '<b>Perubahan</b> UUD. Sudah dilakukan empat kali, dari 1999 sampai 2002.', 'angka'],
    ['orang', 'MPR', '<b>Majelis Permusyawaratan Rakyat</b>, lembaga yang berwenang mengubah UUD.', 'angka'],
    ['perisai', 'HAM', '<b>Hak Asasi Manusia</b>, diatur dalam Pasal 28A sampai 28J.', 'ham'],
    ['grafik', 'APBN dan APBD', '<b>Anggaran</b> pendapatan dan belanja negara, serta anggaran daerah.']] },
  { t: 'belajar', benda: {
    papan: ['catat', 'Isi empat alinea', '<p><b>I</b> kemerdekaan hak segala bangsa. <b>II</b> perjuangan dan cita-cita.</p><p><b>III</b> berkat rahmat Allah. <b>IV</b> tujuan negara dan rumusan Pancasila.</p>'],
    buku: ['#31–34', 'Pasal berurutan', '<p><b>31</b> pendidikan, <b>32</b> kebudayaan, <b>33</b> perekonomian, <b>34</b> kesejahteraan sosial.</p><p><b>27</b> persamaan hukum, pekerjaan, bela negara. <b>29</b> agama. <b>30</b> pertahanan.</p>'],
    angka: ['#1/3|2/3', 'Mengubah UUD (Pasal 37)', '<p>Diusulkan <b>1/3</b> anggota MPR, dihadiri <b>2/3</b>, disetujui <b>50% + 1</b> dari seluruh anggota.</p><p>Bentuk <b>NKRI tidak dapat diubah</b>.</p>'] } },
  { t: 'pilah', berdiri: [-.6, .5], judul: 'Kembalikan naskah', tanya: 'Masuk kotak mana?', tempat: { ham: 'HAM (28A–28J)', didik: '31–32', ekonomi: '33–34' }, butir: [
    ['kertas', 'buku', 'Anggaran pendidikan minimal 20%', 'didik', '<b>Pasal 31 ayat (4)</b>.'],
    ['kertas', 'tanaman', 'Bumi, air, dan kekayaan alam untuk kemakmuran rakyat', 'ekonomi', '<b>Pasal 33 ayat (3)</b>.'],
    ['kertas', 'telepon', 'Hak berkomunikasi dan memperoleh informasi', 'ham', '<b>Pasal 28F</b>.'],
    ['kertas', 'keluarga', 'Fakir miskin dan anak telantar dipelihara negara', 'ekonomi', '<b>Pasal 34 ayat (1)</b>.'],
    ['kertas', 'budaya', 'Negara memajukan kebudayaan nasional', 'didik', '<b>Pasal 32</b>.']] },
  { t: 'cocok', judul: 'Lengkapi angka Pasal 37', teks: 'Berapa jumlah anggota MPR yang dibutuhkan?', pasang: [['Mengajukan usul perubahan', '1/3'], ['Menghadiri sidang', '2/3'], ['Menyetujui putusan', '50% + 1']], jelas: 'Usul <b>1/3</b>, hadir <b>2/3</b>, setuju <b>50% + 1</b>.' },
  { t: 'urut', judul: 'Urutan peraturan', teks: 'Mana yang paling tinggi?', butir: ['UUD 1945', 'Ketetapan MPR', 'UU atau Perppu', 'Peraturan Pemerintah', 'Peraturan Presiden', 'Peraturan Daerah'], salah: 'Mulai dari yang <b>tertinggi</b>. Yang dibuat DPR dan Presiden berada di atas aturan pelaksananya.', jelas: 'Aturan yang lebih rendah <b>tidak boleh bertentangan</b> dengan yang lebih tinggi. Nomor 1 adalah yang tertinggi.' },
  { t: 'pilih', siapa, judul: 'Kasus hari ini', teks: 'Seseorang memfitnah tetangganya dan berdalih "Pasal 28E menjamin kebebasan berpendapat". Apa tanggapan Anda?', opsi: [
    ['Pasal 28J mewajibkan menghormati hak orang lain', 1, 'Kebebasan dijamin, tetapi <b>dibatasi hak orang lain</b> dan undang-undang.'],
    ['Benar, pendapat apa pun bebas', 0, 'Tetangganya juga berhak atas <b>perlindungan diri dan kehormatan</b> (Pasal 28G).'],
    ['Kebebasan berpendapat tidak dijamin', 0, 'Dijamin <b>Pasal 28E ayat (3)</b>, tetapi ada batasnya.']] }
], ringkas: [['#31|32', 'Pendidikan dan <b>kebudayaan</b>'], ['#33|34', 'Perekonomian dan <b>kesejahteraan sosial</b>'], ['#28E|28J', 'Berpendapat, dengan <b>batas</b>'], ['#1/3|2/3', 'Setuju <b>50% + 1</b>']] },

{ id: 'pil-lembaga', n: 'Lembaga negara dan kewenangannya', adegan: 'pil-lembaga', langkah: [
  { t: 'dialog', siapa, teks: 'Warga sering salah alamat saat mencari keadilan. Anda bertugas <b>mengantar berkas ke lembaga yang tepat</b>.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['timbang', 'Checks and balances', 'Lembaga negara <b>sejajar dan saling mengawasi</b>. Tidak ada lembaga tertinggi.', 'papan'],
    ['orang', 'MPR, DPR, DPD', '<b>MPR</b> mengubah UUD. <b>DPR</b> membuat undang-undang. <b>DPD</b> mewakili daerah.', 'papan'],
    ['gedung', 'MK', '<b>Mahkamah Konstitusi</b>, menguji undang-undang terhadap UUD.', 'mk'],
    ['palu', 'MA', '<b>Mahkamah Agung</b>, mengadili kasasi dan menguji aturan di bawah undang-undang.', 'ma'],
    ['perisai', 'KY', '<b>Komisi Yudisial</b>, mengusulkan hakim agung dan menjaga kehormatan hakim.', 'ky'],
    ['cari', 'BPK', '<b>Badan Pemeriksa Keuangan</b>, memeriksa pengelolaan keuangan negara.', 'bpk'],
    ['catat', 'Kasasi', '<b>Permohonan ke MA</b> untuk memeriksa kembali penerapan hukum dalam putusan pengadilan.']] },
  { t: 'belajar', benda: {
    mk: ['gedung', 'Empat wewenang MK', '<p>Menguji <b>UU terhadap UUD</b>, sengketa kewenangan lembaga, pembubaran partai, dan <b>hasil pemilu</b>.</p><p>Putusannya <b>final</b>. Hakimnya sembilan orang.</p>'],
    pimpin: ['cari', 'Tiga hak DPR', '<p><b>Interpelasi:</b> meminta keterangan. <b>Angket:</b> menyelidiki.</p><p><b>Menyatakan pendapat:</b> menanggapi kebijakan atau kejadian luar biasa.</p>'],
    palu: ['palu', 'Empat pengampunan', '<p><b>Grasi:</b> keringanan hukuman. <b>Rehabilitasi:</b> pemulihan nama baik. Pertimbangan <b>MA</b>.</p><p><b>Amnesti:</b> penghapusan akibat hukum. <b>Abolisi:</b> penghentian penuntutan. Pertimbangan <b>DPR</b>.</p>'] } },
  { t: 'pilah', berdiri: [-.6, .5], judul: 'Antar berkas', tanya: 'Ke lembaga mana?', tempat: { mk: 'MK', ma: 'MA', ky: 'KY', bpk: 'BPK' }, butir: [
    ['map', 'buku', 'Undang-undang dinilai bertentangan dengan UUD 1945', 'mk', 'UU terhadap <b>UUD</b>: MK.'],
    ['map', 'catat', 'Peraturan pemerintah dinilai bertentangan dengan undang-undang', 'ma', 'Aturan <b>di bawah UU</b>: MA.'],
    ['amplop', 'nilai', 'Sengketa hasil pemilu', 'mk', '<b>Perselisihan hasil pemilu</b>: MK.'],
    ['uang', 'grafik', 'Pemeriksaan keuangan negara', 'bpk', '<b>Keuangan negara</b>: BPK.'],
    ['kertas', 'lencana', 'Usulan calon hakim agung', 'ky', 'KY <b>mengusulkan</b>, DPR menyetujui, Presiden menetapkan.']] },
  { t: 'cocok', judul: 'Kenali istilahnya', teks: 'Apa sebutannya?', pasang: [['DPR meminta keterangan pemerintah', 'Interpelasi'], ['DPR menyelidiki dugaan pelanggaran', 'Angket'], ['Keringanan hukuman bagi terpidana', 'Grasi'], ['Penghentian proses penuntutan', 'Abolisi'], ['Pemulihan nama baik', 'Rehabilitasi']], pengecoh: ['Amnesti'], kecoh: '<b>Amnesti</b> adalah penghapusan akibat hukum pidana, biasanya bagi sekelompok orang.', jelas: 'Grasi dan rehabilitasi: <b>MA</b>. Amnesti dan abolisi: <b>DPR</b>.' },
  { t: 'urut', judul: 'Pemberhentian Presiden', teks: 'Dari mana prosesnya dimulai?', butir: ['DPR berpendapat', 'MK memutus', 'DPR mengusulkan', 'MPR memutuskan'], salah: 'Pendapat <b>DPR</b> diperiksa <b>MK</b> dulu, lalu dibawa ke <b>MPR</b>.', jelas: 'MK memeriksa paling lama <b>90 hari</b>. Keputusan akhir ada di <b>MPR</b>.' }
], ringkas: [['gedung', 'MK: <b>UU terhadap UUD</b>'], ['palu', 'MA: <b>aturan di bawah UU</b>'], ['cari', 'Interpelasi <b>bertanya</b>, angket <b>menyelidiki</b>'], ['timbang', 'Semua lembaga <b>sejajar</b>']] },

{ id: 'pil-nkri', n: 'NKRI dan kedaulatan wilayah', adegan: 'pil-nkri', langkah: [
  { t: 'dialog', siapa, teks: 'Indonesia adalah <b>negara kesatuan berbentuk republik</b>. Di ruangan ini Anda melihat bagaimana wilayahnya menjadi utuh.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['perisai', 'Kedaulatan', '<b>Kekuasaan tertinggi</b>. Di Indonesia berada di tangan rakyat.', 'bendera'],
    ['satu', 'Negara kesatuan', 'Kedaulatannya <b>satu</b>, dengan satu UUD. Berbeda dari negara serikat (federal).', 'papan'],
    ['jalur', 'RIS', '<b>Republik Indonesia Serikat</b>, bentuk negara dari 27 Desember 1949 sampai 17 Agustus 1950.', 'papan'],
    ['peta', 'Otonomi daerah', 'Kewenangan daerah untuk <b>mengurus diri sendiri</b> menurut undang-undang.', 'asas'],
    ['palu', 'Yustisi', 'Urusan <b>peradilan dan hukum</b>.', 'pusat'],
    ['uang', 'Moneter dan fiskal', '<b>Moneter</b>: peredaran uang. <b>Fiskal</b>: pajak dan anggaran negara.', 'pusat']] },
  { t: 'belajar', benda: {
    asas: ['peta', 'Tiga asas', '<p><b>Desentralisasi</b> menyerahkan urusan. <b>Dekonsentrasi</b> melimpahkan ke gubernur atau instansi vertikal.</p><p><b>Tugas pembantuan</b> menugaskan daerah.</p>'],
    kapal: ['kapal', 'Deklarasi Djuanda', '<p><b>13 Desember 1957</b>: laut di antara pulau menjadi <b>satu kesatuan wilayah</b>.</p><p data-f="mochtar">Diakui dunia lewat <b>UNCLOS 1982</b>, yang diperjuangkan <b>Mochtar Kusumaatmadja</b>.</p><p>Kini 13 Desember adalah <b>Hari Nusantara</b>.</p>'],
    peta: ['peta', 'Wilayah kita', '<p><b>38 provinsi</b>, dengan ujung <b>Sabang, Merauke, Miangas, dan Rote</b>.</p><p data-f="sabang">Ujung barat: <b>Sabang</b>, Aceh</p><p data-f="merauke">Ujung timur: <b>Merauke</b>, Papua Selatan</p><p data-f="rote">Ujung selatan: <b>Rote</b>, Nusa Tenggara Timur</p><p>Berbatasan darat dengan <b>Malaysia, Papua Nugini, dan Timor-Leste</b>.</p>'] } },
  { t: 'pilah', berdiri: [-.6, .5], judul: 'Pilah urusan', tanya: 'Urusan mutlak pusat atau bisa diurus daerah?', tempat: { pusat: 'Urusan pusat', daerah: 'Urusan daerah' }, butir: [
    ['map', 'dunia', 'Politik luar negeri', 'pusat', 'Termasuk <b>enam urusan mutlak pusat</b>.'],
    ['map', 'gedung', 'Perbaikan taman kota', 'daerah', 'Bisa diurus lewat <b>otonomi daerah</b>.'],
    ['uang', 'uang', 'Kebijakan moneter nasional', 'pusat', '<b>Moneter dan fiskal nasional</b> milik pusat.'],
    ['kertas', 'tentara', 'Pertahanan negara', 'pusat', '<b>Pertahanan</b> dan keamanan milik pusat.'],
    ['kertas', 'buku', 'Pengelolaan perpustakaan kabupaten', 'daerah', 'Bisa diurus <b>pemerintah daerah</b>.']] },
  { t: 'cocok', judul: 'Pasangkan asas', teks: 'Asas apa yang dipakai?', pasang: [['Urusan pusat diserahkan ke daerah otonom', 'Desentralisasi'], ['Urusan dilimpahkan ke gubernur sebagai wakil pusat', 'Dekonsentrasi'], ['Daerah ditugasi melaksanakan sebagian urusan', 'Tugas pembantuan']], jelas: 'Kata kuncinya: <b>menyerahkan, melimpahkan, menugaskan</b>.' },
  { t: 'urut', judul: 'Kembali ke NKRI', teks: 'Mana yang terjadi lebih dulu?', butir: ['Negara kesatuan', 'Menjadi RIS', 'Mosi Integral', 'Kembali NKRI', 'Dekret Presiden'], salah: 'Ingat tahunnya: <b>1945, 1949, April 1950, Agustus 1950, 1959</b>.', jelas: '<b>Mosi Integral</b> Mohammad Natsir, 3 April 1950, mengajak kembali bersatu. NKRI kembali pada <b>17 Agustus 1950</b>.' },
  { t: 'pilih', siapa, judul: 'Kasus hari ini', teks: 'Kabupaten kaya tambang ingin menahan semua pendapatannya dan tidak menyetor bagian pusat. Apa tanggapan Anda?', opsi: [
    ['Sampaikan lewat dialog dan usulan perubahan aturan', 1, 'Aspirasinya boleh, tetapi <b>lewat jalur hukum</b>. Hasil sumber daya dibagi agar daerah lain juga berkembang.'],
    ['Boleh, itu hak otonomi', 0, 'Otonomi <b>bukan kedaulatan sendiri</b>.'],
    ['Abaikan saja keluhannya', 0, 'Soal keadilan pembagian perlu <b>didengar dan dibahas</b>.']] }
], ringkas: [['satu', 'Kedaulatan <b>satu</b>, bentuk NKRI tetap'], ['peta', '<b>Serahkan, limpahkan, tugaskan</b>'], ['#1950', '<b>17 Agustus</b> kembali ke NKRI'], ['kapal', 'Djuanda: <b>laut pemersatu</b>']] },

{ id: 'pil-bhinneka', n: 'Bhinneka Tunggal Ika', adegan: 'pil-bhinneka', langkah: [
  { t: 'dialog', siapa, mood: 'senang', teks: 'Semboyan di pita Garuda punya kisah panjang. Pelajari dulu, lalu bantu warga <b>menyusun perayaan kampung</b>.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['satu', 'Bhinneka Tunggal Ika', '<b>Berbeda-beda, tetapi tetap satu</b>.', 'papan'],
    ['buku', 'Kakawin', '<b>Puisi panjang</b> dalam bahasa Jawa Kuno.', 'sutasoma'],
    ['orang', 'Toleransi', '<b>Menghormati</b> perbedaan tanpa harus ikut menjalankan.', 'tepat'],
    ['budaya', 'Multikulturalisme', 'Mengakui bahwa semua budaya <b>setara</b>.', 'tepat'],
    ['konflik', 'Minoritas', 'Kelompok yang <b>jumlahnya lebih sedikit</b>. Hak dasarnya sama.'],
    ['gedung', 'FKUB', '<b>Forum Kerukunan Umat Beragama</b>, penghubung dalam persoalan antarumat.', 'beda']] },
  { t: 'belajar', benda: {
    sutasoma: ['buku', 'Asal semboyan', '<p data-f="sutasoma">Dari kakawin <b>Sutasoma</b> karya <b>Mpu Tantular</b>, masa Majapahit.</p><p data-f="nagara">Jangan tertukar: <b>Negarakertagama</b> karya <b>Mpu Prapanca</b>.</p>'],
    batik: ['budaya', 'Akulturasi dan asimilasi', '<p><b>Akulturasi:</b> budaya berpadu, ciri aslinya <b>tetap ada</b>. Contohnya Menara Kudus.</p><p><b>Asimilasi:</b> berbaur sampai menjadi budaya <b>baru</b>.</p>'],
    peta: ['peta', 'Dua macam perbedaan', '<p><b>Diferensiasi:</b> perbedaan mendatar, seperti suku, agama, dan ras.</p><p><b>Stratifikasi:</b> perbedaan bertingkat, seperti ekonomi dan pendidikan.</p>'] } },
  { t: 'pilah', berdiri: [-.6, .5], judul: 'Nilai sikap warga', tanya: 'Sudah tepat atau perlu diperbaiki?', tempat: { tepat: 'Sudah tepat', kurang: 'Perlu diperbaiki' }, butir: [
    ['map', 'orang', 'Menghormati tetangga yang beribadah tanpa ikut menjalankan', 'tepat', 'Inilah <b>toleransi</b>.'],
    ['kertas', 'larang', 'Mewajibkan semua warga berpakaian adat yang sama', 'kurang', 'Ini <b>penyeragaman</b>, bertentangan dengan Bhinneka.'],
    ['map', 'budaya', 'Memberi panggung yang setara bagi semua budaya', 'tepat', 'Inilah <b>multikulturalisme</b>.'],
    ['kertas', 'gembokRusak', 'Tidak peduli pada kelompok lain asalkan tidak terganggu', 'kurang', 'Ini <b>pembiaran</b>. Kebersamaan tidak terbangun.']] },
  { t: 'cocok', judul: 'Pasangkan karya', teks: 'Siapa pengarangnya?', pasang: [['Sutasoma', 'Mpu Tantular'], ['Negarakertagama', 'Mpu Prapanca'], ['Arjunawiwaha', 'Mpu Kanwa']], jelas: 'Semboyan kita berasal dari <b>Sutasoma, Mpu Tantular</b>.' },
  { t: 'datang', siapa: 'wulan', mood: 'sedih', ...MASUK, judul: 'Panitia perayaan', teks: 'Wulan datang membawa rencana acara kampung…' },
  { t: 'pilih', siapa: 'wulan', mood: 'sedih', teks: '"Supaya ringkas, panitia hanya menampilkan kesenian suku terbanyak. Warga lain merasa tersisih. Apa usul Anda?"', opsi: [
    ['Susun acara bersama dengan tampilan singkat bergiliran', 1, 'Waktu tetap terkendali dan <b>semua merasa memiliki</b> acara itu.'],
    ['Hapus semua kesenian supaya adil', 0, 'Terlihat adil, tetapi <b>menghapus keragaman</b>.'],
    ['Ikuti saja suara terbanyak', 0, 'Suara terbanyak tidak boleh <b>menyisihkan kelompok kecil</b>.']] },
  { t: 'pergi', siapa: 'wulan', ke: KELUAR, teks: '"Kami undang wakil semua suku untuk menyusun acara."' }
], ringkas: [['buku', '<b>Sutasoma</b>, Mpu Tantular'], ['#36A', 'Garuda dan <b>semboyannya</b>'], ['orang', 'Toleransi <b>menghormati</b>, bukan mencampuradukkan'], ['budaya', 'Akulturasi: <b>ciri asli tetap ada</b>']] }
];
}
