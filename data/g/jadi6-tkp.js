/* Tambahan 20 misi TKP dari pola TO JadiASN Part 6 (celah yang soalnya ditambahkan di cache v135). Kasus ditulis baru, bukan salinan.
 * Urutan poin adalah penilaian penyusun, bukan kunci resmi. Langkah bentur: assets/game/faiz.js. Dimuat sesudah jadi6-twk.js.
 * T(id, kasus, [kepentingan, kepentingan], [[tindakan, alasan] dari poin 5 turun ke 1], kunci, dua kuis kilat) */
{
const T = (id, q, dua, o, kunci, kilat) => GM.tambahFaiz(id, { bentur: { q, dua, o, kunci }, kilat });

/* ---------- Pelayanan publik ---------- */
T('pel-keluhan', 'Warga sudah mendapat jadwal foto paspor hari Kamis, tetapi ingin pindah ke Senin karena harus menjaga ibunya. Jadwal Senin masih menunggu kepastian dari kantor cabang.', ['Warga ingin pindah hari', 'Jadwal lamanya jangan sampai hangus'], [
  ['Menahan jadwal Kamis, menanyakan hari Senin, dan mengubahnya setelah warga setuju.', 'Ada <b>cadangan</b> selama kepastian belum datang.'],
  ['Mengajukan hari Senin ke cabang dan mengabari warga begitu jawabannya sudah diterima.', 'Ditindaklanjuti, tetapi nasib jadwal Kamis tidak dijelaskan.'],
  ['Menjelaskan bahwa perpindahan jadwal bergantung pada kantor cabang yang bersangkutan.', 'Benar, tetapi belum ada tindakan.'],
  ['Menyarankan warga menelepon sendiri kantor cabang untuk menanyakan jadwal Senin.', 'Pekerjaan petugas dialihkan kepada warga.'],
  ['Membatalkan jadwal Kamis sekarang dan langsung mengajukan permohonan untuk hari Senin.', 'Warga bisa kehilangan <b>kedua</b> jadwal.']],
  'Yang lama <b>ditahan</b>, yang baru <b>dipastikan</b>, baru <b>dipindah</b>.', [
  ['Jadwal baru belum pasti. Apa yang dilakukan dengan jadwal lama?', ['Ditahan dahulu', 'Dibatalkan segera', 'Diberikan ke warga lain', 'Dihapus dari catatan'], 'Jangan melepas pegangan sebelum ada <b>pengganti</b>.'],
  ['Petugas Rabu dan tanda terima menyebut hari berbeda. Apa langkah pertama?', ['Memastikan ke bagian yang menerbitkan', 'Memilih hari yang paling cepat', 'Membela ucapan rekan sendiri', 'Meminta warga memilih sendiri harinya'], 'Tanya <b>pihak yang tahu</b>, bukan menebak.']]);

T('pel-inklusi', 'Museum adat mewajibkan pengunjung mengenakan selendang panjang. Seorang pengguna kursi roda khawatir ujungnya tersangkut roda. Penjaga adat ingin aturannya tetap dihormati.', ['Aturan adat dihormati', 'Pengunjung aman dan ikut masuk'], [
  ['Mengajak pengunjung dan penjaga adat menyepakati cara memakai selendang yang aman.', 'Maknanya tetap, <b>cara memakainya</b> yang disesuaikan.'],
  ['Meminjamkan selendang yang lebih pendek sambil memberi tahu penjaga adat sesudahnya.', 'Aman, tetapi penjaga adat tidak diajak menyepakati.'],
  ['Menjelaskan makna selendang itu kepada pengunjung supaya ia memahami alasan aturannya.', 'Informasinya baik, bahayanya belum teratasi.'],
  ['Menawarkan pengunjung melihat koleksi museum melalui video di ruang tunggu depan.', 'Ia dipisahkan dari pengunjung lain.'],
  ['Meminta pengunjung mengikuti aturan seperti semua tamu lain yang datang hari itu.', 'Keselamatannya diabaikan.']],
  'Cari <b>maksud</b> aturannya, lalu sesuaikan <b>caranya</b> bersama kedua pihak.', [
  ['Aturan adat menyulitkan pengguna kursi roda. Siapa yang diajak bicara?', ['Pengguna itu dan pemangku adat', 'Hanya pemangku adatnya', 'Hanya keluarga pengguna kursi itu', 'Pengunjung lain yang hadir'], 'Keduanya <b>pemilik jawabannya</b>.'],
  ['Mengapa menonton lewat video bukan pilihan terbaik?', ['Ia tetap terpisah dari yang lain', 'Videonya pasti berkualitas buruk', 'Ruang tunggunya terlalu dingin', 'Ia harus membayar dua kali'], 'Inklusi berarti <b>ikut serta</b>.']]);

T('pel-etika', 'Penjual kue mengisi formulir bantuan modal. Pada kolom keuntungan ia menulis seluruh uang penjualan sebulan. Jika dikirim begitu saja, usahanya dinilai terlalu besar dan ditolak.', ['Data harus benar', 'Warga belum memahami istilahnya'], [
  ['Mendampinginya menghitung angka yang sebenarnya dengan contoh belanja sehari-hari.', 'Warga <b>paham</b> dan datanya <b>benar</b>.'],
  ['Menunjukkan kolom yang keliru dan memintanya menghitung ulang dengan mengurangi biaya belanja.', 'Arahnya benar, pendampingannya kurang.'],
  ['Memberikan lembar petunjuk pengisian supaya ia dapat mempelajarinya sebelum mengirim.', 'Ada bantuan, tetapi istilahnya masih bisa membingungkan.'],
  ['Menerima formulirnya dan membiarkan tim penilai menemukan sendiri kekeliruan tersebut.', 'Petugas tahu salah tetapi diam.'],
  ['Mengganti angkanya dengan perkiraan petugas agar permohonannya lolos tahap penilaian.', 'Data menjadi <b>karangan</b> petugas.']],
  'Bantu warga <b>mengerti angkanya</b>, jangan mengarang angkanya.', [
  ['Penjualan Rp5 juta, belanja bahan dan biaya Rp4 juta. Berapa keuntungannya?', ['Rp1 juta', 'Rp5 juta', 'Rp4 juta', 'Rp9 juta'], 'Keuntungan = <b>penjualan dikurangi biaya</b>.'],
  ['Warga salah mengisi karena tidak paham istilah. Siapa yang mengubah angkanya?', ['Warga, setelah diberi penjelasan', 'Petugas, tanpa memberi tahu', 'Tim penilai, setelah menolak', 'Warga lain yang sedang mengantre'], 'Data tetap <b>milik warga</b>.']]);

T('pel-sistem', 'Dua belas calon pekerja meminta surat sehat. Puskesmas tutup 40 menit lagi dan tiap orang harus diukur tekanan darahnya selama tiga menit. Alatnya satu, petugasnya dua. Sebagian formulir belum diisi.', ['Semua orang ingin selesai hari ini', 'Waktu dan alat terbatas'], [
  ['Seorang mengukur yang formulirnya siap, seorang lagi membantu pengisian dan memberi kepastian bagi sisanya.', 'Tugas <b>dibagi</b> sehingga alatnya tidak pernah menganggur.'],
  ['Kedua petugas melayani bergantian menurut nomor antrean dan memberi jadwal bagi yang tersisa.', 'Adil, tetapi waktunya habis menunggu formulir yang belum diisi.'],
  ['Mengumumkan sisa waktu supaya setiap orang dapat memutuskan menunggu atau pulang.', 'Jujur, tetapi cara kerjanya belum diperbaiki.'],
  ['Meminta semuanya kembali besok pagi agar pemeriksaannya dapat dilakukan lebih tenang.', 'Waktu 40 menit terbuang.'],
  ['Melewati pengukuran dan menerbitkan kedua belas surat sehat sebelum puskesmas tutup.', 'Cepat, tetapi pemeriksaan wajib dihilangkan.']],
  'Hitung dulu: 12 × 3 = <b>36 menit mengukur</b>. Lalu <b>bagi tugas</b>.', [
  ['Telepon hanya satu, petugas dua. Apa pembagian yang paling tepat?', ['Satu menelepon, satu memeriksa berkas', 'Keduanya menunggu giliran menelepon', 'Keduanya memeriksa berkas yang sama', 'Satu menelepon, satu pulang lebih awal'], 'Alat yang terbatas <b>dijaga tetap bekerja</b>.'],
  ['Waktu tidak cukup untuk semua. Apa yang berhak diterima warga yang tersisa?', ['Kepastian jadwal berikutnya', 'Janji tanpa waktu yang jelas', 'Nomor antrean baru dari awal', 'Saran datang lebih pagi saja'], 'Jangan pulang dengan <b>tangan kosong</b>.']]);

/* ---------- Jejaring kerja ---------- */
T('jej-mitra', 'Kelompok petani rutin memberikan catatan panen untuk penelitian kantor Anda. Kini mereka enggan karena hanya dimintai angka dan tidak pernah mendengar hasilnya. Laporan harus selesai bulan depan.', ['Laporan membutuhkan data', 'Petani ingin dilibatkan'], [
  ['Membahas temuan awal bersama petani dan menyepakati peran mereka sampai laporan selesai.', 'Petani menjadi <b>mitra</b>, bukan sumber angka.'],
  ['Mengirimkan ringkasan hasil kepada petani lalu meminta mereka melanjutkan pencatatan.', 'Hasilnya dibagikan, tetapi hanya satu arah.'],
  ['Menjelaskan bahwa data mereka sangat penting bagi laporan yang sedang dikerjakan kantor.', 'Menghargai, belum melibatkan.'],
  ['Menaikkan uang pengganti catatan supaya petani kembali mengirimkan angka panennya.', 'Yang diminta adalah keterlibatan, bukan uang.'],
  ['Memakai angka panen tahun lalu dan menyelesaikan laporan tanpa menunggu petani.', 'Data usang dan mitra ditinggalkan.']],
  'Mitra ikut <b>membahas</b>, bukan hanya <b>mengisi</b>.', [
  ['Peserta takut mengkritik program karena yayasan pendana hadir. Apa yang dilindungi?', ['Nama pengkritiknya', 'Isi kritiknya dari yayasan', 'Jumlah dana yayasan', 'Jadwal acara berikutnya'], '<b>Isi</b> disampaikan, <b>nama</b> dijaga.'],
  ['Mitra menawarkan pelatihan gratis dan minta diumumkan hari ini. Apa yang dilakukan?', ['Membahasnya dengan pihak yang berwenang', 'Mengumumkannya segera karena tidak berbayar', 'Menolaknya karena terlalu mendadak', 'Mengumumkannya atas nama pribadi'], 'Gratis pun tetap ada <b>batas wewenang</b>.']]);

T('jej-lintas', 'Satu mobil derek dibutuhkan dua dinas pagi ini. Lokasi A perlu dua jam, tetapi penjaga gerbangnya hanya ada sampai pukul sepuluh. Di lokasi B, pohon miring mengancam jalan sekolah yang belum ditutup.', ['Lokasi A terbatas waktunya', 'Lokasi B menyangkut keselamatan'], [
  ['Menutup jalan di B untuk sementara, mengerjakan A sebelum gerbang tutup, lalu segera ke B.', 'Bahaya <b>dicegah dahulu</b>, lalu waktunya dipakai dengan tepat.'],
  ['Mengerjakan B lebih dahulu dan meminta penjaga gerbang A memperpanjang jam jaganya.', 'Keselamatan diutamakan, tetapi A bergantung pada izin.'],
  ['Mempertemukan kedua dinas supaya mereka memutuskan sendiri lokasi yang didahulukan.', 'Melibatkan, tetapi waktu terus berjalan.'],
  ['Mengerjakan lokasi yang permintaannya lebih dahulu masuk ke dalam daftar pemakaian.', 'Bahaya dan batas waktu diabaikan.'],
  ['Menunda pekerjaan kedua lokasi sampai tersedia mobil derek tambahan dari kota lain.', 'Kedua masalah dibiarkan.']],
  'Tanya: mana yang <b>berbahaya</b>? mana yang <b>pintunya menutup</b>? Atasi keduanya.', [
  ['Satu alat untuk dua lokasi. Apa yang diperiksa lebih dulu?', ['Bahaya dan batas waktu tiap lokasi', 'Pangkat orang yang memintanya', 'Jarak lokasi ke warung terdekat', 'Lokasi yang paling mudah'], 'Urutan mengikuti <b>risiko dan waktu</b>.'],
  ['Praktik butuh alat, teori tidak. Waktu kelas kurang. Apa yang dipindahkan?', ['Teori, agar praktik cukup waktu', 'Praktik, agar teori cukup waktu', 'Keduanya ke bulan depan', 'Jam pulang semua peserta'], 'Pindahkan yang <b>tidak bergantung</b> pada tempat.']]);

T('jej-konflik', 'Kepala seksi mengubah rancangan brosur yang Anda susun tanpa memberi alasan. Dua rekan menganggap perubahannya membingungkan, tetapi mereka diam. Brosur dicetak lusa.', ['Keputusan ada pada kepala seksi', 'Masukan tim perlu didengar'], [
  ['Menanyakan alasan perubahan sambil menunjukkan bagian yang dikhawatirkan membingungkan pembaca.', 'Masukan sampai tanpa <b>melangkahi wewenang</b>.'],
  ['Mengajak kedua rekan menulis catatan bersama untuk disampaikan kepada kepala seksi besok.', 'Membantu, tetapi waktu menjelang cetak makin sempit.'],
  ['Menerima perubahan itu dan mencatat masukan rekan untuk penyusunan brosur berikutnya.', 'Tenang, tetapi brosur ini tetap membingungkan.'],
  ['Membiarkan brosur dicetak karena tanggung jawabnya berada pada kepala seksi.', 'Tahu ada masalah tetapi diam.'],
  ['Mengembalikan rancangan semula ke percetakan tanpa memberi tahu kepala seksi.', 'Melangkahi wewenang secara diam-diam.']],
  '<b>Tanya alasannya</b>, tunjukkan <b>dampaknya</b>, hormati <b>keputusannya</b>.', [
  ['Atasan mengubah usulan tanpa alasan. Apa kalimat pembuka terbaik?', ['Boleh saya tahu pertimbangannya?', 'Mengapa usul saya dirusak?', 'Terserah Bapak dan Ibu saja nanti.', 'Nanti saya ganti lagi sendiri.'], '<b>Bertanya</b> membuka pembicaraan.'],
  ['Dua dusun memakai kata “hulu” dengan arti berbeda. Apa jalan keluarnya?', ['Menyepakati patokan di peta', 'Memilih arti dusun terbesar', 'Melarang kata itu dipakai', 'Mencari siapa yang keliru'], 'Samakan <b>arti</b>, bukan mencari yang salah.']]);

T('jej-relasi', 'Rekan Anda ingin belajar memimpin rapat dengan mitra, tetapi gugup. Rapat lusa penting karena menentukan jadwal proyek. Biasanya Anda yang memimpin.', ['Rekan perlu kesempatan', 'Hasil rapat harus tetap baik'], [
  ['Berlatih bersamanya, memberinya satu bagian rapat, dan siap membantu di sampingnya.', 'Ia <b>berperan</b>, risikonya tetap terjaga.'],
  ['Mengajaknya hadir dan mencatat cara Anda memimpin supaya siap pada rapat berikutnya.', 'Ia belajar, tetapi belum mencoba.'],
  ['Memberinya bahan bacaan tentang cara berunding dan menyemangatinya supaya lebih percaya diri.', 'Baik, tetapi tanpa latihan nyata.'],
  ['Memimpin rapat seperti biasa dan menunggu sampai rasa gugupnya hilang dengan sendirinya.', 'Kemampuannya tidak akan tumbuh.'],
  ['Menyerahkan seluruh rapat kepadanya dan membiarkannya belajar dalam keadaan sulit.', 'Rekan dan proyek sama-sama dipertaruhkan.']],
  '<b>Latih – beri bagian – dampingi.</b>', [
  ['Anggota hanya berani berpendapat lewat pesan pribadi. Apa yang dilakukan ketua?', ['Menanyakan cara yang nyaman baginya', 'Membacakan pesannya beserta namanya', 'Memintanya berhenti mengirim pesan', 'Menunjuknya mendadak dalam rapat'], 'Keberanian tumbuh dari <b>rasa aman</b>.'],
  ['Rekan baru pertama kali berunding. Peran awal yang paling tepat?', ['Satu bagian kecil dengan pendamping', 'Seluruh perundingan sendirian', 'Duduk tanpa diberi tugas apa pun', 'Menyiapkan minuman untuk para mitra'], 'Peran <b>nyata</b>, ukurannya <b>pas</b>.']]);

/* ---------- Sosial budaya ---------- */
T('sos-adat', 'Petugas pos gunung mengeluarkan status “siaga”. Pendaki setempat mengira itu berarti aman karena dalam bahasa kampungnya siaga berarti siap berangkat. Rombongan hendak naik satu jam lagi.', ['Kebiasaan setempat dihargai', 'Keselamatan pendaki dijaga'], [
  ['Menemui rombongan, menjelaskan bahayanya, dan mengajak tetua menyepakati padanan kata setempat.', 'Bahaya dicegah sekarang dan <b>salah paham</b> tidak terulang.'],
  ['Menahan keberangkatan rombongan dan menerangkan arti resmi status tersebut kepada mereka.', 'Selamat hari ini, tetapi istilahnya masih bisa keliru lagi.'],
  ['Memasang papan berisi penjelasan semua status gunung di dekat pintu pendakian.', 'Berguna, tetapi rombongan berangkat satu jam lagi.'],
  ['Menyampaikan status itu sekali lagi melalui pengeras suara dengan istilah yang sama.', 'Kata yang disalahpahami hanya diulang.'],
  ['Membiarkan rombongan naik karena orang setempat dianggap lebih mengenal gunungnya.', 'Nyawa dipertaruhkan atas nama adat.']],
  'Jelaskan <b>akibatnya</b>, lalu cari <b>kata yang sama-sama dipahami</b>.', [
  ['Istilah resmi berbeda arti dengan bahasa kampung. Apa jembatannya?', ['Padanan kata bersama tokoh setempat', 'Istilah asing yang lebih panjang', 'Larangan memakai bahasa kampung', 'Pengumuman yang sama dengan suara keras'], 'Ilmu resmi dan pengetahuan lokal <b>dipertemukan</b>.'],
  ['Tenda digeser demi lansia, kini jalur sebelah sempit. Apa langkahnya?', ['Menata ulang bersama semua yang terdampak', 'Mengembalikan tenda tanpa bicara lagi', 'Membiarkannya karena lansia harus didahulukan', 'Menutup jalur sebelah sampai acara usai'], 'Perbaikan <b>tidak boleh memindahkan</b> masalah.']]);

T('sos-mediasi', 'Setelah banjir, dua pedagang mengaku berhak atas kios nomor 12. Daftar sewa, peta lama, dan buku iuran menunjukkan nama yang berbeda. Pasar dibuka lagi tiga hari lagi.', ['Kedua pedagang ingin berjualan', 'Hak kios harus jelas'], [
  ['Mencocokkan ketiga catatan bersama keduanya dan menyiapkan tempat sementara bagi mereka.', 'Haknya <b>dibuktikan</b>, penghasilan keduanya tetap jalan.'],
  ['Memeriksa ketiga catatan itu lebih dahulu dan mengumumkan hasilnya sebelum pasar dibuka.', 'Teliti, tetapi kedua pedagang tidak dilibatkan.'],
  ['Mengajak kedua pedagang berdamai dan saling mengalah demi kelancaran pembukaan pasar.', 'Suasana reda, haknya tetap kabur.'],
  ['Memakai daftar sewa saja karena dokumen itu yang paling mudah ditemukan saat ini.', 'Dua bukti lain diabaikan.'],
  ['Mengundi kios itu di hadapan kedua pedagang dengan peluang yang sama besarnya.', 'Hak tidak ditentukan oleh keberuntungan.']],
  'Hak dicari lewat <b>bukti</b>, kebutuhan dijawab lewat <b>jalan sementara</b>.', [
  ['Tiga catatan kepemilikan berbeda. Apa yang dilakukan?', ['Mencocokkan tanggal dan asalnya', 'Memilih yang kertasnya paling baru', 'Mengundi di hadapan semua warga', 'Mengikuti warga yang lebih keras'], 'Telusuri <b>mengapa</b> berbeda.'],
  ['Dua kampung saling tuduh, ternyata panitia yang keliru. Apa tugas panitia?', ['Mengakui dan meluruskan di grup yang sama', 'Diam karena keduanya sudah tenang', 'Menyalahkan percetakan poster itu', 'Meminta kedua kampung untuk saling memaafkan'], 'Luruskan di <b>tempat kabar itu menyebar</b>.']]);

/* ---------- Teknologi informasi ---------- */
T('tik-hoaks', 'Di grup sekolah beredar gambar pengumuman “pendaftaran bantuan diperpanjang sampai tanggal 20”. Tidak ada tahun dan nama daerahnya. Beberapa orang tua hendak menunda pendaftaran yang tutup malam ini.', ['Orang tua butuh kepastian cepat', 'Kebenaran gambar belum jelas'], [
  ['Memeriksa pengumuman di laman resmi, sambil mengingatkan agar mendaftar sebelum malam ini.', 'Diperiksa, dan orang tua <b>tetap aman</b> selama menunggu.'],
  ['Menanyakan kebenaran gambar itu kepada dinas dan menyampaikan jawabannya di grup sekolah.', 'Sumbernya tepat, tetapi batas malam ini tidak diingatkan.'],
  ['Meminta anggota grup tidak menyebarkan gambar itu sampai kebenarannya diketahui.', 'Penyebaran ditahan, belum ada kepastian.'],
  ['Meneruskan gambar itu dengan catatan bahwa isinya masih perlu diperiksa masing-masing.', 'Kabar yang belum pasti tetap menyebar.'],
  ['Menyarankan orang tua menunggu tanggal 20 karena waktunya menjadi lebih longgar.', 'Mereka bisa kehilangan bantuan.']],
  'Tiga pemeriksaan: <b>sumbernya, tahunnya, daerahnya</b>.', [
  ['Gambar pengumuman tanpa tahun. Apa risikonya?', ['Bisa jadi kabar lama yang beredar lagi', 'Gambarnya tidak dapat diperbesar', 'Hurufnya sulit dibaca oleh warga lansia', 'Ukurannya memenuhi penyimpanan'], 'Benar dahulu, <b>belum tentu sekarang</b>.'],
  ['Kabar perpanjangan belum pasti, tenggat lama malam ini. Apa sarannya?', ['Tetap ikuti tenggat lama', 'Tunggu kabar berikutnya', 'Ikuti tenggat yang baru', 'Batalkan pendaftaran'], 'Pilih yang <b>tidak merugikan</b> bila kabarnya salah.']]);

T('tik-ai', 'Aplikasi mengubah rekaman rapat desa menjadi tulisan. Nama dua dusun tertukar, dan nomor telepon warga ikut tercantum. Tautannya sudah dibagikan ke 30 peserta. Hasilnya dipakai sore ini.', ['Notulen dibutuhkan sore ini', 'Data warga harus terlindungi'], [
  ['Menutup tautan, menghapus nomor warga, mencocokkan nama dengan rekaman, lalu membagikan ulang.', '<b>Kebocoran</b> dihentikan dulu, lalu <b>ketepatan</b> diperbaiki.'],
  ['Memperbaiki nama dusun dan nomor warga pada berkas yang tautannya sudah dibagikan.', 'Isinya benar, tetapi selama diperbaiki datanya masih terbuka.'],
  ['Memberi tahu peserta bahwa tulisan itu buatan aplikasi dan mungkin memuat kekeliruan.', 'Jujur, tetapi kedua masalahnya belum diperbaiki.'],
  ['Meminta peserta rapat memeriksa sendiri bagian yang menyangkut dusunnya masing-masing.', 'Tanggung jawab dialihkan dan data tetap terbuka.'],
  ['Memakai hasil itu apa adanya karena kesalahan aplikasi biasanya dapat dimaklumi peserta.', 'Keputusan bisa keliru dan warga dirugikan.']],
  '<b>Tutup</b> yang bocor, <b>cocokkan</b> yang keliru, baru <b>bagikan</b>.', [
  ['Hasil AI salah sekaligus membuka data pribadi. Mana yang ditangani dulu?', ['Menutup akses datanya', 'Memperbaiki ejaannya', 'Mengganti nama berkasnya', 'Memuji kecepatannya'], 'Kebocoran <b>terus berjalan</b> selama terbuka.'],
  ['AI menghitung semua jawaban “Ya” sebagai setuju. Apa yang harus diperiksa?', ['Pertanyaan pada tiap formulir', 'Jumlah huruf pada jawabannya', 'Warna latar setiap formulir', 'Kecepatan warga menjawabnya'], '“Ya” pada pertanyaan “keberatan?” berarti <b>tidak setuju</b>.']]);

T('tik-adopsi', 'Jaringan kantor putus. Hanya satu sambungan cadangan untuk dua loket yang memakai nomor pendaftaran berurutan. Antrean panjang dan petugas loket dua mengusulkan mencatat di kertas.', ['Antrean tetap bergerak', 'Nomor tidak boleh ganda'], [
  ['Memakai sambungan di loket satu, sedangkan loket dua mencatat dengan kode sementara untuk dicocokkan.', 'Keduanya bekerja dan nomor ganda <b>dicegah sejak awal</b>.'],
  ['Memakai sambungan cadangan secara bergantian untuk kedua loket sampai jaringan pulih.', 'Nomornya aman, tetapi pelayanannya jauh lebih lambat.'],
  ['Mengumumkan gangguan itu kepada warga beserta perkiraan waktu jaringan akan pulih.', 'Terbuka, tetapi pelayanan belum berjalan.'],
  ['Menutup loket dua dan memindahkan seluruh antreannya ke loket satu untuk sementara.', 'Satu petugas menganggur, antrean menumpuk.'],
  ['Membiarkan kedua loket memberi nomor sendiri dan memperbaikinya bila ada yang sama.', 'Masalah baru sengaja diciptakan.']],
  'Mencatat manual boleh, asalkan ada <b>kode sementara</b> dan <b>pencocokan</b>.', [
  ['Apa yang wajib dilakukan setelah jaringan pulih?', ['Mencocokkan catatan manual dengan sistem', 'Membuang semua catatan manual', 'Meminta seluruh warga mendaftar ulang lagi', 'Memberi nomor acak yang baru'], 'Catatan sementara harus <b>ditutup rapi</b>.'],
  ['Surat rekan ternyata masih di draf. Bantuan apa yang paling berguna?', ['Mendampinginya mengirim sendiri', 'Mengirimkan semua suratnya kelak', 'Menertawakan kekeliruan kecilnya', 'Memintanya kembali memakai kertas'], 'Tujuannya ia <b>bisa sendiri</b>.']]);

T('tik-aman', 'Rekan Anda membagikan formulir yang masih berisi tautan percobaan. Tiga warga telanjur mengunggah foto KTP ke sana. Rekan itu panik dan minta Anda tidak bercerita kepada siapa pun.', ['Rekan takut disalahkan', 'Data tiga warga terancam'], [
  ['Menutup tautan, mengamankan berkas, lalu bersama rekan melapor dan mengabari ketiga warga.', 'Risiko <b>dihentikan</b> dan rekan tidak ditinggalkan.'],
  ['Menutup tautan itu dan melaporkan kejadiannya kepada pengelola keamanan data kantor.', 'Tepat, tetapi warga belum diberi tahu.'],
  ['Menyarankan rekan itu segera melapor sendiri setelah perasaannya menjadi lebih tenang.', 'Arahnya benar, tetapi data masih terbuka.'],
  ['Mengganti tautannya dengan yang benar tanpa membahas berkas yang sudah terunggah.', 'Tiga KTP dibiarkan tanpa penjelasan.'],
  ['Merahasiakan kejadian itu dan meminta rekan lebih berhati-hati pada lain waktu.', 'Menutupi kebocoran merugikan warga.']],
  '<b>Tutup – amankan – laporkan – kabari.</b> Tanpa mencari kambing hitam.', [
  ['Draf bertautan keliru sudah diunduh orang. Siapa yang harus diperingatkan?', ['Semua yang telah mengunduhnya', 'Hanya pembuat draf tersebut', 'Hanya orang yang mengeluh', 'Tidak ada, cukup hapus drafnya'], 'Salinannya <b>masih beredar</b>.'],
  ['Bagaimana melaporkan kebocoran akibat rekan?', ['Menyebut kejadian dan dampaknya', 'Menyebut sifat buruk rekan itu', 'Menunggu rekan itu dipindahkan', 'Menulisnya di grup seluruh kantor'], 'Laporkan <b>fakta</b>, bukan tuduhan.']]);

/* ---------- Profesionalisme ---------- */
T('prof-tenggat', 'Video profil kantor harus tayang pukul empat. Pengisi suara terbang ke luar kota siang ini, perekam gambar bersedia kapan saja, dan Anda masih harus menulis keterangan videonya.', ['Tiga pekerjaan dalam sehari', 'Pengisi suara hanya ada pagi hari'], [
  ['Merekam suara pagi ini, melanjutkan gambar sesudahnya, dan menulis keterangan sambil menunggu hasilnya.', 'Urutannya mengikuti <b>kapan orangnya tersedia</b>.'],
  ['Mengirim naskah kepada pengisi suara dan merekam gambar sambil menunggu hasil suaranya.', 'Hemat waktu, tetapi rekaman yang keliru sulit diulang setelah ia berangkat.'],
  ['Membuat daftar ketiga pekerjaan beserta perkiraan waktunya sebelum mulai mengerjakan.', 'Berguna, tetapi belum menentukan yang didahulukan.'],
  ['Menulis keterangan video lebih dahulu karena pekerjaan itu paling cepat diselesaikan.', 'Waktu pengisi suara yang terbatas terbuang.'],
  ['Menayangkan video tanpa suara supaya pasti siap sebelum pukul empat sore.', 'Mutu dikorbankan padahal masih ada waktu.']],
  'Dahulukan yang <b>orangnya segera pergi</b>. Yang bisa sendiri, <b>belakangan</b>.', [
  ['Tiga tugas, satu bergantung pada orang yang pulang siang. Mana yang didahulukan?', ['Yang bergantung pada orang itu', 'Yang paling mudah dikerjakan', 'Yang paling disukai pimpinan', 'Yang paling panjang judulnya'], 'Ketersediaan orang adalah <b>tenggat tersembunyi</b>.'],
  ['Kapan pekerjaan yang dapat dilakukan sendiri sebaiknya dikerjakan?', ['Saat menunggu pihak lain', 'Saat pihak lain sedang ada', 'Setelah tenggatnya lewat', 'Sebelum semua pekerjaan lain'], 'Isi <b>waktu tunggu</b>.']]);

T('prof-salah', 'Anda pemeriksa mutu. Bagian produksi menuduh Anda terlalu ketat karena 20 dari 100 barang ditolak, sedangkan pemeriksa lain hanya menolak 5. Barang harus dikirim lusa.', ['Mutu barang dijaga', 'Keberatan rekan perlu diuji'], [
  ['Memeriksa contoh barang yang sama bersama pemeriksa lain untuk menyamakan ukuran.', 'Dugaan diuji dengan <b>perbandingan yang adil</b>.'],
  ['Meninjau kembali 20 barang yang ditolak dengan pedoman mutu dan menjelaskan hasilnya.', 'Terbuka, tetapi perbedaan antarpemeriksa belum terjawab.'],
  ['Menjelaskan kepada bagian produksi alasan penolakan setiap barang satu demi satu.', 'Ada penjelasan, tetapi ukurannya belum diuji.'],
  ['Meminta pimpinan memutuskan pemeriksa mana yang hasilnya akan dipakai untuk pengiriman.', 'Masalah ukuran tidak diselesaikan.'],
  ['Meloloskan sebagian barang yang ditolak dan menyamakan jumlahnya dengan pemeriksa lain.', 'Angkanya disamakan, mutunya dikorbankan.']],
  'Jangan membela diri dan jangan langsung mengalah. <b>Uji pada barang yang sama.</b>', [
  ['Hasil hitungan dua anggota berbeda. Apa cara tercepat menemukan sebabnya?', ['Mengerjakan satu contoh bersama-sama', 'Mengambil nilai tengah keduanya', 'Memilih hasil anggota yang paling senior', 'Mengulang semuanya dari awal'], 'Satu contoh membuka <b>letak selisihnya</b>.'],
  ['Peta Anda tidak terbaca saat difotokopi hitam putih. Apa perbaikan terbaik?', ['Membedakan jalur dengan pola garis', 'Menambah lebih banyak warna', 'Melarang warga memfotokopi peta itu', 'Mengecilkan semua tulisannya'], 'Perbaiki sesuai <b>keadaan pemakainya</b>.']]);

T('prof-etika', 'Kantor membutuhkan alat cetak. Beli sendiri seharga Rp12 juta, atau terima gratis dengan kewajiban membeli tinta Rp6 juta setahun selama tiga tahun. Anggaran tahun ini Rp7 juta.', ['Alat dibutuhkan segera', 'Anggaran dan ikatan kontrak'], [
  ['Menyajikan biaya tiga tahun kedua pilihan beserta syarat kontraknya kepada pejabat berwenang.', 'Keputusan dibuat dengan <b>gambaran utuh</b>.'],
  ['Menanyakan kepada penyedia kemungkinan mengurangi masa kontrak sebelum mengajukan usulan.', 'Langkah baik, tetapi perbandingan biayanya belum ada.'],
  ['Mengusulkan pembelian pada tahun depan ketika anggaran yang tersedia sudah mencukupi.', 'Aman, tetapi kebutuhan tahun ini tidak terjawab.'],
  ['Mengusulkan penerimaan alat gratis karena biaya tahun pertama masih di bawah anggaran.', 'Kewajiban dua tahun berikutnya tidak disampaikan.'],
  ['Menandatangani kontrak segera supaya tawaran gratis itu tidak diberikan ke kantor lain.', 'Melampaui wewenang dan tanpa perhitungan.']],
  'Gratis di depan bisa mahal di belakang: <b>3 × 6 = Rp18 juta</b>.', [
  ['Alat gratis, tinta Rp6 juta setahun selama tiga tahun. Berapa biaya seluruhnya?', ['Rp18 juta', 'Rp6 juta', 'Rp12 juta', 'Rp0'], 'Hitung <b>seluruh masa kontrak</b>.'],
  ['Penulis ulasan rumah makan diberi dua voucer oleh pemiliknya. Apa sikapnya?', ['Menolak dan memberi tahu redaksi', 'Memakai satu, mengembalikan satu', 'Menerima lalu menulis apa adanya', 'Memberikannya kepada keluarga'], 'Ulasan harus <b>bebas dari hadiah</b>.']]);

/* ---------- Kebangsaan ---------- */
T('rad-simbol', 'Beredar poster berlogo kantor Anda yang melarang petugas melayani penganut agama tertentu. Kantor tidak pernah membuatnya. Beberapa warga batal datang karena takut ditolak.', ['Warga perlu rasa aman', 'Pelaku belum diketahui'], [
  ['Mengusulkan bantahan resmi, menegaskan layanan bagi semua, serta melaporkan poster itu.', 'Warga <b>ditenangkan</b> dan pemalsuan <b>diproses</b>.'],
  ['Melaporkan poster itu kepada pimpinan beserta bukti dan akun yang menyebarkannya.', 'Jalurnya benar, tetapi warga belum mendapat kepastian.'],
  ['Menjelaskan kepada warga yang bertanya bahwa kantor tidak pernah membuat poster itu.', 'Hanya menjangkau warga yang sempat bertanya.'],
  ['Menunggu pelakunya ditemukan sebelum kantor mengeluarkan pernyataan kepada masyarakat.', 'Warga terus takut selama menunggu.'],
  ['Membagikan poster itu di akun pribadi disertai sindiran kepada pembuatnya.', 'Isi kebencian justru makin menyebar.']],
  'Dua luka: <b>nama kantor dipalsukan</b> dan <b>warga dikucilkan</b>. Jawab keduanya.', [
  ['Poster palsu berlogo kantor menolak satu kelompok. Kalimat apa yang wajib ada dalam bantahan?', ['Semua warga dilayani setara', 'Pelakunya orang tidak berpendidikan', 'Warga jangan mudah percaya', 'Kantor tidak ikut campur'], 'Bantahan harus <b>memulihkan rasa aman</b>.'],
  ['Mengapa poster kebencian tidak dibagikan ulang untuk mengecam?', ['Isinya menjadi makin luas', 'Gambarnya menjadi buram', 'Logonya menjadi lebih kecil', 'Warganya menjadi bosan'], 'Simpan sebagai <b>bukti</b>, jangan disebarkan.']]);

T('rad-benci', 'Peserta kelas Anda membagikan artikel yang menyebut satu kelompok “tidak layak hidup di sini”. Ia berkata, “Saya sendiri ragu, benarkah isinya?” Peserta dari kelompok itu ada di grup.', ['Peserta yang ragu perlu dibimbing', 'Kelompok yang disasar terlindungi'], [
  ['Memintanya menarik artikel itu, mengajaknya memeriksa isinya, dan menegaskan hormat kepada semua.', 'Keraguannya menjadi <b>pintu belajar</b>, yang disasar dilindungi.'],
  ['Mengajaknya memeriksa sumber artikel dan membandingkannya dengan keterangan yang tepercaya.', 'Mendidik, tetapi artikelnya masih terpampang.'],
  ['Mengingatkan semua anggota grup agar lebih berhati-hati membagikan artikel apa pun.', 'Terlalu umum, keraguannya tidak dijawab.'],
  ['Menghapus artikel itu dari grup kelas tanpa memberikan penjelasan kepada pengirimnya.', 'Artikel hilang, pikirannya tetap ragu.'],
  ['Mengeluarkan peserta itu dari grup dan mengingatkan anggota lain agar tidak terpengaruh.', 'Ia sedang bertanya, tetapi malah ditutup pintunya.']],
  'Orang yang <b>ragu</b> berbeda dengan orang yang <b>menghasut</b>. Rangkul, lalu periksa.', [
  ['Ada orang bertanya, “Benarkah artikel kebencian ini?” Apa tanggapan terbaik?', ['Mari kita periksa bersama', 'Kamu sudah terpengaruh', 'Jangan bertanya hal itu', 'Terserah pendapatmu saja'], 'Keraguan adalah <b>kesempatan</b>.'],
  ['Siapa yang mudah terlupakan saat membimbing pengirim artikel?', ['Anggota yang menjadi sasaran', 'Penulis berita olahraga itu', 'Pembuat aplikasi grup itu', 'Pemilik laman pencarian berita'], 'Mereka butuh tahu bahwa mereka <b>dihargai</b>.']]);

T('rad-ajakan', 'Komunitas pembaca meminjam ruang perpustakaan daerah untuk membedah buku sejarah politik. Menjelang akhir, pengurusnya meminta hadirin mengisi formulir dukungan agar Pancasila diganti. Banyak hadirin masih pelajar.', ['Kajian ilmiah dihormati', 'Ruang milik negara tidak disalahgunakan'], [
  ['Menghentikan pengisian formulir itu dan segera melaporkan kejadiannya kepada pimpinan.', 'Yang dihentikan adalah <b>penggalangannya</b>, bukan kajiannya.'],
  ['Menegur panitia bahwa pengumpulan dukungan tidak termasuk dalam izin peminjaman ruang.', 'Dasarnya tepat, tetapi belum dipastikan berhenti dan dilaporkan.'],
  ['Mencatat isi acara dengan lengkap untuk disampaikan kepada pimpinan setelah selesai.', 'Ada laporan, tetapi penggalangan dibiarkan berjalan.'],
  ['Membiarkan acara berlangsung karena izinnya sudah diberikan untuk bedah buku.', 'Izin kajian bukan izin penggalangan.'],
  ['Membubarkan seluruh acara dan mengusir para hadirin dari ruangan saat itu juga.', 'Peserta yang hanya ingin belajar ikut dihukum.']],
  '<b>Membahas</b> boleh. <b>Menggalang dukungan</b> mengganti dasar negara tidak boleh.', [
  ['Mana yang sudah melewati batas kajian ilmiah?', ['Mengumpulkan dukungan mengganti Pancasila', 'Membandingkan sistem beberapa negara', 'Mengkritik pelaksanaan suatu kebijakan', 'Mengajukan pertanyaan tajam kepada pembicara'], 'Dari <b>membahas</b> menjadi <b>menggerakkan</b>.'],
  ['Apa yang diperiksa lebih dulu ketika acara di gedung kantor berubah arah?', ['Kesesuaiannya dengan izin peminjaman', 'Jumlah kursi aula yang masih kosong', 'Merek pengeras suara panitia', 'Asal kampus para pesertanya'], 'Izin menyebut <b>tujuan</b> acaranya.']]);
}
