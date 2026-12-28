/* Materi TIU: Deret Angka (format: lihat assets/belajar.js). */
(function () {
  var T = SKD.mT, U = SKD.mU, O = SKD.mO, M = SKD.bab;

M['der-aritm'] = {
  inti: 'Langkah pertama untuk deret apa pun adalah menulis selisih antarsuku. Bila selisihnya tetap, deretnya selesai. Bila tidak, lihat pola pada selisihnya.',
  isi: [
    ['Selisih tetap', O('7, 12, 17, 22, ...', 'Selisih: +5, +5, +5', 'Berikutnya: 22 + 5 = 27')],
    ['Selisih bertingkat dua', '<p>Selisihnya sendiri membentuk deret. Tulis di baris kedua.</p>' + O('Suku: 2, 5, 11, 20, 32, ...', 'Selisih 1: 3, 6, 9, 12', 'Selisih 2: 3, 3, 3', 'Selisih berikutnya: 12 + 3 = 15', 'Suku berikutnya: 32 + 15 = 47')],
    ['Bentuk selisih yang sering dipakai', T('Selisih|Contoh deret', 'Tetap|4, 9, 14, 19', 'Bertambah 1|1, 2, 4, 7, 11', 'Ganjil berurutan 3, 5, 7|1, 4, 9, 16', 'Dikali 2|3, 4, 6, 10, 18', 'Berganti dua nilai +4, −1|5, 9, 8, 12, 11, 15', 'Kuadrat 1, 4, 9|2, 3, 7, 16', 'Prima 2, 3, 5, 7|1, 3, 6, 11, 18')],
    ['Deret menurun', '<p>Tulis selisihnya dengan tanda minus dan jaga tandanya.</p>' + O('50, 48, 44, 38, 30, ...', 'Selisih: −2, −4, −6, −8', 'Berikutnya: 30 − 10 = 20')],
    ['Mencari suku yang hilang di tengah', '<p>Hitung selisih pada bagian yang lengkap, tebak polanya, lalu isi yang kosong. Setelah itu periksa dengan suku <b>sesudahnya</b>.</p>' + O('3, 8, ..., 18, 23', 'Selisih yang terlihat: +5', 'Isi: 8 + 5 = 13. Periksa: 13 + 5 = 18')],
    ['Kapan pindah cara', U('Selisihnya naik sangat cepat: coba pola kali.', 'Selisihnya naik turun tidak beraturan: coba dua deret berselang.', 'Selisihnya mirip deret itu sendiri: coba jumlah dua suku sebelumnya.')],
    ['Jebakan umum', U('Menebak pola dari dua suku pertama saja. Minimal cocokkan tiga selisih.', 'Menulis selisih berikutnya sebagai jawaban, bukan sukunya.')]
  ],
  hafal: ['Tulis selisih dulu, selalu.', 'Selisih tidak tetap → hitung selisih dari selisih.', 'Selisih 3, 5, 7, 9 = deret kuadrat.', 'Uji pola pada semua suku yang diketahui.'],
  contoh: { q: 'Tentukan suku berikutnya: 4, 6, 10, 16, 24, ...', a: O('Selisih 1: 2, 4, 6, 8', 'Selisih berikutnya: 10', 'Suku berikutnya: 24 + 10 = 34') }
};

M['der-kali'] = {
  inti: 'Bila suku membesar atau mengecil dengan cepat, polanya biasanya kali atau bagi. Bisa kali tetap, kali yang berubah, atau kali yang disertai tambah dan kurang.',
  isi: [
    ['Rasio tetap', '<p>Bagi suatu suku dengan suku sebelumnya. Bila hasilnya selalu sama, itulah rasionya.</p>' + O('3, 6, 12, 24, ...', '6 ÷ 3 = 2, 12 ÷ 6 = 2, 24 ÷ 12 = 2', 'Berikutnya: 24 × 2 = 48')],
    ['Rasio yang berubah teratur', O('2, 4, 12, 48, ...', 'Pengali: ×2, ×3, ×4', 'Berikutnya: 48 × 5 = 240')],
    ['Kali lalu tambah atau kurang', '<p>Kenali dari hasil bagi yang <b>hampir</b> bulat.</p>' + O('3, 7, 15, 31, ...', '7 = 3 × 2 + 1', '15 = 7 × 2 + 1', '31 = 15 × 2 + 1', 'Berikutnya: 31 × 2 + 1 = 63')],
    ['Kali dan tambah sama-sama berubah', O('2, 3, 7, 22, 89, ...', '2 × 1 + 1 = 3', '3 × 2 + 1 = 7', '7 × 3 + 1 = 22', '22 × 4 + 1 = 89', 'Berikutnya: 89 × 5 + 1 = 446')],
    ['Operasi bergantian', O('5, 10, 7, 14, 11, 22, ...', 'Pola: ×2, −3, ×2, −3, ×2', 'Berikutnya: 22 − 3 = 19')],
    ['Rasio pecahan', '<p>Deret yang mengecil bisa dibagi bilangan yang sama atau dikali pecahan.</p>' + O('81, 54, 36, 24, ...', '{54|81} = {2|3} dan {36|54} = {2|3}', 'Berikutnya: 24 × {2|3} = 16')],
    ['Memilih dugaan pertama', T('Yang terlihat|Coba', 'Suku kira-kira 2 kali sebelumnya|×2 ditambah atau dikurangi bilangan kecil', 'Suku kira-kira 3 kali sebelumnya|×3 ditambah atau dikurangi bilangan kecil', 'Pengalinya makin besar|×1, ×2, ×3, ...', 'Naik lalu turun|Dua operasi bergantian')],
    ['Jebakan umum', U('Pola kali hanya cocok untuk dua suku pertama.', 'Lupa bilangan tambahannya juga dapat berubah: +1, +2, +3.')]
  ],
  hafal: ['Naik cepat → coba kali.', 'Hasil bagi hampir bulat → kali lalu tambah atau kurang.', 'Naik turun → operasi bergantian.', 'Rasio boleh berupa pecahan.'],
  contoh: { q: 'Tentukan suku berikutnya: 4, 9, 19, 39, ...', a: O('9 = 4 × 2 + 1', '19 = 9 × 2 + 1', '39 = 19 × 2 + 1', 'Berikutnya: 39 × 2 + 1 = 79') + '<p>Cara lain: selisihnya 5, 10, 20, jadi selisih berikutnya 40 dan sukunya 39 + 40 = 79.</p>' }
};

M['der-lompat'] = {
  inti: 'Kadang satu baris angka berisi dua atau tiga deret yang ditulis berselang-seling. Bila pola tunggal tidak ketemu, pisahkan suku ganjil dan suku genap.',
  isi: [
    ['Tanda deret berselang', U('Sukunya banyak, biasanya tujuh atau lebih.', 'Angkanya naik turun bergantian.', 'Ada dua suku berdekatan yang nilainya jauh berbeda, tetapi berulang.')],
    ['Memisahkan dua deret', O('3, 20, 6, 18, 9, 16, 12, ...', 'Urutan ganjil: 3, 6, 9, 12 (+3)', 'Urutan genap: 20, 18, 16, ... (−2)', 'Suku ke-8 milik deret genap: 16 − 2 = 14')],
    ['Tentukan dulu giliran siapa', '<p>Hitung posisi suku yang ditanya. Bila posisinya genap, lanjutkan deret genap. Kesalahan terbanyak pada jenis ini adalah melanjutkan deret yang salah.</p>'],
    ['Tiga deret berselang', O('1, 10, 5, 2, 20, 10, 3, 30, 15, ...', 'Deret 1: 1, 2, 3, berikutnya 4', 'Deret 2: 10, 20, 30, berikutnya 40', 'Deret 3: 5, 10, 15, berikutnya 20')],
    ['Bila yang ditanya dua suku', '<p>Dua suku berurutan berarti satu dari tiap deret. Tulis jawabannya sesuai urutan. Opsi pengecoh biasanya memuat angka yang benar dengan urutan terbalik.</p>'],
    ['Dua deret atau operasi bergantian?', '<p>Keduanya dapat terlihat mirip. Untuk 5, 10, 7, 14, 11, 22 polanya ×2 lalu −3. Bila dipisah menjadi 5, 7, 11 dan 10, 14, 22, polanya juga ada (selisih 2, 4 dan 4, 8). Kedua cara memberi suku berikutnya 19. Pakai yang lebih cepat terlihat.</p>'],
    ['Pola kelompok', '<p>Deret juga bisa dibagi per tiga angka. Misalnya 2, 3, 5 | 4, 6, 10 | 6, 9, 15: angka ketiga adalah jumlah dua angka di depannya.</p>'],
    ['Langkah mengerjakan', '<ol><li>Tulis selisih. Bila tidak beraturan, beri tanda ganjil dan genap.</li><li>Cari pola masing-masing deret.</li><li>Hitung posisi suku yang ditanya.</li><li>Lanjutkan deret yang mendapat giliran.</li></ol>']
  ],
  hafal: ['Banyak suku dan naik turun → pisahkan ganjil dan genap.', 'Periksa giliran sebelum menjawab.', 'Dua suku ditanya → satu dari tiap deret, urutannya penting.', 'Tidak cocok dibagi dua? Coba dibagi tiga.'],
  contoh: { q: 'Tentukan dua suku berikutnya: 2, 50, 4, 45, 8, 40, 16, ...', a: O('Ganjil: 2, 4, 8, 16 (×2)', 'Genap: 50, 45, 40 (−5)', 'Suku ke-8 (genap): 40 − 5 = 35', 'Suku ke-9 (ganjil): 16 × 2 = 32') + '<p>Jawabannya 35, 32. Urutan 32, 35 salah.</p>' }
};

M['der-fibo'] = {
  inti: 'Pada pola ini setiap suku dibentuk dari dua suku atau lebih sebelumnya. Yang paling terkenal deret Fibonacci: suku berikutnya adalah jumlah dua suku terakhir.',
  isi: [
    ['Jumlah dua suku', O('1, 1, 2, 3, 5, 8, 13, ...', '5 + 8 = 13', 'Berikutnya: 8 + 13 = 21') + '<p>Suku awalnya boleh bilangan lain: 3, 4, 7, 11, 18, 29.</p>'],
    ['Ragam aturannya', T('Aturan|Contoh', 'Jumlah dua suku|2, 5, 7, 12, 19', 'Jumlah tiga suku|1, 2, 3, 6, 11, 20', 'Hasil kali dua suku|2, 3, 6, 18, 108', 'Selisih dua suku|20, 13, 7, 6, 1', 'Jumlah dua suku + 1|2, 3, 6, 10, 17', 'Jumlah dua suku − 1|4, 5, 8, 12, 19')],
    ['Tanda yang mudah dikenali', '<p>Selisihnya mengulang deret itu sendiri.</p>' + O('Suku: 3, 4, 7, 11, 18, 29', 'Selisih: 1, 3, 4, 7, 11')],
    ['Mencari suku yang hilang', '<p>Bila suku di tengah hilang, pakai pengurangan.</p>' + O('5, ..., 13, 21, 34', '13 + 21 = 34, jadi aturannya jumlah dua suku', '5 + ? = 13', 'Yang hilang: 13 − 5 = 8')],
    ['Mencari suku sebelum awal deret', '<p>Berjalan mundur dengan mengurangkan. Pada ..., 7, 11, 18, suku di depannya 11 − 7 = 4.</p>'],
    ['Jebakan umum', U('Berhenti pada 1, 2, 3 yang juga cocok untuk selisih tetap. Periksa suku keempat dan kelima.', 'Tertukar antara jumlah dua suku dan jumlah tiga suku.', 'Pada pola hasil kali, sukunya melonjak. Bila lonjakannya wajar, lebih mungkin polanya jumlah.')],
    ['Langkah mengerjakan', '<ol><li>Jumlahkan suku 1 dan 2, lalu bandingkan dengan suku 3.</li><li>Bila selisihnya sedikit, coba jumlah lalu +1 atau −1.</li><li>Bila jauh lebih besar, coba hasil kali.</li><li>Uji pada suku 4 dan 5 sebelum menjawab.</li></ol>']
  ],
  hafal: ['Fibonacci: 1, 1, 2, 3, 5, 8, 13, 21, 34.', 'Selisih mirip sukunya sendiri → jumlah dua suku.', 'Melonjak → hasil kali dua suku.', 'Suku hilang dicari dengan mengurangkan.'],
  contoh: { q: 'Tentukan suku berikutnya: 2, 4, 7, 12, 20, ...', a: O('2 + 4 = 6, sedangkan suku 3 = 7 (lebih 1)', '4 + 7 + 1 = 12', '7 + 12 + 1 = 20', 'Berikutnya: 12 + 20 + 1 = 33') }
};

M['der-suken'] = {
  inti: 'Bila yang ditanya suku yang jauh, jangan menulis semua sukunya. Kenali jenis deretnya, lalu pakai rumus suku ke-n atau jumlah n suku.',
  isi: [
    ['Rumus yang dipakai', T('Deret|Suku ke-n|Jumlah n suku', 'Aritmetika (selisih tetap b)|Un = a + (n − 1)b|Sn = n/2 × (a + Un)', 'Geometri (rasio tetap r)|Un = a × rⁿ⁻¹|Sn = a(rⁿ − 1) ÷ (r − 1)') + '<p>a adalah suku pertama.</p>'],
    ['Suku ke-n aritmetika', O('5, 8, 11, 14, ... Suku ke-20?', 'a = 5, b = 3', 'U20 = 5 + 19 × 3 = 5 + 57 = 62') + '<p>Dari suku ke-1 ke suku ke-20 hanya ada 19 langkah. Itulah sebabnya n dikurangi 1.</p>'],
    ['Jumlah n suku aritmetika', O('Jumlah 20 suku pertama deret itu', 'S20 = {20|2} × (5 + 62)', '= 10 × 67 = 670')],
    ['Suku ke-n geometri', O('3, 6, 12, ... Suku ke-8?', 'a = 3, r = 2', 'U8 = 3 × 2⁷ = 3 × 128 = 384')],
    ['Diketahui dua suku', '<p>Bagi selisih nilainya dengan selisih posisinya.</p>' + O('U4 = 17 dan U9 = 42', 'b = {42 − 17|9 − 4} = {25|5} = 5', 'a = 17 − 3 × 5 = 2')],
    ['Jumlah yang wajib hafal', T('Jumlah|Rumus|Contoh', '1 + 2 + ... + n|n(n + 1) ÷ 2|1 sampai 100 = 5.050', 'n bilangan ganjil pertama|n²|1 + 3 + 5 + 7 = 16', 'n bilangan genap pertama|n(n + 1)|2 + 4 + 6 + 8 = 20')],
    ['Pola berulang', '<p>Untuk pola yang berulang, bagi posisinya dengan panjang pola dan lihat sisanya.</p>' + O('Pola 2, 5, 9, 2, 5, 9, ... Suku ke-50?', '50 ÷ 3 = 16 sisa 2', 'Sisa 2 berarti suku kedua: 5') + '<p>Sisa 0 berarti suku terakhir dalam pola.</p>'],
    ['Jebakan umum', U('Memakai n × b, bukan (n − 1) × b.', 'Tertukar antara nilai suku ke-n dan jumlah n suku.', 'Memakai rumus aritmetika untuk deret bertingkat.')]
  ],
  hafal: ['Un = a + (n − 1)b.', 'Sn = n/2 × (suku pertama + suku terakhir).', 'Un geometri = a × rⁿ⁻¹.', '1 + 2 + ... + n = n(n + 1) ÷ 2.'],
  contoh: { q: 'Kursi baris pertama 12 buah. Tiap baris di belakangnya bertambah 2 kursi. Berapa jumlah kursi pada 15 baris?', a: O('Baris ke-15: 12 + 14 × 2 = 40', 'Jumlah: {15|2} × (12 + 40) = {15|2} × 52', '52 ÷ 2 = 26, jadi 15 × 26 = 390') }
};

M['der-vert'] = {
  inti: 'Deret vertikal hanyalah deret biasa yang ditulis ke bawah. Yang membedakannya, soal sering memakai bilangan khusus: kuadrat, kubik, prima, atau bentuk di sekitarnya.',
  isi: [
    ['Bilangan khusus', T('Jenis|Anggota', 'Kuadrat (n²)|1, 4, 9, 16, 25, 36, 49, 64, 81, 100', 'Kubik (n³)|1, 8, 27, 64, 125, 216', 'Prima|2, 3, 5, 7, 11, 13, 17, 19, 23', 'Segitiga|1, 3, 6, 10, 15, 21, 28', 'Persegi panjang n(n + 1)|2, 6, 12, 20, 30, 42', 'Pangkat 2|1, 2, 4, 8, 16, 32, 64')],
    ['Bilangan di sekitar kuadrat dan kubik', '<p>Bila angkanya hampir kuadrat atau kubik, hitung bedanya.</p>' + T('Deret|Pola', '2, 5, 10, 17, 26|n² + 1', '0, 3, 8, 15, 24|n² − 1', '2, 9, 28, 65|n³ + 1', '7, 26, 63, 124|n³ − 1, mulai dari n = 2', '3, 6, 11, 18, 27|n² + 2')],
    ['Prima yang diubah', O('5, 7, 11, 15, 23, ...', '2 × 2 + 1, 2 × 3 + 1, 2 × 5 + 1, 2 × 7 + 1, 2 × 11 + 1', 'Prima berikutnya 13', '2 × 13 + 1 = 27')],
    ['Kuadrat sebagai suku yang dilompati', '<p>1, 9, 25, 49 adalah kuadrat bilangan ganjil: 1², 3², 5², 7². Berikutnya 9² = 81.</p>'],
    ['Pola digit', '<p>Kadang polanya ada pada angka penyusunnya. Misalnya suku berikutnya adalah suku itu ditambah jumlah digitnya.</p>' + O('23 → 23 + 2 + 3 = 28', '28 → 28 + 2 + 8 = 38', '38 → 38 + 3 + 8 = 49')],
    ['Membaca deret ke bawah', '<p>Tulis ulang mendatar di kertas, lalu kerjakan seperti deret biasa. Bila ada dua kolom, periksa hubungan <b>ke samping</b> dulu, baru ke bawah.</p>'],
    ['Langkah mengerjakan', '<ol><li>Bandingkan angkanya dengan daftar kuadrat dan kubik.</li><li>Bila meleset sedikit dan tetap, polanya ± bilangan itu.</li><li>Bila tidak cocok, tulis selisihnya seperti biasa.</li><li>Uji pada semua suku.</li></ol>']
  ],
  hafal: ['Kuadrat dan kubik di luar kepala.', 'Hampir kuadrat → n² ± bilangan tetap.', 'Selisih 2, 4, 6, 8 → n(n + 1) atau kerabatnya.', '1 bukan prima. Prima dimulai dari 2.'],
  contoh: { q: 'Dibaca dari atas ke bawah: 3, 10, 29, 66, ... Berapa bilangan berikutnya?', a: O('3 = 1³ + 2', '10 = 2³ + 2', '29 = 3³ + 2', '66 = 4³ + 2', 'Berikutnya: 5³ + 2 = 127') }
};

M['der-tabel'] = {
  inti: 'Pada tabel angka, setiap baris atau setiap kolom memakai aturan yang sama. Cari aturannya pada baris yang lengkap, uji pada baris lengkap lain, lalu pakai pada baris yang kosong.',
  isi: [
    ['Aturan yang sering dipakai', '<p>a dan b adalah kolom 1 dan 2, sedangkan c adalah kolom 3.</p>' + T('Aturan|Contoh baris', 'c = a + b|7, 5, 12', 'c = 2(a + b)|3, 3, 12', 'c = a × b + a|4, 5, 24', 'c = a × b − (a + b)|4, 5, 11', 'c = a² − b²|7, 3, 40', 'c = a² + b²|3, 4, 25', 'c = (a + b) ÷ 2|6, 10, 8', 'c = a × b ÷ 2|6, 5, 15')],
    ['Menebak dari ukuran c', T('Besar kolom 3|Coba', 'Di antara a dan b|Rata-rata', 'Sedikit di atas a + b|Jumlah ditambah bilangan tetap, atau 2(a + b)', 'Dekat dengan a × b|Hasil kali ± a, ± b, atau ± bilangan tetap', 'Jauh di atas a × b|Kuadrat atau hasil kali lalu dikali lagi')],
    ['Contoh lengkap', T('a|b|c', '6|7|29', '9|3|15', '8|5|?') + O('6 × 7 = 42, bedanya 42 − 29 = 13 = 6 + 7', 'Uji: 9 × 3 − (9 + 3) = 27 − 12 = 15 ✓', '8 × 5 − (8 + 5) = 40 − 13 = 27')],
    ['Bila baris tidak cocok, baca kolom', '<p>Aturan juga bisa berjalan ke bawah: baris 3 = baris 1 + baris 2, atau tiap kolom punya selisih tetap. Setelah tiga dugaan pada baris gagal, pindah ke kolom.</p>'],
    ['Pola lain dalam kotak', U('Jumlah tiap baris, kolom, atau diagonal sama besar.', 'Angka di tengah adalah hasil dari angka di sekelilingnya.', 'Angka membentuk deret melingkar atau berkelok seperti ular.')],
    ['Bila yang kosong bukan kolom hasil', '<p>Jalankan aturannya mundur.</p>' + O('Aturan c = a × b + a. Baris: 6, ?, 54', '6 × b + 6 = 54', '6 × b = 48', 'b = 48 ÷ 6 = 8')],
    ['Jebakan umum', U('Aturan cocok pada baris pertama saja. Selalu uji pada baris kedua.', 'Pada a² − b², urutan a dan b penting.')]
  ],
  hafal: ['Dua baris lengkap: satu untuk menebak, satu untuk menguji.', 'c dekat a × b → hasil kali ± sesuatu.', 'Tidak cocok ke samping → coba ke bawah.', 'Kotak kosong di depan → hitung mundur.'],
  contoh: { q: 'Tabel berisi baris (5, 3, 16), (9, 4, 65), dan (8, 6, ?). Berapa bilangan yang hilang?', a: O('5² − 3² = 25 − 9 = 16', 'Uji: 9² − 4² = 81 − 16 = 65 ✓', '8² − 6² = 64 − 36 = 28') }
};
})();
