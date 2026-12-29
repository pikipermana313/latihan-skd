/* Alur game: map besar Kota SKD, daftar misi, dan kemajuan pemain (localStorage 'skd-game').
 * Satu map berisi tiga pulau: Kota ASN (TWK), Kota Logika (TIU), dan Kota Bijak (TKP).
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
const SEMUA = [ASN, LOGIKA, BIJAK], kotaDari = t => SEMUA.find(K => K.tempat.some(x => x[0] === t));
let simpan = { bintang: {} };
try { const s = JSON.parse(localStorage.getItem('skd-game')); if (s && s.bintang) simpan = s; } catch (e) {}
const catat = () => { try { localStorage.setItem('skd-game', JSON.stringify(simpan)); } catch (e) {} };
const dapat = id => simpan.bintang[id] || 0, jml = K => K.tempat.reduce((a, [t]) => a + (GM.misi[t] || []).reduce((c, m) => c + dapat(m.id), 0), 0);
const pangkat = n => PANGKAT.filter(p => n >= p[0]).pop()[1];
const semuaMisi = () => SEMUA.flatMap(K => K.tempat.flatMap(([t]) => GM.misi[t] || [])), total = () => SEMUA.reduce((a, K) => a + jml(K), 0), penuh = K => K.tempat.reduce((a, [t]) => a + (GM.misi[t] || []).length * 3, 0);
const PANGKAT = [[0, 'CPNS'], [10, 'Petugas'], [35, 'Petugas Ahli'], [90, 'Koordinator'], [160, 'Kepala Kantor'], [semuaMisi().length * 3, 'Teladan']];
/* misi pertama tiap subtema selalu terbuka */
const buka = (l, i) => i === 0 || l[i].topik !== l[i - 1].topik || dapat(l[i - 1].id) > 0 || dapat(l[i].id) > 0;
const tempatMisi = id => Object.keys(GM.misi).find(t => GM.misi[t].some(m => m.id === id));
function kepala(judul, teks, tujuan) { $('judul').textContent = judul; document.title = judul + ' — Mini Game SKD'; $('balik').textContent = teks; $('balik').href = tujuan; $('maju').innerHTML = ''; }
GM.gantiNilai = n => { $('kanan').replaceChildren(bintang(n, '#4a5b6c')); };

/* map besar dipasang sekali; pindah pulau cukup menggeser kamera */
let diPeta = false;
function peta() { if (diPeta) GM.henti(); else { pasang('peta'); diPeta = true; } const n = total(); $('kanan').innerHTML = `<b>${pangkat(n)}</b><br>${n} bintang`; return n; }
const tab = K => SEMUA.map(x => ({ teks: x.bidang, href: '#' + x.alamat, kelas: 'pendek tiga' + (x === K ? ' pilih' : '') }));
const labelGedung = SEMUA.flatMap(K => K.tempat.map(([t, nama, topik, pendek]) => [t, (pendek || topik.replace(/.*\((.*)\)/, '$1')) + '\n' + nama]));
/* K kosong = seluruh map. Label pulau tampil saat peta jauh, label gedung saat peta dekat (diatur mesin.js). */
async function kota(K) {
  const n = peta(), naik = PANGKAT.find(p => p[0] > n), hash = K ? K.alamat : '';
  if (K) { kepala(K.nama, 'Peta', '#'); const [x, z] = GM.pusatKawasan(K.alamat); GM.sorot(x - .3, .6, z + .3, 25, 21); } else { kepala('Kota SKD', 'Beranda', 'index.html#/'); GM.lepas(); }
  panel(K ? { mood: 'senang', judul: `Pulau ${K.bidang}`, tombol: tab(K), html: `<p>Berjalanlah ke gedung dengan lingkaran merah, atau ketuk gedungnya. Bintang di pulau ini: <b>${jml(K)} dari ${penuh(K)}</b>.</p>` }
    : { mood: 'senang', judul: n ? 'Pilih pulau' : 'Selamat datang di Kota SKD', tombol: tab(), html: `<p>Geser lingkaran merah untuk berjalan, atau ketuk pulau yang dituju. Geser laut untuk memindahkan peta, cubit untuk zoom.${naik ? ` Pangkat berikutnya: <b>${naik[1]}</b>, ${naik[0] - n} bintang lagi.` : ''}</p>` });
  const id = await ketuk([...SEMUA.map(P => [P.alamat, `${P.bidang}\n${jml(P)}/${penuh(P)} bintang`, 'pulau']), ...labelGedung]);
  if (SEMUA.some(P => P.alamat === id)) { if (id === hash) rute(); else location.hash = id; return; }
  const T = kotaDari(id).tempat.find(t => t[0] === id), q = GM.benda()[id], p = q.g.position;
  GM.sorot(p.x, 1.6, p.z, 12); panel({ judul: T[1], html: `<p>Subtema: <b>${T[2]}</b></p><p>Berjalan ke sana…</p>` }); await jalan(GM.anda(), ...q.berdiri); await GM.hadap(GM.anda(), p.x, p.z);
  if (location.hash.slice(1) === hash) location.hash = id;   // pemain bisa sudah menekan kembali
}
async function daftar(t) {
  const K = kotaDari(t), T = K.tempat.find(x => x[0] === t), l = GM.misi[t]; kepala(T[1], K.bidang, '#' + K.alamat); peta();
  const q = GM.benda()[t], p = q.g.position; GM.anda().g.position.set(q.berdiri[0], 0, q.berdiri[1]); GM.sorot(p.x, 1.6, p.z, 11);
  const i = await panel({ lebar: 1, judul: `Misi ${T[2]}`, html: '<p>Dapatkan minimal satu bintang untuk membuka misi berikutnya.</p>', tombol: l.map((m, k) => ({ sub: m.topik && (!k || l[k - 1].topik !== m.topik) ? m.topik : '', teks: `${k + 1}. ${m.n}`, isi: buka(l, k) ? bintang(dapat(m.id)) : 'Terkunci', mati: !buka(l, k), kelas: 'misi' + (buka(l, k) ? '' : ' tutup') })) });
  location.hash = l[i].id;
}
async function misi(id) {
  const t = tempatMisi(id), l = GM.misi[t], k = l.findIndex(m => m.id === id), m = l[k], lanjut = l[k + 1], K = kotaDari(t); kepala(m.n, 'Keluar', '#' + t); diPeta = false;
  const n = await jalankan(m), dulu = pangkat(total()); if (n > dapat(id)) { simpan.bintang[id] = n; catat(); } const kini = pangkat(total());
  $('balik').textContent = 'Misi';
  const p = panel({ lebar: 1, judul: 'Misi selesai', kelas: 'baik', html: `${kini !== dulu ? `<p>Pangkat Anda naik menjadi <b>${kini}</b>.</p>` : ''}<div class="ringkas">${m.ringkas.map(r => `<div><span>${r[1]}</span></div>`).join('')}</div>`,
    tombol: [...(lanjut ? [{ teks: 'Misi berikutnya', utama: 1 }] : [{ teks: 'Kembali ke peta', utama: 1 }]), { teks: 'Latihan soal bab ini', href: 'index.html#/latihan/' + id }, { teks: 'Ulangi misi' }] });
  document.querySelectorAll('.ringkas div').forEach((d, i) => d.prepend(ikon(m.ringkas[i][0]))); document.querySelector('#teks h2').append(' ', bintang(n));
  const i = await p; if (i === 0) location.hash = lanjut ? lanjut.id : K.alamat; else rute();
}
function rute() { copot(); const h = location.hash.slice(1); if (tempatMisi(h)) misi(h); else if (GM.misi[h]) daftar(h); else kota(SEMUA.find(K => K.alamat === h)); }
/* tombol pulau yang sedang dibuka mengembalikan pandangan ke pulau itu */
addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); rute(); } });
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
