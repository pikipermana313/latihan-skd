/* Pelengkap 29 misi TWK dan alur lembaga: foto asli, cara ingat, benda tambahan, kuis kilat, dan kartu koleksi.
 * Isi mengikuti bab Materi (data/m/) yang sama; dimuat sesudah semua misi TWK dan assets/game/babak.js.
 * L(id misi, {
 *   f: { benda: [id foto atau null, cara ingat] },          menempel pada benda yang sudah ada di langkah belajar
 *   plus: { benda: [ikon, judul, html, id foto, cara ingat] }, benda yang tadinya hanya hiasan ikut dipelajari
 *   sela: [langkah, ...],                                   disisipkan tepat sesudah langkah belajar pertama
 *   kilat: [[tanya, [benar, salah, salah, salah], alasan, id foto], ...],
 *   kartu: [label besar, nama, id foto atau null, ikon, cara ingat] })
 */
{
const semua = Object.values(GM.misi).flat();
const L = (id, q) => {
  const m = semua.find(x => x.id === id), l = m.langkah; let i = l.findIndex(s => s.t === 'belajar');
  for (const s of l) if (s.t === 'belajar') for (const k in s.benda) if (q.f && q.f[k]) { s.benda[k][3] = q.f[k][0]; s.benda[k][4] = q.f[k][1]; }
  if (q.plus) { if (i < 0) { i = l.findIndex(s => s.t === 'kenali') + 1; l.splice(i, 0, { t: 'belajar', benda: {} }); } Object.assign(l[i].benda, q.plus); }
  if (q.sela) l.splice(i + 1, 0, ...q.sela);
  GM.kartu[id] = [q.kartu[1], q.kartu[0], q.kartu[2], q.kartu[3], q.kartu[4]];
  l.push({ t: 'kilat', judul: 'Kuis kilat', soal: q.kilat }, { t: 'kartu', id: [id] });
};

/* ---------- Museum Kebangsaan ---------- */
L('nas-identitas', {
  f: { bendera: ['bendera', 'Merah berani <b>di atas</b>, putih suci <b>di bawah</b>. Ukurannya <b>2 : 3</b>.'], garuda: ['garuda', 'Baca bulunya seperti tanggal lahir: <b>17-8-19-45</b>.'], biola: ['supratman', 'Lagunya lahir bersama Sumpah Pemuda: <b>28 Oktober 1928</b>.'] },
  plus: {
    pasal: ['buku', 'Pasal simbol negara', '<p><b>35</b> bendera, <b>36</b> bahasa, <b>36A</b> lambang, <b>36B</b> lagu kebangsaan. Mata uang ada di Pasal <b>23B</b>.</p><p>Rinciannya ada di <b>UU 24/2009</b>.</p>', null, 'Urutannya <b>Be-Ba-La-La</b>: <b>Be</b>ndera, <b>Ba</b>hasa, <b>La</b>mbang, <b>La</b>gu.'],
    bahasa: ['bicara', 'Dua kedudukan bahasa Indonesia', '<p><b>Bahasa nasional</b>: lambang kebanggaan dan pemersatu antarsuku.</p><p><b>Bahasa negara</b>: dipakai dalam peraturan, dokumen resmi, pendidikan, dan pelayanan publik.</p>', null, '<b>Utamakan</b> Indonesia, <b>lestarikan</b> daerah, <b>kuasai</b> asing.'] },
  sela: [{ t: 'babak', no: 'Kilas balik', tahun: 1928, judul: 'Lagu tanpa syair', adegan: 'sj-1928' },
    { t: 'aksi', nama: 'biola', siapa: 'supratman', judul: 'Indonesia Raya pertama kali', teks: 'Kongres Pemuda II sedang ditutup. Dengarkan biola Supratman…', sesudah: 'Inilah saat <b>Indonesia Raya</b> pertama kali diperdengarkan di depan umum. Lagunya terdiri atas <b>tiga stanza</b>.', foto: 'pppi' },
    { t: 'babak', no: 'Kembali', tahun: 2026, judul: 'Tugas pemandu', adegan: 'nas-identitas' }],
  kilat: [
    ['Pasal berapa yang mengatur bendera negara?', ['Pasal 35', 'Pasal 36', 'Pasal 36A', 'Pasal 36B'], 'Urutannya bendera <b>35</b>, bahasa <b>36</b>, lambang <b>36A</b>, lagu <b>36B</b>.'],
    ['Siapa seniman pada perangko ini dan apa karyanya?', ['W.R. Supratman, pencipta Indonesia Raya', 'Sultan Hamid II, perancang Garuda', 'Mohammad Yamin, perumus ikrar', 'Mpu Tantular, penulis Sutasoma'], '<b>W.R. Supratman</b> mencipta Indonesia Raya.', 'supratman'],
    ['Berapa jumlah bulu pada tiap sayap Garuda?', ['17', '8', '19', '45'], 'Tiap sayap <b>17</b>, ekor <b>8</b>, pangkal ekor <b>19</b>, leher <b>45</b>.'],
    ['Apa arti bendera yang dikibarkan setengah tiang?', ['Tanda berkabung', 'Tanda perayaan', 'Tanda bahaya', 'Tanda tamu negara'], 'Setengah tiang adalah tanda <b>berkabung</b>.'],
    ['Dari karya siapa semboyan Bhinneka Tunggal Ika berasal?', ['Mpu Tantular', 'Mpu Prapanca', 'W.R. Supratman', 'Mohammad Yamin'], 'Asalnya kakawin <b>Sutasoma</b> karya Mpu Tantular.']],
  kartu: ['35–36B', 'Simbol negara', 'garuda', 'lambang', '<b>Be-Ba-La-La</b>: bendera 35, bahasa 36, lambang 36A, lagu 36B.'] });

L('nas-cinta', {
  f: { batik: ['batik', 'Kode batik: <b>2-10-2009</b>. Tanggal 2 bulan 10, tahun 2009.'], komodo: [null, '<b>Bangsa</b> melati, <b>pesona</b> anggrek, <b>langka</b> rafflesia.'], gamelan: [null, 'Seperti merawat pohon: <b>lindungi</b> bibitnya, <b>kembangkan</b>, <b>manfaatkan</b> buahnya, lalu <b>bina</b> penerusnya.'] },
  plus: {
    papan: ['bendera', 'Beda empat istilah', '<p><b>Nasionalisme</b>: setia pada bangsa. <b>Patriotisme</b>: rela berkorban.</p><p><b>Chauvinisme</b>: merendahkan bangsa lain. <b>Xenofobia</b>: takut atau benci orang asing.</p>', null, 'Dua yang pertama <b>sehat</b>, dua yang terakhir <b>sakit</b>.'],
    pohon: ['tanaman', 'Wujud nyata cinta tanah air', '<p><b>Alam</b>: menanam kembali. <b>Budaya</b>: mempraktikkan. <b>Ekonomi</b>: memilih produk lokal yang bermutu. <b>Ilmu</b>: meneliti masalah bangsa.</p><p><b>5 November</b>: Hari Cinta Puspa dan Satwa Nasional.</p>', null, 'Di soal, <b>tindakan nyata</b> mengalahkan slogan.'] },
  kilat: [
    ['Kapan batik diakui UNESCO?', ['2 Oktober 2009', '2 Mei 2009', '28 Oktober 2010', '10 November 2011'], 'Tanggal itu menjadi <b>Hari Batik Nasional</b>.'],
    ['Apa sebutan cinta bangsa yang merendahkan bangsa lain?', ['Chauvinisme', 'Patriotisme', 'Xenofobia', 'Primordialisme'], '<b>Xenofobia</b> berarti takut atau benci pada orang asing.'],
    ['Bunga pada foto ini mendapat sebutan apa?', ['Puspa pesona', 'Puspa bangsa', 'Puspa langka', 'Puspa nusantara'], 'Ini anggrek bulan. Melati <b>bangsa</b>, anggrek <b>pesona</b>, padma raksasa <b>langka</b>.', 'anggrek'],
    ['Mana yang bukan langkah pemajuan kebudayaan menurut UU 5/2017?', ['Penyeragaman', 'Pelindungan', 'Pemanfaatan', 'Pembinaan'], 'Empat langkahnya: <b>pelindungan, pengembangan, pemanfaatan, pembinaan</b>.'],
    ['Warisan budaya mana yang diakui UNESCO pada 2021?', ['Gamelan', 'Angklung', 'Batik', 'Tari Saman'], 'Batik 2009, angklung 2010, saman 2011, <b>gamelan 2021</b>.']],
  kartu: ['2009', 'Batik di UNESCO', 'batik', 'budaya', 'Batik diakui <b>2-10-2009</b>. Cinta tanah air: bangga <b>tanpa merendahkan</b>.'] });

L('nas-global', {
  f: { papan: ['hatta', '<b>Bebas</b> memilih sikap, <b>aktif</b> bertindak. Bukan penonton.'], globe: ['asean', 'Tahunnya naik enam-enam: <b>1955</b> KAA, <b>1961</b> GNB, <b>1967</b> ASEAN.'], peta: [null, 'Kalikan dua: <b>12</b> lalu <b>24</b>. Yang terjauh <b>200</b> untuk mencari ikan.'] },
  plus: {
    rak: ['orang', 'Konferensi Asia Afrika, 1955', '<p>Berlangsung di <b>Bandung</b>, 18–24 April 1955, dan dihadiri <b>29 negara</b>.</p><p>Hasilnya <b>Dasasila Bandung</b>, sepuluh prinsip perdamaian dan kerja sama.</p>', 'bandung', '<b>Dasa</b> berarti sepuluh, jadi <b>Dasasila</b> berisi sepuluh prinsip.'],
    pohon: ['cari', 'Saring, bukan tutup', '<p><b>Selektif</b>: ambil ilmu dan etos kerja. <b>Adaptif</b>: ubah cara, bukan nilai.</p><p><b>Percaya diri</b>: tampilkan budaya sendiri dengan mutu yang baik.</p>', null, 'Bayangkan <b>saringan teh</b>: airnya lewat, ampasnya tertahan.'] },
  kilat: [
    ['Sidang internasional apa yang tampak di foto ini?', ['Konferensi Asia Afrika di Bandung', 'Kongres Pemuda II', 'Sidang BPUPKI', 'Konferensi Meja Bundar'], 'Sidang pleno KAA di <b>Bandung, 1955</b>.', 'bandung'],
    ['Siapa wakil Indonesia saat ASEAN didirikan?', ['Adam Malik', 'Mohammad Hatta', 'Mohammad Roem', 'Djuanda'], 'Adam Malik hadir di <b>Bangkok, 8 Agustus 1967</b>.', 'adammalik'],
    ['Apa arti bebas aktif?', ['Menentukan sikap sendiri dan ikut mewujudkan perdamaian', 'Netral dan tidak ikut campur', 'Memihak negara yang paling kuat', 'Bebas dari semua perjanjian'], 'Bebas aktif <b>bukan netral dan diam</b>.'],
    ['Sampai berapa mil hak Indonesia atas sumber daya alam di ZEE?', ['200 mil', '12 mil', '24 mil', '3 mil'], 'Laut teritorial 12 mil, zona tambahan 24 mil, <b>ZEE 200 mil</b>.'],
    ['Negara mana yang bukan pendiri ASEAN?', ['Vietnam', 'Filipina', 'Thailand', 'Singapura'], 'Pendirinya <b>Indonesia, Malaysia, Singapura, Thailand, Filipina</b>.', 'asean']],
  kartu: ['1955', 'Konferensi Asia Afrika', 'bandung', 'dunia', '<b>1955</b> KAA, <b>1961</b> GNB, <b>1967</b> ASEAN. Selisihnya enam tahun.'] });

L('nas-persatuan', {
  f: { papan: [null, 'Seperti kebakaran: <b>cegah</b> apinya, <b>padamkan</b>, lalu <b>bangun kembali</b>.'], meja: [null, '<b>Media</b>tor hanya menengahi. <b>Arbi</b>ter seperti wasit: ia memutus.'], beringin: [null, 'Satu pohon, banyak akar: <b>berbeda asal, satu batang</b>.'] },
  plus: {
    peta: ['peta', 'Integrasi nasional', '<p><b>Horizontal</b>: antarsuku, agama, dan budaya. <b>Vertikal</b>: pemerintah dengan rakyat, pusat dengan daerah.</p><p>Pendorongnya rasa senasib dan satu bahasa. Pada 1928, pelajar dari banyak daerah berkumpul dalam <b>Kongres Pemuda II</b>.</p>', 'pppi', '<b>Horizontal</b> seperti cakrawala: mendatar, setara.'],
    sofa: ['konflik', 'Sikap yang memecah', '<p><b>Eksklusivisme</b>: memisahkan diri dari kelompok lain. <b>Diskriminasi</b>: membedakan perlakuan karena identitas.</p><p><b>Separatisme</b>: ingin memisahkan diri dari negara.</p>', null, '<b>Stereotip</b> masih di pikiran, <b>diskriminasi</b> sudah menjadi tindakan.'] },
  kilat: [
    ['Apa beda mediasi dan arbitrase?', ['Mediator membantu, arbiter memutus', 'Mediator memutus, arbiter membantu', 'Keduanya selalu lewat pengadilan', 'Keduanya tanpa pihak ketiga'], 'Keputusan mediasi tetap di tangan <b>para pihak</b>.'],
    ['Apa tiga tahap penanganan konflik menurut UU 7/2012?', ['Pencegahan, penghentian, pemulihan', 'Laporan, sidang, hukuman', 'Negosiasi, mediasi, arbitrase', 'Penyelidikan, penyidikan, penuntutan'], '<b>Cegah, hentikan, pulihkan</b>.'],
    ['Menilai budaya lain dengan ukuran budaya sendiri disebut apa?', ['Etnosentrisme', 'Primordialisme', 'Separatisme', 'Eksklusivisme'], '<b>Primordialisme</b> adalah keterikatan berlebihan pada kelompok asal.'],
    ['Pusat dan daerah bekerja sama. Integrasi apa ini?', ['Vertikal', 'Horizontal', 'Budaya', 'Sosial'], 'Hubungan <b>pusat dan daerah</b> termasuk integrasi vertikal.'],
    ['Apa langkah pertama saat menerima kabar yang memecah belah?', ['Tahan diri dan jangan membagikan', 'Balas dengan kabar lain', 'Sebarkan agar orang waspada', 'Keluar dari semua grup'], '<b>Tahan diri dulu</b>, baru periksa sumbernya.']],
  kartu: ['Sila 3', 'Persatuan', 'pppi', 'beringin', '<b>Cegah, hentikan, pulihkan</b>. Mediator membantu, arbiter memutus.'] });

/* ---------- Pos Siaga ---------- */
L('bn-nilai', {
  f: { papan: [null, 'Kata kuncinya <b>cinta, sadar, setia, rela, mampu</b>. Makin ke belakang makin berat tindakannya.'], pasal: [null, '<b>27</b> bela negara, <b>30</b> tahan negara. Yang 27 lebih umum, yang 30 tentang pertahanan dan keamanan.'], tameng: ['komcad', 'Cadangan itu <b>sukarela</b>, seperti menjadi relawan.'] },
  plus: { bendera: ['tentara', 'TNI dan Polri', '<p><b>TNI</b> (AD, AL, AU) mempertahankan keutuhan dan <b>kedaulatan</b> negara.</p><p><b>Polri</b> menjaga <b>keamanan dan ketertiban</b> serta menegakkan hukum. Rakyat adalah kekuatan pendukung.</p>', 'taruna', 'TNI menghadapi <b>musuh negara</b>, Polri menghadapi <b>pelanggar hukum</b>.'] },
  kilat: [
    ['Pasal mana yang mengatur hak dan kewajiban membela negara?', ['Pasal 27 ayat (3)', 'Pasal 30 ayat (1)', 'Pasal 28 ayat (1)', 'Pasal 33 ayat (3)'], 'Pasal 30 ayat (1) mengatur <b>pertahanan dan keamanan</b>.'],
    ['Petugas tetap menolong korban banjir pada hari liburnya. Nilai apa yang paling menonjol?', ['Rela berkorban', 'Kemampuan awal bela negara', 'Setia pada Pancasila', 'Sadar berbangsa'], 'Ada <b>waktu dan tenaga yang dikorbankan</b>.'],
    ['Bagaimana sifat keikutsertaan warga di Komponen Cadangan?', ['Sukarela', 'Wajib bagi semua warga', 'Hanya untuk ASN', 'Berdasarkan undian'], 'Warga <b>berhak mendaftar</b>, bukan wajib.'],
    ['Siapa komponen utama pertahanan negara?', ['TNI', 'Polri', 'Warga negara', 'Satpol PP'], '<b>TNI</b> utama, warga bisa menjadi cadangan dan pendukung.'],
    ['Undang-undang mana yang memuat lima nilai dasar bela negara?', ['UU 23/2019', 'UU 24/2009', 'UU 7/2012', 'UU 5/2017'], '<b>UU 23/2019</b> tentang pengelolaan sumber daya nasional untuk pertahanan.']],
  kartu: ['27 (3)', 'Lima nilai bela negara', null, 'perisai', '<b>Cinta, sadar, setia, rela, mampu</b>. Pasal 27 ayat (3).'] });

L('bn-peran', {
  f: { papan: [null, 'Tanya: <b>keahlian saya apa?</b> Di situlah bela negaranya.'], syarat: [null, '<b>Mampu, berwenang, sah, berdampak</b>. Satu saja gugur, cari tindakan lain.'], tenda: [null, 'Urutannya mengikuti umur: <b>sekolah, masyarakat, tempat kerja</b>.'] },
  plus: {
    peta: ['orang', 'Fisik dan nonfisik', '<p><b>Fisik</b>: menghadapi ancaman bersenjata, misalnya prajurit TNI.</p><p><b>Nonfisik</b>: menguatkan bangsa lewat profesi, misalnya guru di daerah terpencil. Nilainya <b>sama</b>.</p>', null, 'Senjata guru adalah <b>ilmu</b>, senjata nelayan adalah <b>laporan</b>.'],
    radio: ['suara', 'Peran saat bencana', '<p>Bantu <b>sesuai koordinasi petugas</b>: dapur umum, pendataan korban, dan bantuan yang benar-benar dibutuhkan.</p><p>Sebarkan <b>informasi resmi</b> saja. Datang tanpa koordinasi bisa menghambat penyelamatan.</p>', 'bantuan', '<b>Tanya posko dulu</b>, baru bergerak.'] },
  kilat: [
    ['Nelayan melihat kapal asing yang mencurigakan. Apa tindakan yang tepat?', ['Mencatat posisinya dan melapor ke petugas', 'Mengejar dan menabraknya', 'Membiarkan karena bukan tugasnya', 'Mengunggahnya agar viral'], 'Tindakannya <b>sesuai kemampuan dan kewenangan</b>.'],
    ['Mana contoh bela negara nonfisik?', ['Guru mengajar di daerah terpencil', 'Prajurit menjaga perbatasan', 'Komponen Cadangan saat mobilisasi', 'Pasukan menghadapi agresi'], 'Nonfisik berarti <b>lewat profesi dan kehidupan sehari-hari</b>.'],
    ['Apa tiga lingkup pembinaan kesadaran bela negara?', ['Pendidikan, masyarakat, pekerjaan', 'Darat, laut, udara', 'Pusat, provinsi, desa', 'Keluarga, partai, media'], 'Lingkup itu diatur dalam <b>UU 23/2019</b>.'],
    ['Mengapa relawan harus berkoordinasi dengan petugas bencana?', ['Agar bantuannya tidak menghambat penyelamatan', 'Agar mendapat penghargaan', 'Agar dapat meliput lokasi', 'Agar bebas menentukan tugas'], 'Datang tanpa koordinasi dapat <b>menghambat</b>.'],
    ['Apa wujud bela negara seorang ASN?', ['Melayani tanpa membedakan dan menolak pungli', 'Ikut menangkap pelaku kejahatan', 'Membawa senjata saat bertugas', 'Menunggu perintah untuk melayani'], 'ASN membela negara lewat <b>pelayanan yang jujur</b>.']],
  kartu: ['4 syarat', 'Bela negara sesuai peran', null, 'orang', '<b>Mampu, berwenang, sah, berdampak</b>.'] });

L('bn-ancaman', {
  f: { radar: [null, '<b>Hibrida</b> seperti mobil hibrida: dua tenaga digabung.'], papan: [null, '<b>Asta</b> berarti delapan: tiga alam ditambah lima sosial.'], komputer: [null, 'Hambatan dari <b>dalam</b>, gangguan dari <b>luar</b>.'] },
  plus: { tenda: ['api', 'Tiga masa bencana', '<p><b>Prabencana</b>: mitigasi dan kesiapsiagaan. <b>Tanggap darurat</b>: penyelamatan dan kebutuhan dasar.</p><p><b>Pascabencana</b>: rehabilitasi dan rekonstruksi. Koordinatornya <b>BNPB</b> di pusat dan <b>BPBD</b> di daerah.</p>', 'tsunami', '<b>Siap, selamat, pulih</b>.'] },
  kilat: [
    ['Serangan siber disertai propaganda dan tekanan militer termasuk ancaman apa?', ['Hibrida', 'Militer', 'Nonmiliter', 'Lokal'], 'Hibrida menggabungkan ancaman <b>militer dan nonmiliter</b>.'],
    ['Apa isi trigatra?', ['Geografi, penduduk, kekayaan alam', 'Ideologi, politik, ekonomi', 'Darat, laut, udara', 'Militer, nonmiliter, hibrida'], 'Trigatra adalah unsur <b>alamiah</b>, pancagatra unsur sosial.'],
    ['Siapa unsur utama yang menghadapi ancaman nonmiliter?', ['Lembaga sesuai bidangnya', 'Selalu TNI', 'Hanya Polri', 'Hanya warga'], 'Ancaman nonmiliter dihadapi <b>kementerian atau lembaga terkait</b>.'],
    ['Hal yang melemahkan dan berasal dari dalam disebut apa?', ['Hambatan', 'Gangguan', 'Ancaman', 'Tantangan'], '<b>Hambatan</b> dari dalam, <b>gangguan</b> dari luar.'],
    ['Lembaga mana yang menangani keamanan siber dan sandi?', ['BSSN', 'BNPB', 'BPBD', 'BPK'], '<b>BSSN</b>: Badan Siber dan Sandi Negara.']],
  kartu: ['3 + 5', 'Astagatra', null, 'nyatakan', 'Asta = 8: <b>trigatra</b> alam ditambah <b>pancagatra</b> sosial.'] });

L('bn-sejarah', {
  f: { radio: ['yogya', 'Ibu kota jatuh <b>19</b> Desember, pemerintah darurat berdiri <b>22</b> Desember: hanya <b>tiga hari</b>.'], patung: ['monumen', 'Tanggal <b>1</b> bulan <b>3</b>: satu serangan, tiga bukti bagi dunia, yaitu negara, pemerintah, dan TNI masih ada.'], peta: [null, 'Surabaya <b>November</b>, Ambarawa <b>Desember</b>, Bandung <b>Maret</b>, Margarana <b>November</b> tahun berikutnya.'] },
  plus: { papan: ['orang', 'I Gusti Ngurah Rai', '<p>Memimpin <b>Puputan Margarana</b> di Bali pada <b>20 November 1946</b>.</p><p><b>Puputan</b> berarti bertempur sampai titik darah penghabisan.</p>', 'ngurahrai', 'Nama bandara di Bali mengingatkan kita kepada <b>pahlawan Margarana</b>.'] },
  kilat: [
    ['Foto ini diambil di Yogyakarta, 19 Desember 1948. Peristiwa apa yang terjadi?', ['Agresi Militer Belanda II', 'Agresi Militer Belanda I', 'Serangan Umum 1 Maret', 'Pertempuran Surabaya'], 'Belanda menduduki ibu kota RI. Tanggal itu kini <b>Hari Bela Negara</b>.', 'yogya'],
    ['Siapa pemimpin PDRI?', ['Sjafruddin Prawiranegara', 'Mohammad Roem', 'Soedirman', 'Mohammad Natsir'], 'PDRI berdiri di <b>Sumatra Barat</b>, 22 Desember 1948.'],
    ['Pertempuran apa yang dipimpin tokoh ini?', ['Puputan Margarana', 'Palagan Ambarawa', 'Medan Area', 'Bandung Lautan Api'], '<b>I Gusti Ngurah Rai</b>, Bali, 20 November 1946.', 'ngurahrai'],
    ['1 Maret diperingati sebagai hari apa?', ['Hari Penegakan Kedaulatan Negara', 'Hari Bela Negara', 'Hari Pahlawan', 'Hari Juang TNI AD'], 'Dasarnya <b>Keppres 2/2022</b>, mengenang Serangan Umum 1949.', 'monumen'],
    ['Teladan apa yang tampak saat Sjafruddin mengembalikan mandat?', ['Amanah dan tidak haus kekuasaan', 'Takut memimpin', 'Kalah dalam pemilu', 'Menolak persatuan'], 'Mandat dikembalikan <b>dengan sukarela</b> pada Juli 1949.']],
  kartu: ['1948', 'Hari Bela Negara', 'yogya', 'tentara', '<b>19 Desember</b> ibu kota diduduki, <b>22 Desember</b> PDRI berdiri.'] });

/* ---------- Gedung Konstitusi ---------- */
L('pil-pancasila', {
  f: { sejarah: [null, '<b>1</b> lahir, <b>22</b> dirumuskan, <b>18</b> disahkan.'], naskah: ['garuda', '<b>Akarnya tetap</b>, cabangnya boleh tumbuh.'],
    sila1: [null, 'Bintang: cahaya <b>Tuhan</b>.'], sila2: [null, 'Rantai: manusia <b>saling terikat</b>.'], sila3: [null, 'Beringin: <b>tempat berteduh</b> bersama.'], sila4: [null, 'Banteng: hewan yang suka <b>berkumpul</b>.'], sila5: [null, 'Padi dan kapas: <b>pangan dan sandang</b> untuk semua.'] },
  kilat: [
    ['Kapan pidato pada foto ini disampaikan?', ['1 Juni 1945', '22 Juni 1945', '17 Agustus 1945', '18 Agustus 1945'], 'Soekarno mengusulkan dasar negara. Kini <b>Hari Lahir Pancasila</b>.', 'pancasila'],
    ['Apa lambang sila keempat?', ['Kepala banteng', 'Rantai', 'Pohon beringin', 'Padi dan kapas'], 'Banteng suka berkumpul: <b>musyawarah</b>.'],
    ['Menjalankan hasil rapat meski usul sendiri kalah mengamalkan sila berapa?', ['Sila keempat', 'Sila kedua', 'Sila ketiga', 'Sila kelima'], 'Menerima <b>keputusan bersama</b> adalah sila keempat.'],
    ['Melayani warga sesuai antrean paling dekat dengan sila berapa?', ['Sila kelima', 'Sila pertama', 'Sila ketiga', 'Sila keempat'], 'Pembagian hak yang <b>adil</b> adalah sila kelima.'],
    ['Apa kedudukan Pancasila dalam hukum Indonesia?', ['Sumber segala sumber hukum negara', 'Di bawah undang-undang', 'Setara peraturan daerah', 'Hanya semboyan negara'], 'Semua aturan <b>tidak boleh bertentangan</b> dengan Pancasila.']],
  kartu: ['1 Juni', 'Hari Lahir Pancasila', 'pancasila', 'lambang', '<b>1</b> lahir, <b>22</b> dirumuskan, <b>18</b> disahkan.'] });

L('pil-uud', {
  f: { papan: ['piagam', '<b>Hak, juang, rahmat, tujuan</b>. Empat alinea, empat kata.'], buku: [null, '<b>31</b> sekolah, <b>32</b> budaya, <b>33</b> ekonomi, <b>34</b> fakir miskin: dari belajar sampai saling menolong.'], angka: ['konstituante', '<b>Usul 1/3, hadir 2/3, setuju separuh lebih satu</b>.'] },
  plus: { rak: ['buku', 'Perjalanan konstitusi', '<p data-f="ppki"><b>18 Agustus 1945</b>: PPKI mengesahkan UUD 1945.</p><p data-f="daulat"><b>1949</b>: Konstitusi RIS setelah penyerahan kedaulatan. <b>1950</b>: UUDS.</p><p data-f="dekrit"><b>5 Juli 1959</b>: Dekrit Presiden, kembali ke UUD 1945.</p><p data-f="reformasi"><b>1999–2002</b>: diubah empat kali, setelah Reformasi 1998.</p>', null, 'Berangkat dari UUD 1945, lalu <b>pulang lagi</b> lewat dekrit 1959.'] },
  kilat: [
    ['Apa isi pokok Dekrit Presiden 5 Juli 1959?', ['Kembali ke UUD 1945', 'Membentuk negara serikat', 'Mengesahkan UUDS 1950', 'Mendirikan ASEAN'], 'Dekrit itu juga <b>membubarkan Konstituante</b>.', 'dekrit'],
    ['Alinea keberapa yang memuat tujuan negara dan rumusan Pancasila?', ['Alinea keempat', 'Alinea pertama', 'Alinea kedua', 'Alinea ketiga'], '<b>Hak, juang, rahmat, tujuan</b>.'],
    ['Pasal berapa yang mengatur perekonomian nasional?', ['Pasal 33', 'Pasal 31', 'Pasal 32', 'Pasal 34'], '31 pendidikan, 32 kebudayaan, <b>33 perekonomian</b>, 34 kesejahteraan.'],
    ['Berapa anggota MPR yang harus hadir untuk mengubah UUD?', ['2/3', '1/3', '3/4', 'Seluruhnya'], 'Usul 1/3, <b>hadir 2/3</b>, setuju 50% + 1 dari seluruh anggota.'],
    ['Apa yang tidak dapat diubah menurut Pasal 37?', ['Bentuk Negara Kesatuan Republik Indonesia', 'Jumlah anggota DPR', 'Masa jabatan Presiden', 'Jumlah provinsi'], '<b>Pasal 37 ayat (5)</b> menguncinya.']],
  kartu: ['1959', 'Kembali ke UUD 1945', 'dekrit', 'buku', 'UUD 1945, RIS, UUDS, lalu <b>pulang</b> ke UUD 1945 lewat dekrit.'] });

L('pil-lembaga', {
  f: { mk: ['gedungmk', '<b>MK</b> menguji <b>undang-undang</b>. <b>MA</b> menguji yang ada <b>di bawahnya</b>.'], pimpin: ['gedungdpr', '<b>Tanya</b> (interpelasi), <b>selidiki</b> (angket), <b>nilai</b> (menyatakan pendapat).'], palu: [null, 'Grasi dan rehabilitasi ke <b>MA</b>. Yang berawalan <b>A</b> (amnesti, abolisi) ke <b>DPR</b>.'] },
  plus: {
    bpk: ['cari', 'BPK', '<p>Memeriksa <b>pengelolaan dan tanggung jawab keuangan negara</b>. Lembaganya bebas dan mandiri.</p><p>Hasilnya diserahkan ke <b>DPR, DPD, dan DPRD</b>.</p>', 'gedungbpk', 'B<b>P</b>K <b>p</b>eriksa uang. Jangan tertukar dengan K<b>P</b>K.'],
    ky: ['timbang', 'Komisi Yudisial', '<p><b>Mengusulkan</b> pengangkatan hakim agung serta menjaga <b>kehormatan dan perilaku</b> hakim.</p><p>KY <b>bukan pengadilan</b> dan tidak mengubah putusan.</p>', null, 'KY menjaga <b>orangnya</b>, bukan putusannya.'] },
  kilat: [
    ['Lembaga mana yang menguji undang-undang terhadap UUD?', ['Mahkamah Konstitusi', 'Mahkamah Agung', 'Komisi Yudisial', 'DPR'], 'MA menguji peraturan <b>di bawah</b> undang-undang.'],
    ['Hak DPR untuk menyelidiki kebijakan pemerintah disebut apa?', ['Angket', 'Interpelasi', 'Menyatakan pendapat', 'Imunitas'], 'Interpelasi <b>bertanya</b>, angket <b>menyelidiki</b>.'],
    ['Amnesti diberikan Presiden dengan pertimbangan siapa?', ['DPR', 'MA', 'MK', 'KY'], 'Amnesti dan abolisi ke <b>DPR</b>, grasi dan rehabilitasi ke <b>MA</b>.'],
    ['Siapa yang mengusulkan calon hakim agung?', ['Komisi Yudisial', 'Mahkamah Konstitusi', 'BPK', 'DPD'], 'KY mengusulkan, <b>DPR menyetujui</b>, Presiden menetapkan.'],
    ['Lembaga mana yang memeriksa pengelolaan keuangan negara?', ['BPK', 'KPK', 'BPKP', 'DPD'], 'BPKP adalah pengawas <b>internal</b> pemerintah.']],
  kartu: ['MK · MA', 'Siapa menguji apa', 'gedungmk', 'gedung', 'UU ke <b>MK</b>. Peraturan di bawah UU ke <b>MA</b>.'] });

L('pil-nkri', {
  f: { asas: [null, 'De<b>sentral</b>: diserahkan. De<b>konsentra</b>si: dilimpahkan. Pembantuan: <b>ditugasi</b>.'], kapal: ['djuanda', '<b>13-12</b>: Hari Nusantara. Laut <b>menghubungkan</b> pulau.'], peta: [null, 'Barat <b>Sabang</b>, timur <b>Merauke</b>, utara <b>Miangas</b>, selatan <b>Rote</b>.'] },
  plus: { bendera: ['bendera', 'Kembali ke negara kesatuan', '<p>Hasil KMB membentuk <b>Republik Indonesia Serikat</b> pada akhir 1949.</p><p>Pada <b>17 Agustus 1950</b>, Indonesia kembali menjadi <b>negara kesatuan</b>.</p>', 'kmb', 'Menjadi serikat hanya sekitar <b>delapan bulan</b>, lalu bersatu lagi.'] },
  sela: [{ t: 'babak', no: 'Kilas balik', tahun: 1957, judul: 'Laut yang menyatukan', adegan: 'sj-1957' },
    { t: 'aksi', nama: 'satukan', judul: 'Deklarasi Djuanda', teks: 'Garis merah menunjukkan batas 3 mil di tiap pulau. Lihat yang terjadi setelah deklarasi…', sesudah: 'Darat dan laut menjadi <b>satu kesatuan</b>. Inilah wujud <b>Wawasan Nusantara</b> di peta.', foto: 'djuanda' },
    { t: 'babak', no: 'Kembali', tahun: 2026, judul: 'Tugas di Gedung Konstitusi', adegan: 'pil-nkri' }],
  kilat: [
    ['Apa yang diumumkan tokoh ini pada 13 Desember 1957?', ['Laut di antara pulau adalah wilayah Indonesia', 'Indonesia kembali ke UUD 1945', 'Indonesia bergabung dengan ASEAN', 'Batas laut tetap 3 mil'], 'Inilah <b>Deklarasi Djuanda</b>.', 'djuanda'],
    ['Pelimpahan wewenang pusat kepada gubernur disebut apa?', ['Dekonsentrasi', 'Desentralisasi', 'Tugas pembantuan', 'Sentralisasi'], 'Desentralisasi <b>menyerahkan</b>, dekonsentrasi <b>melimpahkan</b>.'],
    ['Pulau apa yang menjadi ujung selatan Indonesia dalam sebutan umum?', ['Rote', 'Miangas', 'Sabang', 'Merauke'], '<b>Miangas</b> di utara, <b>Rote</b> di selatan.'],
    ['Kapan Indonesia kembali menjadi negara kesatuan?', ['17 Agustus 1950', '27 Desember 1949', '5 Juli 1959', '18 Agustus 1945'], 'Sebelumnya Indonesia berbentuk <b>serikat</b> (RIS).'],
    ['Perjanjian mana yang mengakui konsep negara kepulauan?', ['UNCLOS 1982', 'Dasasila Bandung', 'Deklarasi Bangkok', 'Perjanjian Renville'], '<b>UNCLOS 1982</b> adalah Konvensi Hukum Laut PBB.']],
  kartu: ['1950', 'Kembali ke NKRI', 'kmb', 'peta', 'Serikat sejak akhir 1949, bersatu lagi <b>17 Agustus 1950</b>.'] });

L('pil-bhinneka', {
  f: { sutasoma: [null, '<b>Tan</b>tular <b>tan</b>pa membeda-bedakan: <b>Sutasoma</b>.'], batik: ['kudus', '<b>Akulturasi</b> seperti es campur: isinya masih terlihat. <b>Asimilasi</b> seperti jus: menjadi baru.'], peta: [null, '<b>Strata</b> berarti lapisan, jadi stratifikasi itu <b>bertingkat</b>.'] },
  plus: { papan: ['satu', 'Arti semboyan', '<p>Bhinneka Tunggal Ika: <b>berbeda-beda, tetapi tetap satu</b>.</p><p>Semboyan ini tertulis pada pita yang dicengkeram Garuda dan disebut dalam <b>Pasal 36A</b>.</p>', 'garuda', '<b>Tunggal</b> berarti satu, <b>ika</b> berarti itu.'] },
  kilat: [
    ['Karya siapa kakawin Negarakertagama?', ['Mpu Prapanca', 'Mpu Tantular', 'Mpu Sedah', 'Mpu Kanwa'], 'Mpu Tantular menulis <b>Sutasoma</b>.'],
    ['Dua budaya berpadu dan ciri aslinya masih terlihat. Apa namanya?', ['Akulturasi', 'Asimilasi', 'Stratifikasi', 'Segregasi'], 'Contohnya <b>Menara Kudus</b> pada foto ini.', 'kudus'],
    ['Perbedaan suku, agama, dan ras termasuk apa?', ['Diferensiasi sosial', 'Stratifikasi sosial', 'Mobilitas sosial', 'Integrasi vertikal'], 'Diferensiasi itu <b>mendatar</b>, stratifikasi bertingkat.'],
    ['Pasal mana yang menyebut semboyan Bhinneka Tunggal Ika?', ['Pasal 36A', 'Pasal 35', 'Pasal 36', 'Pasal 36B'], 'Semboyan itu disebut bersama <b>lambang negara</b>.'],
    ['Apa sikap yang sesuai dengan Bhinneka Tunggal Ika?', ['Menghargai perbedaan dan bekerja bersama', 'Menyeragamkan semua budaya', 'Menghindari kelompok lain', 'Mengutamakan suku terbesar'], 'Persatuan <b>bukan penyeragaman</b>.']],
  kartu: ['36A', 'Bhinneka Tunggal Ika', 'garuda', 'satu', 'Mpu <b>Tantular</b> menulis <b>Sutasoma</b>. Berbeda-beda, tetapi tetap satu.'] });

/* ---------- Kantor Pelayanan ---------- */
L('int-gratifikasi', {
  f: { papan: [null, 'Suap ada <b>kesepakatan</b>. Gratifikasi <b>tidak perlu</b> kesepakatan.'], komputer: ['gedungkpk', 'Batasnya <b>30 hari kerja</b>, pintu terdekatnya <b>UPG</b>.'], arsip: [null, 'Nilai <b>besar</b>, <b>penerima</b> yang harus membuktikan.'] },
  kilat: [
    ['Berapa batas waktu melaporkan gratifikasi?', ['30 hari kerja', '7 hari kerja', '14 hari kerja', '90 hari kerja'], 'Dihitung <b>sejak gratifikasi diterima</b>.'],
    ['Apa ciri utama suap?', ['Ada kesepakatan menukar pemberian dengan keputusan', 'Nilainya selalu besar', 'Selalu berbentuk uang', 'Diberikan setelah pensiun'], 'Gratifikasi <b>tidak perlu</b> kesepakatan.'],
    ['Unit mana yang menerima laporan gratifikasi di instansi?', ['UPG', 'LPSK', 'DKPP', 'BPBD'], '<b>UPG</b>: Unit Pengendalian Gratifikasi.'],
    ['Siapa yang membuktikan bila nilainya Rp10 juta atau lebih?', ['Penerima', 'Penuntut umum', 'Pemberi', 'Atasan penerima'], 'Di bawah Rp10 juta, <b>penuntut umum</b> yang membuktikan.'],
    ['Petugas menahan berkas sampai dibayar. Perbuatan apa ini?', ['Pemerasan', 'Gratifikasi', 'Kronisme', 'Plagiarisme'], 'Pejabatnya yang <b>meminta atau memaksa</b>.']],
  kartu: ['30 hari', 'Lapor gratifikasi', null, 'lapor', 'Paling lambat <b>30 hari kerja</b>, ke KPK atau lewat <b>UPG</b>.'] });

L('int-konflik', {
  f: { papan: [null, '<b>Aktual</b> sudah terjadi. <b>Potensial</b> baru mungkin terjadi.'], buku: [null, 'Pejabat yang berkepentingan <b>tidak boleh memutus</b>.'], foto: [null, '<b>K</b>ronisme untuk <b>k</b>awan. Nepotisme untuk keluarga.'] },
  kilat: [
    ['Adik Anda mendaftar, sedangkan Anda panitianya. Apa yang dilakukan pertama?', ['Menyatakannya secara tertulis kepada atasan', 'Memberi nilai rendah agar adil', 'Diam karena yakin objektif', 'Meminta adik mundur'], '<b>Nyatakan, mundur, serahkan, catat</b>.'],
    ['Mengutamakan teman dekat dalam jabatan disebut apa?', ['Kronisme', 'Nepotisme', 'Gratifikasi', 'Falsifikasi'], 'Nepotisme untuk <b>keluarga</b>, kronisme untuk <b>kawan</b>.'],
    ['Kepentingan pribadi yang suatu saat bisa bersinggungan dengan tugas termasuk konflik apa?', ['Potensial', 'Aktual', 'Vertikal', 'Horizontal'], 'Konflik potensial <b>dicatat dan diperbarui berkala</b>.'],
    ['Mengapa alasan "saya bisa objektif" tidak cukup?', ['Karena kepercayaan publik juga harus dijaga', 'Karena semua pejabat pasti curang', 'Karena keluarga tidak boleh mendaftar', 'Karena penilaian harus rahasia'], 'Yang dijaga <b>bukan hanya niat pribadi</b>.'],
    ['Undang-undang mana yang melarang pejabat berkonflik kepentingan menetapkan keputusan?', ['UU 30/2014', 'UU 24/2009', 'UU 7/2012', 'UU 23/2019'], 'UU 30/2014 tentang <b>Administrasi Pemerintahan</b>.']],
  kartu: ['4 langkah', 'Konflik kepentingan', null, 'konflik', '<b>Nyatakan, mundur, serahkan, catat</b>.'] });

L('int-data', {
  f: { layar: [null, '<b>Fabri</b>kasi seperti pabrik: membuat dari nol. <b>Falsi</b>fikasi dari kata <i>false</i>: dipalsukan.'], printer: [null, '<b>Benar, lengkap, tepat waktu, terlacak</b>.'], brankas: [null, 'Tujuan baik <b>tidak membenarkan</b> bukti palsu.'] },
  kilat: [
    ['Mengisi survei tanpa pernah turun ke lapangan disebut apa?', ['Fabrikasi', 'Falsifikasi', 'Plagiarisme', 'Kolusi'], 'Fabrikasi <b>membuat</b> data, falsifikasi <b>mengubah</b> data.'],
    ['Target tidak tercapai. Apa isi laporan yang tepat?', ['Angka asli, sebabnya, dan rencana perbaikan', 'Angka yang dibulatkan ke target', 'Hanya bagian yang berhasil', 'Laporan ditunda sampai ditanya'], 'Laporan jujur <b>lebih baik</b> daripada laporan indah yang palsu.'],
    ['Kuitansi asli hilang. Apa langkah yang benar?', ['Minta salinan resmi dan sampaikan ke bagian keuangan', 'Membuat kuitansi sendiri', 'Meminjam kuitansi rekan', 'Tidak mencantumkannya'], 'Kuitansi buatan sendiri tetap <b>bukti palsu</b>.'],
    ['Apa tingkat hukuman disiplin PNS menurut PP 94/2021?', ['Ringan, sedang, berat', 'Lisan dan tertulis saja', 'Denda dan kurungan', 'Biasa dan luar biasa'], 'Tiga tingkat: <b>ringan, sedang, berat</b>.'],
    ['Anda menemukan salah hitung di laporan sendiri yang sudah terkirim. Apa sikap Anda?', ['Menyampaikan koreksi secara terbuka', 'Mengganti berkasnya diam-diam', 'Menunggu ada yang bertanya', 'Menyalahkan aplikasi'], 'Koreksi diam-diam membuat <b>dua versi data</b> beredar.']],
  kartu: ['Asli', 'Data yang jujur', null, 'grafik', '<b>Fabrikasi</b> membuat, <b>falsifikasi</b> mengubah.'] });

L('int-tanggung', {
  f: { tugu: [null, 'Tiga kali tiga: <b>inti, etos kerja, sikap</b>. Masing-masing tiga nilai.'], mobil: [null, 'Tanya: <b>ini urusan siapa?</b> Urusan pribadi berarti pakai milik pribadi.'], papan: [null, 'Eja <b>BerAKHLAK</b>: <b>Ber</b>orientasi pelayanan, <b>A</b>kuntabel, <b>K</b>ompeten, <b>H</b>armonis, <b>L</b>oyal, <b>A</b>daptif, <b>K</b>olaboratif.'] },
  kilat: [
    ['Apa tiga nilai inti antikorupsi?', ['Jujur, disiplin, tanggung jawab', 'Adil, berani, peduli', 'Kerja keras, sederhana, mandiri', 'Loyal, adaptif, harmonis'], 'Etos kerja: kerja keras, sederhana, mandiri. Sikap: <b>adil, berani, peduli</b>.'],
    ['Huruf H pada BerAKHLAK berarti apa?', ['Harmonis', 'Hemat', 'Handal', 'Humanis'], '<b>Harmonis</b>: menghargai perbedaan dan suka menolong.'],
    ['Janji layanan sulit ditepati. Kapan sebaiknya warga diberi tahu?', ['Sedini mungkin, disertai pengganti', 'Setelah tenggat lewat', 'Saat warga marah', 'Saat atasan menegur'], 'Diam sampai tenggat lewat adalah <b>pilihan terburuk</b>.'],
    ['Pembayaran warga berlebih dan tidak ada yang tahu. Apa sikap Anda?', ['Menyampaikan dan mengembalikannya', 'Menyimpannya sampai ditanya', 'Memasukkannya ke kas ruangan', 'Membaginya dengan rekan'], 'Jawabannya sama <b>dengan atau tanpa saksi</b>.'],
    ['Mempertanggungjawabkan hasil dan proses kepada pihak yang berhak disebut apa?', ['Akuntabilitas', 'Loyalitas', 'Elektabilitas', 'Mobilitas'], 'Responsibilitas adalah <b>kesadaran</b> memikul kewajiban.']],
  kartu: ['3 × 3', 'Sembilan nilai antikorupsi', null, 'nilai', '<b>Inti</b> jujur disiplin tanggung jawab, <b>etos</b> kerja keras sederhana mandiri, <b>sikap</b> adil berani peduli.'] });

L('int-lapor', {
  f: { alur: [null, 'Seperti lampu lalu lintas: kecil <b>ingatkan</b>, berulang <b>ke atasan</b>, berat <b>langsung lapor</b>.'], saluran: [null, 'Layanan buruk ke <b>Ombudsman</b>. Uang dicuri ke <b>KPK</b>.'], perisai: [null, 'L<b>PS</b>K: <b>P</b>erlindungan <b>S</b>aksi.'] },
  kilat: [
    ['Dugaan maladministrasi pelayanan publik dilaporkan ke mana?', ['Ombudsman', 'KPK', 'LPSK', 'BPK'], 'KPK menangani dugaan <b>korupsi</b>.'],
    ['Lembaga mana yang melindungi saksi dan korban?', ['LPSK', 'BSSN', 'UPG', 'KASN'], '<b>LPSK</b>: Lembaga Perlindungan Saksi dan Korban.'],
    ['Atasan langsung Anda terlibat pelanggaran. Ke mana melapor?', ['Pengawas internal atau pejabat yang lebih tinggi', 'Atasan itu sendiri', 'Grup pesan kantor', 'Media sosial'], 'Pilih jalur yang <b>tidak dikuasai</b> pihak terlapor.'],
    ['Apa langkah pertama sebelum melapor?', ['Memastikan fakta dan buktinya', 'Mengunggah fotonya', 'Memberi tahu terlapor', 'Mengumpulkan tanda tangan rekan'], '<b>Fakta, jalur resmi, rahasia, serahkan proses</b>.'],
    ['Rekan terlambat satu kali tanpa merugikan orang. Apa sikap yang tepat?', ['Mengingatkannya secara pribadi', 'Melaporkannya ke KPK', 'Menegurnya di depan umum', 'Membiarkannya terus'], 'Kesalahan kecil cukup <b>diingatkan dengan santun</b>.']],
  kartu: ['LPSK', 'Berani melapor', null, 'lapor', '<b>Fakta, jalur resmi, rahasia, serahkan proses</b>.'] });

L('int-teladan', {
  f: { layar: ['hatta', 'Sepatu Bally: <b>digambar</b>, tidak pernah dibeli.'], patung: ['hoegeng', 'Perabot mewah <b>keluar</b>, kejujuran <b>tinggal</b>.'], telepon: ['lopa', 'Lopa mengunci telepon: <b>Lopa = lock</b>.'] },
  plus: { rak: ['buku', 'Mohammad Natsir', '<p>Memakai <b>jas bertambal</b> saat menjadi menteri, dan mengembalikan <b>mobil dinas</b> setelah tidak lagi menjabat.</p><p>Nilai: <b>sederhana dan jujur</b>.</p>', 'natsir', 'Jas <b>Natsir</b> bertambal, namanya tetap utuh.'] },
  kilat: [
    ['Kisah apa yang terkenal dari tokoh ini?', ['Mengeluarkan perabot pemberian pengusaha judi', 'Mengunci telepon dinas', 'Menyimpan gambar sepatu Bally', 'Memakai jas bertambal'], '<b>Hoegeng Imam Santoso</b>, saat bertugas di Medan.', 'hoegeng'],
    ['Nilai apa yang tampak dari kisah sepatu Bally Mohammad Hatta?', ['Sederhana', 'Adil', 'Peduli', 'Kerja keras'], 'Ia <b>tidak memakai jabatannya</b> untuk memperoleh sepatu itu.', 'hatta'],
    ['Siapa menteri yang memakai jas bertambal ini?', ['Mohammad Natsir', 'Baharuddin Lopa', 'Hoegeng', 'Adam Malik'], 'Natsir juga <b>mengembalikan mobil dinas</b>.', 'natsir'],
    ['Mengapa Baharuddin Lopa mengunci telepon dinas di rumahnya?', ['Agar tidak dipakai untuk urusan pribadi', 'Agar tidak disadap', 'Agar tidak dicuri', 'Agar tidak mengganggu tidur'], 'Fasilitas negara hanya untuk <b>tugas</b>.', 'lopa'],
    ['Apa isi trisula pemberantasan korupsi KPK?', ['Penindakan, pencegahan, pendidikan', 'Pengawasan, pemeriksaan, pengadilan', 'Laporan, sidang, hukuman', 'Jujur, adil, berani'], '<b>Tindak, cegah, didik</b>.']],
  kartu: ['Teladan', 'Hatta, Hoegeng, Natsir', 'hoegeng', 'lencana', 'Sepatu <b>Hatta</b>, perabot <b>Hoegeng</b>, jas <b>Natsir</b>, telepon <b>Lopa</b>.'] });

/* ---------- Kantor Redaksi ---------- */
L('bhs-efektif', {
  f: { papan: [null, 'Kata depan di awal <b>memakan subjek</b>. Coret kata depannya.'], layar: [null, '<b>T</b>idak–<b>t</b>etapi, sama-sama T. <b>B</b>ukan–<b>m</b>elainkan, bibir tertutup keduanya.'], ketik: [null, 'Pendek boleh, <b>maknanya harus utuh</b>.'] },
  plus: { rak: ['cari', 'Kata mubazir', '<p>Pilih salah satu: <b>agar</b> atau supaya, <b>adalah</b> atau merupakan, <b>demi</b> atau untuk.</p><p>Banyak + kata ulang juga mubazir: <b>para guru</b>, bukan para guru-guru.</p>', null, 'Dua kata <b>berarti sama</b>? Buang satu.'] },
  kilat: [
    ['Pasangan yang tepat untuk "bukan ..." adalah apa?', ['melainkan', 'tetapi', 'namun', 'sedangkan'], '<b>Tidak–tetapi</b>, <b>bukan–melainkan</b>.'],
    ['Mana kalimat yang hemat?', ['Para warga hadir.', 'Para warga-warga hadir.', 'Banyak para warga hadir.', 'Semua para warga hadir.'], '<b>Para</b> sudah berarti banyak.'],
    ['Apa masalah kalimat "Dalam rapat itu membahas anggaran"?', ['Subjeknya hilang', 'Predikatnya ganda', 'Ejaannya salah', 'Tidak logis'], 'Hapus <b>dalam</b>: "Rapat itu membahas anggaran."'],
    ['Mana perincian yang sejajar?', ['mencatat, melaporkan, dan mengarsipkan', 'mencatat, pelaporan, dan mengarsipkan', 'pencatatan, melaporkan, dan arsip', 'catat, melaporkan, dan pengarsipan'], 'Semua unsur memakai <b>bentuk yang sama</b>.'],
    ['Mana kalimat yang logis?', ['Bapak Camat kami persilakan.', 'Waktu dan tempat kami persilakan.', 'Waktu kami persilakan kepada Camat.', 'Tempat dipersilakan maju.'], 'Yang dipersilakan <b>orangnya</b>, bukan waktu dan tempat.']],
  kartu: ['T–T', 'Kata berpasangan', null, 'jalur', '<b>Tidak–tetapi</b>, <b>bukan–melainkan</b>, <b>baik–maupun</b>.'] });

L('bhs-ejaan', {
  f: { papan: [null, 'Ada <b>nama</b> di belakangnya? Kapital. Tidak ada? Huruf kecil.'], koma: [null, 'Alasan <b>di depan</b> butuh jeda, jadi pakai koma.'], eyd: [null, 'Bisa diganti <b>dari</b>? Pisah. Bisa menjadi <b>me-</b>? Rangkai.'] },
  plus: { koran: ['catat', 'Kapital pada judul', '<p>Tiap kata berhuruf awal kapital, kecuali kata tugas seperti <b>di, ke, dari, dan, yang, untuk, dalam</b>.</p><p>Contoh: "Peran Pemuda <b>dalam</b> Menjaga Persatuan <b>di</b> Era Digital".</p>', null, 'Kata kecil tetap kecil, kecuali <b>berada paling depan</b>.'] },
  kilat: [
    ['Mana penulisan kata depan yang benar?', ['di pasar', 'dipasar', 'di pasarkan', 'di tulis'], '<b>Dari pasar</b> bisa, jadi di pasar terpisah.'],
    ['Mana penulisan nama jenis yang benar?', ['jeruk bali', 'jeruk Bali', 'Jeruk Bali', 'Jeruk-bali'], 'Nama jenis memakai <b>huruf kecil</b>. Asal daerah memakai kapital: soto Banjar.'],
    ['Kalimat mana yang memakai koma dengan tepat?', ['Karena hujan, rapat ditunda.', 'Rapat ditunda, karena hujan.', 'Karena hujan rapat, ditunda.', 'Karena, hujan rapat ditunda.'], 'Koma dipakai bila <b>anak kalimat di depan</b>.'],
    ['Mana penulisan jabatan yang benar?', ['Ia bertemu Gubernur Papua Barat.', 'Ia bertemu gubernur Papua barat.', 'Ia menjadi Gubernur.', 'Ia bertemu gubernur Papua Barat.'], 'Jabatan yang diikuti <b>nama tempat</b> memakai kapital.'],
    ['Mana bentuk yang tepat?', ['se-Indonesia', 'seIndonesia', 'se Indonesia', 'se–indonesia'], 'Imbuhan bertemu huruf kapital memakai <b>tanda hubung</b>.']],
  kartu: ['di / di-', 'Pisah atau rangkai', null, 'buku', 'Bisa diganti <b>dari</b>: pisah. Bisa menjadi <b>me-</b>: rangkai.'] });

L('bhs-kata', {
  f: { papan: [null, '<b>K-T-S-P</b> luluh bertemu vokal, seperti gula bertemu air.'], gabung: [null, 'Diapit awalan <b>dan</b> akhiran? <b>Rapatkan</b>.'], kbbi: [null, 'Bisa diganti <b>juga</b>? Tulis terpisah.'] },
  plus: { rak: ['cari', 'Kata baku yang sering keluar', '<p><b>analisis, apotek, izin, risiko, praktik, nasihat, antre, silakan, jadwal, utang</b>.</p><p>Tidak baku: analisa, apotik, ijin, resiko, praktek, nasehat, antri, silahkan, jadual, hutang.</p>', null, 'Orangnya <b>apoteker</b>, jadi tempatnya <b>apotek</b>.'] },
  kilat: [
    ['Mana kata yang baku?', ['risiko', 'resiko', 'praktek', 'nasehat'], 'Yang baku: <b>risiko, praktik, nasihat</b>.'],
    ['Apa bentuk baku dari me- + pengaruh + -i?', ['memengaruhi', 'mempengaruhi', 'mengpengaruhi', 'mepengaruhi'], 'Huruf <b>p luluh</b> karena diikuti vokal.'],
    ['Mana penulisan gabungan kata yang benar?', ['mempertanggungjawabkan', 'mempertanggung jawabkan', 'bertanggungjawab', 'tanggungjawab'], 'Awalan dan akhiran sekaligus: <b>serangkai</b>.'],
    ['Mengapa kata "memproses" tidak menjadi "memroses"?', ['Karena p diikuti konsonan', 'Karena berasal dari bahasa daerah', 'Karena bersuku satu', 'Karena berakhiran -kan'], 'K, T, S, P <b>tetap</b> sebelum konsonan.'],
    ['Mana penulisan yang benar?', ['siapa pun', 'siapapun', 'meski pun', 'walau pun'], '<b>Siapa pun</b> terpisah, meskipun dan walaupun serangkai.']],
  kartu: ['K T S P', 'Huruf yang luluh', null, 'buku', 'Luluh sebelum <b>vokal</b>, tetap sebelum <b>konsonan</b>.'] });

L('bhs-paragraf', {
  f: { papan: [null, '<b>De</b>duktif di <b>de</b>pan. Induktif di akhir.'], layar: [null, '<b>Argumentasi</b> meyakinkan, <b>persuasi</b> mengajak: "Ayo!"'], meja: [null, 'Kalimat pembuka <b>berdiri sendiri</b>, tidak menunjuk ke belakang.'] },
  plus: { rak: ['jalur', 'Tiga pola induktif', '<p><b>Generalisasi</b>: beberapa contoh menjadi simpulan umum.</p><p><b>Analogi</b>: membandingkan dua hal yang mirip. <b>Sebab-akibat</b>: satu peristiwa menimbulkan yang lain.</p>', null, '<b>Contoh, mirip, akibat</b>: generalisasi, analogi, sebab-akibat.'] },
  kilat: [
    ['Di mana letak kalimat utama paragraf deduktif?', ['Di awal', 'Di akhir', 'Di tengah', 'Tidak tertulis'], '<b>De</b>duktif di <b>de</b>pan.'],
    ['Paragraf yang mengajak pembaca bertindak disebut apa?', ['Persuasi', 'Narasi', 'Deskripsi', 'Eksposisi'], 'Argumentasi <b>meyakinkan dengan bukti</b>, persuasi <b>mengajak</b>.'],
    ['Kalimat mana yang cocok menjadi pembuka paragraf?', ['Bank sampah mengurangi tumpukan sampah desa.', 'Oleh karena itu, warga menabung.', 'Kegiatan tersebut diadakan tiap pekan.', 'Namun, hasilnya belum merata.'], 'Pembuka <b>tidak memakai kata rujukan</b> atau penghubung.'],
    ['Membandingkan dua hal yang mirip lalu menarik simpulan disebut apa?', ['Analogi', 'Generalisasi', 'Sebab-akibat', 'Deduksi'], 'Generalisasi berangkat dari <b>beberapa contoh</b>.'],
    ['Kalimat yang isinya benar, tetapi topiknya menyimpang, disebut apa?', ['Kalimat tidak padu', 'Kalimat utama', 'Kalimat simpulan', 'Kalimat inti'], 'Cek <b>topiknya</b>, bukan benar tidaknya.']],
  kartu: ['De = depan', 'Letak kalimat utama', null, 'catat', '<b>De</b>duktif di <b>de</b>pan, induktif di akhir.'] });

/* ---------- Pulau Lembaga Negara ---------- */
L('alur-uu', {
  plus: {
    dpd: ['peta', 'Suara daerah: DPD', '<p>DPD hanya mengajukan RUU yang berkaitan dengan <b>daerah</b>: otonomi, pemekaran, hubungan pusat-daerah, dan sumber daya alam.</p>', null, 'DP<b>D</b>, D-nya <b>daerah</b>.'],
    dpr: ['orang', 'Pembentuk undang-undang: DPR', '<p>DPR memegang <b>kekuasaan membentuk undang-undang</b>. Tiap RUU dibahas bersama <b>Presiden</b> sampai disetujui bersama.</p>', 'gedungdpr', 'Seperti dua kunci brankas: <b>DPR dan Presiden</b> harus sama-sama memutar.'] },
  kilat: [
    ['RUU apa yang dapat diajukan DPD?', ['RUU yang berkaitan dengan daerah', 'Semua RUU', 'RUU APBN', 'RUU perjanjian internasional'], 'Misalnya <b>pemekaran dan otonomi</b>. Pasal 22D.'],
    ['Setelah berapa hari RUU yang disetujui bersama tetap sah tanpa tanda tangan Presiden?', ['30 hari', '7 hari', '60 hari', '90 hari'], 'Diatur dalam <b>Pasal 20 ayat (5)</b>.'],
    ['Peraturan pemerintah dinilai bertentangan dengan undang-undang. Siapa yang mengujinya?', ['MA', 'MK', 'KY', 'MPR'], 'Peraturan <b>di bawah undang-undang</b> diuji MA.'],
    ['Siapa pemegang kekuasaan membentuk undang-undang?', ['DPR', 'MPR', 'MK', 'DPD'], '<b>Pasal 20 ayat (1)</b>.']],
  kartu: ['Ps. 20', 'Lahirnya undang-undang', null, 'buku', '<b>Usul, bahas bersama, sahkan, uji</b>. Tanpa tanda tangan 30 hari tetap sah.'] });

L('alur-apbn', {
  plus: {
    bpk: ['cari', 'Pemeriksa: BPK', '<p>BPK <b>bebas dan mandiri</b>. Anggotanya dipilih <b>DPR</b> dengan pertimbangan <b>DPD</b>, lalu diresmikan Presiden.</p>', 'gedungbpk', 'Yang memakai uang <b>tidak boleh</b> memeriksa dirinya sendiri.'],
    dpr: ['nilai', 'Tiga fungsi DPR', '<p><b>Legislasi</b>: membentuk undang-undang. <b>Anggaran</b>: menyetujui APBN. <b>Pengawasan</b>: mengawasi pelaksanaannya.</p>', null, '<b>LAP</b>: <b>L</b>egislasi, <b>A</b>nggaran, <b>P</b>engawasan.'] },
  kilat: [
    ['Siapa yang mengajukan RUU APBN?', ['Presiden', 'DPR', 'BPK', 'DPD'], '<b>Pasal 23 ayat (2)</b>.'],
    ['Apa yang terjadi bila DPR menolak rancangan APBN?', ['Pemerintah memakai APBN tahun lalu', 'Pemerintah berhenti bekerja', 'MPR menetapkan APBN', 'BPK menyusun APBN baru'], '<b>Pasal 23 ayat (3)</b>.'],
    ['Apa peran DPD terhadap RAPBN?', ['Memberi pertimbangan', 'Menyetujui', 'Mengesahkan', 'Memeriksa'], 'Pertimbangan <b>bukan persetujuan</b>.'],
    ['Apa tiga fungsi DPR?', ['Legislasi, anggaran, pengawasan', 'Legislasi, eksekutif, yudikatif', 'Grasi, amnesti, abolisi', 'Mengubah, melantik, memberhentikan'], 'Singkat saja: <b>LAP</b>.']],
  kartu: ['LAP', 'Uang negara', null, 'uang', 'Presiden <b>ajukan</b>, DPD <b>timbang</b>, DPR <b>setujui</b>, BPK <b>periksa</b>.'] });

L('alur-hakim', {
  plus: {
    ma: ['palu', 'Dua puncak kehakiman: MA', '<p>MA mengadili pada tingkat <b>kasasi</b> dan menguji peraturan <b>di bawah undang-undang</b>.</p>', null, 'M<b>A</b>: hakim <b>a</b>gung.'],
    mk: ['gedung', 'Dua puncak kehakiman: MK', '<p>MK memiliki <b>sembilan hakim konstitusi</b>: tiga diajukan MA, tiga DPR, dan tiga Presiden.</p>', 'gedungmk', '<b>3 + 3 + 3 = 9</b>, tidak ada yang dominan.'] },
  kilat: [
    ['Apa urutan pengangkatan hakim agung?', ['KY mengusulkan, DPR menyetujui, Presiden menetapkan', 'DPR mengusulkan, KY menyetujui, MA menetapkan', 'Presiden mengusulkan, MPR menyetujui, KY menetapkan', 'MA mengusulkan, DPD menyetujui, DPR menetapkan'], '<b>Pasal 24A ayat (3)</b>.'],
    ['Berapa jumlah hakim konstitusi?', ['Sembilan', 'Tiga', 'Tujuh', 'Sebelas'], 'Tiga dari MA, tiga dari DPR, <b>tiga dari Presiden</b>.'],
    ['Bolehkah KY mengubah isi putusan hakim?', ['Tidak, KY menjaga perilaku hakim', 'Boleh, bila ada laporan', 'Boleh, atas izin DPR', 'Boleh, bila putusannya kasasi'], 'KY <b>bukan pengadilan</b>.'],
    ['Siapa yang memilih Ketua MA?', ['Para hakim agung', 'DPR', 'Presiden', 'KY'], 'Dipilih <b>dari dan oleh</b> hakim agung.']],
  kartu: ['3+3+3', 'Memilih hakim', null, 'palu', 'Hakim agung: <b>KY, DPR, Presiden</b>. Hakim MK: 3 MA, 3 DPR, 3 Presiden.'] });

L('alur-pemilu', {
  plus: {
    kpu: ['nilai', 'Pemilu pertama, 1955', '<p>Pemilu pertama Indonesia berlangsung pada <b>1955</b> untuk memilih anggota DPR dan Konstituante.</p><p data-f="tps">Kini penyelenggaranya <b>KPU</b>, yang bersifat nasional, tetap, dan mandiri.</p>', 'pemilu', 'Tahun <b>1955</b> ramai: April KAA, September pemilu.'],
    mpr: ['gedung', 'Melantik, bukan memilih', '<p>Sejak UUD 1945 diubah, Presiden <b>dipilih langsung oleh rakyat</b>. MPR <b>melantik</b> Presiden dan Wakil Presiden. Pemilihan langsung pertama terjadi pada <b>2004</b>.</p>', 'lantik2004', 'Rakyat <b>memilih</b>, MPR <b>melantik</b>.'] },
  kilat: [
    ['Foto ini menunjukkan papan gambar partai pada pemilu pertama. Tahun berapa?', ['1955', '1945', '1971', '1999'], 'Pemilu <b>1955</b> memilih DPR dan Konstituante.', 'pemilu'],
    ['Apa kepanjangan luber jurdil?', ['Langsung, umum, bebas, rahasia, jujur, adil', 'Langsung, umum, bersama, rahasia, jujur, adil', 'Luas, umum, bebas, resmi, jujur, adil', 'Langsung, utama, bebas, rahasia, juang, adil'], 'Asas ini ada dalam <b>Pasal 22E</b>.'],
    ['Dugaan pelanggaran etik anggota KPU diperiksa siapa?', ['DKPP', 'Bawaslu', 'MK', 'KY'], 'Bawaslu <b>mengawasi</b>, DKPP menangani <b>etik</b>.'],
    ['Siapa yang memutus perselisihan hasil pemilu?', ['MK', 'MA', 'KPU', 'MPR'], 'Putusan MK <b>final</b>.']],
  kartu: ['1955', 'Pemilu pertama', 'pemilu', 'nilai', 'Rakyat <b>memilih</b>, KPU <b>menyelenggarakan</b>, MK <b>memutus</b>, MPR <b>melantik</b>.'] });

L('alur-berhenti', {
  plus: {
    mk: ['timbang', 'Peran MK', '<p>MK memeriksa apakah pendapat DPR <b>terbukti secara hukum</b>. Waktunya paling lama <b>90 hari</b>.</p><p>MK memutus <b>benar atau tidaknya dugaan</b>, bukan memberhentikan.</p>', null, 'MK itu <b>dokter pemeriksa</b>, MPR yang mengambil keputusan.'],
    mpr: ['gedung', 'Peran MPR', '<p>MPR yang <b>memutuskan</b> pemberhentian. Sidangnya dihadiri <b>3/4</b> anggota dan disetujui <b>2/3</b> yang hadir.</p><p data-f="lantik2001"><b>23 Juli 2001</b>: MPR memberhentikan Presiden Abdurrahman Wahid dan melantik Megawati. Waktu itu <b>MK belum ada</b>.</p>', null, 'Hadir <b>lebih banyak</b> (3/4), setuju <b>lebih sedikit</b> (2/3).'] },
  kilat: [
    ['Apa urutan pemberhentian Presiden?', ['DPR, MK, DPR, MPR', 'MPR, DPR, MK, MA', 'MK, DPR, MPR, KY', 'DPR, MA, MPR, MK'], 'DPR muncul <b>dua kali</b>.'],
    ['Berapa lama batas waktu MK memutus pendapat DPR?', ['90 hari', '30 hari', '60 hari', '14 hari'], 'MK <b>90</b> hari, MPR <b>30</b> hari.'],
    ['Berapa anggota MPR yang harus hadir untuk memutus pemberhentian?', ['3/4', '2/3', '1/3', '1/2'], 'Hadir <b>3/4</b>, setuju <b>2/3</b> yang hadir.'],
    ['Pasal mana yang melarang Presiden membubarkan DPR?', ['Pasal 7C', 'Pasal 7B', 'Pasal 22', 'Pasal 37'], 'Presiden <b>tidak dapat</b> membekukan atau membubarkan DPR.']],
  kartu: ['7B', 'Pemberhentian Presiden', null, 'jalur', '<b>DPR, MK, DPR, MPR</b>. MK 90 hari, MPR 30 hari.'] });

L('alur-perppu', {
  plus: {
    presiden: ['presiden', 'Hak Presiden', '<p>Presiden menetapkan <b>Perppu</b> saat keadaan genting memaksa, serta memberi <b>grasi, rehabilitasi, amnesti, dan abolisi</b>.</p>', null, '<b>GRAA</b>: <b>G</b>rasi, <b>R</b>ehabilitasi, <b>A</b>mnesti, <b>A</b>bolisi.'],
    ma: ['palu', 'Pertimbangan MA', '<p>MA memberi pertimbangan untuk <b>grasi dan rehabilitasi</b>, karena keduanya dekat dengan putusan hakim.</p>', null, 'Urusan <b>hakim</b> ke MA, urusan <b>politik</b> ke DPR.'] },
  kilat: [
    ['Kapan Presiden boleh menetapkan Perppu?', ['Saat kegentingan yang memaksa', 'Saat DPR reses', 'Saat menjelang pemilu', 'Kapan saja'], '<b>Pasal 22 ayat (1)</b>.'],
    ['Apa akibatnya bila DPR tidak menyetujui Perppu?', ['Perppu harus dicabut', 'Perppu tetap berlaku', 'Perppu diuji MA', 'Perppu menjadi PP'], '<b>Pasal 22 ayat (3)</b>.'],
    ['Pemulihan nama baik dan kedudukan seseorang disebut apa?', ['Rehabilitasi', 'Grasi', 'Amnesti', 'Abolisi'], 'Presiden memperhatikan pertimbangan <b>MA</b>.'],
    ['Penghentian proses penuntutan disebut apa?', ['Abolisi', 'Amnesti', 'Grasi', 'Remisi'], 'Presiden memperhatikan pertimbangan <b>DPR</b>.']],
  kartu: ['GRAA', 'Empat pengampunan', null, 'amanah', '<b>G</b>rasi dan <b>R</b>ehabilitasi ke MA. <b>A</b>mnesti dan <b>A</b>bolisi ke DPR.'] });
}
