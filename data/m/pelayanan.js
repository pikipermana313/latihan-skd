/* Materi TKP: Pelayanan Publik (format: lihat assets/belajar.js). Urutan poin disusun berdasarkan penalaran, bukan kunci resmi. */
(function () {
  var T = SKD.mT, U = SKD.mU, K = SKD.mK, M = SKD.bab;

M['pel-keluhan'] = {
  inti: 'Warga yang marah biasanya sedang menyampaikan masalah yang belum selesai. Jawaban terbaik menenangkan orangnya, menyelesaikan masalahnya, lalu memastikan ada kabar lanjutan.',
  isi: [
    ['Yang dinilai', U('Kemampuan menahan emosi.', 'Empati, yaitu memahami perasaan warga tanpa harus membenarkan semua tuduhannya.', 'Kemauan mencari jalan keluar, bukan sekadar meminta maaf.')],
    ['Urutan tindakan', '<ol><li><b>Dengarkan</b> sampai selesai tanpa memotong.</li><li><b>Akui</b> ketidaknyamanannya dan minta maaf.</li><li><b>Periksa</b> faktanya: berkas, waktu, dan petugas yang terlibat.</li><li><b>Selesaikan</b> atau beri tahu langkah dan batas waktunya.</li><li><b>Tindak lanjuti</b> dan catat agar tidak terulang.</li></ol>'],
    ['Beda tiap poin', T('Poin|Ciri tindakan', '5|Empati, solusi, dan tindak lanjut', '4|Empati dan solusi, tetapi belum mencegah masalah terulang', '3|Sopan, tetapi hanya meneruskan ke orang lain', '2|Meminta warga menunggu atau memaklumi', '1|Membalas emosi, menyalahkan, atau mengabaikan')],
    ['Bila tuduhannya tidak benar', '<p>Jangan langsung membantah. Dengarkan dulu, tunjukkan data dengan tenang, lalu tawarkan bantuan untuk masalah aslinya. Membela diri di awal membuat warga merasa tidak didengar.</p>'],
    ['Bila keluhannya viral', '<p>Tanggapi secara terbuka dengan singkat dan sopan, lalu lanjutkan rinciannya lewat kanal resmi karena menyangkut data pribadi. Hasil perbaikannya diumumkan kembali. Meminta unggahan dihapus sebelum masalahnya selesai termasuk pilihan bernilai rendah.</p>'],
    ['Kanal pengaduan', '<p>Selain meja pengaduan instansi, warga dapat memakai <b>SP4N-LAPOR!</b>. Bila pengaduan tentang layanan tidak ditangani, warga dapat melapor ke <b>Ombudsman</b>. Memberi tahu kanal ini menunjukkan keterbukaan, tetapi jangan dipakai untuk menghindari tugas sendiri.</p>'],
    ['Pilihan yang tampak baik', U('"Meminta maaf berkali-kali" tanpa penyelesaian.', '"Memanggil atasan" sebelum mencoba menangani sendiri.', '"Mendahulukan warga yang marah" agar ia cepat tenang. Ini tidak adil bagi yang sabar mengantre.')]
  ],
  hafal: ['Dengarkan → akui → periksa → selesaikan → kabari.', 'Poin 5 selalu memuat penyelesaian dan tindak lanjut.', 'Marah tidak menjadi alasan melompati antrean.', 'Rincian pribadi dibahas di kanal tertutup.'],
  contoh: { q: 'Seorang warga membentak Anda karena suratnya sudah tiga kali tertunda. Ternyata berkasnya terselip di bagian lain. Apa yang Anda lakukan?', a: K('Meminta maaf, mengambil berkasnya saat itu juga, menyelesaikan suratnya, dan mengusulkan pencatatan perpindahan berkas', 'Meminta maaf, mencari berkasnya, dan menyelesaikan suratnya hari itu', 'Meminta maaf dan meneruskan masalahnya kepada bagian yang menyimpan berkas', 'Memintanya datang lagi besok karena berkasnya perlu dicari', 'Menjelaskan bahwa kesalahan ada di bagian lain sehingga ia tidak pantas membentak Anda') + '<p>Poin 5 dan 4 sama-sama menyelesaikan surat. Bedanya, poin 5 juga mencegah berkas terselip lagi.</p>' }
};

M['pel-inklusi'] = {
  inti: 'Layanan yang adil tidak selalu berarti cara yang sama untuk semua orang. Orang yang menghadapi hambatan berhak atas penyesuaian agar mendapat hasil yang setara.',
  isi: [
    ['Istilah dasar', T('Istilah|Arti', 'Kelompok rentan|Antara lain lansia, penyandang disabilitas, ibu hamil, anak, dan korban bencana', 'Inklusif|Semua orang bisa ikut dan terlayani', 'Aksesibilitas|Kemudahan, misalnya bidang landai, loket rendah, dan huruf besar', 'Akomodasi yang layak|Penyesuaian yang diperlukan agar haknya terpenuhi')],
    ['Dasarnya', '<p>Undang-Undang Nomor 25 Tahun 2009 tentang Pelayanan Publik memuat asas <b>fasilitas dan perlakuan khusus bagi kelompok rentan</b>. Jadi, mendahulukan lansia bukan pelanggaran antrean, melainkan bagian dari layanan.</p>'],
    ['Tanya dulu, baru bantu', '<p>Bantuan yang dipaksakan dapat menyinggung. Mulailah dengan "Apa yang bisa saya bantu?" dan berbicaralah langsung kepada orangnya, bukan hanya kepada pendampingnya.</p>'],
    ['Penyesuaian menurut kebutuhan', T('Pemohon|Penyesuaian', 'Tuli|Tulisan, juru bahasa isyarat, wajah menghadap pemohon', 'Netra|Membacakan isi berkas, menawarkan lengan untuk menuntun', 'Pengguna kursi roda|Loket rendah atau dilayani di tempat yang terjangkau', 'Tidak bisa membaca|Dijelaskan lisan dan dibantu mengisi secara pribadi', 'Lansia|Kursi, suara jelas, langkah satu per satu', 'Tinggal jauh atau sakit|Layanan keliling atau jemput bola')],
    ['Beda tiap poin', T('Poin|Ciri tindakan', '5|Membantu sesuai kebutuhan, menjaga martabat, dan memperbaiki layanan untuk pemohon berikutnya', '4|Membantu sampai selesai dengan sopan', '3|Membantu sebagian atau memanggil orang lain', '2|Menyuruhnya kembali bersama pendamping', '1|Menolak atau membuatnya malu')],
    ['Menjaga martabat', U('Bicarakan keterbatasannya dengan suara pelan.', 'Jangan menandatangani atau mengisi tanpa penjelasan dan persetujuannya.', 'Ulangi inti penjelasan untuk memastikan ia paham.')],
    ['Pilihan yang tampak baik', U('Mengerjakan semuanya tanpa menjelaskan. Cepat, tetapi ia tidak tahu apa yang disetujui.', 'Membebaskannya dari persyaratan. Caranya boleh disesuaikan, tetapi syarat hukumnya tetap.')]
  ],
  hafal: ['Adil = sesuai kebutuhan, bukan selalu sama.', 'Tanya dulu sebelum membantu.', 'Bicara langsung kepada pemohon.', 'Caranya disesuaikan, syaratnya tetap.'],
  contoh: { q: 'Seorang pemohon Tuli datang sendiri dan tampak bingung karena nomor antrean hanya dipanggil dengan suara. Apa yang Anda lakukan?', a: K('Berkomunikasi lewat tulisan, memberi tanda saat gilirannya tiba, membantu sampai selesai, dan mengusulkan layar nomor antrean', 'Berkomunikasi lewat tulisan dan memberi tahu saat gilirannya tiba sampai urusannya selesai', 'Meminta satpam memberinya isyarat saat nomornya dipanggil', 'Menyarankan agar lain kali ia datang bersama pendamping', 'Tetap memanggil nomornya seperti biasa karena aturan berlaku sama untuk semua') }
};

M['pel-etika'] = {
  inti: 'Warga bisa meminta jalan pintas: minta didahulukan, menawarkan bingkisan, atau memaksa berkas kurang diterima. Pegang aturannya, hormati orangnya, dan tunjukkan jalan yang sah.',
  isi: [
    ['Tiga bagian jawaban terbaik', '<ol><li><b>Tolak</b> pelanggarannya dengan jelas.</li><li><b>Jelaskan</b> alasannya dengan bahasa yang sopan.</li><li><b>Bantu</b> lewat jalan yang benar.</li></ol><p>Jawaban yang hanya menolak biasanya bernilai 3 atau 4. Jawaban yang menolak sekaligus membantu bernilai 5.</p>'],
    ['Situasi yang sering muncul', T('Situasi|Sikap terbaik', 'Kenalan minta didahulukan|Tetap antre, bantu menyiapkan berkasnya', 'Bingkisan tanda terima kasih|Tolak dengan sopan, laporkan bila telanjur diterima', 'Berkas kurang satu|Jelaskan kekurangannya dan cara melengkapinya', 'Calo menawarkan kerja sama|Tolak, laporkan, dan arahkan warga ke layanan resmi', 'Datang saat loket hampir tutup|Layani bila masih dalam jam layanan. Bila tidak, beri kepastian untuk besok')],
    ['Pemberian dan gratifikasi', '<p>Pemberian yang berhubungan dengan jabatan dan bertentangan dengan tugas harus ditolak. Bila telanjur diterima, misalnya dititipkan tanpa sepengetahuan Anda, laporkan ke KPK atau unit pengendalian gratifikasi paling lambat <b>30 hari kerja</b>.</p>'],
    ['Antrean dan pengecualian yang sah', '<p>Keadaan darurat dan kelompok rentan boleh didahulukan karena ada dasarnya. Kenalan, pejabat, dan orang yang mengaku terburu-buru tidak termasuk. Bila ada pengecualian, jelaskan kepada pengantre lain.</p>'],
    ['Beda tiap poin', T('Poin|Ciri tindakan', '5|Menolak, menjelaskan, membantu lewat jalan sah, dan mencegah terulang', '4|Menolak dan menjelaskan dengan sopan', '3|Menolak tanpa penjelasan atau melempar ke atasan', '2|Melonggarkan sedikit karena kasihan', '1|Menerima imbalan atau melanggar aturan')],
    ['Pilihan yang tampak baik', U('Menerima bingkisan lalu membagikannya kepada rekan. Tetap menerima.', 'Menerima berkas kurang dengan janji disusulkan. Niatnya membantu, tetapi melanggar prosedur.', 'Memarahi pemberi bingkisan. Aturannya benar, caranya tidak.')]
  ],
  hafal: ['Tegas pada aturan, ramah pada orangnya.', 'Tolak + jelaskan + tunjukkan jalan sah.', 'Laporan gratifikasi: 30 hari kerja.', 'Kasihan bukan dasar untuk melanggar prosedur.'],
  contoh: { q: 'Tetangga Anda meminta berkasnya diproses lebih dulu karena akan bepergian besok. Antrean masih panjang. Apa yang Anda lakukan?', a: K('Menjelaskan bahwa urutan berlaku untuk semua, memeriksa kelengkapan berkasnya agar tidak ditolak, dan memberi tahu perkiraan selesainya', 'Menjelaskan dengan sopan bahwa ia perlu mengikuti urutan', 'Memintanya menanyakan sendiri kepada petugas loket', 'Menyelipkan berkasnya di tengah antrean agar tidak terlalu mencolok', 'Memproses berkasnya paling awal karena ia tetangga dekat') }
};

M['pel-sistem'] = {
  inti: 'Saat sistem mati atau aturannya membingungkan, warga tetap berhak dilayani dan mendapat informasi yang jujur. Cari cara sah agar layanan berjalan, lalu benahi penyebabnya.',
  isi: [
    ['Tiga langkah', '<ol><li><b>Layani</b> dengan prosedur cadangan yang sah, misalnya formulir manual.</li><li><b>Informasikan</b> apa yang terjadi, perkiraan pulih, dan pilihan yang tersedia.</li><li><b>Perbaiki</b> penyebabnya dengan melapor dan mengusulkan pencegahan.</li></ol>'],
    ['Istilah dasar', T('Istilah|Arti', 'Standar pelayanan|Tolok ukur layanan: syarat, prosedur, waktu, biaya', 'Maklumat pelayanan|Janji tertulis penyelenggara untuk memenuhi standar', 'SOP|Langkah kerja baku', 'Survei kepuasan masyarakat|Cara mengukur pendapat pengguna layanan', 'Inovasi pelayanan|Cara baru yang membuat layanan lebih baik')],
    ['Situasi yang sering muncul', T('Situasi|Sikap terbaik', 'Aplikasi mati saat antrean penuh|Pakai cara manual, catat, masukkan data setelah pulih', 'Informasi di situs berbeda dengan loket|Layani menurut aturan yang berlaku, lalu perbaiki situsnya', 'Waktu layanan lebih lama daripada standar|Cari titik lambatnya dengan data, usulkan perbaikan', 'Prosedur berbelit|Usulkan penyederhanaan, tetapi tetap ikuti yang berlaku', 'Petugas loket kurang|Bantu sementara dan usulkan pembagian ulang')],
    ['Beda tiap poin', T('Poin|Ciri tindakan', '5|Melayani, menjelaskan, dan memperbaiki akar masalah', '4|Melayani dengan cara cadangan dan menjelaskan', '3|Menjelaskan dan melapor, tetapi layanan berhenti', '2|Menunggu perintah atau menunggu sistem pulih', '1|Menutup layanan atau membiarkan warga tanpa kabar')],
    ['Jujur tentang kendala', '<p>Beri perkiraan yang masuk akal. "Kami kabari pukul 10" lebih baik daripada "sebentar lagi" yang tidak jelas. Bila perkiraannya meleset, kabari lagi.</p>'],
    ['Inisiatif dan wewenang', '<p>Inisiatif dinilai tinggi selama masih dalam wewenang. Mengubah prosedur sendirian tanpa persetujuan bukan inovasi. Jalan yang tepat adalah mengusulkan, menguji dalam skala kecil, lalu menilai hasilnya.</p>'],
    ['Pilihan yang tampak baik', U('Melapor ke tim TI saja. Perlu, tetapi warga di depan loket belum terbantu.', 'Mencatat semua permohonan tanpa memberi tanda terima. Warga tidak punya pegangan.')]
  ],
  hafal: ['Layani, informasikan, perbaiki.', 'Cadangan harus sah dan tercatat.', 'Usulan perbaikan disertai data.', 'Inisiatif tetap di dalam wewenang.'],
  contoh: { q: 'Situs kantor menulis syarat dua dokumen, sedangkan aturan terbaru meminta tiga. Seorang warga datang jauh-jauh membawa dua dokumen. Apa yang Anda lakukan?', a: K('Meminta maaf, membantunya melengkapi dokumen ketiga lewat cara yang sah hari itu, dan meminta situs segera diperbaiki', 'Meminta maaf, menjelaskan aturan terbaru, dan membantunya mencari cara melengkapi dokumen', 'Menjelaskan aturan terbaru dan memintanya kembali bila sudah lengkap', 'Menyarankan agar ia menyampaikan keluhan kepada pengelola situs', 'Menyalahkannya karena tidak menelepon kantor lebih dulu') }
};
})();
