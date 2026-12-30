/* Pelengkap 43 misi TIU: langkah Jurus (tanda soal, cara ingat, jebakan), kuis kilat, dan kartu koleksi.
 * Dimuat sesudah semua misi TIU dan assets/game/babak.js.
 * L(id misi, tanda soal, cara ingat (juga menjadi isi kartu), jebakan, [[tanya, [benar, salah, salah, salah], alasan], ...], [label besar, nama kartu, ikon])
 * Kunci soal kilat dihitung ulang oleh ..\alat-soal\game\cek-lengkap-tiu.js. */
{
const semua = Object.values(GM.misi).flat();
const L = (id, tanda, ingat, jebak, soal, k) => {
  const l = semua.find(x => x.id === id).langkah;
  l.splice(l.findIndex(s => s.t === 'sendiri'), 0, { t: 'jurus', ikon: k[2], nama: k[1], tanda, ingat, jebak });
  GM.kartu[id] = [k[1], k[0], null, k[2], ingat, 'TIU'];
  l.push({ t: 'kilat', judul: 'Kuis kilat', soal }, { t: 'kartu', id: [id] });
};

/* ---------- Bank Angka ---------- */
L('num-campuran', 'Pecahan, desimal, dan persen muncul dalam satu hitungan.',
  '<b>Ku-Pa-Ka-Ta</b>: <b>Ku</b>rung, <b>Pa</b>ngkat, <b>Ka</b>li-bagi, <b>Ta</b>mbah-kurang. Keluarga 1/8: ganjilnya <b>1, 3, 5, 7</b> menjadi 12,5, 37,5, 62,5, 87,5.',
  'Menghitung dari kiri tanpa melihat tanda. 10 + 6 × 2 bukan 32, tetapi <b>22</b>.', [
  ['Bentuk pecahan dari 87,5%?', ['7/8', '5/8', '3/4', '8/9'], '87,5% = 100% − 12,5% = 8/8 − 1/8 = <b>7/8</b>.'],
  ['Berapa 20 − 4 × 0,25?', ['19', '4', '16', '12'], 'Kali dulu: 4 × 0,25 = 1. Lalu 20 − 1 = <b>19</b>.'],
  ['Berapa 6 ÷ 1/3?', ['18', '2', '9', '3'], 'Bagi 1/3 sama dengan kali 3. Jadi 6 × 3 = <b>18</b>.'],
  ['Berapa 37,5% × 80?', ['30', '35', '24', '32'], '37,5% = 3/8. 80 ÷ 8 × 3 = <b>30</b>.']], ['3/8', 'Ku-Pa-Ka-Ta', '#× ÷|+ −']);

L('num-persen', 'Ada tanda % atau kata naik, turun, dan “dari”.',
  'Pecah menjadi <b>10% dan 5%</b>, atau <b>tukar posisi</b>: 16% dari 25 = 25% dari 16.',
  'Naik 10% lalu turun 10% tidak kembali ke awal. Hasilnya <b>99%</b>, karena turunnya dihitung dari harga baru.', [
  ['Berapa 48% dari 25?', ['12', '10', '14', '24'], 'Tukar: 25% dari 48 = 48 ÷ 4 = <b>12</b>.'],
  ['Berapa 15% dari 340?', ['51', '34', '47', '68'], '10% = 34, 5% = 17. Jumlahnya <b>51</b>.'],
  ['Harga naik 10%, lalu turun 10%. Harga akhirnya berapa persen dari harga awal?', ['99%', '100%', '101%', '90%'], '1,1 × 0,9 = 0,99, yaitu <b>99%</b>.'],
  ['Sebanyak 30% dari sebuah bilangan adalah 45. Berapa bilangannya?', ['150', '135', '13,5', '75'], '45 ÷ 3 = 15 untuk 10%. Jadi 100% = <b>150</b>.']], ['a% × b', 'Tukar posisi', '#%']);

L('num-taksir', 'Tertulis “paling dekat dengan”, atau angkanya nyaris bulat.',
  '<b>Lihat opsi dulu.</b> Opsi jauh, bulatkan berani. Opsi rapat, bulatkan teliti.',
  'Menghitung persis sampai koma terakhir. Waktu habis, padahal opsinya berjauhan.', [
  ['Hasil 49,8% × 602 paling dekat dengan …', ['300', '250', '350', '400'], 'Taksir 50% × 600 = <b>300</b>.'],
  ['Hasil 8.013 ÷ 19,9 paling dekat dengan …', ['400', '40', '450', '350'], 'Taksir 8.000 ÷ 20 = <b>400</b>.'],
  ['Hasil 5,9 × 7,9 ditaksir menjadi 48. Hasil aslinya …', ['Kurang dari 48', 'Lebih dari 48', 'Tepat 48', 'Lebih dari 50'], 'Kedua angka dibulatkan <b>ke atas</b>, jadi hasil aslinya lebih kecil.'],
  ['Hasil 33,1% × 899 paling dekat dengan …', ['300', '270', '330', '360'], '33,1% dekat dengan 1/3. 900 ÷ 3 = <b>300</b>.']], ['≈', 'Lihat opsi dulu', '#≈']);

L('num-setara', 'Ditanya bentuk yang hasilnya sama, bukan hasil hitungnya.',
  'Kali itu <b>jungkat-jungkit</b>: satu naik, satu turun. Bagi itu <b>kembar</b>: keduanya diperlakukan sama.',
  'Pada pembagian, mengalikan satu angka dan membagi angka lain. Hasilnya berubah.', [
  ['Mana yang sama dengan 25 × 44?', ['100 × 11', '50 × 88', '100 × 22', '75 × 11'], '25 dikali 4, maka 44 dibagi 4: <b>100 × 11</b>.'],
  ['Mana yang sama dengan 4,8 ÷ 0,16?', ['480 ÷ 16', '48 ÷ 16', '480 ÷ 1,6', '4,8 ÷ 16'], 'Keduanya dikali 100: <b>480 ÷ 16</b>.'],
  ['Mana yang sama dengan 46 × 101?', ['46 × 100 + 46', '46 × 100 + 1', '46 × 100 − 46', '46 + 101'], '101 = 100 + 1, jadi ditambah satu kali 46.'],
  ['Mana yang sama dengan 18 × 35?', ['9 × 70', '36 × 70', '9 × 35', '20 × 33'], '18 dibagi 2, maka 35 dikali 2: <b>9 × 70</b>.']], ['↑ ↓', 'Jungkat-jungkit', '#↑ ↓']);

L('kuan-nilai', 'Dua kolom P dan Q, semuanya berisi angka.',
  '<b>Semua angka diketahui, pasti bisa ditentukan.</b> Untuk pecahan, kali silang ke atas.',
  'Memilih “tidak dapat ditentukan” karena angkanya rumit.', [
  ['P = 3/8 dan Q = 2/5. Hubungannya?', ['P lebih kecil daripada Q', 'P lebih besar daripada Q', 'P sama dengan Q', 'Tidak dapat ditentukan'], 'Kali silang: 3 × 5 = 15 dan 2 × 8 = 16. P <b>lebih kecil</b>.'],
  ['P = 36% dari 75 dan Q = 75% dari 36. Hubungannya?', ['P sama dengan Q', 'P lebih besar daripada Q', 'P lebih kecil daripada Q', 'Tidak dapat ditentukan'], 'a% dari b = b% dari a. Keduanya <b>27</b>.'],
  ['P = 0,7 dan Q = 0,69. Hubungannya?', ['P lebih besar daripada Q', 'P lebih kecil daripada Q', 'P sama dengan Q', 'Tidak dapat ditentukan'], 'Samakan angka di belakang koma: 0,70 dan 0,69.'],
  ['P dan Q hanya berisi angka yang diketahui. Opsi mana yang langsung dicoret?', ['Tidak dapat ditentukan', 'P lebih besar daripada Q', 'P lebih kecil daripada Q', 'P sama dengan Q'], 'Nilainya hanya satu, jadi <b>pasti bisa</b> dibandingkan.']], ['P ? Q', 'Kali silang', '#P ? Q']);

L('kuan-variabel', 'Ada huruf, kuadrat, atau batas seperti “x di antara”.',
  'Uji <b>empat sekawan</b>: <b>negatif, nol, pecahan, positif</b>. Hubungan berubah? Tidak dapat ditentukan.',
  'Hanya mencoba angka positif. x² = 25 berarti x = 5 <b>atau −5</b>.', [
  ['Jika x² = 81, berapa nilai x yang mungkin?', ['9 atau −9', '9 saja', '−9 saja', '81 atau −81'], '(−9)² juga <b>81</b>.'],
  ['Jika x³ = −8, berapa nilai x?', ['−2', '2', '2 atau −2', '−4'], 'Pangkat tiga hanya punya satu nilai: (−2)³ = −8.'],
  ['x bilangan bulat, lebih dari 3 dan kurang dari 6. Nilai x yang mungkin?', ['4 atau 5', '4 saja', '3, 4, 5, atau 6', '5 atau 6'], '3 dan 6 tidak ikut. Tersisa <b>4 dan 5</b>.'],
  ['Untuk x = 1/2, mana yang lebih besar, x atau x²?', ['x', 'x²', 'Sama besar', 'Tidak dapat ditentukan'], '(1/2)² = 1/4. Pecahan antara 0 dan 1 <b>mengecil</b> bila dikuadratkan.']], ['x = ?', 'Empat sekawan', '#x²']);

L('kc-data', 'Ada pernyataan (1) dan (2), dan ditanya apakah datanya cukup.',
  '<b>Satu, lupakan, dua, gabung.</b> Yang dicari “cukup atau tidak”, bukan angkanya.',
  'Masih memakai isi pernyataan (1) saat menguji pernyataan (2).', [
  ['Kapan data disebut cukup?', ['Menghasilkan tepat satu jawaban', 'Menghasilkan dua jawaban', 'Memuat banyak angka', 'Memuat dua pernyataan'], 'Cukup berarti jawabannya <b>satu dan pasti</b>.'],
  ['Berapa nilai x? (1) x + 3 = 10. (2) x² = 49. Mana yang cukup?', ['Hanya (1)', 'Hanya (2)', 'Masing-masing cukup', 'Digabung pun tidak cukup'], '(1) memberi 7. (2) memberi 7 atau −7, jadi tidak cukup.'],
  ['Berapa keliling persegi? (1) Sisinya 6 cm. (2) Luasnya 36 cm². Mana yang cukup?', ['Masing-masing cukup', 'Hanya (1)', 'Hanya (2)', 'Digabung pun tidak cukup'], 'Luas 36 berarti sisi 6. Panjang <b>tidak mungkin negatif</b>.'],
  ['Berapa nilai a? (1) a + b = 10. (2) a − b = 4. Mana yang cukup?', ['Keduanya harus digabung', 'Hanya (1)', 'Hanya (2)', 'Digabung pun tidak cukup'], 'Dijumlahkan: 2a = 14, jadi a = <b>7</b>.']], ['(1) (2)', 'Satu, lupakan, dua, gabung', '#(1)|(2)']);

/* ---------- Stasiun Deret ---------- */
L('der-aritm', 'Angkanya naik atau turun pelan.',
  '<b>Turun tangga</b>: selisih belum tetap? Cari selisih dari selisihnya.',
  'Berhenti setelah melihat dua selisih pertama. Cek sampai suku terakhir.', [
  ['Lanjutkan: 7, 12, 17, 22, …', ['27', '26', '28', '32'], 'Selisih tetap 5. 22 + 5 = <b>27</b>.'],
  ['Lanjutkan: 1, 3, 7, 13, 21, …', ['31', '29', '33', '27'], 'Selisihnya 2, 4, 6, 8, lalu 10. 21 + 10 = <b>31</b>.'],
  ['Lanjutkan: 50, 46, 41, 35, …', ['28', '29', '30', '27'], 'Selisihnya −4, −5, −6, lalu −7. 35 − 7 = <b>28</b>.'],
  ['Selisih suatu deret 3, 5, 7. Selisih berikutnya?', ['9', '8', '10', '7'], 'Selisihnya bertambah <b>2</b> setiap kali.']], ['+ +', 'Turun tangga', '#+3 +5']);

L('der-kali', 'Angkanya meloncat jauh atau mengecil cepat.',
  '<b>Loncat jauh, pikirkan kali.</b> Bagi suku besar dengan suku sebelumnya, lalu lihat sisanya.',
  'Mengira pengalinya selalu tetap. Bisa juga × 2, × 3, × 4.', [
  ['Lanjutkan: 3, 6, 12, 24, …', ['48', '36', '30', '96'], 'Selalu dikali 2. 24 × 2 = <b>48</b>.'],
  ['Lanjutkan: 2, 5, 11, 23, …', ['47', '46', '45', '35'], 'Dikali 2 lalu ditambah 1. 23 × 2 + 1 = <b>47</b>.'],
  ['Lanjutkan: 1, 2, 6, 24, …', ['120', '96', '48', '144'], 'Dikali 2, 3, 4, lalu 5. 24 × 5 = <b>120</b>.'],
  ['Lanjutkan: 320, 160, 80, 40, …', ['20', '10', '30', '0'], 'Selalu dibagi 2. 40 ÷ 2 = <b>20</b>.']], ['× ×', 'Loncat jauh', '#×2 ×3']);

L('der-fibo', 'Tidak ada selisih atau pengali yang rapi.',
  '<b>Ayah + ibu = anak.</b> Dua suku sebelumnya melahirkan suku berikutnya.',
  'Lupa bahwa hasilnya bisa ditambah angka tetap, atau dikalikan.', [
  ['Lanjutkan: 2, 5, 7, 12, 19, …', ['31', '26', '29', '38'], '12 + 19 = <b>31</b>.'],
  ['Lanjutkan: 1, 3, 3, 9, 27, …', ['243', '81', '36', '162'], 'Dua suku dikalikan. 9 × 27 = <b>243</b>.'],
  ['Lanjutkan: 1, 2, 4, 7, 12, …', ['20', '19', '21', '17'], 'Dua suku dijumlahkan lalu ditambah 1. 7 + 12 + 1 = <b>20</b>.'],
  ['Lanjutkan: 20, 12, 8, 4, …', ['4', '2', '0', '6'], 'Dua suku dikurangkan. 8 − 4 = <b>4</b>.']], ['A + B', 'Ayah + ibu = anak', '#1 2 3']);

L('der-lompat', 'Angkanya naik turun, atau deretnya panjang.',
  'Seperti <b>langkah kaki</b>: kiri satu deret, kanan satu deret. Tandai berselang.',
  'Meneruskan larik yang salah. Hitung dulu yang kosong giliran siapa.', [
  ['Lanjutkan: 2, 10, 4, 9, 6, 8, …', ['8', '7', '10', '5'], 'Larik ganjil 2, 4, 6, lalu <b>8</b>.'],
  ['Lanjutkan: 1, 30, 2, 25, 4, 20, …', ['8', '15', '6', '5'], 'Larik ganjil 1, 2, 4, lalu <b>8</b>.'],
  ['Lanjutkan: 5, 3, 10, 6, 15, 9, 20, …', ['12', '25', '11', '18'], 'Giliran larik genap: 3, 6, 9, lalu <b>12</b>.'],
  ['Tanda paling umum bahwa deret berisi dua larik?', ['Angkanya naik turun', 'Semua angkanya genap', 'Selisihnya tetap', 'Angkanya mengecil terus'], 'Naik turun biasanya berarti dua deret <b>bergantian</b>.']], ['1-3-5', 'Langkah kaki', '#1·3·5']);

L('der-vert', 'Ditulis ke bawah, atau memuat 1, 4, 9 dan 1, 8, 27.',
  'Hafalkan <b>1-4-9-16-25</b> (kuadrat), <b>1-8-27-64-125</b> (kubik), dan <b>2-3-5-7-11</b> (prima).',
  'Pola khusus sering digeser satu angka: 2, 5, 10, 17 adalah kuadrat <b>ditambah 1</b>.', [
  ['Lanjutkan: 0, 3, 8, 15, 24, …', ['35', '34', '36', '33'], 'Kuadrat dikurangi 1. 36 − 1 = <b>35</b>.'],
  ['Lanjutkan: 1, 8, 27, 64, …', ['125', '100', '81', '128'], 'Bilangan kubik. 5 × 5 × 5 = <b>125</b>.'],
  ['Lanjutkan: 5, 7, 11, 13, 17, …', ['19', '21', '20', '23'], 'Bilangan prima. Setelah 17 adalah <b>19</b>.'],
  ['Lanjutkan: 2, 9, 28, 65, …', ['126', '125', '127', '102'], 'Kubik ditambah 1. 125 + 1 = <b>126</b>.']], ['1-4-9', 'Tiga hafalan', '#1 4 9']);

L('der-tabel', 'Angka berada dalam kotak baris dan kolom.',
  '<b>Cari yang lengkap, uji, buktikan.</b> Mulai dari baris tanpa tanda tanya.',
  'Memakai rumus yang hanya cocok di satu baris.', [
  ['Baris 1: 4, 5, 20. Baris 2: 3, 7, 21. Baris 3: 6, 8, …', ['48', '14', '42', '56'], 'Rumusnya kali. 6 × 8 = <b>48</b>.'],
  ['Baris 1: 9, 4, 13. Baris 2: 6, 8, 14. Baris 3: 7, 5, …', ['12', '35', '2', '13'], 'Rumusnya tambah. 7 + 5 = <b>12</b>.'],
  ['Baris 1: 2, 3, 7. Baris 2: 4, 5, 21. Baris 3: 3, 6, …', ['19', '18', '17', '9'], 'Kali lalu tambah 1. 3 × 6 + 1 = <b>19</b>.'],
  ['Rumus sudah cocok di baris pertama. Langkah berikutnya?', ['Uji di baris lengkap lain', 'Langsung pakai di baris kosong', 'Ganti rumus', 'Pilih opsi terbesar'], 'Satu baris bisa <b>kebetulan</b>. Buktikan di baris kedua.']], ['↔ ↕', 'Cari, uji, buktikan', '#↔ ↕']);

L('der-suken', 'Ditanya suku ke-20 atau jumlah banyak suku.',
  'Antara <b>n tiang</b> hanya ada <b>n − 1 jarak</b>. Jadi U<sub>n</sub> = a + (n − 1) × b.',
  'Mengalikan beda dengan n, bukan <b>n − 1</b>.', [
  ['Deret 4, 7, 10, … Berapa suku ke-11?', ['34', '37', '33', '31'], '4 + 10 × 3 = <b>34</b>.'],
  ['Deret 2, 6, 18, … Berapa suku ke-5?', ['162', '54', '486', '26'], '2 × 3⁴ = 2 × 81 = <b>162</b>.'],
  ['Berapa jumlah 1 + 2 + 3 + … + 20?', ['210', '200', '190', '400'], '20 × 21 ÷ 2 = <b>210</b>.'],
  ['Dari suku ke-1 sampai suku ke-15 ada berapa lompatan?', ['14', '15', '16', '13'], 'Suku pertama belum melompat, jadi <b>15 − 1</b>.']], ['n − 1', 'Tiang dan jarak', '#n − 1']);

/* ---------- Kantor Detektif ---------- */
L('sil-kuantor', 'Ada kata semua, sebagian, atau tidak ada.',
  '<b>Semua</b> = di dalam. <b>Sebagian</b> = beririsan. <b>Tidak ada</b> = terpisah.',
  'Membalik “semua”. Semua kucing hewan, tetapi tidak semua hewan kucing.', [
  ['Semua dokter lulusan S1. Mana yang pasti benar?', ['Sebagian lulusan S1 adalah dokter', 'Semua lulusan S1 adalah dokter', 'Tidak ada lulusan S1 yang dokter', 'Sebagian dokter bukan lulusan S1'], 'Lingkaran dokter berada <b>di dalam</b> lingkaran lulusan S1.'],
  ['Semua apel adalah buah. Tidak ada buah yang beracun. Simpulannya?', ['Tidak ada apel yang beracun', 'Sebagian apel beracun', 'Semua buah adalah apel', 'Semua yang tidak beracun adalah apel'], 'Apel di dalam buah, dan buah <b>terpisah</b> dari yang beracun.'],
  ['Gambar lingkaran untuk “sebagian A adalah B”?', ['Dua lingkaran beririsan', 'Dua lingkaran terpisah', 'A di luar B', 'Hanya satu lingkaran'], 'Sebagian berarti ada <b>irisan</b>.'],
  ['Sebagian A adalah B. Sebagian B adalah C. Simpulan tentang A dan C?', ['Tidak ada simpulan pasti', 'Sebagian A adalah C', 'Semua A adalah C', 'Tidak ada A yang C'], 'Irisan A-B dan B-C <b>belum tentu bertemu</b>.']], ['◯', 'Tiga lingkaran', '#◯ ◯']);

L('sil-kondisi', 'Kalimatnya berpola “jika …, maka …”.',
  '<b>Maju dengan ya, mundur dengan tidak.</b> Dua arah lain buntu.',
  'Akibat terjadi, lalu menyimpulkan sebabnya terjadi. Jalan basah belum tentu karena hujan.', [
  ['Jika lampu merah, mobil berhenti. Lampu merah. Jadi …', ['Mobil berhenti', 'Mobil tidak berhenti', 'Lampu mati', 'Tidak ada simpulan pasti'], '<b>Maju dengan ya</b>.'],
  ['Jika lampu merah, mobil berhenti. Mobil tidak berhenti. Jadi …', ['Lampu tidak merah', 'Lampu merah', 'Lampu rusak', 'Tidak ada simpulan pasti'], '<b>Mundur dengan tidak</b>.'],
  ['Jika lampu merah, mobil berhenti. Mobil berhenti. Jadi …', ['Tidak ada simpulan pasti', 'Lampu merah', 'Lampu tidak merah', 'Lampu rusak'], 'Mobil bisa berhenti karena <b>sebab lain</b>.'],
  ['Jika rajin, maka lulus. Jika lulus, maka bekerja. Simpulannya?', ['Jika rajin, maka bekerja', 'Jika bekerja, maka rajin', 'Jika tidak rajin, maka tidak bekerja', 'Jika lulus, maka rajin'], 'Rantainya <b>disambung</b>, bagian tengah hilang.']], ['P → Q', 'Maju ya, mundur tidak', '#P → Q']);

L('sil-atau', 'Ada kata “dan”, “atau”, serta “ingkaran”.',
  'Diingkari berarti <b>tukar baju</b>: “dan” jadi “atau”, “semua” jadi “ada yang tidak”.',
  'Mengingkari “semua hadir” menjadi “semua tidak hadir”. Yang benar <b>ada yang tidak hadir</b>.', [
  ['Ingkaran “Ani makan dan minum”?', ['Ani tidak makan atau tidak minum', 'Ani tidak makan dan tidak minum', 'Ani makan atau minum', 'Ani makan, tetapi tidak minum'], '“Dan” berubah menjadi <b>“atau”</b>.'],
  ['Ingkaran “Semua berkas lengkap”?', ['Ada berkas yang tidak lengkap', 'Semua berkas tidak lengkap', 'Tidak ada berkas yang lengkap', 'Sebagian besar berkas lengkap'], '“Semua” berubah menjadi <b>“ada yang tidak”</b>.'],
  ['Kapan “A dan B” bernilai benar?', ['Hanya bila keduanya benar', 'Bila salah satu benar', 'Bila keduanya salah', 'Selalu benar'], '“Dan” menuntut <b>dua-duanya</b>.'],
  ['“Jika hujan, maka libur” setara dengan …', ['Tidak hujan atau libur', 'Hujan dan libur', 'Hujan atau libur', 'Tidak hujan dan tidak libur'], 'Jika P maka Q sama dengan <b>bukan P atau Q</b>.']], ['dan ↔ atau', 'Tukar baju', '#↔']);

L('ana-urut', 'Beberapa orang menempati kursi, lantai, atau giliran.',
  '<b>Pasti dulu, pasangan kemudian, sisa terakhir.</b> Gambar kotaknya.',
  'Menganggap “sebelum” berarti “tepat sebelum”. Bisa saja ada orang di antaranya.', [
  ['Syarat mana yang dikerjakan paling dulu?', ['Dedi di kursi 2', 'Ani sebelum Budi', 'Citra tidak di samping Eka', 'Fajar setelah Gita'], 'Syarat yang <b>langsung menyebut tempat</b>.'],
  ['Tiga kursi berjajar. Budi di kursi 2, dan Ani tepat di kiri Budi. Citra di kursi berapa?', ['3', '1', '2', 'Tidak dapat ditentukan'], 'Ani di kursi 1, sisanya kursi <b>3</b>.'],
  ['A sebelum B, dan C sebelum A. Siapa yang terakhir?', ['B', 'A', 'C', 'Tidak dapat ditentukan'], 'Urutannya C, A, <b>B</b>.'],
  ['“Ani sebelum Budi” berarti …', ['Boleh ada orang di antaranya', 'Ani menempel dengan Budi', 'Ani paling depan', 'Budi paling belakang'], 'Yang menempel hanya <b>“tepat sebelum”</b>.']], ['1-2-3', 'Pasti, pasangan, sisa', '#1 2 3']);

L('ana-kelompok', 'Memilih sebagian orang dengan beberapa aturan.',
  '<b>Uji opsinya, bukan menyusun sendiri.</b> Langgar satu aturan, gugur.',
  '“Jika A ikut, B ikut” dianggap berlaku dua arah. B boleh ikut <b>tanpa A</b>.', [
  ['Aturan: jika A ikut, B ikut. Tim mana yang melanggar?', ['A dan C', 'A dan B', 'B dan C', 'C dan D'], 'A ikut <b>tanpa B</b>.'],
  ['Aturan: C dan D tidak boleh bersama. Tim mana yang melanggar?', ['C dan D', 'A dan C', 'B dan D', 'A dan B'], 'Paling banyak <b>salah satu</b> yang ikut.'],
  ['Aturan: E ikut jika dan hanya jika F ikut. Tim mana yang melanggar?', ['A dan E', 'E dan F', 'A dan B', 'B dan C'], 'E dan F harus ikut <b>dua-duanya atau tidak sama sekali</b>.'],
  ['Cara tercepat mengerjakan soal pemilihan tim?', ['Menguji tiap opsi dengan aturan', 'Menulis semua susunan', 'Menebak dari nama', 'Memakai aturan terakhir saja'], 'Opsi yang melanggar <b>satu aturan</b> langsung dicoret.']], ['✓ ✗', 'Uji opsinya', '#✓ ✗']);

L('ana-cocok', 'Tiap orang punya satu pilihan yang berbeda.',
  '<b>Satu centang, empat arah silang</b>: coret sisa baris dan sisa kolomnya.',
  'Menyimpan petunjuk “bukan” di kepala. Langsung beri tanda silang.', [
  ['Tiga orang, tiga hobi berbeda. Ani bukan melukis dan bukan menari. Pilihan lain hanya memasak. Hobi Ani?', ['Memasak', 'Melukis', 'Menari', 'Tidak dapat ditentukan'], 'Dua dicoret, <b>tersisa satu</b>.'],
  ['Budi sudah pasti memilih bus. Apa yang dicoret?', ['Pilihan lain Budi, dan bus untuk orang lain', 'Hanya pilihan lain Budi', 'Hanya bus untuk orang lain', 'Tidak ada'], 'Coret sisa <b>baris dan kolom</b>.'],
  ['Syarat: umur paling tinggi 35 tahun. Umur berapa yang gugur?', ['36 tahun', '35 tahun', '34 tahun', '20 tahun'], '“Paling tinggi 35” berarti 35 <b>masih boleh</b>.'],
  ['A, B, C memegang kunci merah, biru, hijau. A bukan merah. B memegang biru. Kunci A?', ['Hijau', 'Merah', 'Biru', 'Tidak dapat ditentukan'], 'Biru sudah dipegang B, merah dicoret. Tersisa <b>hijau</b>.']], ['✗ ✓', 'Tabel coret', '#✗ ✓']);

L('ana-peringkat', 'Ada kata lebih tinggi, lebih tua, atau lebih rendah.',
  'Ubah semuanya ke <b>satu arah tanda</b>, lalu sambung menjadi satu rantai.',
  'Membandingkan dua orang yang tidak pernah dihubungkan.', [
  ['Ani lebih berat daripada Budi. Citra lebih ringan daripada Budi. Siapa paling ringan?', ['Citra', 'Budi', 'Ani', 'Tidak dapat ditentukan'], 'Ani, Budi, <b>Citra</b>.'],
  ['A lebih tinggi daripada C. B lebih tinggi daripada C. Siapa yang tertinggi?', ['Tidak dapat ditentukan', 'A', 'B', 'C'], 'A dan B <b>tidak dihubungkan</b>.'],
  ['“Dedi lebih muda daripada Eka” sama artinya dengan …', ['Eka lebih tua daripada Dedi', 'Dedi lebih tua daripada Eka', 'Dedi seumur dengan Eka', 'Eka lebih muda daripada Dedi'], 'Kalimatnya hanya <b>dibalik</b>.'],
  ['A di atas B, B di atas C, D di atas A. Siapa peringkat ketiga?', ['B', 'A', 'C', 'D'], 'Urutannya D, A, <b>B</b>, C.']], ['A-B-C', 'Satu rantai', '#A B C']);

L('ind-generalisasi', 'Ada data dari sebagian orang, lalu diminta simpulan.',
  '<b>Simpulan tidak boleh lebih besar daripada datanya.</b>',
  'Terpikat kata <b>semua, pasti, selalu, hanya</b>.', [
  ['Dari 40 siswa SMA X yang ditanya, 36 suka membaca. Simpulan yang tepat?', ['Siswa SMA X cenderung suka membaca', 'Semua siswa SMA X suka membaca', 'Semua siswa di Indonesia suka membaca', 'Siswa SMA X pasti pintar'], '“Cenderung” dan “SMA X” <b>sesuai</b> dengan data.'],
  ['Kata mana yang biasanya paling aman untuk simpulan data?', ['Umumnya', 'Selalu', 'Pasti', 'Hanya'], '“Umumnya” masih memberi ruang untuk <b>pengecualian</b>.'],
  ['Survei hanya dilakukan di satu desa. Simpulannya berlaku untuk …', ['Desa itu', 'Satu provinsi', 'Seluruh Indonesia', 'Semua desa'], 'Jangan melebihi <b>cakupan</b> data.'],
  ['Sampel mana yang paling mewakili pegawai satu kantor?', ['50 pegawai yang dipilih acak dari semua bagian', '50 pegawai dari satu bagian', '5 pegawai terdekat', 'Pegawai yang mengajukan diri'], 'Acak dan dari <b>semua bagian</b>.']], ['cenderung', 'Sebesar datanya', '#≤']);

L('ind-sebab', 'Dua hal berubah bersamaan, lalu dikaitkan.',
  '<b>Ayam berkokok, matahari terbit.</b> Bersamaan, tetapi ayam bukan penyebabnya.',
  'Langsung percaya hubungan sebab-akibat tanpa pembanding.', [
  ['Penjualan payung dan jumlah jalan licin naik bersamaan. Faktor ketiganya?', ['Hujan', 'Harga payung', 'Lebar jalan', 'Jumlah toko'], '<b>Hujan</b> memengaruhi keduanya.'],
  ['Dua hal naik bersamaan disebut …', ['Korelasi', 'Sebab-akibat', 'Generalisasi', 'Prediksi'], 'Korelasi <b>belum tentu</b> sebab-akibat.'],
  ['Pupuk baru dan irigasi baru dipakai sekaligus, lalu panen naik. Simpulan yang tepat?', ['Penyebabnya belum bisa dipastikan', 'Pasti karena pupuk', 'Pasti karena irigasi', 'Keduanya tidak berpengaruh'], '<b>Dua perubahan</b> terjadi bersamaan.'],
  ['Untuk membuktikan vitamin X manjur, yang paling dibutuhkan adalah …', ['Kelompok yang tidak minum vitamin X', 'Warna kemasan', 'Harga vitamin X', 'Jumlah iklan'], 'Tanpa <b>pembanding</b>, sebabnya tidak bisa dipastikan.']], ['A ? B', 'Ayam berkokok', '#A ? B']);

L('ind-prediksi', 'Ada data beberapa waktu, lalu diminta perkiraan atau tindakan.',
  '<b>Lihat pola, perkirakan, siapkan, pantau.</b>',
  'Memilih tindakan yang berlebihan atau menunda tanpa alasan.', [
  ['Data 40, 44, 48, 52. Jika polanya berlanjut, berikutnya sekitar …', ['56', '54', '60', '52'], 'Naik 4 setiap kali. 52 + 4 = <b>56</b>.'],
  ['Pengunjung selalu naik setiap Desember. Pola ini disebut …', ['Musiman', 'Acak', 'Tetap', 'Menurun'], 'Berulang pada <b>waktu yang sama</b>.'],
  ['Antrean naik sedikit dalam satu minggu. Tindakan yang proporsional?', ['Memantau dan menyiapkan loket cadangan', 'Membangun gedung baru', 'Menutup layanan', 'Mengganti semua petugas'], 'Data satu minggu belum cukup untuk <b>langkah besar</b>.'],
  ['Sifat sebuah prediksi adalah …', ['Perkiraan yang beralasan', 'Kepastian', 'Tebakan bebas', 'Janji'], 'Prediksi bersandar pada <b>pola data</b>.']], ['↗', 'Lihat, siapkan, pantau', '#↗']);

L('ind-argumen', 'Ditanya yang memperkuat atau memperlemah.',
  'Cari kata <b>“jadi”</b>. Serang atau dukung <b>jembatannya</b>, bukan topiknya.',
  'Memilih opsi yang topiknya sama tetapi tidak menyentuh simpulan.', [
  ['Nilai naik setelah les. Jadi, les membuat nilai naik. Apa yang memperlemah?', ['Siswa tanpa les juga naik sama banyak', 'Les diadakan sore hari', 'Guru les ramah', 'Siswa les membawa buku'], 'Tanpa les pun naik, jadi les <b>belum tentu</b> penyebabnya.'],
  ['Nilai naik setelah les. Jadi, les membuat nilai naik. Apa yang memperkuat?', ['Siswa tanpa les nilainya tetap', 'Les diadakan sore hari', 'Biaya les murah', 'Banyak orang tua setuju'], 'Ada <b>pembanding</b> yang mendukung.'],
  ['Bagian mana yang harus ditemukan lebih dulu?', ['Simpulan', 'Contoh', 'Nama tokoh', 'Angka terbesar'], 'Tanpa simpulan, tidak jelas apa yang <b>diperkuat</b>.'],
  ['Cara umum memperlemah argumen sebab-akibat?', ['Menunjukkan penyebab lain', 'Mengulang alasannya', 'Memuji pembicaranya', 'Menambah contoh yang searah'], '<b>Penyebab lain</b> memutus hubungannya.']], ['jadi …', 'Serang jembatannya', '#+ −']);

L('ak-makna', 'Dua kata searti, berlawanan, atau bertingkat.',
  '<b>Buat kalimat, lalu ganti katanya.</b> Kalimatnya harus sama persis.',
  'Memilih kata yang akrab tetapi hubungannya berbeda.', [
  ['Senang : Gembira = Sedih : …', ['Duka', 'Tawa', 'Marah', 'Riang'], 'Hubungannya <b>sinonim</b>.'],
  ['Naik : Turun = Maju : …', ['Mundur', 'Cepat', 'Depan', 'Jalan'], 'Hubungannya <b>antonim</b>.'],
  ['Rintik : Deras = Berbisik : …', ['Berteriak', 'Diam', 'Mendengar', 'Berkata'], 'Kata kedua <b>lebih kuat</b>.'],
  ['Pasangan mana yang hubungannya tingkat?', ['Lapar : Kelaparan', 'Besar : Kecil', 'Pandai : Pintar', 'Meja : Kursi'], 'Kelaparan <b>lebih parah</b> daripada lapar.']], ['A : B', 'Buat kalimatnya', '#A : B']);

L('ak-fungsi', 'Ada alat, pekerjaan, hasil, atau tempat kerja.',
  'Tanya <b>“untuk apa, membuat apa, di mana”</b>.',
  'Dua opsi sama-sama cocok. Perjelas kalimatnya, misalnya “memotong” bukan “dipakai untuk”.', [
  ['Palu : Memukul = Sapu : …', ['Membersihkan', 'Lantai', 'Ijuk', 'Rumah'], 'Alat dan <b>gunanya</b>.'],
  ['Petani : Padi = Nelayan : …', ['Ikan', 'Perahu', 'Laut', 'Jaring'], 'Pelaku dan <b>hasilnya</b>.'],
  ['Hakim : Pengadilan = Pilot : …', ['Pesawat', 'Penumpang', 'Seragam', 'Tiket'], 'Pelaku dan <b>tempat kerjanya</b>.'],
  ['Barometer : Tekanan udara = Speedometer : …', ['Kecepatan', 'Mobil', 'Jarak', 'Bensin'], 'Alat ukur dan <b>yang diukur</b>.']], ['untuk …', 'Tiga pertanyaan', '#?']);

L('ak-bagian', 'Ada benda dan bagiannya, tempatnya, atau asalnya.',
  '<b>Jaga arahnya.</b> Kalau A bagian dari B, jawabannya juga harus <b>kecil : besar</b>.',
  'Pasangan yang benar tetapi urutannya terbalik.', [
  ['Jari : Tangan = Daun : …', ['Pohon', 'Hijau', 'Kebun', 'Angin'], 'Bagian dan <b>keseluruhan</b>.'],
  ['Madu : Lebah = Sutra : …', ['Ulat', 'Kain', 'Baju', 'Benang'], 'Hasil dan <b>asalnya</b>.'],
  ['Pesawat : Hanggar = Mobil : …', ['Garasi', 'Jalan', 'Bensin', 'Sopir'], 'Benda dan <b>tempat simpannya</b>.'],
  ['Roda : Sepeda. Pasangan mana yang arahnya sama?', ['Halaman : Buku', 'Buku : Halaman', 'Rumah : Atap', 'Pohon : Ranting'], '<b>Bagian dulu</b>, baru keseluruhan.']], ['kecil : besar', 'Jaga arahnya', '#: >']);

/* ---------- Pasar Kota ---------- */
L('cer-jarak', 'Ada km, jam, dan kecepatan.',
  'Segitiga <b>J di atas, K dan W di bawah</b>. Tutup yang dicari. <b>Berhadapan ditambah, mengejar dikurang.</b>',
  '2 jam 30 menit ditulis 2,3 jam. Yang benar <b>2,5 jam</b>.', [
  ['Mobil melaju 60 km/jam selama 1 jam 30 menit. Berapa jaraknya?', ['90 km', '78 km', '80 km', '120 km'], '60 × 1,5 = <b>90 km</b>.'],
  ['Dua motor saling mendekat, 30 dan 50 km/jam. Jaraknya 160 km. Bertemu setelah …', ['2 jam', '8 jam', '4 jam', '3 jam'], '160 ÷ (30 + 50) = <b>2 jam</b>.'],
  ['Budi tertinggal 20 km. Kecepatannya 60 km/jam, yang dikejar 50 km/jam. Menyusul setelah …', ['2 jam', '1 jam', '20 menit', '4 jam'], '20 ÷ (60 − 50) = <b>2 jam</b>.'],
  ['Berapa jam 45 menit itu?', ['0,75 jam', '0,45 jam', '4,5 jam', '0,5 jam'], '45 ÷ 60 = <b>0,75</b>.']], ['J = K × W', 'Segitiga J-K-W', '#J|K W']);

L('cer-umur', 'Ada kata umur, atau perbandingan seperti 3 : 5.',
  '<b>Cari nilai satu kotak.</b> Jumlah atau selisih dibagi banyak kotaknya.',
  'Hanya satu orang yang ditambah umur. <b>Semua orang</b> bertambah tua.', [
  ['Umur A : B = 2 : 3. Jumlahnya 40 tahun. Berapa umur A?', ['16 tahun', '24 tahun', '8 tahun', '20 tahun'], '40 ÷ 5 = 8. A = 2 × 8 = <b>16</b>.'],
  ['Umur A : B = 4 : 7. Selisihnya 9 tahun. Berapa umur B?', ['21 tahun', '12 tahun', '28 tahun', '16 tahun'], '9 ÷ 3 = 3. B = 7 × 3 = <b>21</b>.'],
  ['Selisih umur Ayah dan Tono 28 tahun. Sepuluh tahun lagi, selisihnya …', ['28 tahun', '38 tahun', '18 tahun', '48 tahun'], 'Selisih umur <b>selalu tetap</b>.'],
  ['Ibu 36 tahun, anak 8 tahun. Berapa tahun lagi umur ibu 3 kali umur anak?', ['6 tahun', '4 tahun', '8 tahun', '12 tahun'], 'Selisih 28 = 2 kotak, jadi anak 14 tahun. 14 − 8 = <b>6</b>.']], ['1 kotak', 'Nilai satu kotak', '#▢ ▢']);

L('cer-campuran', 'Dua larutan atau dua harga dicampur.',
  '<b>Jumlahkan gulanya, bukan persennya.</b> Zat murni ÷ total.',
  'Merata-rata kadar padahal volumenya berbeda.', [
  ['Ada 300 ml sirop berkadar gula 20%. Berapa ml gulanya?', ['60 ml', '20 ml', '30 ml', '280 ml'], '20% × 300 = <b>60 ml</b>.'],
  ['100 ml larutan 10% dicampur 300 ml larutan 30%. Berapa kadarnya?', ['25%', '20%', '40%', '15%'], '(10 + 90) ÷ 400 = <b>25%</b>.'],
  ['200 ml larutan 25% ditambah 50 ml air. Berapa kadarnya?', ['20%', '25%', '15%', '12,5%'], '50 ÷ 250 = <b>20%</b>.'],
  ['Larutan 15% dicampur larutan 45%. Kadar mana yang tidak mungkin?', ['60%', '20%', '30%', '40%'], 'Hasilnya selalu <b>di antara</b> 15% dan 45%.']], ['zat ÷ total', 'Jumlahkan gulanya', '#%|ml']);

L('cer-kerja', 'Bekerja bersama, keran air, atau menambah pekerja.',
  'Untuk dua pekerja: <b>kali dibagi tambah</b>. Untuk banyak orang: <b>orang × hari tetap</b>.',
  'Menjumlahkan waktunya. Bersama harus <b>lebih cepat</b> daripada sendiri.', [
  ['A selesai dalam 4 jam, B dalam 12 jam. Bersama selesai dalam …', ['3 jam', '8 jam', '16 jam', '6 jam'], '4 × 12 ÷ (4 + 12) = <b>3 jam</b>.'],
  ['6 orang selesai dalam 10 hari. Kalau 15 orang, selesai dalam …', ['4 hari', '25 hari', '5 hari', '6 hari'], 'Totalnya 60. 60 ÷ 15 = <b>4 hari</b>.'],
  ['Debit 25 liter per menit. Berapa lama mengisi bak 400 liter?', ['16 menit', '10 menit', '20 menit', '25 menit'], '400 ÷ 25 = <b>16 menit</b>.'],
  ['Pekerja ditambah, waktu berkurang. Hubungannya disebut …', ['Berbalik nilai', 'Senilai', 'Tetap', 'Acak'], 'Yang satu naik, yang lain <b>turun</b>.']], ['× ÷ +', 'Kali dibagi tambah', '#a×b|a+b']);

L('cer-untung', 'Ada modal, harga jual, diskon, atau bunga.',
  '<b>Modal selalu 100%.</b> Diskon berarti cari yang <b>dibayar</b>, lalu kalikan.',
  'Diskon 50% + 20% dianggap 70%. Yang benar <b>60%</b>.', [
  ['Modal Rp80.000, dijual Rp100.000. Berapa persen untungnya?', ['25%', '20%', '80%', '125%'], '20.000 ÷ 80.000 = <b>25%</b>. Dibagi modal.'],
  ['Diskon 50%, lalu diskon lagi 20%. Total diskonnya?', ['60%', '70%', '40%', '30%'], 'Bayar 0,5 × 0,8 = 40%. Diskonnya <b>60%</b>.'],
  ['Barang dijual Rp120.000 dan untung 20%. Berapa modalnya?', ['Rp100.000', 'Rp96.000', 'Rp144.000', 'Rp110.000'], '120% = 120.000, jadi 100% = <b>100.000</b>.'],
  ['Tabungan Rp1.000.000, bunga 12% per tahun. Berapa bunganya dalam 3 bulan?', ['Rp30.000', 'Rp120.000', 'Rp36.000', 'Rp40.000'], '120.000 × 3/12 = <b>30.000</b>.']], ['100%', 'Modal seratus persen', '#Rp']);

L('cer-optimasi', 'Ditanya biaya termurah atau banyak rute.',
  'Biaya: <b>coba campuran</b>. Rute: <b>berurutan dikali, pilihan ditambah</b>.',
  'Selalu memilih paket terbesar, padahal isinya berlebih.', [
  ['Butuh 7 pulpen. Paket isi 5 Rp8.000, satuan Rp2.000. Biaya termurah?', ['Rp12.000', 'Rp14.000', 'Rp16.000', 'Rp10.000'], 'Satu paket dan dua satuan: 8.000 + 4.000 = <b>12.000</b>.'],
  ['Dari A ke B ada 2 jalan. Dari B ke C ada 5 jalan. Berapa rute A ke C lewat B?', ['10', '7', '5', '25'], 'Jalan berurutan <b>dikalikan</b>: 2 × 5.'],
  ['Ke kota ada 3 rute bus dan 2 rute kereta. Pilih salah satu. Berapa pilihannya?', ['5', '6', '3', '9'], 'Pilihan yang terpisah <b>ditambahkan</b>: 3 + 2.'],
  ['Paket A isi 4 Rp10.000. Paket B isi 6 Rp13.200. Mana yang lebih murah per buah?', ['Paket B', 'Paket A', 'Sama saja', 'Tidak dapat ditentukan'], 'A Rp2.500 per buah, B <b>Rp2.200</b> per buah.']], ['min Rp', 'Coba campuran', '#→ →']);

/* ---------- Galeri Bentuk ---------- */
L('fs-rotasi', 'Bentuknya sama, tetapi arah atau letaknya berubah.',
  'Bayangkan <b>jarum jam</b>: 12, 3, 6, 9. Satu loncatan 90°, setengahnya 45°.',
  'Mengikuti semua unsur sekaligus. Ikuti <b>satu unsur</b> dulu, coret opsi, baru unsur kedua.', [
  ['Panah ke atas diputar 90° searah jarum jam. Sekarang menunjuk ke …', ['Kanan', 'Kiri', 'Bawah', 'Atas'], 'Dari jam 12 ke <b>jam 3</b>.'],
  ['Panah ke kanan diputar 180°. Sekarang menunjuk ke …', ['Kiri', 'Kanan', 'Atas', 'Bawah'], 'Setengah putaran berarti <b>berbalik</b>.'],
  ['Panah ke atas diputar 90° berlawanan arah jarum jam. Sekarang menunjuk ke …', ['Kiri', 'Kanan', 'Bawah', 'Atas'], 'Dari jam 12 mundur ke <b>jam 9</b>.'],
  ['Panah berputar 45° setiap langkah. Setelah berapa langkah kembali ke arah semula?', ['8', '4', '6', '45'], '360 ÷ 45 = <b>8</b>.']], ['90°', 'Jarum jam', '#↻']);

L('fs-jumlah', 'Sisi, titik, atau banyak benda bertambah.',
  '<b>Tulis angkanya di bawah gambar.</b> Soal gambar pun menjadi deret angka.',
  'Hanya melihat bentuknya, lupa menghitung titik di dalamnya.', [
  ['Segitiga, persegi, segi lima, … Berapa sisi gambar berikutnya?', ['6', '5', '7', '8'], 'Sisinya 3, 4, 5, lalu <b>6</b>.'],
  ['Banyak titik 1, 3, 6, 10. Berikutnya berapa titik?', ['15', '14', '13', '16'], 'Bertambah 2, 3, 4, lalu 5: <b>15</b>.'],
  ['Banyak kotak 16, 8, 4. Berikutnya berapa kotak?', ['2', '0', '1', '3'], 'Selalu <b>dibagi 2</b>.'],
  ['Berapa jumlah sisi belah ketupat?', ['4', '3', '5', '6'], 'Sama dengan persegi: <b>4</b>.']], ['3-4-5', 'Tulis angkanya', '#3 4 5']);

L('fs-isi', 'Bentuknya tetap, isiannya berganti.',
  'Tulis hurufnya: <b>K</b>osong, <b>S</b>etengah, <b>P</b>enuh. Polanya langsung terlihat.',
  'Menggabungkan pola bentuk dan pola isian. <b>Pisahkan</b> keduanya.', [
  ['Isian: kosong, penuh, kosong, penuh. Berikutnya?', ['Kosong', 'Penuh', 'Setengah', 'Bergaris'], 'Bergantian setiap <b>dua</b> langkah.'],
  ['Isian: kosong, setengah, penuh, kosong, setengah. Berikutnya?', ['Penuh', 'Kosong', 'Setengah', 'Bergaris'], 'Siklus tiga: <b>K-S-P</b>.'],
  ['Siklusnya tiga gambar. Gambar ke-7 sama dengan gambar ke …', ['1', '2', '3', '7'], '7 ÷ 3 bersisa <b>1</b>.'],
  ['Bentuk berulang tiap 2, isian berulang tiap 3. Gambar kembali sama persis setelah berapa langkah?', ['6', '5', '3', '2'], 'KPK dari 2 dan 3 adalah <b>6</b>.']], ['K-S-P', 'Tulis hurufnya', '#K S P']);

L('fa-transform', 'Gambar 1 ke 2, lalu gambar 3 ke tanda tanya.',
  'Ucapkan perubahannya: <b>arah, isian, ukuran, luar-dalam</b>. Lalu lakukan yang sama.',
  'Meniru bentuk gambar 2. Yang ditiru <b>perubahannya</b>.', [
  ['Panah ke kanan dicerminkan kiri-kanan. Hasilnya menunjuk ke …', ['Kiri', 'Kanan', 'Atas', 'Bawah'], 'Cermin menukar <b>kiri dan kanan</b>.'],
  ['Panah ke atas dicerminkan kiri-kanan. Hasilnya menunjuk ke …', ['Atas', 'Bawah', 'Kiri', 'Kanan'], 'Atas dan bawah <b>tidak ikut bertukar</b>.'],
  ['Lingkaran di dalam persegi, luar dan dalam ditukar. Hasilnya?', ['Persegi di dalam lingkaran', 'Lingkaran di dalam persegi', 'Dua lingkaran', 'Dua persegi'], 'Yang luar <b>masuk</b>, yang dalam keluar.'],
  ['Gambar 1 ke 2 hanya diputar. Isian gambar jawaban harus …', ['Sama dengan gambar 3', 'Sama dengan gambar 2', 'Dibalik', 'Selalu kosong'], 'Yang tidak berubah <b>dibiarkan</b>.']], ['1 → 2', 'Tiru perubahannya', '#1 → 2']);

L('fa-bentuk', 'Sisi, isian, atau banyaknya berubah.',
  'Periksa tiga hal: <b>sisi, isi, jumlah</b>.',
  'Berhenti setelah sisinya cocok, lupa mengecek isian.', [
  ['Segitiga menjadi persegi. Maka segi lima menjadi …', ['Segi enam', 'Segi empat', 'Segi tujuh', 'Segitiga'], 'Sisinya <b>bertambah satu</b>.'],
  ['Persegi kosong menjadi segi lima penuh. Maka segitiga kosong menjadi …', ['Persegi penuh', 'Persegi kosong', 'Segi lima penuh', 'Segitiga penuh'], 'Sisi bertambah satu dan isian <b>dibalik</b>.'],
  ['Satu lingkaran menjadi tiga lingkaran kecil. Maka satu bintang menjadi …', ['Tiga bintang kecil', 'Tiga lingkaran kecil', 'Satu bintang kecil', 'Dua bintang kecil'], 'Aturannya <b>banyaknya</b>, bukan bentuknya.'],
  ['Segi enam menjadi segi lima. Maka persegi menjadi …', ['Segitiga', 'Segi lima', 'Persegi', 'Segi enam'], 'Sisinya <b>berkurang satu</b>.']], ['+1 sisi', 'Sisi, isi, jumlah', '#▢ + 1']);

L('fa-beda', 'Lima gambar, satu tidak sama aturannya.',
  '<b>Cari yang empat, bukan yang satu.</b> Aturan bersama lebih mudah ditemukan.',
  'Memilih gambar yang bentuknya paling aneh. Pembedanya sering <b>unsur kecil</b>.', [
  ['Titik di dalam: segitiga 3, persegi 4, segi lima 5, segi enam 5. Mana yang berbeda?', ['Segi enam', 'Segi lima', 'Persegi', 'Segitiga'], 'Aturannya titik = sisi. Segi enam harus <b>6</b>.'],
  ['Apa yang dicari lebih dulu pada soal ketidaksamaan?', ['Aturan bersama empat gambar', 'Gambar terbesar', 'Gambar terakhir', 'Bentuk paling aneh'], 'Sesudah itu, yang <b>melanggar</b> terlihat sendiri.'],
  ['Jaring-jaring kubus harus terdiri atas berapa petak?', ['6', '5', '4', '8'], 'Kubus punya <b>6 sisi</b>.'],
  ['Empat panah hanya diputar, satu panah dicerminkan. Mana yang berbeda?', ['Yang dicerminkan', 'Yang diputar 90°', 'Yang diputar 180°', 'Tidak ada'], 'Hasil cermin <b>tidak bisa</b> didapat dengan memutar.']], ['4 lawan 1', 'Cari yang empat', '#4 : 1']);

L('fm-latin', 'Kotak 3 × 3, bentuk yang sama terus muncul.',
  '<b>Absen barisnya, absen kolomnya.</b> Yang belum hadir itulah jawabannya.',
  'Hanya mengecek bentuk. Isian juga perlu <b>diabsen</b>.', [
  ['Baris ketiga berisi lingkaran dan segitiga. Bentuknya ada tiga: lingkaran, segitiga, persegi. Yang kosong?', ['Persegi', 'Lingkaran', 'Segitiga', 'Bintang'], '<b>Persegi</b> belum hadir di baris itu.'],
  ['Dalam pola bergilir, tiap bentuk muncul berapa kali di setiap baris?', ['1 kali', '2 kali', '3 kali', 'Bebas'], 'Tepat <b>sekali</b>.'],
  ['Kolom ketiga berisi penuh dan kosong. Isiannya ada tiga: kosong, setengah, penuh. Yang kosong?', ['Setengah', 'Penuh', 'Kosong', 'Bergaris'], 'Absen isiannya: <b>setengah</b> belum hadir.'],
  ['Baris sudah memberi jawaban. Untuk memastikan, periksa …', ['Kolomnya', 'Baris pertama lagi', 'Gambar terbesar', 'Opsi terakhir'], 'Baris dan kolom harus <b>sepakat</b>.']], ['3 × 3', 'Absen baris dan kolom', '#3 × 3']);

L('fm-gerak', 'Kotak 3 × 3, panah atau titik berpindah.',
  '<b>Ke kanan berapa, ke bawah berapa.</b> Tulis dua angka putarannya.',
  'Mengira gerak baris dan kolom harus sama.', [
  ['Baris: panah atas, kanan, lalu …', ['Bawah', 'Kiri', 'Atas', 'Kanan'], 'Putar <b>90°</b> searah jarum jam.'],
  ['Kolom: panah kiri, atas, lalu …', ['Kanan', 'Bawah', 'Kiri', 'Atas'], 'Kiri, atas, <b>kanan</b>: searah jarum jam 90°.'],
  ['Titik pindah satu pojok searah jarum jam, mulai dari kiri atas. Setelah dua langkah ada di …', ['Kanan bawah', 'Kanan atas', 'Kiri bawah', 'Kiri atas'], 'Kiri atas, kanan atas, <b>kanan bawah</b>.'],
  ['Baris memberi panah bawah, kolom memberi panah kiri. Artinya?', ['Ada pola yang salah dibaca', 'Pilih hasil baris', 'Pilih hasil kolom', 'Pilih panah atas'], 'Jawaban benar harus cocok <b>dua arah</b>.']], ['→ ↓', 'Dua angka putaran', '#→ ↓']);

L('fm-gabung', 'Gambar 1 dan 2 menghasilkan gambar 3.',
  'Tanya <b>nasib yang sama</b>: tetap ada, hilang, atau hanya itu yang tersisa.',
  'Langsung menumpuk semuanya. Bisa jadi yang sama justru <b>dihapus</b>.', [
  ['Gambar 1: kotak A dan B. Gambar 2: kotak B dan C. Yang sama hilang. Hasilnya?', ['A dan C', 'B', 'A, B, dan C', 'A dan B'], '<b>B</b> ada di keduanya, jadi dihapus.'],
  ['Gambar 1: kotak P dan Q. Gambar 2: kotak Q dan R. Keduanya ditumpuk. Hasilnya?', ['P, Q, dan R', 'P dan R', 'Q', 'P dan Q'], 'Gabung berarti <b>semuanya</b> ikut.'],
  ['Gambar 1: kotak K dan L. Gambar 2: kotak L dan M. Hanya irisan yang tersisa. Hasilnya?', ['L', 'K dan M', 'K, L, dan M', 'M'], 'Irisan hanya yang ada di <b>keduanya</b>.'],
  ['Gambar 3 lebih ramai daripada gambar 1 dan 2. Dugaan pertama?', ['Ditumpuk', 'Diambil irisannya', 'Dicerminkan', 'Diputar'], 'Ramai berarti <b>tumpuk</b>, sepi berarti irisan.']], ['1 + 2 = 3', 'Nasib yang sama', '#1 + 2']);
}
