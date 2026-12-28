/* Misi game TKP Profesionalisme di Kantor Dinas. Format: lihat assets/game/bijak.js. */
{
const X = (id, n, o) => GM.bijak('dinas', 'Profesionalisme', id, n, o);

X('prof-tenggat', 'Prioritas dan tenggat', {
  buka: 'Tugas datang bersamaan? Jangan panik. <b>Urutkan, kabari, selesaikan</b>.',
  alat: ['papan', 'Papan prioritas', { j: 'Prioritas', w: '#d93a2b', k: [['#d93a2b', '1'], ['#ffd84a', '2'], ['#2f9a68', '3']] }],
  kenali: [['hari30', 'Tenggat', '<b>Batas waktu</b> menyelesaikan tugas.'], ['api', 'Mendesak', 'Harus dikerjakan <b>sekarang</b> karena ada akibat bila terlambat.'], ['bintang', 'Penting', '<b>Berdampak besar</b> pada tujuan kerja atau warga.']],
  kunci: ['Urutkan', 'Kabari', 'Selesaikan'], kalimat: '<b>Urutkan</b> yang penting dan mendesak, <b>kabari</b> kendala sejak awal, lalu <b>selesaikan</b> bertahap.',
  lihat: { siapa: 'nadia', mood: 'curiga', prop: 'map', s: '"Bahan rapat pimpinan besok pagi. Laporan bulanan juga ditunggu sore ini!"', b: [
    ['Mengerjakan yang paling mudah dan diam soal sisanya', 'Bahan rapat tidak siap. Semua <b>kaget</b> besok pagi.', 'jam'],
    ['Lembur sendirian sampai larut untuk menyelesaikan keduanya', 'Selesai, tetapi <b>hasilnya kurang teliti</b>.', 'catat'],
    ['Mengurutkan keduanya, meminta sebagian data dibantu rekan, dan memberi kabar jadwalnya', 'Keduanya selesai tepat waktu dan <b>tidak ada yang kaget</b>.', 'hari30']] },
  tangga: { s: 'Di tengah laporan penting, atasan memberi tugas mendadak yang lebih mendesak.', p: 'Dahulukan yang mendesak, tetapi laporan <b>jangan hilang tanpa kabar</b>.', b: [
    ['Menyepakati urutan baru dengan atasan dan membagi laporan ke rekan', 'Keduanya jalan dan <b>semua tahu urutannya</b>.'],
    ['Mengerjakan tugas mendadak dan mengabari bahwa laporan akan mundur', 'Ada prioritas dan ada kabar.'],
    ['Mengerjakan keduanya bergantian tanpa mengatur mana yang lebih dahulu', 'Rajin, tetapi keduanya bisa terlambat.'],
    ['Menyelesaikan laporan dulu lalu baru membuka tugas mendadak itu besok', 'Yang mendesak terlewat.'],
    ['Menolak tugas itu karena bukan rencana Anda hari ini', 'Tidak mau menyesuaikan diri.']] },
  coba: [
    { g: 'hari30', w: 'andre', q: 'Tiga hari sebelum tenggat, Anda sadar pekerjaan tidak akan selesai tepat waktu.', o: [
      ['Melapor sekarang dengan usul pembagian kerja dan jadwal yang masuk akal', 'Masih ada waktu untuk mencari jalan keluar.'],
      ['Melapor kepada atasan sekarang dan menjelaskan bagian mana saja yang belum selesai', 'Jujur sejak awal, tetapi belum membawa usul.'],
      ['Bekerja lebih keras dan baru melapor bila pada hari terakhir memang tidak selesai', 'Berusaha, tetapi kabarnya terlambat.'],
      ['Mengurangi isi pekerjaan tanpa memberi tahu supaya terlihat selesai', 'Mutu dikorbankan diam-diam.'],
      ['Mengambil cuti pada hari tenggat', 'Lari dari tanggung jawab.']] },
    { g: 'orang', w: 'bima', q: 'Rekan meminta bantuan, padahal tugas Anda sendiri hampir jatuh tempo.', o: [
      ['Menyelesaikan tugas Anda dan menjadwalkan waktu pasti untuk membantunya', 'Tanggung jawab beres dan rekan mendapat kepastian.'],
      ['Menjelaskan keadaan Anda dan mengarahkannya kepada rekan lain yang sedang longgar', 'Jujur dan tetap memberi jalan.'],
      ['Membantunya sebentar walaupun tugas Anda mungkin sedikit terlambat', 'Baik hati, tetapi tugas utama terancam.'],
      ['Menjawab "nanti" tanpa pernah menyebutkan kapan Anda bisa membantunya', 'Ia menunggu tanpa kepastian.'],
      ['Menertawakannya karena tidak bisa bekerja sendiri', 'Merendahkan rekan.']] },
    { g: 'mobil', w: 'yusuf', q: 'Anda diminta lembur, tetapi sudah berjanji mengantar anak berobat.', o: [
      ['Menjelaskan alasannya dan menawarkan menyelesaikannya malam nanti atau esok pagi', 'Keluarga terurus dan pekerjaan tetap punya rencana.'],
      ['Menjelaskan alasan Anda dengan jujur dan meminta izin untuk tidak ikut lembur malam ini', 'Jujur, tetapi pekerjaannya belum ada rencana.'],
      ['Ikut lembur dan meminta keluarga lain mengantar anak Anda tanpa memberi tahu atasan', 'Tugas jalan, tetapi atasan tidak tahu keadaan Anda.'],
      ['Datang lembur sebentar lalu pulang diam-diam', 'Tidak jujur kepada tim.'],
      ['Mematikan ponsel supaya tidak dihubungi', 'Menghilang tanpa kabar.']] }],
  ringkas: [['api', 'Dahulukan yang <b>penting dan mendesak</b>'], ['telepon', '<b>Kabari</b> kendala sejak awal'], ['orang', '<b>Bagi tugas</b> bila perlu'], ['catat', 'Selesaikan <b>bertahap</b>']]
});

X('prof-salah', 'Mengakui dan memperbaiki kesalahan', {
  buka: 'Semua orang pernah salah. Pegawai yang dipercaya adalah yang <b>mengaku lebih dulu</b>, sebelum ditanya.',
  alat: ['mesinTik', 'Perbaiki berkas'],
  kenali: [['nyatakan', 'Akuntabel', '<b>Berani bertanggung jawab</b> atas hasil kerja sendiri.'], ['kuitansi', 'Koreksi resmi', '<b>Perbaikan yang tercatat</b>, bukan mengganti diam-diam.'], ['cari', 'Temuan', '<b>Hal yang tidak sesuai</b> saat hasil kerja diperiksa.']],
  kunci: ['Akui', 'Perbaiki', 'Cegah'], kalimat: '<b>Akui</b> segera, <b>perbaiki</b> dampaknya, lalu <b>cegah</b> agar tidak terulang.',
  lihat: { siapa: 'darma', mood: 'sedih', prop: 'kertas', s: 'Pak Darma menunjukkan surat. Tanggal lahirnya salah, dan itu ketikan Anda.', b: [
    ['Mengatakan bahwa itu pasti salah Pak Darma sendiri', 'Warga dituduh atas <b>kesalahan Anda</b>.', 'konflik'],
    ['Membetulkannya tanpa mengatakan apa-apa', 'Suratnya benar, tetapi ia <b>tidak tahu</b> apa yang terjadi.', 'tanya'],
    ['Minta maaf, memperbaiki suratnya, dan memeriksa surat lain yang Anda ketik hari itu', 'Surat benar dan <b>kesalahan lain</b> ikut ditemukan.', 'kuitansi']] },
  tangga: { s: 'Laporan yang sudah dikirim ternyata memuat angka keliru. Belum ada yang tahu.', p: 'Lapor sebelum ditemukan orang lain, lalu cari penyebabnya.', b: [
    ['Mengirim ralat, menjelaskan dampaknya, dan menambah langkah periksa ulang', 'Jujur, tuntas, dan <b>dicegah</b>.'],
    ['Segera melapor kepada atasan dan mengirimkan ralat resmi laporannya', 'Jujur dan diperbaiki.'],
    ['Memperbaiki angkanya pada laporan bulan depan tanpa penjelasan', 'Diperbaiki, tetapi terlambat dan diam-diam.'],
    ['Menunggu apakah ada yang menyadari kesalahan angka tersebut', 'Orang lain bisa memakai angka yang salah.'],
    ['Mengatakan data itu dari rekan lain', 'Memindahkan kesalahan kepada orang lain.']] },
  coba: [
    { g: 'catat', w: 'nadia', q: 'Pemeriksa menemukan dokumen kegiatan Anda kurang lengkap.', o: [
      ['Mengakui kekurangannya, melengkapi sesuai aturan, dan membuat daftar periksa', 'Temuan selesai dan kegiatan berikutnya lebih rapi.'],
      ['Mengakui kekurangan itu dan melengkapinya sesuai waktu yang diberikan pemeriksa', 'Bertanggung jawab.'],
      ['Menjelaskan bahwa waktu kegiatan memang sangat sempit sehingga dokumennya terlewat', 'Alasannya mungkin benar, tetapi belum memperbaiki.'],
      ['Meminta rekan lain yang menghadapi pemeriksa supaya Anda tidak ditanya', 'Menghindar.'],
      ['Membuat dokumen baru dengan tanggal mundur', 'Memalsukan dokumen.']] },
    { g: 'uang', w: 'tuti', q: 'Anda salah menghitung sehingga honor beberapa petugas kurang dibayar.', o: [
      ['Minta maaf, memproses kekurangannya, dan memeriksa ulang semua perhitungan', 'Hak dipulihkan dan kesalahan serupa dicari.'],
      ['Minta maaf kepada petugas itu dan segera memproses kekurangan honornya lewat bendahara', 'Hak mereka dipulihkan.'],
      ['Memberi tahu bahwa kekurangannya akan digabung dengan honor kegiatan berikutnya', 'Dibayar, tetapi hak mereka tertunda.'],
      ['Menunggu sampai ada petugas yang menyadari dan bertanya', 'Kesalahan disembunyikan.'],
      ['Mengatakan bahwa jumlahnya memang segitu', 'Berbohong dan merugikan orang.']] },
    { g: 'konflik', w: 'dimas', q: 'Rekan dimarahi atasan atas kesalahan yang sebenarnya Anda buat.', o: [
      ['Mengaku saat itu juga, minta maaf kepada rekan, dan memperbaiki kesalahannya', 'Rekan dibersihkan namanya dan masalahnya dibereskan.'],
      ['Menemui atasan sesudahnya untuk menjelaskan bahwa kesalahan itu sebenarnya milik Anda', 'Jujur, tetapi rekan telanjur dimarahi.'],
      ['Minta maaf kepada rekan secara pribadi dan berjanji membantunya di lain waktu', 'Atasan masih mengira rekan yang salah.'],
      ['Menghibur rekan tanpa mengatakan bahwa itu kesalahan Anda', 'Kebenaran disembunyikan.'],
      ['Ikut menyalahkannya supaya Anda aman', 'Mengorbankan rekan.']] }],
  ringkas: [['nyatakan', '<b>Akui</b> sebelum ditanya'], ['kuitansi', '<b>Perbaiki</b> secara resmi'], ['orang', 'Jangan <b>menyalahkan orang lain</b>'], ['catat', 'Buat <b>daftar periksa</b>']]
});

X('prof-kritik', 'Kritik, perubahan, dan pengembangan diri', {
  buka: 'Kritik rasanya pahit, seperti obat. Ambil <b>pelajarannya</b>, bukan marahnya.',
  alat: ['buku', 'Rencana belajar', { s: 'Belajar', w: '#2f9a68' }],
  kenali: [['bicara', 'Umpan balik', '<b>Pendapat orang lain</b> tentang hasil kerja Anda supaya lebih baik.'], ['nilai', 'Kompetensi', '<b>Pengetahuan, keterampilan, dan sikap</b> yang dibutuhkan pekerjaan.'], ['serah', 'Mutasi', '<b>Pindah tugas atau tempat kerja</b> sesuai kebutuhan organisasi.']],
  kunci: ['Terima', 'Pelajari', 'Buktikan'], kalimat: '<b>Terima</b> dengan tenang, <b>pelajari</b> kekurangannya, lalu <b>buktikan</b> lewat perubahan.',
  lihat: { siapa: 'andre', mood: 'curiga', s: '"Paparan Anda tadi membingungkan. Terlalu banyak tulisan dan angkanya tidak jelas."', b: [
    ['Menjawab, "Pesertanya saja yang tidak memperhatikan."', 'Kritik ditolak. Paparan berikutnya <b>sama buruknya</b>.', 'larang'],
    ['Mengangguk dan berkata akan memperbaikinya', 'Sopan, tetapi <b>belum jelas</b> apa yang diperbaiki.', 'tanya'],
    ['Berterima kasih, menanyakan bagian yang membingungkan, dan berlatih dengan contoh baru', 'Tahu kekurangannya dan <b>ada rencana</b>.', 'grafik']] },
  tangga: { s: 'Anda dimutasi ke bagian keuangan. Anda belum menguasai pekerjaannya.', p: 'Terbuka, belajar cepat, dan <b>tetap bekerja</b>.', b: [
    ['Menyusun rencana belajar, meminta bimbingan, dan langsung praktik di tugas nyata', 'Belajar <b>sambil menghasilkan</b>.'],
    ['Menerima tugas itu dan mempelajari aturan keuangan secara mandiri setiap malam', 'Mau belajar, tetapi tanpa bimbingan lebih lambat.'],
    ['Menerima tugas itu dan menunggu jadwal pelatihan resmi dari kantor', 'Terbuka, tetapi pasif.'],
    ['Menjalankan tugas seadanya sambil berharap segera dipindahkan kembali', 'Setengah hati.'],
    ['Menolak karena bukan bidang Anda', 'Menutup diri dari kebutuhan organisasi.']] },
  coba: [
    { g: 'bicara', w: 'bima', q: 'Pegawai yang lebih muda mengkritik cara kerja Anda di depan tim. Isinya benar.', o: [
      ['Berterima kasih, mencoba sarannya, dan mengajaknya menyempurnakan bersama', 'Isi kritik lebih penting daripada usianya.'],
      ['Mengakui bahwa masukannya benar dan berjanji akan mengubah cara kerja Anda', 'Terbuka dan jujur.'],
      ['Menerima isinya, lalu memintanya menyampaikan kritik secara pribadi lain kali', 'Masuk akal, tetapi lebih fokus pada caranya.'],
      ['Diam saja supaya tim tidak mengira Anda kalah oleh pegawai yang lebih muda', 'Gengsi mengalahkan perbaikan.'],
      ['Mencari kesalahannya untuk dibalas', 'Membalas kritik dengan dendam.']] },
    { g: 'bintang', w: 'sari', q: 'Rekan Anda dipromosikan, padahal Anda merasa lebih lama bekerja.', o: [
      ['Mengucapkan selamat, meminta masukan atasan, dan menyusun rencana peningkatan diri', 'Sportif dan bertumbuh.'],
      ['Mengucapkan selamat dan tetap bekerja sebaik biasanya bersama rekan yang dipromosikan itu', 'Sportif dan profesional.'],
      ['Menanyakan kepada atasan mengapa bukan Anda yang dipilih untuk jabatan tersebut', 'Boleh, asalkan untuk memperbaiki diri.'],
      ['Mengurangi semangat kerja karena merasa usaha Anda tidak dihargai', 'Tim dan warga dirugikan.'],
      ['Menyebarkan kabar bahwa ia dekat dengan pimpinan', 'Fitnah kepada rekan.']] },
    { g: 'nilai', w: 'citra', q: 'Hasil penilaian menunjukkan kemampuan menulis Anda di bawah standar.', o: [
      ['Berlatih rutin, meminta tulisan dikoreksi, dan mengukur kemajuannya tiap bulan', 'Ada latihan, umpan balik, dan ukuran.'],
      ['Mendaftar pelatihan menulis dan mengikuti semua pertemuannya sampai selesai', 'Langkah nyata, tetapi perlu dipraktikkan.'],
      ['Membaca beberapa contoh tulisan yang baik ketika ada waktu luang', 'Membantu sedikit dan tidak teratur.'],
      ['Meminta rekan menuliskan semua laporan Anda supaya nilainya naik', 'Nilainya semu, kemampuannya tetap.'],
      ['Mengatakan bahwa penilaiannya tidak adil', 'Menolak bercermin.']] }],
  ringkas: [['bicara', '<b>Terima</b> kritik dengan tenang'], ['cari', 'Cari <b>isinya</b>, bukan siapa yang bicara'], ['buku', 'Buat <b>rencana belajar</b>'], ['nilai', '<b>Buktikan</b> lewat perubahan']]
});

X('prof-etika', 'Batas etika dan perintah atasan', {
  buka: 'Hormat kepada atasan itu wajib. Tetapi <b>perintah yang melanggar</b> tetap harus ditolak dengan sopan.',
  alat: ['timbangan', 'Cek aturan'],
  kenali: [['lencana', 'Etika', '<b>Batas baik dan buruk</b> dalam bekerja, juga saat tidak diawasi.'], ['kuitansi', 'SPJ', '<b>Surat Pertanggungjawaban</b>: bukti pemakaian uang kegiatan. Harus sesuai kenyataan.'], ['serah', 'Solusi sah', '<b>Jalan lain yang sesuai aturan</b>, sehingga tujuan atasan tetap tercapai.']],
  kunci: ['Kenali', 'Tolak sopan', 'Beri solusi'], kalimat: '<b>Kenali</b> bagian yang melanggar, <b>tolak</b> dengan sopan, dan <b>tawarkan solusi</b> yang sah.',
  lihat: { siapa: 'nadia', mood: 'biasa', prop: 'map', s: '"Tolong tanda tangani daftar hadir ini. Tulis saja semua hadir, supaya rapi."', b: [
    ['Menandatanganinya karena disuruh atasan', 'Anda ikut <b>memalsukan data</b> dan ikut bertanggung jawab.', 'palsu'],
    ['Menolak dan mengembalikan berkasnya tanpa penjelasan', 'Tidak melanggar, tetapi masalah atasan <b>belum terjawab</b>.', 'tolak'],
    ['Menolak dengan sopan, menjelaskan risikonya, dan membantu menyusun daftar yang sebenarnya', 'Aturan terjaga dan laporan <b>tetap selesai</b>.', 'timbang']] },
  tangga: { s: 'Atasan meminta sisa anggaran dihabiskan dengan rapat yang tidak perlu.', p: 'Tolak pemborosannya, bukan orangnya. Tawarkan jalan sah.', b: [
    ['Menyampaikan keberatan dan mengusulkan kegiatan berguna atau pengembalian sisa dana', 'Sopan, sah, dan <b>memberi pilihan</b>.'],
    ['Menyampaikan keberatan dengan sopan beserta aturan yang mendasarinya', 'Tegas dan berdasar.'],
    ['Menyarankan supaya jumlah peserta rapatnya dikurangi sehingga lebih hemat', 'Lebih hemat, tetapi tetap tidak perlu.'],
    ['Menjalankan perintah itu sambil mengeluh kepada rekan-rekan lain', 'Tahu salah, tetapi tetap dilakukan.'],
    ['Menghabiskannya dan ikut mengambil bagian', 'Menyalahgunakan uang negara.']] },
  coba: [
    { g: 'hari30', w: 'yusuf', q: 'Atasan meminta tanggal surat dimundurkan supaya tidak terlihat terlambat.', o: [
      ['Menolak dengan sopan, memakai tanggal asli, dan membantu menyusun penjelasan keterlambatan', 'Jujur dan atasan tetap dibantu.'],
      ['Menolak dengan sopan dan menjelaskan bahwa tanggal pada surat dinas harus sesuai kenyataan', 'Tegas dan jelas.'],
      ['Mengosongkan tanggalnya supaya atasan yang mengisi sendiri sebelum surat dikirim', 'Anda menghindar, tetapi pelanggarannya bisa terjadi.'],
      ['Memundurkan tanggalnya kali ini saja sambil meminta agar tidak terulang', 'Sekali pun tetap memalsukan.'],
      ['Memundurkannya dan meminta imbalan', 'Pelanggaran ganda.']] },
    { g: 'keluarga', w: 'tamu', q: 'Sepupu atasan ikut lelang. Atasan meminta Anda membocorkan harga perkiraan.', o: [
      ['Menolak, menjelaskan kerahasiaannya, dan melaporkannya lewat saluran pengaduan resmi', 'Lelang terlindungi dan ada tindak lanjut.'],
      ['Menolak permintaan itu dan menjelaskan bahwa harga perkiraan pada tahap ini bersifat rahasia', 'Rahasia terjaga.'],
      ['Mengatakan bahwa Anda belum menerima dokumennya supaya tidak perlu menolak langsung', 'Rahasia terjaga, tetapi dengan berbohong.'],
      ['Meminta rekan lain saja yang menyampaikannya kepada sepupu atasan', 'Pelanggarannya hanya dipindahkan.'],
      ['Membocorkannya agar karier Anda aman', 'Mengkhianati jabatan.']] },
    { g: 'mobil', w: 'bima', q: 'Rekan rutin memakai mobil dinas untuk berdagang di akhir pekan dan mengajak Anda.', o: [
      ['Menolak, mengingatkannya secara pribadi, dan melapor bila ia tetap melakukannya', 'Ada sikap, kesempatan memperbaiki, dan tindak lanjut.'],
      ['Menolak ajakannya dan mengingatkan bahwa mobil dinas hanya untuk keperluan dinas', 'Tegas dan peduli.'],
      ['Menolak ajakannya dengan alasan Anda sudah punya acara lain pada akhir pekan', 'Tidak ikut, tetapi tidak jujur soal alasannya.'],
      ['Membiarkannya karena itu urusan pribadi dan bukan tanggung jawab Anda', 'Penyalahgunaan dibiarkan.'],
      ['Ikut berdagang selama bensinnya dibayar sendiri', 'Tetap menyalahgunakan barang dinas.']] }],
  ringkas: [['cari', '<b>Kenali</b> bagian yang melanggar'], ['tolak', '<b>Tolak sopan</b>, jelaskan alasannya'], ['serah', 'Tawarkan <b>solusi sah</b>'], ['nyatakan', 'Tanda tangan Anda, <b>tanggung jawab Anda</b>']]
});
}
