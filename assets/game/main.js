/* Alur game: peta kota, daftar misi, dan kemajuan pemain (localStorage 'skd-game').
 * Alamat: game.html (peta), game.html#pelayanan (daftar misi), game.html#<id bab> (langsung ke misi).
 */
{
const { $, panel, ketuk, pasang, jalankan, jalan, bintang, ikon, copot } = GM;
const TEMPAT = [
  ['pelayanan', 'Kantor Pelayanan', 'Integritas'], ['museum', 'Museum Kebangsaan', 'Nasionalisme'], ['siaga', 'Pos Siaga', 'Bela Negara'],
  ['konstitusi', 'Gedung Konstitusi', 'Empat Konsensus Kebangsaan (Pilar Negara)'], ['redaksi', 'Kantor Redaksi', 'Bahasa Indonesia']
];
const PANGKAT = [[0, 'CPNS'], [5, 'Petugas'], [12, 'Petugas Ahli'], [30, 'Koordinator'], [50, 'Kepala Kantor'], [72, 'Teladan']];
let simpan = { bintang: {} };
try { const s = JSON.parse(localStorage.getItem('skd-game')); if (s && s.bintang) simpan = s; } catch (e) {}
const catat = () => { try { localStorage.setItem('skd-game', JSON.stringify(simpan)); } catch (e) {} };
const jml = () => Object.values(simpan.bintang).reduce((a, x) => a + x, 0), dapat = id => simpan.bintang[id] || 0;
const pangkat = n => PANGKAT.filter(p => n >= p[0]).pop()[1];
const buka = (l, i) => i === 0 || dapat(l[i - 1].id) > 0 || dapat(l[i].id) > 0;
const tempatMisi = id => Object.keys(GM.misi).find(t => GM.misi[t].some(m => m.id === id));
function kepala(judul, teks, tujuan) { $('judul').textContent = judul; document.title = judul + ' — Game Materi TWK'; $('balik').textContent = teks; $('balik').href = tujuan; $('maju').innerHTML = ''; }
GM.gantiNilai = n => { $('kanan').replaceChildren(bintang(n, '#4a5b6c')); };

async function kota() {
  kepala('Kota ASN', 'Materi', 'index.html#/belajar'); pasang('kota'); const n = jml(); $('kanan').innerHTML = `<b>${pangkat(n)}</b><br>${n} bintang`;
  const naik = PANGKAT.find(p => p[0] > n);
  for (;;) {
    panel({ mood: 'senang', judul: n ? 'Pilih tempat tugas' : 'Selamat datang di Kota ASN', html: `<p>${n ? 'Tiap gedung berisi satu subtema TWK. Ketuk gedung untuk melanjutkan misi.' : 'Tiap gedung berisi misi dari satu subtema TWK. Mulai dari <b>Kantor Pelayanan</b>.'}${naik ? ` Pangkat berikutnya: <b>${naik[1]}</b>, ${naik[0] - n} bintang lagi.` : ''}</p>` });
    const id = await ketuk(TEMPAT.map(([t, nama, topik]) => [t, topik.replace(/.*\((.*)\)/, '$1') + '\n' + nama, GM.misi[t] ? '' : 'kunci'])), T = TEMPAT.find(t => t[0] === id), q = GM.benda()[id], p = q.g.position;
    GM.sorot(p.x, 1.6, p.z, 12); panel({ judul: T[1], html: `<p>Subtema: <b>${T[2]}</b></p><p>Berjalan ke sana…</p>` }); await jalan(GM.anda(), ...q.berdiri); await GM.hadap(GM.anda(), p.x, p.z);
    if (GM.misi[id]) { location.hash = id; return; }
    await panel({ gambar: 'gedung', judul: T[1], html: `<p>Misi <b>${T[2]}</b> segera hadir. Sementara itu, materinya bisa dibaca di halaman Materi.</p>`, tombol: ['Kembali ke peta'] }); GM.lepas();
  }
}
async function daftar(t) {
  const T = TEMPAT.find(x => x[0] === t), l = GM.misi[t]; kepala(T[1], 'Peta', '#'); pasang('kota'); const n = jml(); $('kanan').innerHTML = `<b>${pangkat(n)}</b><br>${n} bintang`;
  const p = GM.benda()[t].g.position; GM.anda().g.position.set(GM.benda()[t].berdiri[0], 0, GM.benda()[t].berdiri[1]); GM.sorot(p.x, 1.6, p.z, 11);
  const i = await panel({ lebar: 1, judul: `Misi ${T[2]}`, html: '<p>Dapatkan minimal satu bintang untuk membuka misi berikutnya.</p>', tombol: l.map((m, k) => ({ teks: `${k + 1}. ${m.n}`, isi: buka(l, k) ? bintang(dapat(m.id)) : 'Terkunci', mati: !buka(l, k), kelas: 'misi' + (buka(l, k) ? '' : ' tutup') })) });
  location.hash = l[i].id;
}
async function misi(id) {
  const t = tempatMisi(id), l = GM.misi[t], k = l.findIndex(m => m.id === id), m = l[k], lanjut = l[k + 1]; kepala(m.n, 'Keluar', '#' + t);
  const n = await jalankan(m), dulu = pangkat(jml()); if (n > dapat(id)) { simpan.bintang[id] = n; catat(); } const kini = pangkat(jml());
  $('balik').textContent = 'Misi';
  const p = panel({ lebar: 1, judul: 'Misi selesai', kelas: 'baik', html: `${kini !== dulu ? `<p>Pangkat Anda naik menjadi <b>${kini}</b>.</p>` : ''}<div class="ringkas">${m.ringkas.map(r => `<div><span>${r[1]}</span></div>`).join('')}</div>`,
    tombol: [...(lanjut ? [{ teks: 'Misi berikutnya', utama: 1 }] : [{ teks: 'Kembali ke peta', utama: 1 }]), { teks: 'Latihan soal bab ini', href: 'index.html#/latihan/' + id }, { teks: 'Ulangi misi' }] });
  document.querySelectorAll('.ringkas div').forEach((d, i) => d.prepend(ikon(m.ringkas[i][0]))); document.querySelector('#teks h2').append(' ', bintang(n));
  const i = await p; if (i === 0) location.hash = lanjut ? lanjut.id : ''; else rute();
}
function rute() { copot(); const h = location.hash.slice(1); if (tempatMisi(h)) misi(h); else if (GM.misi[h]) daftar(h); else kota(); }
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
