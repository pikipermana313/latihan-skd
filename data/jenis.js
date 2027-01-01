/* Daftar JENIS soal (lapisan di bawah topik/materi).
 * Dipakai oleh kotak "Jenis Soal" (penjelasan) dan kotak "Latihan Soal" (soal).
 * J(id, topik, nama, ciri, cara, trik, kataKunci, opsi, contoh)
 *   topik   : id pada SKD.materi
 *   cara    : butir dipisah tanda |
 *   trik    : butir dipisah tanda |
 *   kataKunci : regex (huruf kecil) untuk memetakan soal lama ke jenis ini; kosong = hanya lewat opsi 'd'
 *   opsi    : 'd' = jenis bawaan topik (menampung soal yang tidak cocok kata kunci), 'l' = di luar kisi-kisi 674
 *   contoh  : contoh singkat (boleh HTML)
 * Soal tambahan per jenis (Tahap B) dimuat dari data/j/<id>.js sebagai SKD.soal['j-<id>'] dengan tanda {lv:'faiz'|'setara'|'sulit'}.
 */
(function () {
  SKD.jenis = [];
  /* Patokan TIU = 10 PDF latihan + try out bimbel milik pemakai. Jenis di daftar ini tidak ada di patokan:
     tidak ditampilkan di Materi, Latihan, game, dan hitungan kemajuan. Berkas dan riwayatnya tetap ada. */
  SKD.jenisSimpan = ['num-pangkat', 'num-statistik', 'num-bilangan', 'kuan-bangun', 'cer-jadwal', 'cer-himpunan', 'der-huruf', 'vb-bacaan',
    'bhs-makna'];   // TWK: tidak ada di 5 PDF dan try out patokan; makna kiasan masuk bab bhs-paragraf
  SKD.jenisBerkas = {};            // id jenis -> true bila ada berkas data/j/<id>.js
  ['fm-gabung', 'ak-makna', 'ak-fungsi', 'ak-bagian', 'num-taksir', 'num-setara', 'cer-optimasi', 'ind-argumen', 'kc-data', 'num-campuran', 'num-pangkat', 'num-persen', 'num-statistik', 'num-bilangan', 'kuan-nilai', 'kuan-variabel', 'kuan-bangun', 'der-suken', 'der-lompat', 'der-tabel', 'der-vert', 'der-fibo', 'der-kali', 'der-aritm', 'cer-jadwal', 'cer-jarak', 'cer-umur', 'cer-campuran', 'cer-himpunan', 'cer-kerja', 'cer-untung', 'sil-kuantor', 'sil-kondisi', 'sil-atau', 'ana-urut', 'ana-kelompok', 'ana-cocok', 'ana-peringkat', 'ind-generalisasi', 'ind-sebab', 'ind-prediksi', 'fs-rotasi', 'fs-jumlah', 'fs-isi', 'fa-transform', 'fa-bentuk', 'fa-beda', 'fm-latin', 'fm-gerak', 'nas-identitas', 'nas-cinta', 'nas-sejarah', 'nas-global', 'nas-persatuan', 'int-gratifikasi', 'int-konflik', 'int-data', 'int-tanggung', 'int-lapor', 'int-teladan', 'bn-nilai', 'bn-peran', 'bn-ancaman', 'bn-sejarah', 'pil-pancasila', 'pil-uud', 'pil-lembaga', 'pil-nkri', 'pil-bhinneka', 'bhs-efektif', 'bhs-ejaan', 'bhs-kata', 'bhs-paragraf', 'bhs-makna', 'pel-keluhan', 'pel-inklusi', 'pel-etika', 'pel-sistem', 'jej-lintas', 'jej-konflik', 'jej-mitra', 'jej-relasi', 'sos-adat', 'sos-ibadah', 'sos-ejek', 'sos-mediasi', 'tik-aman', 'tik-hoaks', 'tik-ai', 'tik-adopsi', 'prof-tenggat', 'prof-salah', 'prof-kritik', 'prof-etika', 'rad-ajakan', 'rad-benci', 'rad-dekat', 'rad-simbol'].forEach(function (i) { SKD.jenisBerkas[i] = true; });   // jenis yang sudah punya berkas soal
  function J(id, topik, n, ciri, cara, trik, kw, opsi, contoh) {
    SKD.jenis.push({ id: id, topik: topik, n: n, ciri: ciri, cara: cara.split('|'), trik: trik ? trik.split('|') : [], kw: kw || '', d: /d/.test(opsi || ''), lama: /l/.test(opsi || ''), contoh: contoh || '' });
  }

  /* ================= TWK ================= */
  J('nas-identitas', 'nasionalisme', 'Identitas nasional',
    'Situasi yang menyentuh bendera, lambang negara, bahasa Indonesia, lagu kebangsaan, Rupiah, atau semboyan. Biasanya ada tekanan untuk menggantikan, merendahkan, atau mengabaikan simbol itu.',
    'Tunjuk dulu simbol negara yang dibicarakan.|Pilih tindakan yang menjaga kehormatan dan fungsi simbol itu sesuai aturan.|Coret opsi yang mengalah pada kepentingan komersial, kenyamanan, atau gengsi.',
    'Aturan pokoknya ada di UU 24/2009 (Bendera, Bahasa, Lambang, Lagu Kebangsaan).|Simbol negara tidak boleh diganti, diposisikan lebih rendah, atau dipakai untuk iklan.',
    'bendera|lambang|garuda|lagu kebangsaan|indonesia raya|rupiah|identitas nasional|merah putih|papan nama|semboyan');
  J('nas-cinta', 'nasionalisme', 'Cinta tanah air',
    'Studi kasus tentang merawat alam, budaya, produk, atau kekhasan daerah sendiri sebagai wujud cinta tanah air.',
    'Cari tindakan yang nyata merawat atau memajukan milik bangsa sendiri.|Pilih yang berdampak jangka panjang dan melibatkan orang lain.|Hindari opsi yang hanya simbolis atau menunggu pihak lain.',
    'Cinta tanah air = menjaga alam, budaya, dan produk sendiri.|Kalau soal menyebut "identitas negara", lihat jenis Identitas nasional.', '', 'd');
  J('nas-sejarah', 'nasionalisme', 'Sejarah pergerakan nasional',
    'Pertanyaan tentang tonggak kebangsaan dan maknanya: 1908, 1928, 1945, Deklarasi Djuanda, dan peristiwa sejenis.',
    'Hafalkan urutan tonggak dan satu kalimat maknanya.|Tentukan apa yang diubah peristiwa itu: kesadaran, persatuan, kedaulatan, atau wilayah.|Cocokkan dengan opsi, jangan terkecoh tahun yang mirip.',
    '1908 kebangkitan (organisasi modern), 1928 persatuan (satu nusa, bangsa, bahasa), 1945 kemerdekaan, 1957 negara kepulauan.|Boedi Oetomo bukan partai politik, melainkan organisasi pelajar dan priayi.',
    '1908|1928|sumpah pemuda|boedi|budi utomo|proklamasi|djuanda|kebangkitan nasional|1957|pergerakan');
  J('nas-global', 'nasionalisme', 'Nasionalisme di era global',
    'Situasi lintas negara: forum internasional, wisatawan, diaspora, produk asing, atau wilayah perbatasan.',
    'Pastikan opsi tetap menjaga identitas bangsa tanpa memusuhi pihak lain.|Pilih yang proporsional: taat aturan forum, tetapi tetap menampilkan keindonesiaan.|Coret chauvinisme (paling unggul) dan sikap menutup diri.',
    'Nasionalisme sehat bersifat terbuka dan tidak merendahkan bangsa lain.|Aturan forum internasional diikuti, identitas tetap ditonjolkan di sesi yang tepat.',
    'asing|internasional|global|luar negeri|diaspora|negara tetangga|perbatasan|wisatawan|konferensi|dunia');
  J('nas-persatuan', 'nasionalisme', 'Persatuan dan kerukunan',
    'Perbedaan pendapat, rivalitas suporter, hoaks pemecah belah, atau kebijakan yang bisa memicu perpecahan.',
    'Tentukan sumber perpecahan: kelompok, daerah, atau informasi palsu.|Pilih tindakan yang mempertemukan pihak berbeda dan menurunkan emosi.|Hindari opsi yang memihak atau memperuncing.',
    'Persatuan dibangun lewat dialog dan kegiatan bersama, bukan lewat larangan.|Saring dulu informasi sebelum membagikannya.',
    'persatuan|antardaerah|perpecahan|terbelah|suporter|kerukunan|beda pendapat|pemecah|kelompok');

  J('int-gratifikasi', 'integritas', 'Gratifikasi dan suap',
    'Seseorang memberi hadiah, parsel, uang terima kasih, atau tawaran imbalan kepada pegawai yang sedang bertugas.',
    'Kenali pemberian yang berhubungan dengan jabatan.|Pilih opsi yang menolak atau mengembalikan, lalu melaporkan lewat jalur resmi.|Pastikan tidak ada opsi yang memakai pemberian itu "sementara".',
    'Menolak diam-diam belum lengkap: lapor ke unit pengendali gratifikasi.|Barang yang tidak bisa dikembalikan (mudah rusak) diserahkan ke instansi.',
    'gratifikasi|hadiah|bingkisan|parsel|suap|imbalan|uang terima kasih|amplop|menawarkan');
  J('int-konflik', 'integritas', 'Konflik kepentingan',
    'Orang yang Anda kenal (kerabat, sahabat, atasan) terlibat dalam keputusan yang harus Anda ambil.',
    'Tentukan siapa yang diuntungkan oleh keputusan Anda.|Pilih opsi yang menyatakan konflik itu dan tidak ikut memutuskan.|Waspadai opsi yang membenarkan dengan alasan "mereka memang layak".',
    'Nyatakan, mundur dari proses, serahkan ke pihak yang netral.|Keadilan harus terlihat adil, bukan hanya benar secara hasil.',
    'kerabat|saudara|keluarga|sahabat|teman dekat|konflik kepentingan|nepotisme|calon|adik|peserta lomba');
  J('int-data', 'integritas', 'Kejujuran data dan laporan',
    'Laporan, kuitansi, angka capaian, absensi, atau ujian yang berpotensi dipalsukan atau dipercantik.',
    'Cari bagian yang tidak sesuai kenyataan.|Pilih opsi yang melaporkan apa adanya sekaligus mencari solusi sah.|Coret opsi yang membuat bukti baru atau menyembunyikan kekurangan.',
    'Tujuan baik tidak membenarkan data palsu.|Lebih baik laporan jujur yang kurang bagus daripada laporan indah yang palsu.',
    'laporan|data|kuitansi|spj|fiktif|angka|capaian|memalsukan|manipulasi|ijazah|kunci jawaban|menyontek|absen|kehadiran|dokumen');
  J('int-tanggung', 'integritas', 'Tanggung jawab dan konsistensi',
    'Janji, tenggat, sisa dana, atau fasilitas dinas: apakah ucapan, sikap, dan tindakan Anda tetap sejalan.',
    'Tentukan komitmen yang sedang diuji.|Pilih opsi yang memenuhi komitmen atau memberi tahu lebih awal dan mencari pengganti resmi.|Hindari opsi yang diam-diam menyimpang.',
    'Janji yang tidak bisa dipenuhi disampaikan sedini mungkin.|Fasilitas dinas hanya untuk keperluan dinas.', '', 'd');
  J('int-lapor', 'integritas', 'Menyikapi pelanggaran orang lain',
    'Anda mengetahui rekan atau atasan melakukan pelanggaran dan harus menentukan sikap.',
    'Pastikan faktanya jelas, jangan menebak.|Pilih jalur resmi (atasan langsung, unit pengawasan) dan jaga kerahasiaan.|Coret opsi mengumbar ke media atau membalas dengan cara sendiri.',
    'Melaporkan bukan berarti menyerang pribadi: sampaikan fakta, bukan penilaian.|Ikut diam sama dengan ikut membiarkan.',
    'melihat rekan|rekan anda.*(memanipulasi|menyalahgunakan|mengirim)|atasan meminta|mengetahui bahwa|melapor|pelanggaran');
  J('int-teladan', 'integritas', 'Nilai integritas dan keteladanan tokoh',
    'Kisah singkat tokoh bangsa, lalu Anda diminta menentukan nilainya, alasan sikapnya, atau penerapannya dalam pekerjaan sekarang.',
    'Cari tindakan nyata tokoh, bukan jabatannya.|Tentukan apa yang ia korbankan atau tolak, lalu cocokkan dengan nilainya.|Bila diminta penerapan, pilih tindakan yang menjaga nilai yang sama sesuai aturan sekarang.',
    'Sembilan nilai: jujur, peduli, mandiri, disiplin, tanggung jawab, kerja keras, sederhana, berani, adil.|Satu kisah dapat memuat beberapa nilai. Pilih nilai yang paling langsung ditunjukkan tindakannya.', '');

  J('bn-nilai', 'bela-negara', 'Nilai dasar dan dasar hukum',
    'Pertanyaan hafalan terapan: nilai dasar bela negara, pasal, undang-undang, dan siapa yang wajib atau boleh ikut.',
    'Hafalkan lima nilai dasar: cinta tanah air, sadar berbangsa dan bernegara, yakin pada Pancasila, rela berkorban, kemampuan awal bela negara.|Hafalkan Pasal 27 ayat (3) dan Pasal 30 UUD 1945.|Perhatikan kata kunci sukarela dan wajib.',
    'UU 3/2002 tentang Pertahanan Negara, UU 23/2019 tentang PSDN.|Komponen Cadangan bersifat sukarela, bukan wajib bagi semua warga.',
    'pasal 27|pasal 30|uu no|undang-undang|nilai dasar|komponen|sukarela|sishankamrata|kemampuan awal|dasar hukum');
  J('bn-peran', 'bela-negara', 'Bela negara sesuai peran',
    'Seseorang dengan profesi tertentu (dokter, petani, guru, ASN) diminta menjalankan perannya demi kepentingan bangsa.',
    'Tentukan profesi dan tugas intinya.|Pilih tindakan yang memakai keahlian itu secara jujur dan bermanfaat bagi orang banyak.|Coret opsi yang menghindar atau menunggu perintah.',
    'Bela negara tidak selalu mengangkat senjata.|Profesionalisme yang jujur adalah bela negara nonfisik.', '', 'd');
  J('bn-ancaman', 'bela-negara', 'Ancaman dan ketahanan',
    'Jenis ancaman (militer, nirmiliter, siber, bencana, disinformasi) dan sikap yang menguatkan ketahanan nasional.',
    'Kelompokkan ancaman: militer atau nirmiliter.|Pilih langkah pencegahan dan penguatan, bukan pembalasan.|Utamakan keterlibatan seluruh warga dan sumber daya.',
    'Ancaman nirmiliter: ideologi, ekonomi, sosial budaya, teknologi, siber.|Ketahanan dibangun lewat kesiapsiagaan, bukan kepanikan.',
    'ancaman|siber|serangan|bencana|ketahanan|nirmiliter|hibrida|disinformasi|pangan|waspada');
  J('bn-sejarah', 'bela-negara', 'Sejarah dan Hari Bela Negara',
    'Peristiwa yang menjadi dasar semangat bela negara, termasuk Hari Bela Negara 19 Desember.',
    'Kaitkan tanggal dengan peristiwanya.|Bedakan peristiwa militer dan peristiwa pemerintahan.|Waspadai pengecoh tanggal 1945 dan 1949.',
    '19 Desember 1948: Agresi Militer II dan pembentukan PDRI di Sumatra.|1 Maret 1949: Serangan Umum di Yogyakarta.',
    '19 desember|pdri|agresi|1948|hari bela negara|gerilya|syafruddin');

  J('pil-pancasila', 'konsensus', 'Pancasila',
    'Soal tentang sila, rumusan, penerapan nilai, atau proses lahirnya dasar negara.',
    'Tentukan sila yang paling terkait dengan kasusnya.|Cocokkan kata kunci: ketuhanan, kemanusiaan, persatuan, kerakyatan, keadilan.|Untuk sejarah, urutkan: 1 Juni, Piagam Jakarta 22 Juni, 18 Agustus 1945.',
    'Penimbunan dan kecurangan ekonomi menyentuh sila kelima.|Musyawarah mencari mufakat menyentuh sila keempat.|Memaksakan agama melanggar sila pertama, memaksakan kehendak melanggar sila keempat.',
    'sila|pancasila|ideologi|piagam jakarta|1 juni|dasar negara|rumusan');
  J('pil-uud', 'konsensus', 'UUD 1945 dan pasal-pasalnya',
    'Soal tentang isi pasal, hak dan kewajiban warga, atau perubahan UUD.',
    'Hafalkan pasal kunci: 1, 18, 27 sampai 34, dan 37.|Baca kata kunci pasal pada soal, lalu cocokkan.|Perhatikan ayat: soal sering menanyakan ayat tertentu.',
    'Pasal 28J: hak dibatasi oleh undang-undang demi hak orang lain.|Pasal 37: perubahan UUD; bentuk NKRI tidak dapat diubah.',
    'pasal|uud|amandemen|perubahan undang|ayat|pembukaan|hak asasi|hak dan kewajiban', 'd');
  J('pil-lembaga', 'konsensus', 'Lembaga negara dan kewenangannya',
    'Siapa yang berwenang melakukan sesuatu: MPR, DPR, DPD, Presiden, MA, MK, KY, BPK.',
    'Hafalkan satu kewenangan utama tiap lembaga.|Cari kata kerja pada soal (menguji, mengubah, memutus, memeriksa).|Cocokkan dengan lembaga yang tepat.',
    'MK menguji UU terhadap UUD; MA menguji aturan di bawah UU.|MPR mengubah dan menetapkan UUD.|DPD mengajukan RUU otonomi daerah.',
    'mpr|dpr|dpd|mahkamah|presiden|komisi yudisial|bpk|kewenangan|lembaga|grasi');
  J('pil-nkri', 'konsensus', 'NKRI dan kedaulatan wilayah',
    'Bentuk negara kesatuan, otonomi daerah, wilayah kepulauan, perbatasan, dan kedaulatan.',
    'Ingat prinsip: Indonesia negara kesatuan yang berotonomi, bukan federal.|Pilih opsi yang menjaga keutuhan wilayah secara damai dan sesuai hukum.|Coret opsi yang memisahkan atau menutup daerah.',
    'Otonomi daerah tidak sama dengan kedaulatan daerah.|Bentuk NKRI tidak dapat diubah (Pasal 37 ayat 5).',
    'nkri|kesatuan|otonomi|wilayah|kepulauan|kedaulatan|pemekaran|perbatasan');
  J('pil-bhinneka', 'konsensus', 'Bhinneka Tunggal Ika',
    'Keberagaman suku, agama, adat dan sikap toleran; asal-usul semboyan.',
    'Pilih opsi yang menghormati perbedaan sambil menjaga kebersamaan.|Hindari opsi yang memaksakan satu kelompok.|Ingat kitab Sutasoma karya Mpu Tantular.',
    'Bhinneka tunggal ika: berbeda-beda tetapi tetap satu.|Toleransi = menghormati, bukan menyeragamkan.',
    'bhinneka|keberagaman|toleran|kerukunan|sutasoma|tunggal ika|adat|minoritas|agama');

  J('bhs-efektif', 'bahasa', 'Kalimat efektif',
    'Memilih kalimat yang hemat, jelas, dan tidak berulang.',
    'Cari subjek dan predikatnya.|Coret kata mubazir: agar supaya, para ... -nya, kepada ... mereka.|Pastikan paralel dan tidak ambigu.',
    'Kalimat efektif: satu gagasan, kata hemat, struktur lengkap.|Kata "daripada", "bagi", "kepada" di awal sering mengaburkan subjek.',
    'efektif');
  J('bhs-ejaan', 'bahasa', 'Ejaan dan tanda baca',
    'Huruf kapital, tanda koma, titik, tanda hubung, serta penulisan di- dan ke-.',
    'Periksa awal kalimat, nama, dan jabatan.|Periksa koma: anak kalimat di awal, perincian, kata penghubung antarkalimat.|Periksa di- (awalan menempel, kata depan terpisah).',
    'Jabatan tanpa nama orang ditulis huruf kecil.|"di" kata depan terpisah (di rumah), "di" awalan menempel (dibaca).',
    'huruf kapital|tanda baca|tanda koma|koma|penulisan huruf|ejaan|tanda titik|\\bdi\\b|eyd|tanda hubung');
  J('bhs-kata', 'bahasa', 'Kata baku dan imbuhan',
    'Memilih bentuk kata yang baku, imbuhan yang tepat, dan penulisan gabungan kata atau partikel -pun.',
    'Hafalkan pasangan baku-tidak baku yang sering keluar.|Periksa imbuhan: me-, ber-, per-, -kan, -i.|Periksa gabungan kata dan partikel pun.',
    'pun dipisah (apa pun), kecuali meskipun, walaupun, sekalipun.|Antar- diserangkaikan: antarkota.',
    'baku|imbuhan|gabungan kata|serangkai|tidak baku|\\bpun\\b|partikel|penulisan kata');
  J('bhs-paragraf', 'bahasa', 'Paragraf dan penalaran bacaan',
    'Gagasan utama, kalimat utama, kalimat tidak padu, urutan kalimat, atau simpulan paragraf.',
    'Baca semua kalimat, tandai yang paling umum.|Gagasan utama biasanya kalimat yang dijelaskan kalimat lain.|Kalimat tidak padu = menyimpang dari topik.',
    'Pola umum ke khusus: kalimat utama di awal.|Pola khusus ke umum: kalimat utama di akhir.',
    'paragraf|gagasan utama|kalimat utama|tidak padu|kalimat ke|\\(1\\)|simpulan paragraf');
  J('bhs-makna', 'bahasa', 'Makna kata dan istilah',
    'Makna denotatif dan konotatif, padanan istilah asing, sinonim, dan pilihan kata yang tepat.',
    'Ganti kata di soal dengan opsi, lihat mana yang paling cocok.|Perhatikan konteks kalimat.|Untuk istilah asing, cocokkan dengan padanan baku.',
    'Konotatif = bermakna kiasan atau nilai rasa.|Padanan baku: unduh (download), unggah (upload), daring (online).', 'makna|konotatif|padanan|istilah|sinonim|antonim|arti kata', 'd');

  /* ================= TIU ================= */
  J('sil-kuantor', 'silogisme', 'Semua, sebagian, dan tidak ada',
    'Premis berkuantor: semua, sebagian, tidak ada. Anda diminta kesimpulan yang pasti benar.',
    'Gambar lingkaran himpunan untuk tiap premis.|Cari hubungan yang selalu terjadi pada semua gambar yang mungkin.|Kesimpulan pasti: hanya yang tidak mungkin salah.',
    '"Semua A adalah B" tidak berarti "semua B adalah A".|Sebagian yang bersyarat bisa menghasilkan "sebagian" saja.|Dua premis "sebagian" jarang menghasilkan kesimpulan pasti.',
    '', 'd', 'Semua perawat sudah divaksin. Sebagian pegawai adalah perawat. Pasti benar: sebagian pegawai sudah divaksin.');
  J('sil-kondisi', 'silogisme', 'Jika-maka (bersyarat)',
    'Premis berbentuk "jika ..., maka ...", sering berantai, lalu ditanya kesimpulan atau ingkaran.',
    'Tuliskan rantai A → B → C.|Dari kebenaran ujung rantai, tarik kesimpulan maju (modus ponens).|Dari kegagalan ujung rantai, tarik kesimpulan mundur (modus tollens).',
    'Jika A→B benar, maka bukan B → bukan A.|Dari B benar tidak dapat disimpulkan A benar.|Ingkaran "jika p maka q" adalah "p dan bukan q".',
    'jika .*maka|jika .*,|hanya jika|modus', '', 'Jika hujan, jalan basah. Jalan tidak basah. Maka tidak hujan.');
  J('sil-atau', 'silogisme', 'Atau, dan, serta ingkaran',
    'Pernyataan dengan "atau"/"dan", ingkaran kalimat, dan pernyataan yang setara.',
    'Tentukan jenis hubungan: atau, dan, jika-maka.|Terapkan aturan ingkaran satu per satu.|Uji pilihan dengan nilai benar-salah bila perlu.',
    'Ingkaran "p atau q" = "bukan p dan bukan q".|Ingkaran "p dan q" = "bukan p atau bukan q".|"Jika p maka q" setara dengan "bukan p atau q".',
    'ingkaran|negasi|setara|ekuivalen|atau secara|rapat dilaksanakan.*atau|membawa .* atau');

  J('ind-generalisasi', 'induktif', 'Generalisasi dari data',
    'Dari beberapa kasus atau data, tarik kesimpulan yang paling dapat diterima.',
    'Hitung seberapa banyak kasus mendukung (sebagian besar, hampir semua).|Pilih kesimpulan yang sebanding dengan data.|Coret kata mutlak: selalu, pasti, satu-satunya.',
    'Induktif menghasilkan kemungkinan, bukan kepastian.|Kesimpulan terkuat memuat kata cenderung, umumnya, kemungkinan.', '', 'd');
  J('ind-sebab', 'induktif', 'Sebab-akibat dan korelasi',
    'Dua hal naik atau turun bersamaan; apakah satu menyebabkan yang lain?',
    'Cari faktor lain yang menjelaskan keduanya.|Cek apakah ada perubahan lain pada waktu yang sama.|Pilih opsi yang menyebut perlu pengujian lebih lanjut.',
    'Korelasi tidak sama dengan sebab-akibat.|Dua perubahan bersamaan = sebab tidak dapat dipastikan.',
    'penyebab|korelasi|bersamaan|faktor ketiga|menyebabkan|sebab|sama-sama|bulan yang sama|berpengaruh|dampak|dipengaruhi');
  J('ind-prediksi', 'induktif', 'Prediksi dan keputusan berdasar data',
    'Dari pola data, diminta memperkirakan atau memilih tindakan yang paling beralasan.',
    'Lihat pola ulang dalam data.|Pilih langkah yang proporsional: persiapkan, pantau, evaluasi.|Hindari tindakan ekstrem berdasarkan data yang sedikit.',
    'Perkiraan boleh, kepastian angka tidak.|Pantau hasil setelah mengambil tindakan.',
    'perkiraan|prediksi|keputusan|tindakan yang|langkah|rencana|diperkirakan|didukung data');
  J('ind-argumen', 'induktif', 'Memperkuat dan memperlemah argumen',
    'Ada pendapat beserta alasannya; pilih pernyataan yang paling memperkuat, memperlemah, atau dikecualikan. Ada juga bentuk dua argumen dan satu fakta: tentukan argumen mana yang diperkuat atau diperlemah.',
    'Tentukan pendapat dan alasannya.|Lingkari perintahnya: memperkuat, memperlemah, atau kecuali.|Uji tiap opsi: membuat pendapat makin yakin, makin ragu, atau tidak berpengaruh.',
    'Penguat terbaik: data pembanding yang keadaannya sama.|Pelemah terbaik: ada penyebab lain, atau sebabnya ada tetapi akibatnya tidak muncul.|Dua argumen dan fakta: cari usulan yang <b>sudah dijalankan</b> dan <b>ada data hasilnya</b>. Hasil sesuai berarti memperkuat, hasil tidak sesuai berarti memperlemah. Tanpa data hasil, tidak berkaitan.',
    '', '', 'Pendapat: lampu jalan mengurangi kecelakaan malam. Pelemah: pada bulan yang sama jalan juga diperbaiki.');

  J('ana-urut', 'analitis', 'Urutan dan posisi',
    'Beberapa orang atau benda menempati urutan, baris, kursi, atau lantai dengan sejumlah syarat.',
    'Buat kotak posisi 1 sampai n.|Tempatkan syarat pasti lebih dulu (posisi tertentu), lalu syarat relatif.|Bila ada beberapa kemungkinan, uji semuanya sebelum menjawab "pasti".',
    'Syarat "tepat setelah" menyatukan dua huruf menjadi satu blok.|Jawaban "pasti benar" harus berlaku di semua susunan yang mungkin.',
    'urutan|berderet|baris|kursi|lantai|loker|duduk|rak|sesi|presentasi|jadwal piket', '', '');
  J('ana-kelompok', 'analitis', 'Pengelompokan dan syarat pemilihan',
    'Memilih anggota tim atau kelompok dengan syarat jika-maka, tepat satu, dan saling melarang.',
    'Ubah tiap syarat menjadi aturan singkat.|Uji tiap opsi jawaban terhadap semua aturan.|Coret opsi yang melanggar satu aturan saja.',
    'Mulai dari opsi jawaban, bukan dari nol.|"Jika dan hanya jika" berarti keduanya dipilih atau keduanya tidak.',
    'tim|kelompok|dipilih|hadir|ikut|calon|rapat dihadiri|peserta lomba', 'd');
  J('ana-cocok', 'analitis', 'Pencocokan data dan tabel',
    'Menghubungkan nama, pekerjaan, kota, atau seleksi berdasarkan tabel kriteria.',
    'Buat tabel kecil dan isi dengan tanda benar atau salah.|Gunakan eliminasi: yang sudah pasti mengurangi kemungkinan lain.|Untuk seleksi, gugurkan yang melanggar syarat lalu urutkan.',
    'Kerjakan syarat negatif dengan mencoret.|Cek ulang opsi terakhir dengan semua petunjuk.',
    '<table|bekerja di|berasal dari|masing-masing|keuangan|humas');
  J('ana-peringkat', 'analitis', 'Peringkat dan perbandingan',
    'Orang atau benda dibandingkan (lebih tinggi, lebih rendah) lalu diurutkan.',
    'Tulis tiap pernyataan sebagai tanda > atau <.|Satukan menjadi satu rantai urutan.|Periksa mana yang pasti dan mana yang belum diketahui.',
    'Gunakan simbol, bukan kalimat panjang.|Dua hal yang tidak dihubungkan petunjuk tidak dapat dibandingkan.',
    'lebih tinggi|lebih rendah|peringkat|tertinggi|terendah|lebih tua|lebih berat|lebih cepat|lebih pendek');

  J('num-campuran', 'berhitung', 'Operasi campuran',
    'Pecahan, desimal, dan persen digabung dalam satu hitungan.',
    'Samakan bentuk bilangan (pecahan semua atau desimal semua).|Kerjakan sesuai urutan: kurung, kali/bagi, tambah/kurang.|Sederhanakan sebelum mengalikan.',
    '12,5% = 1/8, 37,5% = 3/8, 62,5% = 5/8, 87,5% = 7/8.|25% = 1/4, 20% = 1/5, 75% = 3/4.',
    '', 'd', '0,25 × 480 + 3/8 × 160 = 120 + 60 = 180.');
  J('num-pangkat', 'berhitung', 'Pangkat, akar, dan bentuk kuadrat',
    'Akar kuadrat, pangkat, atau selisih kuadrat yang dapat disederhanakan.',
    'Kenali bentuk a² − b² = (a−b)(a+b).|Hafalkan kuadrat bilangan sampai 30 dan kubik sampai 12.|Faktorkan akar menjadi kuadrat sempurna.',
    '47² − 33² = (47−33)(47+33) = 14 × 80 = 1.120.|(a+b)² = a² + 2ab + b².',
    '√|²|³|∛|akar|pangkat|kuadrat', '', '97 × 103 = (100−3)(100+3) = 9.991.');
  J('num-persen', 'berhitung', 'Persen dan pecahan',
    'Menghitung persen dari suatu bilangan atau mengubah antarbentuk.',
    'Ubah persen menjadi pecahan yang mudah.|Hitung bertahap: 10% dulu, lalu kelipatannya.|Periksa satuan dan urutan operasi.',
    '10% dari x digeser koma satu angka.|a% dari b sama dengan b% dari a.',
    '%|persen|pecahan|desimal', '', '35% × 260 = 91 (10% = 26; 30% = 78; 5% = 13).');
  J('num-statistik', 'berhitung', 'Rata-rata, median, dan modus',
    'Menghitung ukuran pemusatan dari beberapa data.',
    'Urutkan data lebih dulu untuk median.|Rata-rata = jumlah data dibagi banyak data.|Modus = nilai yang paling sering muncul.',
    'Menambah satu data: jumlah baru = rata-rata baru × banyak data baru.|Median data genap = rata-rata dua nilai tengah.',
    'rata-rata|median|modus', '', 'Rata-rata 4 data = 25 → jumlahnya 100.');
  J('num-bilangan', 'berhitung', 'Bilangan, FPB, dan KPK',
    'Faktor, kelipatan, sifat habis dibagi, bilangan prima, dan digit.',
    'Faktorkan bilangan ke faktor prima.|FPB ambil pangkat terkecil, KPK pangkat terbesar.|Gunakan aturan habis dibagi 3, 4, 9, 11.',
    'FPB × KPK = hasil kali dua bilangan.|Habis dibagi 9: jumlah digitnya habis dibagi 9.',
    'kpk|fpb|faktor|kelipatan|bilangan prima|habis dibagi|digit|angka satuan|bilangan genap|bilangan ganjil', '', 'KPK 24 dan 36 = 72.');
  J('num-taksir', 'berhitung', 'Taksiran hasil hitung',
    'Soal meminta nilai yang paling mendekati hasil, bukan hasil persisnya.',
    'Bulatkan tiap bilangan ke angka yang mudah.|Sederhanakan dulu, baru kalikan atau bagi.|Pilih opsi terdekat, lalu cek arah pembulatannya.',
    'Bulatkan satu naik dan satu turun supaya kesalahannya saling menutup.|Pecahan aneh didekati pecahan mudah: 21/39 ≈ 1/2.|Bagi 0,25 sama dengan kali 4.',
    '', '', '397 × 51 ≈ 400 × 50 = 20.000.');
  J('num-setara', 'berhitung', 'Operasi yang hasilnya sama',
    'Diminta operasi lain, atau pasangan operasi, yang hasilnya sama.',
    'Perkalian: satu bilangan dikali, yang lain dibagi bilangan yang sama.|Pembagian: kedua bilangan dikali atau dibagi bilangan yang sama.|Bila tidak tampak, hitung hasilnya lalu bandingkan.',
    '36 × 75 = (36 ÷ 4) × (75 × 4) = 9 × 300.|Coret opsi lewat angka satuan atau taksiran.',
    '', '', '32 × 45 = 1.440 = 36 × 40.');

  J('kuan-nilai', 'perbandingan', 'Membandingkan dua nilai',
    'Dua kuantitas P dan Q dibandingkan: lebih besar, lebih kecil, sama, atau tidak dapat ditentukan.',
    'Hitung P dan Q sampai bentuk paling sederhana.|Bandingkan tanpa menghitung penuh bila bisa (perkiraan).|Pilih "tidak dapat ditentukan" hanya bila ada lebih dari satu kemungkinan nilai.',
    'a% dari b = b% dari a.|Bandingkan pecahan dengan perkalian silang.',
    '', 'd', 'P = 35% dari 80 = 28; Q = 80% dari 35 = 28. P = Q.');
  J('kuan-variabel', 'perbandingan', 'Variabel dan ketidakpastian',
    'Nilai x, y, atau a dibatasi syarat (bilangan bulat, kuadrat, pertidaksamaan).',
    'Cari semua nilai variabel yang mungkin.|Hitung P dan Q untuk tiap kemungkinan.|Kalau hasilnya berbeda arah, jawabannya tidak dapat ditentukan.',
    'x² = 36 berarti x = 6 atau x = −6.|Perhatikan syarat positif atau bulat.',
    'bilangan bulat|x dan y|x =|x²|x²|a dan b|y³', '', 'x² = 36, y = 3. x bisa 6 atau −6 → P bisa lebih besar atau lebih kecil.');
  J('kuan-bangun', 'perbandingan', 'Geometri bangun datar',
    'Membandingkan keliling, luas, atau ukuran bangun datar.',
    'Tulis rumus yang dipakai.|Hitung kedua nilai dengan satuan yang sama.|Bandingkan hasilnya.',
    'Persegi: keliling 4s, luas s². Persegi panjang: keliling 2(p+l).|Keliling sama belum berarti luas sama.',
    'keliling|luas|persegi|lingkaran|segitiga|volume|panjang');

  J('der-suken', 'deret', 'Mencari suku ke-n dan jumlah n suku',
    'Deret dikenal polanya, tetapi yang ditanya suku jauh (ke-20, ke-50) atau jumlah beberapa suku.',
    'Tentukan jenis deret: selisih tetap (aritmetika) atau rasio tetap (geometri).|Pakai rumus Un = a + (n−1)b atau Un = a·r^(n−1).|Untuk jumlah n suku, pakai Sn.',
    'Aritmetika: Un = a + (n−1)b; Sn = n/2 (a + Un).|Geometri: Un = a·r^(n−1).|Sudah lompat pola? Ambil satu suku sebagai awal deret baru.',
    'suku ke|jumlah \\d+ suku|suku yang ke|suku ke-|suku ke\\d', '', '5, 8, 11, 14, … Suku ke-20 = 5 + 19 × 3 = 62.');
  J('der-lompat', 'deret', 'Dua deret berselang (lompat)',
    'Suku ganjil dan genap mengikuti pola yang berbeda.',
    'Pisahkan suku urutan ganjil dan genap.|Cari pola tiap deret terpisah.|Lanjutkan keduanya lalu gabungkan.',
    'Bila pola tunggal tidak ketemu, curigai dua deret.|Tandai suku ganjil dengan garis atas dan genap dengan garis bawah.',
    'berselang|suku ganjil|suku genap|dua deret|selang-seling|dua lapis|pola berselang');
  J('der-tabel', 'deret', 'Pola tabel dan matriks angka',
    'Angka disusun dalam tabel (biasanya 3 kolom); satu baris memakai aturan sama.',
    'Cari hubungan antara kolom 1, 2, dan 3 pada baris lengkap.|Uji jumlah, hasil kali, selisih kuadrat.|Terapkan pada baris yang kosong.',
    'Kolom 3 sering berupa a×b ± a ± b atau a² − b².|Uji aturan dengan baris kedua sebelum menjawab.',
    '<td>[^<]*</td><td>[^<]*</td><td>', '', '4, 5, 11; 6, 7, 29 → kolom 3 = (a×b) − (a+b).');
  J('der-vert', 'deret', 'Deret vertikal dan pola khusus',
    'Deret ditulis ke bawah, atau pola khusus (kuadrat, kubik, bilangan prima).',
    'Baca dari atas ke bawah seperti deret biasa.|Cek apakah suku kuadrat, kubik, atau prima.|Cek hubungan antarsuku (hasil kali dua suku sebelumnya).',
    'Kuadrat: 1, 4, 9, 16. Kubik: 1, 8, 27, 64.|Prima: 2, 3, 5, 7, 11, 13.',
    'vertikal|<tr><td>[^<]*</td></tr>|bilangan prima|kuadrat|kubik');
  J('der-fibo', 'deret', 'Jumlah atau hasil dua suku sebelumnya',
    'Setiap suku merupakan jumlah (atau hasil kali) dua suku sebelumnya.',
    'Uji apakah suku ke-3 = suku ke-1 + suku ke-2.|Bila tidak, uji hasil kali atau selisih.|Lanjutkan pola.',
    'Fibonacci: 1, 1, 2, 3, 5, 8.|Pola hasil kali: 2, 3, 6, 18, 108.',
    'jumlah dua suku|hasil kali dua suku|dua suku sebelumnya|suku sebelumnya');
  J('der-kali', 'deret', 'Kali, bagi, dan campuran',
    'Pola kali atau bagi tetap, atau kombinasi kali lalu tambah.',
    'Hitung rasio antarsuku.|Coba kali lalu tambah/kurang bila rasio tidak tetap.|Periksa dengan satu suku berikutnya.',
    'Rasio tetap berarti geometri.|Pola "×2 + 1" atau "×3 − 2" sering muncul.',
    '×|kali|dibagi|geometri|rasio|dikali', '', '2, 3, 7, 22, 89: ×1+1, ×2+1, ×3+1, ×4+1.');
  J('der-aritm', 'deret', 'Selisih tetap dan selisih bertingkat',
    'Suku bertambah atau berkurang dengan selisih tetap, atau selisihnya sendiri membentuk pola.',
    'Hitung selisih antarsuku.|Bila selisih tidak tetap, hitung selisih dari selisihnya.|Lanjutkan pola sampai suku yang diminta.',
    'Selisih 2, 4, 6, 8 → deret kuadrat berurutan.|Selisih berurutan +1 tiap langkah → tingkat dua.', '', 'd', '2, 5, 11, 20, 32: selisih 3, 6, 9, 12 → suku berikutnya 32 + 15 = 47.');
  J('der-huruf', 'deret-huruf', 'Deret huruf',
    'Huruf disusun berpola dengan loncat tetap atau bertingkat (lama, di luar kisi-kisi 674).',
    'Ubah huruf menjadi nomor alfabet (A=1 … Z=26).|Cari pola angka.|Ubah kembali ke huruf.',
    'Alfabet melingkar: setelah Z kembali ke A.|Dua deret berselang sering dipakai.', '', 'dl', 'B, C, E, H, L: loncat +1, +2, +3, +4 → berikutnya Q.');

  J('cer-jadwal', 'cerita', 'Jadwal berulang (KPK)',
    'Beberapa hal terjadi berulang pada selang berbeda; kapan bersamaan lagi?',
    'Tulis selang tiap kejadian.|Cari KPK dari semua selang.|Tambahkan KPK pada waktu awal.',
    'KPK dihitung dari faktor prima.|Ubah menit ke jam setelah ketemu KPK.',
    'bersama lagi|berulang|setiap \\d+ menit|bersama pukul|berangkat bersama|bersamaan lagi|kembali bersama');

  J('cer-jarak', 'cerita', 'Jarak, kecepatan, dan waktu',
    'Dua kendaraan berangkat, berpapasan, atau mengejar; ditanya waktu atau jarak.',
    'Gambar garis jarak dan arah.|Berlawanan arah: jumlahkan kecepatan. Searah: kurangi.|Hitung selisih waktu berangkat lebih dulu.',
    's = v × t.|Berpapasan: waktu = jarak tersisa dibagi (v1 + v2).|Ubah menit ke jam sebelum menghitung.',
    'km|kecepatan|berpapasan|berangkat|menempuh|jarak|per jam', '', 'Jarak 240 km, 60 dan 80 km/jam berpapasan dalam 240/140 jam.');
  J('cer-umur', 'cerita', 'Umur dan perbandingan',
    'Umur dua orang atau lebih pada waktu berbeda dengan perbandingan tertentu.',
    'Tulis umur sekarang sebagai variabel.|Tambah atau kurangi tahun pada semua orang.|Susun persamaan dari perbandingan.',
    'Selisih umur selalu tetap.|Misalkan umur dengan perbandingan (3x dan 5x).',
    'umur|usia|tahun lalu|tahun lagi|tahun yang lalu', '', 'Umur ayah 3 kali anak; 6 tahun lagi 5:2 → anak 18.');
  J('cer-campuran', 'cerita', 'Campuran dan kadar',
    'Dua larutan atau barang dengan kadar atau harga berbeda dicampur.',
    'Hitung zat murni tiap bagian.|Jumlahkan zat murni dan total volume.|Kadar = zat murni dibagi total.',
    'Kadar akhir selalu di antara kadar kedua bahan.|Garis "salib" mempercepat perbandingan campuran.',
    'larutan|kadar|campur|campuran|kualitas|dicampur', '', '600 ml 15% + 400 ml 40% = 250/1000 = 25%.');
  J('cer-himpunan', 'cerita', 'Himpunan, kombinasi, dan peluang',
    'Survei dengan dua kelompok yang beririsan, memilih orang, atau peluang pengambilan.',
    'Gambar diagram Venn.|n(A atau B) = n(A) + n(B) − n(irisan).|Untuk peluang: kemungkinan yang diinginkan dibagi seluruh kemungkinan.',
    'Yang tidak memilih keduanya dikeluarkan dulu dari total.|Kombinasi C(n,r) = n! / (r!(n−r)!).',
    'survei|memakai|keduanya|peluang|diambil|kombinasi|cara memilih|susunan|disurvei');
  J('cer-kerja', 'cerita', 'Pekerjaan dan debit',
    'Beberapa pekerja, pompa, atau keran bekerja sama dan ditanya waktu selesai.',
    'Ubah ke laju per satuan waktu (1/waktu).|Jumlahkan laju yang bekerja bersama, kurangi laju pembuangan.|Waktu = 1 dibagi laju total.',
    'A 6 jam dan B 4 jam: bersama 1/6 + 1/4 = 5/12 → 2,4 jam.|Total pekerjaan = pekerja × hari.|Persen isi tangki: bandingkan selisih persennya, bukan isinya.|Stok habis: pemakai × hari selalu tetap.',
    'pekerja|pompa|keran|mengisi|menyelesaikan pekerjaan|bak|kolam|debit|renovasi', '', 'Pekerjaan dengan 12 orang 20 hari = 240 hari-orang.');
  J('cer-untung', 'cerita', 'Untung, rugi, diskon, dan bunga',
    'Harga, diskon bertingkat, bunga, atau keuntungan pedagang.',
    'Tentukan modal sebagai 100%.|Hitung diskon bertingkat satu per satu, bukan dijumlah.|Bandingkan hasil akhir tiap tawaran.',
    'Diskon 20% lalu 10% = pengali 0,8 × 0,9 = 0,72.|Untung% = untung dibagi modal.',
    'harga|diskon|untung|rugi|bunga|modal|laba|tabungan|dijual|potongan', 'd', 'Harga 100 → +20% → 120 → −25% → 90 (turun 10%).');
  J('cer-optimasi', 'cerita', 'Optimasi biaya dan hitung rute',
    'Ada beberapa paket, kendaraan, toko, atau rute; pilih yang biayanya paling kecil dan syaratnya terpenuhi. Ada juga soal menghitung banyak rute berbeda.',
    'Tandai syarat: harus pas, paling sedikit, atau maksimal anggaran.|Hitung biaya total tiap pilihan, termasuk ongkos dan biaya tambahan.|Pilih total terkecil yang masih memenuhi syarat.',
    'Harga per satuan termurah belum tentu total termurah.|Hasil bagi yang bersisa dibulatkan ke atas.|Cek gabungan paket besar dan paket kecil.|Banyak rute: tulis angka di tiap titik, lalu jumlahkan yang masuk.',
    '', '', '100 kotak: 2 paket isi 50 seharga Rp800.000 = Rp1.600.000.');
  J('fs-rotasi', 'fig-serial', 'Serial: rotasi dan pergeseran',
    'Gambar berputar atau berpindah posisi tiap langkah dengan besar tetap.',
    'Hitung besar putaran dari gambar 1 ke 2.|Terapkan putaran yang sama ke gambar berikutnya.|Periksa unsur lain (isian, jumlah) secara terpisah.',
    'Pisahkan tiap unsur gambar, jangan menebak seluruh gambar.|Putaran 45° atau 90° searah jarum jam paling sering.',
    'putar|rotasi|berputar|geser|pindah|searah|berlawanan arah');
  J('fs-jumlah', 'fig-serial', 'Serial: jumlah bertambah atau berkurang',
    'Jumlah sisi, titik, atau garis berubah teratur tiap gambar.',
    'Hitung jumlah unsur di tiap gambar.|Cari pola aritmetika (+1, −1) atau lompat.|Terapkan ke gambar berikutnya.',
    'Bentuk bersisi n: segitiga 3, persegi 4, segi lima 5.|Hitung dari kiri ke kanan, bukan dari opsi.',
    'jumlah|bertambah|berkurang|sisi|titik|garis');
  J('fs-isi', 'fig-serial', 'Serial: isian dan pola bergantian',
    'Isian kosong, penuh, atau setengah berganti tiap langkah.',
    'Tulis urutan isian (kosong, penuh, kosong…).|Cari pola bergantian atau siklus tiga.|Cocokkan dengan opsi.',
    'Pola berselang dua: kosong-penuh-kosong-penuh.|Siklus tiga: kosong-setengah-penuh.', '', 'd');

  J('fa-transform', 'fig-analogi', 'Analogi gambar: perubahan',
    'Gambar 1 menjadi gambar 2 melalui perubahan tetap; terapkan pada gambar 3.',
    'Catat tiap perubahan dari 1 ke 2 (putar, isian, jumlah, bentuk).|Terapkan perubahan itu satu per satu pada gambar 3.|Cocokkan dengan opsi.',
    'Satu perubahan bisa tersembunyi: periksa semua unsur.|Rotasi searah jarum jam dihitung dari posisi atas.', '', 'd');
  J('fa-bentuk', 'fig-analogi', 'Analogi gambar: bentuk dan isian',
    'Bentuk berubah menurut aturan (jumlah sisi bertambah, isian dibalik).',
    'Hitung perubahan jumlah sisi.|Perhatikan isian yang dibalik atau dipertahankan.|Terapkan ke gambar ketiga.',
    'Isian dibalik: kosong menjadi penuh.|Jumlah sisi bertambah satu.', 'bentuk|sisi|isian dibalik');
  J('fa-beda', 'fig-analogi', 'Ketidaksamaan (cari yang berbeda)',
    'Empat gambar mengikuti satu aturan, satu lainnya berbeda. Termasuk mencari gambar yang tidak dapat dilipat menjadi kubus atau balok.',
    'Bandingkan unsur gambar satu per satu.|Cari aturan yang dimiliki empat gambar.|Pilih gambar yang melanggar aturan.',
    'Hitung jumlah sisi, isian, dan arah.|Aturannya sering tersembunyi pada satu unsur kecil.|Jaring-jaring: cari dua petak yang bertumpuk saat dilipat.', '', '');

  J('fm-latin', 'fig-matriks', 'Matriks: bentuk dan isian bergilir',
    'Matriks 3×3 dengan setiap bentuk atau isian muncul sekali pada tiap baris dan kolom.',
    'Daftarkan bentuk dan isian pada baris dan kolom terakhir.|Cari yang belum muncul.|Gabungkan menjadi gambar jawaban.',
    'Pola ini disebut persegi latin.|Periksa dua unsur terpisah.', '', 'd');
  J('fm-gerak', 'fig-matriks', 'Matriks: rotasi dan pergeseran',
    'Unsur berputar atau bergeser mengikuti baris dan kolom.',
    'Hitung perubahan antar sel dalam satu baris.|Hitung perubahan antar sel dalam satu kolom.|Terapkan keduanya pada sel kosong.',
    'Arah baris dan kolom bisa berbeda besar putaran.|Lihat panah: sering mewakili rotasi.', 'putar|rotasi|berputar|panah|arah');

  J('fm-gabung', 'fig-matriks', 'Matriks: gabung, hilang, dan cermin',
    'Gambar ketiga diperoleh dari gambar pertama dan kedua: digabung, yang sama dihilangkan, atau dicerminkan lalu warnanya dibalik.',
    'Bandingkan gambar 1, 2, dan 3 pada baris pertama.|Tanyakan nasib objek yang sama: hilang, tetap, atau hanya itu yang tersisa.|Uji aturannya pada baris kedua, lalu terapkan pada baris ketiga.',
    'Objek berkurang: yang sama dihilangkan.|Banyak objek tetap dan warnanya berubah: cermin dan balik warna.|Baris tidak cocok: coba per kolom.', '', '');

  J('ak-makna', 'analogi-kata', 'Analogi: sinonim, antonim, dan tingkat',
    'Pasangan kata dengan hubungan makna: sama, berlawanan, atau tingkat.',
    'Buat kalimat penghubung pasangan pertama.|Terapkan kalimat yang sama pada pilihan.|Pastikan arah hubungan (A:B) tidak terbalik.',
    'Hubungan harus sama persis, termasuk arah.|Coba "A adalah B yang ...".', 'sinonim|antonim|lawan|tingkat|sebab|akibat|kemarau|kekeringan');
  J('ak-fungsi', 'analogi-kata', 'Analogi: fungsi, alat, dan pelaku',
    'Pasangan kata dengan hubungan fungsi, alat, atau pelaku dan hasilnya.',
    'Buat kalimat: "A dipakai untuk B" atau "A menghasilkan B".|Uji tiap opsi dengan kalimat itu.|Pilih hubungan yang paling spesifik.',
    'Pelaku : hasil kerja (hakim : vonis).|Alat : sasaran (termometer : suhu).', '', 'd');
  J('ak-bagian', 'analogi-kata', 'Analogi: bagian, tempat, dan asal',
    'Pasangan kata dengan hubungan bagian-keseluruhan, tempat, atau asal.',
    'Tentukan hubungan: bagian, tempat, ibu kota, penghasil.|Buat kalimat penghubung.|Uji tiap opsi.',
    'Negara : ibu kota.|Padi : lumbung (tempat penyimpanan).', 'bagian|asal|ibu kota|tempat|penghasil|lumbung|kandang');

  J('vb-bacaan', 'verbal', 'Penalaran verbal (bacaan)',
    'Kesimpulan atau inferensi dari teks (lama, di luar kisi-kisi 674).',
    'Baca pertanyaan lebih dulu.|Cari kalimat dalam teks yang menjawab.|Pilih yang didukung teks, bukan opini sendiri.',
    'Jawaban tidak boleh menambah informasi di luar teks.', '', 'dl');
  J('kc-data', 'kecukupan', 'Kecukupan data',
    'Dua pernyataan disediakan; apakah cukup untuk menjawab pertanyaan?',
    'Cek pernyataan (1) saja, lalu (2) saja.|Bila belum cukup, cek gabungan keduanya.|Pilih opsi sesuai hasil.',
    'Cukup berarti satu jawaban pasti, bukan banyak kemungkinan.|Jawaban "pasti tidak" juga berarti cukup.', '', 'd', 'Berapa x? (1) 2x + 3 = 11. (2) x genap. Jawaban: (1) saja cukup, karena x pasti 4.');

  /* ================= TKP ================= */
  J('pel-keluhan', 'pelayanan', 'Menghadapi keluhan dan emosi warga',
    'Warga marah, kecewa, atau memviralkan keluhan.',
    'Tenangkan dan dengarkan sampai selesai.|Minta maaf atas ketidaknyamanan, bukan menyalahkan.|Tawarkan solusi atau tindak lanjut yang jelas.',
    'Poin tertinggi: empati + solusi + tindak lanjut.|Poin rendah: membalas emosi atau menghindar.',
    'marah|keluhan|kecewa|viral|rating|komplain|menuduh|kesal|protes');
  J('pel-inklusi', 'pelayanan', 'Pelayanan inklusif dan kelompok rentan',
    'Warga lansia, penyandang disabilitas, ibu hamil, atau yang tidak bisa membaca membutuhkan bantuan khusus.',
    'Identifikasi kebutuhan khusus pemohon.|Sesuaikan cara layanan, tetap sopan dan menjaga martabatnya.|Pastikan ia benar-benar paham sebelum selesai.',
    'Utamakan yang paling membutuhkan tanpa melanggar prosedur.|Jangan membuat pemohon merasa malu.',
    'lansia|disabilitas|tuli|netra|hamil|terpencil|buta huruf|kursi roda|difabel|membaca');
  J('pel-etika', 'pelayanan', 'Prosedur, antrean, dan godaan',
    'Permintaan didahulukan, bingkisan, calo, atau berkas kurang tetapi dipaksa diterima.',
    'Pegang prosedur dan keadilan antrean.|Sampaikan dengan sopan alasan aturan.|Tawarkan jalan yang sah.',
    'Poin tertinggi: tegas pada aturan, ramah pada orangnya.|Poin terendah: menerima imbalan.',
    'antre|didahulukan|bingkisan|imbalan|calo|tutup|prosedur|syarat|kenal dengan|menyelipkan|berkas yang kurang');
  J('pel-sistem', 'pelayanan', 'Gangguan layanan dan perbaikan',
    'Sistem mati, informasi tidak konsisten, atau standar waktu tidak sesuai kenyataan.',
    'Tetap layani dengan cara sah yang tersedia.|Informasikan kondisi dengan jujur.|Laporkan masalah dan usulkan perbaikan.',
    'Poin tertinggi: layani + jelaskan + perbaiki akar masalah.|Poin rendah: menunggu atau menutup layanan.', '', 'd');

  J('jej-lintas', 'jejaring', 'Kerja sama lintas unit',
    'Data atau tugas dipegang unit lain; Anda butuh kerja sama.',
    'Tentukan siapa pemilik data dan wewenangnya.|Komunikasikan kebutuhan secara resmi dan jelas.|Tindak lanjuti sampai selesai.',
    'Gunakan jalur resmi tertulis.|Tawarkan timbal balik yang wajar.', 'lintas|unit lain|instansi lain|data yang dipegang|rapat koordinasi|berkoordinasi');
  J('jej-konflik', 'jejaring', 'Konflik dan perbedaan dalam tim',
    'Dua anggota berselisih, pendapat ditolak, atau terjadi salah paham.',
    'Dengarkan kedua pihak.|Cari kepentingan bersama.|Putuskan berdasarkan fakta, bukan siapa yang lebih senior.',
    'Poin tertinggi: fasilitasi dan cari kesepakatan.|Poin rendah: memihak atau mendiamkan.',
    'berselisih|konflik|bertentangan|dikritik|ditolak|salah paham|tersinggung|saling');
  J('jej-mitra', 'jejaring', 'Mitra eksternal dan etika',
    'Swasta, relawan, atau komunitas menawarkan kerja sama dengan syarat tertentu.',
    'Periksa syarat dan potensi konflik kepentingan.|Terima bila sesuai aturan dan tujuan.|Tolak halus bila melanggar netralitas.',
    'Netralitas dan transparansi adalah kunci.|Kerja sama dicatat dan disetujui atasan.',
    'mitra|swasta|sponsor|relawan|komunitas|klausul|startup|organisasi masyarakat|ormas');
  J('jej-relasi', 'jejaring', 'Membangun relasi baru',
    'Memperluas jaringan kerja, berkenalan, dan menjaga hubungan.',
    'Perkenalkan diri dan tujuan kerja sama.|Bangun komunikasi rutin.|Beri manfaat, tidak hanya meminta.',
    'Jaringan dibangun secara terencana.|Catat kontak dan kesepakatan.', '', 'd');

  J('sos-adat', 'sosbud', 'Adat dan kebiasaan setempat',
    'Ditempatkan di daerah dengan adat berbeda atau diminta menyesuaikan jadwal dengan adat.',
    'Pelajari kebiasaan setempat.|Hormati adat selama tidak melanggar hukum.|Komunikasikan dengan tokoh setempat.',
    'Adat dihormati dalam batas aturan.|Bertanya lebih baik daripada menebak.',
    'adat|tetua|upacara|kebiasaan|tamu|ritual|menghadap kepala');
  J('sos-ibadah', 'sosbud', 'Toleransi dan ibadah',
    'Perbedaan keyakinan, jadwal ibadah, hari raya, dan makanan.',
    'Pastikan hak beribadah terpenuhi.|Cari solusi yang adil bagi semua.|Hindari mengistimewakan satu kelompok.',
    'Toleransi = menghormati, bukan menyeragamkan.|Jadwal dibuat bergantian dan adil.',
    'ibadah|puasa|agama|hari raya|keyakinan|cuti bersama|rumah ibadah|salat|natal|menu');
  J('sos-ejek', 'sosbud', 'Diskriminasi dan perundungan',
    'Ejekan, candaan menyinggung, atau pengucilan karena logat, suku, atau kondisi tubuh.',
    'Hentikan perilaku itu dengan baik.|Dukung korban dan tawarkan pelaporan.|Jangan ikut tertawa.',
    'Poin tertinggi: hentikan + dukung korban.|Poin rendah: ikut-ikutan atau diam.',
    'ejek|logat|mengejek|diskriminasi|candaan|lelucon|pelecehan|menyinggung|tertawa|dikucilkan');
  J('sos-mediasi', 'sosbud', 'Menengahi konflik warga',
    'Warga atau kelompok berselisih dan Anda diminta menengahi.',
    'Dengarkan semua pihak.|Cari fakta.|Fasilitasi musyawarah dan hasilnya dicatat.',
    'Netral dan tidak memihak.|Kesepakatan dibuat tertulis.', '', 'd');

  J('tik-aman', 'tik', 'Keamanan akun dan data',
    'Tautan mencurigakan, kata sandi, OTP, flashdisk, peretasan, atau data pribadi.',
    'Jangan klik atau bagikan.|Amankan akun dan laporkan ke tim TI.|Simpan bukti dan ikuti prosedur.',
    'Kata sandi dan OTP tidak boleh diberikan kepada siapa pun.|Laporkan insiden segera.',
    'kata sandi|password|tautan|phishing|otp|retas|peretasan|data pribadi|flashdisk|ransomware|terkunci|surel|nomor induk|akses');
  J('tik-hoaks', 'tik', 'Hoaks dan media sosial',
    'Informasi palsu, video dipotong, akun instansi bermasalah, atau komentar warga.',
    'Periksa sumber dan konteks.|Klarifikasi lewat kanal resmi.|Jangan ikut menyebarkan.',
    'Cek fakta sebelum membagikan.|Respons cepat, sopan, dan berbasis data.',
    'hoaks|viral|media sosial|unggahan|video|dipotong|akun|komentar|beredar|deepfake|rekaman suara');
  J('tik-ai', 'tik', 'Kecerdasan buatan dan alat digital',
    'Memakai AI, penerjemah daring, spreadsheet, atau dasbor untuk pekerjaan.',
    'Gunakan sebagai alat bantu, bukan pengganti penilaian.|Periksa hasilnya.|Jangan memasukkan data rahasia.',
    'Verifikasi keluaran AI sebelum dipakai.|Data sensitif tidak diunggah ke layanan publik.',
    'kecerdasan buatan|\\bai\\b|chatbot|penerjemah|otomatis|dasbor|spreadsheet|lembar kerja');
  J('tik-adopsi', 'tik', 'Adaptasi aplikasi dan sistem baru',
    'Aplikasi atau cara kerja digital baru diterapkan dan rekan belum terbiasa.',
    'Pelajari dan manfaatkan pelatihan.|Bantu rekan yang kesulitan.|Beri masukan perbaikan.',
    'Sikap terbuka dan mau belajar bernilai tinggi.|Jangan menolak karena nyaman dengan cara lama.', '', 'd');

  J('prof-tenggat', 'profesionalisme', 'Prioritas dan tenggat',
    'Banyak tugas, tenggat berdekatan, atau permintaan mendadak.',
    'Susun prioritas: penting dan mendesak.|Komunikasikan kendala sejak awal.|Selesaikan bertahap dan lapor.',
    'Poin tertinggi: prioritaskan + komunikasikan.|Poin rendah: menunda tanpa kabar.',
    'tenggat|mendadak|prioritas|bersamaan|menumpuk|lembur|target|berdekatan', 'd');
  J('prof-salah', 'profesionalisme', 'Mengakui dan memperbaiki kesalahan',
    'Anda menemukan kesalahan sendiri atau kekurangan hasil kerja.',
    'Akui segera.|Perbaiki dan cegah terulang.|Informasikan ke pihak terkait.',
    'Kesalahan yang diakui lebih cepat lebih murah dampaknya.|Jangan menyalahkan orang lain.',
    'kesalahan|keliru|audit|kurang dokumen|dikembalikan|salah hitung|salah tulis|temuan');
  J('prof-kritik', 'profesionalisme', 'Kritik, perubahan, dan pengembangan diri',
    'Menerima kritik, pelatihan, mutasi, atau tugas di luar keahlian.',
    'Dengarkan tanpa membela diri.|Ambil pelajarannya.|Susun rencana peningkatan kompetensi.',
    'Kritik diterima sebagai masukan.|Belajar cepat adalah nilai plus.',
    'kritik|pelatihan|belum kuasai|dimutasi|umpan balik|promosi|menguasai|kompetensi|belum anda kuasai|inovatif|meremehkan|ide ');
  J('prof-etika', 'profesionalisme', 'Batas etika dan perintah atasan',
    'Atasan atau situasi mendorong penyimpangan kecil (tanda tangan, tanggal, anggaran).',
    'Tentukan bagian yang melanggar aturan.|Tolak dengan sopan dan jelaskan alasannya.|Tawarkan solusi yang sah.',
    'Tanggung jawab tidak pindah ke atasan.|Poin tertinggi: menolak penyimpangan sambil membantu penyelesaian.',
    'atasan meminta|pimpinan meminta|menandatangani|tanggal surat|sisa anggaran|sampingan|pulang lebih awal|menghabiskan|mengubah tanggal|melanggar|membocorkan|rahasia|tender|menguntungkan|keluarganya|pribadinya|menutupi|spj|pengadaan|memberi nilai');

  J('rad-ajakan', 'antiradikal', 'Ajakan dan ideologi radikal',
    'Ajakan menolak Pancasila, kajian tertutup, atau narasi bahwa negara tidak sah.',
    'Tolak tegas dan jangan ikut menyebarkan.|Laporkan ke atasan atau aparat.|Beri pemahaman dengan tenang.',
    'Radikalisme ditolak tegas tetapi bijak.|Menolak Pancasila bertentangan dengan kewajiban ASN.', '', 'd');
  J('rad-benci', 'antiradikal', 'Ujaran kebencian dan hoaks SARA',
    'Pesan berantai atau video yang menyerang kelompok tertentu.',
    'Jangan teruskan.|Klarifikasi atau laporkan.|Ajak orang lain berpikir kritis.',
    'Cek sumber sebelum membagikan.|Kebencian terhadap kelompok bukan kritik.',
    'membenci|kebencian|video yang|pesan berantai|menyerang|kelompok agama|menghujat|narasi|ujaran|memusuhi');
  J('rad-dekat', 'antiradikal', 'Orang terdekat yang terpapar',
    'Teman, anak, murid, atau tetangga mulai menarik diri atau berubah pandangan.',
    'Dekati dengan empati dan dengarkan.|Libatkan keluarga dan pihak berwenang.|Jangan menghakimi.',
    'Pendekatan humanis lebih efektif daripada konfrontasi.|Cari bantuan profesional bila perlu.',
    'adik|anak anda|teman sekamar|murid|menarik diri|kerabat|tetangga|siswa|terpapar|mantan|sekamar');
  J('rad-simbol', 'antiradikal', 'Simbol negara dan kewarganegaraan',
    'Penolakan upacara, bendera, pajak, atau pemilihan dengan alasan ideologis.',
    'Pegang kewajiban sebagai warga negara.|Ajak diskusi dengan fakta.|Laporkan bila mengarah pada kekerasan.',
    'Hormat pada bendera adalah bagian kewajiban warga.|Kritik terhadap pemerintah boleh, penolakan negara tidak.',
    'upacara|bendera|hormat|pajak|pemilihan|golput|demokrasi|kewarganegaraan');
  /* jenisSemua = semua jenis (untuk memetakan soal lama dan membaca riwayat); jenis = yang ditampilkan. */
  SKD.jenisSemua = SKD.jenis;
  SKD.jenisSemua.forEach(function (j) { if (SKD.jenisSimpan.indexOf(j.id) >= 0) j.simpan = j.lama = true; });
  SKD.jenis = SKD.jenisSemua.filter(function (j) { return !j.simpan; });
  SKD.materiSemua = SKD.materi;
  SKD.materi = SKD.materiSemua.filter(function (m) { return SKD.jenis.some(function (j) { return j.topik === m.id; }); });
})();
