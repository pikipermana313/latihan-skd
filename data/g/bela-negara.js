/* Misi game Bela Negara di Pos Siaga. Isi mengikuti data/m/bela-negara.js; format langkah: lihat data/g/integritas.js. */
{
const { r, y, g, b, o, p, a, k } = GM.W, siapa = 'surya', tema = 'hijau', pintu = 'Pos Siaga', G = '#4f6a35';
const MASUK = { dari: [4.6, -4.2, 0], ke: [3, -1.2], anda: [.5, -1.2] }, KELUAR = [4.6, -4.2];

GM.ruang('bn-nilai', { tema, pintu, siapa, benda: {
  papan: ['papan', 'A', 'Lima nilai dasar', { j: 'Lima nilai', w: G, k: [[r, 'Cinta'], [y, 'Sadar'], [b, 'Setia'], [o, 'Rela'], [g, 'Mampu']] }], pasal: ['papan', 'B', 'Papan pasal', { j: 'UUD 1945', w: k, k: [[r, '27 (3)'], [b, '30 (1)']] }],
  bendera: ['bendera', 'C', 'Merah Putih'], tameng: ['karung', 'D', 'Pos pertahanan'], utama: ['kotak', 'E', 'Komponen Utama', { s: 'Utama', w: r }], cadangan: ['kotak', 'F', 'Komponen Cadangan', { s: 'Cadangan', w: b }], pendukung: ['kotak', 'G', 'Komponen Pendukung', { s: 'Dukung', w: g }] } });
GM.ruang('bn-peran', { tema, pintu, siapa, benda: {
  papan: ['papan', 'A', 'Papan peran', { j: 'Peran warga', w: G, k: [[r, 'Fisik'], [g, 'Nonfisik']] }], peta: ['peta', 'B', 'Peta tugas', { titik: 1 }], syarat: ['lempeng', 'C', 'Empat syarat', { s: ['4', 'syarat'], w: G }],
  tenda: ['tenda', 'D', 'Tenda bantuan'], radio: ['radio', 'E', 'Radio laporan'], fisik: ['karung', 'F', 'Fisik'], nonfisik: ['buku', 'G', 'Nonfisik', { s: 'Nonfisik', w: g }] } });
GM.ruang('bn-ancaman', { tema: 'biru', pintu, siapa, benda: {
  papan: ['papan', 'A', 'Papan ketahanan', { j: 'Astagatra = 3 + 5', w: b, k: [[g, '3'], [y, '5']] }], radar: ['layar', 'B', 'Layar radar', { radar: 1 }], komputer: ['komputer', 'C', 'Pusat siber', { s: 'Siber', w: '#24476b' }],
  tenda: ['tenda', 'D', 'Posko bencana'], hibrida: ['kotak', 'E', 'Hibrida', { s: 'Hibrida', w: p }], nonmiliter: ['kotak', 'F', 'Nonmiliter', { s: 'Nonmiliter', w: b }], militer: ['kotak', 'G', 'Militer', { s: 'Militer', w: r }] } });
GM.ruang('bn-sejarah', { tema: 'kayu', pintu, siapa, benda: {
  papan: ['papan', 'A', 'Papan 19 Desember', { j: 'Hari Bela Negara', k: [[r, '19'], [b, 'Des']] }], peta: ['peta', 'B', 'Peta perjuangan', { titik: 1 }], radio: ['radio', 'C', 'Radio PDRI'],
  patung: ['patung', 'D', 'Jenderal Soedirman', { s: 'Soedirman' }], senjata: ['karung', 'E', 'Jalur senjata'], diplomasi: ['meja', 'F', 'Jalur diplomasi', { s: 'Diplomasi' }], rakyat: ['loket', 'G', 'Pemerintahan dan rakyat', { s: 'Rakyat', w: g }] } });

GM.misi.siaga = [
{ id: 'bn-nilai', n: 'Nilai dasar dan dasar hukum', adegan: 'bn-nilai', langkah: [
  { t: 'dialog', siapa, mood: 'senang', teks: 'Selamat datang di Pos Siaga. Di sini Anda belajar bahwa membela negara adalah <b>hak sekaligus kewajiban</b> setiap warga.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['perisai', 'Bela negara', 'Tekad, sikap, dan tindakan warga yang <b>dijiwai cinta NKRI</b>, berdasarkan Pancasila dan UUD 1945.', 'papan'],
    ['tentara', 'TNI dan Polri', '<b>TNI</b> menjaga pertahanan. <b>Polri</b> menjaga keamanan dan ketertiban.'],
    ['buku', 'UU 23/2019 (PSDN)', 'UU tentang <b>Pengelolaan Sumber Daya Nasional</b> untuk Pertahanan Negara. Lima nilai dasar ada di sini.'],
    ['orang', 'Komponen Cadangan', 'Warga dan sumber daya yang <b>disiapkan memperkuat TNI</b>. Bagi warga bersifat sukarela.', 'cadangan'],
    ['suara', 'Mobilisasi', '<b>Pengerahan</b> sumber daya nasional. Dinyatakan Presiden dengan persetujuan DPR.'],
    ['satu', 'Sishankamrata', '<b>Sistem pertahanan dan keamanan rakyat semesta</b>: seluruh rakyat dan sumber daya ikut serta.', 'tameng']] },
  { t: 'belajar', benda: {
    papan: ['perisai', 'Lima nilai dasar', '<p>Cara mengingatnya: <b>cinta, sadar, setia, rela, mampu</b>.</p><p>Cinta tanah air, sadar berbangsa, setia pada Pancasila, rela berkorban, kemampuan awal bela negara.</p>'],
    pasal: ['#27|30', 'Dua pasal utama', '<p><b>Pasal 27 ayat (3):</b> hak dan kewajiban ikut <b>membela negara</b>.</p><p><b>Pasal 30 ayat (1):</b> hak dan kewajiban ikut <b>pertahanan dan keamanan</b>.</p>'],
    tameng: ['tentara', 'Tentang Komponen Cadangan', '<p>Pendaftar berusia <b>18–35 tahun</b> dan mendaftar <b>secara sukarela</b>.</p><p>Hukum militer berlaku hanya <b>selama masa aktif</b>.</p>'] } },
  { t: 'cocok', judul: 'Tebak nilai dasarnya', teks: 'Nilai mana yang paling menonjol?', pasang: [['Merawat hutan dan memakai produk lokal', 'Cinta tanah air'], ['Membayar pajak dan ikut pemilu', 'Sadar berbangsa'], ['Menolak paham yang bertentangan dengan Pancasila', 'Setia pada Pancasila'], ['Meninggalkan pekerjaan untuk menolong korban bencana', 'Rela berkorban'], ['Berlatih fisik dan pertolongan pertama', 'Kemampuan awal']], jelas: 'Cari unsur yang <b>paling menonjol</b>. Ada yang dikorbankan: rela berkorban. Sedang menyiapkan diri: kemampuan awal.' },
  { t: 'pilah', berdiri: [-.6, .5], judul: 'Pilah komponen', tanya: 'Masuk komponen mana?', tempat: { utama: 'Utama', cadangan: 'Cadangan', pendukung: 'Pendukung' }, butir: [
    ['map', 'tentara', 'TNI yang siap bertugas', 'utama', 'Komponen utama adalah <b>TNI</b>.'],
    ['kertas', 'orang', 'Warga terlatih yang disiapkan untuk memperbesar kekuatan TNI', 'cadangan', '<b>Memperbesar dan memperkuat</b> komponen utama: cadangan.'],
    ['parsel', 'toko', 'Warga dan sarana yang meningkatkan kekuatan komponen utama dan cadangan', 'pendukung', 'Membantu <b>keduanya</b>: pendukung.']] },
  { t: 'datang', siapa: 'tamu', mood: 'curiga', ...MASUK, judul: 'Pemuda bertanya', teks: 'Raka ingin tahu tentang Komponen Cadangan…' },
  { t: 'pilih', siapa: 'tamu', mood: 'curiga', teks: '"Apakah semua warga wajib menjadi Komponen Cadangan?"', opsi: [
    ['Tidak, mendaftar bersifat sukarela', 1, 'Warga <b>berhak mendaftar</b>. Pelatihan wajib hanya bagi calon yang <b>lulus seleksi</b>.'],
    ['Ya, semua warga berusia 18 tahun', 0, 'Usia 18–35 tahun adalah <b>syarat pendaftar</b>, bukan kewajiban semua warga.'],
    ['Tidak, hanya anggota TNI yang boleh', 0, 'TNI adalah <b>komponen utama</b>. Cadangan justru melibatkan warga.']] },
  { t: 'pergi', siapa: 'tamu', ke: KELUAR, teks: '"Oh, jadi sukarela. Terima kasih."' }
], ringkas: [['perisai', '<b>Cinta, sadar, setia, rela, mampu</b>'], ['#27|(3)', 'Pembelaan <b>negara</b>'], ['#30|(1)', '<b>Pertahanan dan keamanan</b>'], ['orang', 'Komponen Cadangan: <b>sukarela</b>']] },

{ id: 'bn-peran', n: 'Bela negara sesuai peran', adegan: 'bn-peran', langkah: [
  { t: 'dialog', siapa, teks: 'Bela negara tidak selalu berarti mengangkat senjata. Hari ini Anda membagi tugas <b>sesuai peran</b> tiap orang.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['tentara', 'Bela negara fisik', 'Menghadapi <b>ancaman bersenjata</b>, misalnya oleh prajurit TNI.', 'fisik'],
    ['buku', 'Bela negara nonfisik', 'Menguatkan bangsa lewat <b>profesi dan kehidupan sehari-hari</b>.', 'nonfisik'],
    ['lencana', 'Kewenangan', '<b>Hak resmi</b> untuk bertindak. Menangkap pelaku, misalnya, adalah tugas petugas.'],
    ['kapal', 'Bakamla', '<b>Badan Keamanan Laut</b>, lembaga yang menjaga keamanan di laut.', 'radio'],
    ['jalur', 'Koordinasi', '<b>Mengatur kerja bersama</b> supaya bantuan tidak bertabrakan.', 'tenda']] },
  { t: 'belajar', benda: {
    papan: ['orang', 'Setiap profesi punya peran', '<p><b>ASN</b> melayani tanpa membedakan. <b>Guru</b> menanamkan karakter. <b>Petani dan nelayan</b> menjaga pangan.</p><p><b>Ahli teknologi</b> mengamankan sistem. <b>Pelajar</b> belajar dengan jujur.</p>'],
    syarat: ['nyatakan', 'Empat syarat tindakan', '<p>Sesuai <b>kemampuan</b>, sesuai <b>kewenangan</b>, <b>sah</b>, dan <b>berdampak</b>.</p><p>Tindakan heroik yang membahayakan diri belum tentu tepat.</p>'],
    tenda: ['medis', 'Tiga lingkup pembinaan', '<p>Kesadaran bela negara dibina di lingkup <b>pendidikan, masyarakat, dan pekerjaan</b>.</p><p>Saat bencana, bantu <b>sesuai koordinasi petugas</b>.</p>'] } },
  { t: 'pilah', berdiri: [-.6, .5], judul: 'Pilah bentuk bela negara', tanya: 'Fisik atau nonfisik?', tempat: { fisik: 'Fisik', nonfisik: 'Nonfisik' }, butir: [
    ['map', 'tentara', 'Prajurit menjaga perbatasan dari serangan bersenjata', 'fisik', 'Menghadapi <b>ancaman bersenjata</b>: fisik.'],
    ['buku', 'buku', 'Guru mengajar di daerah terpencil', 'nonfisik', 'Lewat <b>profesi</b>: nonfisik.'],
    ['ponsel', 'telepon', 'Warga menangkal hoaks', 'nonfisik', 'Dalam <b>kehidupan sehari-hari</b>: nonfisik.'],
    ['map', 'suara', 'Komponen Cadangan bertugas saat mobilisasi', 'fisik', 'Memperkuat TNI menghadapi ancaman: fisik.']] },
  { t: 'cocok', judul: 'Bagi tugas', teks: 'Siapa yang paling tepat?', pasang: [['Mengamankan sistem dan melatih literasi digital', 'Ahli teknologi'], ['Memberitakan secara akurat dan berimbang', 'Wartawan'], ['Membuka lapangan kerja dan membayar pajak', 'Pengusaha'], ['Menghasilkan inovasi pengurang impor', 'Peneliti']], jelas: '<b>Pengabdian sesuai profesi</b> adalah bentuk bela negara menurut undang-undang.' },
  { t: 'datang', siapa: 'seno', mood: 'curiga', ...MASUK, judul: 'Nelayan melapor', teks: 'Seorang nelayan masuk dengan tergesa…' },
  { t: 'pilih', siapa: 'seno', mood: 'curiga', teks: '"Saya melihat kapal asing menangkap ikan di perairan kita. Apa yang harus saya lakukan?"', opsi: [
    ['Catat posisi dan ciri kapal dari jarak aman, lalu lapor petugas', 1, 'Nelayan <b>memakai perannya</b> tanpa melampaui kewenangan. Laporkan ke TNI AL, Bakamla, atau pengawas perikanan.'],
    ['Hadang kapal itu sendirian', 0, '<b>Berbahaya</b> dan melampaui kewenangan.'],
    ['Unggah videonya tanpa melapor', 0, 'Video saja <b>tidak menghentikan pelanggaran</b>.']] },
  { t: 'pergi', siapa: 'seno', ke: KELUAR, teks: '"Saya sudah mencatat posisinya. Ini datanya."' },
  { t: 'bawa', prop: 'map', dari: 'nonfisik', judul: 'Catatan nelayan', teks: 'Catatan berisi <b>posisi, waktu, dan ciri kapal</b>.', tanya: 'Ke mana catatan ini dibawa?', tempat: {
    radio: ['Radio laporan', 1, 'Laporan <b>langsung sampai ke petugas</b> yang berwenang.'], tenda: ['Tenda bantuan', 0, 'Tenda ini untuk <b>bencana</b>, bukan pelanggaran di laut.'], papan: ['Tempel di papan', 0, 'Menempelnya membuat laporan <b>terlambat ditangani</b>.'] } }
], ringkas: [['orang', 'Bela negara <b>sesuai profesi</b>'], ['nyatakan', '<b>Mampu, berwenang, sah, berdampak</b>'], ['buku', '<b>Nonfisik</b> sama nilainya dengan fisik'], ['jalur', '<b>Pendidikan, masyarakat, pekerjaan</b>']] },

{ id: 'bn-ancaman', n: 'Ancaman dan ketahanan', adegan: 'bn-ancaman', langkah: [
  { t: 'dialog', siapa, teks: 'Ini ruang pantau. Tugas Anda <b>mengenali jenis ancaman</b>, sebab jenisnya menentukan siapa yang menanganinya.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['larang', 'Ancaman', 'Usaha yang <b>membahayakan</b> kedaulatan, keutuhan wilayah, dan keselamatan bangsa.', 'radar'],
    ['tentara', 'Agresi', '<b>Serangan bersenjata</b> dari negara lain.', 'militer'],
    ['cari', 'Spionase dan sabotase', '<b>Spionase</b>: memata-matai. <b>Sabotase</b>: merusak secara sengaja.', 'militer'],
    ['layar', 'Hibrida', '<b>Gabungan</b> ancaman militer dan nonmiliter.', 'hibrida'],
    ['perisai', 'Ketahanan nasional', 'Kondisi bangsa yang <b>ulet dan tangguh</b> menghadapi ancaman, tantangan, hambatan, dan gangguan.', 'papan'],
    ['gedung', 'BSSN, BNPB, BPBD', '<b>BSSN</b>: siber dan sandi. <b>BNPB</b>: bencana di pusat. <b>BPBD</b>: bencana di daerah.'],
    ['catat', 'Mitigasi', 'Upaya <b>mengurangi risiko</b> sebelum bencana terjadi.', 'tenda']] },
  { t: 'belajar', benda: {
    radar: ['cari', 'Tiga jenis ancaman', '<p><b>Militer:</b> TNI di depan. <b>Nonmiliter:</b> lembaga sesuai bidangnya.</p><p><b>Hibrida:</b> kerja sama seluruh unsur.</p>'],
    papan: ['#3+5', 'Astagatra', '<p><b>Trigatra (alam):</b> letak geografis, penduduk, kekayaan alam.</p><p><b>Pancagatra (sosial):</b> ideologi, politik, ekonomi, sosial budaya, pertahanan keamanan.</p>'],
    komputer: ['layar', 'Beda empat istilah', '<p><b>Ancaman</b> berniat membahayakan. <b>Tantangan</b> menguji kemampuan.</p><p><b>Hambatan</b> melemahkan dari dalam. <b>Gangguan</b> mengusik dari luar.</p>'] } },
  { t: 'pilah', berdiri: [-.6, .5], judul: 'Laporan masuk', tanya: 'Termasuk ancaman apa?', tempat: { militer: 'Militer', nonmiliter: 'Nonmiliter', hibrida: 'Hibrida' }, butir: [
    ['map', 'tentara', 'Pemberontakan bersenjata', 'militer', 'Memakai <b>kekuatan bersenjata</b>: militer.'],
    ['ponsel', 'uang', 'Politik uang menjelang pemilu', 'nonmiliter', 'Dimensi <b>politik</b>: nonmiliter.'],
    ['kertas', 'medis', 'Wabah penyakit', 'nonmiliter', 'Dimensi <b>keselamatan umum</b>: nonmiliter.'],
    ['map', 'layar', 'Serangan siber disertai propaganda dan tekanan militer', 'hibrida', '<b>Gabungan keduanya</b>: hibrida.'],
    ['map', 'cari', 'Kapal perang asing melanggar wilayah', 'militer', '<b>Pelanggaran wilayah</b>: militer.']] },
  { t: 'urut', judul: 'Tangani serangan siber', teks: 'Mulai dari langkah apa?', butir: ['Cegah', 'Kenali', 'Tangani', 'Pulihkan'], salah: '<b>Pencegahan</b> selalu paling depan. Pemulihan paling akhir.', jelas: '<b>Cegah</b> dengan kata sandi kuat, <b>kenali</b> tautan palsu, <b>tangani</b> dengan memutus akses dan melapor, <b>pulihkan</b> dari cadangan.' },
  { t: 'cocok', judul: 'Tahap bencana', teks: 'Kegiatan ini masuk tahap apa?', pasang: [['Mitigasi dan latihan kesiapsiagaan', 'Prabencana'], ['Penyelamatan dan kebutuhan dasar', 'Tanggap darurat'], ['Rehabilitasi dan rekonstruksi', 'Pascabencana']], jelas: 'Tiga tahap itu diatur <b>UU 24/2007</b>. Koordinatornya BNPB di pusat dan BPBD di daerah.' },
  { t: 'pilih', siapa, judul: 'Pak Surya bertanya', teks: 'Akun anonim menyebarkan video rekayasa yang mengadu domba dua suku. Apa yang dilakukan warga?', opsi: [
    ['Tidak meneruskan, memeriksa, lalu melapor', 1, 'Ini ancaman <b>nonmiliter</b> pada dimensi teknologi dan sosial budaya. Lingkungan juga diajak tetap tenang.'],
    ['Membalas dengan video tandingan', 0, 'Video tandingan <b>memperluas konflik</b>.'],
    ['Menunggu TNI menanganinya', 0, 'Ancaman nonmiliter ditangani <b>lembaga sesuai bidangnya</b>, dan warga bisa langsung melapor.']] }
], ringkas: [['larang', '<b>Militer, nonmiliter, hibrida</b>'], ['#3+5', 'Astagatra: <b>trigatra + pancagatra</b>'], ['layar', '<b>Cegah, kenali, tangani, pulihkan</b>'], ['medis', '<b>Prabencana, tanggap darurat, pascabencana</b>']] },

{ id: 'bn-sejarah', n: 'Sejarah dan Hari Bela Negara', adegan: 'bn-sejarah', langkah: [
  { t: 'dialog', siapa, teks: 'Desember 1948. Yogyakarta diduduki dan pemimpin ditawan. Mari lihat bagaimana <b>Republik tetap berdiri</b>.', tombol: 'Mulai' },
  { t: 'kenali', istilah: [
    ['#19|Des', 'Hari Bela Negara', 'Diperingati setiap <b>19 Desember</b>, berdasarkan Keppres 28/2006.', 'papan'],
    ['tentara', 'Agresi Militer Belanda II', 'Serangan Belanda ke <b>Yogyakarta</b>, ibu kota RI, pada 19 Desember 1948.', 'peta'],
    ['gedung', 'PDRI', '<b>Pemerintahan Darurat Republik Indonesia</b>, dibentuk di Sumatra Barat.', 'radio'],
    ['amanah', 'Mandat', '<b>Kuasa yang dititipkan</b> untuk menjalankan tugas.'],
    ['perisai', 'Perang gerilya', 'Menyerang <b>secara tiba-tiba dan berpindah-pindah</b>. Dipimpin Jenderal Soedirman.', 'patung'],
    ['dunia', 'Diplomasi', 'Berjuang lewat <b>perundingan</b> dengan negara lain.', 'diplomasi']] },
  { t: 'belajar', benda: {
    radio: ['gedung', 'PDRI menyelamatkan negara', '<p>Dipimpin <b>Sjafruddin Prawiranegara</b>. Resmi berdiri <b>22 Desember 1948</b> di Halaban, dekat Payakumbuh.</p><p data-f="mandat">Pada Juli 1949 ia <b>mengembalikan mandat</b> dengan sukarela.</p>'],
    patung: ['perisai', 'Serangan Umum', '<p><b>1 Maret 1949</b>: serangan ke Yogyakarta membuktikan bahwa RI dan TNI masih ada.</p><p>Kini 1 Maret adalah <b>Hari Penegakan Kedaulatan Negara</b>.</p><p data-f="gerilya">Selama itu Jenderal <b>Soedirman</b> memimpin <b>perang gerilya</b> meski sedang sakit.</p>'],
    peta: ['peta', 'Pertempuran penting', '<p data-f="tank"><b>10 November 1945</b>: Surabaya</p><p data-f="ambarawa"><b>15 Desember 1945</b>: Ambarawa</p><p data-f="lautanapi"><b>24 Maret 1946</b>: Bandung Lautan Api</p><p data-f="ngurahrai"><b>20 November 1946</b>: Margarana, Bali</p>'] } },
  { t: 'urut', judul: 'Susun kisah PDRI', teks: 'Apa yang terjadi pertama?', butir: ['Yogyakarta diduduki', 'PDRI berdiri', 'Serangan Umum', 'Roem–Royen', 'Mandat kembali'], salah: 'Ingat: agresi <b>Desember 1948</b>, Serangan Umum <b>Maret 1949</b>, Roem–Royen <b>Mei 1949</b>.', jelas: '19 Desember, 22 Desember 1948, 1 Maret, 7 Mei, <b>Juli 1949</b>. Belanda mengakui kedaulatan pada 27 Desember 1949.' },
  { t: 'pilah', berdiri: [-.6, .5], judul: 'Tiga jalur perjuangan', tanya: 'Lewat jalur mana?', tempat: { senjata: 'Senjata', diplomasi: 'Diplomasi', rakyat: 'Pemerintahan dan rakyat' }, butir: [
    ['map', 'tentara', 'Perang gerilya Jenderal Soedirman', 'senjata', 'Gerilya adalah jalur <b>senjata</b>.'],
    ['kertas', 'dunia', 'Perjanjian Roem–Royen', 'diplomasi', 'Perundingan adalah jalur <b>diplomasi</b>.'],
    ['uang', 'uang', 'Emas rakyat Aceh untuk membeli pesawat', 'rakyat', 'Ini <b>sumbangan rakyat</b>.'],
    ['map', 'gedung', 'PDRI menjalankan pemerintahan', 'rakyat', 'Negara tetap berjalan lewat jalur <b>pemerintahan</b>.']] },
  { t: 'cocok', judul: 'Pasangkan tokoh', teks: 'Siapa tokohnya?', pasang: [['Pertempuran Surabaya', 'Bung Tomo'], ['Palagan Ambarawa', 'Kolonel Soedirman'], ['Puputan Margarana', 'I Gusti Ngurah Rai'], ['Pertempuran Laut Aru', 'Yos Sudarso'], ['Ketua PDRI', 'Sjafruddin P.']], jelas: 'Ingat pasangan <b>tempat dan tokohnya</b>. Laut Aru terjadi pada 1962, dalam rangka pembebasan Irian Barat.' },
  { t: 'pilih', siapa, judul: 'Pak Surya bertanya', teks: 'Mengapa pembentukan PDRI menjadi dasar Hari Bela Negara?', opsi: [
    ['Karena menjaga pemerintahan tetap berjalan juga membela negara', 1, 'Sipil, militer, dan rakyat <b>bersama-sama</b> mempertahankan Republik sesuai perannya.'],
    ['Karena PDRI memenangkan pertempuran terbesar', 0, 'PDRI adalah <b>pemerintahan darurat</b>, bukan pertempuran.'],
    ['Karena PDRI menggantikan Soekarno selamanya', 0, 'Mandatnya <b>dikembalikan</b> pada Juli 1949.']] }
], ringkas: [['#19|Des', '<b>Hari Bela Negara</b>, dari peristiwa 1948'], ['gedung', 'PDRI: <b>Sjafruddin</b>, Sumatra Barat'], ['#1|Mar', '<b>Hari Penegakan Kedaulatan Negara</b>'], ['amanah', 'Mandat <b>dikembalikan</b> dengan sukarela']] }
];
}
