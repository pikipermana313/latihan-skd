/* Materi TIU: Analogi Kata (format: lihat assets/belajar.js). */
(function () {
  var T = SKD.mT, U = SKD.mU, M = SKD.bab;

M['ak-makna'] = {
  inti: 'Soal analogi meminta pasangan kata yang hubungannya sama dengan pasangan contoh. Pada bab ini hubungannya berupa makna: sama, berlawanan, bertingkat, atau sebab-akibat.',
  isi: [
    ['Cara membaca', '<p>"A : B = C : D" dibaca "A terhadap B sama seperti C terhadap D". Buat satu <b>kalimat penghubung</b> yang jelas dari pasangan pertama, lalu masukkan pasangan lain ke kalimat itu.</p>'],
    ['Hubungan makna', T('Hubungan|Contoh|Kalimat penghubung', 'Sinonim|cermat : teliti|A sama artinya dengan B', 'Antonim|boros : hemat|A lawan dari B', 'Tingkat|hangat : panas|B lebih kuat daripada A', 'Sebab-akibat|kemarau : kekeringan|A menyebabkan B', 'Sifat khas|gula : manis|A bersifat B', 'Umum-khusus|bunga : melati|B adalah salah satu jenis A')],
    ['Tingkat atau sinonim?', '<p>Banyak soal memakai kata yang mirip tetapi berbeda kekuatan. <i>Hangat</i> dan <i>panas</i> bukan sinonim. Tanyakan: apakah kedua kata bisa saling menggantikan? Bila tidak, hubungannya tingkat.</p>' + T('Lemah|Kuat', 'gerimis|hujan deras', 'sedih|pilu', 'suka|cinta', 'dingin|beku', 'kesal|murka')],
    ['Arah tidak boleh terbalik', '<p><i>Hangat : panas</i> berjalan dari lemah ke kuat. Opsi <i>beku : dingin</i> salah karena arahnya dari kuat ke lemah. Opsi yang benar hubungannya tetapi terbalik arahnya adalah pengecoh yang paling sering.</p>'],
    ['Antonim yang mutlak dan yang bertingkat', U('Mutlak: tidak ada tengahnya, seperti <i>hidup : mati</i>.', 'Bertingkat: ada tengahnya, seperti <i>tinggi : rendah</i>.', 'Bila dua opsi sama-sama antonim, pilih yang jenisnya sama dengan contoh.')],
    ['Analogi tiga kata', '<p>Untuk pola A : B : C, buat kalimat yang memuat ketiganya. Contoh: <i>gerimis : hujan : badai</i> adalah tiga tingkat yang makin kuat, sama seperti <i>hangat : panas : mendidih</i>.</p>'],
    ['Analogi berbentuk kalimat', '<p>Kadang yang dibandingkan adalah kalimat. Abaikan temanya dan cari hubungan antarbagiannya.</p>' + T('Penanda|Hubungan', 'karena, sebab|sebab lalu akibat', 'agar, supaya|tujuan lalu tindakan', 'meskipun, walaupun|kenyataan berlawanan dengan dugaan', 'jika, apabila|syarat', 'setelah, sebelum|urutan waktu')],
    ['Bila dua opsi tampak benar', '<ol><li>Persempit kalimat penghubungnya.</li><li>Periksa kelas kata: benda dengan benda, sifat dengan sifat.</li><li>Periksa arah dan nilai rasanya, positif atau negatif.</li></ol>'],
    ['Jebakan umum', U('Memilih kata yang <b>setema</b>, bukan yang <b>sehubungan</b>.', 'Kalimat penghubung terlalu umum, misalnya "A berkaitan dengan B".')]
  ],
  hafal: ['Buat kalimat penghubung sebelum melihat opsi.', 'Tingkat bukan sinonim.', 'Arah A ke B harus sama.', 'Hubungan lebih penting daripada tema.'],
  contoh: { q: 'KESAL : MURKA = ... Pilihannya: (a) panas : hangat, (b) lapar : kelaparan, (c) gembira : senang, (d) marah : benci.', a: '(b). Kalimat penghubungnya "B adalah A dalam tingkat yang jauh lebih kuat". Kelaparan adalah lapar yang sangat parah. Opsi (a) arahnya terbalik, (c) hampir sinonim, dan (d) dua perasaan yang berbeda.' }
};

M['ak-fungsi'] = {
  inti: 'Hubungan pada bab ini menjawab pertanyaan siapa memakai apa, untuk apa, dan menghasilkan apa. Kalimat penghubung harus menyebut perannya secara khusus.',
  isi: [
    ['Ragam hubungan', T('Hubungan|Contoh|Kalimat penghubung', 'Alat : fungsi|gunting : memotong|A dipakai untuk B', 'Alat : yang diukur|termometer : suhu|A mengukur B', 'Pelaku : alat|petani : cangkul|A bekerja memakai B', 'Pelaku : hasil|penulis : buku|A menghasilkan B', 'Pelaku : tempat|guru : sekolah|A bekerja di B', 'Pelaku : objek|dokter : pasien|A menangani B', 'Bahan : hasil|tepung : roti|A diolah menjadi B', 'Alat : objek|gergaji : kayu|A dipakai pada B')],
    ['Alat ukur yang sering muncul', T('Alat|Yang diukur', 'barometer|tekanan udara', 'termometer|suhu', 'higrometer|kelembapan udara', 'anemometer|kecepatan angin', 'altimeter|ketinggian', 'seismograf|getaran gempa', 'tensimeter|tekanan darah', 'speedometer|kecepatan kendaraan', 'odometer|jarak tempuh')],
    ['Ahli dan bidangnya', T('Ahli|Bidang', 'arkeolog|peninggalan masa lalu', 'entomolog|serangga', 'ornitolog|burung', 'geolog|bumi dan batuan', 'meteorolog|cuaca', 'kardiolog|jantung', 'etimolog|asal-usul kata', 'numismatikawan|mata uang')],
    ['Menentukan peran', '<p>Bandingkan <i>hakim : vonis</i> dan <i>hakim : pengadilan</i>. Pasangan pertama berhubungan pelaku dan hasil, sedangkan pasangan kedua pelaku dan tempat. Bila contoh soalnya <i>hakim : vonis</i>, jawaban <i>dokter : rumah sakit</i> salah, dan <i>dokter : diagnosis</i> benar.</p>'],
    ['Persempit kalimatnya', '<p>Untuk <i>pena : menulis</i>, kalimat "A dipakai untuk B" masih cocok dengan banyak opsi. Bila ada dua opsi tersisa, tambahkan rincian: alat genggam, dipakai manusia, fungsi utamanya.</p>'],
    ['Kalimat dengan dua benda', '<p><i>Tukang las mengenakan topeng las dan sarung tangan.</i> Hubungannya pelaku dan dua <b>pelindung</b> yang dikenakannya. Kalimat <i>Koki memegang wajan dan spatula</i> salah karena keduanya alat kerja. Periksa kedua benda, jangan hanya yang pertama.</p>'],
    ['Pola menyilang', '<p>Kadang hubungan A : B kurang jelas, tetapi A dan C sejenis serta B dan D sejenis. Contoh: <i>guru : dokter = sekolah : rumah sakit</i>. Periksa pola menyilang ini bila pola lurus gagal.</p>'],
    ['Jebakan umum', U('Fungsi sampingan dianggap fungsi utama.', 'Arah terbalik: <i>memotong : gunting</i>.', 'Pelaku dan alat tertukar: <i>penyapu : sapu</i> berbeda dengan <i>sapu : lantai</i>.')]
  ],
  hafal: ['Tentukan peran tiap kata: pelaku, alat, objek, hasil, atau tempat.', 'Barometer = tekanan udara, higrometer = kelembapan, anemometer = angin.', 'Dua opsi tersisa → persempit kalimat.', 'Pola lurus gagal → coba menyilang.'],
  contoh: { q: 'ARSITEK : RANCANGAN = ... Pilihannya: (a) koki : dapur, (b) komponis : lagu, (c) pilot : pesawat, (d) lagu : penyanyi.', a: '(b). Kalimat penghubungnya "A menciptakan B". Komponis menciptakan lagu. Opsi (a) pelaku dan tempat, (c) pelaku dan alat, sedangkan (d) arahnya terbalik dan penyanyi membawakan lagu, bukan menciptakannya.' }
};

M['ak-bagian'] = {
  inti: 'Hubungan pada bab ini menyangkut susunan dan tempat: bagian dari apa, disimpan di mana, tinggal di mana, dan berasal dari mana.',
  isi: [
    ['Ragam hubungan', T('Hubungan|Contoh|Kalimat penghubung', 'Bagian : keseluruhan|roda : mobil|A adalah bagian dari B', 'Anggota : kelompok|pemain : tim|A adalah anggota B', 'Satuan kecil : besar|menit : jam|Beberapa A membentuk B', 'Hewan : tempat|kuda : istal|A tinggal di B', 'Benda : penyimpanan|padi : lumbung|A disimpan di B', 'Asal : hasil|sapi : susu|A menghasilkan B', 'Negara : ibu kota|Jepang : Tokyo|Ibu kota A adalah B', 'Induk : anak|kuda : belo|Anak A disebut B')],
    ['Bagian dan jenis itu berbeda', '<p><i>Akar : pohon</i> adalah bagian dan keseluruhan. <i>Jati : pohon</i> adalah jenis dan kelompok umum. Uji dengan kalimat: "akar adalah pohon" salah, sedangkan "jati adalah pohon" benar.</p>'],
    ['Tempat dan penyimpanan', T('Benda atau hewan|Tempat', 'pesawat|hanggar', 'mobil|garasi', 'kapal|dermaga', 'buku|perpustakaan', 'arsip|depo arsip', 'peluru|magasin', 'lebah|sarang', 'ikan hias|akuarium')],
    ['Anak hewan', T('Induk|Anak', 'kucing|cemeng', 'kuda|belo', 'kerbau|gudel', 'sapi|pedet', 'katak|berudu')],
    ['Ibu kota yang sering keliru', T('Negara|Ibu kota|Bukan', 'Australia|Canberra|Sydney', 'Turki|Ankara|Istanbul', 'Brasil|Brasilia|Rio de Janeiro', 'Kanada|Ottawa|Toronto', 'Selandia Baru|Wellington|Auckland', 'Vietnam|Hanoi|Ho Chi Minh', 'Myanmar|Naypyidaw|Yangon', 'Swiss|Bern|Zurich')],
    ['Kalimat "terdiri dari"', '<p><i>Gitar terdiri dari badan dan senar</i> memuat dua bagian yang benar-benar menyusun benda. <i>Kaktus terdiri dari duri dan pot</i> salah karena pot hanya wadah. Coret opsi yang salah satu bendanya cuma wadah, pelengkap, atau tempat menyimpan.</p>'],
    ['Seberapa penting bagiannya', '<p>Bila banyak opsi berupa bagian dan keseluruhan, periksa jumlah dan letaknya. <i>Atap : rumah</i> menunjukkan bagian paling atas, jadi <i>topi : kepala</i> kurang tepat karena topi bukan bagian kepala. <i>Tajuk : pohon</i> lebih cocok.</p>'],
    ['Jebakan umum', U('Bagian yang bisa dilepas dan tempat meletakkannya: <i>buku : rak</i> bukan bagian dan keseluruhan.', 'Arah terbalik: <i>mobil : roda</i>.', 'Kota terbesar dianggap ibu kota.')],
    ['Langkah mengerjakan', '<ol><li>Uji "A adalah bagian dari B", lalu "A adalah jenis B", lalu "A berada di B".</li><li>Pilih kalimat yang benar.</li><li>Masukkan semua opsi ke kalimat itu.</li><li>Bila tersisa dua, persempit dengan letak, jumlah, atau fungsi.</li></ol>']
  ],
  hafal: ['Bagian ≠ jenis. Uji dengan kata <i>adalah</i>.', 'Pesawat : hanggar, padi : lumbung, kuda : istal.', 'Australia Canberra, Turki Ankara, Kanada Ottawa.', 'Periksa arah: kecil ke besar atau sebaliknya.'],
  contoh: { q: 'HALAMAN : BUKU = ... Pilihannya: (a) buku : rak, (b) anak tangga : tangga, (c) novel : buku, (d) pohon : daun.', a: '(b). Kalimat penghubungnya "banyak A tersusun membentuk B". Banyak anak tangga membentuk tangga. Opsi (a) benda dan tempat, (c) jenis dan kelompok umum, sedangkan (d) arahnya terbalik.' }
};
})();
