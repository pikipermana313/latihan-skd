/* Tambahan 24 misi TKP berpola TO Al Faiz paket 46, 47, 48, 50, dan 51: dua kepentingan berbenturan, lima tindakan yang semuanya terdengar wajar.
 * Kasusnya ditulis baru. Urutan poin adalah penilaian penyusun, bukan kunci resmi. Langkah bentur: assets/game/faiz.js. Dimuat sesudah lengkap-tkp.js.
 * T(id, kasus, [kepentingan, kepentingan], [[tindakan, alasan] dari poin 5 turun ke 1], kunci, dua kuis kilat) */
{
const T = (id, q, dua, o, kunci, kilat) => GM.tambahFaiz(id, { bentur: { q, dua, o, kunci }, kilat });

/* ---------- Balai Layanan ---------- */
T('pel-keluhan', 'Anda petugas loket terminal bus. Bus terakhir batal berangkat. Seorang bapak membentak Anda karena besok pagi anaknya ujian di kota lain, sedangkan penumpang lain masih mengantre pengembalian uang.', ['Bapak itu harus tiba sebelum pagi', 'Antrean penumpang lain tetap berjalan'], [
  ['Mencarikan kursi travel malam ini selagi rekan melayani antrean.', 'Kebutuhan bapak itu terjawab dan penumpang lain <b>tetap dilayani</b>.'],
  ['Mendahulukan pengembalian uangnya supaya ia dapat mencari kendaraan lain.', 'Membantu, tetapi ia masih harus mencari jalan sendiri.'],
  ['Meminta maaf dan menerangkan penyebab bus terakhir batal berangkat.', 'Sopan, tetapi anaknya tetap belum bisa berangkat.'],
  ['Menyarankan bapak itu menyampaikan keluhannya ke kantor pusat besok.', 'Beban dipindahkan dan waktunya sudah lewat.'],
  ['Meminta bapak itu tenang dahulu agar antrean tidak terganggu.', 'Alasannya wajar, tetapi masalahnya diabaikan.']],
  'Orang marah punya <b>kebutuhan</b>. Poin 5 menjawab kebutuhannya, bukan nadanya.', [
  ['Warga marah karena takut terlambat berobat. Apa yang pertama Anda cari?', ['Kebutuhan yang membuatnya marah', 'Aturan yang mungkin sudah ia langgar', 'Saksi kejadian itu', 'Petugas keamanan'], 'Di balik nada tinggi ada <b>keperluan mendesak</b>.'],
  ['Mengapa “minta maaf dan menjelaskan sebabnya” biasanya hanya bernilai 3?', ['Masalah warga belum selesai', 'Maaf tidak boleh diucapkan', 'Penjelasannya terlalu panjang', 'Warga tidak perlu tahu sebabnya'], 'Niatnya baik, <b>masalahnya belum tersentuh</b>.']]);

T('pel-inklusi', 'Anda pengelola perpustakaan kota. Pengunjung tunanetra ingin mengikuti lomba resensi, tetapi buku wajibnya hanya tersedia dalam bentuk cetak. Pendaftaran ditutup tiga hari lagi.', ['Hak pengunjung mengikuti lomba', 'Aturan buku wajib yang sama'], [
  ['Menyediakan rekaman suara buku itu serta bantuan lain yang ia perlukan.', 'Bukunya tetap sama, <b>cara mengaksesnya</b> yang disesuaikan.'],
  ['Meminta relawan membacakan buku itu untuknya selama jam buka perpustakaan kota.', 'Terbantu, tetapi ia bergantung pada jadwal relawan.'],
  ['Mengusulkan lomba tahun depan memakai buku yang tersedia dalam huruf braille.', 'Baik untuk nanti, belum untuk lomba kali ini.'],
  ['Menyarankan ia mengajak anggota keluarga untuk membacakan buku wajibnya.', 'Kewajiban layanan dialihkan kepada keluarga.'],
  ['Menjelaskan bahwa syarat dibuat sama supaya semua peserta diperlakukan adil.', 'Sama rata, tetapi satu orang tidak bisa ikut.']],
  'Syaratnya tetap, <b>jalannya disesuaikan</b>.', [
  ['Aturan sama untuk semua, tetapi satu warga tidak bisa ikut. Apa yang disesuaikan?', ['Cara mengaksesnya', 'Jumlah pesertanya', 'Tujuan layanannya', 'Harapan warga itu'], 'Itulah <b>akomodasi yang layak</b>.'],
  ['Mengapa menyuruh warga disabilitas membawa keluarga bernilai rendah?', ['Kewajiban layanan dialihkan', 'Keluarga pasti menolak', 'Loket menjadi penuh', 'Surat kuasanya mahal'], 'Yang wajib menyediakan bantuan adalah <b>penyedia layanan</b>.']]);

T('pel-etika', 'Anda petugas antrean pemeriksaan kesehatan gratis. Kuota tinggal satu. Seorang kepala dinas datang bersama ajudannya, sedangkan pedagang sayur sudah menunggu sejak subuh dan memegang nomor berikutnya.', ['Kepala dinas ingin segera dilayani', 'Pedagang memegang nomor sah'], [
  ['Melayani pedagang itu, lalu menawarkan jadwal berikutnya kepada kepala dinas.', 'Urutan dijaga dan kepala dinas tetap mendapat <b>jalan yang sah</b>.'],
  ['Menjelaskan kepada kepala dinas bahwa kuota terakhir sudah menjadi hak orang lain.', 'Tegas dan benar, tetapi ia pulang tanpa pilihan.'],
  ['Mengusulkan kepada panitia agar kuota hari itu ditambah satu orang.', 'Niatnya baik, hasilnya belum pasti.'],
  ['Menanyakan kepada pedagang itu apakah ia bersedia menukar nomornya.', 'Pedagang ditekan secara halus.'],
  ['Mendahulukan kepala dinas, mengingat waktunya diperlukan untuk urusan masyarakat.', 'Alasannya terdengar mulia, tetapi haknya diambil.']],
  'Tolak permintaannya, <b>tunjukkan pintu yang sah</b>.', [
  ['Apa bahaya bertanya “bersediakah Anda menukar nomor?” kepada warga kecil?', ['Ia sulit menolak di depan pejabat', 'Nomornya bisa hilang', 'Antrean menjadi lebih pendek', 'Pejabat menunggu terlalu lama'], 'Tekanannya <b>halus, tetapi nyata</b>.'],
  ['Menolak permintaan istimewa dengan sopan, lalu selesai. Apa yang kurang?', ['Menunjukkan jalan yang sah', 'Mencatat nama pemintanya', 'Memanggil atasan', 'Mengumumkannya kepada antrean'], 'Itulah pembeda <b>poin 4 dan 5</b>.']]);

T('pel-sistem', 'Anda petugas pendaftaran klinik. Kartu berobat baru hanya bisa dicetak dengan mesin yang sedang rusak. Seorang nenek perlu mengambil obat rutin hari ini, padahal petugas farmasi meminta kartu.', ['Nenek perlu obat hari ini', 'Farmasi perlu bukti yang sah'], [
  ['Membuat surat keterangan sementara yang dapat diperiksa farmasi.', 'Obat didapat hari ini dan <b>buktinya tetap sah</b>.'],
  ['Menghubungi petugas farmasi untuk meminta kelonggaran khusus bagi nenek itu.', 'Cepat, tetapi pemeriksaannya bergantung pada kebaikan orang.'],
  ['Mencatat nomor telepon nenek dan mengabarinya begitu mesin kembali menyala.', 'Rapi, tetapi obat hari ini tidak terambil.'],
  ['Menyarankan nenek itu membeli obatnya sendiri di apotek luar klinik.', 'Biaya dan urusannya dipindahkan kepada warga.'],
  ['Menunggu mesin selesai diperbaiki supaya semua kartu tetap dicetak seragam.', 'Seragam, tetapi pasiennya tanpa obat.']],
  'Alat rusak, layanan jalan: cari <b>bukti pengganti yang sah</b>.', [
  ['Sistem mati dan warga butuh layanan hari ini. Apa isi jawaban poin 5?', ['Jalan sementara yang tetap bisa diperiksa', 'Janji mengabari setelah sistem pulih', 'Kelonggaran tanpa catatan', 'Saran datang ke kantor lain'], 'Melayani <b>dan</b> tetap tertib.'],
  ['Mengapa mencatat nomor telepon warga belum cukup saat keperluannya mendesak?', ['Keperluan hari ini tidak terpenuhi', 'Nomor telepon warga mudah salah dicatat', 'Warga tidak suka ditelepon', 'Petugas lain tidak tahu'], 'Yang diuji adalah <b>hari ini</b>.']]);

/* ---------- Gedung Kolaborasi ---------- */
T('jej-lintas', 'Anda menyiapkan peta rawan banjir bersama dinas lain. Data curah hujan mereka baru selesai diperiksa minggu depan, sedangkan camat membutuhkan peta besok untuk memilih lokasi posko.', ['Camat perlu peta besok', 'Data harus benar dulu'], [
  ['Memakai data yang sudah diperiksa untuk peta besok, sisanya dijadwalkan.', 'Camat bisa memutuskan, dan data yang dipakai <b>hanya yang sudah benar</b>.'],
  ['Menyusun peta besok dari data banjir tahun lalu milik kantor Anda sendiri.', 'Peta tersedia, tetapi rekan kerjanya ditinggalkan.'],
  ['Mengirim surat resmi agar pemeriksaan data mereka dipercepat beberapa hari.', 'Jalurnya benar, tetapi besok tetap belum ada peta.'],
  ['Menyarankan camat berbicara langsung dengan dinas itu mengenai datanya.', 'Koordinasi yang menjadi tugas Anda dialihkan.'],
  ['Menunda peta sampai seluruh datanya lengkap agar tidak menimbulkan pertanyaan.', 'Hati-hati, tetapi posko kehilangan waktunya.']],
  'Belum lengkap semua? Sepakati <b>bagian yang bisa dipakai sekarang</b>.', [
  ['Data unit lain belum lengkap, keputusan diperlukan besok. Apa langkah terbaik?', ['Menyepakati bagian yang sudah siap dipakai', 'Memakai semua data mentah tanpa keterangan', 'Menunggu sampai semuanya lengkap', 'Mengerjakan semuanya sendiri'], 'Cepat <b>dan</b> dapat dipertanggungjawabkan.'],
  ['Mengapa mengerjakan sendiri bagian unit lain tidak bernilai 5?', ['Kerja samanya ditinggalkan', 'Hasilnya pasti salah', 'Waktunya selalu kurang', 'Atasan tidak mengizinkan'], 'Hasil ada, <b>jejaringnya hilang</b>.']]);

T('jej-konflik', 'Anda memimpin tim pameran foto. Perancang menata ruangan supaya indah, tetapi petugas keselamatan menolak karena jalur keluar menyempit. Keduanya sudah tidak mau berbicara, dan pameran dibuka lusa.', ['Tata ruang yang menarik', 'Jalur keluar yang aman'], [
  ['Mengajak keduanya mengukur ruangan dan menata ulang tanpa menyempitkan jalur keluar.', 'Keduanya bertemu pada <b>fakta di lapangan</b>, dan dua tujuan tercapai.'],
  ['Menetapkan lebar jalur keluar lebih dahulu, lalu meminta perancang menyesuaikan tatanannya.', 'Aman, tetapi hubungan keduanya belum pulih.'],
  ['Meminta keduanya saling memaafkan supaya suasana tim kembali hangat.', 'Suasana membaik, tata ruangnya tetap belum diputuskan.'],
  ['Menyerahkan keputusan tata ruang kepada pengelola gedung tempat pameran.', 'Tanggung jawab tim dipindahkan.'],
  ['Memakai rancangan awal yang gambarnya sudah telanjur tampil di undangan.', 'Alasannya praktis, tetapi keselamatan dikorbankan.']],
  'Pindahkan dari “siapa yang benar” ke <b>“apa ukurannya”</b>.', [
  ['Dua anggota tim bertengkar soal cara kerja. Apa yang mempertemukan mereka?', ['Fakta dan tujuan yang sama', 'Pendapat orang yang lebih senior', 'Permintaan maaf di depan umum', 'Pembagian ruangan kerja'], 'Ukuran bersama lebih kuat daripada <b>ego</b>.'],
  ['Mengapa “meminta keduanya saling memaafkan” belum tuntas?', ['Sebab perselisihannya belum dibahas', 'Maaf harus tertulis', 'Pemimpin tidak boleh ikut campur', 'Tim menjadi terlalu akrab'], 'Damai <b>tanpa penyelesaian</b> mudah pecah lagi.']]);

T('jej-mitra', 'Anda mengurus kantin sehat di sekolah. Pemasok sayur langganan minta harga naik karena ongkos angkut mahal, sedangkan dana sekolah sudah ditetapkan sampai akhir semester.', ['Pemasok tidak merugi', 'Dana sekolah tidak bertambah'], [
  ['Membahas pilihan sayur dan jadwal kirim yang menekan ongkos tanpa menambah dana.', 'Kesulitan pemasok dijawab dan <b>batas dana dipatuhi</b>.'],
  ['Menjelaskan batas dana sekolah dan menawarkan peninjauan harga pada semester depan.', 'Terbuka, tetapi pemasok tetap merugi semester ini.'],
  ['Mencatat keberatan pemasok sebagai bahan rapat evaluasi pengurus kantin nanti.', 'Didengar, belum ditindaklanjuti.'],
  ['Mencari pemasok baru yang sanggup memenuhi harga lama sampai akhir semester.', 'Dana aman, hubungan baik diputus sebelum dibicarakan.'],
  ['Menyetujui harga baru demi menjaga hubungan, lalu mengurangi porsi sayur siswa.', 'Hubungan terjaga dengan mengorbankan siswa.']],
  'Mitra yang baik mencari <b>jalan ketiga</b>, bukan menang atau kalah.', [
  ['Mitra meminta tambahan biaya, padahal dana sudah tetap. Apa yang dibahas lebih dulu?', ['Cara kerja yang menekan biayanya', 'Nama perusahaan pengganti mitra itu', 'Potongan mutu barang', 'Sanksi untuk mitra'], 'Cari <b>sebab biayanya naik</b>.'],
  ['Mitra diganti tanpa pembicaraan. Apa kerugiannya?', ['Kerja sama putus sebelum masalahnya dibahas', 'Mitra lama berhak menuntut ganti rugi kepada kantor', 'Harga pasti naik', 'Datanya otomatis hilang'], 'Bicara dulu, <b>baru memutuskan</b>.']]);

T('jej-relasi', 'Anda baru memimpin program posyandu remaja di sebuah desa. Karang taruna enggan membantu karena program sebelumnya sering memakai nama mereka tanpa mengajak bicara. Kegiatan pertama dimulai dua minggu lagi.', ['Program segera berjalan', 'Karang taruna ingin dihargai'], [
  ['Mengajak mereka merancang kegiatan pertama dan menyepakati perannya sejak awal.', 'Luka lamanya dijawab dengan <b>dilibatkan</b>, dan program tetap jalan.'],
  ['Menemui ketuanya untuk menjelaskan bahwa program kali ini akan dijalankan berbeda.', 'Niatnya baik, tetapi baru berupa janji.'],
  ['Mengirim undangan resmi beserta susunan acara kegiatan pertama kepada mereka.', 'Sopan, tetapi mereka tetap hanya menjadi tamu.'],
  ['Mengusulkan kepada kepala desa agar karang taruna ditugaskan membantu.', 'Mereka datang karena perintah, bukan percaya.'],
  ['Memulai bersama kader yang siap dulu supaya jadwalnya tidak bergeser.', 'Jadwal aman, tetapi masalah lamanya terulang.']],
  'Kepercayaan yang rusak dipulihkan dengan <b>peran nyata</b>, bukan penjelasan.', [
  ['Kelompok warga kecewa pada program lama. Apa yang paling memulihkan kepercayaan?', ['Dilibatkan dan melihat hasil kecil', 'Penjelasan yang lebih panjang', 'Surat tugas dari kantor', 'Bantuan yang lebih banyak dijanjikan'], 'Percaya tumbuh dari <b>bukti</b>.'],
  ['Mengapa kerja sama karena perintah atasan mudah putus?', ['Tidak ada rasa memiliki', 'Suratnya cepat hilang', 'Jumlah orangnya sedikit', 'Waktunya selalu siang'], 'Hubungan dibangun lewat <b>manfaat bersama</b>.']]);

/* ---------- Balai Budaya ---------- */
T('sos-adat', 'Anda memimpin pemasangan pipa air bersih. Warga meminta pekerjaan berhenti tujuh hari karena seorang tetua meninggal, padahal dusun di hulu sudah kekurangan air.', ['Masa berkabung warga', 'Air untuk dusun hulu'], [
  ['Menyepakati jeda di sekitar rumah duka dan memasok air ke dusun hulu dengan tangki.', 'Duka dihormati dan <b>kebutuhan air terpenuhi</b>.'],
  ['Menghentikan pekerjaan tujuh hari sesuai permintaan, lalu menambah pekerja sesudahnya.', 'Sangat menghormati, tetapi dusun hulu menunggu tanpa air.'],
  ['Mendatangi rumah duka dan menyampaikan belasungkawa atas nama seluruh tim.', 'Santun, tetapi soal jadwal dan air belum dijawab.'],
  ['Meminta warga dusun hulu berunding sendiri dengan keluarga yang berduka.', 'Beban dipindahkan kepada warga.'],
  ['Melanjutkan pekerjaan dengan tenang karena air bersih adalah kebutuhan bersama.', 'Tujuannya mulia, tetapi adat setempat diabaikan.']],
  'Hormati adatnya, <b>jaga kebutuhan yang mendesak</b>.', [
  ['Adat meminta jeda, sebagian warga butuh layanan segera. Apa isi jawaban terbaik?', ['Jeda yang disepakati dan bantuan sementara', 'Pekerjaan dilanjutkan diam-diam pada malam hari', 'Seluruh pekerjaan dibatalkan', 'Keputusan diserahkan kepada warga'], 'Dua kebutuhan dijawab <b>bersamaan</b>.'],
  ['“Demi kepentingan bersama” dipakai untuk melewati adat. Mengapa nilainya rendah?', ['Warga tidak diajak bicara', 'Kalimatnya terlalu panjang', 'Adat selalu lebih penting', 'Pekerjaan pasti gagal'], 'Tujuan baik tetap perlu <b>cara yang menghormati</b>.']]);

T('sos-ibadah', 'Anda kepala dapur umum pengungsian. Makan malam dibagikan pukul 17.00 agar anak-anak cepat tidur. Sebagian pengungsi berpuasa dan baru makan setelah magrib, sedangkan makanan cepat dingin.', ['Anak-anak makan lebih awal', 'Pengungsi berpuasa makan setelah magrib'], [
  ['Membagi makanan dalam dua waktu dan menghangatkan bagian untuk yang berpuasa.', 'Keduanya makan pada <b>waktu yang sesuai</b>.'],
  ['Menyimpan jatah pengungsi yang berpuasa dalam wadah tertutup sampai waktu berbuka.', 'Jatahnya aman, tetapi makanannya dingin.'],
  ['Mendata pengungsi yang berpuasa untuk menyusun jadwal makan minggu depan.', 'Berguna, tetapi malam ini belum terjawab.'],
  ['Membagikan makanan sekaligus agar yang berpuasa menyimpannya sendiri di tenda.', 'Kesulitannya dipindahkan kepada mereka.'],
  ['Mempertahankan pukul 17.00 supaya pembagian makanan tetap tertib dan mudah diawasi.', 'Tertib bagi petugas, menyulitkan yang beribadah.']],
  'Jangan memilih salah satu. <b>Atur waktunya</b>.', [
  ['Jadwal bersama berbenturan dengan ibadah sebagian orang. Apa langkah pertama?', ['Mencari pengaturan waktu untuk keduanya', 'Mengikuti jadwal kelompok yang terbanyak', 'Meminta mereka menyesuaikan diri', 'Menghapus kegiatan bersama'], 'Toleransi terlihat dari <b>pengaturan nyata</b>.'],
  ['Mengapa “demi ketertiban” sering menjadi alasan poin 1?', ['Yang dijaga kemudahan petugas', 'Ketertiban bukan tugas petugas', 'Aturannya belum dicetak', 'Pengawasnya kurang'], 'Alasannya rapi, <b>orangnya terabaikan</b>.']]);

T('sos-ejek', 'Anda pelatih paduan suara kantor. Seorang anggota ditertawakan karena suaranya gagap saat berbicara, meskipun nyanyiannya bagus. Ia ingin keluar, sedangkan penampilan tinggal seminggu.', ['Anggota itu merasa aman', 'Tim siap tampil'], [
  ['Menghentikan ejekan itu seraya menanyakan dukungan yang ia perlukan.', 'Perlakuannya dihentikan dan <b>korbannya didukung</b>.'],
  ['Menegur anggota yang menertawakannya dan meminta mereka menyampaikan maaf.', 'Pelaku ditangani, keinginan korban belum didengar.'],
  ['Memuji suaranya di depan tim supaya ia kembali percaya diri.', 'Menguatkan, tetapi ejekannya bisa berulang.'],
  ['Memindahkan tempat berdirinya agak jauh dari anggota yang suka bercanda.', 'Korban yang harus menyesuaikan diri.'],
  ['Menyarankannya beristirahat dari tim agar perasaannya lebih tenang.', 'Terdengar peduli, tetapi korban disingkirkan.']],
  'Korban <b>tidak boleh</b> menjadi pihak yang pergi.', [
  ['Korban ejekan disuruh pindah tempat agar aman. Apa yang keliru?', ['Korban yang menanggung akibatnya', 'Tempatnya terlalu sempit', 'Pelakunya tidak diberi tahu tempat baru', 'Pemindahannya terlalu lama'], 'Yang harus berubah adalah <b>pelakunya</b>.'],
  ['Apa dua bagian jawaban poin 5 pada kasus ejekan?', ['Hentikan perbuatannya dan dukung korbannya', 'Tegur keduanya dan catat nama pelakunya saja', 'Tunggu reda dan ajak bercanda', 'Pisahkan keduanya dan rahasiakan'], '<b>Hentikan, dukung</b>, lalu cegah.']]);

T('sos-mediasi', 'Anda ketua RW. Pemilik bengkel las bekerja sampai malam untuk memenuhi pesanan, sedangkan tetangganya merawat bayi yang sulit tidur karena bising. Keduanya mengancam melapor polisi.', ['Penghasilan pemilik bengkel', 'Istirahat bayi tetangga'], [
  ['Mempertemukan keduanya untuk menyepakati jam mengelas pada malam hari.', 'Usaha tetap jalan dan <b>malam lebih tenang</b>, atas kesepakatan mereka.'],
  ['Menetapkan pukul 18.00 sebagai batas pekerjaan las di seluruh lingkungan RW.', 'Bising berhenti, tetapi pemilik bengkel tidak diajak bicara.'],
  ['Mengunjungi keduanya bergantian untuk mendengarkan keluhan masing-masing.', 'Awal yang baik, belum sampai pada penyelesaian.'],
  ['Menyarankan tetangga itu memasang peredam suara di kamar bayinya.', 'Bebannya dipindahkan kepada pihak yang terganggu.'],
  ['Membiarkan keduanya menempuh jalur hukum supaya keputusannya lebih adil.', 'Terdengar netral, tetapi tugas menengahi ditinggalkan.']],
  'Penengah <b>mempertemukan</b>, bukan memutuskan sendiri.', [
  ['Ketua RW langsung menetapkan aturan tanpa bertanya. Mengapa hanya poin 4?', ['Masalah berkurang, kesepakatan belum ada', 'Aturannya tidak ditulis di papan pengumuman', 'Ketua RW tidak berwenang bicara', 'Warga tidak suka aturan'], 'Aturan sepihak lebih <b>mudah dilanggar</b>.'],
  ['Apa hasil mediasi yang baik?', ['Kesepakatan yang dibuat kedua pihak', 'Keputusan yang dibuat penengah', 'Kemenangan pihak yang benar', 'Perselisihan yang dirahasiakan'], 'Mereka menepati karena <b>ikut membuatnya</b>.']]);

/* ---------- Pusat Digital ---------- */
T('tik-aman', 'Anda staf arsip rumah sakit. Dokter meminta hasil pemeriksaan pasien dikirim lewat aplikasi pesan pribadi karena sedang di luar kota dan pasien menunggu keputusan obat.', ['Pasien perlu keputusan cepat', 'Data kesehatan harus terlindungi'], [
  ['Membukakan akses melalui sistem resmi dan memastikan dokter dapat membacanya saat itu.', 'Cepat dan datanya <b>tetap di jalur resmi</b>.'],
  ['Membacakan bagian hasil yang diperlukan melalui telepon setelah memastikan identitas dokter.', 'Datanya tidak tersebar, tetapi mudah salah dengar dan tidak tercatat.'],
  ['Mengingatkan dokter tentang aturan perlindungan data pasien di rumah sakit.', 'Benar, tetapi pasien tetap menunggu.'],
  ['Mengalihkan keputusan obatnya kepada dokter lain yang sedang bertugas.', 'Tanggung jawab dipindahkan tanpa persetujuan.'],
  ['Mengirim fotonya dengan nama pasien ditutup agar obat segera diputuskan.', 'Niatnya menolong, tetapi datanya keluar dari sistem.']],
  'Butuh cepat? <b>Jalur resminya yang dipercepat</b>, bukan aturannya yang dilewati.', [
  ['Atasan meminta data rahasia lewat pesan pribadi karena mendesak. Apa yang dicari?', ['Jalur resmi yang paling cepat', 'Aplikasi pesan yang lain', 'Izin lisan dari rekan', 'Waktu saat jaringan sepi'], 'Aman <b>dan</b> cepat.'],
  ['Menutup nama pada foto dokumen belum cukup. Mengapa?', ['Datanya sudah berada di luar sistem', 'Fotonya kurang terang untuk dibaca', 'Namanya bisa ditulis lagi', 'Ukurannya terlalu besar'], 'Setelah terkirim, <b>tidak bisa ditarik</b> sepenuhnya.']]);

T('tik-hoaks', 'Anda admin akun kelurahan. Beredar kabar air sungai beracun dan warga berebut air kemasan. Laboratorium baru mengeluarkan hasil sore nanti, sedangkan warga menuntut jawaban sekarang.', ['Warga perlu kabar sekarang', 'Kebenarannya belum dipastikan'], [
  ['Mengumumkan jam keluarnya hasil uji beserta cara aman selama menunggu.', 'Jujur tentang yang belum pasti, dan warga <b>tahu harus berbuat apa</b>.'],
  ['Mengumumkan bahwa kabar itu belum terbukti dan meminta warga menunggu hasil resmi.', 'Benar, tetapi warga belum punya pegangan sampai sore.'],
  ['Membagikan tulisan tentang cara mengenali kabar bohong di media sosial.', 'Mendidik, tetapi tidak menjawab soal air.'],
  ['Menyerahkan jawabannya kepada ketua RT di wilayah masing-masing.', 'Jawabannya bisa berbeda-beda.'],
  ['Menyatakan air aman supaya warga berhenti berebut air kemasan.', 'Menenangkan, tetapi belum ada buktinya.']],
  'Belum pasti? Katakan <b>belum pasti</b>, lalu beri <b>pegangan sementara</b>.', [
  ['Fakta belum lengkap, tetapi warga panik. Apa isi pengumuman yang baik?', ['Yang sudah pasti, yang diperiksa, dan sarannya', 'Pernyataan bahwa semuanya aman dan terkendali', 'Permintaan agar warga diam', 'Nama penyebar kabar itu'], 'Terbuka <b>dan</b> berguna.'],
  ['Mengapa menenangkan warga dengan kepastian palsu bernilai rendah?', ['Bisa membahayakan dan merusak kepercayaan', 'Warga jarang membaca pengumuman dari kelurahan', 'Pengumumannya terlalu singkat', 'Kelurahan tidak punya akun'], 'Sekali keliru, <b>sulit dipercaya lagi</b>.']]);

T('tik-ai', 'Anda guru yang memeriksa 120 esai. Aplikasi AI menandai lima siswa sebagai penyontek, dan nilai harus masuk malam ini. Salah satu siswa bersumpah menulis sendiri.', ['Nilai masuk malam ini', 'Siswa tidak dihukum tanpa bukti'], [
  ['Memeriksa sendiri lima esai itu bersama penulisnya sebelum memberi nilai.', 'AI menjadi petunjuk, <b>manusia yang memutuskan</b>.'],
  ['Memasukkan nilai siswa lain dan meminta waktu tambahan untuk lima esai itu.', 'Hati-hati, tetapi kepastian lima siswa itu tertunda.'],
  ['Menyampaikan kepada sekolah bahwa aplikasi pendeteksi itu perlu dievaluasi.', 'Berguna nanti, kelima siswa belum terjawab.'],
  ['Meminta kelima siswa menulis ulang esai mereka dalam satu malam.', 'Yang belum tentu salah ikut menanggung beban.'],
  ['Memakai hasil aplikasi yang menilai semua siswa dengan ukuran sama.', 'Terdengar adil, tetapi hasilnya tidak diperiksa.']],
  'AI <b>memberi petunjuk</b>. Keputusan tentang orang tetap di tangan Anda.', [
  ['AI menandai seseorang melanggar. Apa arti hasil itu?', ['Petunjuk yang perlu diperiksa', 'Bukti yang sudah sah', 'Kesalahan yang pasti', 'Alasan untuk langsung menghukum'], '<b>Periksa dulu</b>, lalu dengarkan orangnya.'],
  ['“Mesin tidak memihak” dipakai untuk memutuskan nasib orang. Apa yang terlewat?', ['Mesin juga bisa keliru', 'Mesin terlalu lambat', 'Mesin tidak punya nama', 'Mesin harus dibeli'], 'Tanggung jawab <b>tidak bisa diserahkan</b> kepada alat.']]);

T('tik-adopsi', 'Anda koordinator pasar rakyat. Pembayaran sewa kios mulai bulan ini harus lewat aplikasi. Sebagian pedagang tua tidak memiliki ponsel pintar, sedangkan pencatatan tunai sering selisih.', ['Catatan sewa harus akurat', 'Pedagang tua tetap bisa membayar'], [
  ['Membuka meja bantu yang memasukkan pembayaran mereka ke aplikasi.', 'Catatannya satu sistem dan <b>pedagang tidak tertinggal</b>.'],
  ['Mengadakan pelatihan memakai aplikasi di pasar bagi pedagang yang memiliki ponsel.', 'Bagus, tetapi yang tanpa ponsel belum terbantu.'],
  ['Menempelkan panduan bergambar di setiap lorong pasar selama sebulan.', 'Memudahkan sebagian, masalah utamanya tetap ada.'],
  ['Menyarankan pedagang tua menitipkan pembayaran kepada pedagang di sebelahnya.', 'Risikonya dipindahkan kepada warga.'],
  ['Mengembalikan semua pembayaran ke cara tunai supaya tidak ada yang kesulitan.', 'Mudah hari ini, selisih catatannya kembali.']],
  'Sistemnya maju, <b>orangnya didampingi</b>.', [
  ['Sistem baru lebih akurat, tetapi sebagian warga tidak bisa memakainya. Apa jalan tengahnya?', ['Bantuan petugas di dalam sistem yang sama', 'Dua catatan terpisah untuk pedagang tua dan muda', 'Kembali ke cara lama', 'Menunggu warga membeli ponsel'], 'Satu sistem, <b>banyak pintu masuk</b>.'],
  ['Pelatihan aplikasi sudah diadakan. Siapa yang masih mungkin tertinggal?', ['Warga yang tidak memiliki perangkat', 'Warga yang datang paling awal ke pelatihan', 'Petugas yang melatih', 'Warga yang sudah mahir'], 'Tanyakan selalu: <b>siapa yang belum terjangkau?</b>']]);

/* ---------- Kantor Dinas ---------- */
T('prof-tenggat', 'Anda menulis naskah pidato untuk acara besok pagi. Sore ini rekan yang sakit menitipkan dokumen lelang yang batas unggahnya malam ini. Naskah Anda baru setengah selesai.', ['Naskah pidato untuk besok pagi', 'Dokumen lelang untuk malam ini'], [
  ['Mengunggah dokumen lelang lebih dulu, lalu menuntaskan naskah pidato.', 'Urutannya mengikuti <b>batas waktu terdekat</b> dan keduanya selesai.'],
  ['Mengabari atasan tentang dua tugas itu serta meminta petunjuk urutannya.', 'Terbuka, tetapi urutannya sebenarnya bisa Anda tentukan.'],
  ['Mengerjakan keduanya bergantian supaya tidak ada yang tertinggal.', 'Rajin, tetapi yang malam ini bisa terlewat.'],
  ['Meminta rekan yang sakit itu mengunggah dokumennya sendiri dari rumah.', 'Tugas dikembalikan kepada orang yang sakit.'],
  ['Menyelesaikan naskah dulu karena itulah tugas Anda yang sebenarnya.', 'Alasannya benar menurut pembagian tugas, tetapi lelang gagal.']],
  'Urutkan menurut <b>batas waktu dan akibatnya</b>, bukan “tugas siapa”.', [
  ['Dua tugas penting, batasnya malam ini dan besok siang. Mana yang didahulukan?', ['Yang batasnya malam ini', 'Yang paling mudah', 'Yang paling disukai', 'Yang diberikan atasan tertinggi'], 'Lalu <b>jadwalkan</b> yang kedua.'],
  ['Kapan “meminta petunjuk atasan” hanya menjadi poin 4?', ['Saat Anda mampu memutuskan sendiri', 'Saat atasan sedang cuti beberapa hari', 'Saat tugasnya hanya satu', 'Saat suratnya belum bernomor'], 'Bertanya itu baik, <b>menyelesaikan</b> lebih baik.']]);

T('prof-salah', 'Anda salah mencantumkan jam kedatangan pada 40 undangan yang sudah diantar. Acaranya besok pagi. Atasan sedang memimpin rapat penting dan belum mengetahuinya.', ['Tamu harus tahu jam yang benar', 'Atasan perlu tahu kesalahannya'], [
  ['Menghubungi 40 tamu hari ini, lalu melaporkannya kepada atasan.', 'Dampaknya dihentikan dulu dan <b>kesalahannya diakui</b>.'],
  ['Menunggu rapat selesai untuk mengakui kesalahan dan meminta arahan perbaikan.', 'Jujur, tetapi waktu berharga terbuang.'],
  ['Membuat daftar periksa supaya undangan berikutnya tidak salah lagi.', 'Pencegahan yang baik, tamu besok belum tahu.'],
  ['Meminta kurir yang mengantar undangan menyampaikan ralatnya kepada para tamu.', 'Kesalahan Anda dibebankan kepada orang lain.'],
  ['Menyiapkan minuman hangat bagi tamu yang datang terlalu pagi agar tetap nyaman.', 'Ramah, tetapi kesalahannya ditutupi.']],
  '<b>Hentikan dampaknya</b>, akui, lalu cegah.', [
  ['Kesalahan Anda akan berdampak beberapa jam lagi. Apa yang dilakukan lebih dulu?', ['Menghentikan dampaknya', 'Menulis laporan lengkap', 'Mencari penyebabnya', 'Menunggu arahan'], 'Laporan <b>menyusul segera</b>.'],
  ['Membuat daftar periksa setelah salah kirim itu baik. Mengapa hanya poin 3?', ['Kesalahan kali ini belum diperbaiki', 'Daftarnya terlalu panjang untuk diisi', 'Atasan tidak memintanya', 'Rekan tidak membacanya'], 'Pencegahan <b>bukan pengganti</b> perbaikan.']]);

T('prof-kritik', 'Anda sudah lima tahun menyusun jadwal piket. Pegawai magang menunjukkan bahwa jadwal Anda membuat dua orang selalu mendapat malam Minggu. Jadwal bulan depan harus terbit sore ini.', ['Jadwal terbit sore ini', 'Pembagiannya harus adil'], [
  ['Memperbaiki pembagian malam Minggu sebelum jadwal diterbitkan sore ini.', 'Kritiknya diuji dan <b>langsung dipakai</b>.'],
  ['Menerbitkan jadwal tepat waktu dan memperbaiki pembagiannya mulai bulan berikutnya.', 'Kritik diterima, tetapi dua orang itu dirugikan sebulan lagi.'],
  ['Berterima kasih kepadanya dan mencatat masukan itu untuk rapat tim.', 'Menghargai, belum mengubah apa pun.'],
  ['Mempersilakan dua orang itu mencari sendiri rekan yang mau bertukar karena jadwal sudah jadi.', 'Akibat kesalahan Anda dipindahkan.'],
  ['Menjelaskan bahwa jadwal itu dibuat dari pengalaman dan belum pernah diprotes.', 'Pengalaman dipakai untuk menolak fakta.']],
  'Jangan lihat siapa yang bicara. Lihat <b>benar atau tidaknya</b>.', [
  ['Kritik datang dari pegawai magang dan ternyata benar. Apa sikap terbaik?', ['Memeriksa lalu memakainya sekarang', 'Mencatatnya untuk nanti', 'Menanyakan pengalamannya dulu', 'Menyampaikannya sebagai ide sendiri'], 'Kritik yang benar <b>tidak mengenal jabatan</b>.'],
  ['“Selama ini belum ada yang protes.” Apa kelemahan alasan itu?', ['Diam tidak berarti adil', 'Protes harus tertulis', 'Pegawai lupa mencatat', 'Waktunya terlalu singkat'], 'Orang bisa diam karena <b>sungkan</b>.']]);

T('prof-etika', 'Anda bendahara kegiatan. Ketua panitia meminta uang konsumsi dipakai dulu membayar panggung karena penyedianya mengancam membongkar panggung malam ini. Aturan melarang pengalihan dana tanpa persetujuan.', ['Panggung harus tetap berdiri', 'Dana tidak boleh dialihkan sendiri'], [
  ['Menghubungi pejabat berwenang malam itu selagi penyedia diminta menunggu.', 'Acaranya diselamatkan <b>melalui persetujuan yang sah</b>.'],
  ['Menolak memakai uang konsumsi dan menjelaskan aturannya kepada ketua panitia.', 'Aturan terjaga, tetapi panggung tetap terancam.'],
  ['Mengusulkan pembagian dana yang lebih longgar untuk acara tahun depan.', 'Berguna nanti, tidak untuk malam ini.'],
  ['Meminta ketua panitia menandatangani surat bahwa ia yang bertanggung jawab.', 'Tanggung jawab dipindahkan, pelanggaran tetap terjadi.'],
  ['Memakai uang konsumsi dulu sebab kepentingan acara lebih besar.', 'Alasannya kuat, tetapi wewenangnya tidak ada.']],
  'Mendesak bukan izin. <b>Percepat izinnya</b>.', [
  ['Atasan bersedia menandatangani surat tanggung jawab atas pelanggaran. Apa akibatnya?', ['Perbuatannya tetap melanggar', 'Pelanggarannya menjadi sah', 'Anda bebas dari tugas', 'Aturannya otomatis berubah'], 'Surat <b>tidak mengubah</b> yang salah menjadi benar.'],
  ['Menolak perintah yang keliru, lalu diam. Apa yang membuatnya naik ke poin 5?', ['Menawarkan jalan yang sah', 'Mengulang penolakan lebih keras', 'Mengabarkannya ke semua rekan', 'Meminta pindah tugas'], '<b>Tolak dan beri solusi</b>.']]);

/* ---------- Pos Kebangsaan ---------- */
T('rad-ajakan', 'Anda ketua komunitas pendaki. Seorang donatur besar ingin membiayai perjalanan, asalkan malamnya peserta mendengarkan ceramah yang menyebut pemerintah musuh agama. Uang peserta sudah terkumpul separuh.', ['Peserta ingin tetap berangkat', 'Peserta terlindung dari ajakan itu'], [
  ['Menolak dana itu, kemudian menyusun perjalanan yang lebih sederhana.', 'Ajakan ditolak dan <b>kegiatannya tetap hidup</b>.'],
  ['Menolak dana itu lalu mengembalikan uang peserta yang sudah terkumpul.', 'Aman, tetapi kegiatan baiknya ikut berhenti.'],
  ['Meminta donatur mengganti pembicaranya dengan orang yang lebih lembut bicaranya.', 'Yang diganti orangnya, isi ajakannya belum tentu.'],
  ['Menyerahkan kepada tiap peserta untuk memilih mengikuti ceramah atau tidak.', 'Perlindungan dibebankan kepada peserta.'],
  ['Menerima dananya dan memercayai peserta yang sudah dewasa untuk menyaring sendiri.', 'Terdengar percaya, tetapi pintunya dibuka.']],
  'Tolak syaratnya, <b>selamatkan kegiatannya</b>.', [
  ['Bantuan dana disertai ceramah yang memusuhi negara. Apa tanda bahayanya?', ['Syarat yang menyertai bantuannya', 'Jumlah uangnya yang besar', 'Tempat kegiatannya di gunung', 'Waktu acaranya malam hari'], 'Periksa <b>apa yang diminta</b> sebagai balasan.'],
  ['Mengganti penceramah dengan yang lebih lembut belum cukup. Mengapa?', ['Isi ajakannya bisa tetap sama', 'Penceramahnya lebih mahal', 'Peserta belum mengenalnya', 'Jadwalnya harus diubah'], 'Yang dinilai <b>isinya</b>, bukan nadanya.']]);

T('rad-benci', 'Anda moderator forum alumni. Seorang anggota mengunggah tulisan yang menyalahkan satu etnis atas naiknya harga beras. Banyak yang setuju, dan beberapa anggota dari etnis itu mulai keluar.', ['Anggota ingin membahas harga beras', 'Satu etnis dijadikan sasaran'], [
  ['Menurunkan unggahan itu, kemudian membahas harga beras dari data resmi.', 'Kebencian dihentikan dan <b>persoalan aslinya</b> tetap dibahas.'],
  ['Menghapus unggahan itu dan mengingatkan anggota tentang aturan forum.', 'Tegas, tetapi keresahan soal harga belum terjawab.'],
  ['Mengirim pesan pribadi kepada anggota yang keluar supaya mau bergabung lagi.', 'Peduli, tetapi unggahannya masih terbaca.'],
  ['Mempersilakan anggota dari etnis itu menulis bantahan di forum.', 'Pihak yang diserang harus membela diri sendiri.'],
  ['Membiarkan diskusi berjalan karena setiap anggota bebas berpendapat.', 'Kebebasan dipakai untuk membenarkan kebencian.']],
  'Buang <b>kebenciannya</b>, bahas <b>masalahnya</b>.', [
  ['Apa beda kritik dan ujaran kebencian?', ['Kritik menilai kebijakan, kebencian menyerang identitas', 'Kritik selalu tertulis, kebencian selalu lisan', 'Kritik ditujukan kepada teman, kebencian kepada atasan', 'Kritik lebih panjang daripada kebencian'], 'Lihat <b>apa yang diserang</b>.'],
  ['Korban ujaran kebencian diminta membantah sendiri. Apa yang keliru?', ['Tugas melindungi dibebankan kepadanya', 'Bantahannya terlalu panjang untuk dibaca', 'Forum menjadi terlalu ramai', 'Ia tidak punya data'], 'Moderatorlah yang <b>bertanggung jawab</b>.']]);

T('rad-dekat', 'Keponakan Anda, 16 tahun, tidak mau lagi bersalaman dengan tetangga yang berbeda keyakinan setelah aktif di grup daring. Orang tuanya marah dan hendak menyita ponselnya malam ini.', ['Pengaruh grup itu dihentikan', 'Ia tetap mau terbuka kepada keluarga'], [
  ['Mengajaknya berbicara tanpa menghakimi tentang isi grup itu bersama orang tuanya.', 'Hubungan terjaga dan <b>sumber pengaruhnya diketahui</b>.'],
  ['Mendengarkan ceritanya tentang grup itu serta menjadi tempat bertanya yang selalu ia percaya.', 'Ia terbuka, tetapi grupnya belum ditangani.'],
  ['Memberinya buku tentang tokoh-tokoh agama yang menghormati perbedaan.', 'Bacaan baik, belum menyentuh sebabnya.'],
  ['Menitipkannya kepada guru agama di sekolah karena beliau lebih memahami.', 'Keluarga menyerahkan tugasnya kepada orang lain.'],
  ['Mendukung penyitaan ponsel supaya ia segera lepas dari grup itu.', 'Terlihat tegas, tetapi ia bisa makin menutup diri.']],
  '<b>Rangkul orangnya</b>, putus pengaruhnya.', [
  ['Mengapa langsung memarahi remaja yang terpapar sering gagal?', ['Ia makin percaya kepada kelompoknya', 'Ia cepat melupakan nasihat orang tuanya', 'Ia menjadi rajin belajar', 'Ia langsung pindah sekolah'], 'Kelompok itu mengaku <b>satu-satunya yang mengerti</b> dia.'],
  ['Hubungan dengan keponakan sudah terbuka. Apa langkah yang melengkapinya?', ['Mengetahui dan memutus sumber pengaruhnya', 'Menunggu ia berubah sendiri setelah dewasa', 'Merahasiakannya dari orang tua', 'Memberinya hadiah'], 'Didengar <b>dan</b> dilindungi.']]);

T('rad-simbol', 'Anda ketua panitia lomba lari 17 Agustus. Peserta diminta berlari membawa bendera kecil. Seorang peserta menolak karena takut benderanya jatuh dan terinjak, lalu ia dituduh tidak cinta tanah air.', ['Semangat merayakan kemerdekaan', 'Kekhawatiran peserta yang masuk akal'], [
  ['Meluruskan tuduhan itu dan mengganti bendera dengan pita merah putih di lengan.', 'Nama baiknya dipulihkan dan <b>bendera tetap terhormat</b>.'],
  ['Mengizinkannya berlari tanpa bendera dan menjelaskan alasannya kepada peserta lain.', 'Ia dibela, tetapi risiko bendera terinjak masih ada.'],
  ['Mengingatkan semua peserta supaya memegang bendera dengan hati-hati.', 'Hormat pada bendera, tuduhannya belum diluruskan.'],
  ['Memintanya menjelaskan sendiri sikapnya kepada peserta yang menuduh.', 'Beban pembelaan dipindahkan kepadanya.'],
  ['Mewajibkan semua peserta membawa bendera agar semangatnya terlihat seragam.', 'Seragam di luar, alasannya tidak didengar.']],
  'Cinta tanah air dilihat dari <b>alasannya</b>, bukan dari satu gerakan.', [
  ['Seseorang menolak satu bentuk perayaan. Apa yang dilakukan sebelum menilai?', ['Menanyakan alasannya', 'Mencatat namanya', 'Mencari pendukungnya', 'Memintanya pulang'], 'Penampilan <b>bukan bukti</b> sikap seseorang.'],
  ['Bagaimana memperlakukan bendera yang dipakai dalam lomba?', ['Dijaga agar tidak jatuh dan terinjak', 'Boleh dijadikan alas duduk', 'Dibiarkan di tanah setelah lomba', 'Dicoret untuk nomor peserta'], 'Bendera adalah <b>simbol negara</b>.']]);
}
