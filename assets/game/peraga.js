/* Papan peraga 3D untuk misi hitungan, logika, dan gambar (Kota Logika).
 * Isi papan ditulis sebagai blok: { a: lebar, t: tinggi, isi: [butir] }. Satu tampilan = satu blok atau larik blok yang ditumpuk dari atas.
 * Butir yang sama di tampilan berikutnya tetap di tempat atau bergeser; butir baru muncul membesar.
 * Kata dipisah spasi, garis bawah = spasi, tanda | = baris baru, awalan huruf = warna: 'y:12' ubin kuning, 'r:?' ubin merah.
 *   R('12 + y:8 = ?')                      baris ubin dan tanda hitung
 *   T('teks bebas', 'b')                   satu ubin tulisan
 *   D('2 5 11 ?', { b: '+3 +6 +9', bb: '+3 +3' })   deret (gerbong); { atas, bawah } untuk dua deret berselang; titik = tanpa panah
 *   TB(['A|B', '1|2'], { h: 1 })           tabel (h = baris judul, k = kolom judul, sel '.' = tanpa ubin)
 *   B('Ani:5 y:Budi:8', { s: ' kg' })      diagram batang
 *   O('b:Ani r:Budi ?', { n: 1 })          deretan orang, bernomor
 *   L([[nama, warna, x, y, jari-jari, geser label x, y]], [[teks, warna, x, y]])   lingkaran himpunan
 *   VN(nama1, nama2, { a, ab, b, l })      dua lingkaran beririsan
 *   JL({ m: [[warna, nama, posisi 0-1, arah]], t: [[posisi, teks]], k: 'jarak' })   jalan
 *   GL([[isi 0-1, warna, atas, bawah]])    gelas
 *   BG([{ j: 'kotak|segitiga|lingkaran', a, t, c, bawah, kiri, isi, petak }])       bangun datar
 *   IK('apel:Apel uang:Uang')              ikon bernama
 *   GS([sel, ..., null]), GA([a, b, c, null]), G9([9 sel])   gambar figural; format sel sama dengan assets/figural.js
 *   SP(blok, blok)                         berdampingan
 * Langkah misi: contoh, bersama, sendiri. Di daftar opsi (o), jawaban benar selalu ditulis pertama; urutannya diacak saat tampil.
 */
{
const { b, W, LANGKAH, panel, acak, tween } = GM, P = GM.peraga = {}, SDT = .74, MIRING = .34, HURUF = '"Atkinson Hyperlegible",Arial,sans-serif';
const C = { ...W, m: '#ffd5cd', h: '#c9ecd3', u: '#dfe6f3', c: '#fff6e4', B: '#cdeefb' }, PUTIH = 'rkgbpoSG';
const tinta = c => PUTIH.includes(c) ? '#ffffff' : W.k;
const OP = '+ − × ÷ : = → ← ↔ ↓ ↑ < > ≠ … ( ) ≈ atau dan bukan √ ∨ ∧ dari , ;'.split(' ');
const urai = s => { const m = /^([a-zA-Z]):(.+)$/.exec(s), c = m && C[m[1]] ? m[1] : ''; return [(c ? m[2] : s).replace(/_/g, ' '), c]; };
const pjg = s => Math.max(...('' + s).split('|').map(x => x.length));
const blok = (isi, a, t) => ({ isi, a, t });
const skala = (q, k) => blok(q.isi.map(i => ({ ...i, x: i.x * k, y: i.y * k, k: (i.k || 1) * k })), q.a * k, q.t * k);

/* ---------- Penyusun blok ---------- */
P.T = (s, c = 'w', a) => { const n = s.split('|').length, t = .35 + n * .5; a = a || pjg(s) * .29 + .6; return blok([{ j: 'ubin', i: 't' + s, x: 0, y: 0, a, t, s, c }], a, t); };
P.R = (s, o = {}) => {
  let x = 0; const isi = s.split(' ').map((z, n) => { const [q, c] = urai(z), op = !c && OP.includes(q), baris = q.split('|').length, a = op ? Math.max(.6, pjg(q) * .34 + .2) : Math.max(1, /^\d+\/\d+$/.test(q) ? 1 : pjg(q) * .36 + .45), t = op ? .9 : o.t || Math.max(1, baris * .5 + .35); const r = { j: op ? 'teks' : 'ubin', i: (o.i || 'r') + n, x: x + a / 2, y: 0, a, t, s: q, c: c || (q === '?' ? 'r' : 'w') }; x += a + .14; return r; });
  x -= .14; isi.forEach(i => i.x -= x / 2); return blok(isi, x, Math.max(...isi.map(i => i.t)));
};
P.D = (s, o = {}) => {
  const n = s.split(' ').map(urai), a = Math.max(1, ...n.map(z => pjg(z[0]) * .32 + .4)), g = a + .4, w = n.length * g - .4, X = i => -w / 2 + a / 2 + i * g, isi = []; let atas = .5, bawah = -.5;
  n.forEach(([q, c], i) => isi.push({ j: 'ubin', i: 'd' + i, x: X(i), y: 0, a, t: 1, s: q, c: c || (q === '?' ? 'r' : 'w') }));
  const busur = (d, lompat, y, naik, dari, c, nm) => (d || '').split(' ').forEach((q, i) => { if (!q || q === '.') return; const m = (X(dari + i * lompat.langkah) + X(dari + i * lompat.langkah + lompat.jauh)) / 2; isi.push({ j: 'busur', i: nm + i, x: m, y, a: g * lompat.jauh - .3, t: .95, s: q.replace(/_/g, ' '), c, naik }); });
  if (o.b) { busur(o.b, { langkah: 1, jauh: 1 }, .5, 1, 0, 'b', 'p'); atas = 1.5; }
  if (o.bb) { (o.bb).split(' ').forEach((q, i) => q !== '.' && isi.push({ j: 'busur', i: 'q' + i, x: X(i + 1), y: 1.5, a: g - .3, t: .95, s: q, c: 'p', naik: 1 })); atas = 2.5; }
  if (o.atas) { busur(o.atas, { langkah: 2, jauh: 2 }, .5, 1, 0, 'b', 'p'); atas = 1.5; }
  if (o.bawah) { busur(o.bawah, { langkah: 2, jauh: 2 }, -.5, -1, 1, 'g', 'q'); bawah = -1.5; }
  else if (!o.polos) { n.forEach((_, i) => { isi.push({ j: 'roda', i: 'o' + i, x: X(i), y: -.62, a, t: .24 }); if (i) isi.push({ j: 'roda', i: 's' + i, x: X(i) - g / 2, y: -.3, a: .4, t: .1, s: 1 }); }); bawah = -.74; }
  const m = (atas + bawah) / 2; isi.forEach(i => i.y -= m); return blok(isi, w, atas - bawah);
};
P.TB = (rows, o = {}) => {
  const d = rows.map(r => r.split('|').map(urai)), k = d[0].length, l = [...Array(k)].map((_, i) => Math.max(.95, ...d.map(r => r[i][0].length * .31 + .45))), w = l.reduce((a, x) => a + x + .08, -.08), u = .9, t = d.length * u - .08, isi = [];
  d.forEach((r, y) => { let x = -w / 2; r.forEach(([s, c], i) => { if (s !== '.') isi.push({ j: 'ubin', i: `c${y}-${i}`, x: x + l[i] / 2, y: t / 2 - .41 - y * u, a: l[i], t: .82, s, c: c || (o.h && !y ? 'k' : s === '?' ? 'r' : o.k && !i ? 'u' : 'w') }); x += l[i] + .08; }); });
  return blok(isi, w, t);
};
P.B = (s, o = {}) => {
  const d = s.split(' ').map(z => { const [q, c] = urai(z), [n, v] = q.split(':'); return [n, +v, c || 'b']; }), maks = o.maks || Math.max(...d.map(x => x[1])), a = Math.max(.9, ...d.map(x => pjg(x[0]) * .27 + .35)), g = a + .25, w = d.length * g - .25, tt = o.t || 2.4, isi = [];
  d.forEach(([n, v, c], i) => { const x = -w / 2 + a / 2 + i * g, t = Math.max(.12, v / maks * tt), y = -tt / 2; isi.push({ j: 'ubin', i: 'b' + i, x, y: y + t / 2, a: a * .72, t, s: '', c }, { j: 'teks', i: 'v' + i, x, y: y + t + .3, a: g, t: .5, s: o.v ? o.v.split(' ')[i].replace(/_/g, ' ') : ('' + v).replace('.', ',') + (o.s || '') }, { j: 'ubin', i: 'n' + i, x, y: y - .38, a, t: .55, s: n, c: 'w' }); });
  isi.forEach(i => i.y += .05); return blok(isi, w, tt + 1.3);
};
P.O = (s, o = {}) => {
  const d = s.split(' ').map(urai), a = Math.max(1, ...d.map(x => pjg(x[0]) * .27 + .3)), g = a + .16, w = d.length * g - .16, isi = [];
  d.forEach(([q, c], i) => { const x = -w / 2 + a / 2 + i * g; if (q === '?' || q === '.') isi.push({ j: 'ubin', i: 'k' + i, x, y: .25, a: a * .8, t: 1.2, s: q === '?' ? '?' : '', c: q === '?' ? 'r' : 'u' }); else isi.push({ j: 'orang', i: 'o' + q, x, y: .25, a, t: 1.5, s: q, c: c || 'b' }); if (o.n) isi.push({ j: 'ubin', i: 'n' + i, x, y: -1.05, a: a * .9, t: .5, s: Array.isArray(o.n) ? o.n[i] : '' + (i + 1), c: 'k' }); });
  return blok(isi, w, o.n ? 2.7 : 2.2);
};
P.L = (ling, titik = []) => {
  const x0 = Math.min(...ling.map(l => l[2] - l[4])), x1 = Math.max(...ling.map(l => l[2] + l[4])), y0 = Math.min(...ling.map(l => l[3] - l[4])), y1 = Math.max(...ling.map(l => l[3] + l[4] + .35)), mx = (x0 + x1) / 2, my = (y0 + y1) / 2, isi = [];
  ling.forEach(([s, c, x, y, r, lx = 0, ly], n) => { isi.push({ j: 'cincin', i: 'l' + n, x: x - mx, y: y - my, a: r * 2, t: r * 2, c, n }); const q = s.replace(/_/g, ' '); isi.push({ j: 'ubin', i: 'j' + n, x: x - mx + lx, y: y - my + (ly == null ? r : ly), a: q.length * .23 + .4, t: .5, s: q, c, d: .5 }); });
  titik.forEach(([s, c, x, y], n) => isi.push(s === '*' ? { j: 'orang', i: 'z' + n, x: x - mx, y: y - my, a: .8, t: 1, s: '', c } : { j: 'ubin', i: 'z' + n, x: x - mx, y: y - my, a: Math.max(.75, s.length * .28 + .3), t: .7, s, c, d: .4 }));
  return blok(isi, x1 - x0 + .2, y1 - y0 + .2);
};
P.VN = (n1, n2, o = {}) => { const t = []; const p = (s, x, y) => { if (s != null) { const [q, c] = urai('' + s); t.push([q, c || (q === '?' ? 'r' : 'w'), x, y]); } }; p(o.a, -1.75, 0); p(o.ab, 0, 0); p(o.b, 1.75, 0); p(o.l, 3.1, -1.55); const q = P.L([[n1, 'b', -.95, 0, 1.65, -.6], [n2, 'a', .95, 0, 1.65, .6]], t); if (o.l != null) q.a = 7; return q; };
P.JL = o => {
  const w = 6.6, isi = [{ j: 'jalan', i: 'jl', x: 0, y: 0, a: w, t: .8 }], X = p => (p - .5) * (w - 1.1);
  o.m.forEach(([c, s, p, arah], i) => isi.push({ j: 'mobil', i: 'm' + i, x: X(p), y: .12 + (o.lajur ? (i ? -.24 : .24) : 0), a: 1.1, t: .7, c, arah }, { j: 'ubin', i: 'mn' + i, x: X(p), y: (o.lajur && i ? -.95 : 1.05), a: pjg(s.replace(/_/g, ' ')) * .25 + .4, t: s.includes('|') ? .85 : .55, s: s.replace(/_/g, ' '), c }));
  (o.t || []).forEach(([p, s], i) => isi.push({ j: 'ubin', i: 'tt' + i, x: X(p), y: -.95, a: s.length * .25 + .4, t: .55, s, c: 'y' }));
  if (o.k) isi.push({ j: 'ukur', i: 'uk', x: 0, y: -1.65, a: w - 1.1, t: .55, s: o.k });
  return blok(isi, w, o.k ? 4 : 3);
};
P.GL = d => { const g = 1.9, w = d.length * g - .3, isi = []; d.forEach(([f, c, atas, bawah], i) => { const x = -w / 2 + .8 + i * g; isi.push({ j: 'gelas', i: 'g' + i, x, y: 0, a: 1.2, t: 1.7, f, c }); if (atas) isi.push({ j: 'ubin', i: 'ga' + i, x, y: 1.2, a: 1.6, t: .55, s: atas, c: 'w' }); if (bawah) isi.push({ j: 'ubin', i: 'gb' + i, x, y: -1.25, a: 1.6, t: .55, s: bawah, c: bawah === '?' ? 'r' : 'y' }); }); return blok(isi, w, 3.1); };
P.BG = d => {
  const w = d.reduce((x, q) => x + q.a + (q.kiri ? 1.1 : 0) + .5, -.5), t = Math.max(...d.map(q => q.t)), isi = []; let x = -w / 2;
  d.forEach((q, i) => { if (q.kiri) { isi.push({ j: 'teks', i: 'kr' + i, x: x + .5, y: -t / 2 + q.t / 2, a: 1, t: .5, s: q.kiri }); x += 1.1; } isi.push({ j: 'bangun', i: 'bg' + i, x: x + q.a / 2, y: -t / 2 + q.t / 2, a: q.a, t: q.t, b: q.j, s: q.isi || '', c: q.c || 'b', petak: q.petak || 0 }); if (q.bawah) isi.push({ j: 'teks', i: 'bw' + i, x: x + q.a / 2, y: -t / 2 - .35, a: Math.max(q.a, 1.6), t: .5, s: q.bawah }); x += q.a + .5; });
  isi.forEach(i => i.y += .3); return blok(isi, w, t + .8);
};
P.IK = s => { const d = s.split(' ').map(z => z.split(':')), a = Math.max(1.3, ...d.map(x => x[1].length * .25 + .3)), g = a + .2, w = d.length * g - .2, isi = []; d.forEach(([n, q], i) => { const x = -w / 2 + a / 2 + i * g; isi.push({ j: 'ikon', i: 'i' + i, x, y: .3, a: 1.2, t: 1.2, n }, { j: 'ubin', i: 'in' + i, x, y: -.62, a, t: .5, s: q.replace(/_/g, ' '), c: 'w' }); }); return blok(isi, w, 1.8); };
const sel = (f, i, x, y, u = 1.5) => f ? { j: 'fig', i: 'f' + i, x, y, a: u, t: u, f: [].concat(f) } : { j: 'ubin', i: 'f' + i, x, y, a: u, t: u, s: '?', c: 'r' };
P.GS = (l, ket) => { const g = 1.68, w = l.length * g - .18, isi = l.map((f, i) => sel(f, i, -w / 2 + .75 + i * g, 0)); if (!ket) return blok(isi, w, 1.5); ket.split(' ').forEach((s, i) => { if (s === '.') return; const [q, c] = urai(s); isi.push({ j: 'ubin', i: 'k' + i, x: -w / 2 + .75 + i * g, y: -1.15, a: Math.min(1.5, q.length * .3 + .5), t: .6, s: q, c: c || 'y' }); }); isi.forEach(i => i.y += .35); return blok(isi, w, 2.2); };
P.GA = l => { const x = [-3, -1, 1.2, 3.2], isi = l.map((f, i) => sel(f, i, x[i], 0)); isi.push({ j: 'teks', i: 'o1', x: -2, y: 0, a: .5, t: .8, s: '→' }, { j: 'teks', i: 'o2', x: .1, y: 0, a: .4, t: .8, s: '=' }, { j: 'teks', i: 'o3', x: 2.2, y: 0, a: .5, t: .8, s: '→' }); return blok(isi, 7.6, 1.5); };
/* sorot: nomor sel yang diberi latar kuning */
P.G9 = (l, sorot = []) => blok(l.map((f, i) => ({ ...sel(f, i, (i % 3 - 1) * 1.6, (1 - (i / 3 | 0)) * 1.6), ...(f && sorot.includes(i) ? { c: 'y' } : {}) })), 4.7, 4.7);
P.SP = (...l) => { const w = l.reduce((a, q) => a + q.a + .6, -.6), isi = []; let x = -w / 2; l.forEach((q, n) => { q.isi.forEach(i => isi.push({ ...i, i: 's' + n + i.i, x: i.x + x + q.a / 2 })); x += q.a + .6; }); return blok(isi, w, Math.max(...l.map(q => q.t))); };

function susun(v) {
  const l = [].concat(v).map(q => q.a > 7.2 ? skala(q, 7.2 / q.a) : q), t = l.reduce((a, q) => a + q.t + .35, -.35), isi = []; let y = t / 2;
  l.forEach((q, n) => { q.isi.forEach(i => isi.push({ ...i, i: n + i.i, y: i.y + y - q.t / 2 })); y -= q.t + .35; }); return { isi, a: Math.max(...l.map(q => q.a)), t };
}

/* ---------- Gambar di kanvas ---------- */
const kanvas = (w, t, f) => { const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(t); f(c.getContext('2d'), c.width, c.height); return c; };
function tulisan(g, w, t, s, warna) {
  g.fillStyle = warna; g.textAlign = 'center'; g.textBaseline = 'middle'; const p = /^(\d+)\/(\d+)$/.exec(s);
  if (p) { const u = t * .4; g.font = `700 ${u}px ${HURUF}`; g.fillText(p[1], w / 2, t * .27); g.fillText(p[2], w / 2, t * .76); const l = Math.max(g.measureText(p[1]).width, g.measureText(p[2]).width) * 1.25; g.fillRect((w - l) / 2, t * .485, l, t * .05); return; }
  const l = s.split('|'); let u = Math.min(t / l.length * .74, 74); const h = () => g.font = `700 ${u}px ${HURUF}`; h(); while (u > 8 && Math.max(...l.map(x => g.measureText(x).width)) > w * .9) { u--; h(); }
  const j = Math.min(t / l.length, u * 1.15); l.forEach((x, i) => g.fillText(x, w / 2, t / 2 + (i - (l.length - 1) / 2) * j + u * .04));
}
/* bentuk figural, sama dengan assets/figural.js: s, x, y, z, r, f */
function bentuk(g, o) {
  const z = o.z || 30, f = o.f || 0, jalur = n => { g.beginPath(); for (let i = 0; i < n.length; i++) i ? g.lineTo(...n[i]) : g.moveTo(...n[i]); g.closePath(); };
  const poli = (n, m) => [...Array(n)].map((_, i) => { const a = (m + i * 360 / n) * Math.PI / 180; return [Math.cos(a) * z, Math.sin(a) * z]; });
  const buat = () => { switch (o.s) {
    case 'circle': g.beginPath(); g.arc(0, 0, z, 0, 7); break; case 'dot': g.beginPath(); g.arc(0, 0, z / 4, 0, 7); break; case 'square': g.beginPath(); g.rect(-z * .85, -z * .85, z * 1.7, z * 1.7); break;
    case 'triangle': jalur(poli(3, -90)); break; case 'diamond': jalur(poli(4, -90)); break; case 'pentagon': jalur(poli(5, -90)); break; case 'hexagon': jalur(poli(6, 0)); break; case 'heptagon': jalur(poli(7, -90)); break;
    case 'star': jalur([...Array(10)].map((_, i) => { const a = (-90 + i * 36) * Math.PI / 180, q = i % 2 ? z * .45 : z; return [Math.cos(a) * q, Math.sin(a) * q]; })); break;
    case 'semi': g.beginPath(); g.arc(0, 0, z, Math.PI, 2 * Math.PI); g.closePath(); break; case 'line': g.beginPath(); g.moveTo(0, -z); g.lineTo(0, z); break; case 'cross': g.beginPath(); g.moveTo(0, -z); g.lineTo(0, z); g.moveTo(-z, 0); g.lineTo(z, 0); break;
    case 'net': g.beginPath(); o.p.forEach(q => g.rect(...q)); break;
    case 'arrow': g.beginPath(); g.moveTo(0, z); g.lineTo(0, -z); g.moveTo(-z * .55, -z * .45); g.lineTo(0, -z); g.lineTo(z * .55, -z * .45); break;
  } };
  g.save(); g.translate(o.x == null ? 50 : o.x, o.y == null ? 50 : o.y); g.rotate((o.r || 0) * Math.PI / 180); g.lineWidth = 4; g.lineJoin = g.lineCap = 'round'; g.strokeStyle = g.fillStyle = W.k;
  if (f === 1 || o.s === 'dot') { buat(); g.fill(); } if (f === 2) { g.save(); g.beginPath(); g.rect(-z - 2, -z - 2, z + 2, 2 * z + 4); g.clip(); buat(); g.fill(); g.restore(); } buat(); g.stroke(); g.restore();
}
const gambarSel = (f, w = 200, latar = '#ffffff') => kanvas(w, w, g => { g.fillStyle = latar; g.fillRect(0, 0, w, w); g.scale(w / 100, w / 100); [].concat(f).forEach(o => bentuk(g, o)); });

/* ---------- Benda di papan ---------- */
function muka(p, c, x, y, z, a, t) { const tx = new THREE.CanvasTexture(c); tx.minFilter = THREE.LinearFilter; tx.generateMipmaps = false; const m = new THREE.Mesh(new THREE.PlaneGeometry(a, t), new THREE.MeshBasicMaterial({ map: tx, transparent: true })); m.position.set(x, y, z); p.add(m); return m; }
const kotak = (g, w, x, y, z, a, t, d) => b(g, w, x, y - t / 2, z, a, t, d);
const BUAT = {
  ubin(g, o) { const d = o.d || .26, w = C[o.c] || o.c; kotak(g, W.k, 0, 0, d / 2 - .03, o.a + .07, o.t + .07, d - .02); kotak(g, w, 0, 0, d / 2, o.a, o.t, d); muka(g, kanvas(o.a * 110, o.t * 110, (q, a, t) => { q.fillStyle = w; q.fillRect(0, 0, a, t); if (o.s) tulisan(q, a, t, o.s, tinta(o.c)); }), 0, 0, d + .012, o.a, o.t); },
  teks(g, o) { muka(g, kanvas(o.a * 110, o.t * 110, (q, a, t) => tulisan(q, a, t, o.s, W.k)), 0, 0, .1, o.a, o.t); },
  fig(g, o) { kotak(g, W.k, 0, 0, .11, o.a + .08, o.t + .08, .22); kotak(g, C[o.c] || '#ffffff', 0, 0, .13, o.a, o.t, .26); muka(g, gambarSel(o.f, 220, C[o.c] || '#ffffff'), 0, 0, .272, o.a, o.t); },
  ikon(g, o) { kotak(g, W.k, 0, 0, .11, o.a + .08, o.t + .08, .22); const m = muka(g, GM.ikon(o.n), 0, 0, .23, o.a, o.t); m.material.map.magFilter = THREE.NearestFilter; },
  busur(g, o) { const w = C[o.c], n = o.naik, h = o.a / 2; kotak(g, w, -h, n * .24, .1, .1, .32, .1); kotak(g, w, h, n * .28, .1, .1, .24, .1); kotak(g, w, 0, n * .4, .1, o.a + .1, .1, .1); for (const [y, a] of [[.13, .1], [.2, .24]]) kotak(g, w, h, n * y, .1, a, .08, .12); const a = Math.min(o.a + .25, Math.max(.7, o.s.length * .26 + .3)); BUAT.ubin(g, { a, t: .5, s: o.s, c: o.c, d: .24 }); g.children.slice(-3).forEach(m => m.position.y += n * .66); },
  roda(g, o) { if (o.s) return kotak(g, W.k, 0, 0, .12, o.a, o.t, .12); for (const x of [-.27, .27]) { kotak(g, W.k, x * o.a, 0, .16, .26, .24, .2); kotak(g, '#c3ccd3', x * o.a, 0, .27, .1, .1, .04); } },
  orang(g, o) { const w = C[o.c], u = o.s ? 1 : .8, y = o.s ? .12 : 0; kotak(g, w, 0, y - .1 * u, .22, .6 * u, .5 * u, .3); kotak(g, '#d79a68', 0, y + .4 * u, .24, .5 * u, .5 * u, .4); kotak(g, '#24180f', 0, y + .62 * u, .23, .56 * u, .16 * u, .46); for (const x of [-.12, .12]) kotak(g, '#1c1512', x * u, y + .4 * u, .45, .08 * u, .1 * u, .03); if (o.s) { BUAT.ubin(g, { a: o.a - .06, t: .46, s: o.s, c: o.c, d: .3 }); g.children.slice(-3).forEach(m => m.position.y -= .52); } },
  cincin(g, o) { const r = o.a / 2, n = Math.round(r * 26); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; const m = kotak(g, C[o.c], Math.cos(a) * r, Math.sin(a) * r, .12 + o.n * .02, .13, .27, .14); m.rotation.z = a; m.castShadow = false; } const m = new THREE.Mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshBasicMaterial({ color: C[o.c], transparent: true, opacity: .22, depthWrite: false })); m.position.z = .04 + o.n * .015; g.add(m); },
  jalan(g, o) { kotak(g, '#59646e', 0, 0, .06, o.a, o.t, .12); for (let i = 0; i < 9; i++) kotak(g, '#ffffff', -o.a / 2 + .5 + i * (o.a - 1) / 8, 0, .125, .36, .07, .02); },
  mobil(g, o) { const w = C[o.c], q = o.arah || 1; kotak(g, w, 0, 0, .34, 1, .3, .36); kotak(g, w, -.06 * q, .24, .34, .56, .24, .32); kotak(g, '#a6e0f5', .1 * q, .24, .51, .2, .16, .02); kotak(g, '#a6e0f5', -.18 * q, .24, .51, .2, .16, .02); for (const x of [-.3, .3]) kotak(g, W.k, x, -.16, .42, .24, .24, .3); kotak(g, W.y, .48 * q, .02, .42, .06, .1, .2); },
  ukur(g, o) { kotak(g, W.k, 0, 0, .08, o.a, .06, .06); for (const x of [-1, 1]) kotak(g, W.k, x * o.a / 2, 0, .08, .07, .4, .06); BUAT.ubin(g, { a: o.s.length * .26 + .4, t: .5, s: o.s, c: 'w' }); },
  gelas(g, o) { const w = '#8399ab', h = o.a / 2; kotak(g, w, -h, 0, .2, .1, o.t, .4); kotak(g, w, h, 0, .2, .1, o.t, .4); kotak(g, w, 0, -o.t / 2, .2, o.a + .1, .12, .4); kotak(g, '#eaf7fd', 0, 0, .06, o.a - .1, o.t, .04); const t = Math.max(.04, (o.t - .12) * o.f); kotak(g, C[o.c], 0, -o.t / 2 + .06 + t / 2, .22, o.a - .12, t, .3); for (let i = 1; i < 4; i++) kotak(g, W.k, h - .2, -o.t / 2 + o.t * i / 4, .4, .22, .03, .02); },
  bangun(g, o) { const w = C[o.c]; if (o.b === 'kotak') { kotak(g, W.k, 0, 0, .1, o.a + .08, o.t + .08, .2); kotak(g, w, 0, 0, .12, o.a, o.t, .24); }
    muka(g, kanvas(o.a * 110, o.t * 110, (q, a, t) => { q.fillStyle = w; q.strokeStyle = W.k; q.lineWidth = 9; q.lineJoin = 'round'; q.beginPath(); if (o.b === 'segitiga') { q.moveTo(6, 6); q.lineTo(6, t - 6); q.lineTo(a - 6, t - 6); q.closePath(); } else if (o.b === 'lingkaran') q.arc(a / 2, t / 2, a / 2 - 5, 0, 7); else q.rect(0, 0, a, t); q.fill(); if (o.b !== 'kotak') q.stroke(); if (o.petak) { q.lineWidth = 3; q.strokeStyle = 'rgba(255,255,255,.55)'; const [m, n] = o.petak; for (let i = 1; i < m; i++) { q.beginPath(); q.moveTo(a * i / m, 0); q.lineTo(a * i / m, t); q.stroke(); } for (let i = 1; i < n; i++) { q.beginPath(); q.moveTo(0, t * i / n); q.lineTo(a, t * i / n); q.stroke(); } }
      if (o.s) { if (o.b === 'segitiga') { q.save(); q.translate(0, t * .42); tulisan(q, a * .66, t * .5, o.s, tinta(o.c)); q.restore(); } else tulisan(q, a, t, o.s, tinta(o.c)); } }), 0, 0, .255, o.a, o.t); }
};

/* ---------- Papan ---------- */
let papan = null, ada = {}, latar = null, ukuran = '';
const PX = 1, PZ = .9, dekat = [Math.sin(SDT), Math.cos(SDT)];
const buangButir = g => { g.traverse(m => { if (m.material && m.material.map) { m.material.map.dispose(); m.material.dispose(); m.geometry.dispose(); } }); g.parent && g.parent.remove(g); };
GM.tutupPeraga = pindah => {
  if (!papan) return; Object.values(ada).forEach(q => buangButir(q.g)); ada = {}; GM.sc.remove(papan); papan = latar = null; ukuran = '';
  if (pindah) return; Object.values(GM.benda()).forEach(q => q.g.visible = true); GM.lepas(); const i = GM.info(); if (GM.pemandu()) GM.jalan(GM.pemandu(), i.pemandu[0], i.pemandu[1]);
};
/* siapkan papan yang cukup untuk semua tampilan dalam satu langkah */
function siap(daftar) {
  const u = daftar.filter(Boolean).map(susun), a = Math.max(4.6, ...u.map(q => q.a)) + .7, t = Math.max(2.4, ...u.map(q => q.t)) + .7;
  if (!papan) {
    papan = new THREE.Group(); papan.rotation.order = 'YXZ'; papan.rotation.set(-MIRING, SDT, 0); GM.sc.add(papan);
    for (const q of Object.values(GM.benda())) { const x = q.g.position.x - PX, z = q.g.position.z - PZ; if (x * dekat[0] + z * dekat[1] > -1.2 && Math.abs(x * dekat[1] - z * dekat[0]) < 5.2) q.g.visible = false; }
  }
  if (ukuran === a + ' ' + t) return; ukuran = a + ' ' + t; const y = .45 + t / 2 * Math.cos(MIRING); papan.position.set(PX, y, PZ);
  if (latar) papan.remove(latar); latar = new THREE.Group(); papan.add(latar); kotak(latar, W.o, 0, 0, -.16, a + .3, t + .3, .2); kotak(latar, C.c, 0, 0, -.05, a, t, .1); for (const x of [-1, 1]) kotak(latar, '#6d4327', x * a * .36, -t / 2 - .3, -.3, .22, .9, .2);
  GM.sorot(PX, y, PZ, a + .7, t + .9); const s = a / 2 + 1.1, p = [-dekat[1], dekat[0]];
  GM.jalan(GM.anda(), Math.max(-3.4, PX + p[0] * s), Math.min(4.6, PZ + p[1] * s)).then(() => papan && GM.hadap(GM.anda(), 6, 6)); if (GM.pemandu()) GM.jalan(GM.pemandu(), Math.min(5.3, PX - p[0] * s), PZ - p[1] * s).then(() => papan && GM.hadap(GM.pemandu(), 6, 6));
}
function tampil(v) {
  if (!v || !papan) return; const baru = {}; let n = 0;
  for (const o of susun(v).isi) {
    const { x, y, k = 1, i, ...isi } = o, tanda = JSON.stringify(isi), l = ada[i];
    if (l && l.tanda === tanda) { baru[i] = l; delete ada[i]; const g = l.g, a = g.position.x, c = g.position.y, s = g.scale.x, r = ++l.r; if (Math.abs(a - x) + Math.abs(c - y) + Math.abs(s - k) > .01 || s < k) tween(350, q => { if (l.r !== r) return; const e = 1 - (1 - q) ** 2; g.position.set(a + (x - a) * e, c + (y - c) * e, 0); g.scale.setScalar(s + (k - s) * e); }); continue; }
    const g = new THREE.Group(); BUAT[o.j](g, o); g.position.set(x, y, 0); g.scale.setScalar(.001); papan.add(g); const q = baru[i] = { g, tanda, r: 0 }, tunda = Math.min(n++ * 55, 700);
    tween(tunda + 300, z => { if (q.r) return; const e = Math.max(0, (z * (tunda + 300) - tunda) / 300); g.scale.setScalar(Math.max(.001, k * (e + Math.sin(e * Math.PI) * .18))); });
  }
  Object.values(ada).forEach(q => buangButir(q.g)); ada = baru;
}
GM.adaPeraga = () => !!papan;
GM.tampilPeraga = v => { siap([v]); tampil(v); };

/* ---------- Langkah ---------- */
/* o: [benar, salah, ...]; tiap opsi 'teks', ['teks', 'alasan'], atau { f: sel figural } */
function opsi(o) {
  const l = acak(o.map((x, i) => { const [t, s] = Array.isArray(x) ? x : [x]; return { t, s, benar: !i }; })), gbr = typeof l[0].t === 'object', pendek = !gbr && l.every(x => x.t.length <= 13);
  return { l, tombol: l.map((x, i) => gbr ? { teks: 'ABCDE'[i], isi: gambarSel(x.t.f, 128), kelas: 'gbr' } : { teks: x.t, kelas: pendek ? 'pendek' : '' }) };
}
async function tanya(q, kepala, soal) {
  for (;;) {
    tampil(q.v); const { l, tombol } = opsi(q.o), i = await panel({ siapa: GM.pmd(), judul: kepala, html: (soal ? `<p>${soal}</p>` : '') + `<p><b>${q.q}</b></p>` + (q.p ? `<p class="bantu"><b>Petunjuk:</b> ${q.p}</p>` : ''), tombol });
    if (l[i].benar) { tampil(q.vb); await (q.ot ? GM.benar(q.j + GM.kertas(q.ot), 'Lanjut', 1) : GM.benar(q.j)); return; }
    GM.catatSalah(); await GM.keliru(l[i].s || q.s || q.p);
  }
}
GM.tanya = (q, kepala) => { siap([q.v, q.vb]); return tanya(q, kepala); };
Object.assign(LANGKAH, {
  /* { soal, tahap: [[tampilan, teks], ...] } */
  async contoh(s) {
    siap(s.tahap.map(x => x[0])); const n = s.tahap.length;
    for (let i = 0; i < n;) {
      let j = i; while (!s.tahap[j][0]) j--; tampil(s.tahap[j][0]);
      i += await panel({ siapa: GM.pmd(), judul: `Lihat caranya: ${i + 1} dari ${n}`, html: (s.soal ? `<p>${s.soal}</p>` : '') + `<p class="cara">${s.tahap[i][1]}</p>`, tombol: [{ teks: i === n - 1 ? 'Saya coba' : 'Lanjut', utama: 1 }, ...(i ? [{ teks: 'Kembali' }] : [])] }) ? -1 : 1;
    }
  },
  /* { soal, tahap: [{ v, q tanya, p petunjuk, o opsi, j penjelasan, s alasan salah, vb tampilan sesudah benar }] } */
  async bersama(s) { siap(s.tahap.flatMap(q => [q.v, q.vb])); for (let i = 0; i < s.tahap.length; i++) await tanya(s.tahap[i], `Coba bersama: ${i + 1} dari ${s.tahap.length}`, s.soal); },
  async sendiri(s) { for (let i = 0; i < s.butir.length; i++) { const q = s.butir[i]; siap([q.v, q.vb]); await tanya(q, `Coba sendiri: ${i + 1} dari ${s.butir.length}`); } }
});
}
