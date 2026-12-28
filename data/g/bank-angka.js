/* Misi Bank Angka (Berhitung dan Perbandingan Kuantitatif). Format: GM.logika di assets/game/logika.js, tampilan papan di assets/game/peraga.js.
 * Opsi pertama selalu jawaban benar; semua kunci dihitung ulang oleh ..\alat-soal\game\kunci-tiu.js. */
{
const { R, T, TB, B, BG, SP } = GM.peraga, H = 'Berhitung', Q = 'Perbandingan Kuantitatif';
const PQ = ['P > Q', 'P < Q', 'P = Q', 'Tidak dapat ditentukan'], pq = i => [PQ[i], ...PQ.filter((_, j) => j !== i)];

GM.logika('bank', H, 'num-campuran', 'Operasi campuran', {
  buka: 'Selamat datang di Bank Angka. Di sini kita menghitung <b>pecahan, desimal, dan persen</b> yang dicampur jadi satu.',
  kenali: [['#1/2', 'Pecahan', 'Bagian dari satu utuh. <b>Pembilang</b> di atas, <b>penyebut</b> di bawah.'], ['#0,5', 'Desimal', 'Bilangan <b>berkoma</b>. 0,5 sama dengan 1/2.'], ['#50%', 'Persen', '<b>Per seratus</b>. 50% = 50/100 = 1/2.'], ['#× ÷|+ −', 'Urutan hitung', 'Kurung dulu, lalu pangkat, lalu <b>kali dan bagi</b>, terakhir tambah dan kurang.'], ['#1/8', 'Keluarga 1/8', '12,5% = <b>1/8</b>. 37,5% = <b>3/8</b>. 62,5% = <b>5/8</b>. 87,5% = <b>7/8</b>.']],
  contoh: { soal: 'Hitung 0,25 × 480 + 37,5% × 160.', tahap: [
    [R('0,25 × 480 + 37,5% × 160'), 'Ada desimal dan persen. <b>Samakan bentuknya</b> dulu menjadi pecahan.'],
    [[R('b:0,25 × 480 + g:37,5% × 160'), R('b:1/4 × 480 + g:3/8 × 160', { i: 'p' })], '0,25 = <b>1/4</b> dan 37,5% = <b>3/8</b>.'],
    [[R('b:1/4 × 480 + g:3/8 × 160', { i: 'p' }), R('b:120 + g:?')], 'Kali dulu. 1/4 × 480 = 480 ÷ 4 = <b>120</b>.'],
    [[R('b:1/4 × 480 + g:3/8 × 160', { i: 'p' }), R('b:120 + g:60')], '160 ÷ 8 = 20, lalu 20 × 3 = <b>60</b>.'],
    [[R('b:120 + g:60'), R('y:180')], 'Terakhir tambah: 120 + 60 = <b>180</b>.']] },
  bersama: { soal: 'Hitung 0,75 × 200 − 12,5% × 80.', tahap: [
    { v: R('b:0,75 × 200 − g:12,5% × 80'), q: 'Bentuk pecahan dari 0,75 dan 12,5%?', p: '0,75 = 75/100. Untuk 12,5%, ingat keluarga 1/8.', o: ['3/4 dan 1/8', '3/4 dan 1/4', '7/5 dan 1/8', '3/8 dan 1/2'], vb: R('b:3/4 × 200 − g:1/8 × 80'), j: '0,75 = <b>3/4</b> dan 12,5% = <b>1/8</b>.' },
    { v: R('b:3/4 × 200 − g:1/8 × 80'), q: 'Berapa 3/4 × 200?', p: '200 dibagi 4, lalu dikali 3.', o: ['150', '50', '75', '160'], vb: [R('b:3/4 × 200 − g:1/8 × 80'), R('b:150 − g:?', { i: 'p' })], j: '200 ÷ 4 = 50, lalu 50 × 3 = <b>150</b>.' },
    { v: [R('b:3/4 × 200 − g:1/8 × 80'), R('b:150 − g:?', { i: 'p' })], q: 'Hasil akhirnya?', p: '1/8 × 80 = 10. Kurangkan dari 150.', o: ['140', '160', '70', '110'], vb: [R('b:150 − g:10', { i: 'p' }), R('y:140')], j: '150 − 10 = <b>140</b>.' }] },
  sendiri: [
    { v: R('12 + 8 × 0,5'), q: 'Berapa 12 + 8 × 0,5?', o: [['16'], ['10', 'Itu menambah dulu. <b>Kali harus lebih dulu</b>.'], '14', '20'], s: 'Kerjakan 8 × 0,5 lebih dulu.', vb: [R('12 + b:4'), R('y:16')], j: '8 × 0,5 = 4, lalu 12 + 4 = <b>16</b>.' },
    { v: R('62,5% × 240 + 0,2 × 150'), q: 'Berapa 62,5% × 240 + 0,2 × 150?', o: ['180', '150', '165', '210'], s: '62,5% = 5/8 dan 0,2 = 1/5.', vb: [R('b:5/8 × 240 + g:1/5 × 150'), R('b:150 + g:30 = y:180', { i: 'p' })], j: '240 ÷ 8 × 5 = 150. 150 ÷ 5 = 30. Jumlahnya <b>180</b>.' },
    { v: R('( 3/4 + 0,5 ) ÷ 1/4'), q: 'Berapa (3/4 + 0,5) ÷ 1/4?', o: ['5', '2,75', '1,25', '4'], s: 'Kurung dulu. Membagi dengan 1/4 sama dengan mengali 4.', vb: [R('b:5/4 × 4'), R('y:5')], j: '3/4 + 2/4 = 5/4. Lalu 5/4 × 4 = <b>5</b>.' }],
  ringkas: [['#1/2|0,5', '<b>Samakan bentuk</b> bilangan'], ['#× ÷', '<b>Kali dan bagi</b> lebih dulu'], ['#3/8', '37,5% = <b>3/8</b>'], ['#÷ 1/4', 'Bagi 1/4 = <b>kali 4</b>']]
});

GM.logika('bank', H, 'num-pangkat', 'Pangkat, akar, dan bentuk kuadrat', {
  buka: 'Angka besar berpangkat tidak perlu dihitung satu per satu. Ada <b>jalan pintasnya</b>.',
  kenali: [['#5²', 'Kuadrat', 'Bilangan <b>dikali dirinya sendiri</b>. 5² = 5 × 5 = 25.'], ['#√25', 'Akar kuadrat', '<b>Kebalikan kuadrat</b>. √25 = 5 karena 5² = 25.'], ['#2³', 'Kubik', 'Dikali <b>tiga kali</b>. 2³ = 2 × 2 × 2 = 8.'], ['#a² − b²', 'Selisih kuadrat', 'Selalu sama dengan <b>(a − b) × (a + b)</b>.'], ['#(a+b)²', 'Kuadrat jumlah', 'a² + <b>2ab</b> + b². Bagian tengahnya sering terlupa.']],
  contoh: { soal: 'Hitung 47² − 33².', tahap: [
    [R('b:47² − g:33²'), 'Dua kuadrat <b>dikurangkan</b>. Ini bentuk a² − b².'],
    [[R('b:47² − g:33²'), R('( b:47 − g:33 ) × ( b:47 + g:33 )', { i: 'p' })], 'Ubah menjadi <b>(a − b) × (a + b)</b>.'],
    [[R('b:47² − g:33²'), R('p:14 × a:80')], '47 − 33 = <b>14</b> dan 47 + 33 = <b>80</b>.'],
    [[R('b:47² − g:33²'), R('p:14 × a:80'), R('y:1.120', { i: 'p' })], '14 × 80 = <b>1.120</b>. Tidak perlu menghitung 47².']] },
  bersama: { soal: 'Hitung 97 × 103 tanpa mengalikan bersusun.', tahap: [
    { v: R('b:97 × g:103'), q: 'Bilangan bulat mana yang tepat di tengah 97 dan 103?', p: '97 kurang 3 dari bilangan itu, 103 lebih 3.', o: ['100', '99', '101', '90'], vb: [R('b:97 × g:103'), R('( 100 − 3 ) × ( 100 + 3 )', { i: 'p' })], j: 'Tengahnya <b>100</b>. Jadi (100 − 3) × (100 + 3).' },
    { v: [R('b:97 × g:103'), R('( 100 − 3 ) × ( 100 + 3 )', { i: 'p' })], q: 'Bentuk itu sama dengan …', p: '(a − b)(a + b) = a² − b².', o: ['100² − 3²', '100² + 3²', '100² − 3', '(100 − 3)²'], vb: R('b:100² − g:3²'), j: 'Menjadi <b>100² − 3²</b>.' },
    { v: R('b:100² − g:3²'), q: 'Hasilnya?', p: '100² = 10.000 dan 3² = 9.', o: ['9.991', '9.997', '10.009', '9.900'], vb: [R('b:10.000 − g:9'), R('y:9.991')], j: '10.000 − 9 = <b>9.991</b>.' }] },
  sendiri: [
    { v: BG([{ j: 'kotak', a: 2.8, t: 2.8, c: 'b', petak: [12, 12], bawah: '?', kiri: '?', isi: '144' }]), q: 'Luas persegi 144 petak. Berapa sisinya (√144)?', o: ['12', '14', '72', '16'], s: 'Cari bilangan yang dikali dirinya sendiri menjadi 144.', vb: BG([{ j: 'kotak', a: 2.8, t: 2.8, c: 'g', petak: [12, 12], bawah: '12', kiri: '12', isi: '144' }]), j: '12 × 12 = 144, jadi √144 = <b>12</b>.' },
    { v: R('65² − 35²'), q: 'Berapa 65² − 35²?', o: ['3.000', '900', '3.600', '2.700'], s: 'Pakai (65 − 35) × (65 + 35).', vb: [R('30 × 100'), R('y:3.000')], j: '30 × 100 = <b>3.000</b>.' },
    { v: R('√72 = √36 × √2'), q: 'Bentuk sederhana √72?', o: ['6√2', '36√2', '2√6', '8√3'], s: '√36 = 6. √2 tetap di dalam akar.', vb: [R('√72 = √36 × √2'), R('6 × √2 = y:6√2')], j: '72 = 36 × 2, jadi √72 = <b>6√2</b>.' }],
  ringkas: [['#a² − b²', '<b>(a − b)(a + b)</b>'], ['#(a+b)²', 'a² + <b>2ab</b> + b²'], ['#√72', 'Keluarkan <b>kuadrat sempurna</b>'], ['#1–30', 'Hafalkan <b>kuadrat</b> 1 sampai 30']]
});

GM.logika('bank', H, 'num-persen', 'Persen dan pecahan', {
  buka: 'Rahasia menghitung persen dengan cepat: <b>cari 10% dulu</b>.',
  kenali: [['#%', 'Persen', 'Artinya <b>per seratus</b>. 35% = 35 dari setiap 100.'], ['#10%', 'Sepuluh persen', 'Cukup <b>geser koma satu angka</b>. 10% dari 260 = 26.'], ['#a% × b', 'Boleh ditukar', '<b>a% dari b = b% dari a</b>. 16% dari 50 = 50% dari 16 = 8.'], ['grafik', 'Naik dan turun', 'Naik 20% berarti <b>× 1,2</b>. Turun 20% berarti <b>× 0,8</b>.']],
  contoh: { soal: 'Hitung 35% dari 260.', tahap: [
    [B('100%:260', { t: 2.6 }), 'Batang penuh adalah <b>100%</b>, yaitu 260.'],
    [B('100%:260 y:10%:26', { t: 2.6 }), '<b>10%</b>: geser koma satu angka, menjadi <b>26</b>.'],
    [B('100%:260 y:10%:26 g:30%:78', { t: 2.6 }), '<b>30%</b> = 3 × 26 = <b>78</b>.'],
    [B('100%:260 y:10%:26 g:30%:78 a:5%:13', { t: 2.6 }), '<b>5%</b> = setengah dari 10% = <b>13</b>.'],
    [B('100%:260 g:30%:78 a:5%:13 r:35%:91', { t: 2.6 }), '35% = 30% + 5% = 78 + 13 = <b>91</b>.']] },
  bersama: { soal: 'Hitung 45% dari 180.', tahap: [
    { v: B('100%:180 y:10%:18'), q: 'Berapa 40% dari 180?', p: '10% = 18. Kalikan 4.', o: ['72', '64', '80', '54'], vb: B('100%:180 y:10%:18 g:40%:72'), j: '4 × 18 = <b>72</b>.' },
    { v: B('100%:180 y:10%:18 g:40%:72'), q: 'Berapa 5% dari 180?', p: 'Setengah dari 10%.', o: ['9', '5', '18', '36'], vb: B('100%:180 y:10%:18 g:40%:72 a:5%:9'), j: '18 ÷ 2 = <b>9</b>.' },
    { v: B('100%:180 y:10%:18 g:40%:72 a:5%:9'), q: 'Jadi, 45% dari 180?', p: '40% + 5%.', o: ['81', '63', '90', '77'], vb: B('100%:180 g:40%:72 a:5%:9 r:45%:81'), j: '72 + 9 = <b>81</b>.' }] },
  sendiri: [
    { v: R('28% dari 50'), q: 'Berapa 28% dari 50?', o: ['14', '28', '12', '56'], s: 'Tukar: 50% dari 28.', vb: [R('28% dari 50 = 50% dari 28'), R('y:14')], j: '50% dari 28 = <b>14</b>.' },
    { v: B('Awal:200 g:+20%:240 r:−20%:0', { v: '200 240 ?' }), q: 'Harga 200 naik 20%, lalu turun 20%. Harga akhirnya?', o: [['192'], ['200', 'Turunnya dihitung dari <b>240</b>, bukan dari 200.'], '196', '208'], s: 'Turun 20% dihitung dari 240.', vb: B('Awal:200 g:+20%:240 r:−20%:192'), j: '20% dari 240 = 48. 240 − 48 = <b>192</b>, bukan kembali ke 200.' },
    { v: B('p:15%:24 b:100%:160', { v: '24 ?' }), q: '15% dari sebuah bilangan adalah 24. Berapa bilangannya?', o: ['160', '360', '140', '180'], s: '5% = 24 ÷ 3 = 8. Lalu cari 100%.', vb: B('p:15%:24 a:5%:8 b:100%:160'), j: '5% = 8, jadi 100% = 20 × 8 = <b>160</b>.' }],
  ringkas: [['#10%', '<b>Geser koma</b> satu angka'], ['#5%', '<b>Setengah</b> dari 10%'], ['#a% × b', 'Boleh ditukar: <b>b% × a</b>'], ['grafik', 'Naik 20% lalu turun 20% = <b>96%</b>']]
});

GM.logika('bank', H, 'num-statistik', 'Rata-rata, median, dan modus', {
  buka: 'Tiga ukuran ini sering tertukar. Kita lihat bedanya lewat <b>tumpukan koin</b>.',
  kenali: [['grafik', 'Data', 'Sekumpulan nilai, misalnya <b>nilai ujian</b> beberapa orang.'], ['timbang', 'Rata-rata (mean)', '<b>Jumlah semua data</b> dibagi <b>banyaknya data</b>.'], ['#4 6 9', 'Median', 'Nilai <b>paling tengah</b> setelah data diurutkan.'], ['#7 7 7', 'Modus', 'Nilai yang <b>paling sering muncul</b>.']],
  contoh: { soal: 'Data: 7, 4, 9, 4, 6. Cari ketiga ukurannya.', tahap: [
    [B('b:A:7 b:B:4 b:C:9 b:D:4 b:E:6'), 'Ini tumpukan koin lima orang.'],
    [B('b:B:4 b:D:4 b:E:6 b:A:7 b:C:9'), '<b>Urutkan</b> dari kecil ke besar. Ini wajib untuk median.'],
    [B('b:B:4 b:D:4 y:E:6 b:A:7 b:C:9'), '<b>Median</b> = yang paling tengah = <b>6</b>.'],
    [B('g:B:4 g:D:4 b:E:6 b:A:7 b:C:9'), '<b>Modus</b> = paling sering muncul = <b>4</b>.'],
    [[R('4 + 4 + 6 + 7 + 9 = b:30'), R('b:30 ÷ 5 = y:6', { i: 'p' })], '<b>Rata-rata</b> = jumlah ÷ banyak data = 30 ÷ 5 = <b>6</b>.']] },
  bersama: { soal: 'Rata-rata 4 orang adalah 25. Setelah Eka bergabung, rata-ratanya 26. Berapa nilai Eka?', tahap: [
    { v: B('b:1:25 b:2:25 b:3:25 b:4:25 r:Eka:0', { v: '25 25 25 25 ?', maks: 32 }), q: 'Berapa jumlah nilai 4 orang pertama?', p: 'Jumlah = rata-rata × banyak data.', o: ['100', '29', '104', '125'], vb: [B('b:1:25 b:2:25 b:3:25 b:4:25', { maks: 32 }), R('4 × 25 = b:100')], j: '4 × 25 = <b>100</b>.' },
    { v: B('g:1:26 g:2:26 g:3:26 g:4:26 g:Eka:26', { maks: 32 }), q: 'Berapa jumlah nilai 5 orang?', p: 'Rata-rata barunya 26, datanya 5.', o: ['130', '126', '104', '125'], vb: [B('g:1:26 g:2:26 g:3:26 g:4:26 g:Eka:26', { maks: 32 }), R('5 × 26 = g:130')], j: '5 × 26 = <b>130</b>.' },
    { v: R('g:130 − b:100 = ?'), q: 'Nilai Eka?', p: 'Kurangkan jumlah lama dari jumlah baru.', o: ['30', '26', '27', '31'], vb: B('b:1:25 b:2:25 b:3:25 b:4:25 y:Eka:30', { maks: 32 }), j: '130 − 100 = <b>30</b>.' }] },
  sendiri: [
    { v: R('8 3 5 10 6 3'), q: 'Median dari 8, 3, 5, 10, 6, 3?', o: ['5,5', ['7,5', 'Data belum <b>diurutkan</b>.'], '5', '6'], s: 'Urutkan: 3, 3, 5, 6, 8, 10. Ada dua nilai tengah.', vb: R('3 3 y:5 y:6 8 10'), j: 'Datanya genap, jadi ambil rata-rata dua nilai tengah: (5 + 6) ÷ 2 = <b>5,5</b>.' },
    { v: TB(['Nilai|6|7|8|9', 'Banyak orang|2|5|4|1'], { k: 1 }), q: 'Berapa modus nilai pada tabel?', o: [['7'], ['5', '5 adalah <b>banyaknya orang</b>, bukan nilainya.'], '8', '9'], s: 'Cari nilai dengan orang terbanyak.', vb: TB(['Nilai|6|y:7|8|9', 'Banyak orang|2|y:5|4|1'], { k: 1 }), j: 'Nilai <b>7</b> dimiliki paling banyak orang.' },
    { v: R('70 80 ? → 80'), q: 'Rata-rata 70, 80, dan x adalah 80. Berapa x?', o: ['90', '80', '85', '100'], s: 'Jumlahnya harus 3 × 80 = 240.', vb: [R('240 − 70 − 80'), R('y:90')], j: '240 − 150 = <b>90</b>.' }],
  ringkas: [['timbang', 'Rata-rata = <b>jumlah ÷ banyak data</b>'], ['#4 6 9', 'Median: <b>urutkan dulu</b>, ambil tengah'], ['#7 7', 'Modus: <b>paling sering</b>'], ['#n × x̄', 'Jumlah = <b>rata-rata × banyak data</b>']]
});

GM.logika('bank', H, 'num-bilangan', 'Bilangan, FPB, dan KPK', {
  buka: 'Setiap bilangan tersusun dari <b>balok-balok prima</b>. Kita bongkar untuk mencari FPB dan KPK.',
  kenali: [['#2 3 5', 'Bilangan prima', 'Hanya bisa dibagi <b>1 dan dirinya sendiri</b>: 2, 3, 5, 7, 11, 13.'], ['#12: 1 2|3 4 6 12', 'Faktor', 'Bilangan yang <b>membagi habis</b>. Faktor 12: 1, 2, 3, 4, 6, 12.'], ['#4 8 12', 'Kelipatan', 'Hasil <b>perkalian</b>. Kelipatan 4: 4, 8, 12, 16.'], ['#FPB', 'FPB', '<b>Faktor Persekutuan Terbesar</b>: pembagi terbesar yang sama.'], ['#KPK', 'KPK', '<b>Kelipatan Persekutuan Terkecil</b>: kelipatan terkecil yang sama.']],
  kotak: { tiga: ['Habis dibagi 3', '÷ 3', GM.W.b], empat: ['Habis dibagi 4', '÷ 4', GM.W.g], lima: ['Habis dibagi 5', '÷ 5', GM.W.r] },
  contoh: { soal: 'Cari FPB dan KPK dari 24 dan 36.', tahap: [
    [[R('24 = b:2 × b:2 × b:2 × g:3', { i: 'a' }), R('36 = b:2 × b:2 × g:3 × g:3', { i: 'b' })], 'Bongkar menjadi <b>faktor prima</b>.'],
    [[R('24 = y:2 × y:2 × b:2 × y:3', { i: 'a' }), R('36 = y:2 × y:2 × y:3 × g:3', { i: 'b' })], 'Tandai balok yang <b>dimiliki keduanya</b>: 2, 2, dan 3.'],
    [[R('FPB = y:2 × y:2 × y:3 = r:12')], '<b>FPB</b>: ambil yang sama saja. 2 × 2 × 3 = <b>12</b>.'],
    [[R('FPB = y:2 × y:2 × y:3 = r:12'), R('KPK = y:2 × y:2 × y:3 × b:2 × g:3 = r:72', { i: 'k' })], '<b>KPK</b>: yang sama ditambah semua sisanya. 12 × 2 × 3 = <b>72</b>.']] },
  bersama: { soal: 'Cari FPB dan KPK dari 18 dan 30.', tahap: [
    { v: [R('18 = b:2 × g:3 × g:3', { i: 'a' }), R('30 = b:2 × g:3 × a:5', { i: 'b' })], q: 'Balok mana yang dimiliki keduanya?', p: 'Cocokkan satu per satu: 2 dengan 2, 3 dengan 3.', o: ['2 dan 3', '2, 3, dan 3', '3 dan 5', 'Hanya 2'], vb: [R('18 = y:2 × y:3 × g:3', { i: 'a' }), R('30 = y:2 × y:3 × a:5', { i: 'b' })], j: 'Yang sama: satu balok <b>2</b> dan satu balok <b>3</b>.' },
    { v: [R('18 = y:2 × y:3 × g:3', { i: 'a' }), R('30 = y:2 × y:3 × a:5', { i: 'b' })], q: 'FPB 18 dan 30?', p: 'Kalikan balok yang sama.', o: ['6', '3', '90', '9'], vb: R('FPB = y:2 × y:3 = r:6'), j: '2 × 3 = <b>6</b>.' },
    { v: [R('18 = y:2 × y:3 × g:3', { i: 'a' }), R('30 = y:2 × y:3 × a:5', { i: 'b' })], q: 'KPK 18 dan 30?', p: '6 dikali sisa balok: 3 dan 5.', o: ['90', '540', '60', '180'], vb: R('KPK = y:2 × y:3 × g:3 × a:5 = r:90'), j: '6 × 3 × 5 = <b>90</b>.' }] },
  main: [{ t: 'pilah', berdiri: [-.6, .5], judul: 'Pilah bilangan', tanya: 'Habis dibagi berapa?', tempat: { tiga: 'Dibagi 3', empat: 'Dibagi 4', lima: 'Dibagi 5' }, butir: [
    ['map', '#141', '141', 'tiga', '1 + 4 + 1 = 6. <b>Jumlah angkanya habis dibagi 3</b>.'], ['map', '#235', '235', 'lima', 'Angka terakhirnya <b>5 atau 0</b>.'], ['map', '#316', '316', 'empat', 'Dua angka terakhir, <b>16</b>, habis dibagi 4.'], ['map', '#507', '507', 'tiga', '5 + 0 + 7 = 12, <b>habis dibagi 3</b>.'], ['map', '#728', '728', 'empat', 'Dua angka terakhir, <b>28</b>, habis dibagi 4.']] }],
  sendiri: [
    { v: [R('16 = b:2 × b:2 × b:2 × b:2', { i: 'a' }), R('20 = b:2 × b:2 × a:5', { i: 'b' })], q: 'KPK dari 16 dan 20?', o: ['80', '4', '320', '40'], s: 'Balok yang sama: 2 × 2. Kalikan dengan semua sisanya.', vb: R('y:2 × y:2 × b:2 × b:2 × a:5 = r:80'), j: '4 × 4 × 5 = <b>80</b>.' },
    { v: R('FPB × KPK = a × b'), q: 'FPB dua bilangan 6, KPK-nya 60. Satu bilangan 12. Bilangan lainnya?', o: ['30', '10', '18', '72'], s: 'FPB × KPK = hasil kali kedua bilangan.', vb: [R('6 × 60 = 12 × ?'), R('360 ÷ 12 = y:30', { i: 'p' })], j: '360 ÷ 12 = <b>30</b>.' },
    { v: R('7 9 11 15 21'), q: 'Berapa banyak bilangan prima di papan?', o: ['2', '3', '4', '5'], s: '9 = 3 × 3, 15 = 3 × 5, 21 = 3 × 7.', vb: R('y:7 9 y:11 15 21'), j: 'Hanya <b>7 dan 11</b>.' }],
  ringkas: [['#FPB', 'Kalikan balok <b>yang sama</b>'], ['#KPK', 'Yang sama <b>dan semua sisanya</b>'], ['#a × b', '<b>FPB × KPK</b> = a × b'], ['#÷ 3', '<b>Jumlah angkanya</b> habis dibagi 3']]
});

GM.logika('bank', Q, 'kuan-nilai', 'Membandingkan dua nilai', {
  buka: 'Ada dua nilai, P dan Q. Tugas Anda bukan menghitung sampai selesai, melainkan tahu <b>mana yang lebih besar</b>.',
  kenali: [['timbang', 'Kuantitas P dan Q', 'Dua <b>nilai yang dibandingkan</b>.'], ['#P > Q', 'Lebih besar', 'Tanda <b>&gt;</b> berarti kiri lebih besar. Mulutnya terbuka ke nilai besar.'], ['#P = Q', 'Sama', 'Keduanya <b>bernilai sama</b>, meski bentuknya berbeda.'], ['tanya', 'Tidak dapat ditentukan', 'Hanya bila nilainya <b>bisa lebih dari satu</b>. Kalau semua angka diketahui, pasti bisa ditentukan.'], ['#×', 'Kali silang', 'Cara cepat membandingkan <b>dua pecahan</b>.']],
  contoh: { soal: 'P = 5/7 dan Q = 7/10. Mana yang lebih besar?', tahap: [
    [R('b:5/7 … g:7/10'), 'Penyebutnya berbeda, jadi belum terlihat mana yang besar.'],
    [[R('b:5/7 … g:7/10'), R('b:5 × g:10 … g:7 × b:7', { i: 'p' })], '<b>Kali silang</b>: atas kiri dengan bawah kanan, atas kanan dengan bawah kiri.'],
    [[R('b:5/7 … g:7/10'), R('b:50 > g:49', { i: 'p' })], 'Sisi kiri 5 × 10 = <b>50</b>. Sisi kanan 7 × 7 = <b>49</b>.'],
    [[R('b:5/7 > g:7/10'), T('P > Q', 'y')], '50 &gt; 49, jadi <b>P lebih besar</b>.']] },
  bersama: { soal: 'P = 35% dari 80. Q = 80% dari 36.', tahap: [
    { v: [R('P = b:35% × b:80', { i: 'a' }), R('Q = g:80% × g:36', { i: 'b' })], q: 'P boleh ditulis sebagai …', p: 'a% dari b = b% dari a.', o: ['80% dari 35', '35% dari 36', '80% dari 36', '28% dari 35'], vb: [R('P = b:80% × b:35', { i: 'a' }), R('Q = g:80% × g:36', { i: 'b' })], j: '35% dari 80 = <b>80% dari 35</b>.' },
    { v: [R('P = b:80% × b:35', { i: 'a' }), R('Q = g:80% × g:36', { i: 'b' })], q: 'Jadi, hubungannya?', p: 'Persennya sama. Tinggal bandingkan 35 dan 36.', o: pq(1), vb: B('b:P:28 g:Q:28.8'), j: '35 &lt; 36, jadi <b>P &lt; Q</b>. Tidak perlu menghitung hasilnya.' }] },
  sendiri: [
    { v: [R('P = b:3/8', { i: 'a' }), R('Q = g:0,375', { i: 'b' })], q: 'Hubungan P dan Q?', o: pq(2), s: 'Ingat keluarga 1/8.', vb: R('b:3/8 = g:0,375'), j: '3/8 = 37,5% = 0,375. <b>Sama</b>.' },
    { v: [R('P = b:4/9', { i: 'a' }), R('Q = g:5/11', { i: 'b' })], q: 'Hubungan P dan Q?', o: pq(1), s: 'Kali silang: 4 × 11 dan 5 × 9.', vb: [R('b:4/9 < g:5/11'), R('b:44 < g:45', { i: 'p' })], j: '44 &lt; 45, jadi <b>P &lt; Q</b>.' },
    { v: [R('P = b:51² − b:49²', { i: 'a' }), R('Q = g:14²', { i: 'b' })], q: 'Hubungan P dan Q?', o: pq(0), s: '51² − 49² = 2 × 100.', vb: B('b:P:200 g:Q:196'), j: 'P = 200 dan Q = 196. <b>P &gt; Q</b>.' }],
  ringkas: [['#×', '<b>Kali silang</b> dua pecahan'], ['#a% × b', 'Tukar supaya <b>persennya sama</b>'], ['timbang', 'Bandingkan, <b>jangan hitung penuh</b>'], ['tanya', 'Semua angka diketahui = <b>pasti bisa ditentukan</b>']]
});

GM.logika('bank', Q, 'kuan-variabel', 'Variabel dan ketidakpastian', {
  buka: 'Sekarang ada huruf yang nilainya bisa lebih dari satu. <b>Cek semua kemungkinan</b> sebelum menjawab.',
  kenali: [['#x', 'Variabel', '<b>Huruf pengganti angka</b> yang belum diketahui.'], ['#x² = 9', 'Dua jawaban', 'x bisa <b>3 atau −3</b>, karena (−3)² juga 9.'], ['#x³ = 27', 'Satu jawaban', 'Pangkat tiga hanya punya <b>satu nilai</b>: 3.'], ['#… −1 0 1|2 …', 'Bilangan bulat', 'Bilangan <b>tanpa koma</b>, termasuk nol dan negatif.'], ['#5 < x < 8', 'Pertidaksamaan', 'x <b>di antara</b> 5 dan 8. Kalau bulat: 6 atau 7.']],
  contoh: { soal: 'x² = 36 dan y = 5. Bandingkan P = x dan Q = y.', tahap: [
    [R('x² = b:36'), 'Bilangan apa yang kuadratnya 36?'],
    [[R('x² = b:36'), R('x = g:6 atau r:−6', { i: 'p' })], 'Ada <b>dua</b>: 6 dan −6.'],
    [TB(['x|y|Hubungan', 'g:6|5|g:P > Q'], { h: 1 }), 'Kalau x = 6, maka <b>P &gt; Q</b>.'],
    [TB(['x|y|Hubungan', 'g:6|5|g:P > Q', 'r:−6|5|r:P < Q'], { h: 1 }), 'Kalau x = −6, maka <b>P &lt; Q</b>.'],
    [[TB(['x|y|Hubungan', 'g:6|5|g:P > Q', 'r:−6|5|r:P < Q'], { h: 1 }), T('Tidak dapat ditentukan', 'y')], 'Hasilnya berubah-ubah, jadi <b>tidak dapat ditentukan</b>.']] },
  bersama: { soal: 'x bilangan bulat, 5 < x < 8. Bandingkan P = 2x dan Q = 11.'.replace(/</g, '&lt;'), tahap: [
    { v: R('5 < b:x < 8'), q: 'Nilai x yang mungkin?', p: 'Bulat, lebih dari 5, kurang dari 8.', o: ['6 dan 7', '5, 6, 7, dan 8', 'Hanya 6', '6, 7, dan 8'], vb: R('5 < b:6 b:7 < 8'), j: 'Hanya <b>6 dan 7</b>.' },
    { v: TB(['x|P = 2x|Q', '6|?|11', '7|?|11'], { h: 1 }), q: 'Nilai P untuk tiap x?', p: 'Kalikan dengan 2.', o: ['12 dan 14', '8 dan 9', '12 dan 15', '10 dan 14'], vb: TB(['x|P = 2x|Q', '6|b:12|11', '7|b:14|11'], { h: 1 }), j: '2 × 6 = <b>12</b> dan 2 × 7 = <b>14</b>.' },
    { v: TB(['x|P = 2x|Q', '6|b:12|11', '7|b:14|11'], { h: 1 }), q: 'Hubungan P dan Q?', p: 'Periksa kedua baris. Arahnya sama atau berubah?', o: pq(0), vb: TB(['x|P = 2x|Q|', '6|b:12|11|g:P > Q', '7|b:14|11|g:P > Q'], { h: 1 }), j: 'Di semua kemungkinan <b>P &gt; Q</b>, jadi pasti.' }] },
  sendiri: [
    { v: [R('x³ = 64', { i: 'a' }), R('P = x _ Q = 4', { i: 'b' })], q: 'x³ = 64. Hubungan P = x dan Q = 4?', o: pq(2), s: 'Pangkat tiga hanya punya satu jawaban.', vb: R('4 × 4 × 4 = y:64'), j: 'x hanya bisa <b>4</b>. Jadi P = Q.' },
    { v: [R('x² = 49', { i: 'a' }), R('P = x _ Q = 8', { i: 'b' })], q: 'x² = 49. Hubungan P = x dan Q = 8?', o: [PQ[1], PQ[0], PQ[2], [PQ[3], 'Nilai x memang dua, tetapi <b>keduanya</b> kurang dari 8.']], s: 'x = 7 atau −7. Cek keduanya terhadap 8.', vb: TB(['x|Q|Hubungan', '7|8|g:P < Q', '−7|8|g:P < Q'], { h: 1 }), j: '7 dan −7 <b>sama-sama kurang dari 8</b>. Jadi pasti P &lt; Q.' },
    { v: [R('a > 0', { i: 'a' }), R('P = a² _ Q = a', { i: 'b' })], q: 'a bilangan positif. Hubungan P = a² dan Q = a?', o: pq(3), s: 'Coba a = 2, lalu a = 1/2.', vb: TB(['a|a²|Hubungan', '2|4|g:P > Q', '1/2|1/4|r:P < Q'], { h: 1 }), j: 'Untuk 2 lebih besar, untuk 1/2 lebih kecil. <b>Tidak dapat ditentukan</b>.' }],
  ringkas: [['#x² = 9', 'Ada <b>dua nilai</b>: 3 dan −3'], ['#x³ = 27', 'Hanya <b>satu nilai</b>'], ['tabel', '<b>Uji semua</b> nilai yang mungkin'], ['#−1 0|1/2', 'Coba <b>negatif, nol, pecahan</b>']]
});

GM.logika('bank', Q, 'kuan-bangun', 'Geometri bangun datar', {
  buka: 'Brankas ini terkunci oleh soal <b>luas dan keliling</b>. Gambarnya kita lihat langsung.',
  kenali: [['#Keliling', 'Keliling', '<b>Panjang tepi</b> bangun, seperti pagar di sekeliling kebun.'], ['#Luas', 'Luas', '<b>Isi permukaan</b>, dihitung dengan petak satuan.'], ['#s × s', 'Persegi', 'Luas = <b>s²</b>. Keliling = <b>4 × s</b>.'], ['#p × l', 'Persegi panjang', 'Luas = <b>p × l</b>. Keliling = <b>2 × (p + l)</b>.'], ['#½ × a × t', 'Segitiga', 'Luas = <b>setengah alas kali tinggi</b>.'], ['#π', 'Lingkaran', 'Luas = <b>πr²</b>. Keliling = <b>2πr</b>. r adalah jari-jari.']],
  contoh: { soal: 'P = luas persegi bersisi 6. Q = luas persegi panjang 8 × 4.', tahap: [
    [BG([{ j: 'kotak', a: 2.1, t: 2.1, c: 'b', petak: [6, 6], bawah: '6', kiri: '6' }, { j: 'kotak', a: 2.8, t: 1.4, c: 'g', petak: [8, 4], bawah: '8', kiri: '4' }]), 'Hitung dulu <b>kelilingnya</b>. Persegi 4 × 6 = 24. Persegi panjang 2 × (8 + 4) = 24.'],
    [[BG([{ j: 'kotak', a: 2.1, t: 2.1, c: 'b', petak: [6, 6], bawah: '6', kiri: '6' }, { j: 'kotak', a: 2.8, t: 1.4, c: 'g', petak: [8, 4], bawah: '8', kiri: '4' }]), R('Keliling b:24 = g:24')], 'Kelilingnya <b>sama</b>. Apakah luasnya juga sama?'],
    [BG([{ j: 'kotak', a: 2.1, t: 2.1, c: 'b', petak: [6, 6], bawah: '6', kiri: '6', isi: '36' }, { j: 'kotak', a: 2.8, t: 1.4, c: 'g', petak: [8, 4], bawah: '8', kiri: '4', isi: '32' }]), 'Hitung petaknya: 6 × 6 = <b>36</b> dan 8 × 4 = <b>32</b>.'],
    [[BG([{ j: 'kotak', a: 2.1, t: 2.1, c: 'b', petak: [6, 6], bawah: '6', kiri: '6', isi: '36' }, { j: 'kotak', a: 2.8, t: 1.4, c: 'g', petak: [8, 4], bawah: '8', kiri: '4', isi: '32' }]), T('P > Q', 'y')], '<b>P &gt; Q</b>. Keliling sama belum tentu luasnya sama.']] },
  bersama: { soal: 'P = keliling persegi yang luasnya 81. Q = keliling persegi panjang 12 × 5.', tahap: [
    { v: BG([{ j: 'kotak', a: 2.2, t: 2.2, c: 'b', bawah: '?', isi: '81' }, { j: 'kotak', a: 2.9, t: 1.2, c: 'g', bawah: '12', kiri: '5' }]), q: 'Berapa sisi persegi?', p: 'Sisi = akar dari luas.', o: ['9', '20,25', '18', '8'], vb: BG([{ j: 'kotak', a: 2.2, t: 2.2, c: 'b', bawah: '9', isi: '81' }, { j: 'kotak', a: 2.9, t: 1.2, c: 'g', bawah: '12', kiri: '5' }]), j: '√81 = <b>9</b>.' },
    { v: BG([{ j: 'kotak', a: 2.2, t: 2.2, c: 'b', bawah: '9', isi: '81' }, { j: 'kotak', a: 2.9, t: 1.2, c: 'g', bawah: '12', kiri: '5' }]), q: 'Berapa P dan Q?', p: 'P = 4 × 9. Q = 2 × (12 + 5).', o: ['36 dan 34', '36 dan 17', '18 dan 34', '36 dan 60'], vb: B('b:P:36 g:Q:34'), j: 'P = <b>36</b> dan Q = <b>34</b>.' },
    { v: B('b:P:36 g:Q:34'), q: 'Hubungannya?', p: 'Bandingkan 36 dan 34.', o: pq(0), vb: [B('b:P:36 g:Q:34'), T('P > Q', 'y')], j: '<b>P &gt; Q</b>.' }] },
  sendiri: [
    { v: BG([{ j: 'segitiga', a: 2.5, t: 2, c: 'b', bawah: '10', kiri: '8' }, { j: 'kotak', a: 2, t: 1.6, c: 'g', bawah: '8', kiri: '5' }]), q: 'P = luas segitiga alas 10, tinggi 8. Q = luas persegi panjang 8 × 5. Hubungannya?', o: [PQ[2], [PQ[0], 'Luas segitiga harus dikali <b>setengah</b>.'], PQ[1], PQ[3]], s: 'Luas segitiga = ½ × 10 × 8.', vb: BG([{ j: 'segitiga', a: 2.5, t: 2, c: 'b', bawah: '10', kiri: '8', isi: '40' }, { j: 'kotak', a: 2, t: 1.6, c: 'g', bawah: '8', kiri: '5', isi: '40' }]), j: '½ × 10 × 8 = 40 dan 8 × 5 = 40. <b>Sama</b>.' },
    { v: BG([{ j: 'lingkaran', a: 2.4, t: 2.4, c: 'a', bawah: 'r = 7' }, { j: 'kotak', a: 2.1, t: 2.1, c: 'g', bawah: '12' }]), q: 'P = luas lingkaran berjari-jari 7 (π = 22/7). Q = luas persegi bersisi 12. Hubungannya?', o: pq(0), s: '22/7 × 7 × 7 = 22 × 7.', vb: BG([{ j: 'lingkaran', a: 2.4, t: 2.4, c: 'a', bawah: 'r = 7', isi: '154' }, { j: 'kotak', a: 2.1, t: 2.1, c: 'g', bawah: '12', isi: '144' }]), j: 'P = 154 dan Q = 144. <b>P &gt; Q</b>.' },
    { v: BG([{ j: 'kotak', a: 2.4, t: 2.4, c: 'b', isi: 'P' }, { j: 'kotak', a: 3, t: 1.8, c: 'g', isi: 'Q' }]), q: 'Persegi dan persegi panjang (bukan persegi) kelilingnya sama. P = luas persegi, Q = luas persegi panjang. Hubungannya?', o: pq(0), s: 'Coba keliling 20: persegi 5 × 5, persegi panjang 6 × 4 atau 9 × 1.', vb: TB(['Bangun|Luas', 'b:5 × 5|25', 'g:6 × 4|24', 'g:9 × 1|9'], { h: 1 }), j: 'Pada keliling yang sama, <b>persegi selalu paling luas</b>.' }],
  ringkas: [['#4 × s', 'Keliling persegi. <b>Luas s²</b>'], ['#2(p + l)', 'Keliling persegi panjang. <b>Luas p × l</b>'], ['#½ a t', 'Luas segitiga: <b>jangan lupa setengah</b>'], ['#K = K', 'Keliling sama, <b>persegi paling luas</b>']]
});
}
