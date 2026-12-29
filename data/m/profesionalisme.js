/* Materi TKP: Profesionalisme (format: lihat assets/belajar.js). Urutan poin disusun berdasarkan penalaran, bukan kunci resmi. */
(function () {
  var T = SKD.mT, U = SKD.mU, K = SKD.mK, M = SKD.bab;

M['prof-tenggat'] = {
  inti: 'Saat tugas menumpuk, yang dinilai bukan kesanggupan mengerjakan semuanya sendirian. Yang dinilai adalah kemampuan menyusun prioritas, berkomunikasi sejak awal, dan menjaga mutu.',
  isi: [
    ['Menyusun prioritas', T('Jenis tugas|Tindakan', 'Penting dan mendesak|Kerjakan sekarang', 'Penting, belum mendesak|Jadwalkan', 'Mendesak, kurang penting|Bagi atau sederhanakan', 'Tidak penting dan tidak mendesak|Tunda atau hapus') + '<p>Penting berarti berdampak besar pada warga, hukum, atau tujuan kantor. Mendesak berarti waktunya dekat.</p>'],
    ['Saat dua atasan memberi tugas bersamaan', '<ol><li>Tanyakan tenggat dan dampak keduanya.</li><li>Susun usulan urutan kerja.</li><li>Sampaikan kepada keduanya agar mereka menyepakatinya.</li><li>Kerjakan sesuai kesepakatan dan laporkan kemajuannya.</li></ol>'],
    ['Komunikasi yang bernilai', T('Terlambat|Tepat waktu', '"Maaf, ternyata belum selesai."|"Bagian data akan terlambat sehari. Saya usulkan ringkasannya dikirim dulu."', 'Memberi kabar pada hari tenggat|Memberi kabar begitu kendalanya terlihat', 'Hanya menyampaikan masalah|Menyertakan pilihan penyelesaian')],
    ['Permintaan mendadak menjelang pulang', '<p>Periksa dulu apakah benar harus malam itu. Bila ya, kerjakan yang inti. Bila tidak, sepakati waktu besok. Langsung menolak dan langsung menyanggupi tanpa bertanya sama-sama kurang tepat.</p>'],
    ['Urusan pribadi dan pekerjaan', '<p>Untuk keadaan darurat keluarga, sampaikan izin, serahkan pekerjaan dengan catatan yang jelas, dan pastikan ada yang menggantikan. Meninggalkan tugas tanpa kabar bernilai rendah. Mengabaikan keluarga dalam keadaan gawat juga tidak perlu.</p>'],
    ['Beda tiap poin', T('Poin|Ciri tindakan', '5|Menyusun prioritas, berkomunikasi, menjaga mutu, dan memperbaiki cara kerja', '4|Menyusun prioritas dan berkomunikasi', '3|Mengerjakan semuanya sebisanya tanpa berkabar', '2|Mengerjakan yang mudah dulu atau menunda', '1|Mengabaikan, menyalahkan, atau mengirim hasil asal jadi')],
    ['Memilih antara poin 5 dan 4', '<p>Keduanya tindakan yang benar. Poin 4 berhenti satu langkah lebih awal. Tanyakan: <b>Selain memilih urutan, apakah pihak yang menunggu diberi kabar?</b></p><p>Contoh: poin 4 "Menyelesaikan tugas yang paling mendesak". Poin 5 melakukan hal yang sama, lalu memberi tahu kapan tugas lainnya selesai. Panjang kalimat bukan petunjuk, jadi bandingkan tindakannya.</p>'],
    ['Pilihan yang tampak baik', U('Lembur setiap malam. Terlihat rajin, tetapi tidak menyelesaikan sebab penumpukannya.', 'Membagikan tugas kepada rekan tanpa bertanya apakah mereka sanggup.')]
  ],
  hafal: ['Penting + mendesak dikerjakan dulu.', 'Kabari sejak kendala terlihat, sertakan usulan.', 'Bertanya tentang prioritas bukan tanda lemah.', 'Cepat tetapi asal jadi bernilai rendah.'],
  contoh: { q: 'Anda sedang menyelesaikan laporan yang jatuh tempo sore ini. Atasan tiba-tiba meminta bahan rapat untuk besok pagi. Apa yang Anda lakukan?', a: K('Menyampaikan tenggat laporan, menyelesaikannya dulu, lalu menyiapkan bahan rapat sore itu dengan pokok isi yang sudah disepakati', 'Menyampaikan tenggat laporan dan menanyakan mana yang harus didahulukan', 'Mengerjakan keduanya bergantian tanpa memberi tahu siapa pun', 'Mengerjakan bahan rapat dulu karena diminta langsung oleh atasan', 'Mengirim laporan yang belum diperiksa agar segera bisa berpindah tugas') }
};

M['prof-salah'] = {
  inti: 'Semua orang bisa keliru. Pegawai profesional mengakuinya sebelum ditanya, memperbaiki dampaknya, dan mengubah cara kerjanya agar tidak terulang.',
  isi: [
    ['Empat langkah', '<ol><li><b>Akui</b> dengan jelas, tanpa mencari kambing hitam.</li><li><b>Batasi dampaknya</b>: tarik dokumen, hubungi pihak yang terkena.</li><li><b>Perbaiki</b> dan kirim hasil yang benar.</li><li><b>Cegah</b> dengan daftar periksa atau pemeriksaan kedua.</li></ol>'],
    ['Menurut siapa yang keliru', T('Kesalahan milik|Sikap terbaik', 'Anda sendiri|Akui dan perbaiki segera', 'Rekan|Beri tahu orangnya secara pribadi dan bantu memperbaiki', 'Bawahan atau tim Anda|Ambil tanggung jawab sebagai pemimpin, lalu benahi bersama', 'Atasan|Sampaikan dengan sopan disertai data')],
    ['Bila tidak ada yang menyadarinya', '<p>Soal jenis ini menguji kejujuran. Kesalahan yang tidak terlihat tetap harus disampaikan, karena akibatnya bisa muncul belakangan dan lebih besar. Memperbaiki diam-diam lebih baik daripada membiarkan, tetapi pihak yang sudah memakai data lama tetap harus diberi tahu.</p>'],
    ['Cara menyampaikan', T('Kurang tepat|Lebih tepat', '"Datanya memang membingungkan."|"Saya salah memasukkan angka di tabel 2."', '"Nanti saya perbaiki."|"Versi yang benar saya kirim pukul 14.00."', '"Bukan hanya saya yang salah."|"Ini bagian saya, dan ini langkah perbaikannya."')],
    ['Temuan pemeriksaan', '<p>Bila audit menemukan dokumen kurang, siapkan dokumen asli dan jelaskan keadaan sebenarnya. Membuat dokumen susulan bertanggal mundur adalah pemalsuan, sekecil apa pun alasannya.</p>'],
    ['Beda tiap poin', T('Poin|Ciri tindakan', '5|Mengakui, memperbaiki, memberi tahu pihak terkait, dan mencegah terulang', '4|Mengakui dan memperbaiki', '3|Memperbaiki diam-diam', '2|Menunggu ada yang bertanya', '1|Menutupi atau menyalahkan orang lain')],
    ['Memilih antara poin 5 dan 4', '<p>Keduanya tindakan yang benar. Poin 4 berhenti satu langkah lebih awal. Tanyakan: <b>Setelah diperbaiki, apakah semua yang terdampak tahu dan ada pencegahannya?</b></p><p>Contoh: poin 4 "Mengirim ralat laporan". Poin 5 melakukan hal yang sama, lalu menambah pemeriksaan sebelum laporan dikirim. Panjang kalimat bukan petunjuk, jadi bandingkan tindakannya.</p>'],
    ['Pilihan yang tampak baik', U('Meminta maaf berulang kali tanpa memperbaiki.', 'Menawarkan mengundurkan diri untuk kesalahan kecil. Berlebihan dan tidak menyelesaikan masalah.', 'Menutupi kesalahan rekan atas nama setia kawan.')]
  ],
  hafal: ['Akui, batasi, perbaiki, cegah.', 'Tidak ketahuan bukan alasan untuk diam.', 'Pihak yang memakai data salah harus diberi tahu.', 'Tanggal mundur = pemalsuan.'],
  contoh: { q: 'Setelah surat undangan terkirim ke 40 instansi, Anda sadar tanggal acaranya salah ketik. Belum ada yang bertanya. Apa yang Anda lakukan?', a: K('Segera melapor kepada atasan, mengirim ralat ke semua instansi, memastikan ralatnya diterima, dan menambah pemeriksaan sebelum surat dikirim', 'Segera melapor kepada atasan dan mengirim ralat ke semua instansi', 'Mengirim ralat tanpa memberi tahu atasan', 'Meralat hanya kepada instansi yang nanti bertanya', 'Menyampaikan bahwa kesalahan itu berasal dari petugas pengetikan') }
};

M['prof-kritik'] = {
  inti: 'Kritik, mutasi, dan tugas baru menguji cara Anda belajar. Jawaban terbaik memperlakukan semuanya sebagai kesempatan berkembang dan diikuti langkah yang nyata.',
  isi: [
    ['Menerima kritik', '<ol><li>Dengarkan sampai selesai.</li><li>Minta contoh agar jelas.</li><li>Pisahkan isi dari cara penyampaiannya.</li><li>Perbaiki, lalu tunjukkan hasilnya kepada pemberi kritik.</li></ol><p>Kritik yang disampaikan dengan kasar tetap bisa berisi hal yang benar.</p>'],
    ['Bila kritiknya tidak tepat', '<p>Ucapkan terima kasih, jelaskan dengan data, dan tetap terbuka pada bagian yang benar. Menerima semuanya tanpa berpikir bukan sikap profesional, begitu pula menolak semuanya.</p>'],
    ['Mutasi dan tugas baru', T('Situasi|Sikap terbaik', 'Dipindahkan ke bidang yang asing|Pelajari tugasnya, minta bimbingan, susun rencana belajar', 'Ditempatkan di daerah jauh|Terima sebagai bagian dari pengabdian dan siapkan keperluannya', 'Diberi tugas di atas kemampuan|Terima, sampaikan kebutuhan pendampingan, belajar cepat', 'Rekan dipromosikan lebih dulu|Beri selamat, tanyakan hal yang perlu ditingkatkan')],
    ['Mengembangkan diri', U('Tetapkan satu kemampuan yang ingin dikuasai dan tenggatnya.', 'Manfaatkan pelatihan, bacaan, dan rekan yang ahli.', 'Praktikkan dalam pekerjaan.', 'Bagikan kepada tim. Berbagi ilmu sering menjadi pembeda poin 5.')],
    ['Mengusulkan hal baru', '<p>Mulai dari masalah yang nyata, sertakan data, usulkan uji coba kecil, dan terima masukan. Bila ide Anda diremehkan, buktikan dengan contoh sederhana, bukan dengan perdebatan.</p>'],
    ['Beda tiap poin', T('Poin|Ciri tindakan', '5|Menerima, bertindak dengan rencana, dan berbagi hasilnya', '4|Menerima dan memperbaiki diri', '3|Menerima tanpa langkah yang jelas', '2|Menerima dengan mengeluh atau menunggu disuruh', '1|Menolak, membalas, atau menyerah')],
    ['Memilih antara poin 5 dan 4', '<p>Keduanya tindakan yang benar. Poin 4 berhenti satu langkah lebih awal. Tanyakan: <b>Apakah perbaikannya dicoba dan diuji lagi kepada orang lain?</b></p><p>Contoh: poin 4 "Memperbaiki bagian yang dikritik". Poin 5 melakukan hal yang sama, lalu meminta masukan lagi sebelum tampil. Panjang kalimat bukan petunjuk, jadi bandingkan tindakannya.</p>'],
    ['Pilihan yang tampak baik', U('Mengatakan "siap belajar" tanpa langkah. Niatnya baik, tindakannya belum ada.', 'Meminta tugas diberikan kepada yang lebih ahli. Terdengar rendah hati, tetapi menghindari tantangan.')]
  ],
  hafal: ['Dengar, minta contoh, perbaiki, tunjukkan.', 'Isi kritik lebih penting daripada nadanya.', 'Tugas baru: terima + rencana belajar.', 'Belajar lalu berbagi = poin tertinggi.'],
  contoh: { q: 'Atasan menyebut laporan Anda sulit dipahami, padahal Anda merasa sudah menulisnya dengan lengkap. Apa yang Anda lakukan?', a: K('Menanyakan bagian yang sulit, menulis ulang dengan ringkasan di awal, dan meminta pendapat rekan sebelum menyerahkannya kembali', 'Menanyakan bagian yang sulit dan memperbaikinya', 'Memperbaiki laporan menurut perkiraan sendiri', 'Menjelaskan bahwa laporannya sudah lengkap bila dibaca dengan teliti', 'Menyerahkan penulisan laporan berikutnya kepada rekan') }
};

M['prof-etika'] = {
  inti: 'Perintah atasan ditaati selama sah. Bila perintah itu melanggar aturan, tanggung jawab hukum dan moralnya tetap ada pada Anda. Jawaban terbaik menolak pelanggarannya dan membantu mencari jalan yang benar.',
  isi: [
    ['Nilai dasar ASN: BerAKHLAK', T('Nilai|Intinya', 'Berorientasi Pelayanan|Memahami dan memenuhi kebutuhan masyarakat', 'Akuntabel|Bertanggung jawab atas kepercayaan yang diberikan', 'Kompeten|Terus belajar dan mengembangkan kemampuan', 'Harmonis|Saling peduli dan menghargai perbedaan', 'Loyal|Mengutamakan kepentingan bangsa dan negara', 'Adaptif|Terus berinovasi dan siap menghadapi perubahan', 'Kolaboratif|Membangun kerja sama yang sinergis')],
    ['Loyal kepada siapa?', '<p>Loyal berarti setia pada Pancasila, UUD 1945, negara, dan pemerintah yang sah. Loyalitas kepada pimpinan berlaku selama perintahnya sesuai aturan. Menutupi pelanggaran atasan bukan loyalitas.</p>'],
    ['Pelanggaran yang tampak kecil', T('Permintaan|Mengapa bermasalah', 'Menandatangani daftar hadir rekan|Pemalsuan', 'Mengubah tanggal surat|Dokumen tidak menunjukkan keadaan sebenarnya', 'Menghabiskan sisa anggaran dengan kegiatan yang dibuat-buat|Penyalahgunaan uang negara', 'Memakai mobil dinas untuk liburan|Fasilitas negara untuk kepentingan pribadi', 'Memberi bocoran kepada peserta tender|Persaingan tidak adil dan membuka rahasia')],
    ['Cara menolak atasan', '<ol><li>Bicara secara pribadi dan sopan.</li><li>Sebut aturan dan risikonya, termasuk risiko bagi atasan.</li><li>Tawarkan cara yang sah untuk mencapai tujuannya.</li><li>Bila tetap dipaksa, laporkan lewat jalur pengawasan, misalnya inspektorat atau sistem pelaporan pelanggaran.</li></ol>'],
    ['Pekerjaan sampingan', '<p>Boleh bila tidak dilarang aturan, tidak menimbulkan konflik kepentingan, tidak memakai jam dan fasilitas kantor, serta sudah dilaporkan bila diwajibkan.</p>'],
    ['Beda tiap poin', T('Poin|Ciri tindakan', '5|Menolak dengan sopan, menjelaskan, dan menawarkan jalan sah', '4|Menolak dan menjelaskan', '3|Menghindar atau menunda tanpa alasan jelas', '2|Menuruti sambil meminta catatan bahwa itu perintah', '1|Menuruti dan ikut mengambil untung')],
    ['Memilih antara poin 5 dan 4', '<p>Keduanya tindakan yang benar. Poin 4 berhenti satu langkah lebih awal. Tanyakan: <b>Setelah menolak, apakah ada usul yang sah atau laporan kepada yang berwenang?</b></p><p>Contoh: poin 4 "Menolak menandatangani berkas itu". Poin 5 melakukan hal yang sama, lalu mengusulkan cara lain yang sesuai aturan. Panjang kalimat bukan petunjuk, jadi bandingkan tindakannya.</p>'],
    ['Pilihan yang tampak baik', U('Langsung melapor ke luar tanpa bicara lebih dulu, padahal kesalahannya masih bisa dicegah.', 'Menuruti "sekali ini saja" demi hubungan baik.')]
  ],
  hafal: ['BerAKHLAK: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif.', 'Perintah atasan bukan alasan pembenar.', 'Tolak + jelaskan + tawarkan jalan sah.', 'Dipaksa → jalur pengawasan resmi.'],
  contoh: { q: 'Kepala bagian meminta Anda memberi tanggal bulan lalu pada berita acara agar pencairan dana tidak terlambat. Apa yang Anda lakukan?', a: K('Menolak dengan sopan, menjelaskan risikonya, dan membantu menyiapkan surat penjelasan keterlambatan dengan tanggal yang sebenarnya', 'Menolak dengan sopan dan menjelaskan bahwa tanggal harus sesuai kenyataan', 'Mengatakan sedang sibuk sehingga ia meminta orang lain', 'Mengerjakannya setelah meminta perintah itu secara tertulis', 'Mengerjakannya karena tujuannya untuk kelancaran kantor') }
};
})();
