/* Materi TIU: Perbandingan Kuantitatif (format: lihat assets/belajar.js). */
(function () {
  var T = SKD.mT, U = SKD.mU, O = SKD.mO, M = SKD.bab;

M['kuan-nilai'] = {
  inti: 'Soal ini hanya menanyakan mana yang lebih besar, bukan nilai pastinya. Hitung secukupnya sampai hubungannya jelas, lalu berhenti.',
  isi: [
    ['Empat kemungkinan jawaban', T('Hasil|Kapan dipilih', 'P > Q|P selalu lebih besar', 'P < Q|P selalu lebih kecil', 'P = Q|Keduanya selalu sama', 'Tidak dapat ditentukan|Ada lebih dari satu kemungkinan hasil') + '<p>Bila P dan Q hanya berisi angka tanpa variabel, nilainya pasti. Jadi, "tidak dapat ditentukan" bisa langsung dicoret.</p>'],
    ['Membandingkan pecahan', '<p>Kalikan silang: pembilang kiri × penyebut kanan, lalu pembilang kanan × penyebut kiri.</p>' + O('{5|8} dan {7|11}', '5 × 11 = 55 dan 7 × 8 = 56', '55 < 56, jadi {5|8} < {7|11}')],
    ['Bandingkan dengan patokan', U('Dengan 1/2: 7/15 kurang dari 1/2, sedangkan 8/15 lebih dari 1/2.', 'Dengan 1: 11/12 kurang 1/12 dan 8/9 kurang 1/9. Kekurangan 1/12 lebih kecil, jadi 11/12 lebih besar.')],
    ['Coret bagian yang sama', '<p>Bagian yang sama di P dan Q boleh dihapus dari keduanya.</p>' + O('P = 48 × 25 dan Q = 24 × 52', 'Q = 24 × 52 = 48 × 26', 'Bandingkan 25 dan 26 saja: P < Q')],
    ['Persen yang ditukar', '<p>35% dari 80 sama dengan 80% dari 35. Bila bentuknya bertukar seperti ini, jawabannya P = Q tanpa dihitung.</p>'],
    ['Akar dan pangkat', '<p>Untuk bilangan positif, kuadratkan keduanya. Urutannya tidak berubah.</p>' + O('P = 3√5 dan Q = 2√11', 'P² = 9 × 5 = 45', 'Q² = 4 × 11 = 44', 'P > Q')],
    ['Hasil kali dengan jumlah sama', '<p>Bila jumlah dua bilangan sama, hasil kalinya lebih besar pada pasangan yang lebih berdekatan. Jadi, 49 × 51 lebih besar daripada 45 × 55.</p>' + O('49 × 51 = 2.500 − 1 = 2.499', '45 × 55 = 2.500 − 25 = 2.475')],
    ['Jebakan umum', U('Satuan berbeda: ubah dulu, misalnya 1,5 jam = 90 menit.', 'Menghitung penuh padahal cukup membandingkan sisanya.', 'Tertukar antara P dan Q saat memilih jawaban.')]
  ],
  hafal: ['Tanpa variabel → pasti dapat ditentukan.', 'Pecahan → kali silang.', 'Bagian yang sama dicoret.', 'Akar positif → bandingkan kuadratnya.'],
  contoh: { q: 'P = 3/7 dan Q = 0,42. Mana yang lebih besar?', a: O('Q = {42|100} = {21|50}', 'Kali silang: 3 × 50 = 150 dan 21 × 7 = 147', '150 > 147, jadi P > Q') }
};

M['kuan-variabel'] = {
  inti: 'Bila ada variabel, tanyakan dulu: nilai apa saja yang boleh? Jawaban baru pasti jika hubungannya sama untuk semua nilai yang diizinkan.',
  isi: [
    ['Enam bilangan uji', '<p>Uji jenis bilangan yang sifatnya berbeda, selama diizinkan soal.</p>' + T('Uji|Alasannya', '0|Membuat perkalian bernilai nol', '1|Kuadratnya sama dengan dirinya', 'Pecahan, misalnya 1/2|Kuadratnya lebih kecil', 'Bilangan besar, misalnya 10|Kuadratnya jauh lebih besar', '−1|Kuadratnya positif', '−1/2|Kuadratnya positif, kubiknya negatif')],
    ['Satu contoh berbeda sudah cukup', O('P = x² dan Q = x, dengan x > 0', 'x = 2: P = 4, Q = 2, jadi P > Q', 'x = {1|2}: P = {1|4}, Q = {1|2}, jadi P < Q', 'Hasil berbeda: tidak dapat ditentukan')],
    ['Hitung selisih P − Q', '<p>Cara ini sering menghilangkan variabelnya.</p>' + O('P = 2x + 1 dan Q = 2x + 5', 'P − Q = −4', 'Selalu negatif, jadi P < Q untuk semua x')],
    ['Persamaan kuadrat punya dua jawaban', '<p>x² = 36 berarti x = 6 atau x = −6. Sebaliknya, √36 hanya bernilai 6. Pada (x − 3)(x + 5) = 0, nilai x adalah 3 atau −5.</p>'],
    ['Syarat yang mengubah jawaban', T('Syarat|Dampaknya', 'x positif|Nilai negatif dan nol dicoret', 'x bilangan bulat|Pecahan dicoret', 'x > 1|x² pasti lebih besar daripada x', '0 < x < 1|x² pasti lebih kecil daripada x', 'x < 0|x² pasti lebih besar daripada x')],
    ['Mengalikan pertidaksamaan', '<p>Bila kedua ruas dikali atau dibagi bilangan <b>negatif</b>, tandanya berbalik.</p>' + O('−2x > 6', 'x < −3')],
    ['Diketahui rentang nilai', O('2 < x < 5 dan 1 < y < 3', 'x + y terletak antara 3 dan 8', 'x − y: terkecil mendekati 2 − 3 = −1', 'x − y: terbesar mendekati 5 − 1 = 4') + '<p>Karena x − y bisa negatif atau positif, x belum tentu lebih besar daripada y.</p>'],
    ['Langkah mengerjakan', '<ol><li>Tandai syarat variabelnya.</li><li>Coba selisih P − Q.</li><li>Bila masih ada variabel, uji dua sampai tiga bilangan yang berbeda sifat.</li><li>Hasil berbeda berarti tidak dapat ditentukan. Bila selalu sama, cari alasannya.</li></ol>']
  ],
  hafal: ['x² = a punya dua jawaban, √a hanya satu.', 'Uji 0, 1, pecahan, dan negatif.', 'Hasil uji berbeda → tidak dapat ditentukan.', 'Kali bilangan negatif → tanda berbalik.'],
  contoh: { q: 'x² = 49 dan y = 7. P = x, Q = y. Bagaimana hubungan P dan Q?', a: 'Tidak dapat ditentukan. Nilai x bisa 7 (P = Q) atau −7 (P < Q). Bila soal menambahkan syarat x positif, jawabannya menjadi P = Q.' }
};

M['kuan-bangun'] = {
  inti: 'Soal bangun datar membandingkan keliling, luas, atau sisi. Tulis rumusnya, masukkan ukurannya, dan bandingkan bagian yang berbeda saja.',
  isi: [
    ['Rumus yang dipakai', T('Bangun|Luas|Keliling', 'Persegi|s²|4s', 'Persegi panjang|p × l|2(p + l)', 'Segitiga|½ × alas × tinggi|jumlah tiga sisi', 'Jajar genjang|alas × tinggi|2(a + b)', 'Trapesium|½ × jumlah sisi sejajar × tinggi|jumlah empat sisi', 'Belah ketupat|½ × d₁ × d₂|4s', 'Lingkaran|πr²|2πr atau πd')],
    ['Pythagoras', '<p>Pada segitiga siku-siku, sisi miring² = jumlah kuadrat dua sisi lainnya. Hafalkan pasangan berikut beserta kelipatannya.</p>' + T('Pasangan|Kelipatan', '3, 4, 5|6, 8, 10 dan 9, 12, 15', '5, 12, 13|10, 24, 26', '8, 15, 17|16, 30, 34', '7, 24, 25|14, 48, 50')],
    ['Pengaruh perubahan ukuran', T('Perubahan|Keliling|Luas', 'Semua sisi dikali 2|dikali 2|dikali 4', 'Semua sisi dikali 3|dikali 3|dikali 9', 'Jari-jari naik 10%|naik 10%|naik 21%') + O('Panjang naik 20%, lebar turun 20%', '1,2 × 0,8 = 0,96', 'Luasnya turun 4%')],
    ['Keliling sama, luas berbeda', '<p>Pada keliling yang sama, persegi punya luas terbesar di antara persegi panjang. Lingkaran punya luas terbesar di antara semua bangun datar.</p>' + O('Keliling 24: persegi 6 × 6 = 36', 'Keliling 24: persegi panjang 8 × 4 = 32')],
    ['Lingkaran', '<p>Pakai π = 22/7 bila jari-jarinya kelipatan 7. Bila kedua kuantitas memuat π, coret π.</p>' + O('r = 14: luas = {22|7} × 14 × 14', '= 22 × 2 × 14 = 616')],
    ['Sudut', U('Jumlah sudut segitiga 180° dan segi empat 360°.', 'Segi n: (n − 2) × 180°. Segi enam: 4 × 180° = 720°.', 'Segitiga sama sisi: tiap sudut 60°.')],
    ['Syarat segitiga', '<p>Jumlah dua sisi harus lebih besar daripada sisi ketiga. Bila dua sisi segitiga sama kaki 4 cm dan 7 cm, sisi ketiganya bisa 4 atau 7, sehingga kelilingnya 15 atau 18 cm.</p>'],
    ['Jebakan umum', U('Satuan luas: 1 m² = 10.000 cm², bukan 100 cm².', 'Memakai diameter sebagai jari-jari.', 'Memakai sisi miring sebagai tinggi.', 'Percaya pada gambar, padahal ukurannya tidak disebut.')]
  ],
  hafal: ['Sisi dikali k → luas dikali k².', 'Keliling sama → persegi lebih luas daripada persegi panjang.', '3-4-5, 5-12-13, 8-15-17, 7-24-25.', '1 m² = 10.000 cm².'],
  contoh: { q: 'P = luas persegi dengan keliling 40 cm. Q = luas persegi panjang 12 cm × 8 cm. Bagaimana hubungannya?', a: O('Sisi persegi: 40 ÷ 4 = 10', 'P = 10 × 10 = 100', 'Q = 12 × 8 = 96', 'P > Q') + '<p>Keliling keduanya sama-sama 40 cm, jadi persegi pasti lebih luas.</p>' }
};
})();
