/* Misi game TKP Sosial Budaya di Balai Budaya. Format: lihat assets/game/bijak.js. */
{
const X = (id, n, o) => GM.bijak('budaya', 'Sosial Budaya', id, n, o);

X('sos-adat', 'Adat dan kebiasaan setempat', {
  buka: 'Di tempat baru, Anda adalah <b>tamu yang bertugas</b>. Belajar adatnya membuat tugas lebih mudah.',
  alat: ['podium', 'Tanya tetua', { s: 'Tetua' }],
  kenali: [['budaya', 'Adat', '<b>Kebiasaan turun-temurun</b> yang dihormati masyarakat setempat.'], ['orang', 'Tetua atau tokoh adat', 'Orang yang <b>dipercaya masyarakat</b>. Tempat bertanya sebelum membuat kegiatan.'], ['timbang', 'Batas adat', 'Adat dihormati selama <b>tidak melanggar hukum</b> dan hak orang lain.']],
  kunci: ['Tanya', 'Hormati', 'Sesuaikan'], kalimat: '<b>Tanya</b> dulu, <b>hormati</b> kebiasaannya, lalu <b>sesuaikan</b> kegiatan tanpa melanggar aturan.',
  lihat: { siapa: 'seno', mood: 'biasa', s: '"Penyuluhan besok bertepatan dengan upacara laut. Warga tidak akan turun ke balai."', b: [
    ['Memaksa warga datang dan mengancam bantuan dihentikan', 'Warga marah. <b>Kepercayaan hilang</b>.', 'konflik'],
    ['Tetap mengadakan penyuluhan untuk siapa pun yang datang', 'Acara berjalan, tetapi <b>hampir kosong</b>.', 'toko'],
    ['Bertemu tetua, menghadiri upacara, dan menyepakati hari baru', 'Adat dihormati dan penyuluhan <b>dihadiri banyak warga</b>.', 'satu']] },
  tangga: { s: 'Di desa tugas Anda, tamu harus menemui tetua sebelum memulai kegiatan. Anda belum tahu itu.', p: 'Hormati kebiasaannya dan <b>ajak tim</b> memahaminya.', b: [
    ['Minta maaf, menemui tetua, dan memberi tahu tim supaya ikut menghormatinya', 'Kesalahan diperbaiki dan <b>seluruh tim</b> belajar.'],
    ['Minta maaf atas ketidaktahuan Anda dan segera menemui tetua sebelum kegiatan dilanjutkan', 'Hubungan membaik, tetapi timnya belum tahu.'],
    ['Menemui tetua setelah kegiatan selesai', 'Ada niat baik, tetapi terlambat.'],
    ['Mengirim surat tugas supaya warga mengerti', 'Benar secara dinas, tetapi mengabaikan adat.'],
    ['Melanjutkan kegiatan karena adat bukan aturan kantor', 'Merendahkan masyarakat setempat.']] },
  coba: [
    { g: 'budaya', w: 'yusuf', q: 'Kepala desa menyuguhkan makanan yang tidak bisa Anda makan karena alergi.', o: [
      ['Menjelaskan alergi dengan sopan dan menikmati suguhan lain bersama mereka', 'Jujur, sopan, dan tetap akrab.'],
      ['Berterima kasih atas suguhannya dan menjelaskan dengan sopan bahwa Anda memiliki alergi', 'Jujur dan sopan.'],
      ['Menerima makanan itu lalu diam-diam tidak memakannya', 'Menghindari malu, tetapi bisa salah paham.'],
      ['Menolak dengan menggeleng tanpa penjelasan', 'Tuan rumah bisa tersinggung.'],
      ['Mengatakan bahwa makanan itu tidak sehat', 'Merendahkan suguhan tuan rumah.']] },
    { g: 'orang', w: 'sari', q: 'Adat setempat hanya mengundang laki-laki ke musyawarah. Program Anda juga untuk perempuan.', o: [
      ['Berdialog dengan tokoh adat agar suara perempuan ikut didengar', 'Adat dihormati dan hak perempuan terpenuhi.'],
      ['Mengadakan pertemuan khusus perempuan di hari lain dan mencatat semua pendapat mereka', 'Suara mereka didengar, tetapi terpisah dari keputusan.'],
      ['Meminta para suami menyampaikan pendapat istrinya', 'Suaranya tidak langsung.'],
      ['Mengikuti musyawarah itu dan melupakan peserta perempuan', 'Setengah penerima program diabaikan.'],
      ['Membubarkan musyawarah karena dianggap kuno', 'Memusuhi masyarakat setempat.']] },
    { g: 'tanaman', w: 'darma', q: 'Jalan baru direncanakan melewati pohon yang dikeramatkan warga.', o: [
      ['Mengajak warga dan tim teknis mencari jalur lain, lalu mencatat kesepakatannya', 'Pembangunan berjalan dan warga dihormati.'],
      ['Menyampaikan keberatan warga kepada tim teknis', 'Suara warga sampai, tetapi belum ada jalan keluar.'],
      ['Menunda pekerjaan jalan itu sampai warga berubah pikiran dan mengizinkan pohonnya dipindahkan', 'Tidak memaksa, tetapi tidak bergerak.'],
      ['Menawarkan uang supaya warga tidak protes', 'Nilai budaya dianggap bisa dibeli.'],
      ['Menebang pohon pada malam hari supaya cepat selesai', 'Mengkhianati warga.']] }],
  ringkas: [['tanya', '<b>Tanya</b>, jangan menebak'], ['orang', 'Libatkan <b>tokoh setempat</b>'], ['budaya', '<b>Hormati</b> kebiasaannya'], ['timbang', 'Tetap dalam <b>batas hukum</b>']]
});

X('sos-ibadah', 'Toleransi dan ibadah', {
  buka: 'Rekan Anda bisa berbeda keyakinan. Tugas Anda memastikan <b>semua bisa beribadah dan bekerja</b>.',
  alat: ['papan', 'Jadwal bersama', { j: 'Jadwal', w: '#7d5bb5', k: [['#d93a2b', 'A'], ['#1667c7', 'B'], ['#2f9a68', 'C']] }],
  kenali: [['amanah', 'Toleransi', '<b>Menghormati keyakinan orang lain</b>. Tidak berarti ikut atau menyamakan.'], ['timbang', 'Adil', 'Setiap orang <b>mendapat kesempatan</b>, tidak hanya kelompok terbesar.'], ['jam', 'Jadwal bergantian', '<b>Tukar tugas</b> supaya ibadah terpenuhi dan layanan tetap buka.']],
  kunci: ['Hargai', 'Atur', 'Adil'], kalimat: '<b>Hargai</b> haknya, <b>atur</b> jadwalnya, dan <b>adil</b> kepada semua.',
  lihat: { siapa: 'bima', mood: 'sedih', s: '"Rapat besok tepat pada jam ibadah saya. Apa bisa digeser sedikit?"', b: [
    ['Menjawab, "Yang lain bisa. Masa Anda minta diistimewakan?"', 'Haknya diabaikan dan ia <b>merasa dikucilkan</b>.', 'larang'],
    ['Mengizinkannya terlambat masuk rapat', 'Ia bisa beribadah, tetapi <b>tertinggal pembahasan</b>.', 'jam'],
    ['Menggeser rapat sesuai kesepakatan dan mencatat jam ibadah semua anggota', 'Ibadah terpenuhi dan <b>rapat berikutnya aman</b>.', 'hari30']] },
  tangga: { s: 'Hari raya dua agama berdekatan. Banyak pegawai mengajukan cuti, padahal layanan harus buka.', p: 'Layanan tetap jalan <b>dan</b> semua kelompok diperlakukan sama.', b: [
    ['Menyusun jadwal bergantian bersama dan memakainya tiap tahun', 'Adil, layanan buka, dan <b>berlaku seterusnya</b>.'],
    ['Menyusun jadwal bergantian untuk tahun ini yang disetujui oleh semua pegawai', 'Adil untuk tahun ini.'],
    ['Memberi cuti kepada yang mengajukan paling awal', 'Tertib, tetapi belum tentu adil.'],
    ['Mendahulukan kelompok yang paling banyak', 'Yang sedikit dirugikan.'],
    ['Menolak semua cuti supaya sama rata', 'Hak semua orang diabaikan.']] },
  coba: [
    { g: 'parsel', w: 'nadia', q: 'Anda mengurus konsumsi rapat. Peserta berbeda agama dan pantangan.', o: [
      ['Menanyakan pantangan sejak awal, menyediakan pilihan, dan memberi label jelas', 'Semua bisa makan dengan tenang.'],
      ['Menyediakan beberapa pilihan menu yang aman untuk semua peserta tanpa perlu bertanya lebih dulu', 'Baik, tetapi tanpa label orang masih ragu.'],
      ['Memilih menu yang disukai kebanyakan peserta', 'Yang sedikit bisa tidak makan.'],
      ['Meminta peserta yang berpantangan membawa bekal', 'Mereka diperlakukan berbeda.'],
      ['Menyajikan satu menu tanpa memberi tahu isinya', 'Bisa melanggar keyakinan peserta.']] },
    { g: 'jam', w: 'bima', q: 'Beberapa rekan sedang berpuasa. Tim Anda menjadwalkan kerja lapangan yang berat.', o: [
      ['Membahasnya bersama lalu memindahkan kerja berat ke pagi hari', 'Pekerjaan selesai dan semua merasa dihargai.'],
      ['Memindahkan kerja lapangan ke pagi hari', 'Lebih ringan, tetapi belum dibahas bersama.'],
      ['Menawarkan rekan yang berpuasa untuk beristirahat sebentar bila merasa lelah di lapangan', 'Perhatian, tetapi jadwalnya tetap berat.'],
      ['Melarang rekan yang berpuasa ikut ke lapangan', 'Memutuskan sepihak dan membatasi mereka.'],
      ['Mengatakan bahwa puasa tidak boleh menjadi alasan', 'Merendahkan ibadah rekan.']] },
    { g: 'gedung', w: 'wulan', q: 'Warga dari kelompok kecil kesulitan mengurus izin tempat ibadah. Berkasnya lengkap.', o: [
      ['Memprosesnya sesuai aturan dan menjembatani kekhawatiran warga sekitar', 'Hak terpenuhi dan kerukunan dijaga.'],
      ['Memproses berkasnya sesuai aturan dan jangka waktu yang sama seperti pemohon lain', 'Adil dan sesuai aturan.'],
      ['Meneruskan berkasnya sambil menunggu arahan pimpinan', 'Berjalan, tetapi tanpa kepastian.'],
      ['Menyarankan mereka menunggu sampai suasana tenang', 'Hak ditunda tanpa dasar.'],
      ['Menolak berkasnya karena jumlah mereka sedikit', 'Diskriminasi terhadap kelompok kecil.']] }],
  ringkas: [['amanah', 'Menghormati, <b>bukan menyeragamkan</b>'], ['jam', 'Atur jadwal <b>bergantian</b>'], ['timbang', 'Kelompok kecil punya <b>hak yang sama</b>'], ['bicara', '<b>Bahas bersama</b> sejak awal']]
});

X('sos-ejek', 'Diskriminasi dan perundungan', {
  buka: '"Cuma bercanda" bisa melukai. Diam juga memberi izin. Anda belajar <b>menghentikan dan mendampingi</b>.',
  alat: ['sofa', 'Dampingi korban', { w: '#2f9a68' }],
  kenali: [['larang', 'Diskriminasi', '<b>Membedakan perlakuan</b> karena suku, agama, tubuh, atau logat.'], ['konflik', 'Perundungan', '<b>Menyakiti berulang</b> dengan kata, perbuatan, atau pengucilan.'], ['perisai', 'Mendampingi korban', '<b>Menanyakan keadaannya</b> dan membantunya melapor bila ia mau.']],
  kunci: ['Hentikan', 'Dukung', 'Cegah'], kalimat: '<b>Hentikan</b> dengan tenang, <b>dukung</b> korbannya, dan <b>cegah</b> agar tidak terulang.',
  lihat: { siapa: 'dimas', mood: 'sedih', s: 'Rekan-rekan menirukan logat Dimas sambil tertawa. Dimas hanya menunduk.', b: [
    ['Ikut tertawa supaya suasana tetap ramai', 'Dimas makin sendirian. <b>Ejekan dianggap wajar</b>.', 'viral'],
    ['Diam, lalu menghibur Dimas setelah rekan lain pergi', 'Dimas terhibur, tetapi <b>ejekannya berlanjut</b> besok.', 'jam'],
    ['Menghentikan candaan itu dengan tenang, menemani Dimas, dan menawarkan bantuan melapor', 'Ejekan berhenti dan Dimas <b>merasa aman</b>.', 'perisai']] },
  tangga: { s: 'Pegawai baru dikucilkan dari grup kerja karena berasal dari daerah lain.', p: 'Libatkan dia <b>dan</b> ubah kebiasaan timnya.', b: [
    ['Melibatkannya dalam tim dan menyepakati aturan saling menghargai', 'Ia diterima dan <b>kebiasaan tim berubah</b>.'],
    ['Memasukkannya kembali ke grup kerja dan mengajaknya mengerjakan tugas bersama Anda', 'Ia terbantu, sikap tim belum berubah.'],
    ['Meneruskan informasi grup kepadanya secara pribadi', 'Ia tahu kabar, tetapi masih dikucilkan.'],
    ['Menyarankannya lebih pandai bergaul', 'Korban yang disuruh berubah.'],
    ['Membiarkan karena itu urusan pribadi', 'Pengucilan terus terjadi.']] },
  coba: [
    { g: 'orang', w: 'sari', q: 'Atasan melontarkan lelucon tentang bentuk tubuh seorang rekan di rapat. Rekan itu terdiam.', o: [
      ['Bicara empat mata dengan atasan dan menanyakan keadaan rekan itu', 'Atasan tahu dampak ucapannya dan korban didampingi.'],
      ['Mengalihkan pembicaraan dengan sopan dan menemani rekan itu sesudahnya', 'Korban didukung, tetapi atasan belum tahu dampaknya.'],
      ['Mengirim pesan penyemangat kepada rekan itu setelah rapat', 'Ada dukungan, tetapi leluconnya dibiarkan.'],
      ['Diam karena yang berbicara adalah atasan', 'Jabatan bukan alasan membiarkan.'],
      ['Menambahkan lelucon supaya suasana tidak canggung', 'Ikut melukai rekan.']] },
    { g: 'viral', w: 'tamu', q: 'Foto rekan diedit menjadi bahan ejekan dan disebar di grup kantor.', o: [
      ['Meminta foto itu dihapus dan mendampingi rekan bila ingin melapor', 'Penyebaran berhenti dan korban punya pilihan.'],
      ['Meminta pengirimnya menghapus foto itu dan minta maaf kepada rekan yang diejek', 'Tepat, tetapi korbannya belum didampingi.'],
      ['Keluar dari grup sebagai tanda tidak setuju', 'Sikap pribadi, tetapi ejekan berjalan.'],
      ['Menyimpan fotonya untuk ditunjukkan ke teman lain', 'Ikut memperluas ejekan.'],
      ['Membalas dengan foto ejekan tentang pengirimnya', 'Perundungan dibalas perundungan.']] },
    { g: 'medis', w: 'darma', q: 'Panitia ingin mencoret peserta berkacamata tebal karena "tidak menarik di foto".', o: [
      ['Menolak alasan itu, mengembalikan ke syarat resmi, dan mengusulkan kriteria tertulis', 'Peserta terlindungi dan seleksi menjadi adil.'],
      ['Menolak alasan itu dan meminta panitia kembali memakai syarat resmi yang sudah diumumkan', 'Tegas dan adil.'],
      ['Meminta panitia memikirkan ulang keputusannya', 'Ada keberatan, tetapi kurang tegas.'],
      ['Menyarankan peserta itu melepas kacamatanya', 'Korban yang diminta menyesuaikan.'],
      ['Menyetujui karena foto kegiatan memang penting', 'Diskriminasi karena penampilan.']] }],
  ringkas: [['larang', '<b>Hentikan</b> dengan tenang'], ['amanah', '<b>Temani</b> korbannya'], ['catat', 'Simpan bukti, bantu <b>melapor</b>'], ['satu', 'Buat <b>aturan saling menghargai</b>']]
});

X('sos-mediasi', 'Menengahi konflik warga', {
  buka: 'Saat dua pihak bertengkar, penengah yang baik <b>tidak membawa pemenang</b>, tetapi membawa kesepakatan.',
  alat: ['meja', 'Meja musyawarah', { s: 'Musyawarah' }],
  kenali: [['bicara', 'Mediasi', '<b>Menengahi dua pihak</b> supaya mereka menemukan jalan keluar sendiri.'], ['timbang', 'Tidak memihak', 'Penengah <b>mendengar semua</b> dan tidak condong ke keluarga atau teman.'], ['nyatakan', 'Berita acara', '<b>Catatan tertulis</b> hasil kesepakatan yang ditandatangani.']],
  kunci: ['Dengar', 'Musyawarah', 'Tulis'], kalimat: '<b>Dengar</b> semua pihak, ajak <b>musyawarah</b>, lalu <b>tulis</b> kesepakatannya.',
  lihat: { siapa: 'seno', mood: 'curiga', s: '"Warga seberang membuang sampah ke kampung kami! Suruh mereka pergi!"', b: [
    ['Langsung menyalahkan warga seberang di depan umum', 'Warga seberang tersinggung. <b>Keributan membesar</b>.', 'api'],
    ['Meminta kedua kampung saling memaafkan', 'Reda sebentar, tetapi <b>sampahnya tetap ada</b>.', 'jam'],
    ['Mendengar kedua kampung, melihat lokasi, lalu menyepakati tempat dan jadwal buang sampah', 'Penyebabnya beres dan hasilnya <b>tertulis</b>.', 'nyatakan']] },
  tangga: { s: 'Dua keluarga berebut batas tanah. Salah satunya kerabat Anda.', p: 'Ingat <b>konflik kepentingan</b>. Penengah harus dipercaya kedua pihak.', b: [
    ['Memberi tahu hubungan itu dan meminta penengah netral dengan data resmi', 'Terbuka, netral, dan <b>berdasar data</b>.'],
    ['Memberi tahu bahwa salah satunya kerabat Anda dan menyerahkan masalahnya kepada atasan', 'Terbuka, tetapi belum menyiapkan data.'],
    ['Menengahi sendiri dan berusaha tetap adil', 'Niatnya baik, tetapi mudah diragukan.'],
    ['Menolak ikut campur tanpa memberi arahan', 'Warga dibiarkan bingung.'],
    ['Membantu kerabat Anda mendapat batas yang lebih luas', 'Menyalahgunakan kedudukan.']] },
  coba: [
    { g: 'suara', w: 'wulan', q: 'Warga memprotes suara musik dari sanggar pemuda setiap malam. Pemuda merasa itu hak mereka.', o: [
      ['Mempertemukan keduanya, menyepakati jam latihan, dan mengevaluasinya', 'Kedua kebutuhan bertemu dan dipantau.'],
      ['Mempertemukan warga dan pemuda untuk bersama-sama menyepakati jam latihan musik', 'Selesai lewat musyawarah.'],
      ['Meminta pemuda mengecilkan suara musiknya', 'Membantu, tetapi hanya satu pihak yang diminta.'],
      ['Meminta warga memaklumi karena mereka masih muda', 'Keluhan warga diabaikan.'],
      ['Menyita alat musik supaya masalah cepat selesai', 'Sewenang-wenang.']] },
    { g: 'konflik', w: 'yusuf', q: 'Isu perkelahian antarkampung menyebar. Beberapa pemuda mulai berkumpul.', o: [
      ['Meluruskan isu dan mempertemukan tokoh kedua kampung bersama aparat', 'Bahaya dicegah dan sumbernya diselesaikan.'],
      ['Menghubungi tokoh kampung dan aparat supaya para pemuda yang berkumpul bisa ditenangkan', 'Bahaya dicegah, isunya belum diluruskan.'],
      ['Mengimbau warga lewat grup supaya tetap di rumah', 'Membantu sedikit, tetapi isunya masih beredar.'],
      ['Menunggu sampai jelas apakah benar terjadi perkelahian', 'Terlambat bisa berakibat fatal.'],
      ['Meneruskan kabar itu supaya kampung Anda bersiap', 'Menyebarkan ketakutan.']] },
    { g: 'uang', w: 'tuti', q: 'Dua kelompok pedagang berebut lokasi jualan. Keduanya merasa paling berhak.', o: [
      ['Memeriksa data izin, bermusyawarah, dan menulis pembagiannya', 'Berdasar data, adil, dan tercatat.'],
      ['Mengajak kedua kelompok bermusyawarah dan membagi lokasi jualan secara bergiliran', 'Adil, tetapi tanpa catatan bisa diperdebatkan.'],
      ['Mengundi lokasi supaya cepat selesai', 'Cepat, tetapi tanpa melihat haknya.'],
      ['Memberikan lokasi kepada kelompok yang datang lebih dulu', 'Belum tentu mereka yang berhak.'],
      ['Memberikan lokasi kepada kelompok yang membayar lebih', 'Keadilan dijual.']] }],
  ringkas: [['bicara', '<b>Dengar</b> semua pihak'], ['timbang', '<b>Tidak memihak</b> kerabat atau teman'], ['cari', 'Cari <b>fakta</b> di lapangan'], ['nyatakan', '<b>Tulis</b> kesepakatannya']]
});
}
