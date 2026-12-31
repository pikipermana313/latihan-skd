/* Tambahan 24 misi TWK dari pokok bahasan TO Al Faiz paket 46, 47, 48, 50, dan 51. Kasus dan pilihannya ditulis baru, bukan salinan.
 * Format dan urutan: assets/game/faiz.js. Dimuat sesudah lengkap-twk.js. Bedah: pilihan benar selalu ditulis pertama. */
{
const F = GM.tambahFaiz;

/* ---------- Balai Pelayanan: Integritas ---------- */
F('int-gratifikasi', {
  materi: [
    ['kado', 'Pemberian lewat keluarga', '<p>Jaksa Agung <b>R. Soeprapto</b> menyuruh putrinya mengembalikan <b>gelang emas</b> pemberian orang yang mendekatinya lewat keluarga.</p><p>Pemberian kepada anak atau pasangan pejabat tetap bisa memengaruhi keputusan pejabat itu.</p>', null, 'Pintu depan dijaga, <b>pintu keluarga</b> juga dijaga.'],
    ['larang', 'Bersih di spanduk, bersih di loket', '<p><b>9 Desember</b> adalah Hari Antikorupsi Sedunia.</p><p>Kampanye baru bermakna bila pelayanan sehari-hari juga <b>tanpa perlakuan istimewa</b>.</p>', null, 'Makna peringatan = <b>ucapan sama dengan tindakan</b>.']],
  bedah: { q: 'Seorang pemborong yang izinnya sedang diperiksa mengirim sepeda mahal untuk anak kepala seksi perizinan. Kepala seksi berkata, “Saya tidak menerima apa-apa.” Kelemahan mendasar pernyataan itu adalah …', o: [
    ['Pengaruh terhadap keputusan dapat masuk melalui keluarga.', 'Yang dijaga adalah <b>kebebasan keputusan</b> dari pengaruh, bukan siapa yang memegang barangnya.'],
    ['Harga sepeda itu belum diketahui oleh atasan kepala seksi.', 'Harga hanya memengaruhi cara pembuktian, bukan inti masalahnya.'],
    ['Anak pejabat tidak boleh menerima hadiah dari siapa pun.', 'Terlalu luas. Hadiah keluarga tanpa kaitan jabatan tidak dilarang.'],
    ['Pemborong seharusnya menunggu sampai izinnya terbit.', 'Hadiah sesudah izin terbit pun tetap berkaitan dengan jabatan.'],
    ['Pernyataan itu tidak disampaikan dalam bentuk tertulis.', 'Bentuk penyampaian tidak mengubah isi masalah.']],
    cara: '“Kelemahan mendasar” berarti cari <b>akar yang diabaikan</b>, bukan kekurangan teknis.' },
  kilat: [
    ['Mengapa hadiah untuk anak pejabat tetap bermasalah?', ['Bisa memengaruhi keputusan orang tuanya', 'Anak dilarang memiliki barang mahal', 'Hadiah harus diberikan di kantor', 'Pajaknya belum dibayar'], 'Teladan <b>R. Soeprapto</b>: hadiah untuk putrinya dikembalikan.'],
    ['Apa wujud paling nyata dari peringatan Hari Antikorupsi?', ['Layanan tanpa perlakuan istimewa', 'Spanduk di setiap ruangan', 'Lomba yel-yel antarunit', 'Upacara yang dihadiri pimpinan'], 'Yang dinilai adalah <b>praktiknya</b>.']] });

F('int-konflik', {
  materi: [
    ['keluarga', 'Kerabat yang melanggar', '<p>Tahun 1973, <b>Widodo Budidarmo</b> menjabat Kapolda Metro Jaya. Putranya tanpa sengaja menembak sopir keluarga hingga meninggal.</p><p>Ada yang menyarankan agar ditutupi. Ia tetap menyerahkan putranya kepada polisi.</p>', null, 'Hubungan keluarga <b>tidak menghentikan</b> kewajiban.'],
    ['timbang', 'Tekanan dari pimpinan', '<p>Saat diminta memenangkan penyedia yang dekat dengan pimpinan, peganglah <b>kriteria yang sudah ditetapkan</b>.</p><p>Menambah rapat atau pengawas belum menjawab tekanan itu.</p>', null, 'Tekanan dijawab dengan <b>ukuran</b>, bukan perasaan.']],
  bedah: { q: 'Anda anggota panitia lomba. Sepupu Anda ternyata memakai karya orang lain. Hanya Anda yang mengetahuinya. Sikap yang paling mencerminkan integritas adalah …', o: [
    ['Melaporkan temuan itu kepada panitia beserta buktinya.', 'Pelanggaran <b>diproses</b> melalui jalur yang benar, sama seperti peserta lain.'],
    ['Menyarankan sepupu mundur dari lomba dengan alasan pribadi.', 'Masalah selesai diam-diam dan panitia tidak tahu yang sebenarnya.'],
    ['Meminta panitia lain menilai karya tersebut tanpa penjelasan.', 'Anda menghindari penilaian, tetapi menyembunyikan informasi penting.'],
    ['Menunggu ada peserta lain yang mengajukan keberatan resmi.', 'Kewajiban Anda tidak bergantung pada orang lain.'],
    ['Memberi nilai rendah agar karya itu tidak menjadi pemenang.', 'Hasilnya tampak adil, tetapi caranya tidak jujur.']],
    cara: 'Mundur menjawab soal <b>menilai kerabat</b>. Bila kerabat <b>melanggar</b>, jawabannya melaporkan.' },
  kilat: [
    ['Pimpinan meminta penyedia tertentu dimenangkan. Apa pegangan Anda?', ['Kriteria pengadaan yang sudah ditetapkan', 'Pendapat anggota yang paling senior', 'Penyedia yang paling cepat mengirim', 'Permintaan pimpinan secara tertulis'], 'Penilaian tetap <b>objektif</b>.'],
    ['Teladan apa yang tampak dari kisah Widodo Budidarmo?', ['Hukum berlaku juga bagi keluarga sendiri', 'Keluarga pejabat perlu perlindungan khusus', 'Masalah keluarga cukup diselesaikan di rumah', 'Jabatan harus dilepas saat ada masalah'], 'Ia menyerahkan putranya untuk <b>diproses</b>.']] });

F('int-data', {
  materi: [
    ['grafik', 'Hasil yang kurang bagus', '<p>Laporan jujur memuat <b>semua hasil yang relevan</b>, termasuk uji yang gagal dan keterbatasannya.</p><p>Menampilkan rata-rata saja, atau menyimpan data gagal “bila ditanya”, masih menutupi sebagian kenyataan.</p>', null, 'Jujur = <b>lengkap sebelum ditanya</b>.'],
    ['serah', 'Nilai yang bukan milik Anda', '<p>Kerja tim tercatat sebagai karya Anda? Minta <b>penilaiannya diperbaiki</b>, bukan sekadar berterima kasih kepada tim.</p>', null, 'Luruskan di <b>tempat angkanya dipakai</b>.']],
  bedah: { q: 'Tim Anda menguji alat hemat listrik sepuluh kali. Tujuh kali berhasil, tiga kali gagal saat cuaca lembap. Pameran tinggal besok. Sikap yang paling mencerminkan integritas adalah …', o: [
    ['Menampilkan kesepuluh hasil dan menerangkan pengaruh cuaca lembap.', 'Hasil <b>lengkap</b> dan keterbatasannya diketahui pengunjung.'],
    ['Menampilkan tujuh hasil dengan keterangan bahwa pengujian masih berlanjut.', 'Kalimatnya benar, tetapi tiga kegagalan tidak disebut.'],
    ['Menghitung rata-rata penghematan agar penilaian pengunjung lebih objektif.', 'Rata-rata menyembunyikan sebab kegagalan.'],
    ['Menyiapkan data tiga kegagalan untuk diberikan bila ada yang bertanya.', 'Kejujuran tidak menunggu pertanyaan.'],
    ['Mengulang tiga pengujian itu sampai semua hasilnya berhasil.', 'Mengulang sampai berhasil berarti memilih data yang disukai.']],
    cara: 'Bila semua pilihan terdengar jujur, pilih yang <b>paling terbuka sejak awal</b>.' },
  kilat: [
    ['Hasil uji sebagian gagal. Apa yang disajikan?', ['Semua hasil beserta keterbatasannya', 'Hasil yang berhasil saja karena paling meyakinkan', 'Rata-rata seluruh hasil', 'Data gagal bila diminta'], 'Yang relevan disajikan <b>tanpa diminta</b>.'],
    ['Karya tim tercatat sebagai karya Anda dan dipakai untuk promosi. Apa tindakan Anda?', ['Meminta penilaian itu disesuaikan', 'Mengajak tim makan bersama', 'Menunggu tim mengajukan keberatan', 'Menyebut nama tim setelah promosi'], 'Yang keliru adalah <b>penilaiannya</b>, jadi itu yang diperbaiki.']] });

F('int-tanggung', {
  materi: [
    ['amanah', 'Memperbaiki seluruh dampak', '<p>Mengakui kesalahan baru langkah pertama. Langkah berikutnya adalah memperbaiki <b>semua yang terdampak</b>.</p><p>Bila tafsir juri keliru untuk semua peserta, yang dinilai ulang adalah <b>semua karya</b>, bukan milik pengaju sanggahan saja.</p>', null, 'Luas perbaikan = <b>luas dampaknya</b>.'],
    ['jam', 'Janji yang sudah diucapkan', '<p>Ada tawaran lebih menguntungkan? Selesaikan dulu yang sudah disanggupi, sampai ada <b>perubahan yang disepakati</b>.</p>', null, 'Janji berubah hanya lewat <b>kesepakatan</b>.'],
    ['orang', 'Mandiri bukan dibiarkan', '<p>Pemimpin menumbuhkan kemandirian dengan memberi <b>tanggung jawab</b>, <b>ruang memilih cara</b>, dan <b>bimbingan seperlunya</b>.</p>', null, 'Bimbing, <b>jangan ambil alih</b>.']],
  bedah: { q: 'Pengurus koperasi salah memakai rumus bunga untuk seluruh anggota. Baru satu anggota yang memprotes. Sikap yang paling mencerminkan tanggung jawab adalah …', o: [
    ['Menghitung ulang simpanan semua anggota dengan rumus yang benar.', 'Rumusnya salah untuk semua, jadi perbaikannya juga <b>untuk semua</b>.'],
    ['Memperbaiki simpanan anggota yang mengajukan protes hari itu juga.', 'Cepat, tetapi anggota lain masih dirugikan.'],
    ['Menyampaikan permohonan maaf terbuka dalam rapat anggota berikutnya.', 'Maaf penting, tetapi uangnya belum diperbaiki.'],
    ['Meminta pengawas memeriksa apakah protes itu cukup beralasan.', 'Kesalahan sudah diketahui, jadi tidak perlu ditunda.'],
    ['Menghapus perhitungan bunga agar semua anggota diperlakukan sama.', 'Sama rata, tetapi hak anggota ikut hilang.']],
    cara: 'Tanyakan: <b>siapa saja yang terdampak?</b> Jawaban terbaik menjangkau semuanya.' },
  kilat: [
    ['Satu kriteria salah dipakai untuk semua peserta. Siapa yang dinilai ulang?', ['Semua peserta', 'Peserta yang protes', 'Tiga peserta teratas', 'Peserta yang gagal'], 'Dampaknya mengenai <b>semua</b>.'],
    ['Cara pemimpin menumbuhkan kemandirian staf baru adalah …', ['Memberi tugas dan bimbingan seperlunya', 'Menentukan setiap langkah kerjanya', 'Menyelesaikan bagian yang sulit untuknya', 'Membiarkannya tanpa arahan'], 'Bimbingan ada, <b>pengambilalihan tidak</b>.']] });

F('int-lapor', {
  materi: [
    ['perisai', 'Teguh saat ditekan', '<p><b>Yap Thiam Hien</b> adalah advokat pejuang hak asasi manusia. Ia tetap membela orang kecil walau ditekan.</p><p>Meneladaninya berarti <b>melanjutkan tugas berdasarkan bukti</b> dan mencari perlindungan lewat jalur resmi.</p>', null, 'Tetap jalan, <b>dengan bukti dan jalur resmi</b>.'],
    ['palu', 'Diminta mengesahkan yang belum layak', '<p>Syarat belum lengkap? Periksa, <b>tolak mengesahkan</b>, lalu laporkan kekurangannya beserta saran perbaikan.</p><p>“Setuju dengan catatan” tetap berarti menyetujui.</p>', null, 'Belum memenuhi syarat = <b>belum disahkan</b>.']],
  bedah: { q: 'Seorang petugas diminta menyatakan jembatan gantung layak dipakai, padahal uji bebannya belum dilakukan. Penerapan integritas ditunjukkan oleh pernyataan …', p: ['Menandatangani dengan catatan bahwa uji beban menyusul.', 'Memeriksa kondisi dan dokumen jembatan sebelum memberi penilaian.', 'Meminta pelaksana membuat surat jaminan keselamatan.', 'Menolak mengesahkan sebelum uji beban dilakukan.', 'Menyampaikan kekurangan itu apa adanya beserta saran perbaikannya.', 'Mengizinkan pemakaian terbatas selama cuaca baik.'], o: [
    ['2, 4, dan 5', 'Ketiganya memegang <b>syarat</b> dan menyampaikan keadaan sebenarnya.'],
    ['1, 2, dan 5', 'Nomor 1 tetap mengesahkan yang belum diuji.'],
    ['2, 3, dan 4', 'Nomor 3 mengganti pengujian dengan janji.'],
    ['3, 4, dan 6', 'Nomor 3 dan 6 membiarkan orang menanggung risiko.'],
    ['1, 5, dan 6', 'Nomor 1 dan 6 sama-sama mengizinkan sebelum terbukti aman.']],
    cara: 'Soal enam pernyataan: coret dulu yang <b>pasti salah</b>. Dua coretan biasanya cukup untuk menyisakan satu jawaban.' },
  kilat: [
    ['Pendamping warga ditekan agar berhenti. Apa sikap meneladani Yap Thiam Hien?', ['Melanjutkan dengan bukti dan perlindungan resmi', 'Menyerahkan kasus itu kepada lembaga lain yang lebih kuat', 'Menunda sampai keadaan tenang', 'Berunding agar kasus itu dihentikan'], 'Prinsip dijaga, <b>keselamatan juga</b>.'],
    ['Mengapa persetujuan bersyarat untuk bangunan berisiko tetap keliru?', ['Bangunan dipakai sebelum terbukti aman', 'Suratnya tidak memakai bahasa yang resmi', 'Atasan tidak menyukainya', 'Pelaksana harus membayar lagi'], 'Catatan di kertas <b>tidak menghapus bahaya</b>.']] });

F('int-teladan', {
  materi: [
    ['perisai', 'Melepas jabatan demi prinsip', '<p><b>L.N. Palar</b> mundur dari parlemen Belanda pada 1947 karena menolak Agresi Militer I. Ia lalu membela Indonesia di PBB.</p><p><b>Frans Kaisiepo</b> menolak menjadi ketua delegasi Papua ke KMB 1949 karena tidak mau didikte Belanda.</p>', null, 'Palar <b>melepas</b>, Kaisiepo <b>menolak</b>. Keduanya memilih prinsip.'],
    ['uang', 'Harta untuk negara', '<p><b>Sultan Syarif Kasim II</b> dari Siak menyerahkan kekuasaan dan <b>13 juta gulden</b> untuk Republik.</p>', null, 'Siak → <b>Syarif Kasim</b> → sumbangan 13 juta gulden.'],
    ['rahasia', 'Rahasia negara di rumah sendiri', '<p>Saat nilai uang dipotong pada 1950, <b>Hatta</b> tidak memberi tahu istrinya. Tabungan istrinya untuk membeli mesin jahit ikut berkurang.</p>', 'hatta', 'Sepatu Bally: <b>sederhana</b>. Mesin jahit: <b>menjaga rahasia jabatan</b>.'],
    ['toko', 'Pekerjaan jujur sesudah menjabat', '<p><b>Saifuddin Zuhri</b>, mantan Menteri Agama, berjualan beras di Pasar Glodok untuk menafkahi keluarganya.</p>', null, 'Bekas menteri, <b>tanpa gengsi</b>.'],
    ['kapal', 'Sultan Hasanuddin', '<p>Raja Gowa ini menentang <b>monopoli VOC</b> demi kebebasan berdagang.</p><p>Penerapannya kini: menolak kontrak yang mengikat rakyat kecil, walau ditawari imbalan.</p>', null, 'Hasanuddin = <b>antimonopoli</b>.']],
  bedah: { q: 'Seorang peneliti ditawari jabatan ketua lembaga asalkan mendukung data yang ia ketahui keliru. Ia ingin meneladani Frans Kaisiepo. Sikapnya yang paling tepat adalah …', o: [
    ['Menolak jabatan itu dan tetap menyampaikan data yang benar.', 'Kaisiepo <b>melepas kesempatan</b> karena tidak mau didikte.'],
    ['Menerima jabatan itu untuk memperbaiki lembaga dari dalam.', 'Terdengar baik, tetapi syaratnya sudah melanggar prinsip.'],
    ['Meminta waktu untuk meninjau kembali data yang dipersoalkan.', 'Ia sudah tahu datanya keliru, jadi ini hanya menunda.'],
    ['Mengusulkan orang lain yang lebih cocok memegang jabatan itu.', 'Masalahnya bukan siapa orangnya, melainkan syaratnya.'],
    ['Menerima jabatan itu dengan perjanjian bahwa datanya dirahasiakan.', 'Kekeliruan justru ditutupi.']],
    cara: 'Soal tokoh: sebutkan dulu <b>nilai dari kisahnya</b>, lalu cari pilihan dengan nilai yang sama.' },
  kilat: [
    ['Siapa yang mundur dari parlemen Belanda karena Agresi Militer I?', ['L.N. Palar', 'Frans Kaisiepo', 'Syarif Kasim II', 'Saifuddin Zuhri'], '<b>Palar</b> lalu berjuang di PBB.'],
    ['Nilai apa yang tampak saat Hatta merahasiakan pemotongan nilai uang dari istrinya?', ['Menjaga rahasia jabatan', 'Hidup sederhana', 'Menolak hadiah', 'Berani melawan penjajah'], 'Keluarganya <b>ikut rugi</b>, rahasianya tetap terjaga.'],
    ['Apa yang diserahkan Sultan Syarif Kasim II kepada Republik?', ['Kekuasaan dan sebagian besar hartanya', 'Armada kapal perang dan seluruh awaknya', 'Naskah proklamasi', 'Gedung tempat KMB'], 'Termasuk <b>13 juta gulden</b>.']] });

/* ---------- Museum Kebangsaan: Nasionalisme ---------- */
F('nas-identitas', {
  materi: [
    ['budaya', 'Berinovasi tanpa kehilangan asal', '<p>Makanan daerah boleh dikemas modern, tetapi <b>nama dan identitas daerahnya</b> tetap dipertahankan.</p><p>Mencantumkan asal dengan huruf kecil sementara namanya diganti belum cukup.</p>', null, 'Kemasan boleh baru, <b>nama tetap asli</b>.'],
    ['bicara', 'Pasal penting UU 24/2009', '<p>UU ini mengatur <b>bendera, bahasa, lambang negara, dan lagu kebangsaan</b>.</p><p>Bahasa Indonesia wajib dipakai antara lain dalam peraturan, dokumen resmi, pidato resmi, dan nama bangunan milik warga atau badan hukum Indonesia.</p>', null, 'Papan nama gedung pun <b>berbahasa Indonesia</b>.']],
  bedah: { q: 'Sebuah kafe mengganti nama “wedang uwuh” menjadi “Royal Herbal Tea” supaya laku. Asal minuman itu tidak lagi dikenal pembeli. Sikap yang menjaga identitas tanpa menghambat usaha adalah …', o: [
    ['Memakai nama aslinya dalam kemasan modern yang menceritakan asalnya.', 'Usaha tetap menarik dan <b>identitas asal terjaga</b>.'],
    ['Menyajikannya hanya dengan cara tradisional yang berlaku di daerah asalnya.', 'Identitas terjaga, tetapi usaha terhambat.'],
    ['Memakai nama asing dan menyebut bahan lokalnya di daftar menu.', 'Bahan disebut, tetapi nama dan asalnya hilang.'],
    ['Mengutamakan minuman daerah yang sudah terkenal di kota besar.', 'Minuman yang kurang dikenal makin terlupakan.'],
    ['Melarang kafe memakai istilah asing untuk semua sajiannya.', 'Terlalu luas dan tidak menyelesaikan soal asal minuman.']],
    cara: 'Ada kata “tanpa menghambat”? Jawaban harus memenuhi <b>dua syarat sekaligus</b>.' },
  kilat: [
    ['Undang-undang mana yang mengatur bendera, bahasa, lambang negara, dan lagu kebangsaan?', ['UU 24/2009', 'UU 5/2017', 'UU 23/2019', 'UU 7/2012'], '<b>24/2009</b>: keempat simbol negara.'],
    ['Kuliner daerah dikemas untuk pasar modern. Apa yang harus tetap ada?', ['Nama dan identitas daerahnya', 'Peralatan masak tradisional', 'Harga yang sama seperti dulu', 'Nama asing yang mudah diingat'], 'Bentuk boleh berubah, <b>asalnya tetap dikenal</b>.']] });

F('nas-cinta', {
  materi: [
    ['bicara', 'Mengkritik juga bisa cinta', '<p>Kritik adalah wujud cinta tanah air bila lahir dari <b>rasa ikut bertanggung jawab</b> dan ditujukan untuk kemajuan bangsa.</p><p>Membela secara buta atau menutupi kekurangan bukan nasionalisme.</p>', null, '<b>Periksa, akui, perbaiki</b>.'],
    ['toko', 'Produk lokal: lihat pembuatnya', '<p>Mendukung produksi dalam negeri tidak hanya melihat asal merek. Lihat juga apakah produknya <b>dibuat di Indonesia</b> dan <b>menyerap tenaga kerja Indonesia</b>.</p><p>Bila mutunya kurang, beri masukan lalu dukung setelah diperbaiki.</p>', null, 'Tanya <b>“dibuat di mana?”</b>'],
    ['tanaman', 'Alam sebagai warisan', '<p>Kawasan mangrove yang pulih dijaga <b>bersama warga pesisir</b>, bukan ditutup total dan bukan diserahkan kepada wisata.</p>', null, 'Lestari <b>dan</b> warga tetap terlibat.']],
  bedah: { q: 'Turis asing mengunggah video sampah di sebuah pantai Indonesia. Banyak warganet menyerang akunnya demi “membela nama bangsa”. Kelemahan mendasar sikap warganet itu adalah …', o: [
    ['Kehormatan bangsa dibela tanpa memperbaiki kekurangan yang benar terjadi.', 'Cinta tanah air berarti <b>ikut bertanggung jawab</b> atas perbaikannya.'],
    ['Pembelaan dilakukan melalui media sosial, bukan melalui pernyataan resmi pemerintah.', 'Salurannya bukan inti persoalan.'],
    ['Warga asing dianggap berhak menilai keadaan di Indonesia.', 'Justru warganet menolak penilaian itu, dan kritik boleh datang dari siapa pun.'],
    ['Prestasi pariwisata Indonesia belum ditampilkan sebagai jawaban.', 'Memamerkan prestasi hanya mengalihkan pembicaraan.'],
    ['Pengunggah tidak lebih dulu meminta izin pengelola pantai.', 'Izin merekam tidak mengubah kenyataan soal sampah.']],
    cara: 'Bedakan <b>membela nama</b> dengan <b>memperbaiki keadaan</b>. Soal seperti ini selalu memilih yang kedua.' },
  kilat: [
    ['Kapan kritik terhadap bangsa sendiri mencerminkan cinta tanah air?', ['Saat lahir dari rasa ikut bertanggung jawab', 'Saat mendapat banyak dukungan dari warganet', 'Saat disampaikan kepada media asing', 'Saat tidak menyebut kekurangan'], 'Yang dilihat adalah <b>dasar dan tujuannya</b>.'],
    ['Merek asing, tetapi dibuat pekerja Indonesia di Karawang. Bagaimana menilainya?', ['Turut mendukung produksi dalam negeri', 'Harus ditolak karena mereknya bukan milik kita', 'Sama dengan barang impor', 'Hanya baik bila harganya murah'], 'Lihat <b>tempat produksi dan tenaga kerjanya</b>.']] });

F('nas-sejarah', {
  materi: [
    ['orang', 'Dari dagang ke gerakan rakyat', '<p>Sarekat Islam berawal dari perkumpulan <b>pedagang batik</b>, lalu terbuka bagi banyak lapisan. Karena itulah dukungannya meluas.</p>', 'tjokro', 'Perjuangan meluas bila <b>aspirasinya bukan milik satu golongan</b>.'],
    ['dunia', 'Mandiri, tetapi tidak sendirian', '<p><b>Perhimpunan Indonesia</b> berjuang dengan kekuatan sendiri dan juga mencari dukungan dunia.</p><p>Mandiri berarti <b>arah dan tujuannya ditentukan sendiri</b>, walau ada dukungan luar.</p>', 'perhimpunan', 'Bantuan boleh dari luar, <b>kemudi tetap kita pegang</b>.'],
    ['satu', 'Kongres I ke Kongres II', '<p>Kongres 1926 belum mampu melebur organisasi kedaerahan. Kongres 1928 melahirkan <b>cita-cita yang sama</b>, walau organisasinya belum satu.</p>', 'ikrar', 'Yang menyatu lebih dulu adalah <b>cita-citanya</b>.'],
    ['buku', 'Berjuang lewat pers', '<p><b>Rohana Kudus</b> mendirikan surat kabar perempuan <b>Soenting Melajoe</b> pada 1912 di Sumatra Barat.</p><p><b>A.M. Sangadji</b> dari Maluku bergerak lewat Sarekat Islam dan pendidikan rakyat, walau diawasi penjajah.</p>', null, 'Rohana: <b>pena</b>. Sangadji: <b>pidato dan sekolah</b>.'],
    ['palu', 'Dua keputusan pada 18 Agustus', '<p>PPKI mengesahkan <b>UUD 1945</b> dan memilih <b>Presiden dan Wakil Presiden</b> pada hari yang sama.</p><p>Maknanya: kepemimpinan negara berjalan <b>di dalam hukum dasar</b>.</p>', 'ppki', 'Pemimpin ada, <b>aturannya juga ada</b>.']],
  bedah: { q: 'Forum pemuda dari enam pulau hendak mengajukan satu tuntutan tentang internet sekolah. Tiap delegasi meminta daerahnya disebut pertama. Penerapan semangat Kongres Pemuda II adalah …', o: [
    ['Merumuskan tuntutan dari kebutuhan yang dialami bersama di enam pulau.', 'Kongres 1928 mendahulukan <b>cita-cita bersama</b> di atas daerah.'],
    ['Mencantumkan semua tuntutan daerah tanpa mengubah satu pun usulan delegasi.', 'Semua terwakili, tetapi belum ada tujuan bersama.'],
    ['Memilih urutan daerah melalui pemungutan suara seluruh delegasi.', 'Yang diselesaikan hanya urutan, bukan kepentingannya.'],
    ['Membagi forum menjadi enam kelompok sesuai pulau masing-masing.', 'Kembali ke perjuangan kedaerahan.'],
    ['Menunjuk delegasi terbesar sebagai penyusun tuntutan nasional.', 'Yang kecil kehilangan suara.']],
    cara: 'Teladan peristiwa: ubah dulu ceritanya menjadi satu kalimat, misalnya “<b>bersama di atas daerah</b>”.' },
  kilat: [
    ['Apa surat kabar perempuan yang didirikan Rohana Kudus?', ['Soenting Melajoe', 'Medan Prijaji', 'De Expres', 'Oetoesan Hindia'], '<b>Soenting Melajoe</b>, 1912.'],
    ['Apa arti kemandirian bagi Perhimpunan Indonesia?', ['Menentukan sendiri tujuan perjuangannya', 'Menolak semua dukungan luar negeri', 'Berjuang tanpa organisasi', 'Menunggu janji pemerintah Belanda'], 'Dukungan boleh ada, <b>arah tetap sendiri</b>.'],
    ['Apa makna UUD dan Presiden ditetapkan pada hari yang sama, 18 Agustus 1945?', ['Kepemimpinan berjalan di dalam hukum dasar', 'Presiden berkedudukan lebih tinggi daripada UUD', 'Kekuasaan Jepang diperpanjang', 'Pemilu sudah selesai digelar'], 'Kekuasaan <b>dibingkai hukum</b>.']] });

F('nas-global', {
  materi: [
    ['orang', 'Diaspora dan pemain naturalisasi', '<p>Pengabdian diukur dari <b>sumbangan nyata</b>, bukan dari tempat tinggal. Ilmuwan di luar negeri bisa membantu riset dalam negeri.</p><p>WNI hasil naturalisasi dinilai dari <b>tanggung jawab dan komitmennya</b>, bukan dari latar budayanya.</p>', null, 'Lihat <b>kontribusi</b>, bukan alamat atau logat.'],
    ['grafik', 'Ukuran keberhasilan', '<p>Jumlah pasukan, spanduk, dan sosialisasi adalah <b>kegiatan</b>. Keberhasilan dilihat dari <b>manfaatnya</b>: warga lebih aman, UMKM lebih laku.</p>', null, 'Kegiatan itu <b>usaha</b>. Manfaat itu <b>hasil</b>.'],
    ['kapal', 'Warga Indonesia di luar negeri', '<p>WNI korban perdagangan orang tetap <b>berhak dilindungi</b>, walau berangkat tidak lewat jalur resmi.</p>', null, 'Selamatkan dulu, <b>luruskan kabar</b> bersamaan.']],
  bedah: { q: 'Pemerintah membuka pameran kopi Indonesia di sepuluh negara. Ukuran keberhasilan yang paling mencerminkan manfaat bagi bangsa ditunjukkan oleh pernyataan …', p: ['Bertambahnya petani kopi yang mendapat pembeli tetap.', 'Bertambahnya jumlah brosur yang dibagikan.', 'Naiknya harga jual kopi di tingkat petani.', 'Bertambahnya negara tempat pameran.', 'Meningkatnya nilai ekspor kopi Indonesia.', 'Bertambahnya petugas yang dikirim ke pameran.'], o: [
    ['1, 3, dan 5', 'Ketiganya adalah <b>hasil</b> yang dirasakan petani dan negara.'],
    ['1, 2, dan 5', 'Nomor 2 hanya jumlah kegiatan.'],
    ['2, 4, dan 6', 'Semuanya usaha, belum tentu ada manfaatnya.'],
    ['3, 4, dan 5', 'Nomor 4 memperluas kegiatan, bukan membuktikan hasil.'],
    ['1, 5, dan 6', 'Nomor 6 menambah petugas, bukan manfaat.']],
    cara: 'Pada soal “ukuran keberhasilan”, pisahkan <b>usaha</b> dari <b>hasil</b>.' },
  kilat: [
    ['Apa ukuran terbaik keberhasilan pasukan perdamaian Indonesia?', ['Warga di wilayah tugas lebih aman', 'Jumlah prajurit yang dikirim', 'Banyaknya negara yang memuji', 'Lamanya masa penugasan'], 'Yang diukur <b>manfaatnya</b>.'],
    ['Dasar tepat untuk menilai pemain naturalisasi adalah …', ['Tanggung jawabnya membela Indonesia', 'Kelancarannya berbahasa daerah', 'Negara tempat ia dibesarkan', 'Kesamaan budayanya dengan suporter'], 'Ia sudah <b>warga negara Indonesia</b>.']] });

F('nas-persatuan', {
  materi: [
    ['viral', 'Media sosial bisa dua arah', '<p>Media sosial dapat menggalang solidaritas, dapat pula memecah belah. Yang menentukan adalah <b>kepentingan yang dibawa penggunanya</b>.</p>', null, 'Alatnya sama, <b>tujuannya</b> yang membedakan.'],
    ['jalur', 'Aturan yang adil saat rebutan', '<p>Saat BBM langka, warga luar daerah tidak boleh ditaruh di belakang. Kedua pihak <b>menyepakati aturan antrean</b> yang mempertimbangkan kepentingan bersama.</p>', null, 'Sila ketiga: selesaikan <b>hubungannya</b>, bukan antreannya saja.'],
    ['satu', 'Kompromi Piagam Jakarta', '<p>Pada 18 Agustus 1945, para tokoh mengubah satu rumusan agar semua golongan tetap bersatu.</p><p>Teladannya: <b>menampung keberatan</b> tanpa meninggalkan kepentingan bangsa.</p>', 'piagam', 'Mengalah <b>demi utuh</b>, bukan karena kalah.']],
  bedah: { q: 'Dua kampung berebut air irigasi saat kemarau. Kampung A meminta air dialirkan kepadanya lebih dulu karena salurannya dibangun oleh leluhur mereka. Penerapan sila ketiga yang paling tepat adalah …', o: [
    ['Menyusun giliran air bersama berdasarkan kebutuhan sawah kedua kampung.', 'Kepentingan <b>kedua pihak</b> bertemu dalam satu aturan.'],
    ['Menghormati hak Kampung A karena jasanya dalam membangun saluran.', 'Jasa dihargai, tetapi Kampung B ditinggalkan.'],
    ['Meminta petugas menjaga pintu air agar tidak terjadi perkelahian.', 'Keributan dicegah, sebabnya masih ada.'],
    ['Mengimbau kedua kampung agar menghemat air selama kemarau.', 'Baik, tetapi tidak menjawab perebutan.'],
    ['Menggali sumur baru khusus bagi warga Kampung B.', 'Masalah air berkurang, hubungan keduanya tetap terpisah.']],
    cara: 'Untuk persatuan, cari pilihan yang membuat <b>kedua pihak duduk dalam satu kesepakatan</b>.' },
  kilat: [
    ['Apa yang menentukan pengaruh media sosial terhadap persatuan?', ['Kepentingan yang dibawa penggunanya', 'Jumlah pengguna yang aktif setiap hari', 'Kecepatan internetnya', 'Nama aplikasinya'], 'Alat yang sama bisa <b>merekatkan atau memecah</b>.'],
    ['Teladan apa yang tampak dari perubahan rumusan Piagam Jakarta?', ['Menampung keberatan demi keutuhan bangsa', 'Mengikuti kelompok yang paling banyak', 'Menunda keputusan sampai semua lelah', 'Menghapus dasar negara'], 'Perbedaan diselesaikan <b>demi persatuan</b>.']] });

/* ---------- Pos Siaga: Bela Negara ---------- */
F('bn-nilai', {
  materi: [
    ['uang', 'Mengapa pajak termasuk bela negara?', '<p>Pajak memberi negara <b>kemampuan untuk bertahan dan terus berjalan</b>.</p><p>Jawaban “patuh aturan” benar, tetapi belum menyentuh inti bela negara.</p>', null, 'Bela negara = <b>negara tetap kuat</b>.'],
    ['tanaman', 'Mengapa petani muda termasuk bela negara?', '<p>Produksi pangan yang berkelanjutan memperkuat <b>ketahanan nasional</b>, bukan sekadar pendapatan petaninya.</p>', null, 'Cari kata <b>ketahanan</b>, bukan keuntungan.'],
    ['nilai', 'Kembangkan diri untuk siapa?', '<p>Prestasi pribadi menjadi bela negara bila kemampuannya dipakai untuk <b>menjawab kebutuhan bangsa</b>.</p>', null, 'Mampu <b>untuk bangsa</b>.']],
  bedah: { q: 'Sejumlah siswa SMK merawat jaringan listrik tenaga surya di pulau kecil. Kegiatan itu mencerminkan nilai bela negara terutama karena …', o: [
    ['Kebutuhan dasar pulau terpenuhi tanpa bergantung pada pasokan luar.', 'Ada kaitan langsung dengan <b>ketahanan</b> wilayah.'],
    ['Para siswa memperoleh pengalaman kerja sebelum lulus sekolah.', 'Manfaatnya pribadi.'],
    ['Biaya listrik di pulau itu menjadi lebih murah daripada di kota besar.', 'Ini keuntungan ekonomi, belum tentu benar pula.'],
    ['Teknologi surya sedang banyak dikembangkan di berbagai negara.', 'Mengikuti perkembangan bukan inti bela negara.'],
    ['Kegiatan itu dilaksanakan sesuai jadwal praktik dari sekolah.', 'Kepatuhan pada jadwal tidak menjelaskan nilai bela negaranya.']],
    cara: '“Mencerminkan bela negara <b>karena</b> …” Jawabannya harus sampai pada <b>keselamatan atau ketahanan bangsa</b>.' },
  kilat: [
    ['Alasan paling mendasar pajak termasuk bela negara adalah …', ['Menguatkan kemampuan negara untuk bertahan', 'Menghindarkan warga dari denda dan hukuman', 'Mencatat jumlah penduduk', 'Membuat harga barang turun'], 'Intinya <b>ketahanan negara</b>.'],
    ['Kapan prestasi seorang pemuda menjadi wujud bela negara?', ['Saat menjawab kebutuhan bangsa', 'Saat memenangi lomba luar negeri', 'Saat menambah penghasilannya', 'Saat namanya terkenal'], 'Kemampuan itu <b>dipakai untuk bangsa</b>.']] });

F('bn-peran', {
  materi: [
    ['jalur', 'Bantu dari tempat aman', '<p>Saat banjir, warga bisa mengamati jalur dari <b>lokasi aman</b> lalu melapor kepada petugas. Itu wujud kemampuan awal bela negara.</p>', null, 'Lihat, catat, <b>laporkan</b>.'],
    ['uang', 'Mengawasi tanpa menghambat', '<p>Dana bencana diduga dikorupsi? Penyaluran bantuan <b>tetap berjalan</b>, pembeliannya <b>diawasi</b>.</p><p>Menghentikan semuanya justru menghukum korban.</p>', null, '<b>Awasi, jangan hentikan</b>.'],
    ['tanaman', 'Menyelesaikan sebabnya', '<p>Pulau rawan kekurangan pangan? Kembangkan <b>pangan lokal yang beragam</b>. Pompa air mati karena listrik? Siapkan <b>energi cadangan</b> bersama pengelola.</p>', null, 'Cari tindakan yang mengurangi <b>ketergantungan</b>.']],
  bedah: { q: 'Longsor menutup jalan ke dusun. Tim penolong belum mengetahui jalur yang aman. Anda pemilik pesawat nirawak kecil dan berada di luar zona bahaya. Peran yang paling tepat adalah …', o: [
    ['Menawarkan rekaman jalur kepada posko, lalu terbang sesuai arahannya.', 'Kemampuan dipakai, <b>koordinasi dan keselamatan</b> terjaga.'],
    ['Menyiarkan langsung keadaan dusun agar banyak orang membantu.', 'Kerumunan dapat menghambat tim penolong.'],
    ['Masuk ke dusun lebih dulu untuk memastikan keadaan warga.', 'Berani, tetapi menambah calon korban.'],
    ['Mengumpulkan donasi daring sebelum menghubungi posko.', 'Berguna, tetapi kebutuhan mendesaknya adalah informasi jalur.'],
    ['Menunggu permintaan resmi karena tugas itu milik petugas.', 'Kemampuan yang dibutuhkan jadi tidak terpakai.']],
    cara: 'Cocokkan tindakan dengan <b>kebutuhan yang disebut dalam soal</b>, lalu pastikan aman dan terkoordinasi.' },
  kilat: [
    ['Dana bencana sedang diusut. Apa sikap yang tepat terhadap bantuan korban?', ['Tetap disalurkan dengan pengawasan', 'Dihentikan sampai kasus selesai', 'Diserahkan tanpa dicatat', 'Dialihkan ke daerah lain'], 'Korban <b>tidak menanggung</b> kesalahan pelaku.'],
    ['Warga melihat jalur evakuasi terputus. Apa peran yang aman?', ['Mengamati dari jauh dan melapor', 'Menyeberang untuk memeriksa', 'Mengajak warga menonton', 'Memindahkan rambu petugas'], 'Informasi Anda berguna, <b>keselamatan tetap dijaga</b>.']] });

F('bn-ancaman', {
  materi: [
    ['suara', 'Penipuan dengan suara tiruan AI', '<p>Ada rekaman suara “petugas” meminta data? <b>Periksa lewat saluran resmi</b>, ingatkan warga, dan <b>adukan ke kanal resmi</b>.</p><p>Jangan menelepon nomor di dalam pesan itu, dan jangan meneruskannya.</p>', null, 'Nomor di pesan penipu <b>juga milik penipu</b>.'],
    ['api', 'Angka turun belum berarti aman', '<p>Titik panas berkurang? Patroli disesuaikan menurut <b>risiko tiap wilayah</b>, bukan dikurangi merata.</p>', null, 'Rata-rata turun, <b>satu titik bisa tetap gawat</b>.'],
    ['kapal', 'Ancaman terhadap kekayaan alam', '<p>Penyelundupan mineral adalah ancaman nonmiliter. <b>Asal dan izinnya</b> dipastikan lebih dulu, baru ekspor diproses.</p>', null, '<b>Sah dulu</b>, cepat kemudian.'],
    ['rantai', 'Teknologi murah yang mengikat', '<p>Tawaran murah dari luar perlu disertai <b>alih keterampilan</b> agar tenaga setempat mampu mengelolanya.</p>', null, 'Murah hari ini, <b>mandiri</b> esok hari.']],
  bedah: { q: 'Kasus demam berdarah di sebuah kota turun separuh. Wali kota diminta menghentikan pemantauan jentik di semua kelurahan. Pertimbangan yang paling tepat adalah …', o: [
    ['Memeriksa risiko tiap kelurahan sebelum mengurangi pemantauan.', 'Penurunan rata-rata <b>belum menjelaskan</b> keadaan tiap wilayah.'],
    ['Menghentikan pemantauan agar anggarannya dipakai untuk pengobatan.', 'Kasus bisa naik lagi bila pencegahannya hilang.'],
    ['Mempertahankan jumlah pemantauan yang sama di semua kelurahan.', 'Aman, tetapi mengabaikan perubahan keadaan.'],
    ['Mengurangi pemantauan separuh sesuai penurunan jumlah kasus.', 'Hitungannya rapi, tetapi risikonya tidak merata.'],
    ['Menyerahkan pemantauan kepada warga yang pernah terkena penyakit.', 'Tanggung jawab dipindahkan tanpa dasar risiko.']],
    cara: 'Ada kata “semua” atau “merata”? Curigai. Biasanya jawabannya <b>menurut risiko tiap tempat</b>.' },
  kilat: [
    ['Rekaman suara petugas meminta NIK lewat pesan. Ke mana memastikannya?', ['Saluran resmi instansi itu', 'Nomor yang ada di pesan', 'Grup warga terbanyak', 'Pengirim pesan pertama'], 'Nomor di pesan <b>bukan bukti</b>.'],
    ['Penyelundupan mineral strategis termasuk ancaman apa?', ['Nonmiliter di bidang ekonomi', 'Militer dari negara lain', 'Bencana alam', 'Gangguan lalu lintas'], 'Yang diserang adalah <b>kekayaan nasional</b>.']] });

F('bn-sejarah', {
  materi: [
    ['lambang', 'Sri Sultan Hamengku Buwono IX', '<p>Saat Belanda menduduki Yogyakarta, ia menolak tawaran kekuasaan atas Jawa dan Madura. Ia tetap membantu Republik.</p><p>Maknanya: <b>negara yang berdaulat</b> lebih penting daripada kekuasaan pribadi.</p>', 'yogya', 'Ditawari <b>lebih besar</b>, memilih <b>Republik</b>.'],
    ['kapal', 'John Lie, penembus blokade', '<p>Dengan kapal <b>The Outlaw</b>, ia menembus blokade laut Belanda untuk membawa hasil bumi dan perlengkapan bagi Republik.</p>', null, 'Bukan hanya senjata: <b>jalur ekonomi</b> juga dibela.'],
    ['suara', 'Radio Rimba Raya', '<p>Saat Yogyakarta diduduki, siaran dari <b>Aceh</b> ini memberi tahu dunia bahwa Republik masih ada.</p>', null, '<b>Suara</b> pun menjadi senjata.'],
    ['dunia', 'Seulawah RI-001', '<p>Pesawat Dakota yang dibeli dari <b>sumbangan rakyat Aceh</b>. Seulawah menjadi cikal bakal penerbangan Indonesia.</p>', null, 'Seulawah = <b>patungan rakyat Aceh</b>.']],
  bedah: { q: 'Seorang siswa berkata, “Radio Rimba Raya tidak termasuk bela negara karena penyiarnya tidak bertempur.” Kelemahan paling mendasar pernyataan itu adalah …', o: [
    ['Perjuangan dipersempit menjadi pertempuran bersenjata saja.', 'Mempertahankan pengakuan dunia <b>juga perjuangan</b>.'],
    ['Lokasi pemancar radio itu tidak disebutkan secara lengkap.', 'Kurang lengkap, tetapi bukan kesalahan pokoknya.'],
    ['Semua penyiar radio pada masa itu sebenarnya adalah tentara.', 'Tidak ada dasarnya dan tetap menganggap hanya tentara yang membela negara.'],
    ['Siaran radio dianggap lebih penting daripada perang gerilya.', 'Siswa itu justru merendahkan siaran.'],
    ['Peristiwa itu terjadi di luar ibu kota negara.', 'Tempat tidak menentukan nilai perjuangan.']],
    cara: 'Bila ada pernyataan yang <b>mempersempit</b> arti, kelemahannya adalah penyempitan itu.' },
  kilat: [
    ['Apa makna penolakan Sultan HB IX terhadap tawaran Belanda?', ['Kedaulatan negara di atas kekuasaan pribadi', 'Yogyakarta ingin menjadi negara yang berdiri sendiri', 'Tawarannya masih terlalu kecil', 'Ia ingin menjadi presiden'], 'Ia tetap <b>membantu Republik</b>.'],
    ['Apa jasa John Lie pada masa revolusi?', ['Menembus blokade laut Belanda', 'Memimpin PDRI di Halaban', 'Menyiarkan radio dari Aceh', 'Memimpin perundingan Renville'], 'Kapalnya bernama <b>The Outlaw</b>.'],
    ['Dari mana dana pembelian pesawat Seulawah RI-001?', ['Sumbangan rakyat Aceh', 'Pinjaman Belanda', 'Hadiah Amerika Serikat', 'Penjualan kapal perang'], 'Bukti <b>rela berkorban</b> rakyat biasa.']] });

/* ---------- Gedung Konstitusi: Pilar Negara ---------- */
F('pil-pancasila', {
  materi: [
    ['orang', 'Sila 2 atau sila 5?', '<p>Pasien miskin <b>dipermalukan</b>, padahal obatnya sama: melanggar <b>sila 2</b>, martabat.</p><p>Pasien miskin <b>diberi obat lebih sedikit</b>: melanggar <b>sila 5</b>, pembagian.</p>', null, 'Dihina = <b>sila 2</b>. Dibedakan jatahnya = <b>sila 5</b>.'],
    ['timbang', 'Adil tidak selalu sama rata', '<p>Subsidi, sewa kios, dan pembinaan disesuaikan dengan <b>kebutuhan dan kemampuan</b>. Seleksi terbuka pun bisa tidak adil bila ukurannya hanya menguntungkan yang sudah mapan.</p>', null, 'Tanya: <b>siapa yang selalu kalah dengan aturan ini?</b>'],
    ['banteng', 'Musyawarah bukan hitung suara', '<p>Sila 4 menuntut usul berbeda <b>benar-benar dipertimbangkan</b>. Suara terbanyak perlu dibahas lagi bila membahayakan sebagian warga.</p>', null, '<b>Hikmat</b>: suara kecil ikut didengar.'],
    ['nilai', 'Membantu tanpa mengambil alih', '<p>Lansia ingin mengisi formulir sendiri? <b>Jelaskan dan beri waktu</b>. Menghormati kemampuan orang adalah sila 2.</p>', null, 'Tolong <b>secukupnya</b>.']],
  bedah: { q: 'Beasiswa daerah diberikan lewat lomba terbuka: siapa memiliki piagam terbanyak, dia menang. Pemenangnya selalu siswa sekolah kota. Menurut sila kelima, kelemahan mendasar aturan itu adalah …', o: [
    ['Ukurannya menguntungkan siswa yang sejak awal memiliki lebih banyak kesempatan.', 'Terbuka, tetapi <b>titik mulainya tidak sama</b>.'],
    ['Pemenangnya ditentukan oleh angka, bukan melalui musyawarah antara warga dan panitia.', 'Ini soal sila keempat, bukan inti masalahnya.'],
    ['Siswa kota seharusnya tidak boleh menerima beasiswa daerah.', 'Melarang satu kelompok menimbulkan ketidakadilan baru.'],
    ['Jumlah piagam sulit diperiksa oleh panitia beasiswa.', 'Ini kendala teknis.'],
    ['Lomba membuat siswa saling bersaing satu sama lain.', 'Persaingan boleh saja selama kesempatannya adil.']],
    cara: 'Baca dulu <b>sila yang disebut</b>. Pilihan yang benar untuk sila lain adalah jebakan.' },
  kilat: [
    ['Petugas melayani sesuai kebutuhan, tetapi menghina pasien miskin. Sila mana yang paling dilanggar?', ['Sila kedua', 'Sila kelima', 'Sila ketiga', 'Sila keempat'], 'Yang dilukai adalah <b>martabatnya</b>.'],
    ['Pilihan mayoritas ternyata menutup jalur ambulans. Apa sikap menurut sila keempat?', ['Membahasnya lagi dengan warga terdampak', 'Menjalankannya karena suara terbanyak', 'Menyerahkannya kepada ketua', 'Mengulang pemungutan suara saja'], 'Hikmat berarti <b>mempertimbangkan dampaknya</b>.'],
    ['Panitia hanya mengakui kerja fisik dalam kerja bakti. Siapa yang dirugikan?', ['Warga yang kemampuannya berbeda', 'Warga yang datang terlambat', 'Panitia itu sendiri', 'Warga yang memiliki alat'], 'Mendata alat juga <b>sumbangan</b>.']] });

F('pil-uud', {
  materi: [
    ['suara', 'Pasal 28E dan 28F', '<p><b>28E ayat (3)</b>: bebas <b>berserikat, berkumpul, berpendapat</b>.</p><p><b>28F</b>: hak <b>mencari, mengolah, dan menyampaikan informasi</b>.</p>', null, '28<b>E</b> = <b>e</b>kspresi. 28<b>F</b> = in<b>f</b>ormasi.'],
    ['rahasia', 'Pasal 28G dan 28H', '<p><b>28G ayat (1)</b>: perlindungan diri dan <b>rasa aman</b>. Penyadapan tanpa dasar hukum melanggarnya.</p><p><b>28H ayat (1)</b>: hidup sejahtera dan <b>lingkungan yang baik dan sehat</b>.</p>', null, '28<b>G</b> = jaga diri. 28<b>H</b> = <b>h</b>idup sehat.'],
    ['uang', 'Kerja, sekolah, dan alam', '<p><b>28D ayat (2)</b>: imbalan yang adil dan layak dalam hubungan kerja.</p><p><b>31 ayat (2)</b>: pendidikan dasar wajib diikuti, pemerintah <b>wajib membiayai</b>.</p><p><b>33 ayat (3)</b>: kekayaan alam untuk kemakmuran rakyat. <b>33 ayat (4)</b>: ekonomi berkelanjutan dan berwawasan lingkungan.</p>', null, 'Upah <b>28D</b>, sekolah <b>31</b>, alam <b>33</b>.'],
    ['palu', 'Hak boleh dibatasi?', '<p>Boleh, tetapi harus dengan <b>undang-undang</b>, menurut <b>Pasal 28J ayat (2)</b>. Bukan dengan alasan “demi keamanan” saja.</p>', null, 'Batasnya <b>hukum</b>, bukan perasaan petugas.']],
  bedah: { q: 'Pabrik kertas terbukti mencemari sungai. Pemiliknya menawarkan uang ganti rugi kepada warga asalkan kasusnya selesai. Menurut Pasal 33 ayat (4) dan 28H ayat (1), kebijakan yang tepat adalah …', o: [
    ['Memberi sanksi menurut hukum dan mewajibkan pemulihan sungai.', 'Hukum ditegakkan dan <b>lingkungannya dipulihkan</b>.'],
    ['Menerima ganti rugi karena warga yang dirugikan sudah setuju.', 'Uang tidak memulihkan sungai dan tidak menghapus pelanggaran.'],
    ['Menutup semua pabrik kertas di sepanjang sungai itu.', 'Yang tidak bersalah ikut dihukum.'],
    ['Membatasi jam kerja pabrik sampai air sungai tampak jernih.', 'Belum ada pertanggungjawaban hukum.'],
    ['Memberi pabrik kesempatan memperbaiki diri tanpa sanksi.', 'Pelanggaran yang sudah terbukti dibiarkan.']],
    cara: 'Bila ada pelanggaran dan kerusakan, jawaban lengkap memuat <b>dua hal</b>: penegakan hukum dan pemulihan.' },
  kilat: [
    ['Hak mencari dan menyampaikan informasi dijamin pasal berapa?', ['Pasal 28F', 'Pasal 28E ayat (3)', 'Pasal 28G ayat (1)', 'Pasal 28H ayat (1)'], '<b>F</b> untuk in<b>f</b>ormasi.'],
    ['Lingkungan hidup yang baik dan sehat dijamin pasal berapa?', ['Pasal 28H ayat (1)', 'Pasal 28D ayat (2)', 'Pasal 28E ayat (3)', 'Pasal 31 ayat (2)'], '<b>H</b> untuk <b>h</b>idup sehat.'],
    ['Siapa yang wajib membiayai pendidikan dasar menurut Pasal 31 ayat (2)?', ['Pemerintah', 'Orang tua siswa', 'Komite sekolah', 'Perusahaan setempat'], 'Warga wajib ikut, <b>pemerintah wajib membiayai</b>.']] });

F('pil-lembaga', {
  materi: [
    ['buku', 'PP tidak boleh mengubah UU', '<p><b>Pasal 5 ayat (2)</b>: Presiden menetapkan peraturan pemerintah untuk <b>menjalankan</b> undang-undang.</p><p>UU menetapkan gratis? PP tidak boleh mewajibkan bayar.</p>', null, 'UU <b>induknya</b>, PP <b>pelaksananya</b>.'],
    ['jam', 'Batas waktu yang sering ditanya', '<p><b>30 hari</b>: RUU yang disetujui bersama sah menjadi UU walau tidak disahkan Presiden. Pasal 20 ayat (5).</p><p><b>60 hari</b>: MPR memilih Wakil Presiden pengganti dari <b>dua calon</b> usulan Presiden. Pasal 8 ayat (2).</p>', null, 'RUU <b>30</b>, Wapres <b>60</b>. Batas ini <b>tidak bisa ditunda</b> lewat kesepakatan.'],
    ['peta', 'DPD: mengajukan, membahas, mengawasi', '<p>DPD <b>mengajukan dan ikut membahas</b> RUU tertentu, seperti otonomi, pemekaran, sumber daya alam, dan perimbangan keuangan. DPD <b>tidak memberi persetujuan akhir</b>.</p><p>Hasil pengawasannya <b>disampaikan kepada DPR</b>.</p>', 'gedungdpr', 'DPD <b>bersuara</b>, DPR dan Presiden <b>menyetujui</b>.'],
    ['uang', 'APBN ditolak DPR', '<p>Pemerintah memakai <b>APBN tahun lalu</b>. Dasarnya Pasal 23 ayat (3).</p>', null, 'Ditolak? <b>Pakai yang lama</b>.'],
    ['timbang', 'UU pun bisa diuji', '<p>UU yang sudah disetujui DPR dan Presiden tetap dapat diuji MK. Artinya, pembuat undang-undang pun <b>tunduk pada UUD</b>.</p>', 'gedungmk', 'Tertinggi bukan lembaganya, melainkan <b>konstitusinya</b>.']],
  bedah: { q: 'RUU yang ikut dibahas DPD menurut Pasal 22D ayat (2) ditunjukkan oleh nomor …', p: ['Pembentukan provinsi baru.', 'Hukum acara pidana.', 'Pengelolaan sumber daya alam di daerah.', 'Kewarganegaraan.', 'Perimbangan keuangan pusat dan daerah.', 'Lambang partai politik.'], o: [
    ['1, 3, dan 5', 'Ketiganya <b>berkaitan dengan daerah</b>.'],
    ['1, 2, dan 5', 'Hukum acara pidana berlaku nasional, bukan urusan khusus daerah.'],
    ['2, 4, dan 6', 'Tidak satu pun khusus menyangkut daerah.'],
    ['3, 4, dan 5', 'Kewarganegaraan adalah urusan nasional.'],
    ['1, 3, dan 6', 'Lambang partai tidak termasuk urusan daerah.']],
    cara: 'Uji cepat DPD: <b>ada hubungan pusat dan daerah</b> atau tidak?' },
  kilat: [
    ['Berapa lama batas MPR memilih Wakil Presiden pengganti?', ['60 hari', '30 hari', '90 hari', '14 hari'], 'Dari <b>dua calon</b> usulan Presiden.'],
    ['UU menyatakan gratis, tetapi rancangan PP mewajibkan bayar. Bagaimana kedudukan PP itu?', ['Tidak sah karena mengubah isi UU', 'Sah karena dibuat Presiden', 'Sah bila uangnya untuk rakyat', 'Sah setelah 30 hari'], 'PP hanya <b>menjalankan</b> UU.'],
    ['Kepada siapa DPD menyampaikan hasil pengawasannya?', ['DPR', 'Presiden', 'MK', 'BPK'], 'Sebagai <b>bahan pertimbangan</b> untuk ditindaklanjuti.']] });

F('pil-nkri', {
  materi: [
    ['peta', 'Wawasan Nusantara', '<p>Memandang Indonesia sebagai <b>satu kesatuan</b>. Sungai lintas provinsi dikelola hulu dan hilir dalam <b>satu rencana</b>, bukan sendiri-sendiri.</p>', null, 'Hulu dan hilir: <b>satu peta, satu rencana</b>.'],
    ['bendera', 'Mengapa perbatasan dibangun?', '<p>Walau penduduknya sedikit dan biayanya mahal, pembangunan menjaga <b>keterikatan wilayah itu dengan negara</b>.</p><p>Alasan ekonomi benar, tetapi bukan yang utama bila soal menyebut <b>perspektif NKRI</b>.</p>', 'merauke', 'Perbatasan = <b>beranda depan</b> negara.'],
    ['bicara', 'Daerah yang merasa diabaikan', '<p>Aspirasi ditindaklanjuti lewat <b>dialog dan penyelesaian nyata</b>, tetap <b>dalam bingkai NKRI</b>. Forum untuk meredakan suasana saja belum cukup.</p>', null, 'Dengar, <b>selesaikan</b>, tetap satu negara.'],
    ['satu', 'Mosi Integral Natsir', '<p>Usul <b>Mohammad Natsir</b> di parlemen RIS pada <b>3 April 1950</b> membuka jalan kembali ke negara kesatuan.</p>', 'natsir', 'Natsir <b>menyatukan lewat parlemen</b>.']],
  bedah: { q: 'Pemerintah membangun dermaga di pulau terluar yang dihuni 90 keluarga. Seorang pengamat menyebutnya pemborosan karena jumlah penumpangnya sedikit. Dalam perspektif NKRI, kelemahan penilaian itu adalah …', o: [
    ['Nilai dermaga diukur dari penumpang, bukan dari kehadiran negara di batas wilayah.', 'Ukuran yang dipakai <b>tidak cocok</b> dengan tujuannya.'],
    ['Jumlah penumpang pada tahun berikutnya belum dihitung oleh pengamat.', 'Masih memakai ukuran jumlah.'],
    ['Pembangunan di daerah terpencil selalu menghasilkan keuntungan besar pada tahun-tahun berikutnya.', 'Tidak benar, dan tetap memakai ukuran keuntungan.'],
    ['Pengamat bukan penduduk pulau itu sehingga tidak berhak menilai.', 'Yang dinilai adalah alasannya, bukan orangnya.'],
    ['Biaya dermaga dapat ditanggung oleh negara tetangga terdekat.', 'Justru mengurangi kehadiran negara sendiri.']],
    cara: 'Frasa “<b>dalam perspektif NKRI</b>” mengarahkan jawaban ke keutuhan dan kedaulatan, bukan keuntungan.' },
  kilat: [
    ['Apa hasil Mosi Integral Natsir 1950?', ['Jalan kembali ke negara kesatuan', 'Pengakuan kedaulatan Belanda', 'Pembentukan RIS', 'Penetapan batas 12 mil'], 'Dari RIS kembali ke <b>NKRI</b>.'],
    ['Apa perubahan mendasar dari Deklarasi Djuanda?', ['Perairan dihitung sebagai satu kesatuan kepulauan', 'Tiap pulau memiliki batas laut tiga mil sendiri-sendiri', 'Laut Indonesia dibuka tanpa batas', 'Provinsi mengatur batas negara'], 'Laut <b>menghubungkan</b>, bukan memisahkan.'],
    ['Alasan utama membangun perbatasan dalam perspektif NKRI adalah …', ['Menjaga keterikatan wilayah dengan negara', 'Mendatangkan wisatawan dan pendapatan daerah', 'Mengurangi penduduk kota', 'Menambah jumlah provinsi'], '<b>Keutuhan</b> lebih dulu daripada untung rugi.']] });

F('pil-bhinneka', {
  materi: [
    ['orang', 'Satu orang bukan satu suku', '<p>Pelanggaran dinilai sebagai <b>tanggung jawab pribadi</b>. Jangan dikaitkan dengan sukunya.</p>', null, 'Yang salah <b>orangnya</b>, bukan asalnya.'],
    ['jam', 'Bantuan yang menghormati adat', '<p>Adat melarang membangun rumah pada bulan tertentu? <b>Penuhi kebutuhan sementara</b>, lalu jadwalkan pembangunan sesuai adat.</p>', null, 'Kebutuhan terpenuhi, <b>adat dihormati</b>.'],
    ['budaya', 'Yang kecil juga dilibatkan', '<p>Layanan bahasa daerah tidak hanya untuk bahasa yang ramai penuturnya. <b>Komunitas kecil ikut membangun</b>, dan pengerjaannya boleh bertahap.</p>', null, '<b>Dilibatkan</b>, bukan sekadar didata.'],
    ['nada', 'Kebersamaan tanpa memaksa ritual', '<p>Acara lintas agama memakai unsur yang <b>dapat diterima semua</b>, misalnya lagu kebangsaan.</p>', null, 'Bersama di <b>titik temu</b>.']],
  bedah: { q: 'Di sebuah asrama, penghuni dari daerah A berbicara keras dan dianggap marah oleh penghuni dari daerah B. Beberapa kali mereka bertengkar. Penyelesaian yang paling sesuai dengan Bhinneka Tunggal Ika adalah …', o: [
    ['Mengenalkan kebiasaan bicara masing-masing agar maksudnya tidak disalahartikan.', 'Akar masalahnya <b>salah paham</b>, jadi jawabannya pemahaman.'],
    ['Meminta semua penghuni memakai gaya bicara yang sama lembutnya.', 'Perbedaan dihilangkan, bukan dipahami.'],
    ['Memisahkan kamar kedua kelompok sampai suasana kembali tenang.', 'Tenang, tetapi makin berjarak.'],
    ['Mengadakan pertandingan olahraga setiap pekan agar kedua kelompok itu menjadi lebih akrab.', 'Akrab itu baik, tetapi salah pahamnya belum dibahas.'],
    ['Menunjuk pengurus dari daerah B untuk mengawasi cara berbicara.', 'Satu budaya dijadikan ukuran bagi yang lain.']],
    cara: 'Curigai pilihan yang <b>menyeragamkan</b> atau <b>memisahkan</b>. Bhinneka berarti memahami.' },
  kilat: [
    ['Seorang warga mencuri, lalu seluruh sukunya dicela. Apa sikap yang tepat?', ['Menilai perbuatan orang itu sendiri', 'Meminta sukunya meminta maaf', 'Mengawasi semua warga suku itu', 'Mendiamkan celaan itu'], 'Tanggung jawabnya <b>pribadi</b>.'],
    ['Rumah korban kebakaran harus menunggu bulan baik menurut adat. Apa yang dilakukan?', ['Menyediakan hunian sementara sambil menjadwalkan', 'Membangun sekarang juga agar bantuannya cepat selesai', 'Menyerahkan semuanya kepada tetua', 'Membatalkan bantuan rumah'], 'Kebutuhan dan adat <b>sama-sama dijaga</b>.']] });

/* ---------- Ruang Redaksi: Bahasa Indonesia ---------- */
F('bhs-efektif', {
  materi: [
    ['cari', 'Kata depan mencuri subjek', '<p>Salah: “<b>Bagi</b> peserta yang terlambat <b>dapat</b> menghubungi panitia.”</p><p>Benar: “Peserta yang terlambat dapat menghubungi panitia.”</p><p>Pola yang sama: <b>dalam</b> laporan <b>menunjukkan</b>, <b>melalui</b> program ini <b>mendorong</b>.</p>', null, 'Mulai dengan <b>bagi, dalam, melalui, dengan</b>? Cari subjeknya.'],
    ['orang', 'Jamak dan subjek ganda', '<p>Salah: “<b>Semua para</b> tamu yang datang, <b>mereka</b> mengisi buku.”</p><p>Benar: “Semua tamu yang datang mengisi buku.”</p>', null, 'Pilih <b>satu</b> penanda jamak dan <b>satu</b> subjek.']],
  bedah: { q: 'Perbaikan yang tepat untuk kalimat “Para nelayan-nelayan yang melaut, mereka wajib membawa pelampung” adalah …', o: [
    ['Nelayan yang melaut wajib membawa pelampung.', 'Satu subjek, tanpa <b>para</b> ganda dan tanpa <b>mereka</b>.'],
    ['Para nelayan yang melaut, mereka wajib membawa pelampung.', 'Kata “mereka” masih mengulang subjek.'],
    ['Bagi nelayan yang melaut wajib membawa pelampung.', 'Kata “bagi” membuat subjeknya hilang.'],
    ['Para nelayan-nelayan yang melaut wajib membawa pelampung.', '“Para” dan kata ulang sama-sama berarti banyak.'],
    ['Nelayan yang melaut wajib untuk harus membawa pelampung.', '“Wajib” dan “harus” bermakna sama.']],
    cara: 'Periksa tiga hal berurutan: <b>subjek ada? jamaknya satu? ada kata yang berulang makna?</b>' },
  kilat: [
    ['Apa kesalahan “Melalui lomba ini meningkatkan minat baca”?', ['Subjeknya hilang', 'Predikatnya ganda', 'Hurufnya kapital', 'Kalimatnya terlalu pendek'], 'Hapus <b>melalui</b>: “Lomba ini meningkatkan minat baca.”'],
    ['Mana kalimat yang efektif?', ['Semua peserta membawa alat tulis.', 'Semua para peserta membawa alat tulis.', 'Para peserta-peserta membawa alat tulis.', 'Bagi semua peserta membawa alat tulis.'], 'Satu penanda jamak, <b>subjeknya jelas</b>.']] });

F('bhs-ejaan', {
  materi: [
    ['tanaman', 'Pisang ambon atau pisang Ambon?', '<p>Nama tempat yang menjadi <b>nama jenis</b> ditulis kecil: pisang <b>ambon</b>, jeruk <b>bali</b>, gula <b>jawa</b>.</p><p>Yang menunjukkan <b>asal daerah</b> tetap kapital: batik <b>Cirebon</b>, oleh-oleh khas <b>Jawa Barat</b>.</p>', null, 'Bisa ditanam di mana saja? <b>Huruf kecil</b>.'],
    ['orang', 'Jabatan secara umum', '<p>“beberapa <b>kepala sekolah</b>” ditulis kecil karena tidak merujuk orang tertentu.</p><p>“<b>Kepala Desa Sukamaju</b>” ditulis kapital karena diikuti nama tempat.</p>', null, 'Ada <b>nama</b> yang mengikuti? Kapital.'],
    ['catat', 'Koma sebelum “karena”', '<p>Salah: “Kegiatan dipandu relawan<b>,</b> karena petugas sibuk.”</p><p>Anak kalimat di belakang tidak didahului koma. Bila di depan, pakai koma.</p>', null, 'Karena di <b>depan</b>: koma. Di <b>belakang</b>: tanpa koma.']],
  bedah: { q: 'Penulisan huruf kapital yang <b>salah</b> terdapat pada kalimat …', o: [
    ['Ibu menanam pisang Raja dan jeruk Bali di kebun.', '<b>Pisang raja</b> dan <b>jeruk bali</b> adalah nama jenis, jadi huruf kecil.'],
    ['Paman mengajar di Universitas Gadjah Mada.', 'Nama lembaga ditulis kapital. Kalimat ini benar.'],
    ['Kami membeli batik Pekalongan pada hari Sabtu.', 'Menunjukkan asal daerah dan nama hari. Kalimat ini benar.'],
    ['Rapat dihadiri beberapa kepala dinas.', 'Jabatan umum ditulis kecil. Kalimat ini benar.'],
    ['Surat itu ditujukan kepada Bupati Sleman.', 'Jabatan diikuti nama tempat. Kalimat ini benar.']],
    cara: 'Baca kata kuncinya: yang dicari <b>salah</b> atau <b>benar</b>? Banyak peserta keliru di sini.' },
  kilat: [
    ['Mana penulisan nama buah yang benar?', ['pisang ambon', 'pisang Ambon', 'Pisang ambon Lumut', 'pisang-Ambon'], 'Nama jenis ditulis dengan <b>huruf kecil</b>.'],
    ['Mana penulisan jabatan umum yang benar?', ['Acara dihadiri beberapa kepala sekolah.', 'Acara dihadiri beberapa Kepala Sekolah.', 'Acara dihadiri Beberapa kepala sekolah.', 'Acara dihadiri beberapa Kepala sekolah.'], 'Tidak merujuk <b>orang tertentu</b>.'],
    ['Mana kalimat yang tanda komanya tepat?', ['Apabila hujan turun, latihan dipindahkan ke aula.', 'Apabila hujan turun latihan, dipindahkan ke aula.', 'Latihan dipindahkan ke aula, apabila hujan turun.', 'Latihan, dipindahkan ke aula apabila hujan turun.'], 'Anak kalimat di depan <b>ditutup koma</b>.']] });

F('bhs-kata', {
  materi: [
    ['buku', 'Kata serapan yang sering menjebak', '<p><b>autentik</b> dan <b>autentikasi</b>, bukan otentik.</p><p><b>frekuensi</b>, bukan frekwensi. <b>desain</b>, bukan disain.</p><p><b>produktivitas</b> dan <b>efektivitas</b>, bukan berakhiran -fitas.</p>', null, 'produkti<b>f</b> → produkti<b>v</b>itas.'],
    ['cari', 'Kata yang kelihatannya salah, ternyata baku', '<p><b>standardisasi</b>, <b>sekadar</b>, <b>risiko</b>, <b>apotek</b>, <b>rekonsiliasi</b>.</p><p>Soal sering mencampur kata-kata ini untuk mengecoh.</p>', null, 'standar<b>d</b>isasi memakai <b>d</b>, dan itu benar.']],
  bedah: { q: '“Panitia menyusun <b>jadwal</b>, menghitung <b>risiko</b>, melakukan <b>standardisasi</b> alat, lalu memeriksa keaslian piagam yang <b>otentik</b> di <b>apotek</b> lama.” Kata yang tidak baku adalah …', o: [
    ['otentik', 'Bentuk bakunya <b>autentik</b>.'],
    ['standardisasi', 'Sudah baku. Bentuk “standarisasi” yang tidak baku.'],
    ['risiko', 'Sudah baku. Yang tidak baku “resiko”.'],
    ['jadwal', 'Sudah baku. Yang tidak baku “jadual”.'],
    ['apotek', 'Sudah baku. Yang tidak baku “apotik”.']],
    cara: 'Tandai dulu yang <b>Anda yakin baku</b>. Sisanya biasanya tinggal satu atau dua kata.' },
  kilat: [
    ['Mana bentuk baku yang berarti proses pembuktian keaslian?', ['autentikasi', 'otentikasi', 'otentifikasi', 'ontentikasi'], 'Asalnya <b>autentik</b>.'],
    ['Mana bentuk baku dari “frekwensi” dan “produktifitas”?', ['frekuensi dan produktivitas', 'frekuensi dan produktifitas', 'frequensi dan produktivitas', 'frekwensi dan produktivitas'], 'Memakai <b>ku</b> dan <b>v</b>.'],
    ['Mana penulisan yang baku?', ['standardisasi', 'standarisasi', 'standarisir', 'setandarisasi'], 'Ada huruf <b>d</b> sebelum -isasi.']] });

F('bhs-paragraf', {
  materi: [
    ['cari', 'Kalimat utama bisa di tengah', '<p>Kalimat awal kadang hanya memaparkan <b>masalah</b>. Kalimat utama muncul sesudahnya, lalu dijabarkan.</p><p>Cirinya: <b>paling umum</b> dan kalimat lain menjelaskannya.</p>', null, 'Masalah → <b>kalimat utama</b> → rincian.'],
    ['timbang', 'Simpulan yang tidak berlebihan', '<p>Simpulan harus memuat <b>seluruh isi</b>, termasuk kendalanya. Hindari yang menambah hal baru.</p><p>Bila teks menyebut sebabnya belum pasti, simpulannya juga <b>belum memastikan</b>.</p>', null, 'Curigai kata <b>pasti, semua, tidak lagi</b>.']],
  bedah: { q: '“(1) Buku pinjaman di pos baca sering tidak kembali. (2) Nama peminjam kadang tertulis tanpa alamat. (3) Pos baca memerlukan pencatatan yang rapi agar setiap buku dapat dilacak. (4) Petugas kini menulis nama, alamat, dan tanggal kembali. (5) Setiap Sabtu, daftar itu dicocokkan dengan buku di rak.” Kalimat utamanya ditunjukkan oleh nomor …', o: [
    ['(3)', 'Kalimat 1–2 memaparkan masalah, kalimat 4–5 <b>menjabarkan</b> kalimat 3.'],
    ['(1)', 'Baru masalah. Kalimat 4 dan 5 tidak menjelaskan kalimat ini.'],
    ['(2)', 'Satu contoh masalah saja.'],
    ['(4)', 'Salah satu cara pelaksanaannya.'],
    ['(5)', 'Rincian terakhir, bukan simpulan.']],
    cara: 'Tanyakan pada tiap kalimat: <b>apakah kalimat lain menjelaskan kalimat ini?</b>' },
  kilat: [
    ['Penjualan naik saat uji coba, tetapi bertepatan dengan pasar murah. Apa simpulan yang aman?', ['Sebab kenaikannya belum dapat dipastikan', 'Uji coba terbukti selalu menaikkan penjualan', 'Pasar murah tidak berpengaruh', 'Uji coba gagal seluruhnya'], 'Ada <b>dua kemungkinan sebab</b>.'],
    ['Apa ciri gagasan utama yang tepat?', ['Mencakup isi seluruh kalimat', 'Memuat contoh yang paling menarik', 'Memakai kata terbanyak', 'Mengulang kalimat terakhir'], 'Bila hanya cocok untuk satu kalimat, itu <b>rincian</b>.']] });
}
