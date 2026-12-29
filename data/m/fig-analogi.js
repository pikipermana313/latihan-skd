/* Materi TIU: Figural Analogi (format: lihat assets/belajar.js; gambar: assets/figural.js). */
(function () {
  var T = SKD.mT, U = SKD.mU, F = SKD.mF, M = SKD.bab;

M['fa-transform'] = {
  inti: 'Analogi gambar berbunyi: gambar 1 berubah menjadi gambar 2, maka gambar 3 berubah menjadi apa? Tulis perubahannya sebagai daftar, lalu terapkan daftar yang sama.',
  isi: [
    ['Lima perubahan yang perlu diperiksa', T('Perubahan|Yang ditanyakan', 'Putaran|Berapa derajat, ke arah mana?', 'Cermin|Kiri-kanan atau atas-bawah?', 'Isian|Kosong menjadi penuh, atau sebaliknya?', 'Ukuran|Membesar atau mengecil?', 'Letak dan jumlah|Pindah ke mana, bertambah berapa?')],
    ['Satu perubahan', F({ ana: [{ s: 'arrow', r: 0 }, { s: 'arrow', r: 90 }, { s: 'arrow', r: 45 }, null] }, 'Putar 90° searah jarum jam. Panah kanan atas menjadi kanan bawah.')],
    ['Dua perubahan sekaligus', F({ ana: [{ s: 'triangle', r: 0 }, { s: 'triangle', r: 180, f: 1 }, { s: 'pentagon', r: 0 }, null] }, 'Putar 180° dan isi penuh. Jawabannya segi lima terbalik yang hitam.') + F({ seq: [{ s: 'pentagon', r: 180, f: 1 }] })],
    ['Luar dan dalam bertukar', F({ ana: [[{ s: 'square', z: 42 }, { s: 'circle', z: 14, f: 1 }], [{ s: 'circle', z: 38 }, { s: 'square', z: 16, f: 1 }], [{ s: 'hexagon', z: 40 }, { s: 'triangle', z: 16, f: 1 }], null] }, 'Bentuk luar masuk ke dalam dan bentuk dalam keluar. Isian tetap mengikuti letak: yang dalam hitam.')],
    ['Putar dan cermin', '<p>Untuk gambar yang tidak simetris, bedakan keduanya. Panah ke kanan atas yang dicerminkan kiri-kanan menjadi kiri atas. Panah yang sama diputar 90° berlawanan arah jarum jam juga menjadi kiri atas. Bila keduanya mungkin, lihat unsur lain, misalnya titik di samping panah.</p>'],
    ['Terapkan ke gambar 3, bukan menyalin gambar 2', '<p>Yang dipindahkan adalah <b>perubahannya</b>, bukan hasilnya. Bila gambar 2 menghadap kanan, jawabannya belum tentu menghadap kanan, karena gambar 3 bisa mulai dari arah lain.</p>'],
    ['Langkah mengerjakan', '<ol><li>Daftarkan semua unsur gambar 1: bentuk, arah, isian, jumlah, letak.</li><li>Tandai yang berubah pada gambar 2.</li><li>Terapkan satu perubahan ke gambar 3 dan coret opsi yang salah.</li><li>Lanjutkan dengan perubahan berikutnya.</li></ol>'],
    ['Jebakan umum', U('Berhenti setelah menemukan satu perubahan.', 'Isian "dibalik" berarti yang penuh menjadi kosong. Pada gambar 3 yang sudah hitam, hasilnya putih.', 'Opsi yang sama persis dengan gambar 2.')]
  ],
  hafal: ['Pindahkan perubahannya, bukan gambarnya.', 'Periksa arah, isian, ukuran, letak, jumlah.', 'Dibalik: hitam ⇄ putih.', 'Satu perubahan → coret opsi → perubahan berikutnya.'],
  contoh: { q: 'Gambar apa yang tepat untuk tanda tanya?' + F({ ana: [{ s: 'triangle', r: 0, f: 1 }, { s: 'triangle', r: 90 }, { s: 'semi', r: 90, x: 40, f: 1 }, null] }), a: 'Setengah lingkaran kosong yang lengkungnya di bawah. Dari gambar 1 ke gambar 2 ada dua perubahan: putar 90° searah jarum jam dan isian dibalik. Lengkung gambar 3 menghadap kanan, jadi setelah diputar menghadap bawah.' + F({ seq: [{ s: 'semi', r: 180, y: 40 }] }) }
};

M['fa-bentuk'] = {
  inti: 'Pada jenis ini bentuknya sendiri yang berubah menurut aturan, biasanya jumlah sisi bertambah atau berkurang, disertai isian yang dibalik.',
  isi: [
    ['Jumlah sisi bertambah', F({ ana: [{ s: 'triangle' }, { s: 'square' }, { s: 'pentagon' }, null] }, 'Sisi 3 menjadi 4, bertambah satu. Segi lima menjadi segi enam.')],
    ['Sisi berubah dan isian dibalik', F({ ana: [{ s: 'hexagon', f: 1 }, { s: 'pentagon' }, { s: 'square' }, null] }, 'Sisi berkurang satu dan isian dibalik. Persegi kosong menjadi segitiga penuh.') + F({ seq: [{ s: 'triangle', f: 1 }] })],
    ['Urutan bentuk menurut sisi', '<p>Segitiga (3) → persegi atau belah ketupat (4) → segi lima (5) → segi enam (6) → segi tujuh (7). Hitung sudutnya bila sisinya sulit dilihat, karena jumlahnya sama.</p>'],
    ['Dua bentuk, dua aturan', F({ ana: [[{ s: 'triangle', x: 28, z: 18 }, { s: 'hexagon', x: 72, z: 18, f: 1 }], [{ s: 'square', x: 28, z: 18 }, { s: 'pentagon', x: 72, z: 18, f: 1 }], [{ s: 'pentagon', x: 28, z: 18 }, { s: 'square', x: 72, z: 18, f: 1 }], null] }, 'Kiri bertambah satu sisi, kanan berkurang satu sisi. Jawabannya segi enam kosong dan segitiga penuh.')],
    ['Aturan isian', T('Dari → ke|Artinya', 'kosong → penuh, penuh → kosong|Dibalik', 'kosong → setengah → penuh|Bertambah satu tingkat', 'penuh → penuh|Dipertahankan') + '<p>Dari satu pasangan saja, kosong → penuh bisa berarti <i>dibalik</i> atau <i>dibuat penuh</i>. Lihat opsinya: bila gambar 3 sudah penuh, opsi menunjukkan mana yang dimaksud.</p>'],
    ['Bentuk bergabung atau terurai', '<p>Kadang gambar 2 adalah gabungan bagian gambar 1, atau gambar 1 dibelah dua. Hitung bagiannya sebelum dan sesudah, lalu lakukan hal yang sama pada gambar 3.</p>'],
    ['Langkah mengerjakan', '<ol><li>Tulis jumlah sisi di atas tiap gambar.</li><li>Tulis isian di bawahnya.</li><li>Hitung perubahan dari gambar 1 ke 2.</li><li>Terapkan pada gambar 3 dan cari opsinya.</li></ol>'],
    ['Jebakan umum', U('Persegi dan belah ketupat sama-sama bersisi 4, bedanya hanya posisi.', 'Memakai jumlah sisi gambar 2, bukan perubahannya.', 'Bentuk benar, isian salah. Pasangan opsi seperti ini hampir selalu ada.')]
  ],
  hafal: ['Tulis angka sisi, lalu hitung selisihnya.', 'Isian dan bentuk diperiksa terpisah.', 'Jumlah sudut = jumlah sisi.', 'Dua bentuk dalam satu gambar bisa punya aturan berbeda.'],
  contoh: { q: 'Gambar apa yang tepat untuk tanda tanya?' + F({ ana: [{ s: 'square', f: 1 }, { s: 'hexagon' }, { s: 'pentagon', f: 1 }, null] }), a: 'Segi tujuh kosong. Sisinya 4 menjadi 6, bertambah dua, sehingga 5 menjadi 7. Isiannya dibalik dari penuh menjadi kosong.' + F({ seq: [{ s: 'heptagon' }] }) }
};

M['fa-beda'] = {
  inti: 'Pada soal ketidaksamaan, empat gambar mengikuti satu aturan dan satu gambar melanggarnya. Cari aturan yang dimiliki empat gambar, bukan sekadar gambar yang tampak aneh.',
  isi: [
    ['Urutan pemeriksaan', T('Periksa|Pertanyaannya', 'Jumlah|Berapa bangunnya? Ganjil atau genap?', 'Sisi|Berapa sisi luar dan dalam?', 'Isian|Berapa yang hitam, berapa yang kosong?', 'Letak|Yang sama bersebelahan atau berseberangan?', 'Arah|Diputar atau dicerminkan?')],
    ['Aturan jumlah', F({ seq: [[{ s: 'square', x: 30, z: 14 }, { s: 'square', x: 70, z: 14 }], [{ s: 'triangle', x: 30, z: 14 }, { s: 'triangle', x: 70, z: 14 }], [{ s: 'circle', x: 50, y: 28, z: 13 }, { s: 'circle', x: 28, y: 70, z: 13 }, { s: 'circle', x: 72, y: 70, z: 13 }]] }, 'Dua gambar pertama memuat 2 bangun, gambar ketiga memuat 3. Jenis bangunnya memang berbeda-beda, jadi bukan itu aturannya.')],
    ['Aturan sisi dan titik', F({ seq: [[{ s: 'triangle', z: 42 }, { s: 'dot', x: 38, y: 56, z: 10 }, { s: 'dot', x: 50, y: 56, z: 10 }, { s: 'dot', x: 62, y: 56, z: 10 }], [{ s: 'square', z: 42 }, { s: 'dot', x: 42, y: 42, z: 10 }, { s: 'dot', x: 58, y: 42, z: 10 }, { s: 'dot', x: 42, y: 58, z: 10 }, { s: 'dot', x: 58, y: 58, z: 10 }]] }, 'Banyak titik sama dengan banyak sisi. Aturan lain yang sering dipakai: titik = sisi − 2, atau sisi dalam = sisi luar + 1.')],
    ['Aturan isian', '<p>Hitung yang hitam dan yang kosong secara terpisah. Empat gambar bisa sama-sama memuat 3 hitam dan 2 kosong, walaupun bentuk dan susunannya berbeda.</p>'],
    ['Putar atau cermin', F({ seq: [[{ s: 'arrow', z: 30, r: 0 }, { s: 'circle', x: 76, y: 50, z: 11, f: 1 }], [{ s: 'arrow', z: 30, r: 90 }, { s: 'circle', x: 50, y: 76, z: 11, f: 1 }], [{ s: 'arrow', z: 30, r: 0 }, { s: 'circle', x: 24, y: 50, z: 11, f: 1 }]] }, 'Gambar 1 dan 2 sama setelah diputar: lingkaran di sebelah kanan arah panah. Gambar 3 hasil pencerminan: lingkarannya di sebelah kiri.') + '<p>Bayangkan kamu berjalan searah panah. Tanyakan: bendanya di tangan kanan atau di tangan kiri?</p>'],
    ['Urutan searah jarum jam', '<p>Bila ada tiga bangun melingkar, sebutkan urutannya searah jarum jam mulai dari bangun yang sama. Gambar yang diputar tetap berurutan sama. Gambar yang dicerminkan urutannya terbalik.</p>'],
    ['Jaring-jaring kubus dan balok', F({ seq: [{ s: 'net', p: [[-20, -30, 20, 20], [-40, -10, 20, 20], [-20, -10, 20, 20], [0, -10, 20, 20], [20, -10, 20, 20], [-20, 10, 20, 20]] }, { s: 'net', p: [[-40, -20, 20, 20], [20, -20, 20, 20], [-40, 0, 20, 20], [-20, 0, 20, 20], [0, 0, 20, 20], [20, 0, 20, 20]] }] }, 'Gambar pertama dapat dilipat menjadi kubus. Gambar kedua tidak, karena kedua petak atas sama-sama menjadi tutup dan alasnya terbuka.') + '<p>Kubus dan balok punya 6 sisi, jadi setiap petak harus menutup sisi yang berbeda. Cara cepatnya:</p>' + U('Pada satu deret lurus, petak berselang satu saling berhadapan. Petak ke-1 berhadapan dengan ke-3, dan ke-2 dengan ke-4.', 'Deret 4 petak menjadi dinding keliling. Dua petak sisanya harus berada di sisi deret yang berlawanan.', 'Deret 5 petak atau lebih pasti gagal, karena petak ke-5 menimpa petak ke-1.', 'Empat petak yang membentuk kotak 2 × 2 tidak dapat dilipat.', 'Pada balok, dua petak yang berhadapan harus berukuran sama.')],
    ['Jebakan umum', U('Memilih gambar hanya karena bentuknya lain, padahal kelima gambar memang berbeda bentuk.', 'Berhenti pada ciri yang membagi gambar menjadi 3 dan 2. Aturan yang benar membagi 4 dan 1.', 'Mengira gambar yang diputar sebagai gambar yang berbeda.')],
    ['Langkah mengerjakan', '<ol><li>Hitung jumlah bangun pada tiap gambar.</li><li>Hitung sisinya.</li><li>Hitung yang hitam dan yang kosong.</li><li>Periksa letak dan arah.</li><li>Pastikan empat gambar lain benar-benar memenuhi aturannya.</li></ol>']
  ],
  hafal: ['Aturan yang benar membagi gambar 4 dan 1.', 'Urutan: jumlah, sisi, isian, letak, arah.', 'Putar boleh, cermin tidak.', 'Uji dengan tangan kanan dan kiri.'],
  contoh: { q: 'Gambar mana yang berbeda?' + F({ seq: [[{ s: 'square', x: 29, z: 18, f: 1 }, { s: 'square', x: 71, z: 18 }], [{ s: 'triangle', x: 29, z: 18, f: 1 }, { s: 'pentagon', x: 71, z: 18 }], [{ s: 'pentagon', x: 29, z: 18, f: 1 }, { s: 'pentagon', x: 71, z: 18 }], [{ s: 'pentagon', x: 29, z: 18, f: 1 }, { s: 'triangle', x: 71, z: 18 }]] }), a: 'Gambar ketiga. Jumlah sisi pada gambar lain 4 + 4 = 8, 3 + 5 = 8, dan 5 + 3 = 8. Pada gambar ketiga, jumlahnya 5 + 5 = 10.' }
};
})();
