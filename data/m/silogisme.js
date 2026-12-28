/* Materi TIU: Silogisme (format: lihat assets/belajar.js). */
(function () {
  var T = SKD.mT, U = SKD.mU, O = SKD.mO, M = SKD.bab;

M['sil-kuantor'] = {
  inti: 'Silogisme menarik kesimpulan dari dua pernyataan atau lebih yang disebut premis. Kesimpulan yang benar adalah yang <b>selalu</b> berlaku bila semua premis dianggap benar, meskipun isinya terasa aneh.',
  isi: [
    ['Istilah dasar', T('Istilah|Arti', 'Premis|Pernyataan yang dianggap benar', 'Kuantor|Kata yang menunjukkan jumlah: semua, sebagian, tidak ada', 'Term tengah|Kelompok yang muncul di kedua premis dan menjadi penghubung', 'Kesimpulan|Hubungan dua kelompok lain setelah term tengah dihapus')],
    ['Arti tiap kuantor', T('Pernyataan|Gambar lingkaran|Boleh dibalik?', 'Semua A adalah B|Lingkaran A berada di dalam B|Tidak. Belum tentu semua B adalah A', 'Tidak ada A yang B|Lingkaran A dan B terpisah|Ya. Tidak ada B yang A', 'Sebagian A adalah B|Lingkaran A dan B beririsan|Ya. Sebagian B adalah A', 'Sebagian A bukan B|Ada bagian A di luar B|Tidak') + '<p>Kata <i>sebagian</i> berarti "paling sedikit satu". Jadi, <i>sebagian</i> tidak menutup kemungkinan semuanya.</p>'],
    ['Pasangan premis yang punya kesimpulan', T('Premis 1|Premis 2|Kesimpulan', 'Semua A adalah B|Semua B adalah C|Semua A adalah C', 'Semua A adalah B|Tidak ada B yang C|Tidak ada A yang C', 'Sebagian A adalah B|Semua B adalah C|Sebagian A adalah C', 'Sebagian A adalah B|Tidak ada B yang C|Sebagian A bukan C')],
    ['Pasangan yang tidak punya kesimpulan pasti', U('Sebagian + sebagian: "Sebagian pegawai suka kopi. Sebagian penyuka kopi suka teh."', 'Tidak ada + tidak ada: dua larangan tidak menghubungkan apa pun.', 'Semua A adalah B + semua C adalah B: A dan C sama-sama di dalam B, tetapi bisa saja terpisah.', 'Semua A adalah B + sebagian B adalah C: bagian B yang termasuk C bisa saja bukan A.')],
    ['Dua aturan cepat', U('Bila ada premis <i>sebagian</i>, kesimpulannya paling kuat hanya <i>sebagian</i>.', 'Bila ada premis negatif (<i>tidak ada, bukan</i>), kesimpulannya juga negatif.')],
    ['Kata lain untuk kuantor', T('Kelompok|Kata yang dipakai soal', 'Semua|setiap, seluruh, tiap, siapa pun yang', 'Sebagian|beberapa, ada, sejumlah', 'Tidak ada|tak satu pun, semua ... bukan ...')],
    ['Langkah mengerjakan', '<ol><li>Tandai kelompok yang muncul dua kali. Itulah term tengah.</li><li>Gambar lingkaran premis <i>semua</i> atau <i>tidak ada</i> lebih dulu, lalu premis <i>sebagian</i>.</li><li>Coba geser lingkarannya. Hubungan yang tetap ada pada semua gambar adalah kesimpulan.</li><li>Coret opsi yang masih menyebut term tengah sebagai kesimpulan baru atau yang membalik <i>semua</i>.</li></ol>']
  ],
  hafal: ['Semua A adalah B tidak berarti semua B adalah A.', 'Ada <i>sebagian</i> → kesimpulan <i>sebagian</i>. Ada negatif → kesimpulan negatif.', 'Sebagian + sebagian = tidak ada kesimpulan pasti.', 'Pakai premisnya, bukan pengetahuan umum.'],
  contoh: { q: 'Semua peserta pelatihan memiliki sertifikat. Sebagian pegawai arsip adalah peserta pelatihan. Apa kesimpulan yang pasti benar?', a: 'Sebagian pegawai arsip memiliki sertifikat. Term tengahnya <i>peserta pelatihan</i>. Pegawai arsip yang ikut pelatihan pasti berada di dalam lingkaran pemilik sertifikat. Opsi "semua pegawai arsip memiliki sertifikat" salah karena premisnya hanya menyebut sebagian.' }
};

M['sil-kondisi'] = {
  inti: 'Pernyataan "jika p, maka q" berjanji satu hal saja: setiap kali p terjadi, q ikut terjadi. Pernyataan itu tidak menjelaskan apa yang terjadi bila p tidak terjadi.',
  isi: [
    ['Dua penarikan yang sah', T('Nama|Pola|Contoh', 'Modus ponens (maju)|p → q, p terjadi, maka q|Jika hujan, jalan basah. Hujan. Maka jalan basah.', 'Modus tollens (mundur)|p → q, q tidak terjadi, maka p tidak terjadi|Jalan tidak basah. Maka tidak hujan.')],
    ['Dua penarikan yang keliru', T('Kesalahan|Contoh|Mengapa salah', 'Akibat terjadi, lalu sebab dianggap terjadi|Jalan basah, berarti hujan|Jalan bisa basah karena disiram', 'Sebab tidak terjadi, lalu akibat dianggap tidak terjadi|Tidak hujan, berarti jalan kering|Alasannya sama')],
    ['Rantai pernyataan (silogisme hipotetis)', '<p>Bila p → q dan q → r, maka p → r. Tulis semua premis sebagai panah supaya rantainya terlihat.</p>' + O('Lulus → diangkat → mendapat akun', 'Maju: lulus, maka mendapat akun', 'Mundur: tidak mendapat akun, maka tidak lulus')],
    ['Bentuk lain dari "jika p, maka q"', T('Pernyataan|Setara?', 'Jika tidak q, maka tidak p (kontraposisi)|Ya', 'Tidak p atau q|Ya', 'Jika q, maka p (konvers)|Tidak', 'Jika tidak p, maka tidak q (invers)|Tidak')],
    ['Kalimat yang menyamar', T('Kalimat|Tulis sebagai', 'q jika p|p → q', 'p hanya jika q|p → q', 'q apabila p; bila p, q|p → q', 'Setiap p pasti q|p → q', 'p jika dan hanya jika q|p → q dan q → p') + '<p>Perhatikan <i>hanya jika</i>. "Berkas diproses hanya jika lengkap" berarti diproses → lengkap. Berkas yang lengkap belum tentu sudah diproses.</p>'],
    ['Ingkaran', '<p>Ingkaran "jika p, maka q" adalah "<b>p dan tidak q</b>". Janjinya dilanggar bila syaratnya terjadi, tetapi akibatnya tidak. Ingkaran tidak lagi memakai kata <i>jika</i>.</p>'],
    ['Langkah mengerjakan', '<ol><li>Beri huruf pada tiap pernyataan, lalu tulis panahnya.</li><li>Sambungkan panah yang ujung dan pangkalnya sama. Balikkan dengan kontraposisi bila perlu.</li><li>Tandai fakta yang diberikan.</li><li>Jalan maju dari fakta yang terjadi, atau mundur dari fakta yang tidak terjadi.</li></ol>']
  ],
  hafal: ['Sah: p terjadi → q. Tidak q → tidak p.', 'Tidak sah: q terjadi → p. Tidak p → tidak q.', 'Kontraposisi setara. Konvers dan invers tidak.', 'Ingkaran p → q adalah p dan tidak q.'],
  contoh: { q: 'Jika anggaran disetujui, kegiatan dimulai Senin. Jika kegiatan dimulai Senin, panitia datang pagi. Panitia tidak datang pagi. Apa kesimpulannya?', a: 'Anggaran tidak disetujui. Rantainya: disetujui → mulai Senin → datang pagi. Karena ujungnya tidak terjadi, berjalan mundur: kegiatan tidak dimulai Senin, sehingga anggaran tidak disetujui.' }
};

M['sil-atau'] = {
  inti: 'Soal jenis ini menguji arti kata <i>dan</i> serta <i>atau</i>, cara mengingkari kalimat, dan kalimat lain yang artinya sama.',
  isi: [
    ['Kapan pernyataan bernilai benar', T('Bentuk|Benar bila', 'p dan q|Keduanya benar', 'p atau q|Paling sedikit satu benar, boleh keduanya', 'atau p atau q, tetapi tidak keduanya|Tepat satu benar', 'jika p, maka q|Selalu benar, kecuali p benar dan q salah')],
    ['Silogisme "atau"', '<p>Dari "p atau q", bila salah satunya <b>tidak terjadi</b>, yang lain pasti terjadi.</p>' + T('Premis|Fakta|Kesimpulan', 'Rapat di aula atau di ruang data|Tidak di aula|Rapat di ruang data', 'Rapat di aula atau di ruang data|Di aula|Belum pasti, kecuali disebut "tidak keduanya"')],
    ['Aturan ingkaran', T('Pernyataan|Ingkaran', 'p dan q|tidak p <b>atau</b> tidak q', 'p atau q|tidak p <b>dan</b> tidak q', 'jika p, maka q|p <b>dan</b> tidak q', 'semua A adalah B|sebagian (ada) A yang bukan B', 'sebagian A adalah B|tidak ada A yang B', 'tidak ada A yang B|sebagian (ada) A yang B') + '<p>Ingkaran "semua hadir" bukan "semua tidak hadir". Satu orang tidak hadir saja sudah cukup menggugurkan "semua hadir".</p>'],
    ['Pernyataan yang setara', T('Pernyataan|Setara dengan', 'Jika p, maka q|Jika tidak q, maka tidak p', 'Jika p, maka q|Tidak p atau q', 'p atau q|Jika tidak p, maka q', 'Tidak benar bahwa tidak p|p')],
    ['Bila syaratnya lebih dari satu', '<p>Kerjakan dari luar ke dalam. Misalnya "Jika berkas lengkap <b>dan</b> biaya lunas, maka izin terbit". Kontraposisinya: "Jika izin tidak terbit, maka berkas tidak lengkap <b>atau</b> biaya tidak lunas". Saat diingkari, <i>dan</i> berubah menjadi <i>atau</i>.</p>'],
    ['Jebakan umum', U('Mengingkari kedua bagian, tetapi lupa menukar <i>dan</i> dengan <i>atau</i>.', 'Memakai lawan kata, bukan ingkaran. Ingkaran <i>panas</i> adalah <i>tidak panas</i>, bukan <i>dingin</i>.', 'Menyamakan soal <b>setara</b> dengan soal <b>ingkaran</b>. Setara berarti artinya sama, ingkaran berarti nilainya berlawanan.')],
    ['Langkah mengerjakan', '<ol><li>Garis bawahi yang ditanya: ingkaran, setara, atau kesimpulan.</li><li>Ganti kalimat dengan huruf p, q, r.</li><li>Terapkan satu aturan dari tabel.</li><li>Kembalikan hurufnya ke kalimat dan cocokkan dengan opsi.</li></ol>']
  ],
  hafal: ['Ingkaran: <i>dan</i> ⇄ <i>atau</i>, semua ⇄ ada yang tidak.', 'p atau q, lalu p tidak terjadi → q terjadi.', 'Jika p, maka q = tidak p atau q.', 'Ingkaran bukan lawan kata.'],
  contoh: { q: 'Apa ingkaran dari "Semua berkas sudah diperiksa dan loket ditutup"?', a: '"Ada berkas yang belum diperiksa atau loket tidak ditutup." Ingkaran <i>semua</i> menjadi <i>ada yang belum</i>, <i>ditutup</i> menjadi <i>tidak ditutup</i>, dan penghubung <i>dan</i> berubah menjadi <i>atau</i>.' }
};
})();
