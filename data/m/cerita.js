/* Materi TIU: Soal Cerita (format: lihat assets/belajar.js). */
(function () {
  var T = SKD.mT, U = SKD.mU, O = SKD.mO, M = SKD.bab;

M['cer-untung'] = {
  inti: 'Semua soal jual beli bertumpu pada satu pertanyaan: persennya dihitung dari apa? Untung dan rugi dihitung dari <b>modal</b>, diskon dihitung dari <b>harga jual yang tertulis</b>.',
  isi: [
    ['Rumus dasar', T('Yang dicari|Rumus', 'Untung|harga jual − modal', 'Persen untung|untung ÷ modal × 100%', 'Harga jual dengan untung x%|modal × (100 + x)%', 'Harga setelah diskon x%|harga × (100 − x)%', 'Modal bila untung x%|harga jual ÷ (100 + x)%')],
    ['Mencari modal', '<p>Barang dijual Rp180.000 dengan untung 20%.</p>' + O('120% modal = 180.000', 'Modal = 180.000 × {100|120} = 180.000 × {5|6}', '180.000 ÷ 6 = 30.000, lalu × 5 = 150.000')],
    ['Diskon bertingkat', O('Harga 200.000, diskon 20% lalu 10%', '200.000 × {4|5} = 160.000', '160.000 × {9|10} = 144.000') + '<p>Diskon gabungannya 28%, bukan 30%. Hitungannya 0,8 × 0,9 = 0,72.</p>'],
    ['Harga dinaikkan, lalu didiskon', '<p>Agar tetap untung 20% setelah diskon 20%, harga label harus lebih tinggi daripada modal + 20%.</p>' + O('Modal 100, target jual 120', '80% × label = 120', 'Label = 120 × {5|4} = 150')],
    ['Untung sebagian, rugi sebagian', '<p>Hitung total uang masuk dan total modal, jangan menjumlahkan persennya.</p>' + O('Modal 50 barang × 4.000 = 200.000', '40 barang × 5.000 = 200.000', '10 barang × 3.000 = 30.000', 'Untung: 230.000 − 200.000 = 30.000', '{30.000|200.000} = 15%')],
    ['Bunga tunggal dan majemuk', T('Jenis|Cara', 'Tunggal|modal × bunga per tahun × lama (tahun)', 'Majemuk|modal × (1 + bunga)ⁿ, bunga ikut berbunga') + O('Tabungan 5.000.000, bunga tunggal 6% per tahun, 8 bulan', '5.000.000 × {6|100} = 300.000 per tahun', '300.000 × {8|12} = 200.000')],
    ['Pajak', '<p>Pajak dihitung dari harga <b>setelah</b> diskon, kecuali soal menyebut lain. Pajak menambah, diskon mengurangi.</p>'],
    ['Jebakan umum', U('Membagi untung dengan harga jual.', 'Menjumlahkan diskon bertingkat.', 'Bunga per tahun dipakai tanpa mengubah bulan menjadi tahun.', 'Barang rusak: jumlah barang yang dijual berkurang, tetapi modalnya tetap.')]
  ],
  hafal: ['Persen untung = untung ÷ modal.', 'Diskon bertingkat dikalikan, bukan dijumlah.', 'Harga jual = modal × (100 + untung)%.', 'Bulan → bagi 12.'],
  contoh: { q: 'Sebuah tas bermodal Rp240.000 dijual dengan harga label Rp400.000 dan diskon 25%. Berapa persen untungnya?', a: O('Harga jual: 400.000 × {3|4} = 300.000', 'Untung: 300.000 − 240.000 = 60.000', '{60.000|240.000} = {1|4} = 25%') }
};

M['cer-jarak'] = {
  inti: 'Jarak, kecepatan, dan waktu saling terikat dalam satu rumus: jarak = kecepatan × waktu. Soal yang tampak rumit biasanya hanya menggabungkan dua kecepatan.',
  isi: [
    ['Rumus dasar', T('Yang dicari|Rumus', 'Jarak|kecepatan × waktu', 'Kecepatan|jarak ÷ waktu', 'Waktu|jarak ÷ kecepatan')],
    ['Mengubah satuan', T('Dari|Ke|Cara', 'menit|jam|bagi 60 (45 menit = 3/4 jam)', 'km/jam|m/detik|bagi 3,6 (72 km/jam = 20 m/detik)', 'm/detik|km/jam|kali 3,6')],
    ['Berpapasan (berlawanan arah)', '<p>Kecepatannya dijumlahkan.</p>' + O('Jarak 210 km, kecepatan 60 dan 80 km/jam', 'Berangkat bersamaan dan saling mendekat', 'Waktu: {210|60 + 80} = {210|140} = {3|2} jam', '= 1 jam 30 menit')],
    ['Menyusul (searah)', '<p>Hitung jarak yang sudah ditinggalkan, lalu bagi dengan selisih kecepatan.</p>' + O('A berangkat 07.00 dengan 40 km/jam', 'B berangkat 08.00 dengan 60 km/jam', 'Jarak awal: 40 × 1 = 40 km', 'Waktu menyusul: {40|60 − 40} = 2 jam', 'Tersusul pukul 10.00')],
    ['Berangkat tidak bersamaan, lalu berpapasan', '<p>Kurangi dulu jarak yang ditempuh kendaraan pertama saat berjalan sendiri. Sisanya dibagi jumlah kecepatan.</p>'],
    ['Kecepatan rata-rata', '<p>Rata-rata kecepatan = <b>total jarak ÷ total waktu</b>, bukan rata-rata dua kecepatan.</p>' + O('Pergi 60 km/jam, pulang 40 km/jam, jarak 120 km', 'Waktu: 120 ÷ 60 = 2 jam dan 120 ÷ 40 = 3 jam', '{240|5} = 48 km/jam')],
    ['Kereta dan jembatan', '<p>Kereta selesai melewati jembatan setelah menempuh panjang jembatan <b>ditambah</b> panjang kereta.</p>' + O('Kereta 200 m, jembatan 400 m, 20 m/detik', '{200 + 400|20} = 30 detik')],
    ['Perahu dan arus', '<p>Searah arus: kecepatan perahu + arus. Melawan arus: kecepatan perahu − arus.</p>'],
    ['Jebakan umum', U('Memakai menit bersama km/jam.', 'Menjawab lama perjalanan, padahal yang ditanya pukul berapa.', 'Lupa waktu istirahat.')]
  ],
  hafal: ['Berlawanan → dijumlah. Searah → dikurangi.', 'Kecepatan rata-rata = total jarak ÷ total waktu.', 'km/jam ke m/detik: bagi 3,6.', 'Gambar garis dan catat jam berangkatnya.'],
  contoh: { q: 'Jarak kota A dan B 300 km. Mobil dari A berangkat pukul 08.00 dengan 60 km/jam. Motor dari B berangkat pukul 09.00 dengan 40 km/jam menuju A. Pukul berapa mereka berpapasan?', a: O('Satu jam pertama mobil menempuh 60 × 1 = 60 km', 'Sisa jarak: 300 − 60 = 240 km', 'Waktu: {240|60 + 40} = {240|100} = 2,4 jam', '0,4 × 60 = 24 menit', '09.00 ditambah 2 jam 24 menit: pukul 11.24') }
};

M['cer-kerja'] = {
  inti: 'Soal pekerjaan bersama diselesaikan dengan laju, yaitu bagian pekerjaan yang selesai tiap satuan waktu. Laju boleh dijumlahkan, lama waktu tidak.',
  isi: [
    ['Dua orang bekerja bersama', O('A selesai 6 jam, B selesai 12 jam', 'Laju per jam: {1|6} + {1|12} = {2|12} + {1|12} = {3|12} = {1|4}', 'Waktu bersama: 4 jam') + '<p>Jalan pintas untuk dua orang: (6 × 12) ÷ (6 + 12) = 72 ÷ 18 = 4.</p>'],
    ['Cara KPK: tanpa pecahan', '<p>Misalkan seluruh pekerjaan sebesar KPK waktunya.</p>' + O('A 6 jam, B 12 jam: misalkan 12 bagian', 'A mengerjakan 2 bagian per jam', 'B mengerjakan 1 bagian per jam', '12 ÷ (2 + 1) = 4 jam')],
    ['Keran masuk dan pembuangan', '<p>Pembuangan mengurangi laju.</p>' + O('Keran penuh 3 jam, pembuangan mengosongkan 6 jam', '{1|3} − {1|6} = {1|6}', 'Penuh dalam 6 jam')],
    ['Salah satu berhenti di tengah', O('A 10 hari, B 15 hari. Bekerja bersama 4 hari, lalu A berhenti', 'Misalkan 30 bagian: A 3 per hari, B 2 per hari', '4 hari: 4 × (3 + 2) = 20 bagian', 'Sisa 30 − 20 = 10 bagian', 'B sendiri: 10 ÷ 2 = 5 hari')],
    ['Pekerja × hari', '<p>Bila semua pekerja sama kuat, hasil kali pekerja dan hari tetap. Ini perbandingan berbalik nilai.</p>' + O('12 orang selesai 20 hari', 'Total: 12 × 20 = 240 hari-orang', 'Dengan 15 orang: 240 ÷ 15 = 16 hari')],
    ['Tambahan pekerja di tengah proyek', O('Rencana: 10 orang, 30 hari = 300 hari-orang', 'Sudah berjalan 10 hari: 10 × 10 = 100', 'Terhenti 5 hari, sisa waktu 30 − 10 − 5 = 15 hari', 'Sisa kerja 300 − 100 = 200', 'Perlu {200|15} = 13,3... → 14 orang', 'Tambahan: 14 − 10 = 4 orang')],
    ['Debit air', '<p>Debit = volume ÷ waktu. Ingat: 1 liter = 1 dm³ dan 1 m³ = 1.000 liter.</p>' + O('Bak 1,2 m³ = 1.200 liter, debit 15 liter/menit', '1.200 ÷ 15 = 80 menit')],
    ['Jebakan umum', U('Menjumlahkan waktu: 6 + 12 = 18 jam. Bekerja bersama pasti lebih cepat.', 'Yang ditanya tambahan pekerja, bukan jumlah seluruhnya.', 'Hasil pecahan orang dibulatkan ke atas.')]
  ],
  hafal: ['Laju = 1 ÷ waktu.', 'Bersama = (a × b) ÷ (a + b).', 'Pembuangan dikurangkan.', 'Pekerja × hari = total pekerjaan.'],
  contoh: { q: 'Mesin A mencetak semua undangan dalam 4 jam, mesin B dalam 6 jam. Keduanya menyala bersama selama 2 jam, lalu mesin A rusak. Berapa lama mesin B menyelesaikan sisanya?', a: O('Misalkan 12 bagian: A 3 per jam, B 2 per jam', '2 jam bersama: 2 × (3 + 2) = 10 bagian', 'Sisa: 12 − 10 = 2 bagian', 'B: 2 ÷ 2 = 1 jam') }
};

M['cer-umur'] = {
  inti: 'Dua hal yang selalu benar dalam soal umur: selisih umur dua orang tidak pernah berubah, dan setiap orang bertambah tua dengan jumlah tahun yang sama.',
  isi: [
    ['Menerjemahkan kalimat', T('Kalimat|Tulisan matematika', 'Umur A dua kali umur B|A = 2B', 'Lima tahun lalu|A − 5 dan B − 5', 'Empat tahun lagi|A + 4 dan B + 4', 'A 6 tahun lebih tua daripada B|A = B + 6', 'Umur A : B = 3 : 5|A = 3x dan B = 5x')],
    ['Jumlah dan perbandingan', O('A : B = 3 : 5, jumlahnya 48', '3 + 5 = 8 bagian', '1 bagian = 48 ÷ 8 = 6', 'A = 3 × 6 = 18, B = 5 × 6 = 30')],
    ['Selisih dan perbandingan', O('A : B = 3 : 5, selisihnya 14', '5 − 3 = 2 bagian', '1 bagian = 14 ÷ 2 = 7', 'A = 3 × 7 = 21, B = 5 × 7 = 35')],
    ['Dua waktu berbeda', '<p>Umur ayah sekarang 3 kali umur anak. Dua belas tahun lagi menjadi 2 kali.</p>' + O('Anak = x, ayah = 3x', '3x + 12 = 2 × (x + 12)', '3x + 12 = 2x + 24', 'x = 12, jadi ayah 36 tahun', 'Periksa: 48 dan 24, benar 2 kali')],
    ['Cara cepat dengan selisih tetap', '<p>Pada contoh itu, selisihnya sekarang 2 bagian (3 − 1). Nanti selisihnya 1 bagian (2 − 1), dengan nilai yang sama. Jadi, umur anak nanti = selisih = 2 kali umur anak sekarang. Anak bertambah satu kali umurnya, yaitu 12 tahun.</p>'],
    ['Perbandingan umum', T('Jenis|Ciri|Cara', 'Senilai|Bertambah bersama: barang dan harga|Kali silang', 'Berbalik nilai|Satu naik, satu turun: pekerja dan hari|Kali lurus', 'Skala|jarak peta ÷ jarak sebenarnya|1 km = 100.000 cm') + O('Skala 1 : 250.000, jarak peta 6 cm', '6 × 250.000 = 1.500.000 cm = 15 km')],
    ['Menyamakan dua perbandingan', O('A : B = 2 : 3 dan B : C = 4 : 5', 'KPK dari B (3 dan 4) = 12', 'A : B = 8 : 12 dan B : C = 12 : 15', 'A : B : C = 8 : 12 : 15')],
    ['Jebakan umum', U('Menambah tahun hanya pada satu orang.', 'Menjawab umur sekarang, padahal yang ditanya umur nanti.', 'Rata-rata umur keluarga setelah n tahun naik n, bila anggotanya tetap.')]
  ],
  hafal: ['Selisih umur tetap.', 'Tahun berlalu untuk semua orang.', '1 bagian = jumlah ÷ jumlah bagian, atau selisih ÷ selisih bagian.', 'Masukkan kembali jawabannya ke cerita.'],
  contoh: { q: 'Umur Dina dan Eko berbanding 4 : 7. Delapan tahun lagi jumlah umur mereka 60 tahun. Berapa umur Eko sekarang?', a: O('Jumlah sekarang: 60 − 2 × 8 = 44', '4 + 7 = 11 bagian', '1 bagian = 44 ÷ 11 = 4', 'Eko: 7 × 4 = 28 tahun') + '<p>Yang dikurangi 16, bukan 8, karena dua orang sama-sama bertambah tua.</p>' }
};

M['cer-campuran'] = {
  inti: 'Dalam campuran, yang dijumlahkan adalah zat murninya atau total harganya, bukan persennya. Kadar akhir selalu berada di antara kadar terendah dan tertinggi.',
  isi: [
    ['Rumus dasar', T('Yang dicari|Rumus', 'Zat murni|kadar × volume', 'Kadar campuran|total zat murni ÷ total volume', 'Harga rata-rata|total harga ÷ total berat')],
    ['Mencampur dua larutan', O('600 ml berkadar 15% dan 400 ml berkadar 40%', '600 × 15% = 90', '400 × 40% = 160', '{90 + 160|600 + 400} = {250|1.000} = 25%')],
    ['Cara silang (aligasi)', '<p>Untuk mencari perbandingan bahan, hitung selisih tiap kadar dengan kadar tujuan, lalu <b>silangkan</b>.</p>' + O('Kadar 10% dan 40% dicampur menjadi 20%', '40 − 20 = 20 → bagian untuk larutan 10%', '20 − 10 = 10 → bagian untuk larutan 40%', '20 : 10 = 2 : 1') + '<p>Bahan yang kadarnya lebih dekat ke tujuan dipakai lebih banyak.</p>'],
    ['Menambah air', '<p>Air berkadar 0%, jadi zat murninya tetap.</p>' + O('300 ml larutan 20% dijadikan 15%', 'Zat murni: 300 × 20% = 60', 'Volume baru: 60 ÷ {15|100} = 60 × {100|15} = 400', 'Air yang ditambahkan: 400 − 300 = 100 ml')],
    ['Menguapkan air', '<p>Caranya sama: zat murni tetap, volume berkurang, dan kadar naik.</p>'],
    ['Menambah zat murni', '<p>Zat murni berkadar 100%. Baik zat maupun volume bertambah.</p>' + O('80 gram larutan garam 10% ditambah x gram garam agar 20%', '8 + x = {1|5} × (80 + x)', '40 + 5x = 80 + x', '4x = 40, jadi x = 10 gram')],
    ['Campuran harga', O('3 kg × 12.000 = 36.000', '2 kg × 17.000 = 34.000', '{36.000 + 34.000|5} = 14.000 per kg')],
    ['Larutan diambil lalu diganti air', '<p>Setiap kali diambil 1/5 bagian lalu diganti air, zatnya tersisa 4/5. Bila dua kali, sisanya 4/5 × 4/5 = 16/25.</p>'],
    ['Jebakan umum', U('Merata-ratakan kadar tanpa melihat volume. Itu hanya benar bila volumenya sama.', 'Menjawab volume akhir, padahal yang ditanya air yang ditambahkan.')]
  ],
  hafal: ['Zat murni = kadar × volume.', 'Kadar akhir di antara dua kadar awal.', 'Tambah air → zat murni tetap.', 'Cara silang: selisihnya ditukar.'],
  contoh: { q: 'Beras seharga Rp10.000 dan Rp15.000 per kg dicampur agar harganya Rp12.000 per kg. Berapa perbandingannya?', a: O('Untuk beras 10.000: 15.000 − 12.000 = 3.000', 'Untuk beras 15.000: 12.000 − 10.000 = 2.000', 'Perbandingan 3 : 2', 'Periksa: (3 × 10.000 + 2 × 15.000) ÷ 5 = 12.000') }
};

M['cer-himpunan'] = {
  inti: 'Bab ini berisi tiga alat menghitung banyaknya kemungkinan: diagram Venn untuk kelompok yang beririsan, kaidah pencacahan untuk susunan, dan peluang untuk besar kemungkinannya.',
  isi: [
    ['Dua kelompok beririsan', '<p>Total = A + B − keduanya + tidak keduanya.</p>' + O('40 orang: 25 suka teh, 20 suka kopi, 5 tidak keduanya', 'Yang suka salah satu: 40 − 5 = 35', 'Keduanya: 25 + 20 − 35 = 10', 'Hanya teh: 25 − 10 = 15')],
    ['Kata yang menentukan', T('Kalimat|Arti pada diagram', 'suka teh|Seluruh lingkaran teh', 'hanya suka teh|Lingkaran teh tanpa irisan', 'suka keduanya|Irisan', 'suka teh atau kopi|Seluruh isi kedua lingkaran', 'tidak suka keduanya|Di luar lingkaran')],
    ['Aturan perkalian', '<p>Bila pilihan dilakukan bertahap, kalikan banyak pilihannya.</p>' + O('4 baju, 3 celana, 2 sepatu', '4 × 3 × 2 = 24 cara berpakaian')],
    ['Permutasi dan kombinasi', T('Hal|Permutasi|Kombinasi', 'Urutan|Penting|Tidak penting', 'Contoh|Ketua, sekretaris, bendahara|Memilih 3 anggota tim', 'Rumus|n! ÷ (n − r)!|n! ÷ (r! × (n − r)!)') + O('Pengurus 3 jabatan dari 6 orang: 6 × 5 × 4 = 120', 'Tim 3 orang dari 6 orang: {6 × 5 × 4|3 × 2 × 1} = {120|6} = 20')],
    ['Susunan khusus', U('Huruf yang sama: bagi dengan faktorial jumlah huruf kembarnya. Kata MATA: 4! ÷ 2! = 12.', 'Duduk melingkar n orang: (n − 1)!. Lima orang: 4! = 24.', 'Dua orang harus berdampingan: anggap satu blok, lalu kalikan 2.', 'Jabat tangan n orang: n(n − 1) ÷ 2. Sepuluh orang: 45.')],
    ['Peluang', '<p>Peluang = kemungkinan yang diinginkan ÷ semua kemungkinan. Nilainya antara 0 dan 1.</p>' + O('Kotak: 5 bola merah dan 3 putih. Diambil 2 sekaligus, keduanya merah', '{5|8} × {4|7} = {20|56} = {5|14}') + '<p>Pengambilan kedua penyebutnya berkurang karena bola pertama tidak dikembalikan.</p>'],
    ['Dan, atau, paling sedikit satu', T('Kata|Cara', 'dan (berturut-turut)|Dikalikan', 'atau (tidak bisa bersamaan)|Dijumlahkan', 'paling sedikit satu|1 − peluang tidak ada sama sekali') + O('Tiga koin dilempar, paling sedikit satu gambar', '1 − {1|2} × {1|2} × {1|2} = 1 − {1|8} = {7|8}')],
    ['Jebakan umum', U('Lupa orang yang tidak memilih keduanya.', 'Tertukar antara <i>suka</i> dan <i>hanya suka</i>.', 'Memakai permutasi untuk memilih tim.')]
  ],
  hafal: ['A atau B = A + B − keduanya.', 'Jabatan → permutasi. Tim → kombinasi.', 'Dan = kali, atau = tambah.', 'Paling sedikit satu = 1 − tidak ada.'],
  contoh: { q: 'Dari 5 pria dan 4 wanita dipilih tim berisi 2 pria dan 1 wanita. Berapa banyak cara?', a: O('Pria: {5 × 4|2 × 1} = 10', 'Wanita: 4', '10 × 4 = 40 cara') }
};

M['cer-jadwal'] = {
  inti: 'Kejadian yang berulang dengan selang berbeda akan bertemu lagi setelah KPK selangnya. Setelah KPK ketemu, tinggal menambahkannya pada waktu awal.',
  isi: [
    ['Mencari KPK', O('Selang 12, 18, dan 24 menit', '12 = 2² × 3', '18 = 2 × 3²', '24 = 2³ × 3', 'KPK = 2³ × 3² = 72 menit')],
    ['Cara cepat', '<p>Ambil bilangan terbesar, lalu lihat kelipatannya sampai habis dibagi yang lain. Kelipatan 24: 24, 48, 72. Karena 72 habis dibagi 12 dan 18, KPK-nya 72.</p>'],
    ['Menambahkan ke jam', O('Bersama pukul 07.30, KPK 72 menit', '72 menit = 1 jam 12 menit', 'Bersama lagi pukul 08.42')],
    ['Menambahkan ke hari', '<p>Bagi dengan 7, lalu majukan sebanyak sisanya.</p>' + O('Bersama hari Selasa, KPK 60 hari', '60 ÷ 7 = 8 sisa 4', 'Selasa + 4 hari = Sabtu')],
    ['Menambahkan ke tanggal', '<p>Perhatikan panjang bulannya.</p>' + O('Bersama 20 Maret, KPK 30 hari', 'Sisa hari Maret: 31 − 20 = 11', '30 − 11 = 19, jadi 19 April') + T('Panjang|Bulan', '31 hari|Januari, Maret, Mei, Juli, Agustus, Oktober, Desember', '30 hari|April, Juni, September, November', '28 atau 29 hari|Februari')],
    ['Berapa kali bertemu', '<p>Bagi rentang waktunya dengan KPK. Bila pertemuan pertama ikut dihitung, tambahkan 1.</p>' + O('Pukul 08.00 sampai 12.00, KPK 40 menit', '240 ÷ 40 = 6', 'Termasuk pukul 08.00: 6 + 1 = 7 kali')],
    ['"Setiap 3 hari" dan "libur 3 hari"', '<p>"Datang <b>setiap 3 hari</b>" berarti selangnya 3. "Datang setelah <b>libur 3 hari</b>" berarti selangnya 4, karena hari datangnya ikut dihitung.</p>'],
    ['Awal yang tidak bersamaan', '<p>Bila kejadiannya tidak dimulai bersama, tulis beberapa waktu dari tiap jadwal sampai ada yang sama. Setelah itu, pertemuan berikutnya berulang setiap KPK.</p>'],
    ['Jebakan umum', U('Memakai FPB, padahal yang ditanya kapan bersama lagi.', 'Mengalikan semua selang tanpa mencari KPK.', 'Tahun kabisat: Februari 29 hari.')]
  ],
  hafal: ['Bersama lagi → KPK.', 'Hari: bagi 7, pakai sisanya.', '30 hari: April, Juni, September, November.', 'Hitungan "berapa kali": cek apakah yang pertama ikut.'],
  contoh: { q: 'Ari piket setiap 6 hari, Beni setiap 8 hari, dan Candra setiap 9 hari. Mereka piket bersama pada hari Senin. Hari apa mereka piket bersama lagi?', a: O('6 = 2 × 3, 8 = 2³, 9 = 3²', 'KPK = 2³ × 3² = 72 hari', '72 ÷ 7 = 10 sisa 2', 'Senin + 2 hari = Rabu') }
};

M['cer-optimasi'] = {
  inti: 'Optimasi biaya bertanya pilihan yang paling murah. Hitung total tiap pilihan sampai selesai. Harga satuan termurah atau diskon terbesar belum tentu memberi total termurah.',
  isi: [
    ['Tujuh bentuk yang sering keluar', T('Bentuk|Yang dihitung', 'Satu jenis kendaraan atau kamar|Bagi, bulatkan ke atas, kali harga', 'Paket boleh digabung|Paket termurah per isi, lalu sisanya', 'Harga + ongkos kirim|Jumlahkan', 'Diskon + biaya admin|Harga setelah diskon, tambah admin', 'Beli n gratis 1|Banyak barang yang dibayar', 'Biaya tetap + per unit|Tetap + unit × biaya', 'Rute dan transit|Semua tiket + biaya transit')],
    ['Satu jenis: bulatkan ke atas', '<p>130 siswa, bus berkapasitas 40 dengan sewa Rp900.000.</p>' + O('130 ÷ 40 = 3,25', 'Perlu 4 bus', '4 × 900.000 = 3.600.000') + '<p>Tiga bus hanya memuat 120 siswa, jadi 10 siswa tertinggal.</p>'],
    ['Paket gabungan', '<p>Perlu 90 kotak. Paket A isi 20 Rp150.000, paket B isi 50 Rp350.000.</p>' + O('A per kotak: 150.000 ÷ 20 = 7.500', 'B per kotak: 350.000 ÷ 50 = 7.000', '2 B: 2 × 350.000 = 700.000 (isi 100)', '1 B + 2 A: 350.000 + 300.000 = 650.000 (isi 90)') + '<p>Paket B lebih murah per kotak, tetapi gabungannya yang paling hemat. Coba selalu dua atau tiga susunan di sekitar jumlah yang diperlukan.</p>'],
    ['Diskon dan biaya admin', O('Harga 400.000', 'Diskon 20%, admin 15.000:', '400.000 − 80.000 + 15.000 = 335.000', 'Diskon 18%, tanpa admin:', '400.000 − 72.000 = 328.000') + '<p>Diskon yang lebih kecil ternyata lebih hemat.</p>'],
    ['Beli 5 gratis 1', '<p>Dengan membayar 5, kamu mendapat 6. Untuk 24 barang ada 24 ÷ 6 = 4 kelompok, jadi yang dibayar 4 × 5 = 20 barang.</p>'],
    ['Biaya tetap dan biaya per unit', '<p>Biaya tetap dihitung <b>satu kali</b>. Makin banyak unitnya, makin menguntungkan penyedia yang biaya per unitnya kecil.</p>' + O('A: 20.000 + 8 × 85.000 = 700.000', 'B: 120.000 + 8 × 55.000 = 560.000')],
    ['Rute', '<p>Gambar titik kota dan tulis harga di garisnya. Banyak transit = banyak kota singgah. Tambahkan biaya transit untuk setiap kota singgah.</p>'],
    ['Menghitung banyak rute', '<p>Dari desa ke hutan atau danau. Dari hutan ke gua atau kastel. Dari danau ke gua. Dari gua ke kastel. Tulis angka pada tiap titik: banyak cara mencapai titik itu.</p>' + O('desa = 1', 'hutan = 1 (dari desa)', 'danau = 1 (dari desa)', 'gua = hutan + danau = 1 + 1 = 2', 'kastel = hutan + gua = 1 + 2 = 3') + U('Jalan yang <b>berurutan</b> dikalikan: 3 jalan lalu 4 jalan = 3 × 4 = 12 cara.', 'Pilihan yang <b>terpisah</b> dijumlahkan: lewat kota lain 12 cara, langsung 2 cara, jadi 14 cara.', 'Ada titik yang ditutup: beri angka 0 pada titik itu, lalu hitung seperti biasa.', 'Wajib melewati suatu titik: seluruh rute dikurangi rute yang tidak melewatinya.')],
    ['Jebakan umum', U('Membulatkan ke bawah sehingga ada yang tidak terangkut.', 'Lupa ongkos kirim, admin, atau biaya transit.', 'Berhenti pada harga satuan termurah.', 'Tidak membaca syarat <i>harus tepat</i>, <i>satu jenis</i>, atau <i>boleh digabung</i>.')],
    ['Langkah mengerjakan', '<ol><li>Garis bawahi syaratnya.</li><li>Hitung total tiap pilihan pada satu baris.</li><li>Tambahkan biaya tambahan.</li><li>Bandingkan totalnya, lalu pilih yang terkecil.</li></ol>']
  ],
  hafal: ['Bandingkan total, bukan harga satuan.', 'Orang dan barang: bulatkan ke atas.', 'Biaya tetap dihitung satu kali.', 'Beli n gratis 1: bagi dengan n + 1.'],
  contoh: { q: 'Panitia perlu 70 kaus. Paket A isi 10 Rp450.000, paket B isi 25 Rp1.050.000. Paket boleh digabung. Berapa biaya termurah?', a: 'Rp3.000.000. Susunan 2 paket B dan 2 paket A berisi 50 + 20 = 70 kaus dengan biaya 2.100.000 + 900.000 = 3.000.000. Pembandingnya: 7 paket A = 3.150.000 dan 3 paket B = 3.150.000.' }
};
})();
