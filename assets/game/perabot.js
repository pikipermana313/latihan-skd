/* Pustaka perabot 3D dan pembuat ruangan untuk misi di data/g/.
 * GM.ruang(nama, { tema, pintu, siapa, benda: { id: [jenis, tempat, label, opsi] }, hias: [[jenis, tempat, opsi]] })
 * Tempat: A dan B dinding belakang, C dan D dinding kiri, E tengah kanan, F kanan depan, G depan tengah.
 * Tiap pembuat perabot menggambar di titik (0,0), menghadap +z, lalu mengembalikan tinggi labelnya.
 */
{
const { b, tulis, grup, halang, W, angin } = GM, P = GM.perabot = {}, KANAN = Math.PI / 2;
const T = { A: [-3.3, -4.35, 0, -3.3, -3], B: [.4, -4.35, 0, .4, -3], C: [-5.35, -1, 1, -4, -1], D: [-5.2, 2.9, 1, -3.6, 2.9], E: [1.8, .9, 0, .2, .9], F: [4.8, 1.9, 0, 3.1, 3], G: [-.5, 4.3, 0, -.5, 3.1] };
const TEMA = {
  museum: { lantai: ['#d9b98f', '#e6caa3'], dinding: ['#fbe9d2', '#efd8ba'], lis: W.r, jendela: [] },
  biru: { lantai: ['#9fb6cc', '#b5c8da'], dinding: ['#e3ecf5', '#cfdcea'], lis: W.b, jendela: [] },
  hijau: { lantai: ['#a9b88c', '#bccaa0'], dinding: ['#e9edd8', '#d8dfc0'], lis: '#4f6a35', jendela: [] },
  putih: { lantai: ['#d5d9dd', '#e6e9ec'], dinding: ['#ffffff', '#eceff2'], lis: W.a, jendela: [] },
  ungu: { lantai: ['#c9bfda', '#d8d0e6'], dinding: ['#f3eefa', '#e2d9f0'], lis: W.p, jendela: [] },
  kayu: { lantai: ['#b98a5c', '#c89a6c'], dinding: ['#f6e3c5', '#e8d0aa'], lis: W.o, jendela: [] }
};
const meja = (g, a = 2.2, d = 1.1, w = '#a9683b') => { b(g, w, 0, .85, 0, a, .14, d); for (const i of [-1, 1]) for (const j of [-1, 1]) b(g, '#6d4327', i * (a / 2 - .15), 0, j * (d / 2 - .15), .16, .85, .16); };
const alas = (g, w = '#e8eef2', a = 1.3, t = .8) => { b(g, W.s, 0, 0, 0, a + .2, .12, a + .2); b(g, w, 0, .12, 0, a, t - .12, a); };
const nama = (g, s, y, z, a = 1.2, w = W.k) => tulis(g, s, w, '#ffffff', 0, y, z, a, .32);

/* papan dinding: o.j judul, o.w warna judul, o.k isi kartu [[warna, teks], ...] */
P.papan = (g, o) => { b(g, W.o, 0, 1.05, -.55, 2.9, 2.2, .14); b(g, o.l || '#fff6e4', 0, 1.15, -.5, 2.66, 2, .14); tulis(g, o.j, o.w || W.r, '#ffffff', 0, 2.82, -.41, 2.5, .48); const k = o.k || [[W.r], [W.y], [W.b]], n = k.length, u = 2.5 / n; k.forEach(([w, s], i) => { const x = -1.25 + u * (i + .5); b(g, w, x, 1.35, -.46, u - .14, 1, .1); if (s) tulis(g, s, w, w === W.y || w === W.w || w === W.B ? W.k : '#ffffff', x, 1.85, -.4, u - .2, .7); }); return 3.5; };
/* lempeng besar bertulisan */
P.lempeng = (g, o) => { alas(g, W.s, 1.1, .4); b(g, o.w || W.b, 0, .4, 0, 2, 2, .3); b(g, '#ffffff', 0, .55, .1, 1.8, 1.7, .14); tulis(g, o.s, '#ffffff', o.w || W.b, 0, 1.4, .18, 1.65, 1.4); return 3; };
P.bendera = g => { alas(g, '#e8eef2', .8, .35); b(g, W.y, 0, .35, 0, .1, 3, .1); for (let i = 0; i < 10; i++) { angin(b(g, W.r, .12 + i * .14, 2.7, 0, .15, .47, .06), 'kain'); angin(b(g, '#ffffff', .12 + i * .14, 2.23, 0, .15, .47, .06), 'kain'); } return 3.7; };
P.vitrin = (g, o) => { b(g, '#6d4327', 0, 0, 0, 1.7, .9, 1); b(g, '#d9b98f', 0, .9, 0, 1.8, .08, 1.1); (P['_' + o.isi] || P._naskah)(g); for (const x of [-.8, .8]) for (const z of [-.45, .45]) b(g, W.y, x, .98, z, .07, 1.05, .07); b(g, W.y, 0, 2.03, 0, 1.7, .07, 1); if (o.s) nama(g, o.s, .5, .51, 1.4); return 2.7; };
P._naskah = g => { b(g, '#fff6e4', 0, 1, 0, 1, .06, .7); for (let i = 0; i < 4; i++) b(g, W.S, 0, 1.06, -.22 + i * .14, .7, .02, .05); };
P._uang = g => { b(g, W.g, -.3, .98, 0, .7, .25, .4); b(g, W.r, .35, .98, .05, .6, .16, .4); b(g, W.y, .1, 1.23, 0, .3, .1, .3); };
P._keris = g => { b(g, W.o, 0, .98, 0, .3, .4, .3); b(g, W.y, 0, 1.38, 0, .5, .08, .2); [0, .08, 0, -.08, 0].forEach((x, i) => b(g, '#c3ccd3', x, 1.46 + i * .1, 0, .12, .1, .06)); };
P._pin = g => { b(g, W.y, 0, 1.1, 0, .6, .6, .1); b(g, W.r, 0, 1.25, .06, .3, .3, .04); };
P.biola = g => { alas(g, '#e8eef2', .9, .7); b(g, '#a4501f', 0, .75, 0, .85, .6, .22); b(g, '#a4501f', 0, 1.35, 0, .55, .2, .22); b(g, '#a4501f', 0, 1.5, 0, .75, .5, .22); b(g, W.k, 0, 1.3, .12, .12, 1.3, .05); b(g, '#3a2414', 0, 2, 0, .14, .8, .14); b(g, '#3a2414', 0, 2.8, 0, .24, .2, .2); return 3.4; };
P.peta = (g, o = {}) => { b(g, W.o, 0, .9, -.55, 3.3, 2.1, .14); b(g, '#5fb3dd', 0, 1, -.5, 3.1, 1.9, .14); const h = '#3f9a55'; [[-1.2, 2, .3, .5], [-1, 1.75, .3, .4], [-.8, 1.55, .28, .3], [-.35, 1.32, .7, .14], [.15, 1.27, .3, .1], [.5, 1.24, .3, .1], [-.25, 1.85, .6, .55], [.4, 1.95, .3, .12], [.32, 1.7, .12, .4], [.52, 1.62, .1, .2], [.75, 1.9, .1, .2], [1.02, 1.85, .3, .2], [1.27, 1.7, .36, .45]].forEach(([x, y, a, t]) => b(g, h, x, y, -.42, a, t, .06)); if (o.titik) for (const [x, y] of [[-1.3, 2.4], [1.42, 1.72], [.62, 2.35], [.5, 1.16]]) b(g, W.r, x, y, -.38, .12, .12, .08); tulis(g, o.j || 'Peta Indonesia', W.b, '#ffffff', 0, 2.84, -.4, 2.6, .42); return 3.5; };
P.globe = g => { alas(g, W.o, .9, .7); b(g, W.y, 0, .7, 0, .16, .3, .16); b(g, '#3f8fd0', 0, 1, 0, 1.1, 1.3, 1.1); b(g, '#3f8fd0', 0, 1.2, 0, 1.4, .9, 1.4); b(g, '#3f8fd0', 0, 1.2, 0, 1.1, .9, 1.55); for (const [x, y, z, a, t, d] of [[-.3, 1.7, .79, .5, .3, .04], [.3, 1.35, .79, .4, .35, .04], [.71, 1.6, .2, .04, .4, .6], [0, 2.3, 0, .6, .04, .5]]) b(g, '#55b869', x, y, z, a, t, d); return 3; };
P.batik = g => { b(g, W.o, -1.1, 0, 0, .14, 2.6, .3); b(g, W.o, 1.1, 0, 0, .14, 2.6, .3); b(g, W.o, 0, 2.5, 0, 2.5, .14, .2); b(g, '#7a3b1d', 0, .6, 0, 1.9, 1.9, .08); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) b(g, (i + j) % 2 ? '#e9c46a' : '#3a2414', -.72 + i * .36, .74 + j * .36, .05, .2, .2, .03); return 3.1; };
P.gamelan = g => { b(g, W.r, 0, 0, 0, 2.2, .5, .9); b(g, W.y, 0, .5, 0, 2.3, .1, 1); for (let i = 0; i < 5; i++) { b(g, '#d99a2b', -.84 + i * .42, .6, 0, .32, .2, .6); b(g, W.y, -.84 + i * .42, .8, 0, .14, .1, .16); } b(g, W.o, -1.1, .6, -.35, .1, 1.6, .1); b(g, W.o, 1.1, .6, -.35, .1, 1.6, .1); b(g, W.o, 0, 2.1, -.35, 2.4, .14, .14); b(g, '#d99a2b', 0, 1.1, -.35, .9, .9, .12); b(g, W.y, 0, 1.4, -.26, .3, .3, .1); return 2.8; };
P.pohon = g => { b(g, '#c4643a', 0, 0, 0, .9, .6, .9); b(g, '#6d4327', 0, .6, 0, .22, .8, .22); angin(b(g, '#3f9a55', 0, 1.2, 0, 1.4, .8, 1.4), 'daun'); angin(b(g, '#55b869', .1, 2, 0, .9, .6, .9), 'daun'); return 3.1; };
P.komodo = g => { b(g, '#8fd074', 0, 0, 0, 2.3, .3, 1.2); const h = '#6b7050'; b(g, h, 0, .5, 0, 1.2, .4, .5); b(g, h, .8, .6, 0, .55, .32, .36); b(g, h, -.85, .5, 0, .6, .22, .26); for (const x of [-.4, .4]) for (const z of [-.3, .3]) b(g, h, x, .3, z, .18, .3, .16); b(g, W.r, 1.12, .66, 0, .2, .05, .06); b(g, W.k, .95, .8, .19, .07, .07, .02); return 1.9; };
P.podium = (g, o = {}) => { b(g, '#8a5a38', 0, 0, 0, 1.3, 1.2, .8); b(g, '#a9683b', 0, 1.2, 0, 1.5, .12, 1); b(g, W.k, 0, 1.32, .1, .05, .5, .05); b(g, W.k, 0, 1.8, .1, .16, .2, .16); if (o.s) tulis(g, o.s, W.r, '#ffffff', 0, .75, .41, 1.1, .5); return 2.6; };
P.patung = (g, o = {}) => { alas(g, '#e8eef2', 1, .9); const w = o.w || '#b58a4a'; b(g, w, 0, .9, 0, 1, .6, .55); b(g, w, 0, 1.5, 0, .3, .12, .3); b(g, w, 0, 1.6, 0, .62, .65, .6); b(g, '#3a2414', 0, 2.2, 0, .68, .16, .66); if (o.s) nama(g, o.s, .5, .51, .95); return 3; };
P.radio = g => { meja(g, 1.8, .9); b(g, '#7a3b1d', 0, .99, 0, 1.3, .85, .55); b(g, '#e9c46a', -.25, 1.15, .28, .65, .5, .04); for (const y of [1.2, 1.4]) b(g, W.k, .4, y, .29, .16, .12, .05); b(g, W.S, .5, 1.84, 0, .05, .7, .05); return 2.9; };
P.telepon = g => { meja(g, 1.6, .9); b(g, W.r, 0, .99, 0, .7, .3, .5); b(g, W.r, 0, 1.35, 0, .95, .16, .2); b(g, W.r, -.4, 1.28, 0, .18, .16, .24); b(g, W.r, .4, 1.28, 0, .18, .16, .24); b(g, '#ffffff', 0, 1.05, .26, .3, .2, .03); return 2.2; };
P.komputer = (g, o = {}) => { meja(g, 2, 1); b(g, '#24303c', 0, .99, 0, .5, .1, .35); b(g, '#24303c', 0, 1.09, 0, .12, .2, .12); b(g, '#24303c', 0, 1.25, 0, 1.3, .85, .12); b(g, o.w || '#5fd0ee', 0, 1.33, .05, 1.16, .7, .05); if (o.s) tulis(g, o.s, o.w || W.b, '#ffffff', 0, 1.68, .09, 1.1, .6); b(g, '#e8eef2', 0, .99, .32, .8, .05, .24); return 2.7; };
P.layar = (g, o = {}) => { b(g, W.k, 0, 1, -.55, 3.1, 2.1, .16); b(g, '#24476b', 0, 1.1, -.5, 2.9, 1.9, .16); if (o.radar) { for (const u of [1.6, 1.1, .6]) { b(g, '#4de08a', 0, 2.05 + u / 2 - .05, -.4, u, .05, .04); b(g, '#4de08a', 0, 2.05 - u / 2, -.4, u, .05, .04); b(g, '#4de08a', -u / 2, 2.05 - u / 2, -.4, .05, u, .04); b(g, '#4de08a', u / 2, 2.05 - u / 2, -.4, .05, u, .04); } b(g, W.r, .35, 2.3, -.38, .16, .16, .05); } else (o.k || [[W.r, '1'], [W.y, '2'], [W.g, '3']]).forEach(([w, s], i, l) => { const u = 2.6 / l.length, x = -1.3 + u * (i + .5); b(g, w, x, 1.4, -.4, u - .16, 1.3, .05); tulis(g, s, w, w === W.y ? W.k : '#ffffff', x, 2.05, -.36, u - .22, .8); }); return 3.5; };
P.buku = (g, o = {}) => { alas(g, W.o, 1, .9); b(g, o.w || W.r, 0, .92, 0, 1.6, .14, 1.05); b(g, '#fff6e4', -.38, 1.06, 0, .72, .16, .95); b(g, '#fff6e4', .38, 1.06, 0, .72, .16, .95); for (const x of [-.38, .38]) for (let i = 0; i < 4; i++) b(g, W.S, x, 1.22, -.3 + i * .18, .5, .02, .05); if (o.s) nama(g, o.s, .5, .51, .95, o.w || W.r); return 2.2; };
P.rak = g => { b(g, '#6d4327', 0, 0, -.2, 2.2, 3, .7); for (let i = 0; i < 4; i++) { b(g, '#3f2616', 0, .15 + i * .72, .14, 2, .58, .04); for (let j = 0; j < 7; j++) b(g, [W.r, W.b, W.y, W.g, '#ffffff', W.a, W.p][(j * 3 + i) % 7], -.84 + j * .28, .15 + i * .72, .2, .22, .4 + (j * 7 + i) % 3 * .06, .14); } return 3.5; };
P.lemari = (g, o = {}) => { const w = o.w || '#5f7486'; b(g, w, 0, 0, -.1, 1.7, 2.5, .8); for (let i = 0; i < 4; i++) { b(g, '#8399ab', 0, .1 + i * .6, .3, 1.5, .5, .06); b(g, '#e8eef2', 0, .36 + i * .6, .34, .4, .1, .06); } if (o.s) tulis(g, o.s, '#ffffff', W.k, 0, 2.2, .36, 1.3, .36); return 3.1; };
P.kotak = (g, o = {}) => { const w = o.w || W.b; b(g, '#6d4327', 0, 0, 0, 1.2, .5, .9); b(g, w, 0, .5, 0, 1.3, 1.1, 1); b(g, W.k, 0, 1.6, 0, .7, .03, .16); tulis(g, o.s || 'Kotak', '#ffffff', w, 0, 1.08, .51, 1.15, .5); return 2.3; };
P.loket = (g, o = {}) => { const w = o.w || W.g; b(g, w, 0, 0, 0, 2.4, 1.1, 1); b(g, '#ffffff', 0, 1.1, .05, 2.6, .12, 1.15); b(g, '#24303c', -.7, 1.22, 0, .6, .5, .1); b(g, '#ffffff', .5, 1.22, 0, .6, .1, .5); tulis(g, o.s || 'Loket', '#ffffff', w, 0, .6, .52, 2.1, .55); return 2.3; };
P.timbangan = g => { alas(g, '#e8eef2', 1, .7); b(g, W.y, 0, .7, 0, .14, 1.7, .14); b(g, W.y, 0, 2.3, 0, 2, .12, .12); for (const x of [-.9, .9]) { b(g, W.S, x, 1.6, 0, .04, .7, .04); b(g, W.y, x, 1.5, 0, .7, .12, .6); } return 3; };
P.palu = g => { meja(g, 2, 1.1, '#8a5a38'); b(g, W.o, -.2, .99, 0, .8, .14, .7); b(g, '#6d4327', -.2, 1.25, 0, .75, .4, .4); b(g, '#a9683b', .5, 1.4, 0, .8, .12, .12); b(g, W.y, -.45, 1.23, 0, .08, .44, .44); return 2.2; };
P.gedung = (g, o = {}) => { alas(g, W.s, 1.7, .5); b(g, '#e8eef2', 0, .5, 0, 1.5, .8, 1); for (let i = 0; i < 4; i++) b(g, '#ffffff', -.6 + i * .4, .5, .56, .12, .8, .12); b(g, o.w || W.a, 0, 1.3, 0, 1.7, .16, 1.25); b(g, o.w || W.a, 0, 1.46, 0, 1.1, .2, .8); b(g, o.w || W.a, 0, 1.66, 0, .6, .2, .4); if (o.s) nama(g, o.s, .3, .86, 1.5); return 2.5; };
P.kapal = g => { alas(g, '#5fb3dd', 1.6, .6); b(g, W.o, 0, .6, 0, 1.3, .3, .5); b(g, W.o, 0, .85, 0, 1.8, .2, .6); b(g, '#6d4327', -.3, 1.05, 0, .08, 1.5, .08); b(g, '#6d4327', .4, 1.05, 0, .08, 1.3, .08); b(g, '#ffffff', -.3, 1.3, .06, .6, .9, .05); b(g, '#ffffff', .4, 1.3, .06, .5, .8, .05); b(g, W.r, -.18, 2.45, 0, .3, .1, .04); return 3.1; };
P.tenda = g => { b(g, '#ffffff', 0, 0, -.2, 2.2, 1.3, 1.2); b(g, '#e8eef2', 0, 1.3, -.2, 1.7, .3, 1.3); b(g, '#e8eef2', 0, 1.6, -.2, 1, .3, 1.3); b(g, W.r, 0, .55, .42, .22, .65, .04); b(g, W.r, 0, .77, .42, .65, .22, .04); return 2.6; };
P.karung = g => { const w = ['#b9a06a', '#a58c58']; for (let j = 0; j < 3; j++) for (let i = 0; i < 4 - j; i++) b(g, w[(i + j) % 2], -.9 + j * .3 + i * .6, j * .36, 0, .56, .34, .6); b(g, '#4f6a35', 0, 1.08, 0, .7, .35, .6); b(g, '#4f6a35', 0, 1.05, 0, .9, .1, .8); return 2.1; };
P.tugu = (g, o = {}) => { alas(g, '#c3ccd3', 1.2, .5); b(g, '#ffffff', 0, .5, 0, .6, 1.9, .6); b(g, W.y, 0, 2.4, 0, .8, .16, .8); b(g, W.y, 0, 2.56, 0, .36, .4, .36); if (o.s) tulis(g, o.s, '#ffffff', W.r, 0, 1.6, .31, .55, .9); return 3.5; };
P.mesinTik = g => { meja(g, 1.8, 1); b(g, '#2f7f7a', 0, .99, 0, 1, .3, .7); b(g, '#2f7f7a', 0, 1.29, -.15, 1, .25, .4); b(g, '#ffffff', 0, 1.4, -.15, .7, .7, .05); for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) b(g, '#ffffff', -.32 + j * .16, 1.29, .12 + i * .1, .1, .04, .07); return 2.7; };
P.cetak = g => { b(g, '#3c4b58', 0, 0, 0, 2.4, 1, 1.1); b(g, W.b, -.5, 1, 0, 1.2, .7, 1); b(g, '#c3ccd3', .6, 1, 0, .8, .35, .9); b(g, '#ffffff', .6, 1.36, 0, .6, .1, .7); b(g, W.S, .6, 1.47, -.1, .4, .02, .3); b(g, W.r, -.9, 1.2, .52, .16, .16, .05); b(g, W.g, -.6, 1.2, .52, .16, .16, .05); return 2.4; };
P.koran = g => { b(g, '#a9683b', 0, 0, 0, 1.9, .3, 1); for (let i = 0; i < 4; i++) { b(g, i % 2 ? '#f3f0e6' : '#ffffff', -.45, .3 + i * .2, 0, .8, .19, .8); b(g, i % 2 ? '#ffffff' : '#f3f0e6', .45, .3 + i * .16, 0, .8, .15, .8); } b(g, W.r, -.45, 1.1, -.2, .6, .02, .16); b(g, W.S, -.45, 1.1, .1, .6, .02, .3); return 1.9; };
P.sampah = g => { b(g, '#5b6670', 0, 0, 0, .8, .85, .8); b(g, '#7d8994', 0, .85, 0, .9, .12, .9); b(g, '#24303c', 0, .97, 0, .4, .05, .4); return 1.7; };
P.meja = (g, o = {}) => { meja(g, 2.2, 1.1, o.w); b(g, '#ffffff', -.4, .99, 0, .6, .06, .7); b(g, W.r, .6, .99, .1, .22, .28, .22); if (o.s) tulis(g, o.s, o.w || W.o, '#ffffff', 0, .92, .56, 1.9, .3); return 1.9; };
P.sofa = (g, o = {}) => { const w = o.w || W.g; b(g, w, 0, .2, 0, 2.2, .4, 1); b(g, w, 0, .6, -.4, 2.2, .7, .25); b(g, w, -1.05, .6, 0, .25, .3, 1); b(g, w, 1.05, .6, 0, .25, .3, 1); return 1.9; };

function letak(id, [jenis, tempat, label, o = {}], hias) {
  const [x, z, putar, bx, bz] = T[tempat], g = grup(id, x, z, [bx, bz], 3, label || ''); if (putar) g.rotation.y = KANAN;
  const t = P[jenis](g, o); GM.benda()[id].tinggi = t; GM.benda()[id].jatuh = Math.min(1.2, t * .5);
  if (jenis === 'buku') GM.benda()[id].taruh = 1.25;
  const datar = ['papan', 'peta', 'layar', 'foto'].includes(jenis); if (datar) halang(putar ? -6 : x, putar ? z : -5, putar ? .8 : 3, putar ? 3 : .8); else putar ? halang(x, z, 1.1, 2.3) : halang(x, z, 2.3, 1.1);
}
GM.letak = letak;
GM.ruang = (nama, r) => { GM.adegan[nama] = () => {
  GM.cangkang({ ...TEMA[r.tema], pintu: r.pintu || 'Pintu' });
  for (const id in r.benda) letak(id, r.benda[id]);
  (r.hias || []).forEach((h, i) => letak('hias' + i, [h[0], h[1], '', h[2]]));
  return { mulai: [-.6, .6, .7], pemandu: [-3, .3, .9], tangga: [-1.3, 1.9], siapa: r.siapa, langit: r.langit, terang: r.terang, sinar: r.sinar, senja: r.senja, ...(r.lain || {}) };
}; };
}
