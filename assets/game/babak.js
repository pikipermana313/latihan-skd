/* Langkah misi gaya cerita (dipakai mulai misi Sejarah pergerakan nasional):
 *   { t: 'babak', no, tahun, judul, adegan }        layar pembuka babak dengan tahun berputar, lalu pindah ruangan
 *   { t: 'aksi', nama, judul, teks, sesudah, foto, kait }   animasi info.aksi[nama] milik adegan, lalu penjelasan berfoto
 *   { t: 'kilat', judul, soal: [[tanya, [benar, salah, ...], alasan, id foto], ...] }   kuis kilat; yang salah diulang dan disimpan untuk misi berikutnya
 *   { t: 'kartu', id: [...] }                       kartu koleksi; isi di GM.kartu[id] = [nama, tahun, id foto atau null, ikon, cara ingat, 'TIU' atau 'TKP'; kosong = TWK]
 * Pembantu html: GM.kait('teks') = kotak Cara ingat, GM.htmlFoto(id) = foto dengan sumbernya.
 */
{
const { $, panel, LANGKAH, W } = GM; GM.kartu = GM.kartu || {}; GM.foto = GM.foto || {};
const berkas = id => `gambar/sejarah/${id}.webp`;
/* <p data-f="id foto">teks</p> di isi benda = baris berfoto: foto kecil tepat di samping kalimat yang membahasnya */
GM.isi = h => h.replace(/<p data-f="(\w+)">([^]*?)<\/p>/g, (_, id, t) => { const f = GM.foto[id]; return `<div class="baris"><button type="button" data-foto="${id}" aria-label="Perbesar foto: ${f[0]}"><img src="${berkas(id)}" alt="${f[0]}"></button><p>${t}<small>${f[1]} · ${f[2]}</small></p></div>`; });
GM.kait = t => `<div class="kait"><b>Cara ingat</b>${t}</div>`;
GM.htmlFoto = (id, polos) => { const f = GM.foto[id]; return `<figure class="foto"><button type="button" data-foto="${id}" aria-label="Perbesar foto"><img src="${berkas(id)}" alt="${polos ? 'Foto sejarah' : f[0]}"></button><figcaption>${polos ? '' : f[0]}<small>${f[1]} · ${f[2]}</small></figcaption></figure>`; };

/* foto diperbesar */
const besar = document.createElement('dialog'); besar.id = 'besar'; document.body.append(besar);
document.addEventListener('click', e => { const t = e.target.closest('[data-foto]'); if (!t) return; const id = t.dataset.foto, f = GM.foto[id], polos = t.closest('.tebak'); GM.bunyi('rana'); besar.innerHTML = `<img src="${berkas(id)}" alt=""><p>${polos ? '' : f[0] + '. '}${f[1]}, ${f[2]}. <a href="${f[3]}" target="_blank" rel="noopener">Sumber: Wikimedia Commons</a></p><button type="button">Tutup</button>`; besar.showModal(); });
besar.onclick = e => { if (!e.target.closest('a')) besar.close(); };

/* ---------- Foto di dalam ruangan ---------- */
const pemuat = new THREE.TextureLoader(), { b, tulis } = GM;
function lukis(g, id, y, z, a, t) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(a, t), new THREE.MeshBasicMaterial({ color: '#cdbfa6' })); m.position.set(0, y, z); g.add(m);
  pemuat.load(berkas(id), x => { const r = x.image.width / x.image.height / (a / t); x.minFilter = THREE.LinearFilter; x.generateMipmaps = false; if (r > 1) { x.repeat.x = 1 / r; x.offset.x = (1 - 1 / r) / 2; } else { x.repeat.y = r; x.offset.y = (1 - r) * .8; } m.material.map = x; m.material.color.set('#ffffff'); m.material.needsUpdate = true; });
}
/* di dinding; o.f id foto, o.tegak untuk foto berdiri */
GM.perabot.foto = (g, o) => { const a = o.tegak ? 1.7 : 2.7, t = o.tegak ? 2.1 : 1.95; b(g, '#6d4327', 0, 1.05, -.55, a + .36, t + .36, .14); b(g, W.y, 0, 1.12, -.49, a + .22, t + .22, .1); b(g, '#fff6e4', 0, 1.19, -.44, a + .08, t + .08, .06); lukis(g, o.f, 1.23 + t / 2, -.38, a, t); b(g, W.y, 0, 1.3 + t + .3, -.3, .9, .1, .3); return 3.7; };
/* di atas penyangga kayu */
GM.perabot.bingkai = (g, o) => { const a = o.tegak ? 1.25 : 1.9, t = o.tegak ? 1.6 : 1.4; for (const x of [-.5, .5]) b(g, '#6d4327', x, 0, -.06, .12, 1 + t, .12); b(g, '#6d4327', 0, 0, -.5, .12, 1.5, .12); b(g, W.y, 0, .85, 0, a + .24, t + .24, .1); lukis(g, o.f, .97 + t / 2, .06, a, t); return 1.6 + t; };
GM.perabot.mesinWaktu = g => {
  b(g, '#6d4327', 0, 0, 0, 1.8, .4, 1.3); b(g, W.y, 0, .4, 0, 1.6, .1, 1.1); for (const x of [-.7, .7]) { b(g, '#7d5bb5', x, .5, 0, .22, 1.9, .5); b(g, W.y, x, 2.4, 0, .34, .2, .6); } b(g, '#7d5bb5', 0, 2.4, 0, 1.3, .22, .5);
  b(g, '#24303c', 0, 1, 0, 1.15, 1.2, .2); b(g, '#fff6e4', 0, 1.1, .08, .95, 1, .1); b(g, W.k, 0, 1.58, .15, .07, .4, .04); b(g, W.r, .13, 1.56, .15, .3, .07, .05); b(g, '#5fd0ee', 0, 2.62, 0, .4, .4, .4); return 3.4;
};

/* ---------- Babak ---------- */
let tahunKini = 2026;
GM.tutupTirai = () => document.querySelectorAll('.tirai').forEach(t => t.remove());
LANGKAH.babak = async s => {
  GM.tutupTirai(); const t = document.createElement('div'); t.className = 'tirai'; t.innerHTML = `<div><span>${s.no}</span><strong>${tahunKini}</strong><b>${s.judul}</b></div>`; $('stage').append(t);
  panel({ gambar: 'jam', judul: s.judul, html: `<p>Mesin waktu berputar menuju <b>${s.tahun}</b>…</p>` }); GM.bunyi('waktu'); const dari = tahunKini, angka = t.querySelector('strong');
  await GM.tween(1300, k => { angka.textContent = Math.round(dari + (s.tahun - dari) * (1 - Math.pow(1 - k, 3))); }); tahunKini = s.tahun;
  GM.pasang(s.adegan); GM.pembuka(); await GM.tween(900, () => {}); t.classList.add('buka'); await GM.tween(500, () => {}); t.remove();
};
/* misi panjang bisa dilanjutkan dari babak terakhir */
GM.titikLanjut = async (m, i, salah) => {
  const S = GM.simpan; if (i !== undefined) { if (m.langkah[i].t === 'babak') { S.babak[m.id] = [i, salah]; GM.catat(); } return; }
  const [j, n] = S.babak[m.id] || []; if (!j || !m.langkah[j] || m.langkah[j].t !== 'babak') return [0, 0];
  const p = await panel({ gambar: 'jam', judul: 'Lanjutkan perjalanan?', html: `<p>Terakhir Anda sampai di <b>${m.langkah[j].no}: ${m.langkah[j].judul}</b>.</p>`, tombol: [{ teks: 'Lanjutkan', utama: 1 }, { teks: 'Mulai dari awal' }] }); return p ? [0, 0] : [j, n || 0];
};

LANGKAH.aksi = async s => { panel({ siapa: s.siapa || GM.pmd(), judul: s.judul, html: `<p>${s.teks}</p>` }); await GM.info().aksi[s.nama](); await panel({ siapa: s.siapa || GM.pmd(), mood: 'senang', judul: s.judul, lebar: !!s.foto, html: `<div class="${s.foto ? 'berfoto' : ''}">${s.foto ? GM.htmlFoto(s.foto) : ''}<div><p>${s.sesudah}</p>${s.kait ? GM.kait(s.kait) : ''}</div></div>`, tombol: ['Lanjut'] }); GM.lepas(); };

/* { t: 'jurus', ikon, nama, tanda, ingat, jebak } ciri soal, cara ingat, dan jebakannya; dipakai misi TIU dan TKP sebelum coba sendiri */
LANGKAH.jurus = async s => { GM.lepas(); await panel({ gambar: s.ikon, lebar: 1, judul: `Jurus: ${s.nama}`, html: `<p><b>Kenali soalnya.</b> ${s.tanda}</p>${GM.kait(s.ingat)}<p class="jebak"><b>Awas jebakan.</b> ${s.jebak}</p>`, tombol: ['Mengerti'] }); };

/* ---------- Kuis kilat ---------- */
async function tanya(q, judul) {
  const op = GM.acak(q[1]), foto = q[3], p = panel({ lebar: 1, judul, html: `<div class="${foto ? 'berfoto tebak' : ''}">${foto ? GM.htmlFoto(foto, 1) : ''}<p class="soal">${q[0]}</p></div>`, tombol: op.map(t => ({ teks: t, kelas: 'jawab' })) }), k = await p, betul = op[k] === q[1][0];
  GM.bunyi(betul ? 'benar' : 'salah'); if (betul) GM.percik(GM.anda().g.position, 14); else GM.anda().geleng = .8;
  await panel({ lebar: 1, judul: betul ? 'Tepat' : 'Belum tepat', kelas: betul ? 'baik' : 'buruk', html: `<p>${betul ? '' : `Jawabannya: <b>${q[1][0]}</b>. `}${q[2]}</p>`, tombol: ['Lanjut'] }); return betul;
}
const kunci = q => q[0], semuaSoal = () => Object.values(GM.misi).flat().flatMap(m => m.langkah.filter(s => s.t === 'kilat').flatMap(s => s.soal.map(q => ({ q, m: m.id }))));
const lupa = (q, ya) => { const S = GM.simpan; S.ulang = S.ulang.filter(x => x !== kunci(q)); if (ya) S.ulang.push(kunci(q)); GM.catat(); };
LANGKAH.kilat = async s => {
  GM.lepas(); let tepat = 0; const salah = [], n = s.soal.length;
  await panel({ siapa: GM.pmd(), judul: s.judul || 'Kuis kilat', html: `<p>${s.teks || `Ada <b>${n} pertanyaan</b>. Jawab dari ingatan. Yang belum tepat akan muncul lagi.`}</p>`, tombol: ['Mulai kuis'] });
  for (let i = 0; i < n; i++) { const q = s.soal[i]; if (await tanya(q, `Pertanyaan ${i + 1} dari ${n}`)) { tepat++; lupa(q); } else { salah.push(q); lupa(q, 1); } }
  for (const q of salah) if (await tanya(q, 'Ulangi yang belum tepat')) lupa(q);
  await panel({ siapa: GM.pmd(), mood: 'senang', judul: `${tepat} dari ${n} tepat`, kelas: 'baik', html: `<p>${tepat === n ? 'Semua sudah Anda ingat.' : 'Yang tadi belum tepat sudah diulang. Bila masih keliru, pertanyaannya muncul lagi di awal misi lain.'}</p>`, tombol: ['Lanjut'] });
};
/* paling banyak dua pertanyaan lama di awal misi lain */
GM.ingatLagi = async m => {
  const S = GM.simpan; if (!S.ulang.length) return; const l = semuaSoal().filter(x => x.m !== m.id && S.ulang.includes(kunci(x.q))).slice(0, 2); if (!l.length) return;
  for (const { q } of l) if (await tanya(q, 'Masih ingat?')) lupa(q);
};

/* ---------- Kartu koleksi ---------- */
const muka = (id, ada) => { const [nama, tahun, foto] = GM.kartu[id]; return ada ? `<button type="button" class="kartu" data-kartu="${id}">${foto ? `<img src="${berkas(foto)}" alt="">` : `<i data-ikon="${GM.kartu[id][3]}"></i>`}<b>${tahun}</b><span>${nama}</span></button>` : '<div class="kartu kosong"><b>?</b><span>Belum didapat</span></div>'; };
const isiIkon = () => document.querySelectorAll('i[data-ikon]').forEach(e => e.replaceWith(GM.ikon(e.dataset.ikon)));
document.addEventListener('click', e => { const t = e.target.closest('[data-kartu]'); if (!t) return; const [nama, tahun, foto, , kait] = GM.kartu[t.dataset.kartu], f = GM.foto[foto]; GM.bunyi('kartu'); besar.innerHTML = `${foto ? `<img src="${berkas(foto)}" alt="">` : ''}<h2>${tahun} · ${nama}</h2><p>${kait}</p>${f ? `<p><small>${f[0]}. ${f[1]}, ${f[2]}. <a href="${f[3]}" target="_blank" rel="noopener">Sumber</a></small></p>` : ''}<button type="button">Tutup</button>`; besar.showModal(); });
LANGKAH.kartu = async s => {
  const S = GM.simpan; S.kartu = [...new Set([...S.kartu, ...s.id])]; GM.catat(); GM.bunyi('kartu'); GM.percik(GM.anda().g.position, 40);
  const p = panel({ lebar: 1, judul: 'Kartu koleksi baru', kelas: 'baik', html: `<p>Ketuk kartu untuk melihat cara mengingatnya. Semua kartu tersimpan di <b>Kartu</b> pada peta.</p><div class="rak kocok">${s.id.map(i => muka(i, 1)).join('')}</div>`, tombol: ['Lanjut'] }); isiIkon(); await p;
};
GM.album = () => { const S = GM.simpan, l = Object.keys(GM.kartu), n = l.filter(i => S.kartu.includes(i)).length, p = panel({ lebar: 1, judul: `Kartu koleksi: ${n} dari ${l.length}`, html: `<p>${n ? 'Ketuk kartu untuk mengulang cara mengingatnya.' : 'Selesaikan satu misi untuk mendapat kartu pertama.'}</p>${['TWK', 'TIU', 'TKP'].map(k => { const a = l.filter(i => (GM.kartu[i][5] || 'TWK') === k); return `<h3>${k}: ${a.filter(i => S.kartu.includes(i)).length} dari ${a.length}</h3><div class="rak">${a.map(i => muka(i, S.kartu.includes(i))).join('')}</div>`; }).join('')}`, tombol: ['Kembali ke peta'] }); isiIkon(); return p; };
}
