/* Misi game TKP Jejaring Kerja di Gedung Kolaborasi. Format: lihat assets/game/bijak.js. */
{
const X = (id, n, o) => GM.bijak('kolaborasi', 'Jejaring Kerja', id, n, o);

X('jej-lintas', 'Kerja sama lintas unit', {
  buka: 'Banyak pekerjaan butuh data dari unit lain. Kuncinya: <b>tahu siapa yang berwenang</b> dan berkomunikasi jelas.',
  alat: ['meja', 'Meja koordinasi', { s: 'Koordinasi' }],
  kenali: [['gedung', 'Lintas unit', 'Pekerjaan yang <b>melibatkan bagian atau instansi lain</b>.'], ['lencana', 'Wewenang', '<b>Hak resmi memutuskan</b>. Data unit lain hanya boleh diberikan oleh pemiliknya.'], ['jalur', 'Koordinasi', '<b>Menyamakan tujuan, tugas, dan waktu</b> supaya tidak saling menunggu.']],
  kunci: ['Tujuan', 'Resmi', 'Pantau'], kalimat: 'Samakan <b>tujuan</b>, minta lewat jalur <b>resmi</b>, lalu <b>pantau</b> sampai selesai.',
  lihat: { siapa: 'bima', mood: 'sedih', s: '"Data dari unit sebelah belum datang. Laporan kita harus selesai lusa."', b: [
    ['Membuka komputer unit sebelah dan menyalin datanya sendiri', 'Data diambil <b>tanpa izin</b>. Hubungan antarunit rusak.', 'rahasia'],
    ['Mengirim surat permintaan dan menunggu jawabannya', 'Jalurnya benar, tetapi <b>tidak dipantau</b>. Tenggat bisa lewat.', 'amplop'],
    ['Menemui unit itu, menyepakati data dan tenggat, lalu membantu bagian yang sulit', 'Data datang tepat waktu dan kedua unit <b>saling percaya</b>.', 'serah']] },
  tangga: { s: 'Unit Anda dan unit lain mengerjakan data yang sama. Hasilnya berbeda.', p: 'Cari yang menyelesaikan bedanya <b>dan</b> mencegahnya terulang.', b: [
    ['Mengajak unit itu mencocokkan data dan menyepakati satu sumber bersama', 'Data benar dan ke depan <b>tidak kerja dua kali</b>.'],
    ['Mengajak unit itu duduk bersama dan mencocokkan satu per satu data yang berbeda', 'Kali ini beres, tetapi bisa berbeda lagi.'],
    ['Melapor kepada atasan dan menunggu keputusannya', 'Boleh, tetapi Anda belum mencoba berkoordinasi.'],
    ['Memakai data sendiri tanpa memberi tahu', 'Perbedaan disembunyikan.'],
    ['Menyebarkan bahwa data unit lain salah', 'Menjatuhkan rekan sebelum memeriksa.']] },
  coba: [
    { g: 'catat', w: 'bima', q: 'Rekan unit lain meminta data yang boleh dibagikan, tetapi Anda sedang sibuk.', o: [
      ['Mengirimnya pada waktu yang dijanjikan dan menyiapkan folder bersama', 'Kebutuhannya terpenuhi dan permintaan berikutnya lebih mudah.'],
      ['Memberi tahu dengan jelas kapan datanya bisa dikirim, lalu menepati waktu yang dijanjikan', 'Jelas dan dapat dipercaya.'],
      ['Memintanya mengirim permintaan lagi minggu depan', 'Ia harus mengulang padahal bisa dijadwalkan.'],
      ['Membaca pesannya tanpa membalas karena sibuk', 'Ia menunggu tanpa kepastian.'],
      ['Menolak supaya unitnya tidak terbiasa meminta', 'Menghambat pekerjaan bersama.']] },
    { g: 'orang', w: 'nadia', q: 'Rapat antardinas buntu karena tiap dinas hanya membela targetnya. Anda memimpin rapat.', o: [
      ['Kembali ke tujuan bersama, lalu membagi tugas dan tenggat tertulis', 'Ada arah yang sama dan langkah yang bisa dipantau.'],
      ['Mengembalikan pembahasan ke tujuan bersama dan mencari titik temu antara semua dinas', 'Suasana membaik, tetapi tugasnya belum jelas.'],
      ['Menunda rapat supaya semua pihak bisa berpikir lebih tenang', 'Bisa membantu, tetapi masalahnya belum bergerak.'],
      ['Mengikuti usul dinas yang paling besar anggarannya', 'Tidak adil bagi dinas lain.'],
      ['Membiarkan mereka berdebat sampai ada yang mengalah', 'Rapat tanpa pimpinan.']] },
    { g: 'jam', w: 'yusuf', q: 'Unit lain terlambat menyerahkan bagiannya sehingga jadwal tim Anda terancam.', o: [
      ['Menanyakan kendalanya, menawarkan bantuan, dan menyusun ulang jadwal bersama', 'Kendala diatasi dan jadwalnya disepakati.'],
      ['Menanyakan apa kendalanya, lalu menyepakati tenggat baru yang sanggup dipenuhi unit itu', 'Jelas, tetapi penyebab terlambatnya belum dibantu.'],
      ['Mengirim pengingat resmi tentang tenggat yang disepakati', 'Sah, tetapi satu arah.'],
      ['Mengerjakan bagian mereka diam-diam tanpa memberi tahu', 'Bisa bentrok dan melangkahi wewenang.'],
      ['Mengumumkan keterlambatan mereka di grup semua dinas', 'Mempermalukan mitra kerja.']] }],
  ringkas: [['satu', 'Samakan <b>tujuan</b>'], ['lencana', 'Hormati <b>wewenang</b> unit lain'], ['amplop', 'Minta lewat <b>jalur resmi</b>'], ['jam', '<b>Pantau</b> sampai selesai']]
});

X('jej-konflik', 'Konflik dan perbedaan dalam tim', {
  buka: 'Berbeda pendapat itu biasa. Yang berbahaya adalah <b>memihak atau mendiamkan</b>.',
  alat: ['sofa', 'Ruang bicara', { w: '#1667c7' }],
  kenali: [['konflik', 'Konflik', '<b>Benturan pendapat atau kepentingan</b>. Bisa menjadi ide baru kalau dikelola.'], ['timbang', 'Netral', '<b>Tidak memihak</b> sebelum mendengar semua cerita.'], ['jalur', 'Fasilitasi', '<b>Membantu orang lain menemukan sepakat</b>, bukan memaksakan jawaban Anda.']],
  kunci: ['Dengar', 'Fakta', 'Sepakat'], kalimat: '<b>Dengar</b> kedua pihak, pakai <b>fakta</b>, lalu bantu mereka <b>sepakat</b>.',
  lihat: { siapa: 'bima', mood: 'curiga', s: '"Saya tidak mau satu tim lagi dengan Dimas! Ia selalu mengubah pekerjaan saya."', b: [
    ['Menjawab, "Dimas memang begitu. Saya juga tidak suka."', 'Api disiram minyak. Tim <b>terpecah dua</b>.', 'api'],
    ['Memintanya sabar dan melupakan masalah itu', 'Suasana tenang sebentar, tetapi masalahnya <b>masih ada</b>.', 'jam'],
    ['Mendengarkannya, mengajak Dimas bicara bersama, lalu menyepakati pembagian kerja', 'Keduanya didengar dan ada <b>aturan yang disepakati</b>.', 'serah']] },
  tangga: { s: 'Usul Anda ditolak dalam rapat. Tim memilih usul rekan Anda.', p: 'Terima keputusan bersama dan tetap <b>membantu berhasil</b>.', b: [
    ['Mendukung keputusan itu dan menawarkan bagian yang bisa memperkuatnya', 'Dewasa dan <b>membantu tim berhasil</b>.'],
    ['Menerima keputusan itu dan mengerjakan semua tugas yang diberikan dengan sebaik-baiknya', 'Profesional, tanpa sumbangan tambahan.'],
    ['Menerima, tetapi terus menanyakan alasan penolakannya', 'Boleh bertanya, tetapi jangan menahan kerja.'],
    ['Mengerjakan seperlunya karena bukan ide Anda', 'Tim menanggung kekecewaan Anda.'],
    ['Mengajak rekan lain menolak keputusan rapat', 'Merusak keputusan bersama.']] },
  coba: [
    { g: 'bicara', w: 'dimas', q: 'Seorang rekan tersinggung oleh pesan singkat Anda di grup. Anda tidak bermaksud menyindir.', o: [
      ['Menemuinya, minta maaf, dan menyepakati cara memberi masukan', 'Salah paham selesai dan tidak mudah terulang.'],
      ['Menemuinya secara langsung, minta maaf, dan menjelaskan maksud pesan Anda yang sebenarnya', 'Hubungan membaik.'],
      ['Menulis penjelasan panjang di grup supaya semua tahu', 'Terbuka, tetapi urusan pribadi jadi tontonan.'],
      ['Menunggu sampai ia melupakannya sendiri', 'Rasa tersinggung dibiarkan.'],
      ['Menulis di grup bahwa ia terlalu mudah tersinggung', 'Menyalahkan dan mempermalukannya.']] },
    { g: 'konflik', w: 'yusuf', q: 'Pegawai senior dan pegawai baru berselisih soal cara kerja. Anda ketua tim.', o: [
      ['Menguji kedua cara dengan data, lalu menetapkan yang terbaik bersama', 'Keputusan berdasar fakta dan diterima keduanya.'],
      ['Mendengar penjelasan keduanya dan mencari jalan tengah yang bisa disetujui semua pihak', 'Damai, tetapi belum tentu cara terbaik.'],
      ['Meminta keduanya memakai cara masing-masing dulu', 'Tidak bertengkar, tetapi hasilnya tidak seragam.'],
      ['Memilih cara pegawai senior karena ia lebih lama bekerja', 'Memihak karena senioritas, bukan fakta.'],
      ['Menegur keduanya di depan tim supaya jera', 'Mempermalukan tanpa menyelesaikan.']] },
    { g: 'orang', w: 'sari', q: 'Seorang anggota tim jarang bicara. Belakangan, ide-idenya diambil rekan lain tanpa disebut.', o: [
      ['Memastikan idenya dicatat atas namanya dan membuat giliran bicara di tiap rapat', 'Haknya dipulihkan dan semua anggota mendapat ruang.'],
      ['Menyebut namanya sebagai pemilik ide dan memujinya di depan semua anggota pada rapat berikutnya', 'Haknya diakui, tetapi kebiasaan timnya belum berubah.'],
      ['Menyarankannya supaya lebih berani bicara sendiri', 'Ada dukungan, tetapi bebannya di dia.'],
      ['Menganggapnya wajar karena semua ide milik tim', 'Ketidakadilan dibiarkan.'],
      ['Ikut memakai idenya karena ia tidak pernah protes', 'Menambah ketidakadilan.']] }],
  ringkas: [['bicara', '<b>Dengar</b> kedua pihak'], ['timbang', '<b>Jangan memihak</b> karena senior atau dekat'], ['grafik', 'Putuskan dengan <b>fakta</b>'], ['serah', 'Buat <b>kesepakatan</b> kerja']]
});

X('jej-mitra', 'Mitra eksternal dan etika', {
  buka: 'Pihak luar bisa sangat membantu. Tetapi, <b>baca dulu syaratnya</b> sebelum berjabat tangan.',
  alat: ['timbangan', 'Periksa syarat'],
  kenali: [['toko', 'Mitra eksternal', '<b>Pihak di luar instansi</b>: swasta, komunitas, kampus, atau relawan.'], ['konflik', 'Konflik kepentingan', 'Saat <b>urusan pribadi atau mitra</b> bisa memengaruhi keputusan dinas.'], ['timbang', 'Netralitas', 'Instansi <b>tidak condong</b> ke satu perusahaan, kelompok, atau partai.']],
  kunci: ['Periksa', 'Terbuka', 'Catat'], kalimat: '<b>Periksa</b> syaratnya, jalankan dengan <b>terbuka</b>, dan <b>catat</b> lewat persetujuan atasan.',
  lihat: { siapa: 'tuti', mood: 'biasa', prop: 'map', s: '"Toko saya mau menyumbang tenda. Syaratnya, hanya toko saya yang boleh berjualan di acara."', b: [
    ['Langsung menyetujui karena tendanya gratis', 'Pedagang lain tersingkir. Kantor <b>tidak lagi netral</b>.', 'uang'],
    ['Menolak tawaran itu tanpa membahasnya', 'Aman, tetapi <b>kesempatan baik</b> ikut hilang.', 'tolak'],
    ['Berterima kasih, meminta syarat itu dihapus, lalu membahasnya dengan atasan secara tertulis', 'Bantuan bisa diterima <b>tanpa merugikan</b> pedagang lain.', 'catat']] },
  tangga: { s: 'Perusahaan peserta pengadaan di kantor Anda ingin mensponsori kegiatan kantor.', p: 'Perusahaan itu punya <b>kepentingan</b> pada keputusan kantor.', b: [
    ['Menolak dengan sopan, melapor, dan mencari sumber dana lain yang sah', 'Netral, tercatat, dan kegiatan <b>tetap punya jalan</b>.'],
    ['Menolak dengan sopan, menjelaskan alasannya, dan melaporkan tawaran itu kepada atasan', 'Netral dan tercatat.'],
    ['Meminta mereka menunggu sampai pengadaan selesai', 'Mengurangi masalah, tetapi masih rawan.'],
    ['Menerima asalkan logonya tidak dipasang', 'Kepentingannya hanya disembunyikan.'],
    ['Menerima dan berjanji membantu mereka menang', 'Menjual keputusan pengadaan.']] },
  coba: [
    { g: 'orang', w: 'tamu', q: 'Komunitas relawan yang sering membantu program ingin perannya diakui.', o: [
      ['Mengakui perannya di laporan dan mengajaknya menyusun rencana berikutnya', 'Dihargai dan hubungan berlanjut.'],
      ['Menyebut nama dan peran setiap relawan yang membantu di dalam laporan resmi kegiatan', 'Pengakuan yang jelas.'],
      ['Mengucapkan terima kasih lewat pesan kepada ketuanya', 'Sopan, tetapi pengakuannya belum terbuka.'],
      ['Menjawab bahwa relawan seharusnya tidak meminta pengakuan', 'Mengecilkan bantuan mereka.'],
      ['Mengurangi pelibatan mereka supaya tidak banyak meminta', 'Menghukum pihak yang membantu.']] },
    { g: 'grafik', w: 'dimas', q: 'Perusahaan rintisan menawarkan aplikasi gratis, tetapi meminta data warga sebagai gantinya.', o: [
      ['Menolak penyerahan data dan menawarkan uji coba dengan data contoh', 'Data warga aman dan inovasi masih mungkin.'],
      ['Menolak penyerahan data warga dan segera melaporkan tawaran perusahaan itu ke atasan', 'Data warga aman.'],
      ['Menunda jawaban sambil menunggu kebijakan dari atasan', 'Hati-hati, tetapi tanpa sikap yang jelas.'],
      ['Memberi sebagian data yang menurut Anda tidak penting', 'Tetap membuka data tanpa hak.'],
      ['Menyerahkan data karena aplikasinya sangat berguna', 'Data pribadi warga dikorbankan.']] },
    { g: 'suara', w: 'yusuf', q: 'Ormas menawarkan bantuan acara, tetapi meminta bendera kelompok politiknya dipasang.', o: [
      ['Menolak benderanya dan menawarkan bentuk bantuan yang tidak berpihak', 'Netral dan pintu kerja sama tetap terbuka.'],
      ['Menolak pemasangan bendera itu dan menjelaskan bahwa kantor harus bersikap netral', 'Tegas dan jelas.'],
      ['Menyerahkan jawaban kepada panitia lain yang lebih kenal', 'Keputusan dialihkan kepada orang lain.'],
      ['Mengizinkan asalkan bendera dipasang di bagian belakang', 'Tetap berpihak, hanya kurang terlihat.'],
      ['Mengizinkan karena acara butuh banyak tenaga', 'Netralitas ditukar dengan bantuan.']] }],
  ringkas: [['cari', '<b>Periksa</b> syarat mitra'], ['timbang', 'Jaga <b>netralitas</b>'], ['rahasia', 'Data warga <b>bukan alat tukar</b>'], ['catat', '<b>Catat</b> dan minta persetujuan']]
});

X('jej-relasi', 'Membangun relasi baru', {
  buka: 'Jaringan kerja tidak muncul sendiri. Ia dibangun dengan <b>manfaat dan kabar yang teratur</b>.',
  alat: ['buku', 'Buku kontak', { s: 'Kontak' }],
  kenali: [['orang', 'Jejaring kerja', '<b>Hubungan dengan orang dan lembaga lain</b> yang saling membantu pekerjaan.'], ['serah', 'Saling menguntungkan', 'Kedua pihak <b>sama-sama mendapat manfaat</b> yang sah.'], ['telepon', 'Komunikasi rutin', '<b>Memberi kabar secara teratur</b>, bukan hanya saat butuh.']],
  kunci: ['Kenalan', 'Manfaat', 'Rawat'], kalimat: '<b>Berkenalan</b> dengan tujuan jelas, beri <b>manfaat</b>, lalu <b>rawat</b> hubungannya.',
  lihat: { siapa: 'tamu', mood: 'biasa', s: 'Raka dari kampus datang ke pameran kantor. "Program ini menarik. Kampus kami juga meneliti hal serupa."', b: [
    ['Menjawab singkat lalu kembali melihat ponsel', 'Raka pergi. <b>Kesempatan hilang</b>.', 'telepon'],
    ['Bertukar nomor dan berjanji menghubungi kapan-kapan', 'Ada kontak, tetapi <b>tanpa rencana</b>.', 'tanya'],
    ['Bertanya tentang penelitiannya, mencatat kontak, dan menyepakati pertemuan minggu depan', 'Ada <b>tujuan dan langkah</b> berikutnya.', 'hari30']] },
  tangga: { s: 'Anda baru dipindahkan dan belum mengenal siapa pun di kantor baru.', p: 'Relasi yang baik dimulai dari <b>mengenal dan membantu</b>.', b: [
    ['Memperkenalkan diri dan menawarkan bantuan sesuai keahlian', 'Dikenal sekaligus <b>memberi manfaat</b>.'],
    ['Memperkenalkan diri kepada semua rekan dan mempelajari tugas setiap unit di kantor itu', 'Awal yang baik, tanpa sumbangan nyata.'],
    ['Berkenalan dengan rekan satu ruangan saja', 'Relasinya masih sempit.'],
    ['Menunggu rekan lain yang menyapa lebih dulu', 'Pasif. Hubungan lambat terbentuk.'],
    ['Bekerja sendiri supaya tidak merepotkan', 'Menutup diri dari kerja sama.']] },
  coba: [
    { g: 'buku', w: 'nadia', q: 'Kantor Anda ingin bekerja sama dengan kampus. Anda diminta memulainya.', o: [
      ['Memetakan kebutuhan kedua pihak dan membawa usulan tertulis', 'Tujuan jelas dan mudah ditindaklanjuti.'],
      ['Menemui bagian kerja sama di kampus itu untuk membahas apa saja kebutuhan mereka', 'Tepat sasaran, tetapi persiapannya kurang.'],
      ['Mengirim surat penawaran umum ke beberapa kampus', 'Resmi, tetapi belum terarah.'],
      ['Menunggu ada kampus yang menghubungi kantor', 'Tidak ada langkah.'],
      ['Meminta kampus membayar supaya boleh bekerja sama', 'Menyalahgunakan kedudukan.']] },
    { g: 'telepon', w: 'bima', q: 'Mitra lama tidak pernah lagi dihubungi sejak proyek selesai. Kini ada peluang baru.', o: [
      ['Membagikan hasil proyek lama dan membahas peluang yang berguna bagi keduanya', 'Hubungan dipulihkan dan ada manfaat bersama.'],
      ['Menghubungi mereka, menjelaskan peluang baru itu, dan mengajak bertemu secepatnya', 'Jelas, tetapi terasa datang saat butuh.'],
      ['Mengirim undangan rapat resmi tanpa pengantar', 'Sah, tetapi kaku setelah lama diam.'],
      ['Mencari mitra lain karena sungkan menghubungi', 'Hubungan baik dibuang.'],
      ['Memakai nama mereka di usulan tanpa memberi tahu', 'Mencatut nama mitra.']] },
    { g: 'orang', w: 'yusuf', q: 'Di pelatihan, peserta dari kantor lain hanya berkumpul dengan temannya. Anda ingin menambah jaringan.', o: [
      ['Menyapa peserta lain, bertukar pengalaman, dan membuat grup berbagi setelah pelatihan', 'Jaringan terbentuk dan terus hidup.'],
      ['Menyapa peserta lain satu per satu dan bertukar pengalaman kerja selama waktu istirahat pelatihan', 'Relasi terbuka, tetapi belum tentu berlanjut.'],
      ['Menyimpan daftar hadir untuk dihubungi bila perlu', 'Hanya data, belum ada hubungan.'],
      ['Duduk dengan teman sekantor supaya nyaman', 'Kesempatan dilewatkan.'],
      ['Mendekati hanya peserta yang jabatannya tinggi', 'Mencari untung, bukan membangun relasi.']] }],
  ringkas: [['orang', '<b>Mulai menyapa</b> lebih dulu'], ['cari', 'Pahami <b>kebutuhan</b> mereka'], ['serah', 'Beri <b>manfaat</b>, jangan hanya meminta'], ['telepon', '<b>Rawat</b> dengan kabar rutin']]
});
}
