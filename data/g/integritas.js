/* Misi game Integritas di Kantor Pelayanan. Satu misi untuk satu bab di data/m/integritas.js;
 * judul misi (n) sama dengan nama jenis soal di data/jenis.js.
 * Jenis langkah (t) dijelaskan di LANGKAH, assets/game/mesin.js. Ikon dan barang juga ada di sana.
 */
GM.ruang('int-teladan', { tema: 'museum', pintu: 'Galeri', siapa: 'laras', benda: {
  papan: ['papan', 'A', 'Sembilan nilai', { j: 'Integritas', w: GM.W.r, k: [[GM.W.g, 'Jujur'], [GM.W.b, 'Berani']] }], layar: ['layar', 'B', 'Kisah sepatu Hatta', { k: [[GM.W.y, 'Hatta'], [GM.W.g, 'Natsir']] }], rak: ['rak', 'C', 'Rak kisah tokoh'],
  telepon: ['telepon', 'E', 'Telepon dinas Lopa'], patung: ['patung', 'D', 'Patung Hoegeng'], upg: ['kotak', 'F', 'Kotak lapor UPG', { s: 'UPG', w: GM.W.g }], meja: ['meja', 'G', 'Meja kerja', { s: 'Meja' }] } });

GM.misi.pelayanan = [
{ id: 'int-gratifikasi', n: 'Gratifikasi dan suap', adegan: 'loket', langkah: [
  { t: 'dialog', siapa: 'ratna', mood: 'senang', teks: 'Selamat datang. Ini hari pertama Anda di loket. Sebelum warga datang, <b>kenali dulu istilahnya</b>, lalu pelajari tiga benda di ruangan ini.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['kado', 'Gratifikasi', '<b>Pemberian</b> kepada pegawai, misalnya uang, barang, diskon, tiket, atau fasilitas.', 'papan'],
    ['uang', 'Suap', 'Pemberian yang <b>ditukar dengan keputusan</b> atau perlakuan. Contohnya uang agar izin diloloskan.'],
    ['gedung', 'KPK', '<b>Komisi Pemberantasan Korupsi</b>, lembaga negara yang mencegah dan memberantas korupsi. Laporan gratifikasi berujung di sini.'],
    ['lapor', 'UPG', '<b>Unit Pengendalian Gratifikasi</b>, unit di kantor Anda yang menerima laporan gratifikasi dan meneruskannya ke KPK.', 'upg'],
    ['serah', 'Rekanan', 'Perusahaan atau orang yang <b>bekerja sama dengan kantor</b>, misalnya pelaksana proyek.'],
    ['konflik', 'Konflik kepentingan', 'Keadaan saat <b>urusan pribadi</b> bisa memengaruhi tugas Anda.'],
    ['timbang', 'Penuntut umum', '<b>Jaksa</b> yang membuktikan kesalahan terdakwa di sidang.']] },
  { t: 'belajar', benda: {
    papan: ['kado', 'Apa itu gratifikasi?', '<p><b>Pemberian dalam arti luas</b>: uang, barang, rabat, tiket, atau fasilitas.</p><p>Jika terkait jabatan dan berlawanan dengan tugas, pemberian itu <b>dianggap suap</b>.</p>'],
    komputer: ['hari30', 'Kapan harus lapor?', '<p>Paling lambat <b>30 hari kerja</b> sejak diterima.</p><p>Lapor langsung ke <b>KPK</b> atau lewat <b>UPG</b>, unit pengendalian gratifikasi di kantor Anda.</p>'],
    arsip: ['timbang', 'Siapa yang membuktikan?', '<p><b>Rp10 juta atau lebih:</b> penerima membuktikan bahwa itu bukan suap.</p><p><b>Kurang dari Rp10 juta:</b> penuntut umum membuktikan bahwa itu suap.</p>'] } },
  { t: 'datang', siapa: 'darma', mood: 'senang', prop: 'kado', dari: [4.6, -4.2, 0], ke: [4.1, .9], anda: [1.2, .9], judul: 'Loket dibuka', teks: 'Ada warga datang membawa sesuatu…' },
  { t: 'pilih', siapa: 'darma', mood: 'senang', teks: '"Terima kasih, izin saya sudah selesai. Ini sedikit bingkisan untuk Anda."', opsi: [
    ['Tolak dengan sopan dan jelaskan aturannya', 1, 'Anda menolak sejak awal. Pak Darma paham bahwa <b>pelayanan tidak perlu dibalas hadiah</b>.'],
    ['Terima, karena urusannya sudah selesai', 0, 'Bingkisan ini <b>terkait layanan Anda</b>. Urusan yang sudah selesai tidak mengubah hal itu.', 'ambil'],
    ['Terima, lalu bagikan ke rekan kerja', 0, 'Bingkisan tetap <b>diterima karena jabatan Anda</b>. Membagikannya tidak menghapus penerimaan itu.', 'ambil']] },
  { t: 'pergi', siapa: 'darma', ke: [4.6, -4.2], teks: '"Baik, saya mengerti. Terima kasih atas pelayanannya."' },
  { t: 'bawa', prop: 'kado', dari: 'komputer', judul: 'Keesokan paginya', teks: 'Ada bingkisan di meja Anda. Penjaga malam <b>telanjur menerimanya</b>, dan pengirimnya tidak diketahui.', tanya: 'Bingkisan ini tidak bisa dikembalikan. Ketuk tempat yang tepat.', tempat: {
    upg: ['Kotak lapor UPG', 1, 'Penerimaan yang telanjur terjadi <b>dilaporkan lewat UPG</b>. KPK yang menetapkan apakah barang itu menjadi milik penerima atau milik negara.'],
    sampah: ['Buang', 0, 'Membuang bingkisan berarti <b>menghilangkan bukti</b>. Penerimaannya tetap harus dilaporkan.'],
    arsip: ['Simpan di lemari', 0, 'Menyimpannya diam-diam membuat Anda <b>tampak menyembunyikan pemberian</b>. Laporkan penerimaannya.'] } },
  { t: 'pilih', siapa: 'ratna', judul: 'Bu Ratna bertanya', teks: 'Paling lambat kapan penerimaan itu harus dilaporkan?', opsi: [
    ['30 hari kerja sejak diterima', 1, 'Batasnya <b>30 hari kerja</b>, dihitung sejak gratifikasi diterima.'],
    ['7 hari kalender sejak diterima', 0, 'Batasnya bukan 7 hari. Ingat kembali materi di meja kerja.'],
    ['Saat ada pemeriksaan', 0, 'Menunggu pemeriksaan berarti melewati kewajiban. Ingat kembali materi di meja kerja.']] },
  { t: 'pilah', berdiri: [-1.6, .4], judul: 'Pilah pemberian', tanya: 'Lapor ke UPG, atau tidak wajib dilaporkan?', tempat: { upg: 'Lapor UPG', komputer: 'Tidak wajib lapor' }, butir: [
    ['parsel', 'parsel', 'Parsel dari rekanan setelah proyek yang Anda awasi selesai', 'upg', 'Rekanan memberi karena <b>jabatan Anda</b>. Tidak perlu ada kesepakatan untuk disebut gratifikasi.'],
    ['amplop', 'amplop', 'Kado pernikahan Rp1 juta dari paman, tanpa konflik kepentingan', 'komputer', 'Pemberian keluarga <b>tanpa konflik kepentingan</b> tidak wajib dilaporkan.'],
    ['uang', 'uang', '"Uang rokok" yang diselipkan warga di dalam berkas agar antreannya didahulukan', 'upg', 'Ini <b>uang pelicin</b>, yaitu pemberian untuk mempercepat layanan. Jangan dipakai, laporkan.'],
    ['kado', 'kado', 'Kado barang Rp300 ribu dari rekan kerja, tanpa konflik kepentingan', 'komputer', 'Sesama rekan kerja, bukan uang, dan <b>paling banyak Rp500 ribu</b> per pemberian. Tidak wajib dilaporkan.']] }
], ringkas: [['tolak', '<b>Tolak</b> sejak awal dengan sopan'], ['lapor', 'Telanjur diterima? <b>Lapor UPG atau KPK</b>'], ['hari30', 'Batasnya <b>30 hari kerja</b>'], ['timbang', '<b>Rp10 juta ke atas:</b> penerima yang membuktikan']] },

{ id: 'int-konflik', n: 'Konflik kepentingan', adegan: 'rapat', langkah: [
  { t: 'dialog', siapa: 'ratna', mood: 'senang', teks: 'Anda ditunjuk menjadi <b>juri lomba inovasi</b>. Sebelum menilai, kenali dulu apa itu konflik kepentingan.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['konflik', 'Konflik kepentingan', 'Keadaan saat <b>urusan pribadi</b> bisa memengaruhi keputusan dalam tugas.', 'papan'],
    ['timbang', 'Netral', '<b>Tidak memihak</b> siapa pun. Keputusan diambil berdasarkan aturan dan fakta.'],
    ['nyatakan', 'Menyatakan konflik', '<b>Memberi tahu atasan</b> bahwa Anda punya hubungan dengan pihak yang sedang dinilai.'],
    ['buku', 'UU dan Permen', '<b>UU</b> adalah undang-undang. <b>Permen</b> adalah peraturan menteri, yang mengatur lebih rinci.', 'buku'],
    ['gedung', 'PANRB', '<b>Pendayagunaan Aparatur Negara dan Reformasi Birokrasi</b>, kementerian yang mengatur aparatur dan birokrasi.']] },
  { t: 'belajar', benda: {
    papan: ['konflik', 'Dua jenis konflik', '<p><b>Aktual:</b> kepentingan pribadi sudah bertemu dengan keputusan yang ditangani. Nyatakan, lalu jangan ikut memutuskan.</p><p><b>Potensial:</b> suatu saat bisa bersinggungan. Catatkan dan perbarui berkala.</p>'],
    buku: ['buku', 'Dasar aturannya', '<p><b>UU 30/2014:</b> pejabat yang punya konflik kepentingan dilarang menetapkan keputusan.</p><p><b>Permen PANRB 17/2024:</b> cara mengelola konflik kepentingan di instansi pemerintah.</p>'],
    foto: ['keluarga', 'Dari mana asalnya?', '<p>Keluarga, bisnis pribadi, teman dekat, pekerjaan lain, bekas jabatan, dan organisasi.</p><p>Punya kerabat <b>bukan kesalahan</b>. Yang salah adalah menyembunyikannya dan tetap memutuskan.</p>'] } },
  { t: 'datang', siapa: 'sari', mood: 'senang', dari: [4.6, -4.2, 0], ke: [-1.8, -1.9], anda: [-3.4, -.8], judul: 'Peserta datang', teks: 'Salah satu ketua tim masuk. Ternyata dia sepupu Anda…' },
  { t: 'pilih', siapa: 'sari', mood: 'senang', teks: '"Wah, ternyata jurinya Anda! Tim saya ikut lomba ini. Tolong dinilai, ya."', opsi: [
    ['Beri tahu ketua panitia dan minta juri lain menilai tim itu', 1, 'Hubungan itu <b>dinyatakan</b>, lalu penilaian diserahkan kepada juri yang netral.'],
    ['Tetap menilai dan berjanji objektif', 0, 'Niat Anda mungkin baik, tetapi yang dijaga juga <b>kepercayaan publik</b>. Orang lain tetap bisa meragukan hasilnya.'],
    ['Beri nilai rendah supaya tidak dituduh memihak', 0, 'Ini <b>tidak adil bagi peserta</b>. Penilaiannya tetap dipengaruhi hubungan pribadi.'],
    ['Minta Sari mundur dari lomba', 0, 'Sari berhak ikut. Masalahnya ada pada <b>posisi juri</b>, bukan pada peserta.']] },
  { t: 'pergi', siapa: 'sari', ke: [4.6, -4.2], teks: '"Benar juga. Lebih baik dinilai juri lain supaya adil."' },
  { t: 'bawa', prop: 'map', dari: 'meja', judul: 'Berkas tim Sari', teks: 'Berkas penilaian tim Sari masih ada di meja Anda.', tanya: 'Berkas ini harus dinilai orang lain. Ketuk tempat yang tepat.', tempat: {
    ketua: ['Ketua panitia', 1, 'Ketua panitia dapat <b>menunjuk juri lain</b>. Serah terimanya juga tercatat.'],
    buku: ['Selipkan di rak', 0, 'Berkas yang disembunyikan membuat tim Sari <b>tidak dinilai sama sekali</b>.'],
    sampah: ['Buang', 0, 'Membuang berkas <b>merugikan peserta</b> dan menghilangkan dokumen resmi.'] } },
  { t: 'urut', judul: 'Susun langkahnya', teks: 'Bangun tangga lima langkah menghadapi konflik kepentingan. Apa langkah pertama?', butir: ['Kenali siapa yang diuntungkan', 'Nyatakan tertulis kepada atasan', 'Mundur dari penilaian', 'Serahkan ke petugas yang netral', 'Catat agar bisa diperiksa'], salah: 'Belum tepat. Pikirkan: <b>sadari</b> dulu, <b>beri tahu</b>, baru <b>lepaskan</b> tugasnya kepada orang lain.', jelas: 'Rumusnya: <b>kenali, nyatakan, mundur, serahkan, catat</b>.' },
  { t: 'cocok', judul: 'Pasangkan istilah', teks: 'Istilah apa yang cocok?', pasang: [['Mengutamakan keluarga saat merekrut pegawai', 'Nepotisme'], ['Mengutamakan teman atau kelompok sendiri', 'Kronisme'], ['Kerja sama rahasia yang melawan hukum', 'Kolusi'], ['Memegang lebih dari satu jabatan yang kepentingannya bisa bertabrakan', 'Rangkap jabatan']], jelas: 'Ingat bedanya: <b>nepotisme</b> untuk keluarga, <b>kronisme</b> untuk teman.' }
], ringkas: [['konflik', '<b>Kenali</b> siapa yang diuntungkan'], ['nyatakan', '<b>Nyatakan</b> secara tertulis'], ['mundur', '<b>Mundur</b>, jangan ikut menilai'], ['serah', '<b>Serahkan</b> ke yang netral, lalu catat']] },

{ id: 'int-data', n: 'Kejujuran data dan laporan', adegan: 'data', langkah: [
  { t: 'dialog', siapa: 'ratna', teks: 'Besok laporan kinerja dikirim. Tugas Anda memastikan <b>datanya jujur</b>. Pelajari dulu ruangan ini.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['grafik', 'Target dan capaian', '<b>Target</b> adalah hasil yang direncanakan. <b>Capaian</b> adalah hasil yang benar-benar diperoleh.', 'layar'],
    ['keluarga', 'Responden', 'Orang yang <b>menjawab survei</b>. Datanya harus berasal dari mereka, bukan dari perkiraan.'],
    ['cari', 'Dapat ditelusuri', 'Sumber data dan cara menghitungnya jelas, sehingga <b>orang lain bisa memeriksanya</b>.'],
    ['kuitansi', 'Kuitansi', '<b>Bukti pembayaran</b> dari penjual. Ini dasar untuk mempertanggungjawabkan uang kantor.', 'brankas'],
    ['palsu', 'Laporan fiktif', 'Laporan tentang kegiatan yang <b>tidak pernah dilakukan</b>.']] },
  { t: 'belajar', benda: {
    layar: ['palsu', 'Membuat atau mengubah?', '<p><b>Fabrikasi:</b> membuat data yang tidak pernah ada.</p><p><b>Falsifikasi:</b> mengubah data agar tampak bagus.</p>'],
    printer: ['catat', 'Laporan yang baik', '<p><b>Benar</b>, <b>lengkap</b>, <b>tepat waktu</b>, dan <b>dapat ditelusuri</b>.</p><p>Target tidak tercapai? Laporkan angka asli, sebabnya, dan rencana perbaikannya.</p>'],
    brankas: ['kuitansi', 'Kuitansi hilang?', '<p>Jangan membuat kuitansi pengganti sendiri, <b>meskipun uangnya memang terpakai</b>.</p><p>Sampaikan ke bagian keuangan dan minta salinan resmi dari penjual.</p>'] } },
  { t: 'datang', siapa: 'hendra', dari: [4.6, -4.2, 0], ke: [1.9, -1.4], anda: [.2, -.4], judul: 'Atasan datang', teks: 'Pak Hendra masuk dengan wajah cemas…' },
  { t: 'pilih', siapa: 'hendra', teks: '"Capaian kita 78%. Tulis 85% saja, supaya anggaran tahun depan tidak dipotong."', opsi: [
    ['Tulis 78%, sertakan sebab dan rencana perbaikan', 1, 'Angkanya jujur, dan <b>kebutuhan atasan tetap dibantu</b> dengan cara yang sah.'],
    ['Tulis 85%, karena ini perintah atasan', 0, 'Ini <b>falsifikasi</b>. Perintah atasan tidak membenarkan data palsu.'],
    ['Tulis 85%, lalu beri catatan kecil di lampiran', 0, 'Angka utamanya tetap <b>palsu</b>. Catatan kecil tidak memperbaikinya.'],
    ['Tulis 80% sebagai jalan tengah', 0, 'Angka yang diubah sedikit pun tetap <b>bukan data sebenarnya</b>.']] },
  { t: 'pergi', siapa: 'hendra', mood: 'biasa', ke: [4.6, -4.2], teks: '"Baik. Kita jelaskan apa adanya, lengkap dengan rencana perbaikannya."' },
  { t: 'cari', di: 'printer', judul: 'Temukan baris bermasalah', teks: 'Draf laporan ini punya <b>tiga baris</b> yang tidak jujur. Ketuk barisnya.', baris: [
    ['Survei 100 warga, daftar responden terlampir', 0, 'Data ini <b>dapat ditelusuri</b> karena sumbernya dilampirkan.'],
    ['Desa Suka: data diisi dari perkiraan, belum dikunjungi', 1, 'Ini <b>fabrikasi</b>: data dibuat tanpa turun ke lapangan.'],
    ['Pelatihan terlambat dua minggu karena banjir', 0, 'Kendala disampaikan apa adanya. Laporan yang baik memuat <b>kekurangan dan sebabnya</b>.'],
    ['Harga kertas Rp50.000, di kuitansi ditulis Rp70.000', 1, 'Ini <b>penggelembungan</b>: harga dinaikkan dari harga sebenarnya.'],
    ['Perjalanan dinas dilaporkan tiga hari, berangkat satu hari', 1, 'Dua hari sisanya adalah <b>laporan fiktif</b>.'],
    ['Capaian 78%, target 90%', 0, 'Angkanya kurang bagus, tetapi <b>jujur</b>.']], jelas: 'Laporan jujur yang kurang bagus lebih baik daripada <b>laporan indah yang palsu</b>.' },
  { t: 'bawa', prop: 'map', dari: 'brankas', judul: 'Satu bukti hilang', teks: 'Kuitansi taksi dinas Anda hilang. Uangnya memang terpakai, tetapi buktinya tidak ada.', tanya: 'Berkas tanpa kuitansi ini dibawa ke mana?', tempat: {
    keuangan: ['Bagian keuangan', 1, 'Bagian keuangan akan menunjukkan <b>cara resmi</b>, misalnya salinan dari penjual atau pernyataan yang diatur.'],
    printer: ['Cetak kuitansi baru', 0, 'Membuat kuitansi sendiri berarti <b>memalsukan bukti</b>, walaupun uangnya memang terpakai.'],
    sampah: ['Buang berkasnya', 0, 'Pengeluaran itu tetap harus <b>dipertanggungjawabkan</b>.'] } },
  { t: 'cocok', judul: 'Pasangkan istilah', teks: 'Apa nama pelanggarannya?', pasang: [['Mengisi survei sendiri di kantor tanpa responden', 'Fabrikasi'], ['Mengubah angka 60 menjadi 90 agar memenuhi target', 'Falsifikasi'], ['Menyalin kajian orang lain tanpa menyebut sumber', 'Plagiarisme'], ['Sengaja tidak menulis kendala penting', 'Penghilangan fakta']], jelas: '<b>Fabrikasi</b> membuat data. <b>Falsifikasi</b> mengubah data.' }
], ringkas: [['palsu', '<b>Fabrikasi</b> membuat, <b>falsifikasi</b> mengubah'], ['grafik', 'Tulis <b>angka sebenarnya</b> dan sebabnya'], ['kuitansi', 'Kuitansi hilang? <b>Jangan buat sendiri</b>'], ['catat', 'Benar, lengkap, tepat waktu, <b>bisa ditelusuri</b>']] },

{ id: 'int-tanggung', n: 'Tanggung jawab dan konsistensi', adegan: 'halaman', langkah: [
  { t: 'dialog', siapa: 'ratna', mood: 'senang', teks: 'Integritas berarti <b>pikiran, ucapan, dan tindakan selaras</b>, juga saat tidak diawasi. Mari berkeliling halaman kantor.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['nilai', 'Integritas', '<b>Pikiran, ucapan, dan tindakan selaras</b>. Orang berintegritas jujur dan menepati janji.', 'tugu'],
    ['jam', 'Konsisten', 'Bersikap <b>sama terus</b>, baik saat diawasi maupun tidak.'],
    ['amanah', 'Amanah', 'Kepercayaan yang <b>dititipkan kepada Anda</b>, misalnya uang, barang, atau tugas.'],
    ['lencana', 'ASN dan BerAKHLAK', '<b>ASN</b> adalah Aparatur Sipil Negara, yaitu PNS dan PPPK. <b>BerAKHLAK</b> adalah singkatan tujuh nilai dasarnya.', 'papan'],
    ['catat', 'Akuntabel', 'Bisa <b>mempertanggungjawabkan</b> hasil dan prosesnya kepada pihak yang berhak.'],
    ['uang', 'Bendahara', 'Petugas yang <b>menerima, menyimpan, dan membayarkan</b> uang kantor.', 'kasir']] },
  { t: 'belajar', benda: {
    tugu: ['nilai', 'Sembilan nilai antikorupsi', '<p><b>Inti:</b> jujur, disiplin, tanggung jawab.</p><p><b>Etos kerja:</b> kerja keras, sederhana, mandiri.</p><p><b>Sikap:</b> adil, berani, peduli.</p>'],
    mobil: ['mobil', 'Fasilitas dinas', '<p>Kendaraan, laptop, listrik, dan akun kantor <b>hanya untuk tugas</b>.</p><p>Waktu kerja juga amanah. Jangan dipakai mengurus usaha pribadi.</p>'],
    papan: ['lencana', 'Nilai ASN: BerAKHLAK', '<p><b>Ber</b>orientasi pelayanan, <b>A</b>kuntabel, <b>K</b>ompeten, <b>H</b>armonis, <b>L</b>oyal, <b>A</b>daptif, <b>K</b>olaboratif.</p>'] } },
  { t: 'pilih', siapa: 'anda', mood: 'curiga', judul: 'Telepon dari rumah', teks: 'Orang tua Anda mendadak dirawat. Data untuk rapat besok <b>baru selesai separuh</b>, padahal Anda sudah berjanji.', opsi: [
    ['Kabari atasan, serahkan yang sudah jadi, usulkan pengganti', 1, 'Kendala disampaikan <b>lebih awal</b>. Keluarga terurus dan rapat tetap berjalan.'],
    ['Langsung pergi, jelaskan setelah rapat', 0, 'Tim kehilangan waktu untuk menyesuaikan. <b>Kabari sebelum gagal</b>, bukan sesudahnya.'],
    ['Lengkapi sisanya dengan perkiraan, lalu pergi', 0, 'Data yang belum diperiksa <b>berisiko salah</b> dan bisa menyesatkan rapat.']] },
  { t: 'urut', judul: 'Janji sulit ditepati', teks: 'Susun langkah saat janji sulit ditepati. Apa yang pertama?', butir: ['Beri tahu sedini mungkin', 'Jelaskan sebabnya dengan jujur', 'Tawarkan pengganti atau jadwal baru', 'Tuntaskan kesepakatan baru'], salah: 'Belum tepat. Pihak lain harus <b>tahu</b> dulu, lalu <b>paham sebabnya</b>, baru membahas jalan keluarnya.', jelas: 'Diam sampai tenggat lewat adalah <b>pilihan terburuk</b>.' },
  { t: 'bawa', prop: 'uang', dari: 'bangku', judul: 'Uang lebih', teks: 'Honor Anda ternyata <b>kelebihan Rp300 ribu</b>. Tidak ada yang menyadarinya, dan tidak ada saksi.', tombol: 'Ambil uangnya', tanya: 'Kelebihan uang ini dibawa ke mana?', tempat: {
    kasir: ['Kembalikan ke bendahara', 1, 'Sikap Anda <b>sama saja</b>, ada saksi atau tidak. Itulah konsistensi.'],
    amal: ['Sumbangkan', 0, 'Niatnya baik, tetapi <b>uang itu bukan milik Anda</b>. Kembalikan dulu.'],
    mobil: ['Simpan sampai ditanya', 0, 'Menunggu ditanya berarti <b>menyembunyikan</b> kelebihan itu.'] } },
  { t: 'pilah', berdiri: [1.8, .3], judul: 'Pakai fasilitas dinas?', tanya: 'Boleh memakai fasilitas dinas, atau urusan pribadi?', tempat: { mobil: 'Boleh, ini tugas', bangku: 'Urusan pribadi' }, butir: [
    ['map', 'mobil', 'Mengantar berkas resmi ke kantor provinsi', 'mobil', 'Ini <b>tugas kantor</b>, jadi mobil dinas boleh dipakai.'],
    ['kado', 'keluarga', 'Mengantar keluarga berlibur pada akhir pekan', 'bangku', 'Liburan keluarga adalah <b>urusan pribadi</b>.'],
    ['amplop', 'amplop', 'Mencetak undangan pernikahan sendiri di printer kantor', 'bangku', 'Printer, kertas, dan tintanya <b>dibeli untuk tugas</b>.']] },
  { t: 'cocok', judul: 'Nilai BerAKHLAK', teks: 'Nilai apa yang ditunjukkan?', pasang: [['Bertanggung jawab dan memakai barang negara secara efisien', 'Akuntabel'], ['Terus belajar agar mutu kerja meningkat', 'Kompeten'], ['Menghargai perbedaan dan suka menolong rekan', 'Harmonis'], ['Cepat menyesuaikan diri dengan sistem baru', 'Adaptif'], ['Terbuka bekerja sama dengan instansi lain', 'Kolaboratif']], jelas: '<b>Harmonis</b> soal hubungan antarorang. <b>Kolaboratif</b> soal bekerja sama untuk hasil.' }
], ringkas: [['jam', 'Ada kendala? <b>Kabari lebih awal</b>'], ['uang', 'Uang lebih <b>dikembalikan</b>, walau tanpa saksi'], ['mobil', 'Fasilitas dinas <b>hanya untuk tugas</b>'], ['lencana', 'Nilai ASN: <b>BerAKHLAK</b>']] },

{ id: 'int-lapor', n: 'Menyikapi pelanggaran orang lain', adegan: 'pengawas', langkah: [
  { t: 'dialog', siapa: 'ratna', teks: 'Melihat pelanggaran lalu diam berarti <b>membiarkannya berlanjut</b>. Namun, melapor pun ada caranya. Pelajari dulu.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['cari', 'Inspektorat', '<b>Pengawas dari dalam</b> instansi pemerintah. Tugasnya memeriksa pelaksanaan kerja di instansinya.', 'inspektorat'],
    ['jam', 'Maladministrasi', '<b>Pelayanan publik yang menyimpang</b>, misalnya menunda tanpa alasan atau berbelit-belit.'],
    ['gedung', 'Ombudsman', 'Lembaga negara yang <b>mengawasi pelayanan publik</b>. Warga mengadukan maladministrasi ke sini.', 'saluran'],
    ['tolak', 'KPK', '<b>Komisi Pemberantasan Korupsi</b>, tempat melaporkan dugaan korupsi.', 'saluran'],
    ['perisai', 'LPSK', '<b>Lembaga Perlindungan Saksi dan Korban</b>. Pelapor juga bisa memperoleh perlindungannya.', 'perisai'],
    ['rahasia', 'Jalur resmi', 'Saluran yang <b>memang disediakan untuk melapor</b>, sehingga laporan diproses dan kerahasiaannya dijaga.']] },
  { t: 'belajar', benda: {
    alur: ['jalur', 'Ingatkan atau laporkan?', '<p><b>Kesalahan kecil, baru sekali:</b> ingatkan secara pribadi.</p><p><b>Terulang:</b> laporkan ke atasan langsung.</p><p><b>Berat</b>, seperti korupsi atau pemalsuan: langsung laporkan.</p>'],
    saluran: ['gedung', 'Lapor ke mana?', '<p><b>Inspektorat:</b> pengawas internal instansi.</p><p><b>Ombudsman:</b> maladministrasi pelayanan publik.</p><p><b>KPK, Polri, Kejaksaan:</b> dugaan korupsi.</p>'],
    perisai: ['perisai', 'Siapa melindungi pelapor?', '<p><b>LPSK</b>, Lembaga Perlindungan Saksi dan Korban.</p><p>Pelapor beriktikad baik tidak boleh dibalas dengan mutasi, intimidasi, atau pengucilan.</p>'] } },
  { t: 'datang', siapa: 'bima', mood: 'biasa', dari: [4.6, -4.2, 0], ke: [1.6, -1.6], anda: [-.2, -.8], judul: 'Rekan datang', teks: 'Bima memakai mobil dinas untuk usaha antar barang. Anda sudah pernah mengingatkannya, tetapi ia mengulanginya.' },
  { t: 'pilih', siapa: 'bima', teks: '"Jangan dilaporkan, ya. Nanti hasil usahanya saya bagi dengan Anda."', opsi: [
    ['Tolak, lalu laporkan faktanya kepada atasan', 1, 'Teguran pribadi sudah dilakukan dan <b>pelanggarannya terulang</b>. Saatnya memakai jalur resmi.'],
    ['Unggah fotonya di grup kantor supaya jera', 0, 'Ini <b>mempermalukan orang</b> dan melewati prosedur. Laporkan perbuatannya, bukan menyerang pribadinya.'],
    ['Terima tawarannya, asal tidak terlalu sering', 0, 'Meminta atau menerima imbalan agar diam <b>juga pelanggaran</b>.'],
    ['Diam saja, itu urusan dia', 0, 'Diam berarti <b>membiarkan kerugian negara</b> terus berjalan.']] },
  { t: 'pergi', siapa: 'bima', mood: 'sedih', ke: [4.6, -4.2], teks: '"Baik, saya terima akibatnya."' },
  { t: 'bawa', prop: 'map', dari: 'meja', judul: 'Kasus yang lebih berat', teks: 'Anda menemukan bukti anggaran dipalsukan, dan <b>atasan langsung Anda terlibat</b>.', tombol: 'Ambil buktinya', tanya: 'Bukti ini dibawa ke mana?', tempat: {
    inspektorat: ['Meja inspektorat', 1, 'Karena atasan langsung terlibat, laporan masuk ke <b>pengawas internal</b> atau pejabat yang lebih tinggi.'],
    mading: ['Tempel di mading', 0, 'Bukti yang disebar <b>membocorkan kerahasiaan</b> dan bisa mengganggu pemeriksaan.'],
    sampah: ['Buang saja', 0, 'Pemalsuan anggaran adalah pelanggaran berat. Membuang bukti <b>ikut menutupinya</b>.'] } },
  { t: 'urut', judul: 'Susun cara melapor', teks: 'Bangun tangga lima langkah melapor. Apa langkah pertama?', butir: ['Pastikan faktanya', 'Ukur berat pelanggarannya', 'Pilih jalur yang resmi', 'Jaga kerahasiaannya', 'Serahkan prosesnya ke pihak berwenang'], salah: 'Belum tepat. Mulai dari <b>fakta</b>, tentukan <b>beratnya</b>, baru pilih <b>jalurnya</b>.', jelas: 'Urutannya: <b>fakta, ukur, jalur resmi, rahasia, serahkan proses</b>.' },
  { t: 'cocok', judul: 'Pilih salurannya', teks: 'Ke mana urusan ini disampaikan?', pasang: [['Petugas loket menunda layanan warga tanpa alasan (maladministrasi)', 'Ombudsman'], ['Dugaan korupsi proyek jalan', 'KPK'], ['Saksi menerima ancaman dan butuh perlindungan', 'LPSK'], ['Pengawasan internal di instansi pemerintah', 'Inspektorat']], jelas: '<b>Ombudsman</b> untuk maladministrasi, <b>KPK</b> untuk korupsi, <b>LPSK</b> untuk perlindungan.' }
], ringkas: [['cari', '<b>Pastikan fakta</b>, bukan dugaan'], ['jalur', 'Ringan <b>diingatkan</b>, berat <b>dilaporkan</b>'], ['rahasia', '<b>Jaga rahasia</b>, jangan diviralkan'], ['perisai', 'Pelapor dilindungi <b>LPSK</b>']] },

{ id: 'int-teladan', n: 'Nilai integritas dan keteladanan tokoh', adegan: 'int-teladan', langkah: [
  { t: 'dialog', siapa: 'laras', mood: 'senang', teks: 'Selamat datang di Galeri Keteladanan. Di sini Anda belajar <b>membaca nilai</b> dari tindakan para tokoh.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['nilai', 'Integritas', '<b>Pikiran, ucapan, dan tindakan selaras</b>. Nilainya tampak dari perbuatan, bukan dari jabatan.', 'papan'],
    ['orang', 'Keteladanan', '<b>Perbuatan baik yang patut dicontoh</b>. Yang dicontoh adalah nilainya.', 'patung'],
    ['uang', 'Sederhana', 'Hidup <b>sesuai kebutuhan dan kemampuan</b>, tanpa memaksakan gaya hidup.', 'layar'],
    ['perisai', 'Berani', '<b>Mempertahankan yang benar</b> walaupun ada risikonya.'],
    ['timbang', 'Adil', 'Memakai <b>ukuran yang sama</b> untuk semua orang.'],
    ['gedung', 'Trisula KPK', 'Tiga cara memberantas korupsi: <b>penindakan, pencegahan, dan pendidikan</b>.']] },
  { t: 'belajar', benda: {
    layar: ['uang', 'Mohammad Hatta', '<p>Hatta menyimpan <b>gambar sepatu Bally</b> yang ingin dibelinya. Sepatu itu tidak pernah terbeli sampai ia wafat.</p><p><b>Nilai:</b> sederhana. Ia tidak memakai jabatannya untuk memperoleh sepatu itu.</p>'],
    patung: ['tolak', 'Hoegeng Imam Santoso', '<p>Saat bertugas di Medan, rumah dinasnya diisi <b>perabot mewah</b> oleh pengusaha judi. Hoegeng mengeluarkannya dari rumah.</p><p><b>Nilai:</b> berani dan jujur.</p>'],
    telepon: ['telepon', 'Baharuddin Lopa', '<p>Lopa <b>mengunci telepon dinas</b> di rumahnya agar tidak dipakai keluarga untuk urusan pribadi.</p><p><b>Nilai:</b> disiplin. Fasilitas negara dipakai untuk tugas.</p>'] } },
  { t: 'cocok', judul: 'Pasangkan tokohnya', teks: 'Siapa yang melakukan tindakan ini?', pasang: [['Memakai jas bertambal saat menjadi menteri', 'Mohammad Natsir'], ['Menyimpan gambar sepatu yang tidak pernah terbeli', 'Mohammad Hatta'], ['Mengeluarkan perabot dari pengusaha judi', 'Hoegeng'], ['Mengunci telepon dinas di rumah', 'Baharuddin Lopa'], ['Menolak tamu yang ingin membicarakan perkara', 'Artidjo Alkostar']], jelas: 'Ingat <b>tindakannya</b> lebih dulu, lalu nilainya.' },
  { t: 'datang', siapa: 'darma', mood: 'senang', prop: 'parsel', dari: [4.6, -4.2, 0], ke: [3, -1.2], anda: [.5, -1.2], judul: 'Tamu datang', teks: 'Seorang pengusaha membawa bingkisan. Izin usahanya sedang Anda periksa.' },
  { t: 'pilih', siapa: 'darma', mood: 'senang', teks: '"Ini hadiah kecil. Tidak ada hubungannya dengan izin saya."', opsi: [
    ['Tolak dengan sopan dan lanjutkan pemeriksaan sesuai aturan', 1, 'Seperti Hoegeng, Anda <b>menolak pemberian</b> dari pihak yang berkepentingan.'],
    ['Terima, lalu periksa izinnya lebih ketat', 0, 'Pemberian itu tetap <b>terkait jabatan Anda</b>. Memperketat pemeriksaan tidak menghapusnya.'],
    ['Taruh bingkisan itu di pinggir jalan', 0, 'Yang diteladani adalah <b>nilainya</b>. Sekarang ada cara resmi untuk menolak dan melaporkan pemberian.']] },
  { t: 'pergi', siapa: 'darma', ke: [4.6, -4.2], teks: '"Baik, saya bawa pulang. Silakan periksa seperti biasa."' },
  { t: 'bawa', prop: 'parsel', dari: 'meja', judul: 'Bingkisan tanpa nama', teks: 'Sore harinya ada bingkisan di meja Anda. <b>Pengirimnya tidak diketahui</b>, jadi tidak bisa dikembalikan.', tanya: 'Bagaimana meneladani Hoegeng dengan aturan sekarang?', tempat: {
    upg: ['Laporkan ke UPG', 1, 'Nilainya sama dengan sikap Hoegeng, dan caranya mengikuti <b>prosedur yang berlaku</b>.'],
    rak: ['Simpan di rak', 0, 'Menyimpannya diam-diam berarti <b>menyembunyikan pemberian</b>.'],
    patung: ['Taruh di dekat patung', 0, 'Memajang bingkisan tidak menyelesaikan kewajiban Anda untuk <b>melaporkannya</b>.'] } },
  { t: 'pilah', berdiri: [1.2, 2.6], judul: 'Sejalan dengan teladan?', tanya: 'Tindakan ini sejalan atau bertentangan dengan teladan tokoh?', tempat: { upg: 'Sejalan', meja: 'Bertentangan' }, butir: [
    ['uang', 'uang', 'Mengembalikan sisa uang perjalanan dinas', 'upg', 'Uang yang tidak terpakai <b>bukan milik pribadi</b>.'],
    ['ponsel', 'telepon', 'Meminjamkan ponsel kantor kepada anak untuk bermain', 'meja', 'Lopa menjaga telepon dinas dari <b>urusan pribadi keluarga</b>.'],
    ['map', 'timbang', 'Memeriksa berkas teman dengan syarat yang sama', 'upg', 'Memakai <b>ukuran yang sama</b> adalah wujud keadilan.'],
    ['amplop', 'amplop', 'Memberi tahu saudara tentang rencana lelang yang masih rahasia', 'meja', 'Hatta menjaga <b>rahasia jabatan</b>, bahkan dari istrinya.']] },
  { t: 'cocok', judul: 'Trisula KPK', teks: 'Termasuk cara yang mana?', pasang: [['Menyidik dan menuntut pelaku korupsi', 'Penindakan'], ['Memperbaiki sistem layanan agar celahnya tertutup', 'Pencegahan'], ['Mengajarkan nilai kejujuran di sekolah', 'Pendidikan']], jelas: 'Penindakan membuat <b>takut</b>, pencegahan membuat <b>sulit</b>, pendidikan membuat <b>tidak ingin</b> korupsi.' }
], ringkas: [['cari', 'Cari <b>tindakan</b> tokoh, bukan jabatannya'], ['nilai', 'Pilih nilai yang <b>paling langsung</b> tampak'], ['lapor', 'Teladani <b>nilainya</b>, pakai prosedur sekarang'], ['gedung', 'Trisula: <b>penindakan, pencegahan, pendidikan</b>']] }
];
