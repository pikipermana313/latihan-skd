/* Materi TIU: Penalaran Induktif (format: lihat assets/belajar.js). */
(function () {
  var T = SKD.mT, U = SKD.mU, O = SKD.mO, M = SKD.bab;

M['ind-generalisasi'] = {
  inti: 'Generalisasi menarik kesimpulan umum dari beberapa contoh. Hasilnya berupa kemungkinan, bukan kepastian. Jawaban terbaik adalah kesimpulan yang sekuat datanya: tidak berlebihan dan tidak terlalu lemah.',
  isi: [
    ['Induktif dan deduktif', T('Hal|Induktif|Deduktif', 'Arah|Khusus ke umum|Umum ke khusus', 'Hasil|Mungkin benar|Pasti benar bila premisnya benar', 'Kata khas|cenderung, umumnya, kemungkinan|pasti, semua, maka')],
    ['Mengukur kekuatan data', T('Pertanyaan|Lebih kuat bila', 'Berapa banyak contohnya?|Contohnya banyak', 'Siapa yang diamati?|Beragam dan mewakili seluruh kelompok', 'Bagaimana dipilih?|Diambil secara acak, bukan hanya yang mudah ditemui', 'Seberapa seragam hasilnya?|Hampir semua contoh searah', 'Adakah pengecualian?|Sedikit dan dapat dijelaskan')],
    ['Kesimpulan yang seukuran dengan data', T('Data|Terlalu kuat|Tepat', '18 dari 20 warga yang ditanya puas|Semua warga kota puas|Sebagian besar warga yang ditanya puas', '5 kantor memakai antrean daring dan waktu tunggunya turun|Antrean daring pasti menurunkan waktu tunggu|Antrean daring cenderung diikuti waktu tunggu yang lebih singkat')],
    ['Batas kelompok', '<p>Kesimpulan hanya berlaku untuk kelompok yang diamati atau yang sangat mirip. Survei terhadap pegawai di satu kabupaten tidak cukup untuk menyimpulkan pegawai seluruh Indonesia. Survei yang diisi secara sukarela juga condong pada orang yang paling puas atau paling kecewa.</p>'],
    ['Yang memperkuat dan memperlemah', U('<b>Memperkuat</b>: contoh baru yang searah, terutama dari tempat atau waktu yang berbeda.', '<b>Memperlemah</b>: pengecualian yang jelas, sampel terlalu sedikit, atau cara memilih contoh yang berat sebelah.', '<b>Tidak berpengaruh</b>: fakta yang benar tetapi membahas hal lain.')],
    ['Jebakan umum', U('Kata mutlak: <i>semua, selalu, pasti, tidak pernah, satu-satunya</i>.', 'Opsi yang benar di dunia nyata, tetapi tidak didukung data soal.', 'Opsi yang menambahkan sebab, padahal datanya hanya menunjukkan keadaan.', 'Opsi terlalu lemah, misalnya "tidak dapat disimpulkan apa pun", padahal polanya jelas.')],
    ['Langkah mengerjakan', '<ol><li>Hitung contoh yang searah dan yang tidak.</li><li>Tentukan kelompok yang diamati.</li><li>Coret opsi yang memakai kata mutlak atau memperluas kelompok.</li><li>Dari sisanya, pilih yang mencakup data paling banyak.</li></ol>']
  ],
  hafal: ['Induktif = kemungkinan, bukan kepastian.', 'Kesimpulan tidak boleh lebih luas daripada kelompok yang diamati.', 'Kata aman: cenderung, umumnya, sebagian besar.', 'Contoh banyak dan beragam → kesimpulan lebih kuat.'],
  contoh: { q: 'Dari 12 desa yang membuka layanan malam, 10 desa mencatat kenaikan jumlah pemohon, sedangkan 2 desa tetap. Apa kesimpulan yang paling dapat diterima?', a: 'Pada desa yang diamati, layanan malam cenderung diikuti kenaikan jumlah pemohon. "Layanan malam pasti menaikkan jumlah pemohon di semua desa" terlalu kuat karena ada 2 pengecualian dan hanya 12 desa yang diamati.' }
};

M['ind-sebab'] = {
  inti: 'Dua hal yang berubah bersamaan belum tentu saling menyebabkan. Hubungan bersamaan disebut korelasi, sedangkan sebab-akibat memerlukan bukti tambahan.',
  isi: [
    ['Empat penjelasan bila A dan B berubah bersamaan', T('Kemungkinan|Contoh', 'A menyebabkan B|Pupuk ditambah, panen naik', 'B menyebabkan A|Daerah rawan mendapat lebih banyak polisi, bukan polisi yang membuat rawan', 'Faktor ketiga C menyebabkan keduanya|Penjualan es dan jumlah perenang naik karena cuaca panas', 'Kebetulan|Dua angka naik pada tahun yang sama tanpa hubungan')],
    ['Syarat sebab-akibat yang kuat', '<ol><li>Sebab terjadi <b>lebih dulu</b> daripada akibat.</li><li>Bila sebab berubah, akibat ikut berubah.</li><li>Penjelasan lain sudah disingkirkan, biasanya dengan <b>kelompok pembanding</b>.</li></ol>'],
    ['Pentingnya kelompok pembanding', '<p>Kantor A memasang mesin antrean dan keluhan turun 30%. Bila kantor lain tanpa mesin juga turun 30%, penurunannya tidak dapat dikaitkan dengan mesin. Bila kantor lain tetap, dugaan bahwa mesin berpengaruh menjadi lebih kuat.</p>'],
    ['Memperkuat atau memperlemah dugaan', T('Fakta baru|Pengaruh', 'Tempat lain tanpa tindakan itu tidak berubah|Memperkuat', 'Perubahan hilang saat tindakan dihentikan|Memperkuat', 'Ada perubahan lain pada waktu yang sama|Memperlemah', 'Akibat sudah muncul sebelum tindakan dimulai|Memperlemah', 'Tempat tanpa tindakan berubah sama besar|Memperlemah')],
    ['Bentuk pertanyaan', T('Pertanyaan|Yang dicari', 'Kesimpulan yang paling tepat|Pernyataan yang hati-hati dan sesuai data', 'Penyebab yang paling mungkin|Satu hal yang menjelaskan semua fakta', 'Fakta yang memperlemah|Penjelasan lain yang masuk akal', 'Kelemahan penalaran|Lompatan dari bersamaan menjadi sebab')],
    ['Jebakan umum', U('Menganggap yang terjadi lebih dulu pasti menjadi sebab.', 'Memilih sebab yang menjelaskan hanya sebagian fakta.', 'Menolak semua dugaan. Data tetap boleh <i>mengisyaratkan</i> hubungan.')],
    ['Langkah mengerjakan', '<ol><li>Tentukan apa yang diduga sebab dan akibat.</li><li>Periksa urutan waktunya.</li><li>Cari hal lain yang berubah pada waktu yang sama.</li><li>Pilih opsi yang sebanding dengan bukti.</li></ol>']
  ],
  hafal: ['Korelasi bukan bukti sebab-akibat.', 'Tanyakan selalu: adakah faktor ketiga?', 'Kelompok pembanding menentukan kuat lemahnya dugaan.', 'Dua perubahan bersamaan → sebab belum dapat dipastikan.'],
  contoh: { q: 'Sebuah puskesmas menambah dokter pada Maret. Pada bulan yang sama, jam buka diperpanjang. Bulan April waktu tunggu turun. Apa kesimpulan yang tepat?', a: 'Waktu tunggu turun setelah dua perubahan itu, tetapi belum dapat dipastikan perubahan mana yang menyebabkannya. Keduanya terjadi pada bulan yang sama. Untuk mengetahuinya, bandingkan dengan puskesmas yang hanya melakukan salah satu perubahan.' }
};

M['ind-prediksi'] = {
  inti: 'Prediksi yang baik melanjutkan pola data secara wajar. Keputusan yang baik memilih tindakan yang didukung data, sebanding dengan masalahnya, dan dapat dievaluasi.',
  isi: [
    ['Membaca pola data', T('Pola|Ciri|Cara memperkirakan', 'Naik atau turun tetap|Selisihnya sama|Tambahkan selisihnya', 'Naik hampir tetap|Selisihnya mirip|Pakai rata-rata selisih, pilih kisaran', 'Musiman|Berulang pada bulan atau hari tertentu|Bandingkan dengan periode yang sama', 'Melambat|Kenaikannya makin kecil|Lanjutkan perlambatannya', 'Acak|Tidak ada arah jelas|Pakai rata-rata, jangan terlalu yakin')],
    ['Contoh pola hampir tetap', O('Data: 120, 131, 139, 150', 'Selisih: 11, 8, 11', 'Rata-rata selisih: (11 + 8 + 11) ÷ 3 = 10', 'Perkiraan: 150 + 10 = 160') + '<p>Opsi "sekitar 160" atau "antara 157 dan 163" lebih wajar daripada satu angka yang disebut pasti.</p>'],
    ['Data musiman', '<p>Bila pemohon paspor selalu melonjak pada Juni dan Desember, perkiraan Desember tahun ini dilihat dari Desember tahun lalu, bukan dari November. Kenaikan Desember juga belum berarti kenaikan akan terus berlanjut.</p>'],
    ['Memilih persediaan atau rencana', '<p>Kalikan hasil tiap keadaan dengan seringnya keadaan itu terjadi, lalu bandingkan.</p>' + O('Untung 5 per kotak, rugi 3 per kotak sisa', '10 hari: permintaan 20 (6 hari), 30 (4 hari)', 'Sedia 20: 20 × 5 = 100 per hari', 'Sedia 30, laku 20: 100 − 10 × 3 = 70', 'Sedia 30, laku 30: 30 × 5 = 150', 'Rata-rata sedia 30: (6 × 70 + 4 × 150) ÷ 10 = 102', '102 lebih besar daripada 100: pilih sedia 30')],
    ['Ciri keputusan yang didukung data', U('Menjawab masalah yang terlihat dalam data, bukan masalah lain.', 'Sebanding: masalah pada satu loket tidak perlu diatasi dengan menutup kantor.', 'Dimulai dari uji coba kecil bila datanya masih sedikit.', 'Ada pemantauan setelah tindakan.')],
    ['Jebakan umum', U('Memperpanjang pola terlalu jauh, misalnya dari data 4 bulan menjadi 5 tahun.', 'Memilih tindakan yang terdengar tegas tetapi datanya tidak mendukung.', 'Memakai satu data yang menyimpang sebagai dasar keputusan.')],
    ['Langkah mengerjakan', '<ol><li>Hitung selisih antardata.</li><li>Tentukan jenis polanya.</li><li>Perkirakan nilai atau kisarannya.</li><li>Untuk soal tindakan, coret yang ekstrem dan yang tidak menyentuh penyebab.</li></ol>']
  ],
  hafal: ['Selisih mirip → pakai rata-rata selisih.', 'Data musiman dibandingkan dengan musim yang sama.', 'Data sedikit → uji coba dulu, lalu pantau.', 'Kisaran lebih wajar daripada angka pasti.'],
  contoh: { q: 'Pengunjung perpustakaan lima bulan terakhir: 200, 215, 228, 243, 256. Berapa perkiraan wajar bulan berikutnya?', a: 'Sekitar 270. Selisihnya 15, 13, 15, 13, dengan rata-rata (15 + 13 + 15 + 13) ÷ 4 = 14. Jadi, 256 + 14 = 270.' }
};

M['ind-argumen'] = {
  inti: 'Argumen terdiri atas data dan kesimpulan. Opsi yang memperkuat membuat kesimpulan lebih dapat dipercaya. Opsi yang memperlemah memberi alasan untuk meragukannya. Anggap semua opsi benar, lalu nilai pengaruhnya.',
  isi: [
    ['Temukan dulu bagian argumennya', T('Bagian|Contoh', 'Data|Setelah kamera dipasang, pencurian turun', 'Kesimpulan|Kamera membuat pelaku takut', 'Celah|Apakah ada penyebab lain?') + '<p>Kesimpulan biasanya mengikuti kata <i>menyimpulkan bahwa</i>, <i>berpendapat</i>, <i>karena itu</i>, atau <i>sehingga</i>.</p>'],
    ['Empat cara memperkuat', T('Cara|Contoh', 'Ada pembanding|Di jalan tanpa kamera, pencurian tetap', 'Penyebab lain disingkirkan|Jumlah polisi dan ronda tidak berubah', 'Penjelasan prosesnya|Pelaku mengaku menghindari kamera', 'Sebab dihentikan, akibat hilang|Saat kamera rusak, pencurian naik lagi')],
    ['Lima cara memperlemah', T('Cara|Contoh', 'Ada penyebab lain|Ronda malam dimulai pada bulan yang sama', 'Terjadi juga tanpa sebab itu|Jalan tanpa kamera juga turun', 'Akibat lebih dulu muncul|Pencurian sudah turun sebelum kamera dipasang', 'Sebab-akibatnya terbalik|Kamera dipasang di tempat yang memang sudah aman', 'Datanya bermasalah|Warga berhenti melapor')],
    ['Opsi yang tidak berpengaruh', '<p>Opsi ini memakai kata yang sama dengan bacaan, tetapi tidak menyentuh hubungan data dan kesimpulan. Contoh: harga kamera, warna kamera, atau siapa yang meresmikannya. Ujilah dengan pertanyaan: <i>kalau ini benar, apakah saya jadi lebih percaya atau lebih ragu?</i> Bila tidak keduanya, coret.</p>'],
    ['Soal "kecuali"', '<p>Empat opsi memperlemah dan satu tidak, atau sebaliknya. Tandai tiap opsi dengan + (memperkuat), − (memperlemah), atau 0. Jawabannya adalah tanda yang berbeda sendiri.</p>'],
    ['Asumsi', '<p>Asumsi adalah hal yang tidak ditulis, tetapi harus benar agar kesimpulan berlaku. Cara mengujinya: ingkari opsinya. Bila argumennya runtuh, opsi itu asumsinya.</p>'],
    ['Jebakan umum', U('Memilih opsi yang <b>kebalikannya</b>: diminta memperlemah, tetapi memilih penguat.', 'Menolak opsi karena menurutmu tidak nyata. Anggap saja benar.', 'Memilih opsi yang hanya mengulang data bacaan.', 'Memilih opsi yang membahas usulan, bukan kesimpulan.')],
    ['Langkah mengerjakan', '<ol><li>Baca pertanyaannya dulu: memperkuat, memperlemah, atau kecuali?</li><li>Tandai kesimpulan dalam satu kalimat pendek.</li><li>Beri tanda +, −, atau 0 pada tiap opsi.</li><li>Pilih yang paling langsung menyentuh kesimpulan.</li></ol>']
  ],
  hafal: ['Penguat terbaik: ada pembanding.', 'Pelemah terbaik: ada penyebab lain.', 'Anggap semua opsi benar.', 'Tandai +, −, atau 0.'],
  contoh: { q: 'Sebuah kantor mengganti kursi kerja. Sebulan kemudian, keluhan sakit punggung pegawai berkurang. Kepala kantor menyimpulkan bahwa kursi baru mengurangi sakit punggung. Pernyataan apa yang paling memperlemah?', a: 'Contohnya: "Pada bulan yang sama, kantor mulai mengadakan senam peregangan setiap pagi." Pernyataan itu memberi penyebab lain. "Kursi baru berwarna abu-abu" tidak berpengaruh, sedangkan "Pegawai yang masih memakai kursi lama tetap mengeluh" justru memperkuat.' }
};
})();
