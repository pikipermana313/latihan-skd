/* Materi TIU: Kecukupan Data (format: lihat assets/belajar.js). */
(function () {
  var T = SKD.mT, U = SKD.mU, O = SKD.mO, M = SKD.bab;

M['kc-data'] = {
  inti: 'Soal ini tidak meminta jawabannya, tetapi menanyakan apakah informasinya cukup untuk mendapat satu jawaban pasti. Uji pernyataan (1) sendiri, lalu (2) sendiri, baru gabungkan.',
  isi: [
    ['Lima pilihan jawaban', T('Pilihan|Artinya', 'A|(1) saja cukup, (2) saja tidak cukup', 'B|(2) saja cukup, (1) saja tidak cukup', 'C|Harus digabung baru cukup', 'D|(1) saja cukup dan (2) saja cukup', 'E|Digabung pun tidak cukup') + '<p>Urutan ini hampir selalu sama. Hafalkan agar tidak perlu dibaca ulang pada setiap soal.</p>'],
    ['Alur berpikir', T('Hasil uji|Pilihan yang tersisa', '(1) cukup|A atau D', '(1) tidak cukup|B, C, atau E', 'Keduanya cukup|D', 'Keduanya tidak cukup|C atau E, uji gabungannya')],
    ['Cukup berarti satu jawaban', '<p>Cobalah mencari <b>dua contoh</b> yang memenuhi pernyataan tetapi memberi jawaban berbeda. Bila ketemu, pernyataan itu tidak cukup.</p><p>Contoh: berapakah x bila x² = 49? Nilai 7 memenuhi, nilai −7 juga memenuhi. Jadi, tidak cukup.</p>'],
    ['Pertanyaan ya atau tidak', '<p>Jawaban <b>pasti tidak</b> juga cukup. Yang tidak cukup adalah <i>bisa ya, bisa tidak</i>.</p><p>Contoh: apakah total biaya lebih dari Rp500.000? Pernyataan "8 barang dengan harga satuan Rp50.000" cukup, karena totalnya pasti Rp400.000, yaitu tidak lebih.</p>'],
    ['Menghitung banyak yang belum diketahui', T('Yang belum diketahui|Biasanya perlu', '1 bilangan|1 informasi angka', '2 bilangan|2 informasi yang berbeda', '2 bilangan, ditanya jumlahnya|Bisa cukup 1 informasi') + '<p>Hati-hati: x + y = 10 dan 2x + 2y = 20 adalah informasi yang <b>sama</b>. Digabung pun tidak menambah apa-apa.</p>'],
    ['Topik yang sering muncul', T('Topik|Informasi yang diperlukan', 'Luas persegi|Sisi atau keliling saja sudah cukup', 'Luas persegi panjang|Panjang dan lebar', 'Perbandingan 3 : 2|Satu jumlah nyata: total, selisih, atau salah satu bagian', 'Harga setelah diskon|Harga awal dan persen potongan', 'Rata-rata|Jumlah nilai dan banyak data', 'Jarak|Kecepatan dan waktu', 'Umur dua orang|Dua hubungan yang berbeda')],
    ['Membaca tabel', '<p>Data di tabel dan di kalimat soal berlaku untuk kedua pernyataan. Tandai kotak yang masih kosong. Pernyataan yang cukup adalah yang dapat mengisi semua kotak yang diperlukan.</p>'],
    ['Jebakan umum', U('Membawa isi (1) saat menguji (2).', 'Memilih C, padahal salah satunya sudah cukup sendiri.', 'Lupa nilai negatif, nol, atau pecahan bila soal tidak membatasinya.', 'Menghitung sampai selesai. Cukup pastikan jawabannya tunggal.', 'Perbandingan saja, tanpa satu jumlah nyata, tidak cukup.')],
    ['Langkah mengerjakan', '<ol><li>Tulis apa yang ditanya dan apa yang belum diketahui.</li><li>Tutup (2), uji (1).</li><li>Tutup (1), uji (2).</li><li>Gabungkan hanya bila keduanya tidak cukup.</li></ol>']
  ],
  hafal: ['A: 1 saja. B: 2 saja. C: gabungan. D: masing-masing. E: tidak cukup.', 'Dua contoh berbeda → tidak cukup.', '"Pasti tidak" tetap cukup.', 'Kelipatan persamaan bukan informasi baru.'],
  contoh: { q: 'Perbandingan pegawai pria dan wanita 3 : 2. Berapa jumlah pegawai wanita? (1) Selisih keduanya 12 orang. (2) Jumlah seluruh pegawai lebih dari 50 orang.', a: 'A, yaitu (1) saja cukup. Selisihnya 3 − 2 = 1 bagian, jadi 1 bagian = 12 orang dan pegawai wanita 2 × 12 = 24 orang. Pernyataan (2) tidak cukup, karena jumlah seluruhnya bisa 55, 60, atau yang lain.' }
};
})();
