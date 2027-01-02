/* Alur game: map besar Kota SKD, daftar misi, dan kemajuan pemain (localStorage 'skd-game').
 * Satu map berisi empat pulau: Kota ASN (TWK), Pulau Lembaga Negara (TWK), Kota Logika (TIU), dan Kota Bijak (TKP).
 * Alamat: game.html (seluruh map), game.html#asn, #logika, #bijak (pulau), game.html#pelayanan (daftar misi), game.html#<id bab> (langsung ke misi).
 */
{
const { $, panel, ketuk, pasang, jalankan, jalan, bintang, ikon, copot } = GM;
const ASN = { nama: 'Kota ASN', bidang: 'TWK', alamat: 'asn', tempat: [
  ['pelayanan', 'Kantor Pelayanan', 'Integritas'], ['museum', 'Museum Kebangsaan', 'Nasionalisme'], ['siaga', 'Pos Siaga', 'Bela Negara'],
  ['konstitusi', 'Gedung Konstitusi', 'Empat Konsensus Kebangsaan (Pilar Negara)'], ['redaksi', 'Kantor Redaksi', 'Bahasa Indonesia']
] };
const LOGIKA = { nama: 'Kota Logika', bidang: 'TIU', alamat: 'logika', tempat: [
  ['bank', 'Bank Angka', 'Berhitung dan Perbandingan', 'Berhitung'], ['stasiun', 'Stasiun Deret', 'Deret Angka'], ['detektif', 'Kantor Detektif', 'Logika dan Verbal'],
  ['pasar', 'Pasar Kota', 'Soal Cerita'], ['galeri', 'Galeri Bentuk', 'Figural']
] };
const BIJAK = { nama: 'Kota Bijak', bidang: 'TKP', alamat: 'bijak', tempat: [
  ['layanan', 'Balai Layanan', 'Pelayanan Publik'], ['kolaborasi', 'Gedung Kolaborasi', 'Jejaring Kerja'], ['digital', 'Pusat Digital', 'Teknologi Informasi dan Komunikasi', 'TIK'],
  ['budaya', 'Balai Budaya', 'Sosial Budaya'], ['dinas', 'Kantor Dinas', 'Profesionalisme'], ['kebangsaan', 'Pos Kebangsaan', 'Anti-radikalisme']
] };
/* tiap gedung menampilkan tugas lembaganya; misinya (kunci 'alur') berjalan melewati beberapa gedung */
const NEGARA = { nama: 'Pulau Lembaga Negara', bidang: 'Lembaga', alamat: 'negara', kunci: ['alur'], tempat: ['mpr', 'dpr', 'dpd', 'presiden', 'bpk', 'kpu', 'ma', 'mk', 'ky'].map(t => [t]) };
const SEMUA = [ASN, NEGARA, LOGIKA, BIJAK], kunci = K => K.kunci || K.tempat.map(x => x[0]), kotaDari = t => SEMUA.find(K => kunci(K).includes(t));
let simpan = { bintang: {} };
try { const s = JSON.parse(localStorage.getItem('skd-game')); if (s && s.bintang) simpan = s; } catch (e) {}
/* kartu = koleksi, ulang = pertanyaan kilat yang belum diingat, babak = titik lanjut misi panjang */
simpan.kartu = simpan.kartu || []; simpan.ulang = simpan.ulang || []; simpan.babak = simpan.babak || {}; GM.simpan = simpan;
const catat = () => { try { localStorage.setItem('skd-game', JSON.stringify(simpan)); } catch (e) {} }; GM.catat = catat;
const dapat = id => simpan.bintang[id] || 0, jml = K => kunci(K).reduce((a, t) => a + (GM.misi[t] || []).reduce((c, m) => c + dapat(m.id), 0), 0);
const pangkat = n => PANGKAT.filter(p => n >= p[0]).pop()[1];
const semuaMisi = () => SEMUA.flatMap(K => kunci(K).flatMap(t => GM.misi[t] || [])), total = () => SEMUA.reduce((a, K) => a + jml(K), 0), penuh = K => kunci(K).reduce((a, t) => a + (GM.misi[t] || []).length * 3, 0);
const PANGKAT = [[0, 'CPNS'], [10, 'Petugas'], [35, 'Petugas Ahli'], [90, 'Koordinator'], [160, 'Kepala Kantor'], [semuaMisi().length * 3, 'Teladan']];
/* misi pertama tiap subtema selalu terbuka */
const buka = (l, i) => i === 0 || l[i].topik !== l[i - 1].topik || dapat(l[i - 1].id) > 0 || dapat(l[i].id) > 0;
const tempatMisi = id => Object.keys(GM.misi).find(t => GM.misi[t].some(m => m.id === id));
function kepala(judul, teks, tujuan) { $('judul').textContent = judul; document.title = judul + ' — Mini Game SKD'; $('balik').textContent = teks; $('balik').href = tujuan; $('maju').innerHTML = ''; }
GM.gantiNilai = n => { $('kanan').replaceChildren(bintang(n, '#4a5b6c')); };

/* map besar dipasang sekali; pindah pulau cukup menggeser kamera */
let diPeta = false;
function peta() { if (diPeta) GM.henti(); else { pasang('peta'); diPeta = true; } const n = total(); $('kanan').innerHTML = `<b>${pangkat(n)}</b><br>${n} bintang`; return n; }
/* gedung tidak berlabel melayang; namanya ada di papan pada gedung (peta.js) */
const labelGedung = SEMUA.flatMap(K => K.tempat.map(([t]) => [t, '', 'gedung']));
/* K kosong = seluruh map. Label pulau tampil hanya saat peta jauh (diatur mesin.js). */
async function kota(K) {
  peta(); const hash = K ? K.alamat : '';
  if (K) { kepala(K.nama, 'Peta', '#'); const [x, z] = GM.pusatKawasan(K.alamat); GM.sorot(x - .3, .6, z + .3, 25, 21); } else { kepala('Kota SKD', 'Beranda', 'index.html#/'); GM.lepas(); }
  document.body.classList.add('peta');   // peta memenuhi layar, tanpa kotak di bawah
  const id = await ketuk([...SEMUA.map(P => [P.alamat, `${P.bidang}\n${jml(P)}/${penuh(P)} bintang`, 'pulau']), ...labelGedung]);
  if (SEMUA.some(P => P.alamat === id)) { if (id === hash) rute(); else location.hash = id; return; }
  const q = GM.benda()[id], p = q.g.position;
  GM.sorot(p.x, 1.6, p.z, 12); if (GM.jarakGedung(id) > 1.4) await jalan(GM.anda(), ...q.berdiri); await GM.hadap(GM.anda(), p.x, p.z);
  if (location.hash.slice(1) === hash) location.hash = id;   // pemain bisa sudah menekan kembali
}
/* berdiri di sisi gedung tempat pemain masuk; kalau datang dari jauh, di depan pintu */
function diGedung(t) { const q = GM.benda()[t], p = q.g.position; if (GM.jarakGedung(t) > 1.4) GM.anda().g.position.set(q.berdiri[0], 0, q.berdiri[1]); GM.sorot(p.x, 1.6, p.z, 11); }
let gedungAkhir = null;
async function lembaga(t) {
  const L = GM.lembaga[t], l = GM.misi.alur; kepala(L.n, NEGARA.bidang, '#' + NEGARA.alamat); peta(); diGedung(t); gedungAkhir = t; const lewat = l.filter(m => m.lewat.includes(t));
  const i = await panel({ lebar: 1, judul: `Tugas ${GM.benda()[t].label}`, html: `<p><b>${L.pasal}</b>. ${L.jenis}.</p><ul>${L.tugas.map(x => `<li>${x}</li>`).join('')}</ul><p><b>Kata kunci soal:</b> ${L.kunci}.</p><p><b>Terhubung dengan:</b> ${L.hubung}</p>`,
    tombol: lewat.map((m, k) => ({ sub: k ? '' : 'Alur yang melewati lembaga ini', teks: m.n, isi: bintang(dapat(m.id)), kelas: 'misi' })) });
  location.hash = lewat[i].id;
}
async function daftar(t) {
  const K = kotaDari(t), T = K.tempat.find(x => x[0] === t), l = GM.misi[t]; kepala(T[1], K.bidang, '#' + K.alamat); peta();
  diGedung(t);
  const i = await panel({ lebar: 1, judul: `Misi ${T[2]}`, html: `<p>Dapatkan minimal satu bintang untuk membuka misi berikutnya.${l.some(m => dapat(m.id) === 3) ? ' Misi <b>berbintang tiga</b> bisa dikerjakan ulang atau dilihat ruangannya.' : ''}</p>`, tombol: l.map((m, k) => ({ sub: m.topik && (!k || l[k - 1].topik !== m.topik) ? m.topik : '', teks: `${k + 1}. ${m.n}`, isi: buka(l, k) ? bintang(dapat(m.id)) : 'Terkunci', mati: !buka(l, k), kelas: 'misi' + (buka(l, k) ? '' : ' tutup') })) });
  location.hash = l[i].id;
}
/* misi berbintang tiga dibuka lagi: 0 = kerjakan ulang, 1 = lihat ruangan */
function pilihan(m) {
  GM.pasang(m.adegan); GM.pembuka();
  return panel({ siapa: GM.pmd(), mood: 'senang', judul: 'Misi ini sudah berbintang tiga', html: '<p>Mau <b>mengerjakan ulang</b> misinya dari awal, atau <b>melihat ruangan</b> dan membaca semua info di dalamnya? Bintang Anda tidak akan berkurang.</p>',
    tombol: [{ teks: 'Kerjakan ulang misi', utama: 1 }, { teks: 'Lihat ruangan', utama: 1 }] });
}
let dipandu = null;   // misi berbintang tiga yang sengaja dimainkan ulang dengan panduan
async function misi(id) {
  const t = tempatMisi(id), l = GM.misi[t], k = l.findIndex(m => m.id === id), m = l[k], lanjut = l[k + 1], K = kotaDari(t); kepala(m.n, 'Keluar', '#' + (m.lewat ? (m.lewat.includes(gedungAkhir) ? gedungAkhir : m.lewat[0]) : t)); diPeta = false;
  if (dapat(id) === 3 && dipandu !== id) { $('balik').textContent = 'Misi'; GM.gantiNilai(3); if (await pilihan(m) === 0 || await GM.jelajah(m) === 'ulang') { dipandu = id; $('balik').textContent = 'Keluar'; } }
  dipandu = null; const n = await jalankan(m), dulu = pangkat(total()); delete simpan.babak[id]; if (n > dapat(id)) simpan.bintang[id] = n; catat(); const kini = pangkat(total());
  $('balik').textContent = 'Misi';
  const p = panel({ lebar: 1, judul: 'Misi selesai', kelas: 'baik', html: `${kini !== dulu ? `<p>Pangkat Anda naik menjadi <b>${kini}</b>.</p>` : ''}<div class="ringkas">${m.ringkas.map(r => `<div><span>${r[1]}</span></div>`).join('')}</div>`,
    tombol: [...(lanjut ? [{ teks: 'Misi berikutnya', utama: 1 }] : [{ teks: 'Kembali ke peta', utama: 1 }]), { teks: 'Lihat materi', href: 'index.html#/belajar/' + (m.bab || id) }, { teks: 'Latihan soal bab ini', href: 'index.html#/latihan/' + (m.bab || id) }, { teks: 'Ulangi misi' }] });
  document.querySelectorAll('.ringkas div').forEach((d, i) => d.prepend(ikon(m.ringkas[i][0]))); document.querySelector('#teks h2').append(' ', bintang(n));
  const i = await p; if (i === 0) location.hash = lanjut ? lanjut.id : K.alamat; else { dipandu = id; rute(); }
}
async function album() { kepala('Kartu', 'Peta', '#'); peta(); await GM.album(); location.hash = ''; }
$('album').onclick = () => { GM.bunyi('klik'); location.hash = 'kartu'; };
function rute() { copot(); GM.tutupTirai(); document.body.classList.remove('peta'); const h = location.hash.slice(1); if (h === 'kartu') album(); else if (tempatMisi(h)) misi(h); else if (GM.lembaga[h]) lembaga(h); else if (GM.misi[h] && h !== 'alur') daftar(h); else kota(SEMUA.find(K => K.alamat === h)); }
addEventListener('hashchange', rute);
/* Tinggi layar yang benar-benar terlihat. Aplikasi terpasang di sebagian HP Android melaporkan tinggi layar penuh,
 * padahal bilah status dan navigasi memakan tempat; bagian bawah panel diberi ruang supaya tombol tidak tertutup. */
function ukur() {
  const v = window.visualViewport, t = Math.min(innerHeight, v && Math.abs(v.scale - 1) < .01 ? v.height : innerHeight), s = document.documentElement.style;
  const penuh = /Android/.test(navigator.userAgent) && matchMedia('(display-mode: standalone)').matches && t >= screen.height - 30;
  s.setProperty('--tinggi', t + 'px'); s.setProperty('--bawah', penuh ? '60px' : '0px');
}
GM.ukur = ukur; ukur(); addEventListener('resize', ukur); addEventListener('pageshow', ukur); if (window.visualViewport) visualViewport.addEventListener('resize', ukur);
GM.mulai();
/* tunggu huruf sebentar supaya tulisan di papan ikut benar */
Promise.race([document.fonts ? document.fonts.load('700 20px "Atkinson Hyperlegible"').catch(() => 0) : 0, new Promise(r => setTimeout(r, 1200))]).then(rute);
}
