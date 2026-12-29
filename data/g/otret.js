/* Otretan 22 misi hitungan TIU. Format baris dijelaskan di assets/game/otret.js. Periksa: node ../alat-soal/game/cek-otret.js */
{
const O = GM.otret, KECIL = 'P < Q', BESAR = 'P > Q', SAMA = 'P = Q', TAK = 'Tidak dapat ditentukan';

/* ---------- Bank Angka ---------- */
O('num-campuran', {
  p: '37,5% × 264 + 0,75 × 148', soal: 'Hitung 37,5% × 264 + 0,75 × 148.',
  langkah: [
    ['Ubah ke pecahan', '37,5% = 3/8 | 0,75 = 3/4', '> Hafalkan: 12,5% = 1/8. Jadi 37,5% = 3 × 1/8.'],
    ['Bagi dulu, baru kali', '[3 × ~264^33~]/[~8^1~] = 3 × 33 = 99', '> Coret 264 dan 8, karena sama-sama dibagi 8.', 'bagi 264 8'],
    ['Kerjakan bagian kedua', '[3 × ~148^37~]/[~4^1~] = 3 × 37 = 111', 'bagi 148 4'],
    ['Jumlahkan', '99 + 111 = *210*']],
  latih: { p: '62,5% × 344 − 0,25 × 180', soal: 'Hitung 62,5% × 344 − 0,25 × 180.', o: ['170', '260', '215', '160'], s: '62,5% = 5/8 dan 0,25 = 1/4. Bagi dulu, baru kali.', langkah: [
    ['Ubah ke pecahan', '62,5% = 5/8 | 0,25 = 1/4'],
    ['Bagi dulu, baru kali', '[5 × ~344^43~]/[~8^1~] = 5 × 43 = 215', 'bagi 344 8', '180/4 = 45'],
    ['Kurangkan', '215 − 45 = *170*']] },
  jawab: [['0,5 = 1/2', '8 × 1/2 = 8/2 = 4', '12 + 4 = *16*'], ['62,5% = 5/8 | 0,2 = 1/5', '[5 × ~240^30~]/[~8^1~] = 5 × 30 = 150', '150/5 = 30', '150 + 30 = *180*'], ['0,5 = 1/2 = 2/4', '3/4 + 2/4 = 5/4', '> Bagi pecahan: balik pecahan kedua, lalu kali.', '5/4 ÷ 1/4 = [5]/[~4~] × [~4~]/[1] = *5*']]
});
O('num-pangkat', {
  p: '√1.764 = ?', soal: 'Hitung √1.764.',
  langkah: [
    ['Bagi dengan bilangan prima', 'prima 1764', '> Mulai dari 2. Kalau tidak bisa, naik ke 3, 5, 7, dan seterusnya.'],
    ['Buat pasangan kembar', '1.764 = (2 × 2) × (3 × 3) × (7 × 7)'],
    ['Tiap pasangan keluar satu', '√1.764 = 2 × 3 × 7 = *42*'],
    ['Cek dengan perkalian', 'kali 42 42']],
  latih: { p: '√1.296 = ?', soal: 'Hitung √1.296.', o: ['36', '34', '46', '324'], s: 'Bagi 1.296 dengan 2 terus sampai tidak bisa, lalu dengan 3. Buat pasangan kembar.', langkah: [
    ['Bagi dengan bilangan prima', 'prima 1296'],
    ['Buat pasangan kembar', '1.296 = (2 × 2) × (2 × 2) × (3 × 3) × (3 × 3)'],
    ['Tiap pasangan keluar satu', '√1.296 = 2 × 2 × 3 × 3 = *36*']] },
  jawab: [['prima 144', '144 = (2 × 2) × (2 × 2) × (3 × 3)', '√144 = 2 × 2 × 3 = *12*'], ['65 − 35 = 30 | 65 + 35 = 100', '30 × 100 = *3.000*'], ['prima 72', '72 = (2 × 2) × (3 × 3) × 2', '> Pasangan 2 dan pasangan 3 keluar. Angka 2 yang sendirian tetap di dalam.', '√72 = 2 × 3 × √2 = *6√2*']]
});
O('num-persen', {
  p: '36% dari 225', soal: 'Hitung 36% dari 225.',
  langkah: [
    ['Tulis sebagai pecahan per 100', '36% × 225 = [36 × 225]/[100]'],
    ['Coret 225 dan 100', '[36 × ~225^9~]/[~100^4~] = [36 × 9]/[4]', '> Keduanya dibagi 25: 225 ÷ 25 = 9 dan 100 ÷ 25 = 4.'],
    ['Coret 36 dan 4', '[~36^9~ × 9]/[~4^1~] = 9 × 9 = *81*', '> Keduanya dibagi 4. Angkanya jadi kecil dan mudah dikali.']],
  latih: { p: '48% dari 175', soal: 'Hitung 48% dari 175.', o: ['84', '72', '96', '80'], s: 'Tulis 48 × 175 per 100. Lalu bagi 175 dan 100 dengan 25.', langkah: [
    ['Tulis sebagai pecahan per 100', '48% × 175 = [48 × 175]/[100]'],
    ['Coret 175 dan 100', '[48 × ~175^7~]/[~100^4~] = [48 × 7]/[4]', '> Keduanya dibagi 25.'],
    ['Coret 48 dan 4', '[~48^12~ × 7]/[~4^1~] = 12 × 7 = *84*']] },
  jawab: [['28% × 50 = [28 × ~50^1~]/[~100^2~]', '= 28/2 = *14*'], ['> Naik 20% berarti menjadi 120%.', '120% = 6/5', '[6 × ~200^40~]/[~5^1~] = 6 × 40 = 240', '> Turun 20% berarti tersisa 80%.', '80% = 4/5', '[4 × ~240^48~]/[~5^1~] = 4 × 48 = *192*'], ['15% = 15/100 = 3/20', '> 3/20 bagian adalah 24. Cari 1/20 dulu.', '24/3 = 8', '8 × 20 = *160*']]
});
O('num-taksir', {
  p: '19,8% × 502 + 3.987 ÷ 7,9', soal: 'Taksir 19,8% × 502 + 3.987 ÷ 7,9.',
  langkah: [
    ['Bulatkan ke angka terdekat', '> 19,8% jadi 20%, 502 jadi 500, 3.987 jadi 4.000, 7,9 jadi 8.', '20% × 500 + 4.000 ÷ 8'],
    ['Persen jadi pecahan', '20% = 1/5', '[~500^100~]/[~5^1~] = 100'],
    ['Kerjakan pembagian', '4.000 ÷ 8 = 500'],
    ['Jumlahkan', '100 + 500 = *600*', '> Pilih opsi yang paling dekat dengan 600.']],
  latih: { p: '33,2% × 897 + 41 × 4,9', soal: 'Taksir 33,2% × 897 + 41 × 4,9.', o: ['500', '320', '700', '1.100'], s: '33,2% hampir 1/3. Bulatkan 897 jadi 900, 41 jadi 40, dan 4,9 jadi 5.', langkah: [
    ['Bulatkan ke angka terdekat', '> 33,2% jadi 1/3, 897 jadi 900, 41 jadi 40, 4,9 jadi 5.'],
    ['Hitung tiap bagian', '[~900^300~]/[~3^1~] = 300', '40 × 5 = 200'],
    ['Jumlahkan', '300 + 200 = *500*']] },
  jawab: [['> 24,9% jadi 1/4, 804 jadi 800.', '[~800^200~]/[~4^1~] = *200*'], ['> 5.982 jadi 6.000, 29,7 jadi 30, 151 jadi 150.', '6.000 ÷ 30 = 200', '200 + 150 = *350*'], ['7 < 7,1 | 3 < 3,1', '> Kedua angka diperkecil, jadi 21 terlalu kecil.', '7,1 × 3,1 = 22,01', '*Lebih dari 21*']]
});
O('num-setara', {
  p: '15 × 36', soal: 'Ubah 15 × 36 ke bentuk yang lebih mudah.',
  langkah: [
    ['Satu dikali, satu dibagi', '15 × 2 = 30 | 36 ÷ 2 = 18', '> Dikali 2 lalu dibagi 2, jadi nilainya tidak berubah.'],
    ['Tulis bentuk barunya', '15 × 36 = 30 × 18'],
    ['Hitung', '30 × 18 = *540*']],
  latih: { p: '35 × 48', soal: 'Bentuk mana yang sama dengan 35 × 48?', o: ['70 × 24', '70 × 96', '35 × 24', '17,5 × 24'], s: '35 dikali 2, jadi 48 harus dibagi 2.', langkah: [
    ['Satu dikali, satu dibagi', '35 × 2 = 70 | 48 ÷ 2 = 24'],
    ['Tulis bentuk barunya', '35 × 48 = 70 × 24', '*70 × 24*'],
    ['Cek hasilnya', '70 × 24 = 1.680 | 35 × 48 = 1.680']] },
  jawab: [['12,5 × 8 = 100 | 64 ÷ 8 = 8', '12,5 × 64 = 100 × 8', '*100 × 8*'], ['0,36 × 100 = 36 | 0,09 × 100 = 9', '0,36 ÷ 0,09 = 36 ÷ 9', '*36 ÷ 9*'], ['99 = 100 − 1', '37 × 99 = 37 × 100 − 37', '*37 × 100 − 37*']]
});
O('num-statistik', {
  p: '6 7 8 9|3_orang 5_orang 8_orang 4_orang', soal: 'Nilai 6 didapat 3 orang, nilai 7 didapat 5 orang, nilai 8 didapat 8 orang, dan nilai 9 didapat 4 orang. Berapa rata-ratanya?',
  langkah: [
    ['Buat tabel, tambah kolom kali', 'tabel Nilai & Orang & Nilai × orang ; 6 & 3 & 18 ; 7 & 5 & 35 ; 8 & 8 & 64 ; 9 & 4 & 36'],
    ['Jumlahkan kolom orang dan kolom kali', '3 + 5 + 8 + 4 = 20', 'jumlah 18 35 64 36'],
    ['Bagi', '153/20 = [153 × 5]/[20 × 5] = 765/100', '= *7,65*', '> Jadikan penyebutnya 100, lalu koma tinggal digeser dua angka.']],
  latih: { p: '5 6 8|4_orang 6_orang 10_orang', soal: 'Nilai 5 didapat 4 orang, nilai 6 didapat 6 orang, dan nilai 8 didapat 10 orang. Berapa rata-ratanya?', o: ['6,8', '6,3', '7', '6,5'], s: 'Kalikan tiap nilai dengan banyak orangnya. Jangan hanya merata-rata 5, 6, dan 8.', langkah: [
    ['Buat tabel', 'tabel Nilai & Orang & Nilai × orang ; 5 & 4 & 20 ; 6 & 6 & 36 ; 8 & 10 & 80'],
    ['Jumlahkan', '4 + 6 + 10 = 20 | 20 + 36 + 80 = 136'],
    ['Bagi', '136/20 = 68/10 = *6,8*']] },
  jawab: [['tabel Urut & 3 & 3 & 5 & 6 & 8 & 10 ; Coret tepi & ~3~ & ~3~ & 5 & 6 & ~8~ & ~10~', '> Coret satu dari kiri dan satu dari kanan sampai tersisa dua.', '[5 + 6]/[2] = 11/2 = *5,5*'], ['tabel Nilai & Orang ; 6 & 2 ; *7* & 5 ; 8 & 4 ; 9 & 1', '> Orang terbanyak adalah 5, yaitu pada nilai 7.'], ['3 × 80 = 240', '70 + 80 = 150', '240 − 150 = *90*']]
});
O('num-bilangan', {
  p: 'FPB dan KPK|84 120', soal: 'Cari FPB dan KPK dari 84 dan 120.',
  langkah: [
    ['Bagi dengan bilangan prima', 'prima 84 | prima 120'],
    ['Tulis berjajar', '84 = 2 × 2 × 3 × 7', '120 = 2 × 2 × 2 × 3 × 5'],
    ['FPB: ambil yang ada di keduanya', '2 × 2 × 3 = *12*'],
    ['KPK: FPB dikali semua sisanya', '> Sisa dari 84 adalah 7. Sisa dari 120 adalah 2 dan 5.', '12 × 7 × 2 × 5 = 84 × 10 = *840*']],
  latih: { p: 'KPK dari 45 dan 60', soal: 'Berapa KPK dari 45 dan 60?', o: ['180', '15', '90', '2.700'], s: 'Bongkar keduanya menjadi faktor prima. Ambil yang sama satu kali, lalu kalikan sisanya.', langkah: [
    ['Bagi dengan bilangan prima', 'prima 45 | prima 60'],
    ['Cari yang sama', '45 = 3 × 3 × 5', '60 = 2 × 2 × 3 × 5', '3 × 5 = 15'],
    ['Kalikan dengan sisanya', '> Sisa dari 45 adalah 3. Sisa dari 60 adalah 2 dan 2.', '15 × 3 × 2 × 2 = *180*']] },
  jawab: [['prima 16 | prima 20', '> Yang sama: 2 dan 2. Sisa dari 16 adalah 2 dan 2. Sisa dari 20 adalah 5.', '2 × 2 × 2 × 2 × 5 = *80*'], ['> FPB × KPK = bilangan 1 × bilangan 2', '[~6^1~ × 60]/[~12^2~] = 60/2 = *30*'], ['9 = 3 × 3 | 15 = 3 × 5 | 21 = 3 × 7', '> Ketiganya punya faktor lain, jadi bukan prima. Sisanya 7 dan 11.', '5 − 3 = *2*']]
});
O('kuan-nilai', {
  p: 'P = b:7/12|Q = g:11/18', soal: 'P = 7/12 dan Q = 11/18. Mana yang lebih besar?',
  langkah: [
    ['Cari KPK kedua penyebut', 'prima 12 18', '2 × 2 × 3 × 3 = 36'],
    ['Samakan penyebutnya', '7/12 = [7 × 3]/[12 × 3] = 21/36', '11/18 = [11 × 2]/[18 × 2] = 22/36'],
    ['Bandingkan pembilangnya', '21 < 22', '*P < Q*'],
    ['Cek cepat dengan kali silang', '7 × 18 = 126 | 11 × 12 = 132', '126 < 132']],
  latih: { p: 'P = b:7/8|Q = g:13/15', soal: 'P = 7/8 dan Q = 13/15. Hubungan P dan Q?', o: [BESAR, KECIL, SAMA, TAK], s: 'Kali silang: 7 × 15 untuk P dan 13 × 8 untuk Q.', langkah: [
    ['Kali silang', '7 × 15 = 105 | 13 × 8 = 104', '> Hasil kiri milik P, hasil kanan milik Q.'],
    ['Bandingkan', '105 > 104', '*P > Q*']] },
  jawab: [['0,375 = 375/1.000', '= [~375^3~]/[~1.000^8~] = 3/8', '> 375 dan 1.000 sama-sama dibagi 125.', '*P = Q*'], ['4 × 11 = 44 | 5 × 9 = 45', '44 < 45', '*P < Q*'], ['(51 − 49) × (51 + 49) = 2 × 100 = 200', 'kali 14 14', '200 > 196', '*P > Q*']]
});
O('kuan-variabel', {
  p: '2x + 3y = 26|x − y = 3', soal: '2x + 3y = 26 dan x − y = 3. Bandingkan P = x dan Q = 2y.', n: { x: 7, y: 4 },
  langkah: [
    ['Sendirikan x', 'x − y = 3', 'x = y + 3'],
    ['Ganti x di persamaan pertama', '2 × (y + 3) + 3y = 26', '2y + 6 + 3y = 26'],
    ['Pindahkan angka biasa ke kanan', '5y = 26 − 6 = 20', 'y = 20/5 = 4'],
    ['Cari x, lalu bandingkan', 'x = 4 + 3 = 7 | 2y = 2 × 4 = 8', '7 < 8', '*P < Q*']],
  latih: { p: '3x + y = 19|x + y = 9', soal: '3x + y = 19 dan x + y = 9. Bandingkan P = x dan Q = y.', n: { x: 5, y: 4 }, o: [BESAR, KECIL, SAMA, TAK], s: 'Kurangkan kedua persamaan. Huruf y akan hilang.', langkah: [
    ['Kurangkan supaya y hilang', '(3x + y) − (x + y) = 19 − 9', '2x = 10', 'x = 10/2 = 5'],
    ['Cari y', 'y = 9 − 5 = 4'],
    ['Bandingkan', '5 > 4', '*P > Q*']] },
  jawab: [['4 × 4 × 4 = 64', '(−4) × (−4) × (−4) = −64', '> Hanya 4 yang cocok, jadi P = 4 dan Q = 4.', '*P = Q*'], ['7 × 7 = 49 | (−7) × (−7) = 49', '7 < 8 | −7 < 8', '> Kedua kemungkinan sama-sama lebih kecil.', '*P < Q*'], ['tabel a & a² & Hubungan ; 2 & 4 & P > Q ; 1/2 & 1/4 & P < Q', '1/2 × 1/2 = 1/4', '*Tidak dapat ditentukan*']]
});
O('kuan-bangun', {
  p: 'P = segitiga b:15 , b:24|Q = kotak g:14 × g:12', soal: 'P = luas segitiga dengan alas 15 dan tinggi 24. Q = luas persegi panjang 14 × 12. Bandingkan.',
  langkah: [
    ['Tulis rumus segitiga, lalu coret', '1/2 × 15 × 24 = [15 × ~24^12~]/[~2^1~] = 15 × 12', '> Bagi yang genap dengan 2.'],
    ['Kalikan', 'kali 15 12 | kali 14 12'],
    ['Bandingkan', '180 > 168', '*P > Q*']],
  latih: { p: 'P = lingkaran b:r_=_14|Q = persegi g:25', soal: 'P = luas lingkaran berjari-jari 14 (π = 22/7). Q = luas persegi bersisi 25. Hubungan P dan Q?', o: [KECIL, BESAR, SAMA, TAK], s: 'Luas lingkaran = 22/7 × 14 × 14. Coret 14 dengan 7.', langkah: [
    ['Tulis rumus lingkaran, lalu coret', '22/7 × 14 × 14 = [22 × ~14^2~ × 14]/[~7^1~] = 44 × 14'],
    ['Kalikan', 'kali 44 14 | kali 25 25'],
    ['Bandingkan', '616 < 625', '*P < Q*']] },
  jawab: [['1/2 × 10 × 8 = [~10^5~ × 8]/[~2^1~] = 5 × 8 = 40', '8 × 5 = 40', '*P = Q*'], ['22/7 × 7 × 7 = [22 × ~7^1~ × 7]/[~7^1~] = 22 × 7 = 154', '12 × 12 = 144', '154 > 144', '*P > Q*'], ['> Coba keliling 20, jadi panjang + lebar = 10.', 'tabel Panjang & Lebar & Luas ; 5 & 5 & 25 ; 6 & 4 & 24 ; 9 & 1 & 9', '> Persegi paling luas.', '*P > Q*']]
});

/* ---------- Stasiun Deret ---------- */
O('der-aritm', {
  p: '3 5 10 18 29 ?', soal: 'Lanjutkan deret 3, 5, 10, 18, 29, …',
  langkah: [
    ['Tulis deret, beri jarak yang longgar', 'deret 3 5 10 18 29 ?'],
    ['Tulis selisih di bawahnya', 'deret 3 5 10 18 29 ? ; +2 +5 +8 +11'],
    ['Belum tetap? Cari selisihnya lagi', 'deret 3 5 10 18 29 ? ; +2 +5 +8 +11 ; +3 +3 +3'],
    ['Naik lagi dari bawah ke atas', '11 + 3 = 14', '29 + 14 = *43*']],
  latih: { p: '5 9 15 23 33 ?', soal: 'Lanjutkan deret 5, 9, 15, 23, 33, …', o: ['45', '43', '44', '47'], s: 'Tulis selisihnya: +4, +6, +8, +10. Apa selisih berikutnya?', langkah: [
    ['Tulis dua baris selisih', 'deret 5 9 15 23 33 ? ; +4 +6 +8 +10 ; +2 +2 +2'],
    ['Naik dari bawah', '10 + 2 = 12', '33 + 12 = *45*']] },
  jawab: [['deret 85 78 71 64 57 ; −7 −7 −7 −7', '64 − 7 = *57*'], ['deret 3 4 7 12 19 28 ; +1 +3 +5 +7 +9 ; +2 +2 +2 +2', '19 + 9 = *28*'], ['deret 50 49 46 41 34 25 ; −1 −3 −5 −7 −9', '41 − 7 = *34*']]
});
O('der-kali', {
  p: '4 9 20 43 90 ?', soal: 'Lanjutkan deret 4, 9, 20, 43, 90, …',
  langkah: [
    ['Tebak pengalinya dari suku besar', '> 90 kira-kira 2 kali 43. Jadi coba kali 2.', '43 × 2 = 86 | 90 − 86 = 4'],
    ['Uji semua suku dalam tabel', 'tabel Suku & × 2 & Kurangnya & Berikutnya ; 4 & 8 & +1 & 9 ; 9 & 18 & +2 & 20 ; 20 & 40 & +3 & 43 ; 43 & 86 & +4 & 90'],
    ['Pakai polanya', '> Tambahannya 1, 2, 3, 4. Berikutnya 5.', '90 × 2 + 5 = 180 + 5 = *185*']],
  latih: { p: '3 8 23 68 ?', soal: 'Lanjutkan deret 3, 8, 23, 68, …', o: ['203', '204', '113', '201'], s: '68 kira-kira 3 kali 23. Hitung 23 × 3, lalu lihat selisihnya.', langkah: [
    ['Tebak pengalinya', '23 × 3 = 69 | 69 − 68 = 1', '> Kali 3, lalu kurang 1.'],
    ['Uji suku lain', '3 × 3 − 1 = 8 | 8 × 3 − 1 = 23'],
    ['Pakai polanya', '68 × 3 − 1 = 204 − 1 = *203*']] },
  jawab: [['15/5 = 3 | 45/15 = 3 | 135/45 = 3', 'kali 135 3', '135 × 3 = *405*'], ['4 × 3 − 2 = 10 | 10 × 3 − 2 = 28', '28 × 3 − 2 = 82', '82 × 3 − 2 = 246 − 2 = *244*'], ['deret 480 240 80 20 4 ; ÷2 ÷3 ÷4 ÷5', '20/5 = *4*']]
});
O('der-fibo', {
  p: '4 7 12 20 33 ?', soal: 'Lanjutkan deret 4, 7, 12, 20, 33, …',
  langkah: [
    ['Jumlahkan dua suku, bandingkan', '4 + 7 = 11', '> Suku ketiga 12, jadi lebih 1.'],
    ['Uji di suku berikutnya', '7 + 12 + 1 = 20 | 12 + 20 + 1 = 33', '> Cocok. Polanya: dua suku dijumlah, lalu tambah 1.'],
    ['Pakai polanya', '20 + 33 + 1 = 53 + 1 = *54*']],
  latih: { p: '2 5 9 16 27 ?', soal: 'Lanjutkan deret 2, 5, 9, 16, 27, …', o: ['45', '43', '44', '38'], s: '2 + 5 = 7, tetapi suku ketiganya 9. Berapa tambahannya?', langkah: [
    ['Jumlahkan dua suku, bandingkan', '2 + 5 = 7 | 9 − 7 = 2'],
    ['Uji', '5 + 9 + 2 = 16 | 9 + 16 + 2 = 27'],
    ['Pakai polanya', '16 + 27 + 2 = 43 + 2 = *45*']] },
  jawab: [['5 + 8 = 13 | 8 + 13 = 21 | 13 + 21 = 34', '21 + 34 = *55*'], ['1 + 3 + 1 = 5 | 3 + 5 + 1 = 9', '5 + 9 + 1 = 15', '9 + 15 + 1 = *25*'], ['50 − 31 = 19 | 31 − 19 = 12', '19 − 12 = *7*']]
});
O('der-lompat', {
  p: '6 40 9 36 14 31 21 ?', soal: 'Lanjutkan deret 6, 40, 9, 36, 14, 31, 21, …',
  langkah: [
    ['Tulis dalam dua baris', 'tabel Ganjil & 6 & 9 & 14 & 21 ; Genap & 40 & 36 & 31 & ?', '> Tulis zig-zag: atas, bawah, atas, bawah.'],
    ['Cari selisih baris genap saja', 'deret 40 36 31 ? ; −4 −5', '> Tanda tanya ada di baris genap. Baris ganjil tidak perlu dihitung.'],
    ['Lanjutkan', '> Turunnya 4, 5, berikutnya 6.', '31 − 6 = *25*']],
  latih: { p: '2 60 6 55 18 50 54 ?', soal: 'Lanjutkan deret 2, 60, 6, 55, 18, 50, 54, …', o: ['45', '162', '49', '44'], s: 'Tulis dalam dua baris. Suku ke-8 ikut baris genap: 60, 55, 50.', langkah: [
    ['Tulis dalam dua baris', 'tabel Ganjil & 2 & 6 & 18 & 54 ; Genap & 60 & 55 & 50 & ?'],
    ['Lanjutkan baris genap', 'deret 60 55 50 ? ; −5 −5', '50 − 5 = *45*']] },
  jawab: [['tabel Ganjil & 7 & 10 & 13 & ? ; Genap & 50 & 45 & 40 & ', 'deret 7 10 13 16 ; +3 +3 +3', '13 + 3 = *16*'], ['tabel Ganjil & 1 & 3 & 9 & 27 ; Genap & 5 & 10 & 20 & ?', 'deret 5 10 20 40 ; ×2 ×2 ×2', '20 × 2 = *40*']]
});
O('der-vert', {
  p: '3 10 29 66 ?', soal: 'Lanjutkan deret ke bawah: 3, 10, 29, 66, …',
  langkah: [
    ['Tulis kuadrat dan kubik di pinggir kertas', 'tabel n & n² & n³ ; 1 & 1 & 1 ; 2 & 4 & 8 ; 3 & 9 & 27 ; 4 & 16 & 64 ; 5 & 25 & 125'],
    ['Cari yang paling dekat', '29 − 27 = 2 | 66 − 64 = 2', '> Dekat dengan bilangan kubik, selalu lebih 2.'],
    ['Uji suku awal', '1 + 2 = 3 | 8 + 2 = 10'],
    ['Lanjutkan', '5 × 5 × 5 + 2 = 125 + 2 = *127*']],
  latih: { p: '2 6 12 20 30 ?', soal: 'Lanjutkan deret ke bawah: 2, 6, 12, 20, 30, …', o: ['42', '40', '44', '36'], s: 'Pecah menjadi perkalian dua bilangan berurutan: 2 = 1 × 2, 6 = 2 × 3.', langkah: [
    ['Pecah menjadi perkalian', '2 = 1 × 2 | 6 = 2 × 3 | 12 = 3 × 4', '20 = 4 × 5 | 30 = 5 × 6'],
    ['Lanjutkan', '6 × 7 = *42*'],
    ['Cek dengan selisih', 'deret 2 6 12 20 30 42 ; +4 +6 +8 +10 +12']] },
  jawab: [['12 = 3 × 4', '> 12 bukan prima. 13 hanya habis dibagi 1 dan 13.', '11 + 2 = *13*'], ['9 × 9 = 81 | 8 × 8 = 64 | 7 × 7 = 49', '6 × 6 = 36', '5 × 5 = *25*'], ['1 + 2 = 3 | 4 + 2 = 6 | 9 + 2 = 11', '16 + 2 = 18 | 25 + 2 = 27', '6 × 6 + 2 = 36 + 2 = *38*']]
});
O('der-tabel', {
  p: '8 3 y:35|12 4 y:64|9 6 r:?', soal: 'Baris 1: 8, 3, 35. Baris 2: 12, 4, 64. Baris 3: 9, 6, … Cari angka terakhirnya.',
  langkah: [
    ['Coba kali dulu, catat kurangnya', '8 × 3 = 24 | 35 − 24 = 11'],
    ['Cari asal 11 dari angka yang ada', '8 + 3 = 11', '> Tebakan: hasil kali ditambah hasil jumlah.'],
    ['Uji di baris kedua', '12 × 4 = 48 | 12 + 4 = 16', '48 + 16 = 64'],
    ['Pakai di baris ketiga', '9 × 6 = 54 | 9 + 6 = 15', '54 + 15 = *69*']],
  latih: { p: '4 5 y:21|6 2 y:38|7 3 r:?', soal: 'Baris 1: 4, 5, 21. Baris 2: 6, 2, 38. Baris 3: 7, 3, … Cari angka terakhirnya.', o: ['52', '21', '46', '58'], s: '38 dekat dengan 36, yaitu 6 × 6. Berapa kurangnya?', langkah: [
    ['Mulai dari baris yang hasilnya besar', '6 × 6 = 36 | 38 − 36 = 2', '> Tebakan: angka pertama dikuadratkan, lalu ditambah angka kedua.'],
    ['Uji di baris pertama', '4 × 4 + 5 = 16 + 5 = 21'],
    ['Pakai di baris ketiga', '7 × 7 + 3 = 49 + 3 = *52*']] },
  jawab: [['12 + 5 = 17 | 9 + 14 = 23', '20 − 8 = *12*'], ['(2 + 3) × 2 = 10 | (4 + 5) × 2 = 18', '(6 + 1) × 2 = 7 × 2 = *14*'], ['2 × 2 = 4 | 4 × 2 = 8', '5 × 2 = 10 | 10 × 2 = *20*']]
});
O('der-suken', {
  p: '7 11 15 …|n = 25', soal: 'Deret 7, 11, 15, … Cari suku ke-25 dan jumlah 25 suku pertama.',
  langkah: [
    ['Catat yang diketahui', 'a = 7 | b = 11 − 7 = 4 | n = 25'],
    ['Suku ke-25', '25 − 1 = 24', '7 + 24 × 4 = 7 + 96 = *103*'],
    ['Jumlah: (awal + akhir) × n ÷ 2', '[25 × (7 + 103)]/[2] = [25 × ~110^55~]/[~2^1~] = 25 × 55'],
    ['Kalikan bersusun', 'kali 55 25', '25 × 55 = *1.375*']],
  n: { a: 7, b: 4, n: 25 },
  latih: { p: '6 13 20 …|n = 18', soal: 'Deret 6, 13, 20, … Berapa jumlah 18 suku pertama?', o: ['1.179', '125', '2.358', '1.116'], s: 'Cari dulu suku ke-18: 6 + 17 × 7. Lalu (awal + akhir) × 18 ÷ 2.', langkah: [
    ['Cari suku ke-18', '13 − 6 = 7 | 18 − 1 = 17', '6 + 17 × 7 = 6 + 119 = 125'],
    ['Jumlahkan', '[~18^9~ × (6 + 125)]/[~2^1~] = 9 × 131'],
    ['Kalikan bersusun', 'kali 131 9', '9 × 131 = *1.179*']] },
  jawab: [['12 − 1 = 11 | 11 × 4 = 44', '100 − 44 = *56*'], ['> Dari suku ke-1 sampai ke-8 ada 7 kali lompatan ×2.', '2 × 2 × 2 × 2 × 2 × 2 × 2 = 128', 'kali 128 3', '3 × 128 = *384*'], ['[40 × (1 + 40)]/[2] = [~40^20~ × 41]/[~2^1~]', '20 × 41 = *820*']]
});

/* ---------- Pasar Kota ---------- */
O('cer-jadwal', {
  p: '8_hari 12_hari 15_hari|Rabu + ? = …', soal: 'Tiga petugas piket tiap 8, 12, dan 15 hari. Hari ini Rabu mereka piket bersama. Hari apa mereka bersama lagi?',
  langkah: [
    ['Bagi ketiganya sekaligus', 'prima 8 12 15', '> Kalau ada angka yang tidak habis dibagi, salin saja ke bawah.'],
    ['Kalikan angka di kiri', '2 × 2 × 2 × 3 × 5 = 8 × 15 = 120', '> KPK = 120 hari lagi.'],
    ['Bagi 7, ambil sisanya', 'bagi 120 7', '> Satu minggu 7 hari, jadi cukup lihat sisa.'],
    ['Maju sebanyak sisanya', '> Rabu maju 1 hari.', '*Kamis*']],
  latih: { p: '10_hari 12_hari|Jumat + ? = …', soal: 'Dua petugas piket tiap 10 dan 12 hari. Hari ini Jumat mereka piket bersama. Hari apa mereka bersama lagi?', o: ['Selasa', 'Senin', 'Jumat', 'Rabu'], s: 'Cari KPK 10 dan 12, bagi dengan 7, lalu maju sebanyak sisanya.', langkah: [
    ['Cari KPK', 'prima 10 12', '2 × 2 × 3 × 5 = 60'],
    ['Bagi 7, ambil sisanya', 'bagi 60 7'],
    ['Maju 4 hari dari Jumat', '> Sabtu, Minggu, Senin, Selasa.', '*Selasa*']] },
  jawab: [['prima 4 6', '2 × 2 × 3 = 12', 'bagi 12 7', '> Senin maju 5 hari: Selasa, Rabu, Kamis, Jumat, Sabtu.', '*Sabtu*'], ['prima 10 15 25', '2 × 3 × 5 × 5 = 150', '150 = 120 + 30', '> 120 menit = 2 jam. Jadi 06.00 maju 2 jam 30 menit.', '*08.30*']]
});
O('cer-jarak', {
  p: '84_km ÷ 72_km/jam', soal: 'Jarak 84 km ditempuh dengan kecepatan 72 km/jam. Berangkat pukul 09.00. Tiba pukul berapa?',
  langkah: [
    ['Waktu = jarak ÷ kecepatan', '[~84^7~]/[~72^6~] = 7/6', '> Keduanya dibagi 12. Satuannya jam.'],
    ['Pisahkan jam utuh dan sisanya', '7/6 = 6/6 + 1/6 = 1 + 1/6'],
    ['Ubah pecahan jam menjadi menit', '1/6 × 60 = 60/6 = 10', '> Jadi 1 jam 10 menit.'],
    ['Tambahkan ke jam berangkat', '> 09.00 maju 1 jam 10 menit.', '*10.10*']],
  latih: { p: '54_km/jam × 1_jam_20_menit', soal: 'Motor melaju 54 km/jam selama 1 jam 20 menit. Berapa jaraknya?', o: ['72 km', '64,8 km', '65 km', '81 km'], s: '20 menit = 20/60 = 1/3 jam. Jadi 1 jam 20 menit = 4/3 jam.', langkah: [
    ['Ubah waktu menjadi pecahan jam', '20/60 = 1/3', '1 + 1/3 = 3/3 + 1/3 = 4/3'],
    ['Jarak = kecepatan × waktu', '[~54^18~ × 4]/[~3^1~] = 18 × 4 = *72*']] },
  jawab: [['30/60 = 1/2', '2 + 1/2 = 4/2 + 1/2 = 5/2', '150 ÷ 5/2 = 150 × 2/5', '= [~150^30~ × 2]/[~5^1~] = 30 × 2 = *60*'], ['40/60 = 2/3', '[~90^30~ × 2]/[~3^1~] = 30 × 2 = *60*'], ['40 + 50 = 90', '180/90 = *2*']]
});
O('cer-umur', {
  p: '3 : 5|6_tahun_lagi → 2 : 3', soal: 'Umur Dina dan Roni berbanding 3 : 5. Enam tahun lagi menjadi 2 : 3. Berapa umur mereka sekarang?', n: { k: 6 },
  langkah: [
    ['Misalkan satu bagian = k', '> Dina = 3k dan Roni = 5k.', '> Enam tahun lagi: 3k + 6 dan 5k + 6.'],
    ['Tulis sebagai pecahan, kali silang', '[3k + 6]/[5k + 6] = 2/3', '3 × (3k + 6) = 2 × (5k + 6)'],
    ['Buka kurung', '9k + 18 = 10k + 12', '18 − 12 = 10k − 9k', 'k = 6'],
    ['Kembalikan ke umur', '3 × 6 = *18* | 5 × 6 = *30*', '> Cek: enam tahun lagi 24 dan 36.', '24/36 = 2/3']],
  latih: { p: '2 : 3|5_tahun_lagi → 3 : 4', soal: 'Umur adik dan kakak berbanding 2 : 3. Lima tahun lagi menjadi 3 : 4. Berapa umur kakak sekarang?', n: { k: 5 }, o: ['15 tahun', '10 tahun', '20 tahun', '25 tahun'], s: 'Adik 2k, kakak 3k. Tulis (2k + 5) per (3k + 5) = 3/4, lalu kali silang.', langkah: [
    ['Tulis sebagai pecahan, kali silang', '[2k + 5]/[3k + 5] = 3/4', '4 × (2k + 5) = 3 × (3k + 5)'],
    ['Buka kurung', '8k + 20 = 9k + 15', '20 − 15 = 9k − 8k', 'k = 5'],
    ['Umur kakak', '3 × 5 = *15*']] },
  jawab: [['40 − 10 = 30', '> Selisih tetap 30. Nanti ayah 3 bagian dan anak 1 bagian.', '3 − 1 = 2', '30/2 = 15', '> Anak harus berumur 15.', '15 − 10 = *5*'], ['4 + 5 = 9', '36/9 = 4', '5 × 4 = *20*'], ['12 + 5 = 17', '17 + 6 = *23*']]
});
O('cer-campuran', {
  p: '300_ml × 20%|200_ml × 45%', soal: '300 ml sirop berkadar 20% dicampur 200 ml berkadar 45%. Berapa kadar campurannya?',
  langkah: [
    ['Hitung zat murni tiap gelas', '[20 × ~300^3~]/[~100^1~] = 20 × 3 = 60', '[45 × ~200^2~]/[~100^1~] = 45 × 2 = 90'],
    ['Isi tabel, jumlahkan', 'tabel Gelas & Volume & Murni ; 1 & 300 & 60 ; 2 & 200 & 90 ; Campur & 500 & 150'],
    ['Murni ÷ volume, jadikan per 100', '[~150^30~]/[~500^100~] = 30/100 = *30%*', '> Keduanya dibagi 5 supaya penyebutnya 100.']],
  latih: { p: '400_ml × 35%|600_ml × 10%', soal: '400 ml larutan 35% dicampur 600 ml larutan 10%. Berapa kadar campurannya?', o: ['20%', '22,5%', '25%', '45%'], s: 'Hitung zat murninya: 35 × 4 dan 10 × 6. Lalu bagi dengan 1.000.', langkah: [
    ['Hitung zat murni', '[35 × ~400^4~]/[~100^1~] = 35 × 4 = 140', '[10 × ~600^6~]/[~100^1~] = 10 × 6 = 60'],
    ['Jumlahkan', '140 + 60 = 200 | 400 + 600 = 1.000'],
    ['Murni ÷ volume', '200/1.000 = 20/100 = *20%*']] },
  jawab: [['[30 × ~200^2~]/[~100^1~] = 60', '200 + 100 = 300', '60/300 = 20/100 = *20%*'], ['> Kadar campuran harus berada di antara 20 dan 50.', '20 < 35 < 50', '*35%*'], ['> Tulis 10 dan 40 di kiri, 20 di tengah, lalu kurangkan menyilang.', '40 − 20 = 20 | 20 − 10 = 10', '20/10 = 2/1', '*2 : 1*']]
});
O('cer-himpunan', {
  p: '8_orang → 3_orang', soal: 'Dari 8 orang dipilih 3 orang untuk kerja bakti. Ada berapa cara?',
  langkah: [
    ['Tulis atas: mundur 3 angka dari 8', '> Dipilih 3, jadi tulis 3 angka: 8, 7, 6.'],
    ['Tulis bawah: mundur dari 3', '[8 × 7 × 6]/[3 × 2 × 1]', '> Dibagi karena urutan tidak penting.'],
    ['Coret', '[8 × 7 × ~6^1~]/[~3^1~ × ~2^1~ × 1] = 8 × 7', '> 3 × 2 = 6, jadi habis dengan 6 di atas.'],
    ['Kalikan', '8 × 7 = *56*']],
  latih: { p: '10_orang → 3_orang', soal: 'Dari 10 orang dipilih 3 orang untuk panitia tanpa jabatan. Ada berapa cara?', o: ['120', '720', '30', '90'], s: 'Atas: 10 × 9 × 8. Bawah: 3 × 2 × 1. Lalu coret.', langkah: [
    ['Tulis pecahannya', '[10 × 9 × 8]/[3 × 2 × 1]'],
    ['Coret', '[10 × ~9^3~ × ~8^4~]/[~3^1~ × ~2^1~ × 1] = 10 × 3 × 4', '> 9 dibagi 3, dan 8 dibagi 2.'],
    ['Kalikan', '10 × 3 × 4 = *120*']] },
  jawab: [['[5 × ~4^2~]/[~2^1~ × 1] = 5 × 2 = *10*'], ['3 + 5 = 8', '> Peluang = yang diinginkan per semuanya.', '*3/8*'], ['50 − 8 = 42', '30 + 24 = 54', '54 − 42 = *12*']]
});
O('cer-kerja', {
  p: '1/12 + 1/18 = ?', soal: 'Andi menyelesaikan pekerjaan dalam 12 hari, Beni dalam 18 hari. Kalau bersama, berapa hari?',
  langkah: [
    ['Tulis bagian tiap hari', '> Andi 1/12 bagian. Beni 1/18 bagian.', '1/12 + 1/18'],
    ['Samakan penyebut dengan KPK', 'prima 12 18', '2 × 2 × 3 × 3 = 36'],
    ['Jumlahkan', '1/12 + 1/18 = 3/36 + 2/36 = 5/36'],
    ['Balik pecahannya', '36/5 = 35/5 + 1/5 = 7 + 1/5', '7 + 2/10 = *7,2*', '> Jadi 7,2 hari.']],
  latih: { p: '1/10 + 1/15 = ?', soal: 'Tim A menyelesaikan pekerjaan dalam 10 hari, tim B dalam 15 hari. Kalau bersama, berapa hari?', o: ['6 hari', '25 hari', '12,5 hari', '5 hari'], s: 'Jumlahkan 1/10 + 1/15 dengan penyebut 30, lalu balik pecahannya.', langkah: [
    ['Samakan penyebut', '1/10 + 1/15 = 3/30 + 2/30 = 5/30'],
    ['Sederhanakan', '[~5^1~]/[~30^6~] = 1/6'],
    ['Balik pecahannya', '6/1 = *6*']] },
  jawab: [['1/4 − 1/12 = 3/12 − 1/12 = 2/12 = 1/6', '> Balik pecahannya.', '6/1 = *6*'], ['10 × 12 = 120', 'bagi 120 8', '15 − 10 = *5*'], ['bagi 240 8', '240/8 = *30*']]
});
O('cer-untung', {
  p: '350.000 → −20% → −15%', soal: 'Jaket Rp350.000 diskon 20%, lalu diskon lagi 15%. Berapa yang dibayar?',
  langkah: [
    ['Ubah diskon menjadi yang dibayar', '100% − 20% = 80% = 4/5', '100% − 15% = 85% = 17/20'],
    ['Diskon pertama', '[4 × ~350.000^70.000~]/[~5^1~] = 4 × 70.000 = 280.000'],
    ['Diskon kedua', '[17 × ~280.000^14.000~]/[~20^1~] = 17 × 14.000'],
    ['Kalikan bersusun tanpa nol', 'kali 17 14', '> Kembalikan tiga nolnya.', '238 × 1.000 = *238.000*']],
  latih: { p: '276.000 = modal + 15%', soal: 'Sepatu dijual Rp276.000 dengan untung 15%. Berapa modalnya?', o: ['Rp240.000', 'Rp234.600', 'Rp317.400', 'Rp261.000'], s: 'Harga jual = 115% modal = 23/20 modal. Bagi 276.000 dengan 23, lalu kali 20.', langkah: [
    ['Ubah ke pecahan', '100% + 15% = 115% = 23/20', '> 23 bagian adalah 276.000. Modal adalah 20 bagian.'],
    ['Cari satu bagian', 'bagi 276 23', '276.000/23 = 12.000'],
    ['Kali 20', '12.000 × 20 = *240.000*']] },
  jawab: [['[6 × ~2.000.000^20.000~]/[~100^1~] = 120.000', '9/12 = 3/4', '[3 × ~120.000^30.000~]/[~4^1~] = *90.000*'], ['100% − 10% = 90% = 9/10', '> 9 bagian adalah 90.000. Modal adalah 10 bagian.', '90.000/9 = 10.000', '10.000 × 10 = *100.000*'], ['3 − 2 = 1', '> Gratis 1 dari 3 barang, yaitu 1/3.', 'bagi 100 3', '*33%*']]
});
O('cer-optimasi', {
  p: '23 kotak: paket isi 5 atau satuan', soal: 'Butuh 23 kotak. Paket isi 5 harganya Rp18.000, satuan Rp4.000. Berapa biaya termurah?',
  langkah: [
    ['Bandingkan harga satuan', '18.000 ÷ 5 = 3.600', '3.600 < 4.000', '> Paket lebih murah, jadi ambil paket sebanyak mungkin.'],
    ['Paket dulu, sisanya satuan', '4 × 5 = 20 | 23 − 20 = 3', '4 × 18.000 = 72.000 | 3 × 4.000 = 12.000', '72.000 + 12.000 = 84.000'],
    ['Bandingkan dengan paket semua', '5 × 18.000 = 90.000', '84.000 < 90.000', '> Yang termurah Rp84.000.', '*84.000*']],
  latih: { p: '17 kotak: paket isi 5 atau satuan', soal: 'Butuh 17 kotak. Paket isi 5 harganya Rp18.000, satuan Rp4.000. Berapa biaya termurah?', o: ['Rp62.000', 'Rp72.000', 'Rp68.000', 'Rp54.000'], s: 'Ambil 3 paket, lalu tambah 2 satuan. Bandingkan dengan 4 paket.', langkah: [
    ['Paket dulu, sisanya satuan', '3 × 5 = 15 | 17 − 15 = 2', '3 × 18.000 = 54.000 | 2 × 4.000 = 8.000', '54.000 + 8.000 = 62.000'],
    ['Bandingkan dengan paket semua', '4 × 18.000 = 72.000', '62.000 < 72.000', '*62.000*']] },
  jawab: [['tabel Besar & Kecil & Muat & Biaya ; 0 & 4 & 16 & 720.000 ; 1 & 2 & 14 & 660.000 ; 2 & 1 & 16 & 780.000 ; 3 & 0 & 18 & 900.000', '300.000 + 2 × 180.000 = *660.000*'], ['tabel R & 1 & 1 ; 1 & 0 & 1 ; 1 & 1 & 2', '> Titik tutup diisi 0. Titik lain = atas + kiri.', '1 + 1 = *2*'], ['3 × 4 = *12*']]
});
}
