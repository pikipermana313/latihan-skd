/* Registry paket soal SKD.
 * Format soal:
 *  { b:'TWK'|'TIU'|'TKP', t:'Subtopik', q:'Teks soal (boleh HTML sederhana)',
 *    o:['A','B','C','D','E'],
 *    k:'A'..'E'          // kunci untuk TWK/TIU
 *    p:[5,4,3,2,1]       // poin tiap opsi untuk TKP (urut A..E)
 *    e:'Penjelasan',
 *    fig:{...}           // opsional, soal figural (lihat assets/figural.js)
 *  }
 */
window.SKD = {
  paket: [
    { id: 'p1', nama: 'Paket 1', judul: 'Try Out Pola Batch Nasional',
      desc: 'Ditulis ulang dari pola Try Out SKD 2026 (Batch #44). Seimbang, banyak soal studi kasus TWK dan TKP bernuansa kebijakan publik.',
      level: 'Sedang', tag: 'Pola sumber' },
    { id: 'p2', nama: 'Paket 2', judul: 'Road to CPNS 2026',
      desc: 'Ditulis ulang dari pola Road to CPNS 2026. Isu kebangsaan aktual (IKN, Natuna, digitalisasi) dan TIU numerik bertahap.',
      level: 'Sedang', tag: 'Pola sumber' },
    { id: 'p3', nama: 'Paket 3', judul: 'Road to CPNS 2027',
      desc: 'Ditulis ulang dari pola Road to CPNS 2027. Soal lebih panjang dan HOTS; cocok setelah Paket 1–2.',
      level: 'Sulit', tag: 'Pola sumber' },
    { id: 'p4', nama: 'Paket 4', judul: 'Pola Simulasi CAT BKN',
      desc: 'Ditulis ulang dari pola simulasi CAT BKN, ditambah penalaran induktif, deret tabel, dan figural matriks 3×3.',
      level: 'Sedang', tag: 'Pola sumber' },
    { id: 'p5', nama: 'Paket 5', judul: 'Pola Soal BKN Lanjutan',
      desc: 'Ditulis ulang dari pola soal BKN dengan topik berbeda dari Paket 4: penalaran induktif, deret dua lapis, figural, dan studi kasus enam aspek TKP.',
      level: 'Sedang', tag: 'Pola sumber' },
    { id: 'p6', nama: 'Paket 6', judul: 'Prediksi HOTS 2026',
      desc: 'Disusun dari analisis subtopik paling sering muncul di 531 soal referensi + kisi-kisi terbaru (TKP 6 aspek termasuk TIK & anti-radikalisme).',
      level: 'Sulit', tag: 'Buatan analisis' },
    { id: 'p7', nama: 'Paket 7', judul: 'HOTS Kisi-kisi 674',
      desc: 'Disusun mengikuti rincian materi KepmenPANRB 674/2026: tanpa analogi kata dan kecukupan data, dengan penalaran induktif, perbandingan kuantitatif, dan figural.',
      level: 'Sulit', tag: 'Buatan analisis' },
    { id: 'p8', nama: 'Paket 8', judul: 'SKD Sekolah Kedinasan 2026',
      desc: 'Mengikuti KepmenPANRB 406/2026 untuk sekolah kedinasan: TIU memuat analogi kata dan figural ketidaksamaan; konteks taruna, praja, dan kehidupan asrama. Dinilai dengan ambang batas kedinasan.',
      level: 'Sedang', tag: 'Kedinasan', kedinasan: true, pg: { TWK: 65, TIU: 80, TKP: 156 } },
    { id: 'p9', nama: 'Paket 9', judul: 'Studi Kasus CPNS 674',
      desc: 'Soal studi kasus baru mengikuti KepmenPANRB 674/2026: TWK dan TKP berbasis situasi kerja, TIU dengan penalaran induktif, analitis, dan figural.',
      level: 'Sulit', tag: 'Buatan analisis' },
    { id: 'p10', nama: 'Paket 10', judul: 'Kasus Lapangan Aparatur',
      desc: 'Soal studi kasus baru bernuansa pekerjaan aparatur di daerah: TWK dan TKP situasi nyata dengan opsi yang sama-sama masuk akal, TIU dengan silogisme, penalaran induktif, analitis terverifikasi, dan figural.',
      level: 'Sulit', tag: 'Buatan analisis' },
    { id: 'p11', nama: 'Paket 11', judul: 'Simulasi Lebih Sulit',
      desc: '110 soal baru yang sejenis dengan soal tingkat lebih sulit di menu Latihan: kasus TWK dan TKP lebih panjang dengan opsi yang sama-sama masuk akal, TIU bertahap dan bersyarat. Cocok setelah Latihan Soal.',
      level: 'Sulit', tag: 'Buatan analisis' },
    { id: 'p12', nama: 'Paket 12', judul: 'Simulasi Lebih Sulit II',
      desc: '110 soal baru setingkat latihan lebih sulit, dengan kasus dan pola yang berbeda dari Paket 11. Pembahasan TWK dan TIU memuat alasan setiap opsi yang salah.',
      level: 'Sulit', tag: 'Buatan analisis' },
    { id: 'p13', nama: 'Paket 13', judul: 'Simulasi Lebih Sulit III',
      desc: '110 soal baru setingkat latihan lebih sulit, dengan kasus dan pola yang berbeda dari Paket 11 dan 12. Pembahasan TWK dan TIU memuat alasan setiap opsi yang salah.',
      level: 'Sulit', tag: 'Buatan analisis' },
    { id: 'p14', nama: 'Paket 14', judul: 'Simulasi Lebih Sulit IV',
      desc: '110 soal baru setingkat latihan lebih sulit. Panjang jawaban TKP dibuat acak sehingga jawaban terbaik tidak dapat ditebak dari panjangnya. Pembahasan TWK dan TIU memuat alasan setiap opsi yang salah.',
      level: 'Sulit', tag: 'Buatan analisis' },
    { id: 'p15', nama: 'Paket 15', judul: 'Simulasi Lebih Sulit V',
      desc: '110 soal baru setingkat latihan lebih sulit, dengan kasus dan pola yang berbeda dari Paket 11 sampai 14. Pembahasan TWK dan TIU memuat alasan setiap opsi yang salah.',
      level: 'Sulit', tag: 'Buatan analisis' },
    { id: 'p16', nama: 'Paket 16', judul: 'Pola Bimbel: Kecukupan Data dan Figural',
      desc: '110 soal baru dengan susunan ala try out bimbel: 12 soal pilar negara, 7 kecukupan data, 8 figural, dan 2 analogi kata. Kecukupan data dan analogi kata tidak tertulis di Kepmen 674, tetapi biasa muncul di try out bimbel.',
      level: 'Sulit', tag: 'Buatan analisis' }
  ],
  soal: {},
  add: function (id, list) { (this.soal[id] = this.soal[id] || []).push.apply(this.soal[id], list); }
};
