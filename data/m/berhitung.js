/* Materi TIU: Berhitung (format: lihat assets/belajar.js). */
(function () {
  var T = SKD.mT, U = SKD.mU, O = SKD.mO, M = SKD.bab;

M['num-campuran'] = {
  inti: 'Operasi campuran menggabungkan pecahan, desimal, dan persen. Ubah semuanya ke pecahan, coret yang bisa dicoret, baru kalikan. Cara ini hampir selalu lebih singkat daripada menghitung desimal.',
  isi: [
    ['Urutan pengerjaan', '<ol><li>Isi kurung.</li><li>Pangkat dan akar.</li><li>Kali dan bagi, dari kiri ke kanan.</li><li>Tambah dan kurang, dari kiri ke kanan.</li></ol>' + O('20 − 12 ÷ 4 × 2', '= 20 − 3 × 2', '= 20 − 6 = 14')],
    ['Bentuk yang wajib hafal', T('Persen|Pecahan|Desimal', '50%|1/2|0,5', '25%|1/4|0,25', '75%|3/4|0,75', '20%|1/5|0,2', '12,5%|1/8|0,125', '37,5%|3/8|0,375', '62,5%|5/8|0,625', '87,5%|7/8|0,875', '33⅓%|1/3|0,333...', '66⅔%|2/3|0,666...', '16⅔%|1/6|0,1666...')],
    ['Kali: coret dulu', '<p>Coret angka atas dan bawah yang punya faktor sama sebelum mengalikan.</p>' + O('37,5% × 160 = {3|8} × 160', '160 ÷ 8 = 20, jadi {3|~8~} × ~160~ → 3 × 20', '= 60')],
    ['Bagi: balik pecahan kedua', O('{5|6} ÷ {10|9} = {5|6} × {9|10}', '5 dan 10 dibagi 5, lalu 9 dan 6 dibagi 3', '= {1|2} × {3|2} = {3|4}')],
    ['Tambah dan kurang: samakan penyebut', O('{1|4} + {5|6}', 'KPK 4 dan 6 = 12', '= {3|12} + {10|12} = {13|12} = 1{1|12}')],
    ['Pecahan campuran', '<p>Ubah dulu menjadi pecahan biasa: bilangan bulat × penyebut + pembilang.</p>' + O('2{3|4} = {2 × 4 + 3|4} = {11|4}')],
    ['Dua jalan pintas', U('<b>Faktor yang sama dikeluarkan</b>: 37 × 48 + 37 × 52 = 37 × 100 = 3.700.', '<b>Kurung dikali satu per satu</b>: (1/6 + 1/2) × 60 = 10 + 30 = 40. Penyebutnya tidak perlu disamakan.')],
    ['Jebakan umum', U('Mengerjakan tambah lebih dulu daripada kali.', 'Membalik pecahan pertama, padahal yang dibalik pecahan pembagi.', 'Salah menempatkan koma: 0,3 × 0,2 = 0,06, bukan 0,6.')]
  ],
  hafal: ['Kurung → pangkat → kali/bagi → tambah/kurang.', '1/8 = 12,5%. Kelipatannya: 3/8 = 37,5%, 5/8 = 62,5%, 7/8 = 87,5%.', 'Bagi pecahan = kali kebalikannya.', 'Coret dulu, kalikan kemudian.'],
  contoh: { q: 'Hitung 0,25 × 480 + 62,5% × 160 − 3/4 ÷ 1/8.', a: O('0,25 × 480 = {1|4} × 480 = 120', '62,5% × 160 = {5|8} × 160 = 5 × 20 = 100', '{3|4} ÷ {1|8} = {3|4} × 8 = 6', '120 + 100 − 6 = 214') }
};

M['num-pangkat'] = {
  inti: 'Soal pangkat dan akar jarang meminta hitungan panjang. Hampir semuanya bisa dipendekkan dengan selisih kuadrat, faktor kuadrat, atau sifat pangkat.',
  isi: [
    ['Kuadrat dan kubik', T('1 sampai 10|11 sampai 20|21 sampai 30', '1² = 1|11² = 121|21² = 441', '2² = 4|12² = 144|22² = 484', '3² = 9|13² = 169|23² = 529', '4² = 16|14² = 196|24² = 576', '5² = 25|15² = 225|25² = 625', '6² = 36|16² = 256|26² = 676', '7² = 49|17² = 289|27² = 729', '8² = 64|18² = 324|28² = 784', '9² = 81|19² = 361|29² = 841', '10² = 100|20² = 400|30² = 900') + '<p>Kubik 1 sampai 10: 1, 8, 27, 64, 125, 216, 343, 512, 729, 1.000.</p>'],
    ['Sifat pangkat', T('Bentuk|Menjadi|Contoh', 'aᵐ × aⁿ|pangkat dijumlah|2³ × 2⁴ = 2⁷', 'aᵐ ÷ aⁿ|pangkat dikurangi|3⁵ ÷ 3² = 3³', '(aᵐ)ⁿ|pangkat dikali|(2³)² = 2⁶', 'a⁰|1|7⁰ = 1', 'a⁻ⁿ|1/aⁿ|2⁻³ = 1/8', 'a pangkat 1/2|√a|25 pangkat 1/2 = 5')],
    ['Selisih kuadrat', '<p>a² − b² = (a − b)(a + b)</p>' + O('47² − 33²', '= (47 − 33) × (47 + 33)', '= 14 × 80 = 1.120') + '<p>Dipakai juga untuk perkalian di sekitar bilangan bulat: 97 × 103 = 100² − 3² = 9.991.</p>'],
    ['Kuadrat jumlah dan selisih', '<p>(a + b)² = a² + 2ab + b² dan (a − b)² = a² − 2ab + b².</p>' + O('52² = (50 + 2)²', '= 2.500 + 200 + 4 = 2.704')],
    ['Bilangan berakhiran 5', '<p>Kalikan puluhannya dengan bilangan sesudahnya, lalu tulis 25 di belakang.</p>' + O('65²: 6 × 7 = 42', 'Hasilnya 4.225')],
    ['Menyederhanakan akar', '<p>Pecah menjadi kuadrat sempurna × sisanya.</p>' + O('√72 = √36 × √2 = 6√2', '√72 + √50 = 6√2 + 5√2 = 11√2', '√12 × √3 = √36 = 6')],
    ['Merasionalkan penyebut', O('{6|√3} = {6|√3} × {√3|√3}', '= {6√3|3} = 2√3')],
    ['Jebakan umum', U('√(9 + 16) = √25 = 5, bukan 3 + 4.', '(a + b)² bukan a² + b².', '−3² = −9, sedangkan (−3)² = 9.', 'Pangkat hanya boleh dijumlah bila bilangan pokoknya sama.')]
  ],
  hafal: ['a² − b² = (a − b)(a + b).', 'Kuadrat 1 sampai 30 dan kubik 1 sampai 10.', 'Akar dijumlah hanya bila isi akarnya sama.', 'Kali → pangkat dijumlah. Bagi → pangkat dikurangi.'],
  contoh: { q: 'Berapa hasil √(65² − 25²)?', a: O('65² − 25² = (65 − 25) × (65 + 25)', '= 40 × 90 = 3.600', '√3.600 = 60') + '<p>Tanpa selisih kuadrat, Anda harus menghitung 4.225 − 625 lebih dulu.</p>' }
};

M['num-persen'] = {
  inti: 'Persen berarti per seratus. Kunci soal persen adalah menentukan <b>persen dari apa</b>, karena bilangan dasarnya bisa berubah di tengah soal.',
  isi: [
    ['Tiga bentuk dasar', T('Yang dicari|Cara|Contoh', 'Bagian|persen × keseluruhan|15% dari 80 = 12', 'Persen|bagian ÷ keseluruhan × 100%|12 dari 80 = 15%', 'Keseluruhan|bagian ÷ persen|15%-nya 12, maka seluruhnya 80')],
    ['Hitung lewat 10%', O('35% dari 260', '10% = 26', '30% = 3 × 26 = 78', '5% = setengah dari 26 = 13', '78 + 13 = 91')],
    ['Tukar posisi', '<p>a% dari b sama dengan b% dari a. Menghitung 16% dari 25 lebih mudah sebagai 25% dari 16, yaitu 4.</p>'],
    ['Mencari keseluruhan', O('45% dari suatu bilangan adalah 90', 'Bilangan = 90 ÷ {45|100} = 90 × {100|45}', '90 ÷ 45 = 2, jadi 2 × 100 = 200')],
    ['Naik dan turun', '<p>Naik 20% berarti dikali 1,2. Turun 20% berarti dikali 0,8. Perubahan beruntun dikalikan, bukan dijumlahkan.</p>' + O('Naik 20%, lalu turun 20%', '1,2 × 0,8 = 0,96', 'Hasil akhirnya turun 4%')],
    ['Kembali ke nilai semula', '<p>Harga setelah naik 25% adalah 150. Harga awalnya bukan 150 dikurangi 25%.</p>' + O('125% = 150', 'Harga awal = 150 × {100|125} = 150 × {4|5} = 120')],
    ['Persen dan poin persen', '<p>Dari 40% menjadi 50% berarti naik 10 <b>poin persen</b>, atau naik 25% dibandingkan nilai awalnya, karena 10 ÷ 40 = 0,25.</p>'],
    ['Mengubah pecahan ke persen', U('Jadikan penyebutnya 100: 7/20 = 35/100 = 35%.', 'Atau kalikan dengan 100%: 3/16 × 100% = 18,75%.')],
    ['Jebakan umum', U('Persen kenaikan dibagi nilai <b>awal</b>, bukan nilai akhir.', 'Diskon 20% + 10% bukan diskon 30%.', 'Sisa setelah diambil 40% adalah 60%. Bacalah apakah yang ditanya sisanya atau bagian yang diambil.')]
  ],
  hafal: ['a% dari b = b% dari a.', 'Naik x% = × (100 + x)%. Turun x% = × (100 − x)%.', 'Persen perubahan = selisih ÷ nilai awal × 100%.', 'Perubahan beruntun dikalikan.'],
  contoh: { q: 'Jumlah pemohon naik dari 240 menjadi 300 orang. Berapa persen kenaikannya?', a: O('Selisih: 300 − 240 = 60', '{60|240} = {1|4} = 25%') + '<p>Bila dibagi 300, hasilnya 20% dan itu salah karena dasarnya bukan nilai awal.</p>' }
};

M['num-statistik'] = {
  inti: 'Rata-rata, median, dan modus adalah tiga cara menyebut nilai pusat data. Sebagian besar soal rata-rata selesai dengan satu kalimat: jumlah = rata-rata × banyak data.',
  isi: [
    ['Tiga ukuran pusat', T('Ukuran|Cara mencari|Contoh: 4, 7, 7, 8, 9', 'Rata-rata (mean)|Jumlah ÷ banyak data|35 ÷ 5 = 7', 'Median|Nilai tengah setelah data diurutkan|7', 'Modus|Nilai yang paling sering muncul|7')],
    ['Median data genap', O('Data: 3, 9, 5, 12', 'Urutkan: 3, 5, 9, 12', 'Median = {5 + 9|2} = 7')],
    ['Satu data ditambahkan', '<p>Bandingkan jumlah lama dan jumlah baru.</p>' + O('Rata-rata 4 data = 25 → jumlah 4 × 25 = 100', 'Setelah ditambah 1 data, rata-rata 27', 'Jumlah baru 5 × 27 = 135', 'Data baru = 135 − 100 = 35')],
    ['Rata-rata gabungan', '<p>Jangan langsung merata-ratakan dua rata-rata bila banyak datanya berbeda.</p>' + O('20 orang rata-rata 70, 30 orang rata-rata 80', '{20 × 70 + 30 × 80|50}', '= {1.400 + 2.400|50} = {3.800|50} = 76')],
    ['Cara cepat: selisih dari patokan', '<p>Pilih patokan yang dekat dengan semua data, lalu rata-ratakan selisihnya.</p>' + O('Data: 78, 82, 85, 79. Patokan 80', 'Selisih: −2, +2, +5, −1. Jumlahnya 4', 'Rata-rata = 80 + 4 ÷ 4 = 81')],
    ['Pengaruh perubahan data', T('Perubahan|Rata-rata|Median', 'Semua data ditambah 5|bertambah 5|bertambah 5', 'Semua data dikali 2|dikali 2|dikali 2', 'Data terbesar diperbesar|naik|tetap', 'Ditambah data yang sama dengan rata-rata|tetap|bisa berubah')],
    ['Rentang', '<p>Rentang atau jangkauan = data terbesar − data terkecil. Soal nilai terbesar yang mungkin diselesaikan dengan membuat data lain sekecil mungkin sesuai syarat.</p>'],
    ['Jebakan umum', U('Mencari median tanpa mengurutkan data.', 'Tabel frekuensi: kalikan nilai dengan frekuensinya, lalu bagi jumlah frekuensi, bukan banyak baris.')]
  ],
  hafal: ['Jumlah = rata-rata × banyak data.', 'Median: urutkan dulu.', 'Rata-rata gabungan memakai jumlah masing-masing kelompok.', 'Data yang sangat besar menarik rata-rata, tetapi tidak menggeser median.'],
  contoh: { q: 'Rata-rata nilai 9 peserta adalah 72. Setelah nilai satu peserta susulan dimasukkan, rata-ratanya 73. Berapa nilai peserta susulan?', a: O('Jumlah lama: 9 × 72 = 648', 'Jumlah baru: 10 × 73 = 730', 'Nilai susulan: 730 − 648 = 82') + '<p>Cara cepat: ia menyumbang 1 poin untuk 10 orang, jadi 72 + 10 = 82.</p>' }
};

M['num-bilangan'] = {
  inti: 'Soal bilangan menguji faktor, kelipatan, dan sifat habis dibagi. Alat utamanya faktorisasi prima, yaitu memecah bilangan menjadi perkalian bilangan prima.',
  isi: [
    ['Istilah dasar', T('Istilah|Arti|Contoh', 'Prima|Tepat dua faktor: 1 dan dirinya|2, 3, 5, 7, 11, 13, 17, 19, 23, 29', 'Faktor|Membagi habis bilangan itu|Faktor 12: 1, 2, 3, 4, 6, 12', 'Kelipatan|Hasil kali bilangan itu|Kelipatan 12: 12, 24, 36', 'FPB|Faktor terbesar yang sama|FPB 12 dan 18 = 6', 'KPK|Kelipatan terkecil yang sama|KPK 12 dan 18 = 36') + '<p>Angka 1 bukan bilangan prima. Angka 2 satu-satunya prima genap.</p>'],
    ['Mencari FPB dan KPK', O('24 = 2³ × 3', '36 = 2² × 3²', 'FPB: ambil pangkat terkecil = 2² × 3 = 12', 'KPK: ambil pangkat terbesar = 2³ × 3² = 72') + '<p>Hubungannya: FPB × KPK = hasil kali kedua bilangan. Periksa: 12 × 72 = 864 dan 24 × 36 = 864.</p>'],
    ['Kapan memakai FPB atau KPK', T('Cerita|Pakai', 'Membagi menjadi kelompok sama rata sebanyak mungkin|FPB', 'Potongan terpanjang tanpa sisa|FPB', 'Kapan terjadi bersamaan lagi|KPK', 'Jumlah paling sedikit yang bisa dibagi beberapa cara|KPK')],
    ['Ciri habis dibagi', T('Pembagi|Ciri', '2|Angka terakhir genap', '3|Jumlah digit habis dibagi 3', '4|Dua angka terakhir habis dibagi 4', '5|Angka terakhir 0 atau 5', '6|Habis dibagi 2 dan 3', '8|Tiga angka terakhir habis dibagi 8', '9|Jumlah digit habis dibagi 9', '11|Selisih jumlah digit selang-seling 0 atau kelipatan 11')],
    ['Banyak faktor', '<p>Tambahkan 1 pada tiap pangkat faktor prima, lalu kalikan.</p>' + O('72 = 2³ × 3²', 'Banyak faktor = (3 + 1) × (2 + 1) = 12')],
    ['Angka satuan pangkat besar', '<p>Angka satuan berulang. Untuk 7: 7, 9, 3, 1, lalu kembali ke 7. Bagi pangkatnya dengan 4 dan lihat sisanya.</p>' + O('7⁵⁰: 50 ÷ 4 = 12 sisa 2', 'Urutan kedua adalah 9') + '<p>Bila sisanya 0, pakai urutan terakhir.</p>'],
    ['Ganjil dan genap', U('ganjil + ganjil = genap, ganjil + genap = ganjil.', 'ganjil × ganjil = ganjil. Bila ada satu genap, hasil kalinya genap.')]
  ],
  hafal: ['FPB pangkat terkecil, KPK pangkat terbesar.', 'FPB × KPK = hasil kali dua bilangan.', 'Habis dibagi 3 atau 9: lihat jumlah digit.', '1 bukan prima, 2 prima genap satu-satunya.'],
  contoh: { q: 'Tersedia 48 buku dan 60 pensil. Semuanya dibagikan ke dalam paket yang isinya sama tanpa sisa. Berapa paket paling banyak, dan apa isinya?', a: O('48 = 2⁴ × 3', '60 = 2² × 3 × 5', 'FPB = 2² × 3 = 12 paket', 'Buku per paket: 48 ÷ 12 = 4', 'Pensil per paket: 60 ÷ 12 = 5') }
};

M['num-taksir'] = {
  inti: 'Soal taksiran bertanya "paling mendekati". Kamu tidak perlu hasil persis. Bulatkan tiap bilangan ke angka yang mudah, hitung, lalu pilih opsi terdekat.',
  isi: [
    ['Ciri soalnya', U('Ada kata <i>paling mendekati</i>, <i>kira-kira</i>, atau <i>perkiraan</i>.', 'Angkanya sengaja jelek, tetapi dekat dengan angka bulat: 297, 41, 0,249.', 'Jarak antaropsi cukup jauh.')],
    ['Membulatkan', T('Angka|Bulatkan menjadi', '297|300', '41|40', '1.989|2.000', '24,7%|25% atau 1/4', '0,126|0,125 atau 1/8', '19/58|20/60 atau 1/3')],
    ['Perkalian', O('Hasil 297 × 41 kira-kira', '300 × 40 = 12.000') + '<p>Kalikan angka depannya dulu, 3 × 4 = 12, lalu tempelkan semua nolnya.</p>'],
    ['Pembulatan yang saling menyeimbangkan', '<p>Pada perkalian, bulatkan satu angka ke atas dan satu ke bawah bila bisa. Pada pembagian, bulatkan keduanya ke arah yang sama.</p>' + O('Kali: 48 × 32 → 50 × 30 = 1.500', 'Bagi: 1.560 ÷ 31 → 1.500 ÷ 30 = 50')],
    ['Mengubah desimal dan persen menjadi pecahan', T('Bentuk|Pecahan|Cara cepat', '0,5 atau 50%|1/2|bagi 2', '0,25 atau 25%|1/4|bagi 4', '0,2 atau 20%|1/5|bagi 5', '0,125 atau 12,5%|1/8|bagi 8', '0,75 atau 75%|3/4|bagi 4, kali 3') + '<p>Bila desimalnya menjadi <b>pembagi</b>, balik caranya: membagi 0,25 sama dengan mengalikan 4.</p>'],
    ['Pecahan bersusun', O('Hasil 487 × 119/38 kira-kira', '500 × 120/40', '= 500 × 3 = 1.500') + '<p>Pilih pembulatan yang membuat penyebutnya habis dibagi.</p>'],
    ['Pada soal cerita', '<p>Contoh: dari 3.198 paket, 1/4 sudah dibagikan. Berapa kira-kira sisanya?</p>' + O('Sisa = 1 − 1/4 = 3/4', '3.200 ÷ 4 = 800', '800 × 3 = 2.400')],
    ['Jebakan umum', U('Menghitung bagian yang diambil, padahal yang ditanya sisanya.', 'Salah jumlah nol. Hitung lagi nolnya sebelum memilih.', 'Membulatkan terlalu jauh, misalnya 45 menjadi 50 saat jarak opsinya rapat.', 'Menghitung sampai persis sehingga waktu habis.')],
    ['Langkah mengerjakan', '<ol><li>Lihat jarak antaropsi.</li><li>Bulatkan tiap angka ke bentuk yang mudah.</li><li>Hitung angka depannya, lalu nolnya.</li><li>Pilih opsi terdekat. Jangan dihitung ulang secara persis.</li></ol>']
  ],
  hafal: ['Kali: satu ke atas, satu ke bawah.', 'Bagi: keduanya ke arah yang sama.', 'Dibagi 0,25 = dikali 4; dibagi 0,125 = dikali 8.', 'Angka depan dulu, nol belakangan.'],
  contoh: { q: 'Nilai yang paling mendekati hasil dari 24,8% × 3.980 ÷ 0,51 adalah ....', a: 'Sekitar 2.000. Bulatkan 24,8% menjadi 1/4, 3.980 menjadi 4.000, dan 0,51 menjadi 1/2. Jadi, 4.000 ÷ 4 = 1.000, lalu 1.000 × 2 = 2.000.' }
};

M['num-setara'] = {
  inti: 'Soal ini meminta operasi lain yang hasilnya sama. Kuncinya: pada perkalian, satu angka dikali dan angka lain dibagi dengan bilangan yang sama. Pada pembagian, keduanya dikali atau dibagi bersama.',
  isi: [
    ['Bentuk pertanyaannya', U('Operasi yang hasilnya sama dengan 24 × 35.', 'Pasangan yang kedua ruasnya sama.', 'Tanda yang tepat: &lt;, &gt;, atau =.', 'Semua hasilnya sama, <b>kecuali</b> satu.')],
    ['Aturan perkalian: satu dikali, satu dibagi', O('24 × 35', '= (24 ÷ 2) × (35 × 2)', '= 12 × 70 = 840')],
    ['Aturan pembagian: keduanya diperlakukan sama', O('630 ÷ 45', '= (630 ÷ 9) ÷ (45 ÷ 9)', '= 70 ÷ 5 = 14')],
    ['Mencoret dengan angka satuan', '<p>Kalikan angka satuannya saja. 24 × 35 berakhiran 0 karena 4 × 5 = 20. Opsi 23 × 37 berakhiran 1, jadi langsung dicoret. Bila akhirannya sama, baru periksa lebih jauh.</p>'],
    ['Mencoret dengan faktor', '<p>Hasil yang sama harus punya faktor yang sama. 24 × 35 memuat faktor 7. Opsi 32 × 26 tidak memuat faktor 7, jadi pasti salah.</p>' + T('Habis dibagi|Cirinya', '3|Jumlah angkanya habis dibagi 3', '4|Dua angka terakhir habis dibagi 4', '5|Berakhiran 0 atau 5', '9|Jumlah angkanya habis dibagi 9')],
    ['Membandingkan dua perkalian', '<p>Samakan dulu salah satu angkanya, lalu bandingkan angka yang lain.</p>' + O('36 × 65 dan 45 × 50', '36 × 65 = 2.340', '45 × 50 = 2.250', 'Jadi 36 × 65 lebih besar')],
    ['Soal pindah kemasan', '<p>Ada 24 kardus berisi 35 botol. Semua botol dipindahkan ke kardus berisi 40. Jumlah botolnya tetap, jadi ini soal hasil yang sama.</p>' + O('24 × 35 = 840', '840 ÷ 40 = 21')],
    ['Jebakan umum', U('Menambah satu angka dan mengurangi angka lain. 24 × 35 <b>tidak</b> sama dengan 26 × 33.', 'Memakai aturan perkalian pada pembagian.', 'Tidak membaca kata <i>kecuali</i>.')],
    ['Langkah mengerjakan', '<ol><li>Tentukan operasinya: kali atau bagi.</li><li>Coret opsi lewat angka satuan.</li><li>Coret lagi lewat faktor 3, 7, atau 9.</li><li>Hitung persis hanya opsi yang tersisa.</li></ol>']
  ],
  hafal: ['Kali: satu dikali, satu dibagi.', 'Bagi: keduanya dikali atau dibagi bersama.', 'Periksa angka satuan sebelum menghitung.', 'Tambah-kurang tidak menjaga hasil kali.'],
  contoh: { q: 'Operasi yang hasilnya sama dengan 45 × 28 adalah .... (18 × 70, 48 × 25, atau 35 × 38)', a: '18 × 70. Hitung 45 × 28 = 1.260 dan 18 × 70 = 1.260. Opsi 48 × 25 = 1.200 dan 35 × 38 = 1.330, jadi keduanya tidak sama.' }
};
})();
