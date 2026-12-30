/* Pelengkap 24 misi TKP: langkah Jurus (ciri soal, cara ingat, pembeda poin 5 dan 4), kuis kilat, dan kartu koleksi.
 * Dimuat sesudah semua misi TKP dan assets/game/babak.js. Kuis kilat tidak memengaruhi bintang (bintang tetap dari poin langkah coba).
 * L(id misi, ciri soal, cara ingat (juga menjadi isi kartu), pembeda poin 5 dan 4, [[tanya, [benar, salah, salah, salah], alasan], ...], [label besar, nama kartu, ikon]) */
{
const semua = Object.values(GM.misi).flat();
const L = (id, tanda, ingat, jebak, soal, k) => {
  const l = semua.find(x => x.id === id).langkah;
  l.splice(l.findIndex(s => s.t === 'coba'), 0, { t: 'jurus', ikon: k[2], nama: k[1], tanda, ingat, jebak });
  GM.kartu[id] = [k[1], k[0], null, k[2], ingat, 'TKP'];
  l.push({ t: 'kilat', judul: 'Kuis kilat', soal }, { t: 'kartu', id: [id] });
};

/* ---------- Layanan ---------- */
L('pel-keluhan', 'Ada warga marah, kecewa, atau protes.',
  '<b>De-Ma-Tun</b>: <b>De</b>ngar, <b>Ma</b>af, <b>Tun</b>taskan.',
  'Poin 4 menolong <b>orang ini</b>. Poin 5 menolong orang ini <b>dan</b> mencegahnya terulang.', [
  ['Warga marah karena berkasnya hilang di kantor Anda. Mana yang bernilai 5?', ['Minta maaf, mencarinya sekarang, dan membuat catatan serah terima berkas', 'Minta maaf dan berjanji akan terus mencarinya sampai ketemu dalam minggu ini', 'Memintanya menyerahkan berkas yang baru supaya cepat diproses', 'Menjelaskan bahwa petugas kemarin sudah pindah bagian'], 'Ditolong sekarang dan ada <b>pencegahan</b>.'],
  ['Warga berbicara dengan nada tinggi. Apa yang dilakukan paling dulu?', ['Mendengarkannya sampai selesai', 'Menjelaskan aturan yang berlaku', 'Memanggil satpam', 'Memintanya pulang'], 'Orang yang merasa <b>didengar</b> lebih mudah tenang.'],
  ['Empati kepada warga yang mengeluh berarti …', ['Memahami perasaannya', 'Menyetujui semua tuntutannya', 'Ikut marah bersamanya', 'Membiarkannya sendiri'], 'Memahami <b>tidak sama</b> dengan menuruti semuanya.'],
  ['“Maaf, silakan datang lagi besok.” Apa yang kurang dari jawaban ini?', ['Tidak ada penyelesaian sekarang', 'Tidak ada kata maaf', 'Terlalu ramah', 'Terlalu cepat'], 'Sudah ada maaf, tetapi warga harus <b>datang dua kali</b>.']], ['De-Ma-Tun', 'Dengar, maaf, tuntaskan', 'bicara']);

L('pel-inklusi', 'Ada lansia, disabilitas, ibu hamil, atau warga yang kesulitan.',
  '<b>Tanya dulu, baru bantu.</b> Layanan yang menyesuaikan warga, bukan sebaliknya.',
  'Poin 4 membantu <b>sekali ini</b>. Poin 5 juga <b>menghilangkan hambatannya</b>.', [
  ['Warga tunarungu kesulitan memahami panggilan antrean. Mana yang bernilai 5?', ['Melayaninya lewat tulisan dan mengusulkan layar nomor antrean', 'Menuliskan penjelasan di kertas dan melayaninya sampai selesai', 'Memanggil namanya dengan suara yang lebih keras', 'Memintanya datang bersama keluarga'], 'Terbantu sekarang dan <b>hambatannya hilang</b> bagi yang lain.'],
  ['Cara paling tepat memulai bantuan kepada warga disabilitas?', ['Bertanya bantuan apa yang ia perlukan', 'Langsung mendorong kursi rodanya ke loket', 'Berbicara kepada pendampingnya saja', 'Menunggu ia meminta tolong'], 'Bertanya menjaga <b>martabatnya</b>.'],
  ['Lansia tidak bisa mengisi formulir daring. Mana yang paling tepat?', ['Mendampinginya mengisi di loket', 'Memberinya alamat situs', 'Menyuruhnya meminta tolong cucu', 'Menolak berkas kertasnya'], '<b>Layanan</b> yang menyesuaikan.'],
  ['Pelayanan inklusif berarti layanan yang …', ['Bisa dipakai semua orang', 'Khusus untuk lansia', 'Lebih cepat bagi pejabat', 'Hanya tersedia daring'], 'Inklusif berarti <b>tidak ada yang tertinggal</b>.']], ['Tanya dulu', 'Layanan menyesuaikan', 'orang']);

L('pel-etika', 'Ada yang minta didahulukan, memberi hadiah, atau menawarkan jalan pintas.',
  '<b>Tegas pada aturan, ramah pada orang.</b> Lalu tunjukkan pintu yang sah.',
  'Poin 4 menolak dengan sopan. Poin 5 menolak sopan <b>dan memberi jalan sah</b>.', [
  ['Warga menyelipkan uang agar berkasnya cepat selesai. Mana yang bernilai 5?', ['Menolaknya dengan sopan dan menjelaskan cara memantau berkasnya', 'Menolaknya dengan sopan dan mengembalikan uang itu saat itu juga', 'Menerimanya lalu memasukkannya ke kas ruangan', 'Menerimanya karena berkasnya memang lengkap'], 'Ditolak dan warga tahu <b>jalan yang sah</b>.'],
  ['Calo menawarkan “bantuan” kepada warga di depan kantor. Tindakan terbaik?', ['Mengarahkan warga ke loket resmi dan melaporkan calo itu', 'Membiarkannya karena hal itu terjadi di luar gedung kantor', 'Meminta calo mengantre untuk warga', 'Menanyakan tarif calo itu'], 'Warga dilindungi dan <b>calo ditindaklanjuti</b>.'],
  ['Mengapa hadiah kecil dari pemohon tetap ditolak?', ['Diberikan karena jabatan Anda', 'Harganya terlalu murah untuk dicatat', 'Tidak dibungkus rapi', 'Rekan lain tidak kebagian'], 'Yang dinilai <b>hubungannya dengan jabatan</b>, bukan harganya.'],
  ['Antrean boleh didahulukan untuk …', ['Kondisi darurat atau kelompok prioritas', 'Teman satu angkatan', 'Orang yang marah karena terlalu lama', 'Pejabat yang terburu-buru'], 'Pengecualian harus punya <b>dasar aturan</b>.']], ['Tegas + ramah', 'Tunjukkan pintu sah', 'timbang']);

L('pel-sistem', 'Sistem mati, layanan lambat, atau informasi salah.',
  '<b>Layani, jujur, benahi.</b> Tiga-tiganya, jangan hanya satu.',
  'Poin 4 menjaga layanan tetap jalan. Poin 5 juga <b>membenahi penyebabnya</b>.', [
  ['Jaringan mati saat antrean panjang. Mana yang bernilai 5?', ['Memakai cara manual yang sah, memberi kabar, dan mengusulkan jaringan cadangan', 'Mencatat berkas secara manual dan memberi kabar perkiraan waktu selesainya kepada warga', 'Meminta warga menunggu sampai jaringan pulih', 'Menutup loket lebih awal'], 'Layanan jalan, warga tahu, dan <b>ada perbaikan</b>.'],
  ['Gangguan yang sama terjadi tiga kali sebulan. Yang harus dicari adalah …', ['Akar masalahnya', 'Siapa yang disalahkan', 'Alasan untuk warga', 'Loket yang paling sepi'], 'Tanpa itu, gangguan <b>akan datang lagi</b>.'],
  ['Layanan sedang lambat. Ada ibu yang butuh surat rujukan rumah sakit. Ia sebaiknya …', ['Didahulukan', 'Menunggu giliran', 'Diminta datang besok', 'Diarahkan ke kantor lain'], 'Dahulukan yang <b>paling mendesak</b>.'],
  ['Cara menyampaikan keterlambatan kepada warga?', ['Jujur dan menyebut perkiraan waktu', 'Diam sampai ditanya', 'Berkata sebentar lagi', 'Menyalahkan bagian lain'], 'Kepastian waktu menjaga <b>kepercayaan</b>.']], ['Layani-Jujur', 'Layani, jujur, benahi', 'layar']);

/* ---------- Kolaborasi ---------- */
L('jej-lintas', 'Melibatkan unit, bagian, atau instansi lain.',
  '<b>Tujuan sama, pintu resmi, pantau.</b>',
  'Poin 4 menyelesaikan urusan <b>kali ini</b>. Poin 5 membuat <b>cara kerja bersama</b> untuk seterusnya.', [
  ['Unit lain terus terlambat mengirim data. Mana yang bernilai 5?', ['Menemui unit itu, mencari kendalanya, dan menyepakati jadwal kirim', 'Menghubungi unit itu lebih awal supaya datanya dikirim tepat waktu', 'Melaporkan unit itu kepada pimpinan', 'Memakai data tahun lalu'], 'Kendala ditemukan dan ada <b>kesepakatan tetap</b>.'],
  ['Rekan meminta data milik unit lain yang ada di komputer Anda. Sebaiknya …', ['Mengarahkannya meminta kepada unit pemilik data', 'Langsung memberikannya karena sama-sama pegawai', 'Memberikannya diam-diam', 'Menghapus data itu'], 'Hanya <b>pemilik data</b> yang berwenang memberi.'],
  ['Koordinasi yang baik dimulai dengan …', ['Menyamakan tujuan', 'Membagi kesalahan', 'Menunggu perintah', 'Menunjuk yang terlemah'], 'Tujuan sama membuat tugas <b>tidak saling menunggu</b>.'],
  ['Tugas bersama sudah dibagi. Langkah berikutnya yang sering terlupa?', ['Memantau sampai selesai', 'Mengumumkan keberhasilan', 'Membagi hadiah', 'Mengganti anggota'], 'Pembagian tugas <b>bukan akhir</b> pekerjaan.']], ['Pintu resmi', 'Tujuan, pintu, pantau', 'satu']);

L('jej-konflik', 'Rekan berselisih, atau pendapat Anda ditolak.',
  '<b>Dua telinga untuk dua pihak.</b> Fakta dulu, sepakat kemudian.',
  'Poin 4 menerima dan menengahi. Poin 5 menghasilkan <b>kesepakatan atau sumbangan nyata</b>.', [
  ['Dua anggota tim saling menyalahkan soal laporan terlambat. Mana yang bernilai 5?', ['Mendengar keduanya, mencari penyebabnya, dan menyepakati pembagian tugas', 'Mendengar keduanya secara terpisah dan meminta mereka berdamai demi pekerjaan', 'Meminta keduanya diam supaya kerja lanjut', 'Membela yang lebih senior'], 'Ada fakta dan <b>kesepakatan kerja</b>.'],
  ['Sahabat Anda berselisih dengan rekan baru. Sikap Anda sebagai penengah?', ['Netral dan mendengar keduanya', 'Membela sahabat, tetapi secara halus', 'Membela rekan baru', 'Menghindari keduanya'], 'Kedekatan <b>tidak boleh</b> memengaruhi penilaian.'],
  ['Perbedaan pendapat dalam tim sebaiknya dipandang sebagai …', ['Bahan untuk ide yang lebih baik', 'Tanda tim yang gagal', 'Alasan mengganti ketua', 'Hal yang harus disembunyikan'], 'Asal <b>dikelola</b>, perbedaan memperkaya.'],
  ['Keputusan rapat berbeda dari usul Anda. Yang paling tepat?', ['Mendukung dan ikut membuatnya berhasil', 'Bekerja seperlunya', 'Mencari dukungan rekan untuk menolaknya', 'Tidak hadir di rapat berikutnya'], 'Keputusan bersama <b>dijalankan bersama</b>.']], ['2 telinga', 'Dengar dua pihak', 'orang']);

L('jej-mitra', 'Ada perusahaan, komunitas, atau sponsor dari luar.',
  '<b>Terang, tercatat, tidak condong.</b>',
  'Poin 4 menolak atau melapor. Poin 5 juga <b>mencari jalan sah</b> supaya kegiatan tetap jalan.', [
  ['Komunitas ingin membantu kegiatan kantor secara sukarela. Mana yang bernilai 5?', ['Memeriksa syaratnya, membuat perjanjian tertulis, dan melapor kepada atasan', 'Menerima bantuannya setelah mendapat persetujuan lisan dari atasan', 'Menerima langsung karena gratis', 'Menolak karena orang luar'], 'Diperiksa, <b>tertulis</b>, dan diketahui atasan.'],
  ['Mitra meminta daftar nomor telepon warga untuk promosi. Jawaban Anda?', ['Menolak karena data warga dilindungi', 'Memberi separuhnya', 'Memberi asalkan mitra itu merahasiakannya', 'Menukarnya dengan sponsor'], 'Data warga <b>bukan alat tukar</b>.'],
  ['Konflik kepentingan terjadi saat …', ['Urusan pribadi bisa memengaruhi keputusan dinas', 'Dua rekan berbeda pendapat tentang cara kerja', 'Rapat berlangsung lama', 'Mitra datang terlambat'], 'Kuncinya <b>pengaruh pada keputusan</b>.'],
  ['Perusahaan milik saudara Anda ikut tender di kantor Anda. Langkah pertama?', ['Memberi tahu atasan dan mundur dari penilaian', 'Menilai perusahaan itu dengan cara yang lebih ketat', 'Diam karena yakin bisa adil', 'Memintanya memakai nama lain'], '<b>Terbuka dulu</b>, supaya keputusan tidak diragukan.']], ['Terang', 'Terang dan tercatat', 'timbang']);

L('jej-relasi', 'Tempat baru, orang baru, atau forum baru.',
  '<b>Sapa, beri, rawat.</b> Mulai dari Anda, bukan menunggu.',
  'Poin 4 berkenalan. Poin 5 berkenalan <b>dan memberi manfaat</b>.', [
  ['Anda ikut forum antarinstansi untuk pertama kali. Mana yang bernilai 5?', ['Berkenalan, berbagi pengalaman, dan menjaga kabar sesudahnya', 'Berkenalan dengan banyak peserta dan menyimpan semua nomor mereka', 'Duduk bersama rekan sekantor', 'Pulang setelah mengisi daftar hadir'], 'Ada manfaat dan <b>hubungan dirawat</b>.'],
  ['Kapan sebaiknya menghubungi relasi kerja?', ['Secara teratur', 'Hanya saat butuh bantuan', 'Hanya saat hari raya', 'Setelah dihubungi lebih dulu'], 'Relasi yang hanya diingat saat butuh <b>cepat putus</b>.'],
  ['Hubungan kerja yang sehat bersifat …', ['Saling menguntungkan secara sah', 'Menguntungkan pihak yang lebih kuat', 'Rahasia', 'Hanya antar-pimpinan'], 'Kedua pihak mendapat <b>manfaat yang sah</b>.'],
  ['Sebelum menawarkan kerja sama, sebaiknya Anda …', ['Memahami kebutuhan mereka', 'Menyebut semua permintaan Anda', 'Meminta sponsor', 'Menunggu mereka datang'], 'Tawaran yang tepat <b>menjawab kebutuhan</b>.']], ['Sapa-Beri', 'Sapa, beri, rawat', 'satu']);

/* ---------- Budaya ---------- */
L('sos-adat', 'Bertugas di daerah dengan kebiasaan yang berbeda.',
  '<b>Masuk rumah orang, ketuk pintunya.</b> Tanya tetua, baru bergerak.',
  'Poin 4 menghormati <b>sendiri</b>. Poin 5 mengajak <b>tim</b> ikut paham.', [
  ['Jadwal penyuluhan bertabrakan dengan upacara adat. Mana yang bernilai 5?', ['Menyusun ulang jadwal bersama tokoh adat dan memberi tahu tim', 'Memundurkan penyuluhan sampai seluruh rangkaian upacara adat selesai', 'Tetap jalan dengan peserta yang ada', 'Meminta upacara dipindahkan'], '<b>Tokoh dilibatkan</b> dan tim ikut paham.'],
  ['Anda tidak yakin boleh memotret upacara adat. Sebaiknya …', ['Bertanya kepada tokoh setempat', 'Memotret dari jauh supaya tidak mengganggu', 'Memotret lalu minta maaf', 'Mengikuti turis lain'], '<b>Tanya</b>, jangan menebak.'],
  ['Kapan kebiasaan setempat tidak bisa diikuti?', ['Saat melanggar hukum atau hak orang lain', 'Saat berbeda jauh dari kebiasaan di daerah asal Anda', 'Saat memakan waktu', 'Saat tidak ada di aturan kantor'], 'Itulah <b>batasnya</b>.'],
  ['Siapa yang paling tepat ditemui sebelum membuat kegiatan di desa adat?', ['Tetua atau tokoh adat', 'Pemilik warung yang paling ramai', 'Pendatang lain', 'Sopir rombongan'], 'Mereka <b>dipercaya</b> masyarakat.']], ['Ketuk pintu', 'Tanya tetua dulu', 'orang']);

L('sos-ibadah', 'Ada waktu ibadah, hari raya, atau tempat ibadah.',
  '<b>Hargai, atur, adil.</b> Menghormati tidak berarti ikut.',
  'Poin 4 adil untuk <b>sekali ini</b>. Poin 5 membuat <b>aturan bersama</b> yang terus dipakai.', [
  ['Rapat sering bertabrakan dengan waktu ibadah sebagian peserta. Mana yang bernilai 5?', ['Mengusulkan jeda ibadah tetap dalam setiap jadwal rapat', 'Menghentikan rapat hari ini sebentar supaya mereka bisa beribadah', 'Mempersilakan mereka keluar dengan tenang', 'Meminta mereka menunda ibadah'], 'Menjadi <b>aturan bersama</b>, bukan kebaikan sesaat.'],
  ['Toleransi antarumat beragama berarti …', ['Menghormati tanpa harus ikut', 'Mengikuti semua ibadah', 'Menyamakan semua agama', 'Tidak membahas agama sama sekali'], 'Menghormati <b>bukan menyeragamkan</b>.'],
  ['Hanya satu pegawai yang merayakan hari besar agamanya. Haknya …', ['Sama dengan yang lain', 'Lebih kecil karena sendirian', 'Menunggu izin kelompok besar', 'Diganti uang'], 'Jumlah <b>tidak mengurangi</b> hak.'],
  ['Cara adil menjaga layanan tetap buka saat hari raya?', ['Jadwal bergantian yang dibahas sejak awal', 'Menutup semua layanan', 'Menugaskan pegawai termuda', 'Mengundi pada hari itu'], 'Dibahas <b>sejak awal</b> dan bergantian.']], ['Hargai-Adil', 'Hargai, atur, adil', 'jam']);

L('sos-ejek', 'Ada ejekan, pengucilan, atau perundungan.',
  '<b>Stop, temani, cegah.</b> Korban tidak disuruh berubah.',
  'Poin 4 menolong <b>korbannya</b>. Poin 5 juga <b>mengubah kebiasaan</b> kelompoknya.', [
  ['Rekan terus menirukan logat seorang pegawai sampai ia malu. Mana yang bernilai 5?', ['Menghentikannya, menemani pegawai itu, dan mengajak tim menyepakati aturan', 'Menghentikan ejekan itu, lalu menanyakan keadaan pegawai tersebut dengan ramah', 'Mengajak pegawai itu tertawa saja', 'Menyarankannya mengubah logat'], 'Berhenti, didampingi, dan <b>dicegah</b>.'],
  ['Pelaku berkata, “Cuma bercanda.” Tanggapan terbaik?', ['Bercanda tidak boleh menyakiti orang lain', 'Kalau begitu tidak apa-apa, asal jangan setiap hari', 'Balas saja bercandanya', 'Jangan di depan atasan'], 'Yang dilihat adalah <b>akibatnya</b> pada korban.'],
  ['Korban ingin melapor. Bantuan yang paling berguna?', ['Menyimpan bukti dan mendampinginya', 'Melarangnya melapor supaya suasana damai', 'Melapor tanpa bertanya kepadanya', 'Menyebarkan ceritanya'], 'Didampingi <b>atas kemauannya</b>.'],
  ['Menasihati korban agar “lebih kuat” keliru karena …', ['Korban yang disuruh berubah', 'Terlalu panjang', 'Harus tertulis', 'Bukan tugas rekan'], 'Yang harus berubah adalah <b>pelakunya</b>.']], ['Stop-Temani', 'Stop, temani, cegah', 'satu']);

L('sos-mediasi', 'Dua pihak warga berselisih dan butuh penengah.',
  '<b>Dengar, musyawarah, tulis.</b> Bila ada kerabat, mundur.',
  'Poin 4 mendamaikan. Poin 5 mendamaikan <b>dengan data dan catatan tertulis</b>.', [
  ['Dua warga berebut giliran air sawah. Mana yang bernilai 5?', ['Mendengar keduanya, memeriksa lapangan, dan menulis jadwal yang disepakati', 'Mendengar keduanya dengan sabar dan mengajak mereka saling mengalah demi kerukunan', 'Menentukan sendiri giliran yang menurut Anda adil', 'Menyerahkan kepada yang lebih kuat'], 'Ada fakta dan <b>kesepakatan tertulis</b>.'],
  ['Mengapa kesepakatan perlu ditulis dan ditandatangani?', ['Supaya jelas dan tidak diperdebatkan lagi', 'Supaya terlihat resmi di mata warga yang lain', 'Supaya bisa dijual', 'Supaya cepat selesai'], 'Catatan menjadi <b>pegangan bersama</b>.'],
  ['Salah satu pihak adalah paman Anda. Langkah pertama?', ['Memberi tahu hubungan itu', 'Menyembunyikan hubungan keluarga itu', 'Meminta paman mengalah', 'Memutuskan lebih cepat'], 'Penengah harus <b>dipercaya</b> kedua pihak.'],
  ['Dalam mediasi, jalan keluar sebaiknya berasal dari …', ['Kedua pihak yang berselisih', 'Penengah saja', 'Pihak yang paling keras', 'Warga yang menonton'], 'Penengah <b>membantu</b>, bukan memutuskan.']], ['Tulis!', 'Dengar, musyawarah, tulis', 'catat']);

/* ---------- Digital ---------- */
L('tik-aman', 'Ada tautan aneh, OTP, kata sandi, atau data warga.',
  '<b>Jangan klik, amankan, kabari.</b> OTP seperti <b>sikat gigi</b>: tidak dipinjamkan.',
  'Poin 4 mengamankan <b>akun Anda</b>. Poin 5 juga <b>memperingatkan orang lain</b>.', [
  ['Anda menerima surel mencurigakan yang mengaku dari bagian kepegawaian. Mana yang bernilai 5?', ['Tidak membukanya, melapor ke tim TI, dan mengingatkan rekan', 'Tidak membuka tautannya dan segera melaporkan surel itu ke tim TI', 'Menghapusnya diam-diam', 'Membukanya untuk memastikan'], 'Anda aman dan <b>rekan ikut waspada</b>.'],
  ['Petugas bank menelepon dan meminta kode OTP. Anda …', ['Menolak dan menutup telepon', 'Memberi separuh kodenya', 'Memberi setelah ia menyebut nama', 'Mengirimnya lewat pesan'], 'OTP <b>tidak untuk siapa pun</b>, termasuk petugas.'],
  ['Ciri umum pesan phishing?', ['Mendesak dan meminta data', 'Ditulis dengan sopan dan panjang', 'Dikirim pagi hari', 'Tidak ada gambar'], 'Rasa <b>terburu-buru</b> membuat orang lengah.'],
  ['Teman meminta foto KTP seorang pemohon. Sebaiknya …', ['Menolak dan menjelaskan data itu dilindungi', 'Mengirimnya dengan bagian NIK yang sudah ditutup', 'Mengirim lalu menghapusnya', 'Memintanya berjanji dulu'], 'Data warga <b>bukan untuk dibagi</b>.']], ['OTP', 'Jangan klik, kabari', 'rahasia']);

L('tik-hoaks', 'Ada kabar viral atau komentar di media sosial.',
  '<b>Tahan jari, cari asalnya, luruskan lewat pintu resmi.</b>',
  'Isi yang benar di <b>akun pribadi</b> tetap bukan poin 5. Pakai <b>kanal resmi</b>.', [
  ['Beredar kabar bahwa layanan kantor Anda kini berbayar, padahal gratis. Mana yang bernilai 5?', ['Memastikan faktanya lalu membantu humas menerbitkan penjelasan resmi', 'Melaporkan kabar itu kepada humas beserta tangkapan layar dan tautannya', 'Membantahnya lewat akun pribadi', 'Membiarkannya sampai reda'], 'Faktanya pasti dan lewat <b>kanal resmi</b>.'],
  ['Kabar dari grup keluarga terasa mengejutkan. Langkah pertama?', ['Menahan diri dan memeriksa sumbernya', 'Meneruskannya supaya keluarga lain berjaga-jaga', 'Menambah tanda seru', 'Bertanya siapa yang setuju'], '<b>Tahan dulu</b> sebelum membagikan.'],
  ['Video pejabat tampak nyata tetapi gerak bibirnya janggal. Kemungkinan itu …', ['Deepfake', 'OTP', 'Phishing', 'Kanal resmi'], 'Tiruan buatan <b>komputer</b>.'],
  ['Warganet menulis kritik pedas di akun kantor. Balasan terbaik?', ['Sopan, berdata, dan menawarkan solusi', 'Menghapus komentarnya', 'Membalas dengan sindiran', 'Memblokir akunnya'], 'Akun kantor mewakili <b>instansi</b>.']], ['Tahan jari', 'Tahan, cari, luruskan', 'viral']);

L('tik-ai', 'Ada AI, robot percakapan, atau alat otomatis.',
  '<b>AI asisten, Anda penanggung jawabnya.</b> Bersihkan data, periksa hasil.',
  'Bekerja manual itu aman, tetapi hanya 4. Poin 5 memakai alat <b>dengan aman</b>.', [
  ['Anda diminta membuat draf pengumuman dengan cepat. Mana yang bernilai 5?', ['Memakai AI tanpa data rahasia, lalu mencocokkannya dengan aturan', 'Menulisnya sendiri dengan teliti berdasarkan aturan yang berlaku', 'Menyalin hasil AI apa adanya', 'Meminta tenggat diundur'], 'Cepat, aman, dan <b>diperiksa</b>.'],
  ['AI menyebut nomor peraturan yang belum pernah Anda dengar. Sebaiknya …', ['Mencarinya di sumber resmi', 'Memakainya karena terdengar yakin', 'Menghapus nomornya saja', 'Bertanya lagi kepada AI yang sama'], 'AI bisa <b>salah dengan meyakinkan</b>.'],
  ['Apa yang tidak boleh ditempel ke layanan AI umum?', ['NIK dan alamat warga', 'Pertanyaan tentang tata bahasa', 'Judul pengumuman umum', 'Rumus lembar kerja'], '<b>Data pribadi</b> keluar dari kantor.'],
  ['Laporan yang dibantu AI ternyata salah. Siapa yang bertanggung jawab?', ['Pegawai yang memakainya', 'Pembuat AI', 'Tim TI', 'Tidak ada'], 'AI hanya <b>alat bantu</b>.']], ['AI + cek', 'Anda penanggung jawab', 'layar']);

L('tik-adopsi', 'Kantor memakai aplikasi atau cara kerja baru.',
  '<b>Bisa, bantu, beri masukan.</b>',
  'Poin 3 bisa <b>sendiri</b>. Poin 4 <b>membantu</b> rekan. Poin 5 juga <b>memperbaiki sistemnya</b>.', [
  ['Aplikasi absensi baru sering membuat rekan senior bingung. Mana yang bernilai 5?', ['Mendampingi mereka dan mengirim usul perbaikan tampilannya', 'Mendampingi mereka satu per satu sampai bisa memakainya sendiri', 'Mengisikan absensi mereka setiap hari', 'Menyarankan kembali ke buku absen'], 'Rekan bisa dan <b>aplikasinya membaik</b>.'],
  ['Mengapa mengerjakan tugas aplikasi rekan terus-menerus kurang tepat?', ['Ia tidak pernah bisa sendiri', 'Aplikasinya bisa menjadi cepat rusak', 'Terlalu cepat selesai', 'Tidak dilihat atasan'], 'Pendampingan bertujuan agar ia <b>mandiri</b>.'],
  ['Masukan yang berguna untuk pengembang aplikasi adalah …', ['Contoh kendala dan usul perbaikannya', 'Keluhan panjang tentang semua hal di aplikasi', 'Permintaan menghapus aplikasi', 'Pujian saja'], 'Masukan harus <b>nyata</b>.'],
  ['Sikap awal terbaik terhadap sistem baru?', ['Mencoba dan mempelajarinya', 'Menunggu orang lain mahir', 'Mencari cara menghindar', 'Membandingkan dengan yang lama terus'], 'Belajar <b>lebih dulu</b>, baru membantu.']], ['3 B', 'Bisa, bantu, beri masukan', 'layar']);

/* ---------- Dinas ---------- */
L('prof-tenggat', 'Banyak tugas datang bersamaan atau waktunya sempit.',
  '<b>Urut, kabari, bagi.</b> Penting dan mendesak lebih dulu.',
  'Poin 4 punya prioritas dan memberi kabar. Poin 5 <b>menyepakati urutan dan membagi tugas</b>.', [
  ['Tiga tugas jatuh tempo hari ini dan tidak mungkin selesai semua. Mana yang bernilai 5?', ['Menyepakati urutannya dengan atasan dan membagi sebagian kepada rekan', 'Mengerjakan yang paling mendesak dan mengabari bahwa sisanya akan terlambat', 'Mengerjakan yang paling mudah dulu', 'Menunggu atasan bertanya'], 'Urutan <b>disepakati</b> dan beban dibagi.'],
  ['Kapan sebaiknya memberi tahu bahwa tugas akan terlambat?', ['Begitu kendala terlihat', 'Tepat saat tenggatnya tiba', 'Setelah ditanya', 'Setelah tenggat lewat'], 'Kabar awal memberi waktu <b>mencari jalan keluar</b>.'],
  ['Tugas mana yang didahulukan?', ['Penting dan mendesak', 'Mudah dan menyenangkan', 'Paling baru datang', 'Paling sedikit halamannya'], 'Lihat <b>dampak dan waktunya</b>.'],
  ['Mengerjakan semua tugas bergantian tanpa urutan berisiko …', ['Semuanya terlambat', 'Terlalu cepat selesai', 'Dipuji atasan', 'Tidak ada risikonya'], 'Rajin saja <b>tidak cukup</b> tanpa prioritas.']], ['Urut-Kabari', 'Urut, kabari, bagi', 'jam']);

L('prof-salah', 'Anda atau tim membuat kekeliruan.',
  '<b>Akui, ralat, pagari.</b>',
  'Poin 4 jujur dan memperbaiki. Poin 5 juga <b>memasang pagar</b> agar tidak terulang.', [
  ['Anda salah mengirim undangan rapat ke instansi lain. Mana yang bernilai 5?', ['Meminta maaf, mengirim ralat, dan membuat daftar periksa pengiriman', 'Menghubungi instansi itu, meminta maaf, dan segera mengirim ralat resmi', 'Menunggu mereka bertanya', 'Menyalahkan daftar alamat lama'], 'Diakui, diralat, dan <b>dipagari</b>.'],
  ['Kesalahan Anda belum diketahui siapa pun. Sebaiknya …', ['Segera melaporkannya', 'Menunggu ada yang sadar', 'Memperbaikinya diam-diam', 'Melupakannya'], 'Makin cepat diakui, makin <b>kecil dampaknya</b>.'],
  ['Mengapa mengganti angka laporan diam-diam tetap keliru?', ['Perbaikan harus tercatat resmi', 'Angkanya bisa menjadi lebih kecil', 'Memakan waktu', 'Harus dilakukan rekan'], 'Orang lain mungkin <b>sudah memakai</b> angka lama.'],
  ['Akuntabel berarti …', ['Bertanggung jawab atas hasil kerja sendiri', 'Tidak pernah membuat kesalahan dalam bekerja', 'Pandai berhitung', 'Selalu patuh tanpa bertanya'], 'Bukan soal tidak pernah salah, tetapi <b>berani bertanggung jawab</b>.']], ['Akui-Ralat', 'Akui, ralat, pagari', 'catat']);

L('prof-kritik', 'Dikritik, dipindah tugas, atau harus belajar hal baru.',
  '<b>Terima, pelajari, buktikan.</b> Ambil isinya, abaikan nadanya.',
  'Poin 4 mau belajar. Poin 5 belajar <b>terencana dan langsung dipraktikkan</b>.', [
  ['Atasan menilai presentasi Anda membosankan. Mana yang bernilai 5?', ['Menanyakan bagian yang lemah, berlatih, dan menerapkannya di presentasi berikutnya', 'Berterima kasih atas masukannya dan berjanji akan tampil lebih baik lagi pada kesempatan lain', 'Menjelaskan bahwa waktunya terlalu sempit', 'Menolak presentasi berikutnya'], 'Ada pelajaran dan <b>bukti perubahan</b>.'],
  ['Kritik datang dari pegawai yang lebih muda. Yang harus dilihat adalah …', ['Isi kritiknya', 'Umurnya', 'Jabatannya', 'Nada bicaranya'], 'Isi yang benar <b>tetap berguna</b> dari siapa pun.'],
  ['Cara tercepat menguasai tugas baru?', ['Belajar terencana sambil praktik dan dibimbing', 'Menunggu pelatihan resmi', 'Meniru tanpa bertanya', 'Menghafal semua aturan dulu sebelum mulai bekerja'], '<b>Praktik dan bimbingan</b> berjalan bersama.'],
  ['Reaksi pertama yang baik saat dikritik?', ['Tenang dan menyimak', 'Membela diri', 'Membalas kritik', 'Pergi dari ruangan'], 'Tenang dulu, <b>baru menilai</b> isinya.']], ['Terima', 'Terima, pelajari, buktikan', 'buku']);

L('prof-etika', 'Perintah atasan terasa melanggar aturan.',
  '<b>Tolak perbuatannya, hormati orangnya, tawarkan gantinya.</b>',
  'Poin 4 menolak dengan alasan. Poin 5 menolak <b>dan memberi pilihan yang sah</b>.', [
  ['Atasan meminta Anda menandatangani daftar hadir rapat yang tidak pernah ada. Mana yang bernilai 5?', ['Menolak dengan sopan dan mengusulkan pertanggungjawaban sesuai kenyataan', 'Menolak dengan sopan dan menjelaskan aturan yang dilanggar oleh permintaan itu', 'Menandatangani dengan catatan kecil', 'Meminta rekan yang menandatangani'], 'Ditolak dan ada <b>jalan sah</b>.'],
  ['SPJ harus berisi …', ['Pengeluaran sesuai kenyataan', 'Angka yang dibulatkan ke atas', 'Perkiraan biaya', 'Biaya yang disetujui bersama'], 'SPJ adalah <b>bukti</b> pemakaian uang negara.'],
  ['“Saya hanya disuruh.” Mengapa alasan ini lemah?', ['Tanda tangan Anda tetap tanggung jawab Anda', 'Atasan yang memberi perintah selalu benar juga', 'Harus ada saksi', 'Kalimatnya terlalu pendek'], 'Perintah <b>tidak menghapus</b> tanggung jawab.'],
  ['Atasan tetap memaksa melakukan pelanggaran. Langkah yang tepat?', ['Melapor lewat jalur pengaduan resmi', 'Menurut supaya aman', 'Mengunggahnya ke media sosial', 'Mogok kerja'], 'Pakai <b>jalur resmi</b> yang tersedia.']], ['Tolak + ganti', 'Tawarkan gantinya', 'timbang']);

/* ---------- Kebangsaan ---------- */
L('rad-ajakan', 'Ada ajakan, kajian, atau selebaran yang menolak Pancasila.',
  '<b>Tolak, simpan bukti, lapor.</b> Jangan dibuang, jangan disebar.',
  'Poin 4 mengamankan dan melapor. Poin 5 juga <b>mencegah penyebaran berikutnya</b>.', [
  ['Teman lama mengundang Anda ke grup yang menyebut Pancasila harus diganti. Mana yang bernilai 5?', ['Menolak, menyimpan bukti, melapor, dan mengingatkan teman lain', 'Menolak dengan tegas, menyimpan bukti ajakannya, dan melaporkannya', 'Keluar dari grup tanpa berkata apa-apa', 'Tetap di grup karena penasaran'], 'Dilaporkan dan <b>orang lain terlindungi</b>.'],
  ['Mana yang termasuk tanda bahaya sebuah kelompok?', ['Kegiatannya rahasia dan dilarang bertanya', 'Pesertanya banyak', 'Diadakan malam hari', 'Pembicaranya selalu datang dari luar kota'], 'Rahasia dan <b>melarang bertanya</b> patut dicurigai.'],
  ['Mengapa selebaran radikal tidak langsung dibakar?', ['Itu bukti untuk laporan', 'Kertasnya masih berguna', 'Harus dibaca semua pegawai', 'Harus dikembalikan'], 'Bukti membantu <b>penelusuran</b>.'],
  ['Kewajiban ASN terhadap Pancasila adalah …', ['Setia dan mengamalkannya', 'Cukup menghafalnya', 'Boleh memilih sebagian', 'Mengikuti pendapat kelompok'], 'Setia kepada Pancasila adalah <b>kewajiban ASN</b>.']], ['Simpan bukti', 'Tolak, simpan, lapor', 'bendera']);

L('rad-benci', 'Ada hinaan suku, agama, ras, atau golongan.',
  '<b>Putus, periksa, rukunkan.</b>',
  'Poin 4 menegur atau menghapus. Poin 5 juga <b>menindaklanjuti dan menenangkan</b>.', [
  ['Pesan berantai menuduh satu suku mencuri. Warga mulai resah. Mana yang bernilai 5?', ['Memeriksa faktanya, meluruskannya, dan mengajak tokoh menenangkan warga', 'Memeriksa faktanya dan meminta semua anggota grup tidak meneruskan pesan itu', 'Keluar dari grup itu', 'Meneruskannya supaya warga waspada'], 'Diluruskan dan suasana <b>dirukunkan</b>.'],
  ['“Kebijakan ini kurang tepat karena datanya lama.” Kalimat ini termasuk …', ['Kritik', 'Ujaran kebencian', 'Hoaks', 'Perundungan'], 'Yang dinilai <b>kebijakannya</b>, dengan alasan.'],
  ['SARA adalah singkatan dari …', ['Suku, agama, ras, dan antargolongan', 'Sosial, agama, rakyat, dan adat', 'Suku, adat, ras, dan agama', 'Sikap, agama, ras, dan aliran'], 'Huruf terakhir berarti <b>antargolongan</b>.'],
  ['Diam saat orang lain dihina dapat berarti …', ['Memberi izin', 'Bersikap adil', 'Menjaga kerukunan', 'Membela korban'], 'Pelaku merasa <b>dibenarkan</b>.']], ['Putus!', 'Putus, periksa, rukunkan', 'viral']);

L('rad-dekat', 'Keluarga atau sahabat berubah sikap dan menjauh.',
  '<b>Rangkul dulu, nasihat belakangan.</b> Lalu cari ahlinya.',
  'Poin 4 mengajak bicara. Poin 5 juga <b>melibatkan keluarga dan ahli</b>.', [
  ['Sahabat Anda mulai menyebut semua orang yang berbeda sebagai musuh. Mana yang bernilai 5?', ['Mendengarkannya dengan tenang dan mengajak keluarganya mencari pendamping', 'Mengajaknya bertemu berdua dan mendengarkan seluruh ceritanya dengan tenang', 'Mendebatnya sampai ia kalah', 'Memutus pertemanan'], 'Hubungan terjaga dan ada <b>bantuan ahli</b>.'],
  ['Mengapa mengusir atau mempermalukan justru berbahaya?', ['Ia makin dekat dengan kelompok itu', 'Ia menjadi terlalu patuh', 'Keluarga menjadi hemat', 'Tetangga akan ikut mencampuri urusan'], 'Kelompok itu menjadi <b>satu-satunya tempat</b> baginya.'],
  ['Ia menyebut rencana melukai orang. Apa yang harus dilakukan?', ['Segera menghubungi aparat', 'Merahasiakannya', 'Menunggu ia tenang', 'Menasihatinya bulan depan'], 'Ancaman nyata menyangkut <b>nyawa</b>.'],
  ['Tanda awal seseorang mulai terpapar?', ['Menjauh dari keluarga dan teman', 'Rajin berolahraga bersama tetangga', 'Sering bertanya', 'Pindah tempat kerja'], '<b>Menarik diri</b> adalah tanda yang perlu diperhatikan.']], ['Rangkul', 'Rangkul dulu', 'orang']);

L('rad-simbol', 'Ada bendera, lagu, lambang negara, atau kewajiban warga.',
  '<b>Tenang, jelaskan, ajak.</b> Kritik boleh, menolak negara tidak.',
  'Poin 4 menjelaskan. Poin 5 juga <b>mengajak ikut</b> atau waspada bila ia menghasut.', [
  ['Seorang warga enggan memasang bendera karena merasa tidak penting. Mana yang bernilai 5?', ['Menjelaskan maknanya dan mengajaknya memasang bendera bersama warga', 'Menjelaskan makna bendera dan aturan pemasangannya kepada dia dengan tenang', 'Memasangkannya tanpa bicara', 'Mendendanya di tempat'], 'Paham dan <b>ikut serta</b>.'],
  ['“Pelayanan pemerintah harus lebih baik.” Ucapan ini …', ['Kritik yang diperbolehkan', 'Penolakan terhadap negara', 'Ujaran kebencian', 'Pelanggaran hukum'], 'Mengkritik pemerintah <b>berbeda</b> dari menolak negara.'],
  ['Mana yang termasuk simbol negara?', ['Lambang Garuda Pancasila', 'Logo resmi milik kementerian', 'Seragam dinas', 'Nama jalan'], 'Bendera, bahasa, <b>lambang</b>, dan lagu kebangsaan.'],
  ['Mengapa penjelasan yang tenang lebih baik daripada ancaman?', ['Warga paham dan mau ikut', 'Lebih lama', 'Tidak perlu fakta', 'Warga menjadi takut'], 'Kesadaran <b>lebih tahan lama</b> daripada rasa takut.']], ['Ajak ikut', 'Tenang, jelaskan, ajak', 'bendera']);
}
