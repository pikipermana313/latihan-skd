/* Tambahan 17 misi TWK dari pola TO JadiASN Part 6 (celah yang soalnya ditambahkan di cache v134). Kasus ditulis baru, bukan salinan.
 * Format dan urutan: assets/game/faiz.js. Dimuat sesudah faiz-tkp.js. Bedah: pilihan benar selalu ditulis pertama. */
{
const F = GM.tambahFaiz;

/* ---------- Nasionalisme ---------- */
F('nas-persatuan', {
  materi: [
    ['orang', 'Bersatu tanpa harus seragam', '<p>Empat kelompok pemuda sepakat pada dua usul. Usul ketiga hanya disetujui sebagian.</p><p>Jalan persatuan: dua usul ditulis sebagai <b>suara bersama</b>, usul ketiga ditulis atas nama <b>pengusulnya</b>.</p>', null, 'Yang sama <b>disatukan</b>, yang berbeda <b>dihormati</b>.'],
    ['timbang', 'Sama rata belum tentu adil', '<p>Loket dibuka pukul enam untuk semua. Warga pulau baru tiba pukul delapan karena jadwal perahu.</p><p>Aturannya sama, tetapi <b>kesempatannya</b> tidak sama.</p>', null, 'Tanyakan: apakah semua orang <b>benar-benar bisa</b> memakai kesempatan itu?']],
  bedah: { q: 'Lima sanggar menyusun usul untuk festival. Semua setuju soal jadwal, tetapi dua sanggar menolak usul harga tiket. Cara menyampaikan usul yang paling menjaga persatuan adalah …', o: [
    ['Jadwal atas nama lima sanggar, harga tiket atas nama pengusulnya.', 'Kesepakatan disuarakan bersama, perbedaan disampaikan <b>jujur</b>.'],
    ['Semua usul ditulis atas nama lima sanggar supaya terlihat kompak.', 'Kekompakan yang palsu. Dua sanggar dipakai namanya tanpa setuju.'],
    ['Usul harga tiket dihapus supaya tidak ada yang berbeda.', 'Persatuan tidak berarti membungkam pendapat.'],
    ['Dua sanggar yang menolak diminta keluar dari kelompok.', 'Berbeda pada satu usul bukan alasan berpisah.'],
    ['Penyampaian usul ditunda sampai kelimanya sepakat dalam semua hal.', 'Hal yang sudah disepakati ikut terhambat.']],
    cara: 'Pisahkan dua hal: apa yang <b>sudah sama</b> dan apa yang <b>masih berbeda</b>.' },
  kilat: [
    ['Tiga dari empat usul disepakati. Apa nasib usul keempat?', ['Disampaikan atas nama pengusulnya', 'Ditulis seolah-olah disetujui semua', 'Dihapus tanpa pemberitahuan', 'Dipakai untuk membatalkan semuanya'], 'Persatuan <b>tidak menghapus</b> perbedaan.'],
    ['Warga jauh selalu kehabisan jatah karena jam perahu. Apa perbaikannya?', ['Menyisihkan jatah sesuai jam tiba', 'Menyuruh mereka pindah rumah', 'Menutup loket lebih awal', 'Mempertahankan jam buka yang sekarang'], 'Adil berarti <b>kesempatannya</b> nyata.']] });

F('nas-cinta', {
  materi: [['toko', 'Kerja sama yang menjaga nama', '<p>Pabrik besar ingin menjual sambal buatan desa. Menolak mentah-mentah bukan satu-satunya wujud cinta tanah air.</p><p>Periksa tiga hal: <b>nama pembuat</b>, <b>harga beli</b>, dan <b>pemilik resep</b>.</p>', null, 'Cinta produk daerah = <b>maju bersama tanpa kehilangan nama</b>.']],
  bedah: { q: 'Toko di luar negeri mau menjual anyaman desa Anda, tetapi labelnya hanya memuat nama toko. Sikap yang paling mencerminkan cinta tanah air adalah …', o: [
    ['Menerima dengan syarat asal dan nama perajin dicantumkan.', 'Pasarnya terbuka, <b>jati dirinya</b> terjaga.'],
    ['Menolak karena anyaman daerah tidak boleh dijual ke negara lain.', 'Prasangka menutup kesempatan perajin.'],
    ['Menerima semua syarat toko karena pesanan dalam jumlah besar.', 'Untung sesaat, asal karyanya hilang.'],
    ['Mengubah motifnya agar tidak dikenali sebagai karya desa.', 'Justru menghapus kekayaan daerah.'],
    ['Meminta toko membeli anyaman lain yang tidak berasal dari desa.', 'Perajin kehilangan kesempatan.']],
    cara: 'Hindari dua ujung: <b>menolak buta</b> dan <b>menerima buta</b>.' },
  kilat: [
    ['Apa yang wajib jelas sebelum resep desa dijual pabrik?', ['Pemilik resep dan nama pembuatnya', 'Warna seragam para pegawai pabrik', 'Jumlah cabang milik pabrik', 'Jarak pabrik ke kota'], 'Ini menjaga <b>hak perajin</b>.'],
    ['Mana sikap yang paling matang terhadap tawaran asing?', ['Memeriksa isi kerja samanya', 'Menolaknya karena berasal dari luar', 'Menerimanya karena berasal dari luar', 'Menunggu orang lain menolaknya'], 'Dinilai dari <b>isi</b>, bukan asalnya.']] });

F('nas-identitas', {
  materi: [['budaya', 'Jangan menilai dengan kacamata sendiri', '<p>“Kain daerah itu kurang indah karena tidak serumit kain kami.”</p><p>Kelirunya: satu daerah dipakai sebagai <b>ukuran</b> untuk semua daerah.</p>', null, 'Lihat <b>makna dan sejarahnya</b>, bukan kemiripannya dengan milik kita.']],
  bedah: { q: 'Pameran “Wajah Indonesia” hanya menampilkan busana dari tiga daerah karena dianggap paling dikenal. Kelemahan utama pameran itu adalah …', o: [
    ['Menganggap beberapa daerah cukup untuk mewakili semuanya.', 'Keindonesiaan dibentuk oleh <b>semua</b> daerah.'],
    ['Memakai kata “wajah” padahal yang dipamerkan adalah busana.', 'Hanya soal istilah, bukan inti kelemahannya.'],
    ['Menampilkan busana yang sudah dikenal oleh sebagian pengunjung.', 'Dikenal bukan masalah. Masalahnya, yang lain dihilangkan.'],
    ['Tidak memasang harga pada setiap busana yang dipamerkan.', 'Harga tidak berkaitan dengan identitas.'],
    ['Mengundang pengunjung dari luar tiga daerah tersebut.', 'Hal itu justru baik.']],
    cara: 'Bila ada kata <b>mewakili Indonesia</b>, tanyakan siapa yang <b>belum tampak</b>.' },
  kilat: [
    ['“Tarian mereka aneh karena tidak seperti tarian kita.” Apa kelirunya?', ['Memakai daerah sendiri sebagai ukuran', 'Menonton tarian dari daerah lain', 'Membahas tarian di depan umum', 'Mengenal lebih dari satu tarian daerah'], 'Ini <b>etnosentrisme</b>.'],
    ['Apa cara terbaik memamerkan alat musik dari banyak daerah?', ['Menjelaskan fungsi dan sejarah tiap alat', 'Mengurutkannya dari yang paling maju', 'Memilih alat yang bunyinya paling keras', 'Menampilkan milik ibu kota saja'], 'Semuanya <b>setara</b>.']] });

F('nas-sejarah', {
  materi: [['rantai', 'Organisasi berbeda, arah yang sama', '<p><b>Budi Utomo</b> (1908) bergerak lewat pendidikan. Anggotanya terutama priayi Jawa.</p><p><b>Sarekat Dagang Islam</b>, kemudian <b>Sarekat Islam</b>, tumbuh dari pedagang dan menjangkau rakyat luas.</p>', null, 'Jangkauan dan caranya <b>berbeda</b>, tujuannya sama: <b>maju bersama</b>.']],
  bedah: { q: 'Seseorang berkata, “Budi Utomo tidak penting karena anggotanya terbatas.” Tanggapan yang paling tepat adalah …', o: [
    ['Jangkauannya terbatas, tetapi ia memberi contoh berorganisasi.', 'Mengakui <b>batasnya</b> sekaligus <b>sumbangannya</b>.'],
    ['Anggotanya sejak awal berasal dari seluruh lapisan dan daerah.', 'Tidak sesuai dengan sejarah.'],
    ['Organisasi yang anggotanya sedikit memang tidak berpengaruh.', 'Pengaruh tidak hanya diukur dari jumlah.'],
    ['Budi Utomo lebih penting daripada semua organisasi sesudahnya.', 'Berlebihan dan tidak perlu dibandingkan begitu.'],
    ['Peranannya baru dimulai setelah Indonesia merdeka tahun 1945.', 'Budi Utomo berdiri pada tahun 1908.']],
    cara: 'Jawaban sejarah yang baik biasanya <b>seimbang</b>: ada batas, ada sumbangan.' },
  kilat: [
    ['Apa pembeda awal Budi Utomo dan Sarekat Islam?', ['Dasar anggota dan cara bergeraknya', 'Tujuan memajukan bangsanya', 'Keinginan untuk berorganisasi', 'Kepedulian pada nasib rakyat Hindia'], 'Satu lewat <b>pendidikan</b>, satu dari <b>perdagangan rakyat</b>.'],
    ['Dua organisasi berbeda cara bergerak. Apa simpulan yang tepat?', ['Keduanya saling melengkapi', 'Salah satunya pasti keliru', 'Kebangsaan belum dikenal', 'Keduanya harus bermusuhan'], 'Perbedaan cara <b>bukan</b> perpecahan.']] });

F('nas-global', {
  materi: [['satu', 'Warga negara, bukan warna kulit', '<p>Seorang warga lahir dan besar di sini, tetapi terus ditanya, “Aslinya dari mana?”</p><p>Kebangsaan dilihat dari <b>kedudukan sebagai warga negara</b>, bukan wajah, suku, atau marga.</p>', null, 'Hak warga <b>tidak perlu dibuktikan</b> lewat wajah.']],
  bedah: { q: 'Warga menolak seorang calon ketua RT karena ia keturunan pendatang, padahal semua syaratnya terpenuhi. Sikap yang tepat adalah …', o: [
    ['Menerima pencalonannya karena ia memenuhi syarat.', 'Yang dipakai adalah <b>syarat</b>, bukan asal-usul.'],
    ['Menerimanya jika ia lebih dahulu membuktikan kesetiaannya.', 'Warga lain tidak dimintai bukti yang sama.'],
    ['Menolaknya supaya suasana kampung tetap tenang seperti biasa.', 'Ketenangan dibayar dengan hak seseorang.'],
    ['Memberinya jabatan lain sebagai pengganti hak mencalonkan diri.', 'Haknya tetap dikurangi.'],
    ['Menyerahkan haknya kepada keputusan kelompok terbanyak.', 'Suara terbanyak tidak boleh menghapus hak dasar.']],
    cara: 'Cari pilihan yang memberi <b>syarat yang sama</b> kepada semua orang.' },
  kilat: [
    ['Kelompok terbanyak ingin mengurangi hak kelompok kecil. Apa penilaiannya?', ['Keliru, hak dasar tidak dipungut suara', 'Benar karena jumlah mereka lebih banyak', 'Benar jika dilakukan dengan sopan', 'Keliru hanya jika ada yang protes'], 'Hak <b>bukan hadiah</b> dari kelompok terbanyak.'],
    ['Apa ukuran kebangsaan seseorang?', ['Kedudukannya sebagai warga negara', 'Warna kulit dan bentuk wajahnya', 'Lama keluarganya tinggal di kampung itu', 'Banyaknya teman satu suku'], 'Semua warga negara <b>berkedudukan sama</b>.']] });

/* ---------- Integritas ---------- */
F('int-data', {
  materi: [['catat', 'Catat keadaan, bukan janji', '<p>Barang datang 20, rusak 3. Penjual berkata, “Tulis baik semua, besok saya ganti.”</p><p>Catatan yang jujur memuat <b>jumlah</b>, <b>yang rusak</b>, <b>bukti</b>, dan <b>janji penggantian</b>.</p>', null, 'Janji ditulis sebagai <b>janji</b>, bukan sebagai kenyataan.']],
  bedah: { q: 'Puskesmas menerima 30 termometer, 4 di antaranya mati. Pengirim berjanji mengganti besok. Isi berita acara yang paling jujur adalah …', o: [
    ['30 diterima, 26 berfungsi, 4 mati, penggantian dijanjikan besok.', 'Lengkap: jumlah, keadaan, dan <b>janji</b>.'],
    ['30 diterima dalam keadaan baik karena penggantinya segera datang.', 'Janji ditulis sebagai kenyataan.'],
    ['26 diterima dalam keadaan baik tanpa keterangan tentang yang lain.', 'Empat termometer hilang dari catatan.'],
    ['30 diterima, keadaannya akan disampaikan secara lisan kepada atasan.', 'Keterangan lisan tidak dapat ditelusuri.'],
    ['30 ditolak karena pengirim tidak dapat dipercaya lagi.', 'Berlebihan dan tidak sesuai keadaan.']],
    cara: 'Uji tiap pilihan: <b>adakah fakta yang hilang atau ditambah?</b>' },
  kilat: [
    ['Catatan telanjur ditandatangani, lalu ada barang rusak. Apa yang dilakukan?', ['Membuat catatan perbaikan terbuka', 'Mengganti catatan lama diam-diam', 'Memperbaiki barangnya diam-diam', 'Menunggu pemeriksaan tahunan'], 'Kesalahan diperbaiki <b>dengan jejak</b>.'],
    ['Laporan “semua sesuai” mempercepat bantuan. Bolehkah ditulis jika tidak benar?', ['Tidak, cari jalan lain yang jujur', 'Boleh karena tujuannya baik', 'Boleh jika selisih jumlahnya kecil', 'Boleh jika atasan setuju'], 'Tujuan baik <b>tidak</b> membenarkan data palsu.']] });

F('int-teladan', {
  materi: [
    ['cari', 'Mirip sikapnya, bukan jabatannya', '<p>Soal bercerita tentang tokoh, lalu bertanya, “Siapa yang paling mirip?”</p><p>Ringkas kisahnya menjadi <b>satu kalimat sikap</b>. Contoh <b>Hoegeng</b>: “mencegah pengaruh jabatan walaupun keluarga rugi.”</p>', 'hoegeng', 'Cocokkan <b>kalimat sikapnya</b>, abaikan hiasan cerita.'],
    ['orang', 'Mandiri: lihat sebelum dan sesudah', '<p>Dahulu selalu dibuatkan laporan, kini menyusun sendiri dan bertanya <b>seperlunya</b>.</p><p>Mandiri bukan berarti menolak semua bantuan.</p>', null, 'Mandiri = <b>berusaha dahulu</b>, bertanya kemudian.']],
  bedah: { q: 'Seorang jaksa mengetahui tangki mobil dinasnya diisi penuh oleh tuan rumah. Ia meminta bensin itu dikeluarkan lagi karena sudah menerima uang perjalanan. Pegawai yang sikapnya paling mirip adalah …', o: [
    ['Ani, yang mengembalikan uang hotel karena kamarnya sudah ditanggung.', 'Sama-sama menolak menerima <b>dua kali</b>, walaupun tidak ditanya.'],
    ['Beni, yang memakai uang perjalanan sisa untuk menjamu rekan sekantornya.', 'Murah hati, tetapi memakai uang yang bukan haknya.'],
    ['Cici, yang mengembalikan kelebihan uang setelah ditemukan pemeriksa.', 'Ia bergerak karena ketahuan, bukan karena kesadaran.'],
    ['Dodi, yang mengisi bensin mobil dinas dengan uangnya sendiri setiap hari.', 'Berkorban, tetapi bukan soal menolak penerimaan ganda.'],
    ['Eka, yang menolak jamuan tuan rumah karena tidak menyukai makanannya.', 'Alasannya selera, bukan kejujuran.']],
    cara: 'Satu kalimat sikapnya: <b>tidak mau menerima dua kali untuk satu keperluan</b>.' },
  kilat: [
    ['Ia dahulu menyalin laporan rekan, kini belajar menyusunnya. Nilai apa yang tumbuh?', ['Mandiri', 'Sederhana', 'Adil', 'Peduli'], 'Dari <b>bergantung</b> menjadi <b>mampu sendiri</b>.'],
    ['Pejabat hidup sederhana hanya saat direkam. Apakah ia teladan kesederhanaan?', ['Tidak, itu hanya pertunjukan', 'Ya, karena pakaiannya sederhana', 'Ya, karena banyak yang melihat', 'Tidak, karena ia direkam orang'], 'Teladan tampak juga saat <b>tidak dilihat</b>.']] });

F('int-gratifikasi', {
  materi: [['uang', 'Siapa yang meminta?', '<p>Petugas <b>meminta</b> uang tanpa dasar aturan: <b>pungutan liar</b>.</p><p>Warga <b>memberi</b> karena jabatan petugas: <b>gratifikasi</b>.</p><p>Memberi supaya keputusan berubah: <b>suap</b>.</p>', null, 'Petugas minta = <b>pungli</b>. Warga memberi = <b>gratifikasi</b>. Ada pesanan = <b>suap</b>.']],
  bedah: { q: 'Petugas meminta Rp15.000 untuk “uang kertas” pada layanan gratis. Uangnya masuk kas ruangan. Penilaian yang tepat adalah …', o: [
    ['Pungutan liar, karena ditarik tanpa dasar aturan.', 'Yang dilihat adalah <b>dasarnya</b>, bukan tujuan uangnya.'],
    ['Bukan pelanggaran, karena uangnya dipakai bersama satu ruangan.', 'Dipakai bersama tidak membuatnya sah.'],
    ['Bukan pelanggaran, karena jumlahnya sangat kecil bagi warga.', 'Jumlah kecil tetap pungutan liar.'],
    ['Gratifikasi, karena warga akhirnya membayar dengan sukarela.', 'Uangnya diminta, bukan diberikan atas kemauan sendiri.'],
    ['Pelanggaran hanya jika warga mengajukan keberatan tertulis.', 'Pelanggaran tidak menunggu keluhan.']],
    cara: 'Tanya dua hal: <b>siapa yang meminta</b> dan <b>adakah aturannya</b>?' },
  kilat: [
    ['Pedagang memberi jam kepada pemeriksa setelah pemeriksaan selesai. Apa namanya?', ['Gratifikasi terkait jabatan', 'Pungutan liar oleh petugas', 'Retribusi yang sah', 'Denda keterlambatan'], 'Diberikan <b>sesudahnya</b> pun tetap terkait jabatan.'],
    ['Mana yang bukan pungutan liar?', ['Denda yang tertulis dalam aturan', 'Uang map pada layanan gratis', 'Uang rokok supaya tidak antre', 'Tarif yang melebihi angka di karcis'], 'Ada <b>dasar aturan</b> dan tanda bayarnya.']] });

F('int-konflik', {
  materi: [['keluarga', 'Telanjur mengusulkan toko keluarga', '<p>Anda mengusulkan toko karena bagus. Setelah rapat, baru ingat toko itu milik mertua.</p><p>Urutannya: <b>beri tahu</b>, <b>catat</b>, lalu <b>jangan ikut menilai</b>.</p>', null, 'Lupa bisa dimaafkan. <b>Diam setelah ingat</b> adalah masalahnya.']],
  bedah: { q: 'Panitia memilih tenda milik paman Sinta karena paling murah. Sinta, anggota panitia, baru menyadarinya dan belum berkata apa pun. Langkah Sinta yang tepat adalah …', o: [
    ['Memberi tahu panitia dan tidak ikut menilai lagi.', '<b>Terbuka</b> lalu <b>mundur</b> dari penilaian.'],
    ['Diam, karena harga pamannya memang paling murah di antara semua.', 'Harga murah tidak menghapus kewajiban terbuka.'],
    ['Meminta pamannya memakai nama usaha lain supaya tidak diketahui.', 'Menyamarkan hubungan memperburuk keadaan.'],
    ['Menilai sendiri penawaran itu karena paling mengenal usahanya.', 'Kedekatan justru alasan untuk tidak menilai.'],
    ['Mengusulkan supaya acara tersebut dibatalkan seluruhnya.', 'Berlebihan. Yang perlu diperbaiki adalah prosesnya.']],
    cara: 'Cari pasangan kata: <b>memberi tahu</b> dan <b>tidak ikut menilai</b>.' },
  kilat: [
    ['Harga toko suami paling murah. Masih perlukah memberi tahu panitia?', ['Perlu, hubungannya harus terbuka', 'Tidak, karena kantor diuntungkan', 'Tidak, karena tidak ditanya', 'Perlu, hanya jika harganya naik'], 'Kepercayaan bergantung pada <b>keterbukaan</b>.'],
    ['Anda mundur dari penilaian. Siapa yang menilai penawarannya?', ['Anggota lain yang tidak berkepentingan', 'Keluarga Anda yang memahami usahanya', 'Anda, tetapi tanpa diketahui panitia', 'Pemilik usaha yang menjadi pesaing'], 'Penilainya harus <b>bebas kepentingan</b>.']] });

/* ---------- Bela negara ---------- */
F('bn-nilai', {
  materi: [['medis', 'Keahlian yang pas pada waktunya', '<p>Penerjemah bahasa isyarat hendak berlibur. Posko memerlukannya <b>malam ini</b>, pengganti baru tiba besok siang.</p><p>Ia cukup <b>menunda</b>, membantu, lalu menyerahkan tugas.</p>', null, 'Tiga tanya: <b>mendesak? saya ahlinya? belum ada pengganti?</b>']],
  bedah: { q: 'Teknisi pompa diminta membantu banjir malam ini, tepat pada hari ulang tahun anaknya. Teknisi lain yang sama ahlinya sudah siap berangkat. Sikap yang paling bijak adalah …', o: [
    ['Memastikan rekannya menerima tugas, lalu pulang ke keluarganya.', 'Kebutuhan warga terjamin, jadi <b>tidak perlu</b> berkorban percuma.'],
    ['Tetap berangkat, sebab bela negara selalu menuntut pengorbanan besar.', 'Pengorbanan dinilai dari kebutuhannya, bukan beratnya.'],
    ['Pulang tanpa memberi kabar karena sudah ada orang lain di sana.', 'Serah terimanya tidak pasti.'],
    ['Datang sebentar supaya namanya tercatat sebagai relawan malam ini.', 'Mencari nama, bukan membantu.'],
    ['Meminta posko menunggu sampai acara keluarganya selesai.', 'Banjir tidak dapat menunggu.']],
    cara: 'Perhatikan kalimat tentang <b>pengganti</b>. Di situlah jawabannya ditentukan.' },
  kilat: [
    ['Kapan menunda libur menjadi wujud bela negara yang tepat?', ['Saat mendesak dan tidak ada pengganti', 'Setiap kali ada orang lain yang meminta', 'Saat ada wartawan yang meliput', 'Ketika liburnya kurang menarik'], 'Ukurannya <b>kebutuhan nyata</b>.'],
    ['Relawan sudah bekerja dua hari, pengganti telah datang. Apa yang ia lakukan?', ['Beristirahat supaya bisa membantu lagi', 'Terus bekerja sampai jatuh sakit', 'Pulang dan tidak mau dipanggil lagi', 'Menolak pengganti yang baru datang'], 'Pengabdian juga <b>menjaga tenaga</b>.']] });

F('bn-peran', {
  materi: [
    ['tanaman', 'Rupiah melemah, lihat petani sendiri', '<p>Bahan impor mahal. Pengusaha mencoba bahan petani setempat sedikit demi sedikit.</p><p>Agar bertahan, harus ada <b>mutu yang cukup</b> dan <b>kepastian pembelian</b>.</p>', null, 'Bela negara ekonomi = <b>mandiri</b> dan <b>adil kepada petani</b>.'],
    ['tentara', 'Tiga komponen pertahanan', '<p><b>Utama</b>: TNI.</p><p><b>Cadangan</b>: warga dan sumber daya yang dilatih dan ditetapkan untuk memperkuat TNI.</p><p><b>Pendukung</b>: keahlian, truk, rumah sakit, gudang, dan lainnya yang membantu.</p>', 'komcad', '<b>TNI – diperbesar – dibantu</b> = utama – cadangan – pendukung.']],
  bedah: { q: 'Dalam latihan pertahanan, bengkel swasta memperbaiki kendaraan dan ahli cuaca memberi perkiraan angin. Seorang peserta menyebut mereka komponen utama karena perannya penting. Koreksi yang tepat adalah …', o: [
    ['Perannya penting, tetapi kedudukannya komponen pendukung.', 'Golongan ditentukan <b>kedudukan</b>, bukan besar perannya.'],
    ['Benar, karena tanpa bengkel dan ahli cuaca latihan akan gagal.', 'Penting tidak sama dengan utama.'],
    ['Keduanya komponen cadangan karena tidak bekerja setiap hari.', 'Cadangan harus dilatih dan ditetapkan.'],
    ['Keduanya tidak termasuk sistem pertahanan karena warga sipil.', 'Sistem pertahanan kita melibatkan seluruh rakyat.'],
    ['Hanya bengkel yang termasuk karena menangani kendaraan tempur.', 'Keahlian cuaca juga mendukung.']],
    cara: 'Jangan terpancing kata <b>penting</b>. Tanyakan: apakah ia <b>TNI</b>?' },
  kilat: [
    ['Harga bahan impor turun lagi. Apa yang menjaga petani lokal tidak ditinggalkan?', ['Kesepakatan jumlah dan harga', 'Larangan membeli semua impor', 'Label palsu buatan dalam negeri', 'Harga beli di bawah biaya tanam'], 'Kemandirian butuh <b>kepastian</b>.'],
    ['Rumah sakit menyiapkan dokter bedah dalam latihan. Komponen apa?', ['Pendukung', 'Utama', 'Cadangan', 'Di luar pertahanan'], 'Membantu dengan <b>sarana dan keahlian</b>.']] });

F('bn-ancaman', {
  materi: [['dunia', 'Penyebabnya lintas negara', '<p>Tanggul dan bakau melindungi pantai, tetapi air laut naik karena <b>gas buang banyak negara</b>.</p><p>Dampak ditangani <b>di tempat</b>, penyebab ditangani lewat <b>kesepakatan antarnegara</b>.</p>', null, 'Sebab lintas batas, <b>obatnya lintas batas</b>.']],
  bedah: { q: 'Racun dari pabrik di tiga negara mencemari sungai yang mengalir ke negara kita. Instalasi penyaring sudah dibangun, tetapi racunnya terus datang. Langkah tambahan yang paling tepat adalah …', o: [
    ['Membuat kesepakatan pembatasan limbah dengan ketiga negara.', 'Menyentuh <b>sumbernya</b>, sementara penyaring tetap bekerja.'],
    ['Membangun penyaring kedua yang jauh lebih besar di tepi sungai.', 'Hanya menambah penanganan dampak.'],
    ['Mengerahkan pasukan ke perbatasan untuk menutup sungai tersebut.', 'Ini ancaman nirmiliter, bukan serangan bersenjata.'],
    ['Menghentikan penyaring karena sumbernya berada di negara lain.', 'Warga kehilangan perlindungan.'],
    ['Membuang limbah kita ke hilir supaya negara lain merasakannya.', 'Pembalasan memperluas kerusakan.']],
    cara: 'Bila upaya dalam negeri <b>sudah ada</b> tetapi gagal, cari jawaban <b>kerja sama</b>.' },
  kilat: [
    ['Warga rajin membersihkan pantai, sampah tetap datang dari luar. Apa yang dilakukan?', ['Tetap membersihkan dan bekerja sama antarnegara', 'Berhenti membersihkan sampai negara lain datang', 'Membuang lagi sampahnya ke tengah laut', 'Melarang warga pergi ke pantai itu'], 'Dampak <b>dan</b> penyebab ditangani.'],
    ['Negara asal terlambat mengabarkan wabah. Celah apa yang harus ditutup?', ['Kesepakatan berbagi peringatan dini', 'Jumlah petugas parkir pelabuhan', 'Harga hewan di pasar setempat', 'Warna bendera pada kapal pengangkut'], 'Informasi cepat = <b>perlindungan cepat</b>.']] });

/* ---------- Pilar negara ---------- */
F('pil-uud', {
  materi: [['buku', 'Pasal + penyelesaian', '<p>Dua bagian jawaban harus benar.</p><p><b>28D(1)</b> perlakuan sama di hadapan hukum. <b>28D(3)</b> kesempatan sama dalam pemerintahan. <b>28H(2)</b> kemudahan untuk mencapai persamaan.</p>', null, 'Antrean: <b>28D(1)</b>. Jabatan: <b>28D(3)</b>. Difabel: <b>28H(2)</b>.']],
  bedah: { q: 'Warga tunanetra ditolak mengisi formulir dengan bantuan pembaca karena “semua orang mengisi sendiri”. Pasangan pasal dan penyelesaian yang tepat adalah …', o: [
    ['Pasal 28H ayat (2); bantuan pembaca disediakan.', '<b>Kemudahan khusus</b> supaya kesempatannya sama.'],
    ['Pasal 28H ayat (2); warga diminta datang bersama keluarganya.', 'Pasalnya tepat, penyelesaiannya membebani warga.'],
    ['Pasal 29 ayat (2); petugas menanyakan agama warga tersebut.', 'Pasal itu tentang kemerdekaan beragama.'],
    ['Pasal 27 ayat (3); warga diarahkan mengikuti bela negara.', 'Tidak berkaitan dengan akses layanan.'],
    ['Pasal 31 ayat (1); warga didaftarkan ke sekolah terdekat.', 'Pasal itu tentang hak atas pendidikan.']],
    cara: 'Coret dahulu <b>pasal yang salah</b>, lalu bandingkan penyelesaiannya.' },
  kilat: [
    ['Syarat asal daerah baru disebut setelah tes jabatan selesai. Hak mana yang terganggu?', ['Kesempatan sama dalam pemerintahan', 'Kebebasan memeluk agama dan beribadah', 'Hak memperoleh pendidikan', 'Kewajiban membayar pajak'], '<b>Pasal 28D ayat (3)</b>.'],
    ['Nomor antrean kembar karena mesin rusak. Apa dasar paling adil?', ['Waktu pengambilan yang tercatat', 'Warga yang suaranya paling keras', 'Warga yang dikenal oleh petugas', 'Warga yang rumahnya paling dekat'], 'Kepastian hukum butuh <b>ukuran yang jelas</b>.']] });

F('pil-pancasila', {
  materi: [
    ['gedung', 'Paradigma pembangunan', '<p>Pasar baru itu megah, tetapi pedagang lama tidak sanggup menyewa.</p><p>Pancasila menjadi <b>kerangka</b> dan <b>ukuran</b>: pembangunan dinilai dari <b>manusia</b> dan <b>keadilan</b>, bukan megahnya gedung.</p>', null, 'Tanya: <b>siapa yang terbantu, siapa yang tersingkir?</b>'],
    ['bicara', 'Mufakat boleh ditinjau', '<p>Giliran mesin sudah dimusyawarahkan. Ternyata panen satu anggota hampir busuk.</p><p>Jalannya: <b>musyawarah lagi</b>. Bukan memaksa aturan lama, bukan pula mengubahnya sendiri.</p>', null, 'Sila 4 adalah <b>caranya</b>, sila 5 adalah <b>tujuannya</b>.']],
  bedah: { q: 'Rapat desa memutuskan iuran Rp50.000 per rumah. Dua keluarga yang baru kena musibah tidak sanggup membayar. Langkah yang paling sesuai dengan kesatuan sila-sila Pancasila adalah …', o: [
    ['Mengajak warga meninjau besaran iuran bagi kedua keluarga itu.', 'Musyawarah dipakai lagi untuk mencapai <b>keadilan</b>.'],
    ['Menagih sesuai keputusan, sebab hasil mufakat tidak boleh diubah.', 'Mufakat dipisahkan dari kemanusiaan.'],
    ['Membebaskan keduanya diam-diam dengan memakai uang kas desa.', 'Keputusan sepihak dan tidak terbuka.'],
    ['Membatalkan iuran untuk semua rumah tanpa mengadakan rapat.', 'Mengabaikan keputusan bersama.'],
    ['Melarang kedua keluarga memakai fasilitas sampai iurannya lunas.', 'Menghukum orang yang sedang kesusahan.']],
    cara: 'Coret dua ujung: <b>kaku pada aturan</b> dan <b>mengubah sendirian</b>.' },
  kilat: [
    ['Jalan baru cepat selesai, tetapi siswa memutar lima kilometer. Apa yang luput dinilai?', ['Dampaknya pada kehidupan warga', 'Warna cat pembatas jalannya', 'Jumlah alat berat yang dipakai', 'Panjang jalan di negara lain'], 'Pembangunan <b>untuk manusia</b>.'],
    ['Setiap petak mendapat air dua jam, tetapi petak ujung kering. Apa arti adil di sini?', ['Setiap petak mendapat manfaat yang layak', 'Setiap petak mendapat waktu persis sama', 'Petak hulu boleh mengambil lebih banyak', 'Petak ujung mengganti tanamannya sendiri'], 'Adil <b>tidak selalu</b> sama persis.']] });

F('pil-nkri', {
  materi: [['kapal', 'Hati-hati menyimpulkan data', '<p>Perjalanan antarpulau turun 40 persen. Ada yang menulis, “Persatuan memudar.”</p><p>Padahal <b>dua kapal rusak</b>. Yang berkurang adalah <b>sarananya</b>, bukan ikatannya.</p>', null, 'Sebelum menyalahkan orang, periksa <b>kapalnya</b>.']],
  bedah: { q: 'Kunjungan warga antara dua pulau turun setelah dermaga ditutup. Sebuah laporan menyebut warganya tidak lagi saling membutuhkan. Keterangan yang paling melemahkan laporan itu adalah …', o: [
    ['Kunjungan naik kembali setelah dermaga sementara dibuka.', 'Masalahnya <b>akses</b>. Begitu ada jalan, hubungan pulih.'],
    ['Warga kedua pulau berbicara dengan logat yang agak berbeda.', 'Logat tidak menjelaskan turunnya kunjungan.'],
    ['Pulau yang lebih besar mempunyai pasar yang lebih ramai.', 'Tidak menjawab sebab penurunan.'],
    ['Sebagian warga memang tidak menyukai perjalanan laut.', 'Hal itu sudah ada sebelum dermaga ditutup.'],
    ['Laporan tersebut ditulis oleh orang dari pulau yang lain.', 'Menyerang penulis, bukan isi laporannya.']],
    cara: 'Cari keterangan yang menunjukkan <b>penyebab lain</b> lebih masuk akal.' },
  kilat: [
    ['Menurut Wawasan Nusantara, apa arti laut di antara pulau kita?', ['Penghubung yang menyatukan wilayah', 'Pemisah antara pulau kaya dan miskin', 'Laut bebas milik semua negara', 'Batas akhir kewenangan pemerintah'], 'Darat, laut, dan udara <b>satu kesatuan</b>.'],
    ['Kapal perintis berhenti, harga beras naik. Apa kebijakan yang sesuai?', ['Memulihkan kapal dengan ongkos terjangkau', 'Memindahkan semua warga ke pulau utama', 'Mengadakan lomba pidato tentang laut', 'Menyuruh warga memenuhi semuanya sendiri'], 'Penghubung harus <b>nyata</b>.']] });

/* ---------- Bahasa ---------- */
F('bhs-paragraf', {
  materi: [
    ['cari', 'Payung yang menutup semua kalimat', '<p>Gagasan utama harus <b>menaungi semua kalimat</b>.</p><p>“Sorgum diolah menjadi kue” hanya satu kalimat penjelas. “Sorgum mengurangi ketergantungan pada beras” menaungi semuanya.</p>', null, 'Terlalu sempit? <b>Penjelas</b>. Tidak ada di teks? <b>Coret</b>.'],
    ['grafik', 'Simpulan jangan melampaui data', '<p>Setelah ada ruang pendingin, ikan terbuang berkurang. Tangkapan tetap sama.</p><p>Boleh: “tampaknya mengurangi ikan terbuang.” Tidak boleh: “semua nelayan pasti kaya.”</p>', null, 'Waspadai kata <b>pasti, semua, selalu, tidak akan pernah</b>.']],
  bedah: { q: 'Bulan ini jalan desa diperbaiki dan pembeli baru dari kota mulai memesan. Penghasilan perajin naik. Simpulan yang paling tepat adalah …', o: [
    ['Kenaikan itu mungkin dipengaruhi oleh jalan dan pembeli baru.', 'Ada <b>dua</b> perubahan sekaligus, jadi pakai kata “mungkin”.'],
    ['Perbaikan jalan adalah satu-satunya penyebab kenaikan tersebut.', 'Pembeli baru diabaikan.'],
    ['Pembeli dari kota datang karena penghasilan perajin sudah naik.', 'Sebab dan akibatnya terbalik.'],
    ['Penghasilan perajin akan naik setiap kali jalan diperbaiki.', 'Meramal tanpa dasar.'],
    ['Jalan yang baik tidak berpengaruh kepada penghasilan perajin.', 'Meniadakan hubungan tanpa bukti.']],
    cara: 'Dua perubahan bersamaan? Jangan memilih yang <b>memastikan satu sebab</b>.' },
  kilat: [
    ['Pilihan hanya memuat isi satu kalimat penjelas. Apakah itu gagasan utama?', ['Bukan, cakupannya terlalu sempit', 'Ya, karena ada di dalam teks', 'Ya, jika kalimatnya paling panjang', 'Bukan, karena letaknya di tengah'], 'Cari <b>payungnya</b>.'],
    ['Data berasal dari satu desa. Kata mana yang paling aman dalam simpulan?', ['kemungkinan', 'pasti', 'seluruh Indonesia', 'selamanya'], 'Data terbatas, <b>simpulan hati-hati</b>.']] });

F('bhs-efektif', {
  materi: [['cari', 'Dua kesalahan dalam satu kalimat', '<p>“Kader <b>menimbang</b> balita, <b>pencatatan</b> berat, dan memberi saran kepada <b>para ibu-ibu</b>.”</p><p>Periksa dua kali: <b>bentuk rinciannya sejajar?</b> Lalu: <b>ada kata yang berlebihan?</b></p>', null, 'Pengecoh biasanya hanya membetulkan <b>satu</b> dari dua kesalahan.']],
  bedah: { q: 'Perbaikan yang tepat untuk “Panitia menyewa kursi, pemasangan tenda, dan mengundang para tamu-tamu” adalah …', o: [
    ['Panitia menyewa kursi, memasang tenda, dan mengundang tamu.', 'Rinciannya <b>sejajar</b> dan jamaknya tidak ganda.'],
    ['Panitia menyewa kursi, memasang tenda, dan mengundang para tamu-tamu.', 'Sejajar, tetapi “para tamu-tamu” masih berlebihan.'],
    ['Panitia menyewa kursi, pemasangan tenda, dan mengundang para tamu.', 'Hemat, tetapi “pemasangan” belum sejajar.'],
    ['Panitia penyewaan kursi, memasang tenda, dan mengundang tamu.', '“Penyewaan” membuat kalimat kehilangan predikat yang sejajar.'],
    ['Panitia menyewa kursi, tenda dipasang, dan mengundang tamu-tamu.', '“Tenda dipasang” mengubah bentuk menjadi pasif.']],
    cara: 'Coret yang masih punya <b>kesalahan pertama</b>, lalu cari <b>kesalahan kedua</b>.' },
  kilat: [
    ['Mana rincian yang sejajar?', ['membuat, mengemas, dan memasarkan', 'membuat, pengemasan, dan memasarkan', 'pembuatan, mengemas, dan pemasaran', 'membuat, dikemas, dan pemasaran'], 'Semuanya <b>kata kerja me-</b>.'],
    ['Mana pasangan kata yang berlebihan?', ['supaya agar', 'agar berhasil', 'sehingga selamat', 'karena hujan'], '“Supaya” dan “agar” <b>sama artinya</b>.']] });
}
