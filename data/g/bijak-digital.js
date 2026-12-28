/* Misi game TKP Teknologi Informasi dan Komunikasi di Pusat Digital. Format: lihat assets/game/bijak.js. */
{
const X = (id, n, o) => GM.bijak('digital', 'Teknologi Informasi dan Komunikasi', id, n, o);

X('tik-aman', 'Keamanan akun dan data', {
  buka: 'Pencuri data jarang mendobrak pintu. Mereka <b>mengetuk lewat pesan</b>. Ayo belajar mengenalinya.',
  alat: ['telepon', 'Lapor tim TI'],
  kenali: [['#OTP', 'OTP', '<b>One-Time Password</b>: kode sekali pakai. Jangan diberikan kepada <b>siapa pun</b>, termasuk yang mengaku petugas.'], ['amplop', 'Phishing', '<b>Pesan palsu</b> yang memancing Anda membuka tautan atau mengisi kata sandi.'], ['rahasia', 'Data pribadi', 'Nama, NIK, alamat, nomor telepon, dan data lain <b>tentang seseorang</b>.']],
  kunci: ['Jangan klik', 'Amankan', 'Lapor'], kalimat: '<b>Jangan klik</b>, <b>amankan</b> akun, lalu <b>lapor</b> supaya orang lain ikut waspada.',
  lihat: { siapa: 'bima', mood: 'sedih', s: '"Ada pesan: akun kantor diblokir kalau tidak klik tautan ini. Saya harus bagaimana?"', b: [
    ['Menyuruhnya klik supaya akunnya tidak diblokir', 'Kata sandinya dicuri. <b>Data kantor bocor</b>.', 'gembokRusak'],
    ['Menyuruhnya menghapus pesan itu', 'Bima aman, tetapi <b>rekan lain</b> bisa tertipu.', 'tolak'],
    ['Melarangnya klik, menyimpan bukti pesan, dan melapor ke tim TI', 'Akun aman dan semua pegawai <b>diperingatkan</b>.', 'perisai']] },
  tangga: { s: 'Anda telanjur mengisi kata sandi di halaman palsu.', p: 'Makin cepat bertindak dan jujur, makin kecil kerugiannya.', b: [
    ['Mengganti kata sandi, melapor ke tim TI, dan memperingatkan rekan', 'Akun diamankan dan <b>orang lain terlindungi</b>.'],
    ['Segera mengganti kata sandi dan melapor ke tim TI', 'Cepat dan jujur.'],
    ['Mengganti kata sandi, tetapi tidak memberi tahu siapa pun', 'Akun aman, tetapi ancamannya tidak diketahui.'],
    ['Menunggu dulu apakah ada kejadian yang aneh pada akun itu', 'Pencuri diberi waktu.'],
    ['Menghapus jejak supaya tidak ada yang tahu Anda tertipu', 'Menutupi insiden dan memperbesar bahaya.']] },
  coba: [
    { g: '#OTP', w: 'tamu', q: 'Seseorang menelepon, mengaku dari tim TI pusat, dan meminta kode OTP Anda.', o: [
      ['Menolak, memeriksa ke nomor resmi tim TI, dan melaporkan nomor penelepon', 'Akun aman dan penipunya bisa ditelusuri.'],
      ['Menolak memberi kode dan langsung menutup telepon dari orang yang mengaku petugas itu', 'Akun aman, tetapi belum dilaporkan.'],
      ['Meminta penelepon mengirim surat tugas lewat pesan sebelum kodenya diberikan', 'Hati-hati, tetapi surat bisa dipalsukan. OTP tetap rahasia.'],
      ['Menanyakan kepada rekan apakah ia juga pernah ditelepon', 'Tidak menyelesaikan ancaman.'],
      ['Memberikan kodenya karena ia menyebut nama lengkap Anda', 'Mengetahui nama bukan bukti petugas.']] },
    { g: 'layar', w: 'dimas', q: 'Anda menemukan flashdisk tanpa nama di area parkir kantor.', o: [
      ['Menyerahkannya ke tim TI tanpa membukanya dan mengingatkan rekan', 'Bisa berisi program jahat. Tim TI punya alat pemeriksanya.'],
      ['Menyerahkannya ke tim TI tanpa mencolokkannya ke komputer mana pun', 'Tepat dan aman.'],
      ['Menitipkannya di pos satpam sampai ada pemilik yang datang mengambilnya', 'Aman bagi Anda, tetapi isinya tetap berisiko.'],
      ['Mencolokkannya ke komputer lama untuk mencari nama pemiliknya di dalam berkas', 'Niatnya baik, tetapi program jahat bisa masuk.'],
      ['Mengambilnya untuk dipakai sendiri', 'Bukan milik Anda dan berbahaya.']] },
    { g: 'rahasia', w: 'tuti', q: 'Teman lama meminta daftar nomor telepon warga untuk promosi usahanya.', o: [
      ['Menolak, menjelaskan alasannya, dan menyarankan promosi lewat bazar warga', 'Data aman dan ia tetap punya jalan yang sah.'],
      ['Menolak dengan sopan dan menjelaskan bahwa data warga hanya untuk keperluan layanan', 'Data warga terlindungi.'],
      ['Mengatakan bahwa daftarnya sedang tidak ada supaya ia tidak tersinggung', 'Data aman, tetapi dengan berbohong.'],
      ['Memberikan beberapa nomor saja karena ia teman lama yang bisa dipercaya', 'Sedikit pun tetap membocorkan data.'],
      ['Menjual daftar itu dengan harga murah', 'Memperdagangkan data warga.']] }],
  ringkas: [['amplop', 'Curigai <b>tautan mendesak</b>'], ['#OTP', 'OTP untuk <b>Anda sendiri</b>'], ['rahasia', 'Data warga <b>bukan untuk dibagi</b>'], ['lapor', 'Segera <b>lapor</b> tim TI']]
});

X('tik-hoaks', 'Hoaks dan media sosial', {
  buka: 'Kabar palsu berlari lebih cepat daripada kabar benar. Tugas Anda: <b>berhenti, periksa, luruskan</b>.',
  alat: ['komputer', 'Periksa sumber', { s: 'Fakta', w: '#2f9a68' }],
  kenali: [['palsu', 'Hoaks', '<b>Kabar bohong</b> yang dibuat seolah-olah benar.'], ['layar', 'Deepfake', 'Video atau suara <b>tiruan buatan komputer</b> yang tampak asli.'], ['suara', 'Kanal resmi', '<b>Situs atau akun sah</b> milik instansi untuk memberi penjelasan.']],
  kunci: ['Tahan', 'Periksa', 'Luruskan'], kalimat: '<b>Tahan</b> jari Anda, <b>periksa</b> sumbernya, lalu <b>luruskan</b> lewat kanal resmi.',
  lihat: { siapa: 'wulan', mood: 'sedih', s: '"Di grup RT ada kabar layanan KTP akan berbayar mulai besok. Benarkah?"', b: [
    ['Meneruskan kabar itu ke grup lain untuk bertanya', 'Kabar palsu <b>makin menyebar</b>. Warga panik.', 'viral'],
    ['Menjawab bahwa Anda tidak tahu dan tidak meneruskannya', 'Tidak ikut menyebar, tetapi Wulan <b>masih bingung</b>.', 'tanya'],
    ['Memeriksa aturan resmi, menjelaskan kepada Wulan, dan mengirim bahan klarifikasi ke grup', 'Warga tenang karena ada <b>sumber yang jelas</b>.', 'suara']] },
  tangga: { s: 'Potongan video pimpinan Anda viral. Versi lengkapnya bermakna lain.', p: 'Luruskan dengan bukti, lewat jalur yang berwenang.', b: [
    ['Membantu humas merilis video utuh beserta penjelasan yang mudah dipahami', 'Lewat jalur resmi, lengkap, dan <b>jelas bagi warga</b>.'],
    ['Melapor kepada humas dan menyerahkan video versi lengkapnya', 'Jalurnya tepat dan ada bukti.'],
    ['Mengunggah sendiri video lengkap di akun pribadi Anda', 'Isinya benar, tetapi bukan kanal resmi.'],
    ['Menunggu warga bosan dan berpindah ke kabar yang lain', 'Salah paham dibiarkan.'],
    ['Membalas komentar warganet dengan kata-kata kasar memakai akun palsu', 'Memperburuk citra dan tidak jujur.']] },
  coba: [
    { g: 'keluarga', w: 'sari', q: 'Paman Anda mengirim kabar bohong soal obat ajaib di grup keluarga.', o: [
      ['Menjelaskan faktanya lewat pesan pribadi dan mengajaknya memeriksa kabar bersama', 'Fakta sampai, paman tidak malu, dan ia belajar memeriksa.'],
      ['Mengirim tautan pemeriksa fakta di grup dengan bahasa yang sopan dan tidak menyindir paman', 'Kabar diluruskan dengan sopan.'],
      ['Mendiamkan kabar itu dan tidak ikut meneruskannya kepada siapa pun', 'Tidak menyebar, tetapi keluarga masih bisa percaya.'],
      ['Keluar dari grup keluarga karena terlalu sering berisi kabar yang tidak benar', 'Menghindar dan masalahnya tetap ada.'],
      ['Meneruskannya untuk berjaga-jaga siapa tahu benar', 'Ikut menyebarkan kabar bohong.']] },
    { g: 'bicara', w: 'dimas', q: 'Warganet berkomentar kasar di akun kantor. Sebagian isinya kritik yang benar.', o: [
      ['Menjawab kritiknya dengan data dan sopan, lalu meneruskannya ke unit terkait', 'Kritik ditindaklanjuti tanpa membalas emosi.'],
      ['Menjawab dengan sopan dan mengarahkan warganet itu ke saluran pengaduan resmi kantor', 'Sopan, tetapi kritiknya belum ditindaklanjuti langsung.'],
      ['Menyukai komentar yang mendukung kantor supaya komentar kasar itu tertutup', 'Tidak menjawab kritiknya.'],
      ['Menghapus semua komentar yang bernada negatif', 'Kritik yang benar ikut hilang.'],
      ['Membalas dengan sindiran supaya ia tahu rasanya diserang di muka umum', 'Merusak nama kantor.']] },
    { g: 'layar', w: 'bima', q: 'Rekaman suara mirip pimpinan menyuruh Anda mengirim uang kegiatan malam ini juga.', o: [
      ['Menghubungi pimpinan langsung, tidak mengirim uang, dan melaporkan rekaman itu', 'Penipuan suara tiruan digagalkan dan dilaporkan.'],
      ['Menghubungi pimpinan lewat nomor yang sudah Anda kenal sebelum melakukan apa pun', 'Pemeriksaan yang tepat.'],
      ['Membalas pesan itu dan meminta pengirimnya mengirim rekaman suara sekali lagi', 'Penipu bisa membuat suara tiruan lagi.'],
      ['Mengabaikan pesan itu tanpa memberi tahu siapa pun', 'Anda selamat, rekan lain belum tentu.'],
      ['Mengirim uangnya karena suaranya sangat mirip', 'Suara bisa ditiru komputer.']] }],
  ringkas: [['larang', '<b>Tahan</b> sebelum membagikan'], ['cari', '<b>Periksa</b> sumber dan konteks'], ['suara', 'Luruskan lewat <b>kanal resmi</b>'], ['bicara', 'Jawab <b>sopan dan berdata</b>']]
});

X('tik-ai', 'Kecerdasan buatan dan alat digital', {
  buka: 'AI bisa mempercepat kerja. Tetapi yang <b>bertanggung jawab tetap Anda</b>.',
  alat: ['buku', 'Cocokkan sumber', { s: 'Sumber', w: '#1667c7' }],
  kenali: [['#AI', 'Kecerdasan buatan', '<b>Program yang meniru cara berpikir manusia</b>, misalnya membuat teks atau gambar.'], ['cari', 'Verifikasi', '<b>Memeriksa hasil AI</b> ke sumber asli. AI bisa salah dengan sangat meyakinkan.'], ['rahasia', 'Data rahasia', 'Data warga atau dokumen dinas. <b>Jangan ditempel</b> ke layanan AI umum.']],
  kunci: ['Bantu', 'Periksa', 'Lindungi'], kalimat: 'Pakai AI sebagai <b>alat bantu</b>, <b>periksa</b> hasilnya, dan <b>lindungi</b> data rahasia.',
  lihat: { siapa: 'dimas', mood: 'senang', prop: 'kertas', s: '"Laporan selesai lima menit! Semua dibuat AI. Langsung kita kirim?"', b: [
    ['Mengirimnya langsung karena tulisannya rapi', 'Ternyata <b>angkanya karangan</b>. Kantor malu.', 'palsu'],
    ['Melarangnya memakai AI dan menyuruhnya menulis ulang', 'Isinya aman, tetapi <b>manfaat AI</b> terbuang.', 'jam'],
    ['Memeriksa tiap angka ke sumber asli, memperbaiki, lalu mengirimnya', 'Cepat <b>dan</b> benar. AI membantu, manusia memutuskan.', 'grafik']] },
  tangga: { s: 'Anda diminta merangkum 200 keluhan warga yang memuat nama dan NIK.', p: 'AI boleh membantu, tetapi <b>data pribadi</b> harus dilindungi.', b: [
    ['Menghapus data pribadi, memakai alat resmi kantor, lalu memeriksa hasilnya', 'Cepat, aman, dan <b>diperiksa</b>.'],
    ['Merangkumnya dengan lembar kerja di komputer kantor sampai selesai', 'Aman dan benar, tetapi lebih lama.'],
    ['Merangkum sebagian keluhan yang paling mudah dibaca terlebih dahulu', 'Sebagian suara warga terlewat.'],
    ['Meminta tenggat diundur tanpa memberi rencana pengerjaan yang jelas', 'Menunda tanpa jalan keluar.'],
    ['Menempel semua data ke layanan AI umum supaya cepat selesai', 'Nama dan NIK warga keluar dari kantor.']] },
  coba: [
    { g: 'dunia', w: 'tamu', q: 'Turis asing bertanya syarat layanan. Anda memakai penerjemah di ponsel.', o: [
      ['Memakai kalimat pendek, memastikan ia paham, dan menyiapkan panduan dua bahasa', 'Tertolong sekarang dan siap untuk berikutnya.'],
      ['Memakai kalimat pendek dan mengecek kembali apakah maksudnya sudah dipahami', 'Alat dipakai dengan hati-hati.'],
      ['Memberikan ponsel Anda supaya ia menerjemahkan sendiri semua syarat di papan', 'Ada bantuan, tetapi ia bisa salah paham.'],
      ['Memintanya kembali bersama pemandu yang bisa berbahasa Indonesia', 'Ia dibebani mencari penerjemah.'],
      ['Mengangguk saja walaupun Anda tidak mengerti pertanyaannya', 'Ia bisa pulang dengan informasi yang salah.']] },
    { g: 'tabel', w: 'bima', q: 'Dasbor otomatis menunjukkan jumlah penerima bantuan naik dua kali lipat dalam sehari.', o: [
      ['Mencocokkan ke data asal, menahan laporan, dan memperbaiki sumber salahnya', 'Kesalahan ditemukan sebelum menyesatkan.'],
      ['Mencocokkan angka itu dengan data asal sebelum memasukkannya ke laporan pimpinan', 'Tepat, tetapi sumber salahnya belum dibenahi.'],
      ['Memasukkan angkanya dengan catatan bahwa datanya mungkin perlu dicek lagi', 'Jujur, tetapi pekerjaan memeriksa dilempar.'],
      ['Memakai angka kemarin supaya laporannya terlihat wajar', 'Angka diganti tanpa dasar.'],
      ['Melaporkan kenaikan itu sebagai keberhasilan program', 'Menyampaikan data yang belum tentu benar.']] },
    { g: '#AI', w: 'nadia', q: 'Rekan khawatir AI akan mengambil pekerjaannya sehingga ia menolak memakainya.', o: [
      ['Mendengarkannya, menunjukkan tugas yang terbantu AI, dan belajar bersama', 'Kekhawatirannya dihargai dan kemampuannya bertambah.'],
      ['Menunjukkan contoh tugas berulang yang bisa dipercepat AI tanpa menggantikan dirinya', 'Penjelasan yang baik, tetapi perasaannya belum didengar.'],
      ['Mengirimkan tautan pelatihan AI supaya bisa ia pelajari sendiri di waktu luang', 'Membantu, tetapi ia dibiarkan sendirian.'],
      ['Mengerjakan semua tugas yang memakai AI supaya ia tidak perlu belajar', 'Ia makin tertinggal.'],
      ['Mengatakan bahwa pegawai yang menolak AI memang akan diganti', 'Menakut-nakuti rekan.']] }],
  ringkas: [['#AI', 'AI adalah <b>alat bantu</b>'], ['cari', '<b>Periksa</b> ke sumber asli'], ['rahasia', 'Jangan unggah <b>data pribadi</b>'], ['lencana', '<b>Anda</b> yang bertanggung jawab']]
});

X('tik-adopsi', 'Adaptasi aplikasi dan sistem baru', {
  buka: 'Aplikasi baru sering terasa merepotkan di awal. Orang yang <b>mau belajar dan mengajari</b> membuat perubahan berhasil.',
  alat: ['layar', 'Belajar bersama', { k: [['#1667c7', '1'], ['#2f9a68', '2'], ['#ffd84a', '3']] }],
  kenali: [['putar', 'Adaptasi', '<b>Menyesuaikan diri</b> dengan cara kerja yang baru.'], ['orang', 'Pendampingan', '<b>Belajar bersama rekan</b> sampai ia bisa melakukannya sendiri.'], ['catat', 'Umpan balik', '<b>Masukan nyata</b> dari pemakai supaya aplikasi menjadi lebih baik.']],
  kunci: ['Belajar', 'Dampingi', 'Usulkan'], kalimat: '<b>Belajar</b> lebih dulu, <b>dampingi</b> rekan, lalu <b>usulkan</b> perbaikan.',
  lihat: { siapa: 'yusuf', mood: 'sedih', s: '"Saya sudah tua. Aplikasi baru ini membuat saya pusing. Lebih enak pakai kertas."', b: [
    ['Menjawab, "Zaman sudah berubah. Kalau tidak bisa, pensiun saja."', 'Pak Yusuf sakit hati dan <b>berhenti mencoba</b>.', 'gembokRusak'],
    ['Mengerjakan bagian Pak Yusuf setiap hari', 'Tugas selesai, tetapi ia <b>tetap tidak bisa</b>.', 'jam'],
    ['Mengajarinya langkah demi langkah dan membuat catatan bergambar', 'Ia bisa sendiri. Catatannya <b>berguna bagi semua</b>.', 'buku']] },
  tangga: { s: 'Kantor mengganti surat kertas dengan aplikasi. Banyak rekan mengeluh.', p: 'Jangan berhenti pada diri sendiri. <b>Bantu tim ikut berubah</b>.', b: [
    ['Mempelajarinya, membuka kelas kecil, dan mengirim masukan ke pengembang', 'Tim terbantu dan <b>aplikasinya membaik</b>.'],
    ['Mempelajarinya lebih dulu, lalu membantu rekan yang bertanya kepada Anda', 'Anda siap dan mau membantu.'],
    ['Mengikuti pelatihan wajib dan memakai aplikasi itu untuk tugas Anda sendiri', 'Baik untuk diri sendiri.'],
    ['Memakai aplikasi hanya ketika sedang diperiksa oleh atasan', 'Kepatuhan pura-pura.'],
    ['Mengajak rekan menolak aplikasi itu bersama-sama', 'Menghambat perubahan.']] },
  coba: [
    { g: 'layar', w: 'bima', q: 'Aplikasi baru punya kekurangan yang memperlambat pekerjaan tim.', o: [
      ['Mencatat masalahnya dengan contoh, melaporkannya, dan mencari cara sementara', 'Pengembang terbantu dan kerja tetap jalan.'],
      ['Melaporkan kekurangan itu kepada pengembang disertai contoh dan tangkapan layarnya', 'Laporan jelas dan bisa ditindaklanjuti.'],
      ['Menyampaikan keluhan secara umum di rapat bulanan bahwa aplikasinya lambat', 'Disampaikan, tetapi kurang jelas untuk diperbaiki.'],
      ['Kembali memakai cara lama diam-diam bersama rekan satu ruangan', 'Data terpecah dan masalahnya tersembunyi.'],
      ['Mengunggah ejekan tentang aplikasi itu di media sosial', 'Tidak membantu dan merusak nama kantor.']] },
    { g: 'jam', w: 'bima', q: 'Pelatihan sistem baru berbenturan dengan tugas rutin Anda.', o: [
      ['Mengatur ulang tugas bersama rekan, ikut pelatihan, lalu membagikan ilmunya', 'Tugas aman dan seluruh tim ikut belajar.'],
      ['Mengatur tugas rutin lebih awal supaya Anda bisa mengikuti pelatihan sampai selesai', 'Tugas dan pelatihan sama-sama berjalan.'],
      ['Meminta bahan pelatihannya saja untuk dibaca ketika pekerjaan sudah longgar', 'Tetap belajar, tetapi tanpa praktik.'],
      ['Mengirim rekan lain yang tidak berkepentingan supaya nama unit tetap tercatat', 'Hanya formalitas.'],
      ['Mengisi daftar hadir pelatihan lalu kembali ke ruangan', 'Tidak jujur.']] },
    { g: 'orang', w: 'wulan', q: 'Layanan berubah menjadi daring. Banyak warga lansia kebingungan mendaftar.', o: [
      ['Membuka meja bantuan dan melatih warga muda menjadi pendamping lansia', 'Lansia terbantu dan bantuannya terus tersedia.'],
      ['Membuka meja bantuan di kantor untuk mendampingi warga lansia saat mendaftar daring', 'Kebutuhan hari ini terjawab.'],
      ['Membagikan selebaran berisi langkah pendaftaran dengan huruf yang cukup besar', 'Membantu sebagian, tetapi tanpa pendampingan.'],
      ['Menyarankan warga lansia meminta bantuan cucu atau tetangganya masing-masing', 'Tugas kantor dialihkan ke keluarga.'],
      ['Menolak pendaftaran di luar aplikasi', 'Lansia kehilangan haknya.']] }],
  ringkas: [['buku', '<b>Belajar</b> lebih dulu'], ['orang', '<b>Dampingi</b> yang kesulitan'], ['catat', 'Beri <b>masukan nyata</b>'], ['putar', 'Terbuka pada <b>cara baru</b>']]
});
}
