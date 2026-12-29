/* Misi Pasar Kota (Soal Cerita). Format: GM.logika di assets/game/logika.js, papan di assets/game/peraga.js. Opsi pertama selalu benar. */
{
const { R, T, TB, B, O, VN, JL, GL, SP } = GM.peraga, H = 'Soal Cerita', W = GM.W;

GM.logika('pasar', H, 'cer-jadwal', 'Jadwal berulang (KPK)', {
  buka: 'Pasar ini ramai. Ada bus, ronda, dan lampu yang berulang. <b>Kapan mereka bertemu lagi?</b>',
  kenali: [['jam', 'Selang', '<b>Jarak waktu</b> antara satu kejadian dan kejadian berikutnya.'], ['#4 8 12', 'Kelipatan', 'Waktu-waktu kejadian: 1 × selang, 2 × selang, dan seterusnya.'], ['#KPK', 'KPK', '<b>Kelipatan Persekutuan Terkecil</b>: waktu pertama keduanya bersamaan.'], ['hari30', 'Sisa bagi 7', 'Untuk mencari <b>nama hari</b>. 12 hari = 1 minggu lebih 5 hari.']],
  contoh: { soal: 'Bus A datang tiap 12 menit, bus B tiap 18 menit. Keduanya datang bersama pukul 08.00. Kapan bersama lagi?', tahap: [
    [TB(['Bus A|0|12|24|36|48', 'Bus B|0|18|36|54|72'], { k: 1 }), 'Tulis menit kedatangan tiap bus.'],
    [TB(['Bus A|0|12|24|y:36|48', 'Bus B|0|18|y:36|54|72'], { k: 1 }), 'Angka sama yang pertama: <b>36</b>. Itulah KPK.'],
    [[R('12 = b:2 × b:2 × g:3', { i: 'a' }), R('18 = b:2 × g:3 × g:3', { i: 'b' }), R('KPK = 2 × 2 × 3 × 3 = y:36', { i: 'k' })], 'Cara cepat: <b>faktor prima</b>, ambil yang terbanyak dari tiap balok.'],
    [R('08.00 + b:36_menit = y:08.36'), 'Tambahkan ke waktu awal: <b>08.36</b>.']] },
  bersama: { soal: 'Lampu merah berkedip tiap 15 menit, lampu biru tiap 20 menit. Keduanya berkedip bersama pukul 07.30.', tahap: [
    { v: TB(['r:Merah|15|30|45|60|75', 'b:Biru|20|40|60|80|100']), q: 'Menit ke berapa keduanya sama?', p: 'Cari angka yang muncul di kedua baris.', o: ['60', '30', '40', '300'], vb: TB(['r:Merah|15|30|45|y:60|75', 'b:Biru|20|40|y:60|80|100']), j: 'KPK dari 15 dan 20 adalah <b>60</b>.' },
    { v: R('07.30 + b:60_menit = ?'), q: 'Pukul berapa mereka berkedip bersama lagi?', p: '60 menit = 1 jam.', o: ['08.30', '08.00', '07.90', '09.30'], vb: R('07.30 + b:1_jam = y:08.30'), j: '07.30 ditambah 1 jam = <b>08.30</b>.' }] },
  sendiri: [
    { v: TB(['Ani|4|8|12|16', 'Budi|6|12|18|24'], { k: 1 }), q: 'Ani ronda tiap 4 hari, Budi tiap 6 hari. Hari ini Senin mereka ronda bersama. Hari apa mereka bersama lagi?', o: ['Sabtu', 'Minggu', 'Senin', 'Jumat'], s: 'KPK-nya 12 hari. 12 = 7 + 5.', vb: [TB(['Ani|4|8|y:12|16', 'Budi|6|y:12|18|24'], { k: 1 }), R('Senin + 5 = y:Sabtu')], j: '12 hari = 1 minggu + 5 hari. Senin + 5 = <b>Sabtu</b>.' },
    { v: O('b:10_menit g:15_menit a:25_menit'), q: 'Tiga angkot berangkat tiap 10, 15, dan 25 menit. Bersama pukul 06.00. Kapan bersama lagi?', o: ['08.30', '07.30', '06.50', '09.00'], s: '10 = 2 × 5, 15 = 3 × 5, 25 = 5 × 5. KPK = 2 × 3 × 5 × 5.', vb: [R('KPK = 2 × 3 × 5 × 5 = y:150'), R('150_menit = y:2_jam|30_menit', { i: 'p' })], j: '150 menit = 2 jam 30 menit. Jadi <b>08.30</b>.' }],
  ringkas: [['#KPK', 'Bersama lagi = <b>KPK selang</b>'], ['jam', 'Ubah <b>menit ke jam</b>'], ['#+ awal', '<b>Tambahkan</b> ke waktu awal'], ['hari30', 'Nama hari: <b>sisa bagi 7</b>']]
});

GM.logika('pasar', H, 'cer-jarak', 'Jarak, kecepatan, dan waktu', {
  buka: 'Dua mobil barang menuju pasar. Kita gambar jalannya dulu, baru menghitung.',
  kenali: [['peta', 'Jarak (s)', '<b>Panjang jalan</b> yang ditempuh, biasanya km.'], ['mobil', 'Kecepatan (v)', 'Jarak yang ditempuh <b>tiap jam</b>. 60 km/jam = 60 km setiap jam.'], ['jam', 'Waktu (t)', '<b>Lama perjalanan</b>. 30 menit = 0,5 jam.'], ['#s = v × t', 'Rumus dasar', 'Jarak = <b>kecepatan × waktu</b>.'], ['#→ ←', 'Berpapasan', 'Bertemu dari arah <b>berlawanan</b>. Kecepatan dijumlahkan.'], ['#→ →', 'Menyusul', 'Mengejar dari belakang. Kecepatan <b>dikurangkan</b>.']],
  kotak: { tambah: ['Jumlahkan kecepatan', 'v + v', W.g], kurang: ['Kurangkan kecepatan', 'v − v', W.r] },
  contoh: { soal: 'Jarak dua kota 240 km. Mobil biru 50 km/jam dan merah 70 km/jam berangkat pukul 08.00, saling mendekat. Kapan berpapasan?', tahap: [
    [JL({ m: [['b', '50', 0, 1], ['r', '70', 1, -1]], k: '240 km' }), 'Gambar jalannya. Keduanya <b>saling mendekat</b>.'],
    [[JL({ m: [['b', '50', .208, 1], ['r', '70', .708, -1]], k: '240 km' }), R('b:50 + r:70 = y:120')], 'Dalam 1 jam, jarak berkurang 50 + 70 = <b>120 km</b>.'],
    [[JL({ m: [['b', '50', .33, 1], ['r', '70', .51, -1]], k: '240 km' }), R('240 ÷ y:120 = g:2_jam')], 'Waktu = 240 ÷ 120 = <b>2 jam</b>.'],
    [[JL({ m: [['b', '50', .33, 1], ['r', '70', .51, -1]], k: '240 km' }), R('08.00 + g:2_jam = y:10.00')], 'Berpapasan pukul <b>10.00</b>.']] },
  bersama: { soal: 'Truk hijau berangkat pukul 07.00 dengan 40 km/jam. Mobil merah menyusul pukul 08.00 dari tempat yang sama dengan 60 km/jam.', tahap: [
    { v: JL({ lajur: 1, m: [['g', '40', .25, 1], ['r', '60', 0, 1]] }), q: 'Pukul 08.00, truk sudah sejauh apa?', p: 'Truk berjalan 1 jam lebih dulu.', o: ['40 km', '60 km', '20 km', '100 km'], vb: JL({ lajur: 1, m: [['g', '40', .25, 1], ['r', '60', 0, 1]], k: 'selisih 40 km' }), j: '40 × 1 jam = <b>40 km</b>.' },
    { v: JL({ lajur: 1, m: [['g', '40', .25, 1], ['r', '60', 0, 1]], k: 'selisih 40 km' }), q: 'Tiap jam, selisihnya berkurang berapa?', p: 'Searah: kurangkan kecepatannya.', o: ['20 km', '100 km', '40 km', '60 km'], vb: JL({ lajur: 1, m: [['g', '40', .5, 1], ['r', '60', .375, 1]], k: 'selisih 20 km' }), j: '60 − 40 = <b>20 km</b> tiap jam.' },
    { v: JL({ lajur: 1, m: [['g', '40', .5, 1], ['r', '60', .375, 1]], k: 'selisih 20 km' }), q: 'Pukul berapa truk tersusul?', p: '40 ÷ 20 = 2 jam, dihitung dari 08.00.', o: [['10.00'], ['09.00', '2 jam dihitung dari <b>08.00</b>, saat mobil merah berangkat.'], '11.00', '12.00'], vb: JL({ lajur: 1, m: [['g', '40', .75, 1], ['r', '60', .75, 1]], k: '120 km' }), j: '08.00 + 2 jam = <b>10.00</b>.' }] },
  main: [{ t: 'pilah', berdiri: [-.6, .5], judul: 'Jumlah atau selisih?', tanya: 'Kecepatannya diapakan?', tempat: { tambah: 'Jumlahkan', kurang: 'Kurangkan' }, butir: [
    ['map', '#→ ←', 'Dua kereta saling mendekat', 'tambah', 'Berlawanan arah: <b>jumlahkan</b>.'], ['map', '#→ →', 'Polisi mengejar mobil di depannya', 'kurang', 'Searah: <b>kurangkan</b>.'], ['map', '#← →', 'Dua motor berangkat dari satu titik ke arah berlawanan', 'tambah', 'Jaraknya bertambah dari dua sisi: <b>jumlahkan</b>.'], ['map', '#→ →', 'Pelari A menyusul pelari B', 'kurang', 'Searah: <b>kurangkan</b>.']] }],
  sendiri: [
    { v: JL({ m: [['b', '? km/jam', .4, 1]], k: '150 km' }), q: 'Jarak 150 km ditempuh dalam 2 jam 30 menit. Kecepatan rata-ratanya?', o: ['60 km/jam', '65 km/jam', '75 km/jam', '50 km/jam'], s: '2 jam 30 menit = 2,5 jam.', vb: R('150 ÷ 2,5 = y:60'), j: '150 ÷ 2,5 = <b>60 km/jam</b>.' },
    { v: JL({ m: [['a', '90 km/jam', .3, 1]], k: '? km' }), q: 'Mobil melaju 90 km/jam selama 40 menit. Berapa jaraknya?', o: ['60 km', '36 km', '45 km', '54 km'], s: '40 menit = 40/60 = 2/3 jam.', vb: R('90 × 2/3 = y:60'), j: '90 × 2/3 = <b>60 km</b>.' },
    { v: JL({ m: [['b', '40', 0, 1], ['r', '50', 1, -1]], k: '180 km' }), q: 'Dua mobil saling mendekat, 40 dan 50 km/jam. Jaraknya 180 km. Berpapasan setelah …', o: ['2 jam', '18 jam', '3 jam', '4,5 jam'], s: 'Jumlahkan kecepatannya.', vb: R('180 ÷ ( 40 + 50 ) = y:2_jam'), j: '180 ÷ 90 = <b>2 jam</b>.' }],
  ringkas: [['#s = v × t', '<b>Rumus dasar</b>'], ['#→ ←', 'Berpapasan: <b>jumlahkan</b>'], ['#→ →', 'Menyusul: <b>kurangkan</b>'], ['jam', 'Ubah <b>menit ke jam</b> dulu']]
});

GM.logika('pasar', H, 'cer-umur', 'Umur dan perbandingan', {
  buka: 'Pedagang di sini suka memberi teka-teki umur. Kita jawab dengan <b>kotak-kotak yang sama besar</b>.',
  kenali: [['#3 : 5', 'Perbandingan', '3 : 5 berarti yang satu <b>3 bagian</b>, yang lain <b>5 bagian</b> sama besar.'], ['#1 kotak', 'Satu bagian', '<b>Nilai satu kotak</b>. Kalau ini ketemu, semuanya ketemu.'], ['timbang', 'Selisih umur', 'Beda umur dua orang <b>selalu tetap</b> sampai kapan pun.'], ['hari30', 'Tahun lalu dan lagi', 'Tambah atau kurangi umur <b>semua orang</b>.']],
  contoh: { soal: 'Umur Ani : Budi = 3 : 5. Selisih umur mereka 8 tahun. Berapa umur masing-masing?', tahap: [
    [TB(['Ani|b:_|b:_|b:_|.|.', 'Budi|g:_|g:_|g:_|g:_|g:_'], { k: 1 }), 'Gambar <b>3 kotak</b> untuk Ani dan <b>5 kotak</b> untuk Budi.'],
    [[TB(['Ani|b:_|b:_|b:_|.|.', 'Budi|g:_|g:_|g:_|y:_|y:_'], { k: 1 }), R('y:_ y:_ = 8_tahun')], 'Selisihnya <b>2 kotak</b>, yaitu 8 tahun.'],
    [[TB(['Ani|b:4|b:4|b:4|.|.', 'Budi|g:4|g:4|g:4|y:4|y:4'], { k: 1 }), R('8 ÷ 2 = y:4')], 'Satu kotak = 8 ÷ 2 = <b>4 tahun</b>.'],
    [[TB(['Ani|b:4|b:4|b:4|.|.', 'Budi|g:4|g:4|g:4|y:4|y:4'], { k: 1 }), R('b:Ani_=_12 g:Budi_=_20')], 'Ani 3 × 4 = <b>12</b>. Budi 5 × 4 = <b>20</b>.']] },
  bersama: { soal: 'Umur ibu 4 kali umur anaknya. Selisih umur mereka 27 tahun.', tahap: [
    { v: TB(['Anak|b:_|.|.|.', 'Ibu|g:_|g:_|g:_|g:_'], { k: 1 }), q: 'Selisihnya berapa kotak?', p: '4 kotak dikurangi 1 kotak.', o: ['3 kotak', '4 kotak', '5 kotak'], vb: TB(['Anak|b:_|.|.|.', 'Ibu|g:_|y:_|y:_|y:_'], { k: 1 }), j: '4 − 1 = <b>3 kotak</b>.' },
    { v: [TB(['Anak|b:_|.|.|.', 'Ibu|g:_|y:_|y:_|y:_'], { k: 1 }), R('y:_ y:_ y:_ = 27')], q: 'Umur anak sekarang?', p: 'Satu kotak = 27 ÷ 3.', o: ['9 tahun', '27 tahun', '7 tahun', '12 tahun'], vb: TB(['Anak|b:9|.|.|.', 'Ibu|g:9|y:9|y:9|y:9'], { k: 1 }), j: '27 ÷ 3 = <b>9 tahun</b>. Ibu 36 tahun.' },
    { v: TB(['|Sekarang|9 tahun lagi', 'Anak|9|?', 'Ibu|36|?'], { h: 1, k: 1 }), q: 'Sembilan tahun lagi, perbandingan umur ibu dan anak?', p: 'Tambahkan 9 pada keduanya: 45 dan 18.', o: ['5 : 2', '4 : 1', '3 : 1', '9 : 4'], vb: TB(['|Sekarang|9 tahun lagi', 'Anak|9|y:18', 'Ibu|36|y:45'], { h: 1, k: 1 }), j: '45 : 18 = <b>5 : 2</b>. Perbandingan berubah, selisih tetap 27.' }] },
  sendiri: [
    { v: TB(['Ayah|40', 'Anak|10'], { k: 1 }), q: 'Ayah 40 tahun, anak 10 tahun. Berapa tahun lagi umur ayah 3 kali umur anak?', o: ['5 tahun', '10 tahun', '3 tahun', '15 tahun'], s: 'Selisih tetap 30 = 2 kotak. Satu kotak = 15, itulah umur anak nanti.', vb: TB(['|Sekarang|5 tahun lagi', 'Ayah|40|y:45', 'Anak|10|y:15'], { h: 1, k: 1 }), j: 'Anak menjadi 15, jadi <b>5 tahun lagi</b>. Cek: 45 = 3 × 15.' },
    { v: TB(['Adik|b:_|b:_|b:_|b:_|.', 'Kakak|g:_|g:_|g:_|g:_|g:_'], { k: 1 }), q: 'Umur adik : kakak = 4 : 5. Jumlahnya 36 tahun. Umur kakak?', o: ['20 tahun', '16 tahun', '18 tahun', '24 tahun'], s: 'Semuanya 9 kotak = 36.', vb: TB(['Adik|b:4|b:4|b:4|b:4|.', 'Kakak|g:4|g:4|g:4|g:4|g:4'], { k: 1 }), j: '36 ÷ 9 = 4. Kakak 5 × 4 = <b>20 tahun</b>.' },
    { v: R('b:5_tahun_lalu → g:Sekarang → a:6_tahun_lagi'), q: 'Lima tahun lalu Rina berumur 12. Berapa umurnya 6 tahun lagi?', o: ['23 tahun', '18 tahun', '13 tahun', '21 tahun'], s: 'Cari umur sekarang dulu.', vb: R('b:12 → g:17 → a:23'), j: '12 + 5 + 6 = <b>23 tahun</b>.' }],
  ringkas: [['#3 : 5', 'Ubah menjadi <b>kotak</b>'], ['timbang', 'Selisih umur <b>tetap</b>'], ['#1 kotak', 'Cari nilai <b>satu kotak</b>'], ['hari30', 'Tambah tahun pada <b>semua orang</b>']]
});

GM.logika('pasar', H, 'cer-campuran', 'Campuran dan kadar', {
  buka: 'Pedagang sirop mencampur dua larutan. Seberapa <b>manis</b> hasilnya?',
  kenali: [['gelas', 'Larutan', '<b>Zat yang dilarutkan</b> dalam air, misalnya gula dalam sirop.'], ['#15%', 'Kadar', '<b>Bagian zat murni</b> dalam larutan. Kadar 15% = 15 ml dari 100 ml.'], ['koin', 'Zat murni', 'Kadar × volume. Ini yang <b>boleh dijumlahkan</b>.'], ['larang', 'Kesalahan umum', 'Kadar <b>tidak boleh langsung dijumlahkan</b> atau dirata-rata.']],
  contoh: { soal: '600 ml sirop berkadar 15% dicampur 400 ml berkadar 40%. Berapa kadar campurannya?', tahap: [
    [GL([[.6, 'B', '15%', '600 ml'], [.4, 'a', '40%', '400 ml']]), 'Dua gelas dengan <b>volume dan kadar berbeda</b>.'],
    [[GL([[.6, 'B', '15%', '600 ml'], [.4, 'a', '40%', '400 ml']]), R('b:90 a:160')], 'Zat murni: 15% × 600 = <b>90</b> dan 40% × 400 = <b>160</b>.'],
    [[GL([[.6, 'B', '15%', '600 ml'], [.4, 'a', '40%', '400 ml'], [1, 'y', '?', '1.000 ml']]), R('b:90 + a:160 = y:250')], 'Tuang jadi satu. Zat murni <b>250</b>, volume <b>1.000</b>.'],
    [[GL([[.6, 'B', '15%', '600 ml'], [.4, 'a', '40%', '400 ml'], [1, 'y', '25%', '1.000 ml']]), R('250 ÷ 1.000 = y:25%')], 'Kadarnya <b>25%</b>. Selalu di antara 15% dan 40%.']] },
  bersama: { soal: '2 kg beras seharga Rp12.000/kg dicampur 3 kg beras seharga Rp15.000/kg.', tahap: [
    { v: TB(['Beras|Harga/kg|Total', '2 kg|12.000|?', '3 kg|15.000|?'], { h: 1 }), q: 'Berapa total harga seluruh beras?', p: '2 × 12.000 dan 3 × 15.000.', o: ['Rp69.000', 'Rp27.000', 'Rp66.000', 'Rp75.000'], vb: TB(['Beras|Harga/kg|Total', '2 kg|12.000|b:24.000', '3 kg|15.000|b:45.000', '5 kg||y:69.000'], { h: 1 }), j: '24.000 + 45.000 = <b>Rp69.000</b>.' },
    { v: TB(['Beras|Harga/kg|Total', '2 kg|12.000|b:24.000', '3 kg|15.000|b:45.000', '5 kg|?|y:69.000'], { h: 1 }), q: 'Harga campuran per kg?', p: 'Bagi dengan berat total, 5 kg.', o: [['Rp13.800'], ['Rp13.500', 'Itu rata-rata biasa. Beratnya <b>tidak sama</b>.'], 'Rp14.200', 'Rp27.000'], vb: TB(['Beras|Harga/kg|Total', '2 kg|12.000|24.000', '3 kg|15.000|45.000', '5 kg|y:13.800|69.000'], { h: 1 }), j: '69.000 ÷ 5 = <b>Rp13.800</b>.' }] },
  sendiri: [
    { v: GL([[.4, 'a', '30%', '200 ml'], [.2, 'B', 'Air 0%', '100 ml']]), q: '200 ml sirop 30% ditambah 100 ml air. Berapa kadarnya?', o: ['20%', '15%', '30%', '25%'], s: 'Zat murninya tetap 60 ml. Volumenya menjadi 300 ml.', vb: GL([[.4, 'a', '30%', '200 ml'], [.2, 'B', 'Air 0%', '100 ml'], [.6, 'y', '20%', '300 ml']]), j: '60 ÷ 300 = <b>20%</b>.' },
    { v: GL([[.5, 'B', '20%', ''], [.5, 'a', '50%', ''], [.9, 'y', '?', '']]), q: 'Larutan 20% dicampur larutan 50%. Kadar mana yang mungkin?', o: ['35%', '15%', '55%', '70%'], s: 'Kadar campuran selalu di antara keduanya.', j: 'Hanya <b>35%</b> yang berada di antara 20% dan 50%.' },
    { v: GL([[.6, 'B', '10%', '?'], [.4, 'a', '40%', '?'], [.9, 'y', '20%', '']]), q: 'Larutan 10% dan 40% dicampur menjadi 20%. Perbandingan volumenya (10% : 40%)?', o: [['2 : 1'], ['1 : 2', 'Yang lebih banyak adalah yang <b>lebih dekat</b> ke 20%, yaitu 10%.'], '1 : 4', '3 : 1'], s: 'Jarak silang: 40 − 20 = 20 dan 20 − 10 = 10.', vb: R('( 40 − 20 ) : ( 20 − 10 ) = y:2_:_1'), j: '20 : 10 = <b>2 : 1</b>. Cek: (20 + 40) ÷ 300 = 20%.' }],
  ringkas: [['koin', 'Hitung <b>zat murni</b> dulu'], ['gelas', 'Kadar = <b>zat murni ÷ total</b>'], ['timbang', 'Hasilnya <b>di antara</b> kedua kadar'], ['larang', 'Jangan <b>merata-rata</b> kadar']]
});

GM.logika('pasar', H, 'cer-himpunan', 'Himpunan, kombinasi, dan peluang', {
  buka: 'Berapa pembeli yang suka kopi, teh, atau <b>dua-duanya</b>? Lingkaran akan menjawabnya.',
  kenali: [['venn', 'Diagram Venn', 'Gambar <b>lingkaran beririsan</b> untuk dua kelompok.'], ['#A ∩ B', 'Irisan', 'Anggota yang masuk <b>kedua kelompok</b>.'], ['orang', 'Kombinasi', 'Memilih orang <b>tanpa memperhatikan urutan</b>.'], ['lencana', 'Permutasi', 'Memilih <b>dengan urutan atau jabatan</b> yang berbeda.'], ['#3/8', 'Peluang', 'Yang <b>diinginkan</b> dibagi <b>semua kemungkinan</b>.']],
  kotak: { kombi: ['Kombinasi', 'Kombinasi', W.b], permu: ['Permutasi', 'Permutasi', W.r] },
  contoh: { soal: 'Dari 40 pembeli, 25 suka kopi, 20 suka teh, dan 10 suka keduanya. Berapa yang tidak suka keduanya?', tahap: [
    [VN('Kopi', 'Teh', { ab: 'y:10' }), 'Isi <b>irisan dulu</b>: 10 orang suka keduanya.'],
    [VN('Kopi', 'Teh', { a: '15', ab: 'y:10' }), 'Hanya kopi: 25 − 10 = <b>15</b>.'],
    [VN('Kopi', 'Teh', { a: '15', ab: 'y:10', b: '10' }), 'Hanya teh: 20 − 10 = <b>10</b>.'],
    [VN('Kopi', 'Teh', { a: '15', ab: 'y:10', b: '10', l: 'r:5' }), 'Di dalam lingkaran ada 35 orang. Di luar: 40 − 35 = <b>5</b>.']] },
  bersama: { soal: 'Dari 30 warga, 18 suka bola, 15 suka voli, dan 6 suka keduanya.', tahap: [
    { v: VN('Bola', 'Voli', { a: '?', ab: 'y:6' }), q: 'Berapa yang hanya suka bola?', p: '18 dikurangi yang suka keduanya.', o: ['12', '18', '24', '9'], vb: VN('Bola', 'Voli', { a: '12', ab: 'y:6' }), j: '18 − 6 = <b>12</b>.' },
    { v: VN('Bola', 'Voli', { a: '12', ab: 'y:6', b: '?' }), q: 'Berapa yang hanya suka voli?', p: '15 dikurangi 6.', o: ['9', '15', '21', '12'], vb: VN('Bola', 'Voli', { a: '12', ab: 'y:6', b: '9' }), j: '15 − 6 = <b>9</b>.' },
    { v: VN('Bola', 'Voli', { a: '12', ab: 'y:6', b: '9', l: '?' }), q: 'Berapa yang tidak suka keduanya?', p: 'Jumlahkan isi lingkaran, lalu kurangkan dari 30.', o: ['3', '6', '0', '5'], vb: VN('Bola', 'Voli', { a: '12', ab: 'y:6', b: '9', l: 'g:3' }), j: '30 − (12 + 6 + 9) = <b>3</b>.' }] },
  main: [{ t: 'pilah', berdiri: [-.6, .5], judul: 'Urutan penting?', tanya: 'Kombinasi atau permutasi?', tempat: { kombi: 'Kombinasi', permu: 'Permutasi' }, butir: [
    ['map', 'orang', 'Memilih 3 orang untuk kerja bakti', 'kombi', 'Tugasnya sama, <b>urutan tidak penting</b>.'], ['map', 'lencana', 'Memilih ketua dan sekretaris', 'permu', 'Jabatannya <b>berbeda</b>.'], ['map', 'nilai', 'Menentukan juara 1, 2, dan 3', 'permu', '<b>Urutan penting</b>.'], ['map', 'serah', 'Dua orang bersalaman', 'kombi', 'A dengan B <b>sama saja</b> dengan B dengan A.']] }],
  sendiri: [
    { v: O('Ani Budi Citra Dedi Eka'), q: 'Dari 5 orang dipilih 2 orang untuk piket. Ada berapa cara?', o: ['10', '20', '25', '7'], s: '5 × 4 ÷ 2, karena urutan tidak penting.', vb: R('5 × 4 ÷ 2 = y:10'), j: 'C(5,2) = <b>10 cara</b>.' },
    { v: R('r:_ r:_ r:_ b:_ b:_ b:_ b:_ b:_'), q: 'Kotak berisi 3 bola merah dan 5 bola biru. Diambil satu. Peluang mendapat merah?', o: ['3/8', '3/5', '5/8', '1/3'], s: 'Semua bola ada 8.', vb: R('r:3 ÷ 8 = y:3/8'), j: '3 merah dari 8 bola: <b>3/8</b>.' },
    { v: VN('Apel', 'Jeruk', { ab: '?', l: '8' }), q: 'Dari 50 pembeli, 30 membeli apel, 24 membeli jeruk, dan 8 tidak membeli keduanya. Berapa yang membeli keduanya?', o: ['12', '4', '6', '16'], s: 'Yang membeli ada 42. Padahal 30 + 24 = 54.', vb: VN('Apel', 'Jeruk', { a: '18', ab: 'y:12', b: '12', l: '8' }), j: '54 − 42 = <b>12</b> orang terhitung dua kali.' }],
  ringkas: [['venn', 'Isi <b>irisan</b> lebih dulu'], ['#A+B−AB', 'Irisan <b>dikurangi sekali</b>'], ['orang', 'Kombinasi: <b>urutan tidak penting</b>'], ['#3/8', 'Peluang: <b>diinginkan ÷ semua</b>']]
});

GM.logika('pasar', H, 'cer-kerja', 'Pekerjaan dan debit', {
  buka: 'Banyak tangan, pekerjaan cepat selesai. Seberapa cepat? Kita hitung <b>bagian tiap jam</b>.',
  kenali: [['#1/6', 'Laju kerja', '<b>Bagian pekerjaan yang selesai tiap jam</b>. Selesai dalam 6 jam berarti 1/6 tiap jam.'], ['orang', 'Hari-orang', 'Total pekerjaan = <b>banyak orang × hari</b>.'], ['gelas', 'Debit', '<b>Banyak air tiap satuan waktu</b>, misalnya liter per menit.'], ['putar', 'Berbalik nilai', 'Orang <b>bertambah</b>, waktu <b>berkurang</b>.'], ['grafik', 'Senilai', 'Barang <b>bertambah</b>, harga juga <b>bertambah</b>.']],
  kotak: { senilai: ['Senilai', 'Senilai', W.b], balik: ['Berbalik nilai', 'Berbalik', W.r] },
  contoh: { soal: 'Ani mengecat kios dalam 6 jam, Budi dalam 3 jam. Kalau bersama, berapa jam?', tahap: [
    [TB(['Ani|b:1|.|.|.|.|.', 'Budi|g:1|g:1|.|.|.|.'], { k: 1 }), 'Bagi kios menjadi <b>6 petak</b>. Tiap jam Ani mengecat 1 petak, Budi 2 petak.'],
    [[TB(['Kios|b:1|g:1|g:1|_|_|_'], { k: 1 }), R('b:1/6 + g:1/3 = y:1/2')], 'Satu jam bersama: <b>3 dari 6 petak</b>, yaitu 1/2.'],
    [[TB(['Kios|b:1|g:1|g:1|b:2|g:2|g:2'], { k: 1 }), R('1 ÷ y:1/2 = r:2_jam')], 'Jam kedua sisanya selesai. Jadi <b>2 jam</b>.'],
    [T('Jumlahkan lajunya, jangan jamnya', 'y'), 'Kesalahan umum: 6 + 3 = 9 jam. Bersama justru <b>lebih cepat</b>.']] },
  bersama: { soal: 'Renovasi pasar dikerjakan 12 orang selama 20 hari. Kalau pekerjanya 15 orang, berapa hari?', tahap: [
    { v: R('b:12_orang × g:20_hari = ?'), q: 'Total pekerjaannya?', p: 'Orang × hari.', o: ['240 hari-orang', '32 hari-orang', '300 hari-orang', '180 hari-orang'], vb: R('b:12_orang × g:20_hari = y:240'), j: '12 × 20 = <b>240</b>.' },
    { v: R('b:15_orang × ? = y:240'), q: 'Dengan 15 orang, waktunya bertambah atau berkurang?', p: 'Lebih banyak orang.', o: ['Berkurang', 'Bertambah', 'Tetap'], j: 'Berbalik nilai: orang bertambah, hari <b>berkurang</b>.' },
    { v: R('b:15_orang × ? = y:240'), q: 'Berapa hari?', p: '240 ÷ 15.', o: ['16 hari', '25 hari', '17 hari', '15 hari'], vb: R('b:15_orang × g:16_hari = y:240'), j: '240 ÷ 15 = <b>16 hari</b>.' }] },
  main: [{ t: 'pilah', berdiri: [-.6, .5], judul: 'Senilai atau berbalik?', tanya: 'Hubungan apa ini?', tempat: { senilai: 'Senilai', balik: 'Berbalik nilai' }, butir: [
    ['map', 'apel', 'Banyak apel dan harga totalnya', 'senilai', 'Apel bertambah, harga <b>ikut bertambah</b>.'], ['map', 'orang', 'Banyak pekerja dan lama pekerjaan', 'balik', 'Pekerja bertambah, waktu <b>berkurang</b>.'], ['map', 'mobil', 'Kecepatan dan waktu tempuh', 'balik', 'Makin cepat, waktu <b>makin singkat</b>.'], ['map', 'mobil', 'Jarak dan bensin yang dipakai', 'senilai', 'Makin jauh, bensin <b>makin banyak</b>.']] }],
  sendiri: [
    { v: GL([[.5, 'b', '+ 1/4', 'Keran'], [.5, 'r', '− 1/12', 'Bocor']]), q: 'Keran mengisi bak dalam 4 jam. Lubang bocor mengosongkan bak penuh dalam 12 jam. Kalau keduanya terbuka, bak penuh dalam …', o: [['6 jam'], ['3 jam', 'Kebocoran harus <b>dikurangkan</b>.'], '8 jam', '16 jam'], s: '1/4 − 1/12 = 3/12 − 1/12.', vb: [R('b:1/4 − r:1/12 = y:1/6'), R('1 ÷ y:1/6 = 6_jam', { i: 'p' })], j: 'Tiap jam terisi 1/6 bak, jadi <b>6 jam</b>.' },
    { v: R('b:10_orang × g:12_hari = y:120'), q: 'Pekerjaan 10 orang selama 12 hari harus selesai dalam 8 hari. Berapa tambahan pekerja?', o: [['5 orang'], ['15 orang', 'Itu <b>totalnya</b>. Yang ditanya tambahannya.'], '4 orang', '8 orang'], s: '120 ÷ 8 = 15 orang, lalu kurangi 10.', vb: R('b:15 − b:10 = y:5'), j: 'Butuh 15 orang, jadi tambah <b>5 orang</b>.' },
    { v: GL([[.75, 'b', '8 menit', '240 liter']]), q: 'Air 240 liter terkumpul dalam 8 menit. Berapa debitnya?', o: ['30 liter/menit', '248 liter/menit', '24 liter/menit', '32 liter/menit'], s: 'Debit = volume ÷ waktu.', vb: R('240 ÷ 8 = y:30'), j: '240 ÷ 8 = <b>30 liter/menit</b>.' }],
  ringkas: [['#1/a + 1/b', 'Jumlahkan <b>laju</b>'], ['#−', 'Pembuang <b>dikurangkan</b>'], ['orang', 'Total = <b>orang × hari</b>'], ['putar', 'Orang naik, waktu <b>turun</b>']]
});

GM.logika('pasar', H, 'cer-untung', 'Untung, rugi, diskon, dan bunga', {
  buka: 'Ada diskon besar hari ini! Hati-hati, <b>diskon bertingkat tidak boleh dijumlahkan</b>.',
  kenali: [['koin', 'Modal', '<b>Harga beli</b>. Selalu dianggap 100%.'], ['grafik', 'Untung', 'Harga jual <b>di atas</b> modal. Persennya dihitung dari modal.'], ['palsu', 'Rugi', 'Harga jual <b>di bawah</b> modal.'], ['toko', 'Diskon', '<b>Potongan harga</b>. Diskon 20% berarti membayar 80%.'], ['uang', 'Bunga', '<b>Tambahan uang</b> dari tabungan atau pinjaman, biasanya dihitung per tahun.']],
  contoh: { soal: 'Baju Rp200.000 diskon 20%, lalu diskon lagi 10%. Berapa yang dibayar?', tahap: [
    [B('b:Awal:200'), 'Harga awal <b>200 ribu</b>.'],
    [B('b:Awal:200 a:−20%:160'), 'Diskon 20%: bayar 80%. 0,8 × 200 = <b>160 ribu</b>.'],
    [B('b:Awal:200 a:−20%:160 g:−10%:144'), 'Diskon 10% dihitung <b>dari 160</b>, bukan dari 200. 0,9 × 160 = <b>144 ribu</b>.'],
    [[B('b:Awal:200 a:−20%:160 g:−10%:144'), R('0,8 × 0,9 = y:0,72')], 'Totalnya bayar 72%, jadi diskonnya <b>28%</b>, bukan 30%.']] },
  bersama: { soal: 'Bu Tuti membeli tas Rp80.000 dan menjualnya Rp100.000.', tahap: [
    { v: B('b:Modal:80 g:Jual:100'), q: 'Berapa untungnya?', p: 'Jual dikurangi modal.', o: ['Rp20.000', 'Rp180.000', 'Rp25.000', 'Rp10.000'], vb: B('b:Modal:80 g:Jual:100 y:Untung:20'), j: '100.000 − 80.000 = <b>Rp20.000</b>.' },
    { v: B('b:Modal:80 g:Jual:100 y:Untung:20'), q: 'Berapa persen untungnya?', p: 'Bagi dengan modal, bukan harga jual.', o: [['25%'], ['20%', 'Itu dibagi harga jual. Pembaginya harus <b>modal</b>.'], '80%', '125%'], vb: R('20 ÷ b:80 = y:25%'), j: '20 ÷ 80 = <b>25%</b>.' }] },
  sendiri: [
    { v: B('b:Tabungan:2000 y:Bunga:0', { v: '2.000.000 ?' }), q: 'Tabungan Rp2.000.000 berbunga 6% per tahun. Berapa bunganya setelah 9 bulan?', o: [['Rp90.000'], ['Rp120.000', 'Itu bunga <b>setahun penuh</b>.'], 'Rp54.000', 'Rp180.000'], s: 'Bunga setahun 120.000. Ambil 9/12-nya.', vb: R('120.000 × 9/12 = y:90.000'), j: '120.000 × 9/12 = <b>Rp90.000</b>.' },
    { v: B('b:Modal:100 r:Jual:90', { v: '? 90.000' }), q: 'Sepatu dijual Rp90.000 dan rugi 10%. Berapa modalnya?', o: [['Rp100.000'], ['Rp99.000', '10% dihitung dari <b>modal</b>, bukan dari harga jual.'], 'Rp81.000', 'Rp95.000'], s: '90.000 adalah 90% dari modal.', vb: B('b:Modal:100 r:Jual:90', { v: '100.000 90.000' }), j: '90.000 ÷ 0,9 = <b>Rp100.000</b>.' },
    { v: O('b:Bayar b:Bayar g:Gratis'), q: 'Promo “beli 2 gratis 1”. Setara dengan diskon sekitar …', o: ['33%', '50%', '30%', '25%'], s: 'Dapat 3 barang, membayar 2.', vb: R('g:1 ÷ 3 = y:33%'), j: '1 dari 3 barang gratis: <b>sekitar 33%</b>.' }],
  ringkas: [['koin', 'Modal = <b>100%</b>'], ['#÷ modal', 'Persen untung dibagi <b>modal</b>'], ['#0,8 × 0,9', 'Diskon bertingkat <b>dikalikan</b>'], ['hari30', 'Bunga: perhatikan <b>berapa bulan</b>']]
});

{
const kota = (...b) => TB(b), x = 'u:_';
GM.logika('pasar', H, 'cer-optimasi', 'Optimasi biaya dan hitung rute', {
  buka: 'Pembeli cerdas membandingkan dulu. Hari ini kita cari <b>belanja termurah</b> dan <b>menghitung banyak rute</b>.',
  kenali: [['timbang', 'Optimasi', 'Mencari pilihan <b>paling hemat</b> yang tetap memenuhi syarat.'], ['#Rp/isi', 'Harga satuan', 'Harga paket <b>dibagi isinya</b>. Pakai untuk membandingkan.'], ['kado', 'Gabungan', 'Yang termurah sering <b>campuran</b> paket dan satuan, bukan satu jenis saja.'], ['peta', 'Rute', 'Satu cara <b>dari awal sampai tujuan</b>.'], ['#1+2=3', 'Angka titik', 'Banyak rute ke sebuah titik = <b>jumlah rute dari titik sebelumnya</b>.']],
  contoh: { soal: 'Butuh 10 buku. Paket isi 4 harganya Rp10.000, satuan Rp3.000. Berapa biaya termurah?', tahap: [
    [TB(['Pilihan|Isi|Harga', 'Paket|4|10.000', 'Satuan|1|3.000'], { h: 1, k: 1 }), 'Harga satuan dalam paket: 10.000 ÷ 4 = <b>2.500</b>. Lebih murah daripada 3.000.'],
    [TB(['Cara|Isi|Biaya', '10_satuan|10|30.000', '3_paket|12|30.000'], { h: 1, k: 1 }), 'Semua satuan: 30.000. Tiga paket juga 30.000, malah <b>lebih 2 buku</b>.'],
    [TB(['Cara|Isi|Biaya', '10_satuan|10|30.000', '3_paket|12|30.000', '2_paket_+_2|10|?'], { h: 1, k: 1 }), 'Coba <b>campuran</b>: 2 paket (8 buku) ditambah 2 satuan.'],
    [TB(['Cara|Isi|Biaya', '10_satuan|10|30.000', '3_paket|12|30.000', '2_paket_+_2|10|y:26.000'], { h: 1, k: 1 }), '20.000 + 6.000 = <b>Rp26.000</b>. Ini yang termurah.']] },
  bersama: { soal: 'Dari rumah (R) ke pasar di pojok kanan bawah. Jalan hanya boleh ke kanan atau ke bawah. Ada berapa rute?', tahap: [
    { v: kota('g:R|1|1', `1|?|${x}`, `1|${x}|${x}`), q: 'Titik di tepi hanya punya 1 rute. Berapa rute ke titik tengah?', p: 'Bisa datang dari atas (1 rute) atau dari kiri (1 rute).', o: ['2', '1', '3', '4'], vb: kota('g:R|1|1', `1|y:2|${x}`, `1|${x}|${x}`), j: 'Dari atas 1, dari kiri 1. Jumlahnya <b>2</b>.' },
    { v: kota('g:R|1|1', '1|y:2|?', `1|${x}|${x}`), q: 'Berapa rute ke titik di kanan tengah?', p: 'Jumlahkan angka di atas dan di kirinya.', o: ['3', '2', '4', '1'], vb: kota('g:R|1|1', '1|y:2|y:3', `1|${x}|${x}`), j: 'Atas 1, kiri 2: 1 + 2 = <b>3</b>.' },
    { v: kota('g:R|1|1', '1|2|y:3', '1|y:3|?'), q: 'Jadi, berapa rute ke pasar?', p: 'Atas 3 dan kiri 3.', o: ['6', '9', '3', '5'], vb: kota('g:R|1|1', '1|2|3', '1|3|y:6'), j: '3 + 3 = <b>6 rute</b>.' }] },
  sendiri: [
    { v: TB(['Mobil|Muat|Sewa', 'Besar|6|300.000', 'Kecil|4|180.000'], { h: 1, k: 1 }), q: 'Rombongan 14 orang menyewa mobil. Berapa biaya termurah?', o: [['Rp660.000'], ['Rp720.000', 'Itu 4 mobil kecil, masih ada <b>2 kursi kosong</b>.'], 'Rp780.000', 'Rp900.000'], s: 'Cari campuran yang kursinya pas 14.', vb: TB(['Besar|Kecil|Muat|Biaya', '0|4|16|720.000', '1|2|14|y:660.000', '2|1|16|780.000'], { h: 1 }), j: '1 besar + 2 kecil = 300.000 + 360.000 = <b>Rp660.000</b>.' },
    { v: kota('g:R|1|1', '1|k:X|?', '1|?|?'), q: 'Titik tengah ditutup. Berapa rute dari R ke pojok kanan bawah, hanya ke kanan atau ke bawah?', o: ['2', '6', '4', '3'], s: 'Titik yang ditutup bernilai 0.', vb: kota('g:R|1|1', '1|k:X|1', '1|1|y:2'), j: 'Kanan tengah 1 + 0 = 1. Bawah tengah 0 + 1 = 1. Jadi 1 + 1 = <b>2 rute</b>.' },
    { v: R('b:Desa → 3_jalan → g:Kota → 4_jalan → r:Pantai'), q: 'Dari Desa ke Kota ada 3 jalan. Dari Kota ke Pantai ada 4 jalan. Berapa rute dari Desa ke Pantai lewat Kota?', o: [['12'], ['7', 'Jalannya dipakai <b>berurutan</b>, jadi dikalikan.'], '24', '9'], s: 'Tiap jalan pertama bisa disambung 4 jalan kedua.', vb: R('3 × 4 = y:12'), j: '3 × 4 = <b>12 rute</b>.' }],
  ringkas: [['timbang', 'Bandingkan <b>harga satuan</b>'], ['kado', 'Coba <b>campuran</b> yang pas'], ['peta', 'Angka titik = <b>atas + kiri</b>'], ['#3 × 4', 'Jalan berurutan <b>dikalikan</b>']]
});
}
}
