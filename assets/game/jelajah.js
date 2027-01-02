/* Mode jelajah: misi yang sudah berbintang tiga dibuka sebagai ruangan bebas bila pemain memilih "Lihat ruangan". Pemain berjalan sendiri, mendekati benda, lalu mengetuknya.
 * Semua isi misi (istilah, pembahasan, kasus, soal, kartu) dibagi menjadi halaman dan ditautkan ke satu benda yang berkaitan:
 *   1. benda yang memang disebut di data langkah (belajar, pilah, bawa, cari, antar, kenali dengan id benda)
 *   2. GM.taut[id misi] di data/g/jelajah.js (penentuan dengan tangan)
 *   3. selebihnya: benda yang kata-katanya paling cocok (GM.halamanJelajah)
 * Halaman: { r: adegan, id: benda, gambar, judul, html, v: tampilan papan peraga, vb: tampilan sesudahnya, u: urutan }
 */
{
const { panel } = GM; GM.taut = GM.taut || {};
const polos = h => String(h).replace(/<[^>]+>/g, ' ').replace(/&\w+;/g, ' '), daftar = (l, k = 'ul', c = '') => `<${k}${c && ` class="${c}"`}>${l.map(x => `<li>${x}</li>`).join('')}</${k}>`;
const kata = h => { const n = {}; for (const w of polos(h).toLowerCase().match(/[a-z0-9]{3,}/g) || []) if (!UMUM.has(w)) { const k = w.replace(/^(meng|mem|men|ber|per|ter|pen|pem)(?=\w{4})/, '').slice(0, 6); n[k] = 1; } return Object.keys(n); };
const UMUM = new Set('yang dan atau dari untuk pada dengan ini itu tidak bukan adalah sebagai agar oleh satu dua tiga empat lima apa siapa mana karena juga lebih dalam akan bisa harus anda saat kata soal jawaban disebut termasuk seperti jika bila lalu tetapi semua setiap tiap ada orang paling sudah masih belum benar salah contoh nya para hanya kapan berapa mengapa bagaimana'.split(' '));
const poin = (b, atas = 5) => `<ul class="tanggaPoin">${b.map(([t, a], k) => `<li class="${k ? '' : 'pilih'}"><i>${atas - k}</i><div><b>${t}</b><span>${a}</span></div></li>`).join('')}</ul>`;
const jawab = o => { const x = Array.isArray(o) ? o[0] : o; return typeof x === 'object' ? 'lihat gambar pada papan' : x; };
const foto = (f, isi) => f ? `<div class="berfoto">${GM.htmlFoto(f)}<div>${isi}</div></div>` : isi;

/* pecah satu langkah menjadi halaman; id kosong = dicarikan benda; bebas = boleh di ruangan mana pun */
const PECAH = {
  kenali: s => s.istilah.map(([gambar, judul, h, id]) => ({ id, gambar, judul, html: `<p>${h}</p>`, u: 1 })),
  belajar: s => Object.entries(s.benda).map(([id, [gambar, judul, h, f, kait]]) => ({ id, gambar, judul, html: foto(f, GM.isi(h) + (kait ? GM.kait(kait) : '')), u: 0 })),
  aksi: s => [{ gambar: 'jam', judul: s.judul, html: foto(s.foto, `<p>${s.teks || ''}</p><p>${s.sesudah}</p>${s.kait ? GM.kait(s.kait) : ''}`), u: 1 }],
  pilih: s => { const b = s.opsi.find(o => o[1]); return [{ gambar: 'bicara', judul: s.judul || 'Kasus', html: `<p>${s.teks}</p><p><b>Sikap yang tepat:</b> ${b[0]}</p><p>${b[2]}</p><h3>Yang kurang tepat</h3>${daftar(s.opsi.filter(o => !o[1]).map(o => `<b>${o[0]}</b> ${o[2]}`), 'ul', 'alasan')}`, u: 4 }]; },
  bawa: s => Object.entries(s.tempat).map(([id, [, ya, h]]) => ({ id, gambar: ya ? 'amanah' : 'cari', judul: ya ? s.judul : `${s.judul}: bukan di sini`, html: `<p>${s.teks}</p><p>${h}</p>`, u: ya ? 4 : 7 })),
  pilah: s => Object.entries(s.tempat).map(([id, label]) => ({ id, gambar: 'jalur', judul: `${s.judul}: ${label}`, html: daftar(s.butir.filter(q => q[3] === id).map(q => `<b>${q[2]}</b> ${q[4]}`), 'ul', 'alasan'), u: 2 })),
  urut: s => [{ gambar: 'jalur', judul: s.judul, html: `<p>${s.teks}</p>${daftar(s.butir, 'ol')}<p>${s.jelas}</p>`, u: 3 }],
  cocok: s => [{ gambar: 'satu', judul: s.judul, html: `${daftar(s.pasang.map(q => `<b>${q[1]}</b>: ${q[0]}`))}<p>${s.jelas}</p>${s.kecoh ? `<p>${s.kecoh}</p>` : ''}`, u: 3 }],
  cari: s => [{ id: s.di, gambar: 'cari', judul: s.judul, html: `${daftar(s.baris.filter(q => q[1]).map(q => `<b>${q[0]}</b> ${q[2]}`), 'ul', 'alasan')}<h3>Yang sudah benar</h3>${daftar(s.baris.filter(q => !q[1]).map(q => `<b>${q[0]}</b>${q[2] ? ' ' + q[2] : ''}`), 'ul', 'alasan')}<p>${s.jelas}</p>`, u: 3 }],
  antar: s => [{ id: 'pemandu', gambar: 'jalur', judul: s.judul, html: `${daftar(s.tahap.map(t => `<b>${GM.benda()[t[2]].label}</b>: ${t[3]}`), 'ol')}${s.jelas ? `<p>${s.jelas}</p>` : ''}`, u: 1 }, ...s.tahap.map(([gambar, cerita, id, judul, h], i) => ({ id, gambar, judul: `Tahap ${i + 1}: ${judul}`, html: `<p>${cerita}</p><p>${h}</p>`, u: 2 }))],
  materi: s => s.kartu.map(([gambar, judul, h, f, kait]) => ({ gambar, judul, html: foto(f, GM.isi(h) + (kait ? GM.kait(kait) : '')), u: 2, bebas: 1 })),
  bedah: s => [{ gambar: 'cari', judul: 'Bedah soal', html: `<p class="soal">${s.q}</p>${s.p ? daftar(s.p, 'ol', 'nomor') : ''}<p><b>Jawaban: ${s.o[0][0]}</b></p><p>${s.o[0][1]}</p>${GM.kait(s.cara)}<h3>Mengapa yang lain kurang tepat</h3>${daftar(s.o.slice(1).map(o => `<b>${o[0]}</b> ${o[1]}`), 'ul', 'alasan')}`, u: 5, bebas: 1 }],
  kilat: s => s.soal.map(([q, o, alasan, f]) => ({ tanya: 1, judul: q, html: `${f ? foto(f, `<p><b>${q}</b></p><p>${o[0]}. ${alasan}</p>`) : `<p><b>${q}</b><br>${o[0]}. ${alasan}</p>`}`, u: 6, bebas: 1 })),
  jurus: s => [{ gambar: s.ikon, judul: `Jurus: ${s.nama}`, html: `<p><b>Kenali soalnya.</b> ${s.tanda}</p>${GM.kait(s.ingat)}<p class="jebak"><b>Awas jebakan.</b> ${s.jebak}</p>`, u: 2 }],
  contoh: s => { let v; return s.tahap.map(([t, h], i) => { v = t || v; return { judul: `Contoh, langkah ${i + 1} dari ${s.tahap.length}`, html: `${s.soal ? `<p>${s.soal}</p>` : ''}<p class="cara">${h}</p>`, v, u: 1 }; }); },
  bersama: s => s.tahap.map((q, i) => soal(q, `Contoh terpandu ${i + 1} dari ${s.tahap.length}`, s.soal, 1)),
  sendiri: s => s.butir.map((q, i) => soal(q, `Soal dan pembahasan ${i + 1}`, '', 2)),
  tipe: s => s.tipe.flatMap((t, i) => [{ judul: `Tipe ${i + 1}: ${t.nama}`, html: GM.htmlTipe(t), v: t.papan.vb || t.papan.v, u: 1 }, { ...soal(t.coba, `Soal tipe ${i + 1}: ${t.nama}`, '', 1), id: 'hias1' }]),
  otret: s => [{ gambar: 'catat', judul: 'Cara mengotret', html: `<p>${s.soal}</p>${GM.kertas(s.langkah)}`, u: 2 }, { gambar: 'catat', judul: 'Otretan soal kedua', html: `<p>${s.latih.soal}</p>${s.latih.s ? `<p class="bantu"><b>Petunjuk:</b> ${s.latih.s}</p>` : ''}${GM.kertas(s.latih.langkah)}`, u: 2 }],
  lihat: s => [{ gambar: 'bicara', judul: 'Satu kejadian, tiga tindakan', html: `<p>${s.s}</p><ul class="tanggaPoin">${s.b.map(([t, a], i) => `<li class="${i === 2 ? 'pilih' : ''}"><i>${i * 2 + 1}</i><div><b>${t}</b><span>${a}</span></div></li>`).reverse().join('')}</ul>`, u: 1 }],
  tangga: s => [{ gambar: 'nilai', judul: 'Tangga poin', html: `<p>${s.s}</p><p class="bantu"><b>Petunjuk:</b> ${s.p}</p>${poin(s.b)}`, u: 1 }],
  bentur: s => [{ gambar: 'timbang', judul: 'Dua kepentingan berbenturan', html: `<p class="soal">${s.q}</p><div class="dua"><p>${s.dua[0]}</p><p>${s.dua[1]}</p></div>${poin(s.o)}${GM.kait(s.kunci)}`, u: 2 }],
  coba: s => s.butir.map((c, i) => ({ gambar: c.g, judul: `Kasus ${i + 1} dan poinnya`, html: `<p>${c.q}</p>${poin(c.o)}`, u: 1 })),
  kartu: s => s.id.map(i => { const [nama, label, f, gambar, kait] = GM.kartu[i]; return { id: 'pemandu', gambar, judul: `Kartu: ${label} · ${nama}`, html: foto(f, `<p>${kait}</p>`), u: 3 }; })
};
const soal = (q, judul, awal, u) => ({ judul, html: `${awal ? `<p>${awal}</p>` : ''}<p><b>${q.q}</b></p>${q.p ? `<p class="bantu"><b>Petunjuk:</b> ${q.p}</p>` : ''}<p><b>Jawaban: ${jawab(q.o[0])}</b></p><p>${q.j}</p>${q.ot ? GM.kertas(q.ot) : ''}`, v: q.v, vb: q.vb, u });
/* ruang TIU dan TKP isinya seragam, jadi tiap jenis langkah punya benda tetap */
const TETAP = {
  TIU: { kenali: 'papan', jurus: 'papan', tipe: 'hias0', sendiri: 'hias1', kilat: 'papan' },
  TKP: { kenali: 'papan', jurus: 'papan', lihat: 'alat', bentur: 'alat', tangga: 'hias0', coba: 'hias1', kilat: 'papan' }
};
const LABEL = { TIU: { hias0: 'Cara mengerjakan', hias1: 'Soal dan pembahasan' }, TKP: { hias0: 'Tangga poin', hias1: 'Kasus dan poinnya' } };
const jenisRuang = m => m.langkah.some(s => s.t === 'tipe') ? 'TIU' : m.langkah.some(s => s.t === 'coba') ? 'TKP' : '';

/* seluruh halaman misi, sudah berisi r (adegan) dan id (benda). isiRuang(adegan) = { id: label } */
GM.halamanJelajah = (m, isiRuang) => {
  const jr = jenisRuang(m), tetap = TETAP[jr] || {}, taut = Object.entries(GM.taut[m.id] || {}).flatMap(([b, l]) => l.map(a => [a, b])), l = []; let r = m.adegan; const ruang = {}; ruang[r] = isiRuang(r);
  const pesan = [];
  for (const s of m.langkah) {
    if (s.t === 'babak') { r = s.adegan; ruang[r] = ruang[r] || isiRuang(r); continue; }
    if (s.t === 'dialog') { pesan.push(s.teks); continue; } if (!PECAH[s.t]) continue;
    for (const h of PECAH[s.t](s)) l.push({ ...h, r, t: s.t, id: h.id || tetap[s.t] || '' });
  }
  l.push({ r: m.adegan, id: 'pemandu', t: 'pesan', gambar: 'amanah', judul: 'Ringkasan misi', html: `${daftar(m.ringkas.map(x => x[1]))}${pesan.map(p => `<p>${p}</p>`).join('')}`, u: 0 });
  if (m.lewat && GM.lembaga) for (const id in ruang[m.adegan]) { const L = GM.lembaga[id]; if (L) l.push({ r: m.adegan, id, t: 'lembaga', gambar: 'gedung', judul: L.n, html: `<p><b>${L.pasal}</b>. ${L.jenis}.</p>${daftar(L.tugas)}<p><b>Kata kunci soal:</b> ${L.kunci}.</p><p><b>Terhubung dengan:</b> ${L.hubung}</p>`, u: 0 }); }
  /* cocokkan sisanya dengan kata pada benda; kata yang jarang lebih menentukan */
  const calon = {}; for (const a in ruang) for (const id in ruang[a]) calon[a + '/' + id] = { kata: new Set(kata(ruang[a][id])), berat: new Set(kata(ruang[a][id])), n: 0 };
  for (const h of l) { const c = calon[h.r + '/' + h.id]; if (c) { kata(h.judul + ' ' + h.html.replace(/<small>.*?<\/small>|alt="[^"]*"/g, '')).forEach(k => c.kata.add(k)); if (h.t === 'belajar') kata(h.judul).forEach(k => c.berat.add(k)); c.n++; } }
  const jarang = k => { const n = Object.values(calon).filter(c => c.kata.has(k)).length; return n ? 1 / n : 0; };
  for (const h of l) {
    const t = (taut.find(x => h.judul.startsWith(x[0])) || [])[1]; if (t) { [h.r, h.id] = t.includes('/') ? t.split('/') : [h.r, t]; h.c = 'tangan'; continue; } if (h.id) continue;
    const w = kata(h.judul + ' ' + h.html), wj = new Set(kata(h.judul)); let baik = null, skor = -1;
    for (const k in calon) { if (!h.bebas && !k.startsWith(h.r + '/')) continue; const c = calon[k]; let s = 0; for (const x of w) if (c.kata.has(x)) s += jarang(x) * (c.berat.has(x) ? 2.2 : 1) * (wj.has(x) ? 1.6 : 1); s = s / Math.pow(12 + c.kata.size, .45) - c.n * .004; if (s > skor) { skor = s; baik = k; } }
    [h.r, h.id] = baik.split('/'); h.c = skor.toFixed(2); calon[baik].n++;
  }
  /* tanya jawab yang sebenda dijadikan satu halaman */
  const gabung = new Map(), hasil = []; for (const h of l) { if (!h.tanya) { hasil.push(h); continue; } const k = h.r + '/' + h.id; if (!gabung.has(k)) { const g = { ...h, gambar: 'bicara', judul: 'Tanya jawab kilat', html: '', butir: [] }; gabung.set(k, g); hasil.push(g); } const g = gabung.get(k); g.html += h.html; g.butir.push(h.judul); }
  return hasil.map((h, i) => [h, i]).sort((a, b) => a[0].u - b[0].u || a[1] - b[1]).map(x => x[0]);
};

async function baca(label, l, q) {
  let i = l.length > 3 ? -1 : 0; const p = q.g.position, papan = () => { if (!l.some(h => h.v)) return; GM.tutupPeraga(); GM.henti(); const a = GM.anda().g, o = GM.pemandu(), n = GM.info(); a.position.set(q.berdiri[0], 0, q.berdiri[1]); if (o) { o.jalan = 0; o.g.position.set(n.pemandu[0], 0, n.pemandu[1]); } };
  for (;;) {
    if (i < 0) { papan(); GM.sorot(p.x, 1.6, p.z, 8); const k = await panel({ lebar: 1, judul: label, html: `<p>Ada <b>${l.length} bahasan</b> di benda ini.</p>`, tombol: [...l.map(h => ({ teks: h.judul, kelas: 'rapat' })), { teks: 'Kembali menjelajah', utama: 1 }] }); if (k === l.length) break; i = k; continue; }
    const h = l[i], b = []; if (h.v) { GM.tampilPeraga(h.v); if (h.vb) GM.jeda(1300).then(() => { if (l[i] === h && GM.adaPeraga()) GM.tampilPeraga(h.vb); }); } else { papan(); GM.sorot(p.x, 1.6, p.z, 8); }
    if (i < l.length - 1) b.push([{ teks: `Berikutnya: ${l[i + 1].judul}`, utama: 1 }, i + 1]); if (l.length > 3) b.push([{ teks: 'Daftar bahasan', kelas: 'pendek' }, -1]); else if (i) b.push([{ teks: 'Sebelumnya', kelas: 'pendek' }, i - 1]); b.push([{ teks: 'Kembali menjelajah', kelas: 'pendek', utama: i === l.length - 1 }, null]);
    const siapa = h.gambar ? {} : { siapa: GM.pmd() }, k = await panel({ lebar: 1, ...siapa, gambar: h.gambar, judul: h.judul, html: (l.length > 1 ? `<p class="kecilan">${label}: ${i + 1} dari ${l.length}</p>` : '') + h.html, tombol: b.map(x => x[0]) }), t = b[k][1];
    if (t === null) { i = -2; papan(); break; } i = t;
  }
  GM.lepas();
}

/* hasil: 'ulang' bila pemain memilih bermain lagi dengan panduan */
GM.jelajah = async m => {
  const label = r => { GM.pasang(r); return Object.fromEntries(Object.entries(GM.benda()).map(([i, q]) => [i, q.label || ''])); };
  const semua = GM.halamanJelajah(m, label), ruang = [...new Set([m.adegan, ...m.langkah.filter(s => s.t === 'babak').map(s => s.adegan)])].filter(r => semua.some(h => h.r === r)), judulRuang = {}, L = LABEL[jenisRuang(m)] || {}, sudah = new Set();
  for (const s of m.langkah) if (s.t === 'babak' && !judulRuang[s.adegan]) judulRuang[s.adegan] = `${s.tahun}: ${s.judul}`; judulRuang[m.adegan] = 'Ruang utama';
  const beres = x => semua.every(h => h.r !== x || sudah.has(x + '/' + h.id)); let r = m.adegan, baru = 1;
  for (;;) {
    if (baru) { GM.pasang(r); GM.pembuka(); baru = 0; const o = GM.pemandu(); if (o) { const p = o.g.position; o.g.userData.id = 'pemandu'; GM.benda().pemandu = { g: o.g, label: 'Ringkasan misi', tinggi: 3, berdiri: [p.x + .95, p.z + .5] }; } for (const i in L) if (GM.benda()[i]) GM.benda()[i].label = L[i]; }
    const disini = semua.filter(h => h.r === r), id = [...new Set(disini.map(h => h.id))], n = id.filter(i => sudah.has(r + '/' + i)).length;
    const lain = ruang.filter(x => x !== r), waktu = lain.length > 1 && GM.benda().mesin ? [['mesin', GM.benda().mesin.label, 'sudah']] : [], pintu = lain.length > 1 ? ['Pindah ruangan'] : lain.map(x => judulRuang[x]), tombol = [...pintu.map(x => ({ teks: x, kelas: 'pendek' })), { teks: 'Kerjakan ulang misi', kelas: 'pendek' }, { teks: 'Lihat materi', kelas: 'pendek', href: 'index.html#/belajar/' + (m.bab || m.id) }];
    const p = panel({ siapa: GM.pmd(), mood: 'senang', judul: n === id.length ? lain.every(beres) ? 'Semua benda sudah dibuka' : 'Semua benda di sini sudah dibuka' : `Jelajahi ruangan: ${n} dari ${id.length}`, html: `<p>Berjalanlah dengan tuas atau ketuk lantai. Dekati benda bertitik kuning, lalu ketuk namanya.${lain.length ? ` Misi ini punya <b>${ruang.length} ruangan</b>.` : ''}</p>`, tombol });
    const k = await Promise.race([p, GM.bebas([...id.map(i => [i, GM.benda()[i].label, sudah.has(r + '/' + i) ? 'sudah' : '']), ...waktu])]);
    if (typeof k === 'number' || k === 'mesin' && waktu.length) {
      GM.copot(); if (k === pintu.length) return 'ulang'; let j = 0;
      if (lain.length > 1) { j = await panel({ siapa: GM.pmd(), judul: 'Pindah ruangan', html: `<p>Sekarang Anda di <b>${judulRuang[r]}</b>.</p>`, tombol: [...lain.map(x => ({ teks: judulRuang[x] + (beres(x) ? ' (sudah semua)' : ''), kelas: 'rapat' })), { teks: 'Tetap di sini', utama: 1 }] }); if (j === lain.length) continue; }
      GM.bunyi('waktu'); r = lain[j]; baru = 1; continue;
    }
    sudah.add(r + '/' + k); const q = GM.benda()[k]; GM.bunyi('klik'); await GM.hadap(GM.anda(), q.g.position.x, q.g.position.z); if (k === 'pemandu' && GM.pemandu()) GM.hadap(GM.pemandu(), GM.anda().g.position.x, GM.anda().g.position.z);
    await baca(q.label, disini.filter(h => h.id === k), q);
  }
};
}
