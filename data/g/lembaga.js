/* Pulau Lembaga Negara: tugas tiap lembaga (GM.lembaga) dan enam misi alur antarlembaga (GM.misi.alur).
 * Isi mengikuti data/m/konsensus.js bab pil-lembaga dan pasal-pasal UUD 1945. Langkah 'antar': lihat assets/game/mesin.js.
 * lewat = gedung yang menampilkan misi itu; bab = bab latihan soal yang dibuka di akhir misi.
 */
{
const siapa = 'nadia', adegan = 'negara', bab = 'pil-lembaga', tempat = ['mpr', 'dpr', 'dpd', 'presiden', 'bpk', 'kpu', 'ma', 'mk', 'ky'];

GM.lembaga = {
  mpr: { n: 'Majelis Permusyawaratan Rakyat', pasal: 'Pasal 2, 3, dan 37', jenis: 'Anggotanya gabungan anggota DPR dan DPD', singkat: 'mengubah UUD, melantik Presiden, dan memutus pemberhentian Presiden.',
    tugas: ['<b>Mengubah dan menetapkan</b> UUD', '<b>Melantik</b> Presiden dan Wakil Presiden', '<b>Memberhentikan</b> Presiden atas usul DPR, setelah ada putusan MK'],
    kunci: 'mengubah UUD, melantik, memberhentikan', hubung: 'DPR yang mengusulkan pemberhentian, dan MK yang lebih dulu memeriksa pendapat DPR.' },
  dpr: { n: 'Dewan Perwakilan Rakyat', pasal: 'Pasal 20, 20A, dan 21', jenis: 'Kekuasaan legislatif', singkat: 'membentuk undang-undang, menyetujui anggaran, dan mengawasi pemerintah.',
    tugas: ['<b>Legislasi</b>: membentuk undang-undang bersama Presiden', '<b>Anggaran</b>: membahas dan menyetujui APBN', '<b>Pengawasan</b>: interpelasi, angket, dan menyatakan pendapat'],
    kunci: 'menyetujui, mengawasi, membentuk undang-undang', hubung: 'Presiden (RUU dan APBN), DPD (RUU daerah), KY (calon hakim agung), BPK (hasil pemeriksaan).' },
  dpd: { n: 'Dewan Perwakilan Daerah', pasal: 'Pasal 22C dan 22D', jenis: 'Wakil tiap provinsi, peserta pemilunya perseorangan', singkat: 'mewakili daerah, mengajukan RUU tentang daerah, dan memberi pertimbangan kepada DPR.',
    tugas: ['<b>Mengajukan</b> RUU otonomi, pemekaran, hubungan pusat-daerah, dan sumber daya alam', '<b>Memberi pertimbangan</b> atas RAPBN, pajak, pendidikan, dan agama', '<b>Mengawasi</b> pelaksanaan undang-undang di bidang itu, lalu melapor ke DPR'],
    kunci: 'daerah, pemekaran, memberi pertimbangan', hubung: 'DPR, karena usul, pertimbangan, dan hasil pengawasannya disampaikan ke DPR.' },
  presiden: { n: 'Presiden dan Wakil Presiden', pasal: 'Pasal 4, 5, dan 10–17', jenis: 'Kekuasaan eksekutif', singkat: 'memegang kekuasaan pemerintahan, mengesahkan RUU, dan menetapkan Perppu.',
    tugas: ['<b>Menjalankan</b> pemerintahan dan mengangkat menteri', '<b>Mengajukan dan mengesahkan</b> RUU, serta menetapkan peraturan pemerintah', '<b>Memberi</b> grasi, rehabilitasi, amnesti, dan abolisi'],
    kunci: 'menjalankan, mengesahkan, menetapkan', hubung: 'DPR (undang-undang, APBN, Perppu, amnesti, abolisi) dan MA (grasi, rehabilitasi).' },
  bpk: { n: 'Badan Pemeriksa Keuangan', pasal: 'Pasal 23E, 23F, dan 23G', jenis: 'Lembaga yang bebas dan mandiri', singkat: 'memeriksa pengelolaan dan tanggung jawab keuangan negara.',
    tugas: ['<b>Memeriksa</b> pengelolaan dan tanggung jawab keuangan negara', '<b>Menyerahkan hasilnya</b> kepada DPR, DPD, dan DPRD'],
    kunci: 'memeriksa, keuangan negara', hubung: 'DPR yang memilih anggotanya dengan pertimbangan DPD, lalu Presiden yang meresmikan.' },
  kpu: { n: 'Komisi Pemilihan Umum', pasal: 'Pasal 22E', jenis: 'Bersifat nasional, tetap, dan mandiri', singkat: 'menyelenggarakan pemilihan umum.',
    tugas: ['<b>Menyelenggarakan</b> pemilu untuk memilih DPR, DPD, Presiden dan Wakil Presiden, serta DPRD', '<b>Menetapkan</b> hasil pemilu dan calon terpilih'],
    kunci: 'menyelenggarakan pemilu', hubung: 'MK bila hasil pemilu diperselisihkan, dan MPR yang melantik Presiden terpilih.' },
  ma: { n: 'Mahkamah Agung', pasal: 'Pasal 24 dan 24A', jenis: 'Kekuasaan kehakiman', singkat: 'mengadili kasasi dan menguji peraturan di bawah undang-undang.',
    tugas: ['<b>Mengadili</b> pada tingkat kasasi', '<b>Menguji</b> peraturan di bawah undang-undang terhadap undang-undang', '<b>Memberi pertimbangan</b> atas grasi dan rehabilitasi'],
    kunci: 'kasasi, menguji peraturan di bawah undang-undang', hubung: 'KY yang mengusulkan calon hakim agung, dan Presiden yang meminta pertimbangan.' },
  mk: { n: 'Mahkamah Konstitusi', pasal: 'Pasal 24C', jenis: 'Kekuasaan kehakiman, putusannya final', singkat: 'menguji undang-undang terhadap UUD dan memutus perselisihan hasil pemilu.',
    tugas: ['<b>Menguji</b> undang-undang terhadap UUD', '<b>Memutus</b> sengketa kewenangan lembaga negara, pembubaran partai, dan hasil pemilu', '<b>Memutus</b> pendapat DPR tentang dugaan pelanggaran Presiden'],
    kunci: 'menguji undang-undang terhadap UUD, sengketa, hasil pemilu', hubung: 'DPR, MA, dan Presiden yang masing-masing mengajukan tiga hakim konstitusi.' },
  ky: { n: 'Komisi Yudisial', pasal: 'Pasal 24B', jenis: 'Lembaga mandiri yang menjaga hakim, bukan pengadilan', singkat: 'mengusulkan hakim agung serta menjaga kehormatan dan perilaku hakim.',
    tugas: ['<b>Mengusulkan</b> pengangkatan hakim agung', '<b>Menjaga</b> kehormatan, keluhuran martabat, dan perilaku hakim'],
    kunci: 'mengusulkan hakim agung, etik hakim', hubung: 'DPR yang menyetujui usul KY, dan Presiden yang menetapkan hakim agung.' }
};

GM.misi.alur = [
{ id: 'alur-uu', n: 'Perjalanan sebuah undang-undang', adegan, bab, lewat: ['dpd', 'dpr', 'presiden', 'mk', 'ma'], langkah: [
  { t: 'dialog', siapa, mood: 'senang', teks: 'Warga ingin wilayahnya dimekarkan. Anda membawa usul itu <b>dari lembaga ke lembaga</b> sampai menjadi undang-undang.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['catat', 'RUU', '<b>Rancangan Undang-Undang</b>, naskah yang belum disahkan.', 'dpr'],
    ['peta', 'Pemekaran', '<b>Memecah</b> satu daerah menjadi dua atau lebih.', 'dpd'],
    ['buku', 'PP', '<b>Peraturan Pemerintah</b>, dibuat Presiden untuk menjalankan undang-undang.', 'presiden'],
    ['timbang', 'Uji materi', 'Memeriksa apakah suatu aturan <b>bertentangan</b> dengan aturan di atasnya.', 'mk']] },
  { t: 'antar', judul: 'Usul pemekaran', prop: 'map', tempat, tahap: [
    ['peta', 'Usul RUU pemekaran perlu diajukan oleh lembaga yang mewakili daerah.', 'dpd', 'Mengajukan RUU', 'DPD <b>mengajukan RUU</b> tentang daerah dan ikut membahasnya. <b>Pasal 22D</b>.'],
    ['orang', 'RUU harus dibahas dan disetujui bersama Presiden oleh pemegang kekuasaan membentuk undang-undang.', 'dpr', 'Membahas dan menyetujui', 'RUU dibahas <b>DPR dan Presiden</b> sampai ada persetujuan bersama. <b>Pasal 20 ayat (2)</b>.'],
    ['presiden', 'RUU sudah disetujui bersama dan tinggal disahkan.', 'presiden', 'Mengesahkan', 'Presiden <b>mengesahkan</b>. Bila 30 hari tidak disahkan, RUU itu <b>tetap menjadi undang-undang</b>. <b>Pasal 20 ayat (5)</b>.', 'kertas'],
    ['buku', 'Undang-undang berlaku. Warga menilai satu pasalnya bertentangan dengan UUD 1945.', 'mk', 'Menguji undang-undang', 'MK menguji <b>undang-undang terhadap UUD</b>. Putusannya final.', 'buku'],
    ['catat', 'Warga lain menilai peraturan pemerintahnya bertentangan dengan undang-undang.', 'ma', 'Menguji peraturan pemerintah', 'MA menguji <b>peraturan di bawah undang-undang</b> terhadap undang-undang.', 'kertas']],
    jelas: 'Usul daerah lewat <b>DPD</b>, persetujuan di <b>DPR dan Presiden</b>, pengujian di <b>MK</b> atau <b>MA</b>.' },
  { t: 'pilih', siapa, judul: 'Bu Nadia bertanya', teks: 'RUU sudah disetujui bersama, tetapi 30 hari berlalu tanpa tanda tangan Presiden. Apa akibatnya?', opsi: [
    ['RUU sah menjadi undang-undang dan wajib diundangkan', 1, 'Sesuai <b>Pasal 20 ayat (5)</b>.'],
    ['RUU batal dan harus dibahas ulang', 0, 'Persetujuan bersama <b>tidak gugur</b> karena belum ditandatangani.'],
    ['MPR yang mengesahkannya', 0, 'MPR berwenang atas <b>UUD</b>, bukan undang-undang.']] }
], ringkas: [['peta', 'DPD <b>mengajukan</b> RUU daerah'], ['orang', 'DPR dan Presiden <b>menyetujui bersama</b>'], ['#30|hari', 'Tidak disahkan pun <b>tetap berlaku</b>'], ['timbang', 'UU ke <b>MK</b>, di bawah UU ke <b>MA</b>']] },

{ id: 'alur-apbn', n: 'Perjalanan uang negara', adegan, bab, lewat: ['bpk', 'presiden', 'dpd', 'dpr'], langkah: [
  { t: 'dialog', siapa, teks: 'Uang negara tidak boleh dipakai begitu saja. Ikuti <b>APBN</b> dari rencana sampai diperiksa.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['grafik', 'APBN', '<b>Anggaran Pendapatan dan Belanja Negara</b>, ditetapkan tiap tahun dengan undang-undang.', 'presiden'],
    ['catat', 'RAPBN', '<b>Rancangan</b> APBN yang belum disetujui.', 'dpr'],
    ['orang', 'Pertimbangan', '<b>Masukan</b> yang diperhatikan, tetapi bukan persetujuan.', 'dpd'],
    ['cari', 'BPKP', '<b>Pengawas internal</b> pemerintah. Berbeda dari BPK yang bebas dan mandiri.', 'bpk']] },
  { t: 'antar', judul: 'Berkas APBN', prop: 'uang', tempat, tahap: [
    ['grafik', 'Pemerintah menyusun rancangan APBN. Siapa yang mengajukannya?', 'presiden', 'Mengajukan rancangan', 'RUU APBN <b>diajukan Presiden</b>. <b>Pasal 23 ayat (2)</b>.', 'kertas'],
    ['peta', 'Rancangan perlu mendapat pertimbangan dari wakil daerah.', 'dpd', 'Memberi pertimbangan', 'DPD <b>memberi pertimbangan</b> kepada DPR, bukan persetujuan.'],
    ['orang', 'Rancangan dibahas, lalu disetujui atau ditolak.', 'dpr', 'Menyetujui anggaran', 'Inilah <b>fungsi anggaran</b> DPR. Bila ditolak, dipakai <b>APBN tahun lalu</b>. <b>Pasal 23 ayat (3)</b>.'],
    ['uang', 'APBN sudah berlaku. Siapa yang menjalankannya?', 'presiden', 'Menjalankan APBN', 'Presiden dan para menteri <b>memakai anggaran</b> untuk program pemerintah.', 'uang'],
    ['cari', 'Tahun anggaran selesai. Pemakaian uangnya harus diperiksa.', 'bpk', 'Memeriksa', 'BPK <b>memeriksa</b> pengelolaan dan tanggung jawab keuangan negara. <b>Pasal 23E</b>.', 'map'],
    ['lapor', 'Hasil pemeriksaan diserahkan ke lembaga yang dulu menyetujui anggarannya.', 'dpr', 'Menerima hasil pemeriksaan', 'Hasilnya diserahkan ke <b>DPR</b>, juga DPD dan DPRD sesuai kewenangannya.']],
    jelas: 'Presiden <b>mengajukan</b>, DPD <b>menimbang</b>, DPR <b>menyetujui</b>, BPK <b>memeriksa</b>.' },
  { t: 'cocok', judul: 'Kata kerja kunci', teks: 'Lembaga mana yang melakukannya?', pasang: [['Mengajukan RUU APBN', 'Presiden'], ['Memberi pertimbangan atas RAPBN', 'DPD'], ['Menyetujui RAPBN', 'DPR'], ['Memeriksa keuangan negara', 'BPK']], pengecoh: ['BPKP'], kecoh: '<b>BPKP</b> adalah pengawas internal di bawah Presiden, bukan lembaga pemeriksa menurut UUD.', jelas: 'Perhatikan <b>kata kerjanya</b>, bukan hanya kata APBN.' }
], ringkas: [['presiden', 'Presiden <b>mengajukan</b> dan menjalankan'], ['peta', 'DPD <b>memberi pertimbangan</b>'], ['orang', 'DPR <b>menyetujui</b> dan menerima hasil'], ['cari', 'BPK <b>memeriksa</b>, bukan BPKP']] },

{ id: 'alur-hakim', n: 'Memilih hakim agung', adegan, bab, lewat: ['ky', 'dpr', 'presiden', 'ma'], langkah: [
  { t: 'dialog', siapa, teks: 'Satu kursi hakim agung kosong. Empat lembaga terlibat supaya <b>tidak ada yang memilih sendirian</b>.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['palu', 'Hakim agung', 'Hakim di <b>Mahkamah Agung</b>.', 'ma'],
    ['gedung', 'Hakim konstitusi', 'Hakim di <b>Mahkamah Konstitusi</b>. Cara memilihnya berbeda.', 'mk'],
    ['perisai', 'Etik hakim', 'Aturan tentang <b>perilaku dan kehormatan</b> hakim.', 'ky']] },
  { t: 'antar', judul: 'Berkas calon hakim', prop: 'map', tempat, tahap: [
    ['cari', 'Calon perlu diseleksi, lalu diusulkan.', 'ky', 'Mengusulkan calon', 'KY <b>mengusulkan</b> calon hakim agung. <b>Pasal 24A ayat (3)</b>.'],
    ['orang', 'Usul calon membutuhkan persetujuan wakil rakyat.', 'dpr', 'Menyetujui', 'DPR memberi <b>persetujuan</b>, bukan mengangkat.'],
    ['presiden', 'Calon sudah disetujui dan tinggal ditetapkan.', 'presiden', 'Menetapkan', 'Presiden <b>menetapkan</b> calon itu sebagai hakim agung.', 'kertas'],
    ['palu', 'Hakim agung baru mulai mengadili perkara kasasi.', 'ma', 'Mengadili', 'Hakim agung bertugas di <b>MA</b>. Ketua MA dipilih <b>dari dan oleh hakim agung</b>.', 'buku'],
    ['lapor', 'Beberapa waktu kemudian, warga melaporkan perilaku seorang hakim yang tidak pantas.', 'ky', 'Menjaga perilaku hakim', 'KY <b>menjaga kehormatan</b> dan perilaku hakim. KY tidak mengubah isi putusan.', 'amplop']],
    jelas: 'KY <b>mengusulkan</b>, DPR <b>menyetujui</b>, Presiden <b>menetapkan</b>.' },
  { t: 'pilih', siapa, judul: 'Jangan tertukar', teks: 'MK memiliki sembilan hakim konstitusi. Siapa yang mengajukannya?', opsi: [
    ['MA, DPR, dan Presiden, masing-masing tiga orang', 1, 'Lalu ditetapkan Presiden. <b>Pasal 24C ayat (3)</b>.'],
    ['KY mengusulkan semuanya', 0, 'KY mengusulkan <b>hakim agung</b>, bukan hakim konstitusi.'],
    ['MPR memilih semuanya', 0, 'MPR <b>tidak terlibat</b> dalam pengajuan hakim.']] }
], ringkas: [['cari', 'KY <b>mengusulkan</b>'], ['orang', 'DPR <b>menyetujui</b>'], ['presiden', 'Presiden <b>menetapkan</b>'], ['#3+3|+3', 'Hakim MK dari <b>MA, DPR, Presiden</b>']] },

{ id: 'alur-pemilu', n: 'Dari pemilu ke pelantikan', adegan, bab, lewat: ['kpu', 'mk', 'mpr', 'presiden'], langkah: [
  { t: 'dialog', siapa, teks: 'Rakyat akan memilih Presiden. Antar <b>berkas suara</b> sampai Presiden baru bertugas.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['nilai', 'Luber jurdil', '<b>Langsung, umum, bebas, rahasia, jujur, adil</b>. Asas pemilu dalam Pasal 22E.', 'kpu'],
    ['cari', 'Bawaslu', '<b>Badan Pengawas Pemilu</b>, mengawasi dan menangani pelanggaran pemilu.', 'kpu'],
    ['perisai', 'DKPP', 'Dewan yang memeriksa <b>etik penyelenggara</b> pemilu.', 'kpu'],
    ['konflik', 'Perselisihan hasil', 'Peserta tidak menerima <b>jumlah suara</b> yang ditetapkan.', 'mk']] },
  { t: 'antar', judul: 'Berkas suara', prop: 'amplop', tempat, tahap: [
    ['nilai', 'Pemungutan suara akan dimulai. Siapa penyelenggaranya?', 'kpu', 'Menyelenggarakan pemilu', 'KPU bersifat <b>nasional, tetap, dan mandiri</b>. <b>Pasal 22E ayat (5)</b>.'],
    ['konflik', 'Hasil diumumkan. Satu pasangan calon menggugat jumlah suaranya.', 'mk', 'Memutus hasil pemilu', 'MK memutus <b>perselisihan hasil pemilu</b>. Putusannya final.', 'map'],
    ['catat', 'Putusan sudah ada. Pasangan terpilih perlu ditetapkan oleh penyelenggara pemilu.', 'kpu', 'Menetapkan pasangan terpilih', 'KPU menetapkan calon terpilih sesuai <b>putusan MK</b>.', 'kertas'],
    ['gedung', 'Pasangan terpilih siap dilantik.', 'mpr', 'Melantik', 'MPR <b>melantik</b> Presiden dan Wakil Presiden. <b>Pasal 3 ayat (2)</b>.'],
    ['presiden', 'Presiden baru mulai bekerja dan mengangkat para menteri.', 'presiden', 'Menjalankan pemerintahan', 'Mengangkat menteri adalah hak Presiden, <b>tanpa persetujuan lembaga lain</b>. <b>Pasal 17</b>.']],
    jelas: 'KPU <b>menyelenggarakan</b>, MK <b>memutus</b> perselisihan, MPR <b>melantik</b>.' },
  { t: 'cocok', judul: 'Ke mana melapor?', teks: 'Lembaga mana yang tepat?', pasang: [['Dugaan pelanggaran kampanye', 'Bawaslu'], ['Dugaan pelanggaran etik anggota KPU', 'DKPP'], ['Perselisihan hasil pemilu', 'MK']], jelas: 'Pelanggaran ke <b>Bawaslu</b>, etik ke <b>DKPP</b>, hasil suara ke <b>MK</b>.' }
], ringkas: [['nilai', 'KPU <b>menyelenggarakan</b> pemilu'], ['konflik', 'MK memutus <b>hasil</b> pemilu'], ['gedung', 'MPR <b>melantik</b> Presiden'], ['cari', 'Bawaslu <b>mengawasi</b>, DKPP <b>etik</b>']] },

{ id: 'alur-berhenti', n: 'Pemberhentian Presiden', adegan, bab, lewat: ['mpr', 'dpr', 'mk'], langkah: [
  { t: 'dialog', siapa, mood: 'curiga', teks: 'Dalam latihan ini, Presiden di sebuah kisah rekaan diduga menerima suap. Prosesnya <b>tidak boleh melompat</b>.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['orang', 'Sidang paripurna', '<b>Rapat lengkap</b> seluruh anggota lembaga.', 'dpr'],
    ['nilai', 'Kuorum', '<b>Jumlah minimal</b> anggota yang harus hadir.', 'mpr'],
    ['palu', 'Pendapat DPR', 'Pernyataan resmi DPR bahwa Presiden <b>diduga melanggar</b> hukum atau tidak lagi memenuhi syarat.', 'dpr']] },
  { t: 'antar', judul: 'Berkas dugaan', prop: 'map', tempat, tahap: [
    ['orang', 'Dugaan itu harus dinyatakan dulu oleh lembaga yang mengawasi Presiden.', 'dpr', 'Menyatakan pendapat', 'Perlu dukungan <b>2/3 anggota yang hadir</b>, dalam sidang yang dihadiri <b>2/3 anggota</b>. <b>Pasal 7B ayat (3)</b>.'],
    ['timbang', 'Pendapat DPR harus diperiksa kebenaran hukumnya.', 'mk', 'Memeriksa dan memutus', 'MK memutus paling lama <b>90 hari</b>. MK <b>tidak memberhentikan</b> Presiden.'],
    ['catat', 'MK menyatakan dugaan terbukti. Usul pemberhentian harus diteruskan.', 'dpr', 'Meneruskan usul', 'DPR bersidang lagi untuk <b>meneruskan usul</b> pemberhentian.', 'kertas'],
    ['gedung', 'Usul pemberhentian menunggu keputusan akhir.', 'mpr', 'Memutuskan', 'MPR bersidang paling lambat <b>30 hari</b>. Dihadiri <b>3/4</b> anggota dan disetujui <b>2/3</b> yang hadir.']],
    jelas: '<b>DPR, MK, DPR, MPR</b>. Presiden berhak memberi penjelasan sebelum MPR memutuskan.' },
  { t: 'cocok', judul: 'Hafalkan angkanya', teks: 'Angka mana yang tepat?', pasang: [['Batas waktu MK memutus', '90 hari'], ['Batas waktu MPR bersidang', '30 hari'], ['Kehadiran anggota MPR', '3/4'], ['Persetujuan dari anggota MPR yang hadir', '2/3']], jelas: 'MK <b>90 hari</b>, MPR <b>30 hari</b>. Hadir <b>3/4</b>, setuju <b>2/3</b>.' },
  { t: 'pilih', siapa, judul: 'Bu Nadia bertanya', teks: 'Bolehkah Presiden membubarkan DPR supaya prosesnya berhenti?', opsi: [
    ['Tidak, Presiden tidak dapat membekukan atau membubarkan DPR', 1, 'Tertulis jelas di <b>Pasal 7C</b>.'],
    ['Boleh, asalkan disetujui MPR', 0, 'UUD tidak memberi jalan itu. <b>Pasal 7C</b> melarangnya.'],
    ['Boleh dalam keadaan genting', 0, 'Keadaan genting memberi hak menetapkan <b>Perppu</b>, bukan membubarkan DPR.']] }
], ringkas: [['jalur', '<b>DPR, MK, DPR, MPR</b>'], ['#90|hari', 'Batas waktu <b>MK</b>'], ['#3/4|2/3', 'Hadir dan setuju di <b>MPR</b>'], ['larang', 'Presiden <b>tidak dapat</b> membubarkan DPR']] },

{ id: 'alur-perppu', n: 'Perppu dan pengampunan', adegan, bab, lewat: ['presiden', 'dpr', 'ma'], langkah: [
  { t: 'dialog', siapa, teks: 'Presiden punya hak khusus, tetapi <b>tetap diawasi lembaga lain</b>. Antar tiga berkas hari ini.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['api', 'Perppu', '<b>Peraturan Pemerintah Pengganti Undang-Undang</b>, untuk kegentingan yang memaksa.', 'presiden'],
    ['amanah', 'Grasi', '<b>Keringanan hukuman</b> bagi terpidana.', 'ma'],
    ['lencana', 'Rehabilitasi', '<b>Pemulihan nama baik</b> dan kedudukan.', 'ma'],
    ['rantai', 'Amnesti', '<b>Penghapusan akibat hukum</b> pidana, biasanya bagi sekelompok orang.', 'dpr'],
    ['larang', 'Abolisi', '<b>Penghentian</b> proses penuntutan.', 'dpr']] },
  { t: 'antar', judul: 'Tiga berkas', prop: 'kertas', tempat, tahap: [
    ['api', '<b>Berkas 1.</b> Keadaan genting memaksa, sedangkan undang-undangnya belum ada. Siapa yang menetapkan Perppu?', 'presiden', 'Menetapkan Perppu', 'Hak Presiden menurut <b>Pasal 22 ayat (1)</b>.'],
    ['orang', 'Perppu sudah berlaku dan perlu persetujuan pada persidangan berikutnya.', 'dpr', 'Menyetujui atau menolak Perppu', 'Bila tidak disetujui, Perppu <b>harus dicabut</b>. <b>Pasal 22 ayat (3)</b>.'],
    ['amanah', '<b>Berkas 2.</b> Seorang terpidana memohon grasi. Presiden membutuhkan pertimbangan hukum.', 'ma', 'Pertimbangan grasi', 'Grasi dan rehabilitasi memperhatikan pertimbangan <b>MA</b>. <b>Pasal 14 ayat (1)</b>.', 'amplop'],
    ['presiden', 'Pertimbangan sudah ada. Siapa yang memberi grasi?', 'presiden', 'Memberi grasi', 'Keputusan tetap di tangan <b>Presiden</b>.'],
    ['rantai', '<b>Berkas 3.</b> Presiden berencana memberi amnesti kepada sekelompok orang dan membutuhkan pertimbangan.', 'dpr', 'Pertimbangan amnesti', 'Amnesti dan abolisi memperhatikan pertimbangan <b>DPR</b>. <b>Pasal 14 ayat (2)</b>.', 'map']],
    jelas: 'Grasi dan rehabilitasi ke <b>MA</b>. Amnesti dan abolisi ke <b>DPR</b>.' },
  { t: 'cocok', judul: 'Kenali istilahnya', teks: 'Apa sebutannya?', pasang: [['Keringanan hukuman terpidana', 'Grasi'], ['Penghentian penuntutan', 'Abolisi'], ['Pemulihan nama baik', 'Rehabilitasi'], ['Penghapusan akibat hukum bagi sekelompok orang', 'Amnesti']], jelas: 'Cara mengingat: yang berkaitan dengan <b>putusan hakim</b> ke MA, yang bernuansa <b>politik</b> ke DPR.' }
], ringkas: [['api', 'Perppu: Presiden, lalu <b>DPR</b>'], ['palu', 'Grasi, rehabilitasi: <b>MA</b>'], ['orang', 'Amnesti, abolisi: <b>DPR</b>'], ['presiden', 'Pemberinya tetap <b>Presiden</b>']] }
];
}
