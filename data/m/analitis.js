/* Materi TIU: Penalaran Analitis (format: lihat assets/belajar.js). */
(function () {
  var T = SKD.mT, U = SKD.mU, O = SKD.mO, M = SKD.bab;

M['ana-urut'] = {
  inti: 'Soal urutan meminta Anda menempatkan orang atau benda pada posisi tertentu berdasarkan petunjuk. Kuncinya menggambar kotak posisi, bukan membayangkannya.',
  isi: [
    ['Menerjemahkan petunjuk', T('Petunjuk|Catatan singkat', 'A tepat sebelum B|Blok AB, selalu menempel', 'A sebelum B|A ... B, boleh ada yang di antaranya', 'A dan B bersebelahan|AB atau BA', 'Ada dua orang di antara A dan B|A _ _ B atau B _ _ A', 'A tidak di ujung|Coret posisi pertama dan terakhir untuk A', 'A di urutan ketiga|Tulis A langsung di kotak 3')],
    ['Urutan memakai petunjuk', '<ol><li>Petunjuk pasti: "C di urutan 3".</li><li>Blok yang menempel: "A tepat sebelum B".</li><li>Petunjuk arah: "E setelah C".</li><li>Petunjuk larangan: "D tidak di ujung".</li></ol><p>Petunjuk pasti dan blok besar paling cepat mengurangi kemungkinan.</p>'],
    ['Contoh menggambar', '<p>Lima peserta A, B, C, D, E diwawancara bergantian. C di urutan 3. A tepat sebelum B. E setelah C.</p>' + O('_ _ C _ _', 'Blok AB muat di 1-2 atau 4-5', 'E harus di 4 atau 5, jadi AB tidak muat di 4-5', 'A B C D E &nbsp;atau&nbsp; A B C E D') + '<p>Yang <b>pasti</b>: B di urutan 2. Yang <b>mungkin</b>: D di urutan 4.</p>'],
    ['Pasti, mungkin, dan mustahil', T('Pertanyaan|Cara memeriksa', 'Pasti benar|Berlaku pada semua susunan yang tersisa', 'Mungkin benar|Cukup ada satu susunan yang cocok', 'Tidak mungkin|Tidak ada satu pun susunan yang cocok', 'Informasi tambahan agar urutannya pasti|Cari opsi yang menyisakan tepat satu susunan')],
    ['Meja bundar, lantai, dan arah', U('Meja bundar: tempatkan satu orang di mana saja sebagai patokan. Enam kursi berarti tiap orang berhadapan dengan kursi ketiga dari dirinya.', 'Lantai: gambar tegak dengan lantai 1 di bawah.', 'Kiri dan kanan dilihat dari orang yang duduk, kecuali soal menyebut dari sudut pengamat.')],
    ['Jebakan umum', U('Menyamakan <i>sebelum</i> dengan <i>tepat sebelum</i>.', 'Berhenti setelah menemukan satu susunan, padahal soalnya menanyakan yang pasti.', 'Lupa memeriksa kembali semua petunjuk pada susunan akhir.')]
  ],
  hafal: ['Petunjuk pasti dulu, lalu blok, lalu arah.', '"Tepat sebelum" menempel, "sebelum" tidak harus menempel.', 'Pasti = berlaku di semua susunan. Mungkin = cukup satu.', 'Tulis semua susunan yang tersisa sebelum menjawab.'],
  contoh: { q: 'Empat map P, Q, R, S disusun dari kiri ke kanan. Q tidak di ujung. P tepat di kiri R. S di ujung kanan. Bagaimana urutannya?', a: 'S di posisi 4. Blok PR muat di 1-2 atau 2-3. Bila PR di 2-3, Q berada di posisi 1, yaitu ujung, sehingga gugur. Bila PR di 1-2, Q berada di posisi 3 dan cocok. Urutannya P, R, Q, S.' }
};

M['ana-kelompok'] = {
  inti: 'Soal pengelompokan meminta Anda memilih anggota yang mematuhi semua aturan. Cara tercepat biasanya menguji opsi jawaban, bukan menyusun tim dari nol.',
  isi: [
    ['Menerjemahkan aturan', T('Kalimat|Catatan|Dilanggar bila', 'Jika A dipilih, B dipilih|A → B|A ada, B tidak ada', 'A dan B tidak boleh bersama|Bukan AB|Keduanya ada', 'A dipilih jika dan hanya jika B dipilih|A ⇄ B|Hanya salah satu yang ada', 'Tepat satu dari A dan B|A atau B, satu saja|Keduanya ada atau keduanya tidak ada', 'Paling sedikit satu dari A dan B|A atau B|Keduanya tidak ada', 'A hanya ikut bila B ikut|A → B|A ada, B tidak ada')],
    ['Aturan yang sering salah dibaca', '<p>"Jika A dipilih, B dipilih" <b>tidak</b> melarang B dipilih tanpa A. Kebalikannya yang sah adalah kontraposisi: bila B tidak dipilih, A juga tidak dipilih.</p>'],
    ['Contoh menguji opsi', '<p>Pilih 3 dari A, B, C, D, E. Aturan: A → C. B dan D tidak boleh bersama. E ⇄ B.</p>' + T('Opsi|Periksa|Hasil', 'A, B, E|A ada, C tidak ada|Gugur', 'B, C, D|B dan D bersama|Gugur', 'C, D, E|E ada, B tidak ada|Gugur', 'A, C, D|Semua aturan dipenuhi|Benar')],
    ['Bila ada fakta tambahan', '<ol><li>Tulis fakta itu, misalnya "D dipilih".</li><li>Jalankan akibatnya berantai: D dipilih → B tidak → E tidak.</li><li>Sisa tempat diisi dari yang belum dicoret: A dan C.</li></ol><p>Cara berantai ini cocok untuk pertanyaan "siapa yang pasti ikut".</p>'],
    ['Membagi ke dua kelompok', '<p>Bila setiap orang harus masuk salah satu dari dua kelompok, "tidak di kelompok 1" berarti "di kelompok 2". Catat juga jumlah anggota tiap kelompok, karena kelompok yang penuh langsung menutup kemungkinan lain.</p>'],
    ['Jebakan umum', U('Menganggap A → B berlaku dua arah.', 'Lupa syarat jumlah anggota atau syarat keahlian.', 'Memilih opsi yang mungkin, padahal soal menanyakan yang pasti.')],
    ['Langkah mengerjakan', '<ol><li>Ubah semua aturan menjadi simbol.</li><li>Ambil satu aturan, coret semua opsi yang melanggarnya.</li><li>Lanjutkan ke aturan berikutnya sampai tersisa satu opsi.</li></ol>']
  ],
  hafal: ['A → B dilanggar hanya bila A ada dan B tidak.', 'Tidak B → tidak A.', 'Uji per aturan, bukan per opsi: lebih cepat mencoret.', '"Jika dan hanya jika": keduanya ada atau keduanya tidak.'],
  contoh: { q: 'Dari K, L, M, N dipilih dua orang. Jika K dipilih, M tidak dipilih. L dipilih jika dan hanya jika N dipilih. Pasangan mana yang mungkin?', a: 'Hanya L dan N. Bila L ikut, N wajib ikut, sehingga dua tempat langsung terisi. Bila L dan N tidak ikut, yang tersisa K dan M, tetapi keduanya tidak boleh bersama.' }
};

M['ana-cocok'] = {
  inti: 'Soal pencocokan menghubungkan beberapa hal, misalnya nama, bagian, dan kota. Buat tabel, isi tanda centang dan silang, lalu biarkan eliminasi bekerja.',
  isi: [
    ['Aturan tabel', U('Baris untuk nama, kolom untuk pilihan.', 'Satu centang membuat sisa baris dan sisa kolomnya silang.', 'Bila satu baris atau kolom tinggal punya satu tempat kosong, tempat itu pasti centang.')],
    ['Contoh eliminasi', '<p>Andi, Bima, dan Citra bekerja di keuangan, humas, dan arsip, masing-masing satu. Andi dan Citra bukan di humas. Andi bukan di arsip.</p>' + T('Nama|Keuangan|Humas|Arsip', 'Andi|✓|✗|✗', 'Bima|✗|✓|✗', 'Citra|✗|✗|✓') + '<p>Kolom humas hanya menyisakan Bima. Andi tersisa keuangan, sehingga Citra di arsip.</p>'],
    ['Petunjuk yang menggabungkan dua hal', '<p>"Pegawai humas berasal dari Solo" menyatukan dua kategori. Karena Andi bukan di humas, Andi juga bukan dari Solo. Pindahkan setiap silang ke kategori pasangannya.</p>'],
    ['Seleksi berdasarkan tabel kriteria', '<ol><li>Tandai <b>syarat wajib</b>, misalnya umur maksimal atau nilai minimal.</li><li>Gugurkan yang melanggar satu syarat wajib, setinggi apa pun nilai lainnya.</li><li>Baru urutkan sisanya menurut kriteria utama.</li><li>Bila sama, pakai kriteria penentu berikutnya.</li></ol>'],
    ['Nilai berbobot', O('Tes 80 (bobot 60%), wawancara 90 (bobot 40%)', '80 × 60% = 48', '90 × 40% = 36', 'Nilai akhir: 48 + 36 = 84') + '<p>Kalikan tiap nilai dengan bobotnya, lalu jumlahkan. Jangan memakai rata-rata biasa.</p>'],
    ['Kata batas yang menentukan', T('Kata|Arti', 'minimal 70, paling rendah 70|70 lolos', 'lebih dari 70, di atas 70|70 tidak lolos', 'maksimal 30 tahun, paling tua 30|30 lolos', 'di bawah 30 tahun, kurang dari 30|30 tidak lolos')],
    ['Jebakan umum', U('Memilih nilai tertinggi yang ternyata gugur di syarat wajib.', 'Menganggap "bukan A" berarti pasti B, padahal masih ada C.', 'Tidak mengecek ulang jawaban terhadap semua petunjuk.')]
  ],
  hafal: ['Satu centang = sisa baris dan kolom silang.', 'Syarat wajib dulu, peringkat kemudian.', '"Minimal" termasuk angkanya, "lebih dari" tidak.', 'Petunjuk negatif sama berharganya dengan petunjuk positif.'],
  contoh: { q: 'Syarat: umur maksimal 35 tahun dan nilai tes minimal 75. Data: Rani 36 tahun, tes 95. Seno 35 tahun, tes 78. Tika 29 tahun, tes 74. Umi 31 tahun, tes 76. Siapa yang terpilih bila diambil nilai tertinggi yang memenuhi syarat?', a: 'Seno. Rani gugur karena umurnya 36 tahun dan Tika gugur karena nilainya 74. Tersisa Seno (78) dan Umi (76). Umur 35 tahun masih memenuhi "maksimal 35".' }
};

M['ana-peringkat'] = {
  inti: 'Soal peringkat membandingkan orang atau benda, lalu meminta urutannya. Ubah setiap kalimat menjadi tanda lebih besar, lalu sambungkan menjadi satu rantai.',
  isi: [
    ['Menulis dengan simbol', T('Kalimat|Simbol', 'Rudi lebih tinggi daripada Sari|R > S', 'Tono tidak setinggi Sari|S > T', 'Umar tidak lebih pendek daripada Rudi|U ≥ R', 'Vina sama tinggi dengan Tono|V = T') + '<p>Selalu taruh yang lebih besar di kiri. Kalimat "Tono lebih pendek daripada Sari" langsung ditulis S > T.</p>'],
    ['Menyambung rantai', O('R > S', 'S > T', 'U > R', 'Gabungan: U > R > S > T') + '<p>Huruf yang muncul dua kali menjadi sambungannya.</p>'],
    ['Bila rantainya bercabang', '<p>Dari A > B dan A > C, yang pasti hanya A paling besar. B dan C <b>belum dapat dibandingkan</b>. Tulis bercabang dan jangan memaksakan satu garis.</p>'],
    ['Hati-hati dengan arah kata', T('Kata|Yang lebih besar', 'lebih cepat|Kecepatannya lebih besar, waktunya lebih kecil', 'lebih tua|Umurnya lebih besar, tahun lahirnya lebih kecil', 'peringkat lebih baik|Nilainya lebih besar, nomor peringkatnya lebih kecil', 'lebih murah|Harganya lebih kecil')],
    ['Menghitung posisi', '<p>Bila seseorang berada di urutan ke-a dari depan dan ke-b dari belakang, jumlah seluruhnya a + b − 1, karena orang itu terhitung dua kali.</p>' + O('Ke-5 dari depan, ke-8 dari belakang', 'Jumlah: 5 + 8 − 1 = 12 orang')],
    ['Perbandingan dengan angka', '<p>Bila soal memberi selisih, misalnya "nilai Ani 5 lebih tinggi daripada Budi, dan Budi 3 lebih rendah daripada Caca", misalkan salah satunya 0.</p>' + O('Budi = 0', 'Ani = 0 + 5 = 5', 'Caca = 0 + 3 = 3', 'Urutan: Ani, Caca, Budi')],
    ['Langkah mengerjakan', '<ol><li>Ubah semua kalimat menjadi tanda > dengan arah yang sama.</li><li>Mulai rantai dari huruf yang paling sering muncul.</li><li>Sisipkan huruf lain. Bila letaknya belum jelas, buat cabang.</li><li>Jawab hanya dari yang terhubung oleh rantai.</li></ol>']
  ],
  hafal: ['Yang besar selalu di kiri.', 'Tidak terhubung = tidak dapat dibandingkan.', 'Jumlah orang = dari depan + dari belakang − 1.', 'Waktu lebih sedikit berarti lebih cepat.'],
  contoh: { q: 'Berkas P lebih tebal daripada Q. R lebih tipis daripada Q. S lebih tebal daripada R. Mana yang pasti paling tipis, dan mana yang pasti paling tebal?', a: 'Paling tipis pasti R, karena P > Q > R dan S > R. Yang paling tebal belum dapat dipastikan, karena P dan S tidak dihubungkan oleh petunjuk apa pun.' }
};
})();
