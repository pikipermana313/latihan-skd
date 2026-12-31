/* Langkah latihan berpola try out (isi: data/g/faiz-twk.js dan data/g/faiz-tkp.js):
 *   { t: 'materi', kartu: [[ikon, judul, html, id foto atau null, cara ingat], ...] }      materi tambahan, satu layar satu pokok
 *   { t: 'bedah', q, p: [enam pernyataan] atau kosong, o: [[pilihan, alasan], ...] benar di urutan pertama, cara }   satu soal dibedah; salah boleh mencoba lagi
 *   { t: 'bentur', q, dua: [kepentingan, kepentingan], o: [[tindakan, alasan] dari poin 5 turun ke 1], kunci }        dua kepentingan berbenturan, sekali jawab
 * Ketiganya tidak memengaruhi bintang. Hanya untuk latihan, jadi pilihan yang salah selalu diberi alasan.
 */
{
const { panel, LANGKAH } = GM, daftar = p => p ? `<ol class="nomor">${p.map(x => `<li>${x}</li>`).join('')}</ol>` : '';
LANGKAH.materi = async s => {
  GM.lepas(); const n = s.kartu.length;
  for (let i = 0; i < n;) {
    const [ikon, judul, isi, foto, kait] = s.kartu[i], k = await panel({ gambar: ikon, lebar: 1, judul, html: `<p class="kecilan">Tambahan dari try out: ${i + 1} dari ${n}</p><div class="${foto ? 'berfoto' : ''}">${foto ? GM.htmlFoto(foto) : ''}<div>${GM.isi(isi)}${kait ? GM.kait(kait) : ''}</div></div>`, tombol: [{ teks: 'Lanjut', utama: 1 }, ...(i ? [{ teks: 'Kembali' }] : [])] });
    i += k ? -1 : 1;
  }
};
LANGKAH.bedah = async s => {
  GM.lepas(); let sisa = GM.acak(s.o);
  for (;;) {
    const i = await panel({ gambar: 'cari', lebar: 1, judul: 'Bedah soal', html: `<p class="soal">${s.q}</p>${daftar(s.p)}`, tombol: sisa.map(o => ({ teks: o[0], kelas: 'rapat' })) }), o = sisa[i], betul = o === s.o[0];
    GM.bunyi(betul ? 'benar' : 'salah'); if (betul) { GM.percik(GM.anda().g.position, 14); break; } GM.anda().geleng = .8; sisa = sisa.filter(x => x !== o);
    await panel({ lebar: 1, judul: 'Belum tepat', kelas: 'buruk', html: `<p><b>${o[0]}</b></p><p>${o[1]}</p>`, tombol: ['Coba lagi'] });
  }
  await panel({ gambar: 'cari', lebar: 1, judul: 'Mengapa itu jawabannya', kelas: 'baik', html: `<p><b>${s.o[0][0]}</b></p><p>${s.o[0][1]}</p>${GM.kait(s.cara)}<h3>Mengapa yang lain kurang tepat</h3><ul class="alasan">${s.o.slice(1).map(o => `<li><b>${o[0]}</b> ${o[1]}</li>`).join('')}</ul>`, tombol: ['Mengerti'] });
};
LANGKAH.bentur = async s => {
  GM.lepas(); const l = GM.acak(s.o.map(([t, alasan], k) => ({ t, alasan, n: 5 - k })));
  await panel({ gambar: 'timbang', lebar: 1, judul: 'Dua kepentingan berbenturan', html: `<p class="soal">${s.q}</p><div class="dua"><p>${s.dua[0]}</p><p>${s.dua[1]}</p></div><p>Poin 5 menjawab <b>keduanya</b>, masih dalam wewenang Anda.</p>`, tombol: ['Lihat pilihannya'] });
  const q = l[await panel({ gambar: 'timbang', lebar: 1, judul: 'Apa tindakan Anda?', html: `<p class="soal">${s.q}</p>`, tombol: l.map(o => ({ teks: o.t, kelas: 'rapat' })) })];
  GM.bunyi(q.n > 3 ? 'benar' : 'salah'); if (q.n === 5) GM.percik(GM.anda().g.position, 14);
  await panel({ gambar: '#' + q.n, lebar: 1, judul: `Pilihan Anda bernilai ${q.n}`, kelas: q.n > 3 ? 'baik' : q.n < 3 ? 'buruk' : '', html: `<ul class="tanggaPoin">${s.o.map(([t, a], k) => `<li class="${5 - k === q.n ? 'pilih' : ''}"><i>${5 - k}</i><div><b>${t}</b><span>${a}</span></div></li>`).join('')}</ul>${GM.kait(s.kunci)}`, tombol: ['Mengerti'] });
};
/* pasang(id, { materi, bedah, bentur, kilat }): materi dan bedah tepat sebelum kuis kilat; bentur sebelum langkah coba; kilat ditambahkan ke kuis yang sudah ada */
GM.tambahFaiz = (id, q) => {
  const l = Object.values(GM.misi).flat().find(x => x.id === id).langkah, k = l.findIndex(s => s.t === 'kilat'), baru = [];
  l[k].soal.push(...q.kilat);
  if (q.materi) baru.push({ t: 'materi', kartu: q.materi }); if (q.bedah) baru.push({ t: 'bedah', ...q.bedah }); l.splice(k, 0, ...baru);
  if (q.bentur) l.splice(l.findIndex(s => s.t === 'coba'), 0, { t: 'bentur', ...q.bentur });
};
}
