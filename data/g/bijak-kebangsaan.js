/* Misi game TKP Anti-radikalisme di Pos Kebangsaan. Format: lihat assets/game/bijak.js. */
{
const X = (id, n, o) => GM.bijak('kebangsaan', 'Anti-radikalisme', id, n, o);

X('rad-ajakan', 'Ajakan dan ideologi radikal', {
  buka: 'Ajakan berbahaya sering datang dengan wajah ramah. Kenali tandanya, lalu <b>tolak dengan tenang</b>.',
  alat: ['telepon', 'Lapor'],
  kenali: [['api', 'Radikalisme', 'Paham yang ingin <b>mengganti dasar negara</b> atau tatanan dengan cara keras atau memaksa.'], ['lambang', 'Pancasila', '<b>Dasar negara</b> Indonesia. Setia kepadanya adalah kewajiban ASN.'], ['larang', 'Tanda bahaya', 'Kegiatan <b>rahasia</b>, dilarang bertanya, dan mengajarkan bahwa negara tidak sah.']],
  kunci: ['Tolak', 'Lapor', 'Lindungi'], kalimat: '<b>Tolak</b> dengan tegas dan tenang, <b>lapor</b>, lalu <b>lindungi</b> orang lain.',
  lihat: { siapa: 'tamu', mood: 'senang', prop: 'buku', s: '"Ikut kajian kami, ya. Rahasia. Di sana Anda akan tahu bahwa negara ini tidak sah."', b: [
    ['Ikut karena penasaran dan mengajak teman', 'Anda dan teman <b>terseret</b> kelompok itu.', 'rantai'],
    ['Menolak lalu pergi tanpa memberi tahu siapa pun', 'Anda selamat, tetapi <b>orang lain</b> masih diajak.', 'mundur'],
    ['Menolak dengan tegas, mencatat ajakannya, dan melaporkannya', 'Ajakan berhenti dan <b>warga lain terlindungi</b>.', 'perisai']] },
  tangga: { s: 'Selebaran yang menolak Pancasila ditemukan di musala kantor.', p: 'Amankan buktinya, lapor, dan <b>cegah penyebarannya</b>.', b: [
    ['Mengamankannya, melapor, dan mengusulkan pengawasan bahan bacaan', 'Bukti aman dan <b>penyebaran dicegah</b>.'],
    ['Mengamankan selebaran itu dan segera melaporkannya kepada atasan', 'Tepat dan cepat.'],
    ['Membuang semua selebaran itu supaya tidak dibaca oleh pegawai lain', 'Tidak dibaca lagi, tetapi buktinya hilang.'],
    ['Membiarkannya di tempat karena Anda bukan pengurus musala', 'Terus dibaca orang.'],
    ['Memfoto dan membagikannya supaya ramai', 'Ikut menyebarkan isinya.']] },
  coba: [
    { g: 'viral', w: 'dimas', q: 'Anda dimasukkan ke grup pesan yang isinya mengajak mengganti dasar negara.', o: [
      ['Menyimpan bukti, keluar dari grup, dan melaporkannya kepada pihak berwenang', 'Anda aman dan ada tindak lanjut.'],
      ['Keluar dari grup dan melaporkan nama grup itu lewat fitur laporan di aplikasi pesan', 'Baik, tetapi tanpa bukti lebih sulit ditelusuri.'],
      ['Keluar dari grup tanpa berkata apa pun lalu menghapus semua pesannya', 'Anda aman, tetapi buktinya ikut hilang.'],
      ['Tetap di grup sebagai pembaca karena ingin tahu apa rencana mereka', 'Berisiko terpengaruh dan dianggap mendukung.'],
      ['Meneruskan isinya ke grup kantor sebagai bahan bercanda', 'Paham berbahaya ikut tersebar.']] },
    { g: 'orang', w: 'bima', q: 'Rekan kerja berkata bahwa Pancasila bertentangan dengan keyakinannya.', o: [
      ['Mengajaknya berdialog dengan tenang dan melibatkan pembina bila sikapnya menguat', 'Humanis, sekaligus ada tindak lanjut.'],
      ['Mengajaknya berdialog dengan tenang tentang nilai Pancasila dan isi keyakinannya', 'Pendekatan yang baik.'],
      ['Melaporkannya langsung kepada atasan tanpa menanyakan apa maksud ucapannya', 'Ada langkah, tetapi maksudnya belum dipahami.'],
      ['Menjauhinya dan meminta rekan-rekan lain supaya tidak berbicara dengannya', 'Pengucilan bisa membuatnya makin jauh.'],
      ['Menyetujuinya supaya tidak berdebat', 'Membenarkan penolakan dasar negara.']] },
    { g: 'uang', w: 'tuti', q: 'Kotak donasi di warung ternyata untuk kelompok yang tidak jelas dan menolak negara.', o: [
      ['Tidak menyumbang, memberi tahu pemilik warung, dan melaporkan kelompok itu', 'Aliran dana berhenti dan pemilik warung terlindungi.'],
      ['Tidak menyumbang dan memberi tahu pemilik warung bahwa kelompok itu mencurigakan', 'Warung terlindungi, tetapi kelompoknya belum dilaporkan.'],
      ['Tidak menyumbang dan mencari warung lain untuk berbelanja mulai sekarang', 'Anda tidak terlibat, tetapi donasinya berjalan.'],
      ['Menyumbang sedikit saja karena tidak enak kepada pemilik warung', 'Tetap mendanai kelompok itu.'],
      ['Membantu mengedarkan kotaknya ke warung lain', 'Menjadi bagian dari kelompok itu.']] }],
  ringkas: [['larang', 'Kenali <b>tanda bahaya</b>'], ['tolak', '<b>Tolak</b> dengan tegas dan tenang'], ['lapor', 'Simpan bukti, <b>lapor</b>'], ['lambang', 'Setia pada <b>Pancasila</b>']]
});

X('rad-benci', 'Ujaran kebencian dan hoaks SARA', {
  buka: 'Satu pesan kebencian bisa memecah satu kampung. <b>Anda bisa menjadi pemutus rantainya</b>.',
  alat: ['radio', 'Kabar yang benar'],
  kenali: [['#SARA', 'SARA', 'Singkatan dari <b>suku, agama, ras, dan antargolongan</b>.'], ['bicara', 'Ujaran kebencian', 'Kata yang <b>menghasut permusuhan</b> terhadap seseorang atau kelompok.'], ['timbang', 'Kritik', 'Menilai <b>perbuatan atau kebijakan</b> dengan alasan. Berbeda dari membenci orangnya.']],
  kunci: ['Putus', 'Periksa', 'Rukunkan'], kalimat: '<b>Putus</b> penyebarannya, <b>periksa</b> faktanya, lalu <b>rukunkan</b> suasana.',
  lihat: { siapa: 'wulan', mood: 'sedih', s: '"Ada video kelompok lain merusak rumah ibadah. Warga sudah marah. Benarkah?"', b: [
    ['Membagikan video itu supaya warga waspada', 'Warga makin marah dan <b>nyaris bentrok</b>.', 'api'],
    ['Meminta Wulan menghapus video itu dari ponselnya', 'Satu ponsel bersih, tetapi videonya <b>masih beredar</b>.', 'telepon'],
    ['Memeriksa asal video, melapor, dan meluruskannya bersama tokoh kedua kelompok', 'Ternyata video lama dari tempat lain. Warga <b>kembali tenang</b>.', 'satu']] },
  tangga: { s: 'Rekan di grup kantor menulis hinaan kepada suku tertentu.', p: 'Hentikan, jaga yang dihina, dan <b>jangan membalas kasar</b>.', b: [
    ['Menegurnya dengan sopan, meminta pesannya dihapus, dan melapor bila berulang', 'Berhenti, sopan, dan <b>ada tindak lanjut</b>.'],
    ['Menegurnya secara pribadi dan memintanya menghapus pesan hinaan tersebut', 'Tepat dan sopan.'],
    ['Mengalihkan pembicaraan grup ke topik lain supaya hinaan itu tenggelam', 'Suasana reda, tetapi hinaannya tetap ada.'],
    ['Membaca pesannya tanpa menanggapi karena bukan suku Anda yang dihina', 'Diam memberi izin.'],
    ['Membalas dengan menghina sukunya', 'Kebencian dibalas kebencian.']] },
  coba: [
    { g: 'viral', w: 'sari', q: 'Pesan berantai menyebut satu kelompok agama sengaja menyebar penyakit.', o: [
      ['Tidak meneruskan, mencari fakta resmi, dan membagikan penjelasan yang benar', 'Rantai putus dan fakta sampai.'],
      ['Tidak meneruskannya dan memberi tahu pengirim bahwa kabar itu belum terbukti benar', 'Rantai putus, tetapi faktanya belum dibagikan.'],
      ['Tidak meneruskannya dan langsung menghapus pesan itu dari ponsel Anda', 'Anda berhenti, orang lain belum tahu.'],
      ['Meneruskannya kepada keluarga dekat saja dengan tulisan "semoga tidak benar"', 'Tetap menyebarkan tuduhan.'],
      ['Mengajak tetangga menjauhi kelompok itu', 'Diskriminasi karena kabar bohong.']] },
    { g: 'bicara', w: 'yusuf', q: 'Seorang penceramah di acara warga mulai menghasut kebencian kepada kelompok lain.', o: [
      ['Berkoordinasi dengan panitia untuk menghentikannya dan meluruskannya kepada warga', 'Hasutan berhenti dan warga tidak salah paham.'],
      ['Meminta panitia segera mengingatkan penceramah agar tidak melanjutkan hasutannya', 'Tepat lewat panitia, tetapi warga belum diluruskan.'],
      ['Meninggalkan acara itu dan menceritakannya kepada pengurus pada keesokan hari', 'Terlambat, hasutan telanjur didengar.'],
      ['Tetap duduk sampai selesai karena tidak enak kepada tuan rumah', 'Hasutan dibiarkan.'],
      ['Berteriak memaki penceramah dari kursi penonton', 'Bisa memicu keributan.']] },
    { g: 'timbang', w: 'nadia', q: 'Warga menulis kritik tajam tentang kebijakan kantor. Rekan Anda menyebutnya "pembenci negara".', o: [
      ['Menjelaskan beda kritik dan kebencian, lalu menindaklanjuti isi kritiknya', 'Hak warga dihormati dan kritiknya dimanfaatkan.'],
      ['Menjelaskan kepada rekan bahwa mengkritik kebijakan tidak sama dengan membenci negara', 'Tepat, tetapi isi kritiknya belum ditindaklanjuti.'],
      ['Meminta rekan tidak menanggapi tulisan itu supaya suasana di kantor tetap tenang', 'Tenang, tetapi salah pahamnya tetap ada.'],
      ['Mendukung sebutan itu supaya hubungan Anda dengan rekan tetap baik', 'Warga diberi cap yang salah.'],
      ['Mencari data pribadi warga itu untuk disebarkan', 'Menyerang warga yang mengkritik.']] }],
  ringkas: [['rantai', '<b>Putus</b> pesan berantai'], ['cari', '<b>Periksa</b> asal video'], ['timbang', 'Kritik <b>bukan</b> kebencian'], ['satu', 'Libatkan <b>tokoh</b> untuk menenangkan']]
});

X('rad-dekat', 'Orang terdekat yang terpapar', {
  buka: 'Orang yang mulai terpapar sering merasa <b>sendirian</b>. Dekati dia sebelum orang yang salah mendekatinya.',
  alat: ['sofa', 'Bicara dari hati', { w: '#e88b2d' }],
  kenali: [['orang', 'Terpapar', '<b>Mulai terpengaruh</b> paham radikal, tetapi belum tentu terlibat kekerasan.'], ['mundur', 'Menarik diri', 'Tanda awal: <b>menjauh dari keluarga dan teman</b>, serta marah pada yang berbeda.'], ['amanah', 'Pendekatan humanis', '<b>Mendengar dan merangkul</b>, bukan mempermalukan.']],
  kunci: ['Dekati', 'Dengar', 'Libatkan'], kalimat: '<b>Dekati</b> tanpa menghakimi, <b>dengar</b> ceritanya, lalu <b>libatkan</b> keluarga dan ahlinya.',
  lihat: { siapa: 'dimas', mood: 'curiga', s: 'Dimas mulai menjauh. "Kalian semua sesat. Hanya kelompok saya yang benar."', b: [
    ['Memarahinya di depan rekan-rekan lain', 'Dimas makin yakin bahwa <b>semua orang memusuhinya</b>.', 'konflik'],
    ['Mengirim artikel tentang bahaya radikalisme', 'Niatnya baik, tetapi Dimas <b>tidak merasa didengar</b>.', 'buku'],
    ['Mengajaknya bicara berdua, mendengarkan, lalu melibatkan keluarga dan pembina', 'Dimas mau bercerita dan <b>mendapat pendampingan</b>.', 'amanah']] },
  tangga: { s: 'Adik Anda berhenti kuliah dan sering ikut pertemuan rahasia.', p: 'Jaga hubungan dulu, lalu cari <b>bantuan yang tepat</b>.', b: [
    ['Mendekatinya dengan tenang dan mencari bantuan keluarga serta ahli', 'Hubungan terjaga dan <b>ada pendamping</b>.'],
    ['Mengajaknya bicara dari hati ke hati dan mendengarkan alasan-alasannya', 'Awal yang tepat, tetapi butuh bantuan lebih.'],
    ['Menasihatinya panjang lebar bahwa pertemuan semacam itu sangat berbahaya', 'Peduli, tetapi ia belum didengar.'],
    ['Membiarkannya karena ia sudah dewasa dan berhak memilih jalan hidupnya', 'Bahaya dibiarkan tumbuh.'],
    ['Mengusirnya dari rumah agar jera', 'Ia akan makin dekat dengan kelompok itu.']] },
  coba: [
    { g: 'buku', w: 'tamu', q: 'Anda guru. Seorang murid menolak bekerja dengan teman yang berbeda agama.', o: [
      ['Berbicara dengannya, memberi tugas kelompok campuran, dan melibatkan orang tuanya', 'Didengar, dibiasakan, dan didukung keluarga.'],
      ['Berbicara berdua dengannya untuk memahami dari mana sikap itu berasal', 'Awal yang tepat, tetapi perlu dilanjutkan.'],
      ['Memindahkannya ke kelompok yang seagama supaya kelas tetap tenang dan tugas selesai', 'Kelas tenang, tetapi sikapnya dibenarkan.'],
      ['Mengurangi nilainya tanpa menjelaskan mengapa sikapnya dianggap keliru', 'Hukuman tanpa pemahaman.'],
      ['Menyebutnya calon teroris di depan kelas', 'Mempermalukan dan mendorongnya menjauh.']] },
    { g: 'orang', w: 'darma', q: 'Mantan narapidana terorisme kembali ke kampung. Warga takut dan menjauhinya.', o: [
      ['Mengajak warga menerimanya, melibatkannya dalam kegiatan, dan berkoordinasi dengan pembina', 'Diterima, sibuk positif, dan tetap didampingi.'],
      ['Mengajak warga menyapanya dan melibatkannya dalam kegiatan kampung', 'Ia diterima, tetapi pembinaannya juga perlu dijaga.'],
      ['Meminta warga bersikap biasa saja sambil melihat perkembangan selama beberapa bulan', 'Tidak memusuhi, tetapi ia masih sendirian.'],
      ['Menyarankannya pindah ke kota lain supaya warga merasa lebih tenang', 'Ia ditolak lagi oleh lingkungannya.'],
      ['Memasang fotonya di pos ronda sebagai peringatan bagi semua warga', 'Mempermalukan dan bisa membuatnya kembali ke kelompok lama.']] },
    { g: 'telepon', w: 'sari', q: 'Teman sekamar Anda menyimpan panduan merakit bahan berbahaya dan bicara soal "aksi".', o: [
      ['Segera menghubungi aparat dan menjaga keselamatan penghuni lain', 'Ada ancaman nyata. Keselamatan didahulukan.'],
      ['Segera melapor kepada pengelola rumah kos dan meminta mereka menghubungi aparat', 'Cepat, tetapi lewat perantara.'],
      ['Mengajaknya berbicara dari hati ke hati supaya ia mau membatalkan rencananya', 'Cocok untuk gejala awal. Di sini bahayanya sudah nyata.'],
      ['Pindah kamar malam itu juga tanpa menceritakan alasannya kepada siapa pun', 'Orang lain tetap terancam.'],
      ['Merahasiakannya karena ia teman dekat', 'Nyawa orang banyak dipertaruhkan.']] }],
  ringkas: [['amanah', '<b>Dekati</b> tanpa menghakimi'], ['bicara', '<b>Dengar</b> dulu, baru menasihati'], ['keluarga', '<b>Libatkan</b> keluarga dan ahli'], ['telepon', 'Ancaman nyata: <b>hubungi aparat</b>']]
});

X('rad-simbol', 'Simbol negara dan kewarganegaraan', {
  buka: 'Bendera hanya selembar kain? Bukan. Ia <b>lambang perjuangan bersama</b>. Hari ini Anda belajar menjelaskannya dengan tenang.',
  alat: ['bendera', 'Merah Putih'],
  kenali: [['bendera', 'Simbol negara', '<b>Bendera, bahasa, lambang negara, dan lagu kebangsaan</b>: tanda persatuan Indonesia.'], ['orang', 'Kewajiban warga', 'Misalnya <b>menaati hukum dan membayar pajak</b> sesuai ketentuan.'], ['suara', 'Kritik boleh', 'Warga boleh <b>mengkritik pemerintah</b>. Menolak negaranya adalah hal lain.']],
  kunci: ['Tenang', 'Jelaskan', 'Ajak'], kalimat: 'Tetap <b>tenang</b>, <b>jelaskan</b> dengan fakta, lalu <b>ajak</b> ikut serta.',
  lihat: { siapa: 'bima', mood: 'curiga', s: '"Saya tidak mau ikut upacara. Hormat bendera itu menyembah kain."', b: [
    ['Memaksanya hormat sambil merekam untuk dipermalukan', 'Ia melawan dan <b>makin menolak</b>.', 'viral'],
    ['Membiarkannya tidak ikut supaya tidak ribut', 'Tenang, tetapi pemahamannya <b>tetap keliru</b>.', 'jam'],
    ['Mengajaknya bicara: hormat bendera berarti menghargai perjuangan, bukan menyembah', 'Ia mulai paham dan <b>mau berdiskusi</b> lagi.', 'bendera']] },
  tangga: { s: 'Seorang warga menolak membayar pajak karena menganggap negara tidak sah.', p: 'Bedakan orang yang <b>belum paham</b> dan yang mengajak orang lain menolak.', b: [
    ['Menjelaskan guna pajak dan melapor bila ia mengajak orang lain menolak', 'Mendidik sekaligus <b>waspada</b>.'],
    ['Menjelaskan dengan tenang kegunaan pajak bagi layanan di kampungnya', 'Mendidik dan sopan.'],
    ['Memberinya brosur pajak dan memintanya membaca sendiri di rumah', 'Ada informasi, tetapi tanpa dialog.'],
    ['Melewati rumahnya setiap kali ada pendataan supaya tidak berdebat', 'Menghindari tugas.'],
    ['Menyetujuinya agar cepat selesai', 'Membenarkan penolakan terhadap negara.']] },
  coba: [
    { g: 'suara', w: 'dimas', q: 'Teman mengajak golput karena "semua calon sama saja".', o: [
      ['Mengajaknya membandingkan rekam jejak calon dan datang ke TPS bersama', 'Ada informasi dan ajakan nyata.'],
      ['Menjelaskan bahwa suaranya ikut menentukan kebijakan lima tahun ke depan', 'Alasan yang baik, tetapi tanpa ajakan nyata.'],
      ['Mengatakan bahwa Anda tetap akan memilih dan menghargai pendapatnya', 'Sopan, tetapi ia tidak mendapat bahan berpikir.'],
      ['Menghindari pembicaraan politik supaya pertemanan tetap aman dan nyaman', 'Kesempatan berdiskusi dilewatkan.'],
      ['Menyuruhnya memilih calon pilihan Anda dengan imbalan uang', 'Membeli suara melanggar hukum.']] },
    { g: 'bendera', w: 'seno', q: 'Menjelang 17 Agustus, bendera di rumah seorang warga sudah robek dan kusam.', o: [
      ['Memberi tahu dengan sopan dan membantu mencarikan bendera yang layak', 'Bendera terhormat dan warga terbantu.'],
      ['Memberi tahu dengan sopan bahwa bendera yang robek dan kusam tidak layak dikibarkan', 'Informasi benar, disampaikan dengan sopan.'],
      ['Mengumumkan di grup warga supaya semua orang memeriksa bendera masing-masing', 'Mengingatkan semua, tetapi ia belum terbantu.'],
      ['Membiarkannya karena yang penting ia sudah berniat memasang bendera', 'Bendera tetap tidak layak.'],
      ['Menuduhnya tidak cinta tanah air di depan tetangga', 'Mempermalukan tanpa bertanya.']] },
    { g: 'nada', w: 'wulan', q: 'Beberapa siswa menertawakan lagu kebangsaan saat upacara.', o: [
      ['Menghentikannya dengan tenang, menjelaskan maknanya, dan melibatkan mereka memimpin lagu', 'Berhenti, paham, dan dilibatkan.'],
      ['Menghentikannya dengan tenang dan menjelaskan makna lagu itu sesudah upacara', 'Berhenti dan paham.'],
      ['Meminta mereka diam sampai upacara selesai', 'Tertib, tetapi belum paham.'],
      ['Membiarkan mereka karena masih anak-anak', 'Kesempatan mendidik hilang.'],
      ['Menghukum mereka berdiri seharian di lapangan', 'Hukuman berlebihan dan tidak mendidik.']] }],
  ringkas: [['bendera', '<b>Hormati</b> simbol negara'], ['bicara', 'Jelaskan dengan <b>tenang dan fakta</b>'], ['suara', 'Kritik <b>boleh</b>, menolak negara tidak'], ['orang', '<b>Ajak</b> ikut serta']]
});
}
