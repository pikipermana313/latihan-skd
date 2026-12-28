/* Materi TIU: Figural Penalaran Matriks (format: lihat assets/belajar.js; gambar: assets/figural.js). */
(function () {
  var T = SKD.mT, U = SKD.mU, F = SKD.mF, M = SKD.bab;
  function b(s, f) { return { s: s, z: 28, f: f || 0 }; }
  function pn(r) { return { s: 'arrow', z: 28, r: r }; }

M['fm-latin'] = {
  inti: 'Matriks 3 × 3 ini mirip sudoku kecil: setiap bentuk muncul tepat sekali pada tiap baris dan tiap kolom. Cari anggota yang belum hadir.',
  isi: [
    ['Bentuk bergilir', F({ grid: [b('circle'), b('square'), b('triangle'), b('square'), b('triangle'), b('circle'), b('triangle'), b('circle'), null] }, 'Baris 3 sudah berisi segitiga dan lingkaran. Yang belum ada: persegi.')],
    ['Bentuk dan isian bergilir terpisah', F({ grid: [b('circle', 0), b('square', 1), b('triangle', 2), b('square', 2), b('triangle', 0), b('circle', 1), b('triangle', 1), b('circle', 2), null] }, 'Bentuk yang kurang: persegi. Isian yang kurang: kosong. Jawabannya persegi kosong.') + '<p>Kerjakan dengan dua pertanyaan: bentuk apa yang belum ada di baris 3, lalu isian apa yang belum ada di baris 3. Periksa hasilnya dengan kolom 3.</p>'],
    ['Aturan lain pada baris', T('Aturan|Cara mengenali', 'Bergilir|Tiga anggota yang sama muncul di setiap baris', 'Tetap menurut baris|Satu baris memakai bentuk yang sama', 'Bertambah|Jumlah unsur 1, 2, 3 dalam satu baris', 'Penjumlahan|Gambar 1 ditumpuk gambar 2 menjadi gambar 3', 'Pengurangan|Bagian yang sama dihapus, sisanya menjadi gambar 3')],
    ['Contoh gambar ditumpuk', F({ grid: [{ s: 'line' }, { s: 'line', r: 90 }, { s: 'cross' }, b('square'), { s: 'line' }, [b('square'), { s: 'line' }], b('circle'), { s: 'line', r: 90 }, null] }, 'Kolom 3 = kolom 1 ditumpuk kolom 2. Jawabannya lingkaran dengan garis mendatar.')],
    ['Tiga unsur sekaligus', '<p>Soal sulit menggabungkan bentuk luar, bentuk dalam, dan jumlah titik. Buat tabel kecil tiga baris: satu baris untuk tiap unsur. Isi yang kurang satu per satu, dan coret opsi setelah setiap unsur.</p>'],
    ['Memakai opsi', '<p>Opsi jawaban biasanya kombinasi dari sedikit pilihan. Bila Anda sudah yakin isiannya kosong, dua atau tiga opsi langsung gugur, meskipun aturan bentuknya belum ketemu.</p>'],
    ['Langkah mengerjakan', '<ol><li>Bandingkan baris 1 dan baris 2. Apakah anggotanya sama?</li><li>Bila sama, cari yang belum muncul di baris 3.</li><li>Ulangi untuk isian, ukuran, dan jumlah.</li><li>Periksa lewat kolom 3.</li></ol>'],
    ['Jebakan umum', U('Hanya memeriksa bentuk dan lupa isian.', 'Aturan baris cocok, tetapi aturan kolom dilanggar.', 'Menganggap semua matriks bergilir, padahal gambarnya ditumpuk.')]
  ],
  hafal: ['Setiap anggota muncul sekali di tiap baris dan kolom.', 'Bentuk, isian, dan jumlah dicari terpisah.', 'Tidak bergilir → coba tumpuk atau kurangi.', 'Kolom dipakai untuk memeriksa.'],
  contoh: { q: 'Gambar apa yang mengisi kotak terakhir?' + F({ grid: [b('diamond', 1), b('pentagon', 0), b('circle', 2), b('circle', 0), b('diamond', 2), b('pentagon', 1), b('pentagon', 2), b('circle', 1), null] }), a: 'Belah ketupat kosong. Baris 3 sudah berisi segi lima dan lingkaran, jadi bentuk yang kurang belah ketupat. Isiannya sudah setengah dan penuh, jadi yang kurang kosong. Kolom 3 juga cocok: lingkaran setengah, segi lima penuh, belah ketupat kosong.' }
};

M['fm-gerak'] = {
  inti: 'Pada matriks ini unsurnya berputar atau bergeser. Cari besar langkah ke samping dan besar langkah ke bawah, lalu pastikan keduanya bertemu pada jawaban yang sama.',
  isi: [
    ['Langkah ke samping dan ke bawah', F({ grid: [pn(0), pn(45), pn(90), pn(90), pn(135), pn(180), pn(180), pn(225), null] }, 'Ke kanan +45°, ke bawah +90°. Kotak kosong: 225° + 45° = 270°, yaitu ke kiri.') + '<p>Periksa lewat kolom: 180° + 90° = 270°. Hasilnya sama, jadi jawabannya aman.</p>'],
    ['Menulis arah sebagai angka', T('Arah panah|Derajat', 'atas|0°', 'kanan atas|45°', 'kanan|90°', 'kanan bawah|135°', 'bawah|180°', 'kiri bawah|225°', 'kiri|270°', 'kiri atas|315°') + '<p>Bila hasilnya 360° atau lebih, kurangi 360°. Bila negatif, tambahkan 360°.</p>'],
    ['Berlawanan arah jarum jam', '<p>Langkahnya ditulis minus. Dari kanan (90°) ke atas (0°) berarti −90°.</p>' + F({ grid: [pn(180), pn(90), pn(0), pn(225), pn(135), pn(45), pn(270), pn(180), null] }, 'Ke kanan −90°, ke bawah +45°. Kotak kosong: 180° − 90° = 90°, yaitu ke kanan.')],
    ['Unsur bergeser', '<p>Beri nomor tempatnya, misalnya sudut 1 sampai 4 searah jarum jam. Perpindahan 1 → 2 → 3 berarti +1. Setelah 4 kembali ke 1.</p>'],
    ['Dua unsur dalam satu kotak', '<p>Bentuk besar bisa berputar sementara titik kecil bergeser. Selesaikan bentuk besar dulu dan coret opsi, lalu selesaikan titiknya. Langkah kedua unsur hampir selalu berbeda.</p>'],
    ['Langkah yang berbeda tiap baris', '<p>Bila baris 1 berputar 45° dan baris 2 berputar 90°, mungkin baris 3 berputar 135°. Karena itu, bandingkan baris 1 dan baris 2 sebelum menerapkannya pada baris 3.</p>'],
    ['Langkah mengerjakan', '<ol><li>Tulis derajat atau nomor di samping tiap kotak.</li><li>Hitung langkah ke kanan pada baris 1 dan 2.</li><li>Hitung langkah ke bawah pada kolom 1 dan 2.</li><li>Hitung kotak kosong dari kiri dan dari atas. Hasilnya harus sama.</li></ol>'],
    ['Jebakan umum', U('Hanya memakai aturan baris tanpa memeriksa kolom.', 'Tertukar +90° dan −90°.', 'Titik kecil dianggap ikut berputar, padahal bergeser sendiri.')]
  ],
  hafal: ['Atas 0°, kanan 90°, bawah 180°, kiri 270°.', 'Searah jarum jam plus, berlawanan minus.', 'Lebih dari 360° → kurangi 360°.', 'Hasil dari baris dan kolom harus sama.'],
  contoh: { q: 'Gambar apa yang mengisi kotak terakhir?' + F({ grid: [pn(45), pn(135), pn(225), pn(90), pn(180), pn(270), pn(135), pn(225), null] }), a: 'Panah menunjuk ke kiri atas. Langkah ke kanan +90°: 225° + 90° = 315°. Langkah ke bawah +45°: 270° + 45° = 315°. Keduanya sama.' + F({ seq: [pn(315)] }) }
};
})();
