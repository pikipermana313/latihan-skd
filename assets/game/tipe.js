/* Langkah "tipe": inti misi TIU. Tiap tipe soal setara pada satu jenis dijelaskan cara cepatnya, dikerjakan di kertas, lalu dicoba sekali.
 * GM.tipe(id misi, 'nomor istilah yang dipakai', [tipe, ...])
 *   tipe = [nama, ciri, cara cepat, tulisan papan, soal contoh, [baris kertas], soal coba, [benar, salah, salah, salah], [baris kertas]]
 *   misi gambar: tulisan papan diganti { v, vb } (papan contoh, sesudah dijawab) dan tipe[9] = { v, vb } untuk soal coba.
 * Langkah lama (contoh, bersama, otret, pilah, urut, kilat) dikeluarkan dari misi, sehingga alurnya: istilah, semua tipe, jurus, coba sendiri, kartu.
 * Bentuk baris kertas: lihat assets/game/otret.js. Isi: data/g/tipe-*.js, dimuat sesudah data/g/otret.js.
 */
{
const { LANGKAH, panel } = GM, papan = p => typeof p === 'string' ? { v: GM.peraga.T(p, 'y') } : p;
const cara = t => `<p><b>Cirinya.</b> ${t.ciri}</p><div class="kait"><b>Cara cepat</b>${t.cara}</div>`, kertas = b => b.length ? GM.kertas([['', ...b]]) : '';
GM.htmlTipe = t => `${cara(t)}<p><b>Contoh.</b> ${t.soal}</p>${kertas(t.baris)}`;
LANGKAH.tipe = async s => {
  const n = s.tipe.length; GM.lepas();
  await panel({ siapa: GM.pmd(), lebar: 1, judul: `Ada ${n} tipe soal`, html: `<ol class="daftarTipe">${s.tipe.map(t => `<li>${t.nama}</li>`).join('')}</ol><p>Tiap tipe punya cara cepat sendiri. Lihat caranya, lalu coba satu soal.</p>`, tombol: [{ teks: 'Mulai dari tipe 1', utama: 1 }] });
  for (let i = 0; i < n;) {
    const t = s.tipe[i], q = t.coba, kepala = `Tipe ${i + 1} dari ${n}: ${t.nama}`; GM.tampilPeraga(t.papan.vb || t.papan.v);
    if (await panel({ lebar: 1, judul: kepala, html: GM.htmlTipe(t), tombol: [{ teks: 'Coba tipe ini', utama: 1 }, ...(i ? [{ teks: 'Tipe sebelumnya' }] : [])] })) { i--; continue; }
    await GM.tanya(q, `Coba tipe ${i + 1}: ${t.nama}`); i++;
  }
};
GM.tipe = (id, istilah, l) => {
  const m = Object.values(GM.misi).flat().find(x => x.id === id); if (!m) return;
  const k = m.langkah.find(s => s.t === 'kenali'); k.istilah = istilah.split(' ').map(i => k.istilah[i]);
  m.langkah.splice(m.langkah.indexOf(k) + 1, 0, { t: 'tipe', tipe: l.map(([nama, ciri, cr, p, soal, baris, q, o, b, g]) => ({ nama, ciri, cara: cr, papan: papan(p), soal, baris, coba: { ...(g || papan(p)), q: q.replace(/<br>/, '</b><br>') + (q.includes('<br>') ? '<b>' : ''), o, s: `<b>Ingat caranya.</b> ${cr}`, j: g ? g.j || cr : '', ot: b.length ? [['', ...b]] : null } })) });
  const BUANG = ['contoh', 'bersama', 'otret', 'pilah', 'urut', 'kilat']; m.langkah = m.langkah.filter(s => !BUANG.includes(s.t));
  m.batas = l.length > 9 ? [3, 6] : [2, 5];
};
}
