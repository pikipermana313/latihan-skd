/* Misi game TKP Pelayanan Publik di Balai Layanan. Format: lihat assets/game/bijak.js. */
{
const X = (id, n, o) => GM.bijak('layanan', 'Pelayanan Publik', id, n, o);

X('pel-keluhan', 'Menghadapi keluhan dan emosi warga', {
  buka: 'Warga yang marah biasanya sedang <b>butuh bantuan</b>. Hari ini Anda belajar menenangkan dan menolongnya.',
  alat: ['komputer', 'Cek berkas', { s: 'Cek' }],
  kenali: [['bicara', 'Keluhan', 'Warga <b>menyampaikan rasa tidak puas</b>. Keluhan adalah petunjuk bahwa ada yang perlu diperbaiki.'], ['amanah', 'Empati', '<b>Ikut memahami perasaan</b> orang lain, tanpa harus menyetujui semua tuntutannya.'], ['jalur', 'Tindak lanjut', '<b>Langkah nyata sesudah mendengar</b>: memeriksa, memperbaiki, lalu mengabari.']],
  kunci: ['Dengar', 'Maaf', 'Tuntas'], kalimat: '<b>Dengar</b> sampai selesai, minta <b>maaf</b>, lalu <b>tuntaskan</b> dengan solusi yang jelas.',
  lihat: { siapa: 'darma', mood: 'curiga', s: '"KTP saya dijanjikan jadi minggu lalu! Sampai sekarang belum ada!"', b: [
    ['Menjawab dengan nada tinggi: "Bapak jangan marah-marah di sini!"', 'Pak Darma makin marah dan pergi. Masalahnya tidak selesai.', 'viral'],
    ['Mendengarkan, lalu memintanya menulis di buku pengaduan', 'Keluhannya tercatat, tetapi ia pulang <b>tanpa kepastian</b>.', 'tanya'],
    ['Minta maaf, memeriksa berkasnya, lalu memberi tanggal pasti dan nomor kontak', 'Ia tenang karena masalahnya <b>dicek saat itu juga</b> dan ada kepastian.', 'hari30']] },
  tangga: { s: 'Seorang ibu kecewa karena namanya salah ketik di surat yang baru dicetak.', p: 'Cari yang menolong ibu itu <b>dan</b> mencegah salah ketik berikutnya.', b: [
    ['Minta maaf, mencetak ulang, dan mulai mengecek nama bersama pemohon', 'Masalah selesai dan <b>tidak terulang</b> pada orang lain.'],
    ['Minta maaf dengan sopan, mencetak ulang surat itu sekarang, dan langsung menyerahkannya', 'Ibu itu tertolong, tetapi penyebabnya belum dibenahi.'],
    ['Minta maaf dan memintanya kembali besok', 'Ada maaf, tetapi ia harus datang dua kali.'],
    ['Menjelaskan bahwa petugas ketik sedang banyak pekerjaan', 'Hanya alasan. Tidak ada pertolongan.'],
    ['Menyalahkan ibu itu karena tulisannya sulit dibaca', 'Menyalahkan warga atas kesalahan petugas.']] },
  coba: [
    { g: 'jam', w: 'wulan', q: 'Warga kesal karena sudah dua jam menunggu dan loket sebelah malah tutup.', o: [
      ['Minta maaf, memberi perkiraan waktu, dan mengusulkan jadwal istirahat bergantian', 'Warga mendapat kepastian dan penyebab antrean diperbaiki.'],
      ['Minta maaf, menjelaskan alasannya, dan memberi perkiraan waktu gilirannya', 'Warga lebih tenang, tetapi antrean besok bisa sama.'],
      ['Minta maaf dan memintanya bersabar sampai nomornya dipanggil', 'Sopan, tetapi tanpa kepastian.'],
      ['Menjelaskan bahwa jadwal loket sebelah bukan urusan Anda', 'Melempar tanggung jawab.'],
      ['Mempersilakannya pulang kalau tidak mau menunggu lama', 'Mengusir warga yang berhak dilayani.']] },
    { g: 'viral', w: 'dimas', q: 'Video warga yang mengeluhkan loket Anda ramai di media sosial. Keluhannya benar.', o: [
      ['Menyelesaikan urusannya dan membenahi penyebab keluhan itu', 'Orangnya ditolong dan layanannya diperbaiki.'],
      ['Menghubungi warga itu secara langsung dan membantunya sampai urusannya selesai', 'Satu warga tertolong, layanannya belum dibenahi.'],
      ['Meminta humas menulis permintaan maaf resmi di akun kantor', 'Baik untuk nama kantor, tetapi urusan warga belum selesai.'],
      ['Menunggu beberapa hari sampai pembicaraan di media sosial mereda', 'Diam membuat masalah tetap ada.'],
      ['Meminta warga itu segera menghapus videonya agar kantor tidak malu', 'Menutup keluhan yang benar.']] },
    { g: 'uang', w: 'seno', q: 'Pak Seno menuduh Anda sengaja memperlambat berkasnya agar diberi uang. Itu tidak benar.', o: [
      ['Menunjukkan riwayat berkasnya dan memberi tahu saluran pengaduan resmi', 'Tuduhan dijawab dengan bukti dan warga boleh mengadu.'],
      ['Tetap tenang dan menunjukkan riwayat berkas serta alasan mengapa prosesnya memakan waktu lama', 'Terbuka dan sopan, tetapi haknya untuk mengadu belum disebut.'],
      ['Memanggil atasan supaya atasan yang menjelaskan kepadanya', 'Boleh, tetapi Anda sebenarnya bisa menjelaskan sendiri.'],
      ['Diam saja dan melanjutkan melayani orang berikutnya', 'Tuduhan dibiarkan tanpa penjelasan.'],
      ['Menantangnya membuktikan tuduhan itu di depan semua orang', 'Membalas emosi dan mempermalukan warga.']] }],
  ringkas: [['bicara', '<b>Dengar</b> sampai selesai'], ['amanah', 'Minta <b>maaf</b>, jangan membela diri'], ['hari30', 'Beri <b>kepastian</b> waktu'], ['jalur', 'Perbaiki <b>penyebabnya</b>']]
});

X('pel-inklusi', 'Pelayanan inklusif dan kelompok rentan', {
  buka: 'Tidak semua warga bisa mengantre, membaca, atau mendengar dengan mudah. <b>Layanan yang menyesuaikan</b>, bukan warganya.',
  alat: ['lempeng', 'Loket prioritas', { s: ['Loket', 'utama'], w: '#2f9a68' }],
  kenali: [['orang', 'Kelompok rentan', 'Warga yang <b>butuh bantuan lebih</b>: lansia, penyandang disabilitas, ibu hamil, dan anak.'], ['satu', 'Pelayanan inklusif', 'Layanan yang <b>bisa dipakai semua orang</b>, apa pun keterbatasannya.'], ['lencana', 'Martabat', '<b>Harga diri</b> seseorang. Bantu tanpa membuatnya malu.']],
  kunci: ['Lihat', 'Tanya', 'Sesuaikan'], kalimat: '<b>Lihat</b> kebutuhannya, <b>tanya</b> dengan sopan, lalu <b>sesuaikan</b> cara melayani.',
  lihat: { siapa: 'seno', mood: 'sedih', s: 'Pak Seno memegang formulir cukup lama. Ia berbisik, "Maaf, saya tidak bisa membaca."', b: [
    ['Berkata keras, "Masa tidak bisa membaca? Cari orang lain saja!"', 'Ia malu dan pulang. <b>Haknya hilang</b>.', 'larang'],
    ['Memintanya datang lagi bersama keluarga yang bisa membaca', 'Sopan, tetapi ia harus <b>pulang dulu</b>.', 'keluarga'],
    ['Mengajaknya duduk, membacakan formulir, dan memastikan ia paham sebelum menandatangani', 'Ia dilayani <b>hari itu juga</b> dan tidak dipermalukan.', 'amanah']] },
  tangga: { s: 'Warga berkursi roda datang, tetapi loket hanya ada di lantai dua tanpa lift.', p: 'Bantu orangnya sekarang, lalu pikirkan <b>warga berikutnya</b>.', b: [
    ['Melayaninya di lantai satu dan mengusulkan loket tetap di bawah', 'Ia terlayani dan <b>warga lain</b> ikut terbantu.'],
    ['Turun ke bawah, membawa berkasnya, dan melayaninya di lantai satu sampai selesai', 'Ia terlayani, tetapi hambatannya masih ada.'],
    ['Meminta satpam mengambil berkasnya untuk dibawa ke atas', 'Berkas jalan, tetapi ia tidak bisa bertanya langsung.'],
    ['Menyarankan ia mengirim wakil lain kali', 'Membebani warga, bukan menyesuaikan layanan.'],
    ['Memberi tahu bahwa loket memang hanya di atas', 'Menutup hak warga untuk dilayani.']] },
  coba: [
    { g: 'suara', w: 'darma', q: 'Seorang warga tuli datang sendiri. Anda tidak menguasai bahasa isyarat.', o: [
      ['Berkomunikasi lewat tulisan dan mengusulkan panduan bergambar serta pelatihan', 'Kebutuhan hari ini terpenuhi dan kantor makin siap.'],
      ['Berkomunikasi lewat tulisan dengan sabar dan memastikan ia paham sampai urusannya selesai', 'Tepat untuk hari ini, tetapi belum ada persiapan ke depan.'],
      ['Mencari rekan yang mungkin bisa bahasa isyarat dan memintanya menunggu', 'Niatnya baik, tetapi ia menunggu tanpa kepastian.'],
      ['Berbicara lebih keras dan lambat supaya ia mengerti', 'Tidak cocok dengan kebutuhannya.'],
      ['Memintanya kembali bersama orang yang bisa mendengar', 'Ia ditolak karena keterbatasannya.']] },
    { g: 'keluarga', w: 'wulan', q: 'Ibu hamil tua berdiri di antrean panjang. Warga lain juga sudah lama menunggu.', o: [
      ['Mendahulukannya, menjelaskan alasannya, dan memasang tanda prioritas', 'Ia terbantu, warga paham, dan aturannya jelas.'],
      ['Mendahulukannya dan menjelaskan dengan sopan alasannya kepada warga lain yang mengantre', 'Adil dan sopan, tetapi besok bisa terulang.'],
      ['Mencarikannya kursi sambil ia menunggu sesuai nomor antrean', 'Membantu sedikit, tetapi ia masih menunggu lama.'],
      ['Bertanya kepada antrean apakah ada yang mau mengalah', 'Haknya digantungkan pada kerelaan orang lain.'],
      ['Membiarkannya karena semua warga harus diperlakukan sama', 'Sama bukan berarti adil.']] },
    { g: 'mobil', w: 'sari', q: 'Seorang lansia sakit tidak bisa datang merekam data. Keluarganya meminta bantuan.', o: [
      ['Mengatur kunjungan ke rumahnya dan mendata lansia lain di sekitarnya', 'Satu perjalanan menolong lebih banyak orang.'],
      ['Mengatur kunjungan ke rumahnya sesuai prosedur kantor', 'Kebutuhannya terpenuhi untuk satu orang.'],
      ['Mencatat namanya dan memintanya menunggu jadwal layanan keliling berikutnya di kelurahan', 'Tercatat, tetapi waktunya belum pasti.'],
      ['Menyarankan keluarga menyewa mobil untuk mengantarnya', 'Beban dikembalikan kepada keluarga.'],
      ['Menolak karena perekaman hanya dilakukan di kantor', 'Menutup hak warga yang sakit.']] }],
  ringkas: [['orang', 'Kenali siapa yang <b>butuh bantuan lebih</b>'], ['bicara', '<b>Tanya</b> dengan sopan, jangan menebak'], ['satu', 'Layanan <b>menyesuaikan</b> warga'], ['lencana', 'Jaga <b>martabatnya</b>']]
});

X('pel-etika', 'Prosedur, antrean, dan godaan', {
  buka: 'Di loket, godaan sering datang dengan <b>senyum</b>. Anda belajar tegas pada aturan dan ramah pada orangnya.',
  alat: ['papan', 'Papan syarat', { j: 'Syarat', w: '#d93a2b', k: [['#1667c7', '1'], ['#2f9a68', '2']] }],
  kenali: [['jalur', 'Prosedur', '<b>Urutan kerja resmi</b> yang berlaku sama untuk semua warga.'], ['orang', 'Calo', 'Orang yang <b>menjual jalan pintas</b> layanan dan meminta bayaran.'], ['parsel', 'Imbalan', '<b>Hadiah atau uang</b> karena jabatan Anda. Harus ditolak dengan sopan.']],
  kunci: ['Tegas', 'Ramah', 'Jalan sah'], kalimat: '<b>Tegas</b> pada aturan, <b>ramah</b> pada orangnya, lalu tunjukkan <b>jalan yang sah</b>.',
  lihat: { siapa: 'darma', mood: 'biasa', prop: 'amplop', s: '"Ini sekadar uang rokok. Tolong berkas saya didahulukan, ya."', b: [
    ['Menerima amplop dan mendahulukan berkasnya', 'Warga lain dirugikan. Ini <b>menerima imbalan</b>.', 'uang'],
    ['Menolak amplop dan memintanya kembali ke antrean', 'Benar, tetapi ia <b>belum tahu</b> cara mempercepat yang sah.', 'tolak'],
    ['Menolak dengan sopan, menjelaskan aturan, dan memeriksa apakah berkasnya sudah lengkap', 'Aturan terjaga dan ia tetap <b>terbantu secara sah</b>.', 'timbang']] },
  tangga: { s: 'Tetangga Anda meminta didahulukan karena "sudah kenal". Antrean masih panjang.', p: 'Hubungan pribadi tidak boleh mengubah antrean, tetapi tetap bantu.', b: [
    ['Menolak dengan sopan dan membantunya memakai pendaftaran daring', 'Adil, ramah, dan memberi <b>jalan sah</b>.'],
    ['Menolak dengan sopan dan menjelaskan bahwa aturan antrean berlaku untuk semua', 'Adil dan jelas, tetapi tanpa jalan lain.'],
    ['Memintanya mengambil nomor tanpa penjelasan', 'Aturan terjaga, tetapi terasa dingin.'],
    ['Meminta rekan lain yang memutuskan', 'Menghindar dari tanggung jawab.'],
    ['Menyelipkan berkasnya di antara antrean', 'Mengkhianati warga yang sudah mengantre.']] },
  coba: [
    { g: 'palsu', w: 'wulan', q: 'Berkas warga kurang satu surat. Ia memohon agar diterima saja karena rumahnya jauh.', o: [
      ['Menjelaskan syaratnya dan mencarikan cara mengirim susulan yang sah', 'Aturan terjaga dan ia tidak perlu mengulang dari awal.'],
      ['Menjelaskan syaratnya, lalu menunjukkan tempat dan cara mendapatkan surat yang kurang itu', 'Membantu, tetapi ia masih harus bolak-balik.'],
      ['Mengembalikan berkas dan memberinya daftar syarat', 'Sesuai aturan, tetapi bantuannya sedikit.'],
      ['Menyuruhnya bertanya kepada warga lain yang sudah selesai', 'Tugas Anda dilempar ke orang lain.'],
      ['Menerima berkasnya dan membuatkan surat pengganti sendiri', 'Memalsukan dokumen.']] },
    { g: 'orang', w: 'tamu', q: 'Anda melihat seseorang menawarkan jasa mempercepat berkas kepada warga di halaman kantor.', o: [
      ['Melapor ke atasan dan memasang pengumuman layanan tanpa perantara', 'Warga terlindungi dan calo sulit beraksi lagi.'],
      ['Melapor ke atasan dan petugas keamanan supaya orang itu segera ditangani hari ini juga', 'Ditangani, tetapi warga belum diberi tahu.'],
      ['Menegur orang itu supaya pergi dari halaman kantor', 'Ia bisa kembali besok.'],
      ['Membiarkannya karena terjadi di luar ruangan loket', 'Warga tetap dirugikan.'],
      ['Meminta bagian agar kegiatannya tidak dilaporkan', 'Ikut melakukan pelanggaran.']] },
    { g: 'jam', w: 'seno', q: 'Loket tutup lima menit lagi. Seorang warga dari pulau jauh baru tiba dengan berkas lengkap.', o: [
      ['Berkoordinasi agar berkasnya diterima hari ini dan memberi tahu cara mendaftar dari jauh', 'Ia terlayani dan tidak perlu menyeberang lagi.'],
      ['Menerima berkasnya hari ini karena loket memang belum tutup', 'Tepat dan sesuai jam layanan.'],
      ['Mencatat namanya supaya dilayani paling awal besok pagi', 'Ada perhatian, tetapi ia harus menginap.'],
      ['Menyarankannya datang besok karena sudah hampir tutup', 'Padahal jam layanan masih berjalan.'],
      ['Menutup loket lebih cepat supaya tidak perlu melayaninya', 'Sengaja menghindari kewajiban.']] }],
  ringkas: [['timbang', 'Antrean <b>adil</b> untuk semua'], ['tolak', '<b>Tolak imbalan</b> dengan sopan'], ['larang', 'Jangan memberi ruang bagi <b>calo</b>'], ['jalur', 'Tunjukkan <b>jalan yang sah</b>']]
});

X('pel-sistem', 'Gangguan layanan dan perbaikan', {
  buka: 'Sistem bisa mati kapan saja. Warga tetap <b>menunggu jawaban</b>. Apa yang Anda lakukan?',
  alat: ['telepon', 'Hubungi teknisi'],
  kenali: [['layar', 'Gangguan layanan', '<b>Layanan terhenti</b> karena sistem, listrik, atau jaringan bermasalah.'], ['jam', 'Standar waktu', '<b>Janji lama layanan</b> yang diumumkan kepada warga.'], ['cari', 'Akar masalah', '<b>Penyebab sebenarnya</b>. Kalau tidak dibenahi, gangguan akan datang lagi.']],
  kunci: ['Layani', 'Jujur', 'Benahi'], kalimat: 'Tetap <b>layani</b> dengan cara sah, <b>jujur</b> soal keadaan, dan <b>benahi</b> penyebabnya.',
  lihat: { siapa: 'wulan', mood: 'sedih', s: 'Komputer loket mati. "Saya sudah izin kerja hari ini. Bagaimana, Pak, Bu?"', b: [
    ['Menutup loket dan pergi ke kantin sampai sistem menyala', 'Warga ditinggalkan <b>tanpa penjelasan</b>.', 'jam'],
    ['Mengumumkan gangguan dan meminta warga menunggu', 'Jujur, tetapi waktu warga <b>terbuang</b>.', 'suara'],
    ['Menerima berkas secara manual, memberi tanda terima, dan menghubungi teknisi', 'Layanan <b>tetap berjalan</b> dan gangguan ditangani.', 'kuitansi']] },
  tangga: { s: 'Papan menulis layanan selesai 1 hari, padahal kenyataannya 3 hari. Warga terus bertanya.', p: 'Jujur sekarang, lalu cocokkan <b>janji dan kenyataan</b>.', b: [
    ['Memberi tahu waktu sebenarnya, meralat papan, dan mengusulkan perbaikan alur', 'Jujur dan <b>penyebabnya dibenahi</b>.'],
    ['Memberi tahu waktu yang sebenarnya kepada warga dan segera meralat tulisan di papan', 'Informasi benar, tetapi layanan tetap lambat.'],
    ['Memberi tahu waktu sebenarnya hanya bila ditanya', 'Warga yang tidak bertanya tetap keliru.'],
    ['Meminta warga percaya saja pada papan', 'Membiarkan informasi yang salah.'],
    ['Menyalahkan bagian lain di depan warga', 'Tidak menolong dan merusak kepercayaan.']] },
  coba: [
    { g: 'telepon', w: 'dimas', q: 'Aplikasi antrean daring sering gagal. Banyak warga datang tanpa nomor.', o: [
      ['Membuka antrean manual hari ini dan mengirim data gangguannya ke tim teknis', 'Warga terlayani dan tim punya bahan perbaikan.'],
      ['Membuka antrean manual bagi yang gagal mendaftar', 'Warga terlayani, gangguannya belum ditangani.'],
      ['Membantu warga mencoba lagi satu per satu di ponselnya sampai aplikasinya berhasil dibuka', 'Membantu, tetapi lambat dan bisa gagal lagi.'],
      ['Menempel tulisan "aplikasi sedang gangguan" di pintu', 'Hanya memberi tahu tanpa jalan keluar.'],
      ['Menolak semua warga yang tidak punya nomor daring', 'Warga menanggung kesalahan sistem.']] },
    { g: 'catat', w: 'bima', q: 'Dua loket memberi syarat yang berbeda untuk layanan yang sama. Warga bingung.', o: [
      ['Memastikan syarat yang benar dan membuat satu daftar resmi untuk semua loket', 'Warga tertolong dan semua loket seragam.'],
      ['Memastikan syarat yang benar kepada atasan, lalu membantu warga itu sampai berkasnya diterima', 'Warga tertolong, loket lain masih bisa keliru.'],
      ['Membantu warga itu memakai syarat yang berlaku di loket Anda', 'Cepat, tetapi belum tentu benar.'],
      ['Meminta warga itu kembali ke loket yang pertama', 'Ia dilempar ke sana kemari.'],
      ['Mengatakan bahwa petugas loket lain memang sering salah', 'Menjatuhkan rekan dan tidak menolong.']] },
    { g: 'api', w: 'wulan', q: 'Listrik padam sampai sore. Beberapa warga membutuhkan surat untuk berobat hari ini.', o: [
      ['Mendahulukan yang mendesak dan menjadwalkan sisanya dengan pasti', 'Yang genting tertolong dan sisanya mendapat kepastian.'],
      ['Mendahulukan yang mendesak dengan surat manual yang sah', 'Yang genting tertolong, tetapi warga lain belum mendapat kepastian.'],
      ['Mencatat semua warga menurut nomor antrean dan menghubungi mereka setelah listrik menyala', 'Tertib, tetapi yang mendesak ikut menunggu.'],
      ['Meminta semua warga pulang dan datang lagi besok', 'Kebutuhan berobat diabaikan.'],
      ['Meninggalkan loket karena tidak ada yang bisa dikerjakan', 'Warga dibiarkan tanpa bantuan.']] }],
  ringkas: [['kuitansi', 'Tetap <b>layani</b> dengan cara sah'], ['suara', '<b>Jujur</b> soal keadaan'], ['medis', 'Dahulukan yang <b>mendesak</b>'], ['cari', 'Benahi <b>akar masalah</b>']]
});
}
