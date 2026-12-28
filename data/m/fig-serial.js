/* Materi TIU: Figural Serial (format: lihat assets/belajar.js; gambar: assets/figural.js). */
(function () {
  var T = SKD.mT, U = SKD.mU, F = SKD.mF, M = SKD.bab;
  function pn(r) { return { s: 'arrow', r: r }; }
  function titik(n) { var p = [[25, 25], [75, 25], [75, 75], [25, 75], [50, 50], [50, 20]]; return p.slice(0, n).map(function (q) { return { s: 'circle', x: q[0], y: q[1], z: 8, f: 1 }; }); }
  function sudut(i, f) { var p = [[25, 25], [75, 25], [75, 75], [25, 75]][i % 4]; return [{ s: 'square', z: 42 }, { s: 'circle', x: p[0], y: p[1], z: 9, f: f == null ? 1 : f }]; }

M['fs-rotasi'] = {
  inti: 'Pada deret gambar ini, satu unsur berputar atau berpindah dengan langkah yang sama. Tentukan besar langkahnya dari dua gambar pertama, uji pada gambar ketiga, lalu lanjutkan.',
  isi: [
    ['Ukuran putaran', T('Putaran|Seperti jarum jam', '45°|setengah dari jarak pukul 12 ke pukul 3', '90°|dari pukul 12 ke pukul 3', '135°|90° ditambah 45°', '180°|berbalik arah') + '<p>Searah jarum jam dari atas: atas → kanan → bawah → kiri.</p>'],
    ['Putaran tetap', F({ seq: [pn(0), pn(45), pn(90), null] }, 'Panah berputar 45° searah jarum jam. Berikutnya menunjuk kanan bawah.')],
    ['Berlawanan arah jarum jam', F({ seq: [pn(0), pn(270), pn(180), null] }, 'Panah berputar 90° berlawanan arah jarum jam. Berikutnya menunjuk ke kanan.')],
    ['Putaran yang membesar', F({ seq: [pn(0), pn(45), pn(135), pn(270), null] }, 'Putarannya 45°, 90°, 135°, lalu 180°. Dari arah kiri, berbalik menjadi ke kanan.')],
    ['Perpindahan tempat', F({ seq: [sudut(0), sudut(1), sudut(2), null] }, 'Titik pindah dari sudut ke sudut searah jarum jam. Berikutnya di kiri bawah.') + '<p>Beri nomor 1 sampai 4 pada sudutnya. Perpindahan menjadi deret angka: 1, 2, 3, 4.</p>'],
    ['Dua unsur bergerak sendiri-sendiri', '<p>Kerjakan satu unsur sampai selesai, lalu coret opsi yang salah. Setelah itu baru periksa unsur kedua. Cara ini lebih aman daripada membayangkan keduanya sekaligus.</p>'],
    ['Bentuk yang tampak tidak berputar', U('Persegi terlihat sama setiap 90°.', 'Segitiga sama sisi terlihat sama setiap 120°.', 'Lingkaran polos selalu terlihat sama.', 'Karena itu, pakai tanda di dalamnya, misalnya titik atau garis, untuk melihat putaran.')],
    ['Putar atau cermin?', '<p>Putaran tidak mengubah urutan unsur searah jarum jam, sedangkan cermin membaliknya. Bila susunan A-B-C searah jarum jam menjadi A-C-B, gambarnya dicerminkan.</p>'],
    ['Jebakan umum', U('Tertukar searah dan berlawanan arah jarum jam.', 'Hanya memeriksa gambar 1 ke 2. Langkahnya bisa membesar.')]
  ],
  hafal: ['Atas → kanan → bawah → kiri = searah jarum jam.', '270° searah = 90° berlawanan arah.', 'Satu unsur dulu, coret opsi, lalu unsur berikutnya.', 'Sudut diberi nomor agar menjadi deret angka.'],
  contoh: { q: 'Gambar apa yang melanjutkan deret ini?' + F({ seq: [pn(90), pn(225), pn(0), null] }), a: 'Panah menunjuk ke kanan bawah. Dari kanan (90°) ke kiri bawah (225°) berputar 135° searah jarum jam. Dari 225° ditambah 135° menjadi 360°, yaitu atas. Berikutnya 0° + 135° = 135°, yaitu kanan bawah.' + F({ seq: [pn(135)] }) }
};

M['fs-jumlah'] = {
  inti: 'Bila banyak unsur berubah dari gambar ke gambar, hitung saja jumlahnya. Deret gambar langsung berubah menjadi deret angka yang mudah dilanjutkan.',
  isi: [
    ['Jumlah bertambah tetap', F({ seq: [titik(1), titik(2), titik(3), null] }, 'Titiknya 1, 2, 3. Berikutnya 4 titik.')],
    ['Jumlah sisi', F({ seq: [{ s: 'triangle' }, { s: 'square' }, { s: 'pentagon' }, null] }, 'Sisinya 3, 4, 5. Berikutnya segi enam.') + T('Bentuk|Jumlah sisi', 'Segitiga|3', 'Persegi, belah ketupat|4', 'Segi lima|5', 'Segi enam|6', 'Segi tujuh|7', 'Bintang lima sudut|10 sisi, 5 ujung')],
    ['Apa saja yang bisa dihitung', U('Titik atau bentuk kecil.', 'Sisi atau sudut.', 'Garis lurus.', 'Titik potong garis.', 'Ruang tertutup yang terbentuk.', 'Bagian yang hitam.')],
    ['Dua hitungan sekaligus', F({ seq: [[{ s: 'triangle', z: 40 }, { s: 'circle', x: 50, y: 55, z: 7, f: 1 }], [{ s: 'square', z: 40 }, { s: 'circle', x: 38, y: 50, z: 7, f: 1 }, { s: 'circle', x: 62, y: 50, z: 7, f: 1 }], [{ s: 'pentagon', z: 40 }, { s: 'circle', x: 50, y: 36, z: 7, f: 1 }, { s: 'circle', x: 38, y: 58, z: 7, f: 1 }, { s: 'circle', x: 62, y: 58, z: 7, f: 1 }], null] }, 'Sisi: 3, 4, 5, lalu 6. Titik: 1, 2, 3, lalu 4. Jawabannya segi enam berisi 4 titik.')],
    ['Pola angka yang sering dipakai', T('Pola|Contoh', 'Tetap|1, 2, 3, 4 atau 6, 5, 4, 3', 'Lompat dua|1, 3, 5, 7', 'Selisih membesar|1, 2, 4, 7', 'Naik turun|2, 4, 3, 5, 4, 6', 'Jumlah dua gambar sebelumnya|1, 2, 3, 5')],
    ['Hitam dan putih dihitung terpisah', '<p>Bila jumlah seluruhnya tetap, hitung yang hitam saja. Misalnya empat kotak selalu ada, tetapi yang hitam 1, 2, 3. Berikutnya empat kotak hitam semua.</p>'],
    ['Letak unsur baru', '<p>Dua opsi sering memiliki jumlah yang benar, tetapi letaknya berbeda. Perhatikan apakah unsur baru muncul di kanan, di bawah, atau mengikuti arah jarum jam.</p>'],
    ['Langkah mengerjakan', '<ol><li>Tulis jumlah unsur di bawah tiap gambar.</li><li>Cari pola angkanya.</li><li>Coret opsi yang jumlahnya salah.</li><li>Bandingkan letak dan isian pada opsi yang tersisa.</li></ol>']
  ],
  hafal: ['Ubah gambar menjadi angka.', 'Segitiga 3, persegi 4, segi lima 5, segi enam 6, segi tujuh 7.', 'Hitam dan putih dihitung terpisah.', 'Jumlah benar belum cukup. Periksa letaknya.'],
  contoh: { q: 'Gambar apa yang melanjutkan deret ini?' + F({ seq: [[{ s: 'hexagon', z: 38 }, { s: 'circle', z: 7, f: 1 }], [{ s: 'pentagon', z: 38 }, { s: 'circle', x: 40, z: 7, f: 1 }, { s: 'circle', x: 60, z: 7, f: 1 }], [{ s: 'square', z: 38 }, { s: 'circle', x: 50, y: 38, z: 7, f: 1 }, { s: 'circle', x: 38, y: 60, z: 7, f: 1 }, { s: 'circle', x: 62, y: 60, z: 7, f: 1 }], null] }), a: 'Segitiga berisi 4 titik. Sisinya 6, 5, 4, berkurang satu menjadi 3. Titiknya 1, 2, 3, bertambah satu menjadi 4.' }
};

M['fs-isi'] = {
  inti: 'Isian adalah warna bagian dalam gambar: kosong, setengah, atau penuh. Isian biasanya berganti dalam siklus pendek, jadi cukup temukan panjang siklusnya.',
  isi: [
    ['Siklus dua', F({ seq: [{ s: 'circle' }, { s: 'circle', f: 1 }, { s: 'circle' }, null] }, 'Kosong, penuh, kosong. Berikutnya penuh.')],
    ['Siklus tiga', F({ seq: [{ s: 'square' }, { s: 'square', f: 2 }, { s: 'square', f: 1 }, { s: 'square' }, null] }, 'Kosong, setengah, penuh, lalu berulang. Berikutnya setengah.')],
    ['Bentuk dan isian memakai siklus berbeda', F({ seq: [{ s: 'circle' }, { s: 'square', f: 1 }, { s: 'triangle' }, { s: 'circle', f: 1 }, { s: 'square' }, null] }, 'Bentuk bersiklus tiga dan isian bersiklus dua. Gambar ke-6 adalah segitiga penuh.') + '<p>Tulis dua baris catatan:</p>' + T('Unsur|1, 2, 3, 4, 5, 6', 'Bentuk|O, persegi, segitiga, O, persegi, <b>segitiga</b>', 'Isian|kosong, penuh, kosong, penuh, kosong, <b>penuh</b>')],
    ['Mencari gambar yang jauh', '<p>Bagi nomor gambarnya dengan panjang siklus, lalu lihat sisanya. Pada siklus tiga, gambar ke-20 sama dengan gambar ke-2, karena 20 ÷ 3 = 6 sisa 2. Bila sisanya 0, sama dengan gambar terakhir dalam siklus.</p>'],
    ['Isian yang berpindah', F({ seq: [[{ s: 'square', x: 25, z: 13, f: 1 }, { s: 'square', x: 50, z: 13 }, { s: 'square', x: 75, z: 13 }], [{ s: 'square', x: 25, z: 13 }, { s: 'square', x: 50, z: 13, f: 1 }, { s: 'square', x: 75, z: 13 }], null] }, 'Kotak hitam bergeser satu ke kanan. Berikutnya kotak ketiga yang hitam.')],
    ['Unsur luar dan dalam bertukar', F({ seq: [[{ s: 'circle', z: 40 }, { s: 'triangle', z: 18, f: 1 }], [{ s: 'triangle', z: 44 }, { s: 'circle', y: 54, z: 13, f: 1 }], [{ s: 'circle', z: 40 }, { s: 'triangle', z: 18, f: 1 }], null] }, 'Bentuk luar dan dalam bertukar tiap langkah. Yang di dalam selalu hitam.')],
    ['Setengah kiri atau kanan', '<p>Pada isian setengah, perhatikan sisi mana yang hitam. Bila bentuknya ikut berputar, bagian hitamnya ikut berpindah.</p>'],
    ['Jebakan umum', U('Menganggap siklus dua, padahal gambar ketiga berbeda dari gambar pertama.', 'Isian sudah benar, tetapi bentuknya bukan yang mendapat giliran.', 'Ukuran bentuk pada opsi sengaja dibuat sedikit berbeda.')]
  ],
  hafal: ['Bentuk dan isian dicatat dalam baris terpisah.', 'Siklus dua: ganjil dan genap. Siklus tiga: sisa bagi 3.', 'Setengah hitam: lihat sisinya.', 'Coret opsi dengan satu unsur dulu.'],
  contoh: { q: 'Gambar apa yang melanjutkan deret ini?' + F({ seq: [{ s: 'diamond', f: 1 }, { s: 'circle' }, { s: 'diamond', f: 2 }, { s: 'circle', f: 1 }, { s: 'diamond' }, null] }), a: 'Lingkaran setengah. Bentuknya bergantian: belah ketupat, lingkaran. Isiannya bersiklus tiga: penuh, kosong, setengah. Gambar ke-6 mendapat giliran lingkaran dan setengah.' + F({ seq: [{ s: 'circle', f: 2 }] }) }
};
})();
