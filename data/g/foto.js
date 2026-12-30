/* Foto asli untuk misi TWK, semuanya domain publik atau CC0 dari Wikimedia Commons.
 * Dipakai Mini Game (GM.foto) dan halaman Materi (SKD.foto, lewat SKD.mG).
 * foto[id] = [keterangan, pembuat atau koleksi, lisensi, halaman sumber]; berkas: gambar/sejarah/<id>.webp
 */
{
const C = 'https://commons.wikimedia.org/wiki/File:', P = 'domain publik';
(typeof GM === 'undefined' ? SKD : GM).foto = {
  diponegoro: ['Penangkapan Pangeran Diponegoro (1830), lukisan tahun 1857', 'Lukisan Raden Saleh', P, C + 'Raden_Saleh_-_Diponegoro_arrest.jpg'],
  stovia: ['Pelajar STOVIA, sekolah dokter di Batavia', 'Koleksi Tropenmuseum', P, C + 'COLLECTIE_TROPENMUSEUM_Leerlingen_van_de_School_tot_Opleiding_van_Indische_Artsen_(STOVIA)_Doctor_Jawa_TMnr_60047128.jpg'],
  soetomo: ['Dr. Soetomo, pendiri Boedi Oetomo', 'Arsip Nasional RI', P, C + 'Soetomo,_ANRI.jpg'],
  serangkai: ['Tiga Serangkai: Douwes Dekker, Tjipto Mangoenkoesoemo, dan Soewardi Soerjaningrat', '20 Mei Pelopor 17 Agustus', P, C + 'Douwes_Dekker,_Tjipto_Mangunkusumo,_and_Suryadi_Suryaningrat_(Ki_Hadjar_Dewantoro),_20_Mei_Pelopor_17_Agustus,_p11.jpg'],
  pppi: ['Perhimpunan Pelajar-Pelajar Indonesia (PPPI), penggagas Kongres Pemuda II', 'Museum Sumpah Pemuda', P, C + 'MuseumSumpahPemuda-20-PerhimpunanPelajarPelajarIndonesia.jpg'],
  bpupki: ['Sidang BPUPKI, 1945', 'Arsip Nasional RI', P, C + 'Sidang_BPUPKI_-_1.jpg'],
  proklamasi: ['Soekarno membacakan proklamasi, 17 Agustus 1945', 'Foto Frans Mendur', P, C + 'Indonesia_declaration_of_independence_17_August_1945.jpg'],
  bendera: ['Pengibaran Merah Putih, 17 Agustus 1945', 'Foto Frans Mendur', P, C + 'Indonesian_flag_raised_17_August_1945.jpg'],
  surabaya: ['Bung Tomo, pengobar semangat rakyat Surabaya', 'Foto Alex Mendur', P, C + 'Bung_Tomo.jpg'],
  linggarjati: ['Soekarno (kiri) dan Hatta (kanan) makan bersama peserta perundingan Linggarjati, November 1946', 'Foto Anefo', 'CC0', C + 'Overeenkomst_van_Linggadjati._Deelnemers_aan_de_conferentie_Ir._Soekarno_,_Prof.,_Bestanddeelnr_901-9574.jpg'],
  renville: ['Perundingan di atas kapal USS Renville', 'Kementerian Penerangan RI', P, C + 'Renville_negotiations.jpg'],
  kmb: ['Hatta menandatangani hasil Konferensi Meja Bundar, Den Haag, 2 November 1949', 'Foto Daan Noske, Anefo', 'CC0', C + 'Ronde_Tafel_Conferentie_,_slotzitting_in_Ridderzaal,_Hatta_tekent,_Bestanddeelnr_903-6874.jpg'],
  djuanda: ['Ir. H. Djuanda Kartawidjaja', 'Fotografer tidak diketahui', P, C + 'Djuanda_Kartawidjaja_1962.jpg'],
  supratman: ['W.R. Supratman pada perangko tahun 1997', 'Pos Indonesia', P, C + 'Wage_Rudolf_Supratman_1997_Indonesia_stamp.jpg'],
  garuda: ['Poster Garuda Pancasila dengan lambang kelima sila', 'Pemerintah Indonesia', P, C + 'Garuda_Pancasila_Poster_(color).jpg'],
  bandung: ['Sidang pleno Konferensi Asia Afrika di Bandung, 1955', 'Kementerian Luar Negeri RI', P, C + 'Plenary_session_during_the_Bandung_Conference.png'],
  adammalik: ['Adam Malik, wakil Indonesia saat ASEAN didirikan', 'Departemen Penerangan RI', P, C + 'Adam_Malik_Deppen.jpg'],
  hatta: ['Mohammad Hatta, sekitar 1954', 'Pekan Buku Indonesia 1954', P, C + 'Mohammad_Hatta,_Pekan_Buku_Indonesia_1954,_p242.jpg'],
  hoegeng: ['Hoegeng Imam Santoso, Kapolri 1968–1971', 'Polri', P, C + 'Chief_Police_Hoegeng_Iman_Santoso.jpg'],
  natsir: ['Mohammad Natsir, sekitar 1954', 'Kementerian Penerangan RI', P, C + 'Mohammad_Natsir,_Kepartaian_di_Indonesia_(1954),_p442.jpg'],
  pancasila: ['Soekarno berpidato tentang Pancasila, 1 Juni 1945', 'Majalah Bina Pantjasila, 1966', P, C + 'Pidato_Pertama_Ir_Soekarno_Mengenai_Pancasila_pada_1_Juni_1945.png'],
  piagam: ['Naskah Piagam Jakarta, 22 Juni 1945, yang menjadi dasar Pembukaan UUD 1945', 'Arsip Nasional RI', P, C + 'Naskah_Asli_Piagam_Jakarta.jpg'],
  ngurahrai: ['I Gusti Ngurah Rai (lukisan)', 'Direktorat Kepahlawanan RI', P, C + 'Gusti_ngurah_rai.jpg'],
  dekrit: ['Pembacaan Dekrit Presiden, 5 Juli 1959', 'Diunggah Davidelit', P, C + '1959_Sukarno%27s_Presidential_Decree.jpg'],
  yogya: ['Pusat kota Yogyakarta saat diserang Belanda, 19 Desember 1948', 'Nationaal Archief', 'CC0', C + 'Centrum_Djokjakarta._Brandende_auto,_gecamoufleerd_met_takken._Op_de_voorgrond_,_Bestanddeelnr_5136.jpg'],
  pemilu: ['Papan gambar partai menjelang pemilu 1955', 'Departemen Penerangan RI', P, C + '1955_Indonesian_Election_Posters.png'],
  konstituante: ['Pembukaan sidang Konstituante, lembaga yang dulu bertugas menyusun UUD baru', 'Simorangkir dan Mang Reng Say, 1958', P, C + 'ConstitutionalAssemblyOpening.jpg']
};
}
