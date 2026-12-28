/* Materi TKP: Teknologi Informasi dan Komunikasi (format: lihat assets/belajar.js). Urutan poin disusun berdasarkan penalaran, bukan kunci resmi. */
(function () {
  var T = SKD.mT, U = SKD.mU, K = SKD.mK, M = SKD.bab;

M['tik-aman'] = {
  inti: 'Sebagian besar pencurian data dimulai dari orang yang tertipu, bukan dari komputer yang dijebol. Jawaban terbaik tidak hanya menghindari bahaya, tetapi juga mengamankan akun dan memperingatkan orang lain.',
  isi: [
    ['Istilah dasar', T('Istilah|Arti', 'Phishing|Pesan palsu yang memancing kata sandi atau data', 'OTP|Kode sekali pakai, hanya untuk pemilik akun', 'Verifikasi dua langkah|Masuk akun memakai kata sandi dan bukti kedua', 'Malware|Program jahat', 'Ransomware|Program yang mengunci data, lalu meminta tebusan', 'Rekayasa sosial|Menipu dengan memanfaatkan rasa takut, percaya, atau terburu-buru', 'Data pribadi|Data tentang seseorang yang dapat dikenali, misalnya NIK')],
    ['Tanda pesan berbahaya', U('Mendesak: "akun diblokir dalam 1 jam".', 'Alamat pengirim atau situs mirip, tetapi tidak sama.', 'Meminta kata sandi, OTP, atau data pribadi.', 'Lampiran yang tidak Anda minta.')],
    ['Bila telanjur mengeklik', '<ol><li>Putuskan perangkat dari jaringan bila mencurigakan.</li><li>Ganti kata sandi dari perangkat lain yang aman.</li><li>Lapor ke tim TI secepatnya dan jujur.</li><li>Simpan buktinya, jangan dihapus.</li><li>Peringatkan rekan.</li></ol>'],
    ['Kebiasaan aman', T('Kebiasaan|Alasannya', 'Kata sandi berbeda tiap akun|Satu bocor, yang lain tetap aman', 'Kunci layar saat meninggalkan meja|Mencegah akses oleh orang lain', 'Tidak berbagi akun|Setiap tindakan tercatat atas nama pemiliknya', 'Perbarui aplikasi|Celah lama ditutup', 'Cadangkan data|Tetap punya salinan bila terkunci')],
    ['Data pribadi warga', '<p>Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi mewajibkan pengendali data memberi tahu pemilik data dan lembaga terkait secara tertulis paling lambat <b>3 × 24 jam</b> bila terjadi kegagalan pelindungan data. Karena itu, melapor cepat jauh lebih baik daripada menyembunyikan insiden.</p>'],
    ['Beda tiap poin', T('Poin|Ciri tindakan', '5|Mengamankan, melapor, dan memperingatkan orang lain', '4|Mengamankan dan melapor', '3|Mengamankan akun sendiri saja', '2|Menunggu dan melihat keadaan', '1|Membagikan akses atau menutupi insiden')],
    ['Pilihan yang tampak baik', U('Meminjamkan akun karena rekan sedang terburu-buru. Bantu lewat akses resmi.', 'Menghapus pesan mencurigakan. Aman bagi Anda, tetapi rekan lain tidak tahu.')]
  ],
  hafal: ['Jangan klik, amankan, lapor, ingatkan.', 'OTP dan kata sandi tidak dibagi kepada siapa pun.', 'Pemberitahuan kebocoran data: 3 × 24 jam.', 'Jujur dan cepat lebih baik daripada menutupi.'],
  contoh: { q: 'Rekan yang sedang cuti meminta Anda masuk ke akunnya untuk mengirim laporan yang mendesak. Ia mengirimkan kata sandinya. Apa yang Anda lakukan?', a: K('Tidak memakai akunnya, mengirim laporan lewat akun atau wewenang yang sah atas persetujuan atasan, dan menyarankan ia segera mengganti kata sandi', 'Tidak memakai akunnya dan meminta atasan menunjuk pengirim laporan yang berwenang', 'Memintanya mengirim sendiri laporan itu dari rumah', 'Memakai akunnya sekali saja, lalu melupakan kata sandinya', 'Memakai akunnya dan menyimpan kata sandinya untuk keperluan lain') }
};

M['tik-hoaks'] = {
  inti: 'Kabar bohong menyebar karena orang membagikannya sebelum memeriksa. ASN dinilai dari dua hal: menahan diri dan meluruskan informasi lewat kanal resmi.',
  isi: [
    ['Jenis informasi keliru', T('Jenis|Arti', 'Misinformasi|Salah, disebarkan tanpa niat jahat', 'Disinformasi|Salah, sengaja dibuat untuk menipu', 'Malinformasi|Benar, tetapi dipakai untuk merugikan orang', 'Deepfake|Video atau suara tiruan buatan AI', 'Konteks dilepas|Foto atau video asli dipakai untuk peristiwa lain')],
    ['Cara memeriksa', '<ol><li>Siapa sumbernya? Cari di situs atau akun resmi.</li><li>Kapan kejadiannya? Foto lama sering dipakai ulang.</li><li>Apakah judul sesuai isinya?</li><li>Apakah media tepercaya lain memuatnya?</li><li>Apakah tulisannya sengaja memancing marah atau takut?</li></ol>'],
    ['Meluruskan dengan baik', U('Sampaikan fakta yang benar lebih dulu, lalu jelaskan kekeliruannya.', 'Sertakan tautan resmi.', 'Di grup keluarga, sampaikan tanpa mempermalukan. Pesan pribadi sering lebih efektif.', 'Informasi atas nama instansi disampaikan oleh petugas yang berwenang.')],
    ['Komentar tajam di akun resmi', '<p>Balas dengan sopan, singkat, dan berdasarkan data. Kritik ditanggapi, bukan dihapus. Yang boleh disembunyikan sesuai pedoman adalah ujaran kebencian, data pribadi, dan penipuan.</p>'],
    ['Media sosial pribadi', '<p>Status ASN tetap melekat di akun pribadi. Hindari membuka rahasia kantor, menghina, dan menunjukkan dukungan politik praktis. Menulis "ini pendapat pribadi" tidak menghapus kewajiban itu.</p>'],
    ['Beda tiap poin', T('Poin|Ciri tindakan', '5|Memeriksa, meluruskan lewat kanal resmi, dan mengajak orang lain memeriksa', '4|Memeriksa dan meluruskan', '3|Tidak ikut menyebarkan', '2|Membagikan sambil bertanya "benarkah ini?"', '1|Menyebarkan atau menambah bumbu')],
    ['Pilihan yang tampak baik', U('Tidak meneruskan pesan. Benar, tetapi kabar palsunya tetap beredar.', 'Berdebat panjang di kolom komentar. Justru membuat unggahannya makin ramai.')]
  ],
  hafal: ['Tahan, periksa, luruskan.', 'Misinformasi tanpa niat, disinformasi disengaja.', 'Bertanya sambil membagikan tetap menyebarkan.', 'Kritik dijawab, bukan dihapus.'],
  contoh: { q: 'Beredar video seolah-olah kepala dinas Anda mengumumkan pembagian uang. Suaranya mirip, tetapi gerak bibirnya janggal. Warga mulai berdatangan. Apa yang Anda lakukan?', a: K('Melaporkannya kepada humas agar segera dibantah lewat kanal resmi, menjelaskan kepada warga yang datang, dan membagikan bantahan resminya', 'Melaporkannya kepada humas dan menjelaskan keadaannya kepada warga yang datang', 'Memberi tahu warga bahwa Anda belum menerima informasi apa pun', 'Mengirim video itu ke beberapa grup untuk menanyakan kebenarannya', 'Meminta warga mendaftar dulu untuk berjaga-jaga bila kabarnya benar') }
};

M['tik-ai'] = {
  inti: 'Kecerdasan buatan dan alat digital mempercepat pekerjaan, tetapi tanggung jawab tetap pada orang yang memakainya. Pakai untuk membantu, periksa hasilnya, dan lindungi datanya.',
  isi: [
    ['Istilah dasar', T('Istilah|Arti', 'Kecerdasan buatan (AI)|Sistem yang meniru kemampuan manusia, misalnya menulis atau mengenali gambar', 'AI generatif|AI yang membuat teks, gambar, suara, atau kode', 'Halusinasi AI|Jawaban yang meyakinkan tetapi salah', 'Bias|Hasil yang berat sebelah karena data atau cara kerjanya', 'Otomatisasi|Pekerjaan berulang yang dijalankan sistem', 'Dasbor|Tampilan ringkas data untuk memantau')],
    ['Tiga aturan aman', '<ol><li><b>Data</b>: jangan memasukkan data rahasia atau data pribadi ke layanan umum.</li><li><b>Periksa</b>: cocokkan fakta, angka, dan dasar hukum dengan sumber aslinya.</li><li><b>Tanggung jawab</b>: beri tahu bila pedoman memintanya, dan jangan menyalahkan alat bila hasilnya keliru.</li></ol>'],
    ['Boleh dan tidak', T('Tugas|Sikap', 'Membuat kerangka laporan|Boleh, lalu isi dan periksa sendiri', 'Meringkas dokumen terbuka|Boleh, cocokkan dengan dokumen asli', 'Meringkas daftar penerima bantuan beserta NIK|Tidak di layanan umum', 'Mencari dasar hukum|Boleh sebagai awal, wajib dicek di JDIH', 'Memutuskan permohonan warga|Keputusan akhir oleh pejabat yang berwenang')],
    ['Menolak semua atau percaya semua', '<p>Dua sikap ekstrem ini bernilai rendah. Menolak alat baru tanpa mencoba menunjukkan kurangnya kemauan belajar. Menyalin hasilnya mentah-mentah menunjukkan kurangnya tanggung jawab.</p>'],
    ['Beda tiap poin', T('Poin|Ciri tindakan', '5|Memakai alat dengan aman, memeriksa hasil, dan membagikan caranya kepada tim', '4|Memakai alat dan memeriksa hasilnya', '3|Memakai cara lama karena ragu', '2|Memakai hasilnya tanpa memeriksa', '1|Memasukkan data rahasia atau mengaku-aku hasilnya')],
    ['Bila hasil alat berbeda dengan data Anda', '<p>Jangan langsung memilih salah satu. Telusuri sumbernya: rumus di lembar kerja, tanggal data, dan definisinya. Setelah ketemu, perbaiki sumber kesalahannya, bukan hanya angkanya.</p>'],
    ['Pilihan yang tampak baik', U('Mengganti nama warga, tetapi NIK-nya tetap diunggah. Data masih dapat dikenali.', 'Meminta AI memeriksa jawaban AI. Tetap perlu sumber asli.')]
  ],
  hafal: ['Alat membantu, manusia bertanggung jawab.', 'Data pribadi tidak masuk ke layanan umum.', 'Fakta, angka, dan pasal dicek ke sumber asli.', 'Jangan menolak semua, jangan percaya semua.'],
  contoh: { q: 'Anda memakai AI untuk menyusun bahan paparan. Salah satu peraturan yang disebutnya tidak Anda temukan di situs resmi. Rapat dimulai satu jam lagi. Apa yang Anda lakukan?', a: K('Menghapus rujukan itu, menggantinya dengan peraturan dari situs resmi, dan memeriksa ulang rujukan lainnya', 'Menghapus rujukan yang tidak ditemukan dan memakai bagian lain yang sudah diperiksa', 'Meminta rapat ditunda karena bahannya belum siap', 'Tetap memakainya sambil menambahkan catatan "perlu dicek"', 'Tetap memakainya karena peserta rapat jarang memeriksa rujukan') }
};

M['tik-adopsi'] = {
  inti: 'Perubahan ke sistem digital sering mengganggu kebiasaan lama. Yang dinilai adalah kemauan belajar, kesediaan membantu rekan, dan sumbangan untuk memperbaiki sistemnya.',
  isi: [
    ['Tiga peran yang bernilai tinggi', T('Peran|Tindakan', 'Pembelajar|Ikut pelatihan, mencoba, dan bertanya', 'Pendamping|Membantu rekan sesuai kecepatannya', 'Pemberi masukan|Mencatat kendala dan mengirimkannya ke pengembang')],
    ['Menghadapi rekan yang kesulitan', '<ol><li>Cari tahu kesulitannya: alat, langkah, atau rasa takut salah.</li><li>Tunjukkan satu tugas yang paling sering ia lakukan.</li><li>Biarkan ia yang menekan tombolnya.</li><li>Tinggalkan panduan singkat.</li><li>Tanyakan lagi beberapa hari kemudian.</li></ol><p>Mengerjakan semuanya untuk rekan memang cepat, tetapi ia tetap tidak bisa.</p>'],
    ['Masa peralihan', U('Catatan manual dipakai sebagai cadangan selama diizinkan, bukan untuk selamanya.', 'Warga yang belum terbiasa daring tetap dibantu di loket.', 'Data lama diperiksa saat dipindahkan.')],
    ['Istilah dasar', T('Istilah|Arti', 'SPBE|Sistem Pemerintahan Berbasis Elektronik', 'Tanda tangan elektronik|Tanda tangan digital untuk membuktikan penanda tangan dan keutuhan dokumen', 'Integrasi data|Data antarsistem saling terhubung', 'Literasi digital|Kecakapan memakai teknologi dengan benar dan aman', 'Uji coba terbatas|Penerapan kecil sebelum dipakai luas')],
    ['Beda tiap poin', T('Poin|Ciri tindakan', '5|Belajar, membantu rekan, dan memberi masukan perbaikan', '4|Belajar dan memakai sistem baru dengan baik', '3|Memakai karena diwajibkan', '2|Menunggu orang lain menguasainya', '1|Menolak atau tetap memakai cara lama diam-diam')],
    ['Bila sistem barunya memang bermasalah', '<p>Sampaikan dengan contoh: langkah yang gagal, waktu kejadian, dan tangkapan layar tanpa data pribadi. Keluhan seperti "aplikasinya jelek" tidak membantu siapa pun. Selama menunggu perbaikan, pakai prosedur cadangan yang disetujui.</p>'],
    ['Pilihan yang tampak baik', U('Mengusulkan kembali ke cara lama karena lebih cepat. Biasanya hanya cepat pada minggu pertama.', 'Belajar sendiri sampai mahir, tetapi membiarkan rekan tertinggal.')]
  ],
  hafal: ['Belajar, bantu, beri masukan.', 'Ajari caranya, jangan ambil alih pekerjaannya.', 'Masukan disertai contoh kejadian.', 'Layanan digital tetap menyediakan bantuan langsung.'],
  contoh: { q: 'Kantor mulai memakai aplikasi surat elektronik. Rekan senior Anda terus meminta Anda mengirimkan suratnya karena takut salah. Apa yang Anda lakukan?', a: K('Mendampinginya mengirim surat sendiri beberapa kali, membuatkan panduan satu halaman, dan mengecek kemajuannya minggu depan', 'Mendampinginya mengirim surat sendiri sampai berhasil', 'Mengirimkan suratnya sambil memintanya memperhatikan', 'Menyarankan agar ia menunggu pelatihan berikutnya', 'Menolak karena mengirim surat adalah tugasnya sendiri') }
};
})();
