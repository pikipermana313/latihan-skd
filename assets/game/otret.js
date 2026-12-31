/* Otretan: cara menghitung di kertas untuk misi hitungan Kota Logika. Isi: data/g/otret.js, dimuat sesudah misi TIU.
 * GM.otret(id misi, { p: 'baris papan (R)', soal, langkah, n, latih: { p, soal, o: [benar, salah...], s: petunjuk, langkah, n }, jawab: [baris untuk tiap soal Coba sendiri] })
 *   langkah = [[judul, baris, baris, ...], ...]; n = nilai huruf (hanya untuk skrip pemeriksa).
 * Bentuk baris ( | = berdampingan ):
 *   'bagi 264 8'  'kali 47 33'  'jumlah 99 111'  'kurang 500 198'   hitungan bersusun, digambar otomatis
 *   'prima 24' atau 'prima 8 12 15'                                 tangga pembagi prima
 *   'deret 3 5 10 ? ; +2 +5'                                        deret dengan selisih di bawahnya
 *   'tabel Nilai & Orang ; 6 & 3'                                   tabel, baris pertama judul
 *   '> catatan'                                                     tulisan kecil
 *   lainnya: rumus. 3/8 dan [6 × 3]/[8] = pecahan, ~264^33~ = dicoret menjadi 33, *210* = jawaban dalam kotak
 */
{
const { LANGKAH, panel, acak } = GM, OT = GM.OTRET = {};
const aman = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'), bil = s => +('' + s).replace(/\./g, ''), ribu = n => ('' + n).replace(/\B(?=(\d{3})+$)/g, '.');
const pecah = (a, b) => `<span class="pc"><span>${a}</span><span>${b}</span></span>`;
const rumus = s => aman(s).replace(/\[([^\]]+)\]\/\[([^\]]+)\]/g, (_, a, b) => pecah(a, b)).replace(/(^|[^\d.>])(\d[\d.]*)\/(\d[\d.]*)/g, (_, x, a, b) => x + pecah(a, b)).replace(/~([^~^]+)(?:\^([^~]+))?~/g, (_, a, b) => `<span class="cr${b ? '' : ' polos'}">${b ? `<i>${b}</i>` : ''}<s>${a}</s></span>`).replace(/\*([^*]+)\*/g, (_, a) => `<b class="jw${a.length > 16 ? ' pj' : ''}">${a}</b>`);
/* kisi: baris = [teks rata kanan, bergaris bawah?]; satu angka satu kotak */
const kisi = (baris, l) => `<table class="ks">${baris.map(([t, g, kiri = 0]) => { const h = [...t.padStart(l, ' ')]; return `<tr>${h.map((c, i) => `<td${g && i >= kiri ? ' class="g"' : ''}>${c === ' ' ? '' : c}</td>`).join('')}</tr>`; }).join('')}</table>`;
const HITUNG = {
  bagi(a, b) {
    const d = '' + bil(a), p = '' + bil(b), k = p.length + 1, l = k + d.length, baris = []; let sisa = 0, hasil = '';
    for (let i = 0; i < d.length; i++) {
      sisa = sisa * 10 + +d[i]; const q = Math.floor(sisa / +p); if (!q && !hasil && i < d.length - 1) continue;
      const kanan = ' '.repeat(d.length - 1 - i); if (hasil && q) baris.push([sisa + kanan]);
      hasil += q; if (q) { const n = '' + q * +p; baris.push(['−' + n + kanan, 1, k + i - Math.max(n.length, ('' + sisa).length) + 1, kanan.length]); } sisa -= q * +p;
    }
    baris.push(['' + sisa]);
    const tr = (t, f) => `<tr>${[...t.padStart(l, ' ')].map((c, i) => `<td class="${f(i)}">${c === ' ' ? '' : c}</td>`).join('')}</tr>`;
    return `<table class="ks">${tr(hasil, i => i >= k ? 'g' : '')}${tr(p + ' ' + d, i => i === k ? 'kr' : '')}${baris.map(([t, g, kiri, kn]) => tr(t, i => g && i >= kiri && i < l - kn ? 'g' : '')).join('')}</table>` + (sisa ? `<p>Hasil ${ribu(hasil)}, sisa ${sisa}</p>` : '');
  },
  kali(a, b) {
    const x = bil(a), y = bil(b), r = [...('' + y)].reverse().map((c, i) => +c ? '' + x * +c + '0'.repeat(i) : '').filter(Boolean), h = '' + x * y, l = Math.max(h.length, ('' + y).length + 2);
    return kisi([['' + x], ['×' + ('' + y).padStart(l - 1, ' '), 1], ...(r.length > 1 ? r.map((t, i) => [i === r.length - 1 ? '+' + t.padStart(l - 1, ' ') : t, i === r.length - 1]) : []), [h]], l);
  },
  jumlah(...u) { const n = u.map(bil), h = '' + n.reduce((a, c) => a + c), l = Math.max(h.length, ...n.map(z => ('' + z).length)) + 1; return kisi([...n.map((z, i) => i === n.length - 1 ? ['+' + ('' + z).padStart(l - 1, ' '), 1] : ['' + z]), [h]], l); },
  kurang(a, b) { const l = ('' + bil(a)).length + 1; return kisi([['' + bil(a)], ['−' + ('' + bil(b)).padStart(l - 1, ' '), 1], ['' + (bil(a) - bil(b))]], l); },
  prima(...u) {
    let n = u.map(bil); const baris = [];
    for (let p = 2; n.some(z => z > 1); p++) while (n.some(z => z % p === 0 && z > 1)) { baris.push([p, ...n]); n = n.map(z => z % p ? z : z / p); }
    return `<table class="pr">${baris.concat([['', ...n]]).map(r => `<tr>${r.map(z => `<td>${z}</td>`).join('')}</tr>`).join('')}</table>`;
  }
};
const deret = s => { const r = s.split(';').map(x => x.trim().split(/\s+/)), n = r[0].length; return `<table class="dr">${r.map((u, i) => `<tr>${i ? `<td colspan="${i}"></td>` : ''}${u.map(z => `<td colspan="2">${i ? `<small>${z.replace(/_/g, ' ')}</small>` : z === '?' ? '<b class="jw">?</b>' : rumus(z)}</td>`).join('')}${n * 2 - i - u.length * 2 > 0 ? `<td colspan="${n * 2 - i - u.length * 2}"></td>` : ''}</tr>`).join('')}</table>`; };
const tabel = s => `<table class="tb">${s.split(';').map((r, i) => `<tr>${r.split('&').map(z => i ? `<td>${rumus(z.trim())}</td>` : `<th>${rumus(z.trim())}</th>`).join('')}</tr>`).join('')}</table>`;
const satu = s => { const [k, ...u] = s.split(' '); return HITUNG[k] ? `<div>${HITUNG[k](...u)}</div>` : k === 'deret' ? deret(s.slice(6)) : k === 'tabel' ? tabel(s.slice(6)) : k === '>' ? `<p class="ct">${s.slice(2)}</p>` : `<p>${rumus(s)}</p>`; };
const baris = s => s.includes(' | ') ? `<div class="dp">${s.split(' | ').map(satu).join('')}</div>` : satu(s);
const kertas = (langkah, n = langkah.length) => `<div class="kertas">${langkah.slice(0, n).map(([j, ...b], i) => `<section${i === n - 1 ? ' class="baru"' : ''}>${j ? `<h3>${i + 1}. ${j}</h3>` : ''}${b.map(baris).join('')}</section>`).join('')}</div>`;
GM.kertas = kertas;

/* gulir ke langkah terbaru, tetapi judulnya tetap terlihat */
const gulir = () => { const p = document.getElementById('panel'), b = p.querySelector('.kertas .baru'); if (b) p.scrollTop += Math.min(b.getBoundingClientRect().top - p.getBoundingClientRect().top - 8, p.scrollHeight); };
const papan = p => GM.tampilPeraga(('' + p).split('|').map((s, i) => GM.peraga.R(s.trim(), { i: 'q' + i })));
async function tunjuk(judul, soal, langkah, akhir) {
  const n = langkah.length;
  for (let i = 0; i < n;) { const t = panel({ lebar: 1, judul: `${judul}: ${i + 1} dari ${n}`, html: `<p>${soal}</p>` + kertas(langkah, i + 1), tombol: [{ teks: i === n - 1 ? akhir : 'Baris berikutnya', utama: 1 }, ...(i ? [{ teks: 'Kembali' }] : [])] }); if (i) gulir(); i += await t ? -1 : 1; }
}
Object.assign(LANGKAH, {
  async otret(s) {
    papan(s.p); await tunjuk('Cara mengotret', s.soal, s.langkah, 'Saya coba di kertas');
    const q = s.latih; papan(q.p);
    for (;;) {
      const l = acak(q.o.map((t, i) => ({ t, benar: !i }))), i = await panel({ lebar: 1, judul: 'Giliran Anda mengotret', html: `<p>${q.soal}</p><p class="bantu">Ambil kertas dan hitung dulu. Buntu? Tekan <b>Lihat otretan</b>.</p>`, tombol: [...l.map(x => ({ teks: x.t, kelas: 'pendek' })), { teks: 'Lihat otretan', utama: 1 }] });
      if (i === l.length) return tunjuk('Otretan', q.soal, q.langkah, 'Saya paham');
      if (l[i].benar) return GM.benar('Cocokkan dengan otretan Anda.' + kertas(q.langkah), 'Lanjut', 1);
      GM.catatSalah(); await GM.keliru(q.s, 'Hitung lagi');
    }
  }
});
GM.otret = (id, o) => {
  OT[id] = o; const x = Object.values(GM.misi).flat().find(m => m.id === id); if (!x) return;
  x.langkah.splice(x.langkah.findIndex(s => s.t === 'bersama') + 1, 0, { t: 'otret', ...o });
  x.langkah.find(s => s.t === 'sendiri').butir.forEach((q, i) => { if (o.jawab[i]) q.ot = [['', ...o.jawab[i]]]; });
};
}
