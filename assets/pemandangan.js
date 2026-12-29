/* Pemandangan 2,5D "Jalan menuju kantor" dan lukisan tiap kotak di Beranda. SVG murni, tanpa pustaka.
   Kedalaman: tanah dimiringkan dengan poros di cakrawala (yang dekat bergeser lebih jauh), benda tegak ikut bergeser menurut jaraknya. */
(function () {
  'use strict';
  var CAKRA = 112, BAWAH = 216, GESER = .11;
  function f1(n) { return n.toFixed(1); }
  function dekat(y) { return Math.max(0, Math.min(1, (y - CAKRA) / (BAWAH - CAKRA))); }   // 0 di cakrawala, 1 di depan
  function poli(p, isi, x) { return '<path d="M' + p.join('L') + 'z" fill="' + isi + '"' + (x || '') + '/>'; }

  /* ---------- Garis tengah jalan ---------- */
  var RUAS = [[[-24, 216], [130, 222], [304, 208], [262, 182]], [[262, 182], [232, 160], [118, 168], [146, 146]], [[146, 146], [166, 131], [312, 142], [316, 122]]];
  var TITIK = (function () {
    var pts = [], total = 0;
    RUAS.forEach(function (r) {
      for (var i = pts.length ? 1 : 0; i <= 40; i++) {
        var t = i / 40, m = 1 - t, a = m * m * m, b = 3 * m * m * t, c = 3 * m * t * t, e = t * t * t;
        var x = a * r[0][0] + b * r[1][0] + c * r[2][0] + e * r[3][0], y = a * r[0][1] + b * r[1][1] + c * r[2][1] + e * r[3][1], q = pts[pts.length - 1];
        if (q) total += Math.sqrt((x - q[0]) * (x - q[0]) + (y - q[1]) * (y - q[1]));
        pts.push([x, y, total]);
      }
    });
    return pts;
  })(), PANJANG = TITIK[TITIK.length - 1][2];
  function titik(u) {
    var s = Math.max(0, Math.min(1, u)) * PANJANG, i = 1; while (i < TITIK.length - 1 && TITIK[i][2] < s) i++;
    var a = TITIK[i - 1], b = TITIK[i], t = (s - a[2]) / (b[2] - a[2] || 1);
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  }
  function lebar(y) { return 4.5 + 19 * dekat(y); }   // setengah lebar jalan
  /* pita di atas jalan dari u0 ke u1; k = bagian dari lebar jalan. Tanah rebah, jadi lebar ke arah y dipipihkan. */
  function pita(u0, u1, k, dy) {
    var ki = [], ka = [], n = Math.max(2, Math.ceil((u1 - u0) * 90));
    for (var i = 0; i <= n; i++) {
      var u = u0 + (u1 - u0) * i / n, p = titik(u), a = titik(u - .006), b = titik(u + .006), dx = b[0] - a[0], d = (b[1] - a[1]) / .55, l = Math.sqrt(dx * dx + d * d) || 1, w = lebar(p[1]) * k;
      ki.push(f1(p[0] - d / l * w) + ' ' + f1(p[1] + dx / l * w * .55 + (dy || 0))); ka.unshift(f1(p[0] + d / l * w) + ' ' + f1(p[1] - dx / l * w * .55 + (dy || 0)));
    }
    return 'M' + ki.concat(ka).join('L') + 'z';
  }
  function putus() {
    var o = '', u = .01; while (u < .985) { var s = .25 + dekat(titik(u)[1]), p = .03 * s; o += pita(u, Math.min(.99, u + p), .06); u += p * 2.1; } return o;
  }

  function fase(jam) { return jam >= 5 && jam < 11 ? 'pagi' : jam >= 11 && jam < 15 ? 'siang' : jam >= 15 && jam < 18 ? 'sore' : 'malam'; }
  var L = {
    pagi: { a: '#a9daf2', b: '#ffe9cf', sx: 78, sy: 60, m: '#ffd873', g4: '#c5dfe0', g3: '#a5d0b8', g2: '#86c397', t1: '#93cc8c', t2: '#4fa069', p1: '#5fb179', p2: '#3c8a5b', w: '#5b8fb0', j: '#f7e6bd', jt: '#cfae74' },
    siang: { a: '#79c6ef', b: '#dff3fb', sx: 96, sy: 38, m: '#ffd34d', g4: '#b7dbe6', g3: '#9bcfb1', g2: '#79bf8c', t1: '#8bcb80', t2: '#46985f', p1: '#58ab70', p2: '#358254', w: '#4f86a8', j: '#f7e6bd', jt: '#cfae74' },
    sore: { a: '#f39a72', b: '#ffe0a8', sx: 74, sy: 82, m: '#ff8a55', g4: '#dba58c', g3: '#bd9a80', g2: '#92a574', t1: '#a3b06c', t2: '#5d8c5b', p1: '#6f9a62', p2: '#476f4d', w: '#ffe39a', j: '#f8dfae', jt: '#c0915f' },
    malam: { a: '#182250', b: '#45549a', sx: 82, sy: 42, m: '#fff0bd', g4: '#36457f', g3: '#2d4a78', g2: '#28565f', t1: '#2f6c5c', t2: '#1d4c42', p1: '#2a6655', p2: '#174238', w: '#ffd873', j: '#cdbd98', jt: '#8d7c5c' }
  };
  function awan(x, y, s, o, k) { return '<g class="' + k + '"><g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" opacity="' + o + '"><path d="M0 0a9 9 0 0 1 9-9 13 13 0 0 1 25-2 10 10 0 0 1 14 11z" fill="#fff"/><path d="M0 0h48q-2-5-8-5-6 3-14 1T9-4 0 0z" fill="#8fb2cc" opacity=".35"/></g></g>'; }
  /* benda tegak: berdiri di (x, y), ikut bergeser menurut jaraknya */
  function tegak(x, y, s, isi) { return '<g class="tgk" data-y="' + y + '" data-g="' + f1((y - CAKRA) * GESER) + '"><g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + isi + '</g></g>'; }
  function bayang(rx) { return '<ellipse cx="' + rx * .55 + '" cy=".5" rx="' + rx * 1.25 + '" ry="' + f1(rx * .26) + '" opacity=".2"/>'; }
  function cemara(c, i) {
    return bayang(12) + '<g class="goyang" style="animation-delay:-' + (i * 1.3 % 5).toFixed(1) + 's"><path d="M-2.200 0h4.400v-9h-4.400z" fill="#7a5236"/><path d="M0 0h2.200v-9H0z" fill="#59391f"/>' +
      '<path d="M0-40L10-23H6L14-6Q0-1-14-6L-6-23h-4z" fill="' + c.p1 + '"/><path d="M0-40L10-23H6L14-6Q7-3.500 0-3.200z" fill="' + c.p2 + '"/></g>';
  }
  function rindang(c, i) {
    return bayang(13) + '<g class="goyang" style="animation-delay:-' + (i * 1.7 % 5).toFixed(1) + 's"><path d="M-2.200 0h4.400v-14h-4.400z" fill="#7a5236"/><path d="M0 0h2.200v-14H0z" fill="#59391f"/>' +
      '<circle cx="0" cy="-24" r="13" fill="' + c.p2 + '"/><circle cx="-2.500" cy="-26" r="10.500" fill="' + c.p1 + '"/><circle cx="-5" cy="-29.500" r="4.500" fill="#fff" opacity=".14"/></g>';
  }
  function papan(w, w2, b, v) {
    return bayang(15) + '<path d="M-16 0h4v-22h-4zM12 0h4v-22h-4z" fill="#8a5c3b"/><path d="M-13.500 0h1.500v-22h-1.500zM14.500 0H16v-22h-1.500z" fill="#5f3b22"/><path d="M-26-46l4-4h52v27l-4 4z" fill="' + w2 + '"/><rect x="-26" y="-46" width="52" height="27" rx="2.500" fill="' + w + '"/><path d="M-26-43.500a2.500 2.500 0 0 1 2.500-2.500h47a2.500 2.500 0 0 1 2.500 2.500z" fill="#fff" opacity=".25"/>' +
      '<text x="0" y="-34" class="pp">' + b + '</text><text x="0" y="-23.500" class="pp2">' + (v[0] === v[1] ? 'tuntas' : v[0] + '/' + v[1]) + '</text>';
  }
  var ORANG = '<ellipse cx="4" cy=".5" rx="11" ry="2.800" opacity=".25"/><g class="lkh"><g class="kk1"><path d="M-3.600-13h3.800V0h-3.800z" fill="#2b2f3a"/><path d="M-3.600-1.600H1.600V.6h-5.200z" fill="#14161c"/></g><g class="kk2"><path d="M-.2-13h3.800V0H-.2z" fill="#3a4050"/><path d="M-.2-1.600H5V.6H-.2z" fill="#14161c"/></g>' +
    '<rect x="-10" y="-27" width="7" height="13" rx="2.800" fill="#b8492f"/><rect x="-10" y="-27" width="4" height="13" rx="2" fill="#d9674a"/><path d="M-6.500-12v-10a6.500 6.500 0 0 1 13 0v10z" fill="#fff"/><path d="M2-28.200a6.500 6.500 0 0 1 4.500 6.200v10H2z" fill="#d9dfe6"/><path d="M-1-28h2l1 9.500-2 2-2-2z" fill="#2b2f3a"/>' +
    '<g class="tgn"><path d="M-1.700-25.500h3.600v11h-3.600z" fill="#eef1f5"/><circle cx=".1" cy="-13.500" r="2" fill="#f6c9a0"/></g><circle cx="0" cy="-34.500" r="6.800" fill="#f6c9a0"/><path d="M-7-34.500a7 7 0 0 1 14-1.200q-4 1-7.400-2-2 2.700-6.600 3.200z" fill="#2b2f3a"/><circle cx="1" cy="-33.700" r=".95" fill="#2b2f3a"/><circle cx="4.600" cy="-33.700" r=".95" fill="#2b2f3a"/><path d="M1.500-31q1.500 1.200 3 0" fill="none" stroke="#a8603a" stroke-width=".8" stroke-linecap="round"/></g>';

  function kantor(c, malam) {
    var o = '', x, y;
    for (x = 0; x < 2; x++) for (y = 0; y < 2; y++) [280, 337].forEach(function (k) { o += '<rect x="' + (k + x * 11) + '" y="' + (74 + y * 19) + '" width="7.500" height="12" rx="1" fill="' + c.w + '"' + (malam ? ' class="jdl" style="animation-delay:-' + (x * 3 + y * 5 + k % 7) + 's"' : '') + '/>'; });
    [361, 370].forEach(function (k, i) { [72, 91].forEach(function (t) { o += poli([k + ' ' + (t + 1 - i * 3), (k + 5) + ' ' + (t - 1 - i * 3), (k + 5) + ' ' + (t + 11 - i * 3), k + ' ' + (t + 13 - i * 3)], c.w, ' opacity=".8"'); }); });
    return '<path d="M274 119h84l44-7-20-8z" opacity=".16"/>' +
      '<rect x="276" y="66" width="80" height="53" fill="#fff4dd"/>' + poli(['356 66', '380 58', '380 111', '356 119'], '#d9bf8f') + '<rect x="276" y="112" width="80" height="7" fill="#e6cfa3"/>' + poli(['356 112', '380 104', '380 111', '356 119'], '#bfa270') + o +
      poli(['271 67', '361 67', '385 58', '297 55'], '#d9674a') + poli(['271 67', '361 67', '361 71', '271 71'], '#b8492f') + poli(['361 67', '385 58', '385 62', '361 71'], '#8f3521') +
      /* serambi menjorok ke depan */
      poli(['331 62', '338 60', '338 118', '331 121'], '#cdb182') + '<rect x="301" y="62" width="30" height="59" fill="#fffaf0"/><path d="M309 121V88a7 7 0 0 1 14 0v33z" fill="#8a5c3b"/><path d="M316 81a7 7 0 0 1 7 7v33h-7z" fill="#6f4529"/><rect x="302" y="64" width="4" height="57" fill="#ecdcbc"/><rect x="326" y="64" width="4" height="57" fill="#ecdcbc"/>' +
      poli(['316 44', '324 42', '342 60', '335 63'], '#8f3521') + poli(['297 63', '316 44', '335 63'], '#d9674a') + poli(['302 61', '316 47.500', '330 61'], '#fff4dd') + '<circle cx="316" cy="57" r="3" fill="#ffb52e"/>' +
      '<text x="316" y="75" class="pk">KANTOR</text>' + poli(['299 121', '333 121', '335 124', '297 124'], '#efe2c8') + poli(['297 124', '335 124', '337 127', '295 127'], '#d8c6a2');
  }

  /* o = { p: 0..1, sec: { TWK: [k, n], ... }, jam } */
  var U0 = .125, terakhir = null;   // posisi pejalan terakhir: saat Beranda dibuka lagi ia berjalan dari sana
  function svg(o) {
    var f = fase(o.jam), c = L[f], p = Math.max(0, Math.min(1, o.p)), malam = f === 'malam', u = U0 + p * (.985 - U0), S = o.sec, t = titik(u), lg = '', b = '';
    if (malam) [[30, 24], [120, 18], [148, 52], [186, 26], [222, 46], [250, 16], [38, 78], [352, 20], [376, 48], [118, 74]].forEach(function (q, i) { b += '<circle class="btg" style="animation-delay:-' + (i * .7).toFixed(1) + 's" cx="' + q[0] + '" cy="' + q[1] + '" r="' + (i % 3 ? 1.1 : 1.7) + '" fill="#fff"/>'; });
    else { for (var i = 0; i < 12; i++) lg += '<path d="M-1.600-22L0-31 1.600-22z" transform="rotate(' + i * 30 + ')"/>'; b = '<g transform="translate(' + c.sx + ' ' + c.sy + ')"><g class="sinar" fill="' + c.m + '" opacity=".55">' + lg + '</g></g>'; }
    /* petak rumput menyempit ke cakrawala */
    var petak = ''; [-420, -250, -110, 20, 150, 290, 450, 640].forEach(function (x) { petak += 'M200 ' + CAKRA + 'L' + x + ' 240H' + (x + 62) + 'z'; });
    var benda = [[122, 133, .4, 0], [226, 141, .42, 1], [8, 146, .5, 0], [392, 142, .6, 1], [206, 182, .85, 0], [356, 160, .72, 0], [20, 190, .9, 1], [386, 204, 1.15, 1]].map(function (q, i) { return [q[1], tegak(q[0], q[1], q[2], (q[3] ? rindang : cemara)(c, i))]; });
    benda.push([198 - 2, tegak(118, 198, 1.08, papan('#c84a2d', '#8c2f1a', 'TWK', S.TWK))], [190, tegak(326, 192, 1, papan('#2777a6', '#17506f', 'TIU', S.TIU))], [151, tegak(50, 151, .88, papan('#2c8556', '#1a5a38', 'TKP', S.TKP))]);
    benda.push([t[1], '<g class="tgk org" data-y="' + f1(t[1]) + '" data-u="' + u + '" data-g="' + f1((t[1] - CAKRA) * GESER) + '"><g class="org2" transform="' + letakOrang(t) + '">' + ORANG + '</g></g>']);
    benda.sort(function (x, y) { return x[0] - y[0]; });
    var kun = ''; [[40, 60], [150, 130], [246, 206], [350, 170], [186, 214], [300, 214]].forEach(function (q, i) { kun += '<g transform="translate(' + q[0] + ' ' + q[1] + ')"><circle class="kng" style="animation-delay:-' + (i * 1.9).toFixed(1) + 's" r="1.800" fill="#ffe88a"/></g>'; });
    var burung = '<g class="brg"><path class="syp" d="M0 0q4-5 8 0 4-5 8 0-4-2.500-8 1.500Q4-2.500 0 0z"/><path class="syp" style="animation-delay:-.3s" d="M20 9q3-4 6 0 3-4 6 0-3-2-6 1-3-3-6-1z"/><path class="syp" style="animation-delay:-.5s" d="M-12 11q3-4 6 0 3-4 6 0-3-2-6 1-3-3-6-1z"/></g>';
    return '<svg class="pmd" viewBox="0 0 400 220" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Jalan menuju kantor, sudah ditempuh ' + Math.round(p * 100) + ' persen">' +
      '<defs><linearGradient id="pmL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c.a + '"/><stop offset=".55" stop-color="' + c.b + '"/></linearGradient><linearGradient id="pmT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c.t1 + '"/><stop offset="1" stop-color="' + c.t2 + '"/></linearGradient></defs>' +
      '<rect width="400" height="220" fill="url(#pmL)"/><g data-g="-5">' + b + '<circle cx="' + c.sx + '" cy="' + c.sy + '" r="28" fill="' + c.m + '" opacity=".2"/>' + (malam ? '<path d="M84 24a17 17 0 1 0 12 26 14 14 0 0 1-12-26z" fill="' + c.m + '"/>' : '<circle cx="' + c.sx + '" cy="' + c.sy + '" r="17" fill="' + c.m + '"/>') + '</g>' +
      '<g data-g="-7">' + awan(138, 44, .95, malam ? .16 : .9, 'aw1') + awan(206, 74, .6, malam ? .12 : .75, 'aw2') + '</g>' + (malam ? '' : burung) +
      '<g data-g="-4.500"><path d="M-30 122L22 84l26 16 38-34 44 40 30-20 48 34 40-26 44 24 40-30 58 34 40-10v40H-30z" fill="' + c.g4 + '"/></g>' +
      '<g data-g="-3"><path d="M-30 118Q46 88 100 108T206 100 300 96 430 104V150H-30z" fill="' + c.g3 + '"/></g>' +
      '<g data-g="-1.500"><path d="M-30 122Q60 98 150 114T290 108 430 112V150H-30z" fill="' + c.g2 + '"/></g>' +
      '<g class="tanah"><path d="M-60 120Q80 108 200 114T460 114V260H-60z" fill="url(#pmT)"/><path d="' + petak + '" fill="#fff" opacity=".07"/>' +
      '<path d="' + pita(0, 1, 1.1, 2.5) + '" fill="' + c.jt + '"/><path d="' + pita(0, 1, 1) + '" fill="' + c.j + '"/><path d="' + putus() + '" fill="' + c.jt + '"/><path class="jejak" d="' + pita(0, u, .42) + '" fill="#ffb52e"/></g>' +
      '<g data-g=".5">' + kantor(c, malam) + '<path d="M262 122V34" stroke="#d9cfb8" stroke-width="2.400" stroke-linecap="round"/><g class="bdr"><path d="M261 35q-8-4-14 0t-14 0v7q8 4 14 0t14 0z" fill="#e23d32"/><path d="M261 42q-8-4-14 0t-14 0v7q8 4 14 0t14 0z" fill="#fff"/></g></g>' +
      '<g class="panggung">' + benda.map(function (q) { return q[1]; }).join('') + '</g>' + (malam ? kun : '') +
      /* semak paling depan: bergeser paling jauh */
      '<g data-g="20"><path d="M-40 230v-18q12-14 26-4 10-14 24-2 14-6 18 8 8 2 8 16z" fill="' + c.p2 + '"/><path d="M-40 230v-10q14-10 26-1 12-8 22 2 12-2 14 9z" fill="' + c.p1 + '"/><path d="M448 230v-22q-16-12-28 0-12-10-24 2-14-4-18 10-6 2-6 10z" fill="' + c.p2 + '"/><path d="M448 230v-12q-18-9-28 0-12-6-20 4-12 0-12 8z" fill="' + c.p1 + '"/><g fill="#ffd873"><circle cx="12" cy="211" r="2.200"/><circle cx="26" cy="217" r="1.800"/><circle cx="396" cy="213" r="2.200"/></g></g></svg>';
  }
  function letakOrang(t) { return 'translate(' + f1(t[0]) + ' ' + f1(t[1]) + ') scale(' + (.5 + .62 * dekat(t[1])).toFixed(3) + ')'; }

  /* Menghidupkan pemandangan: pejalan melangkah ke posisinya, lapisan bergeser mengikuti penunjuk, guliran, dan ayunan pelan.
     Berhenti sendiri saat di luar layar, tab tersembunyi, atau halaman diganti. */
  function hidupkan(el) {
    if (!el) return;
    var org = el.querySelector('.org'), tujuan = +org.dataset.u;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { terakhir = tujuan; return; }
    var lapis = [].map.call(el.querySelectorAll('[data-g]'), function (x) { return [x, +x.dataset.g]; }), tanah = el.querySelector('.tanah'), jejak = el.querySelector('.jejak'), dalam = el.querySelector('.org2'), panggung = org.parentNode;
    var kartu = el.closest('.card'), dari = terakhir == null ? 0 : terakhir, lama = dari === tujuan ? 0 : 900 + 2200 * Math.abs(tujuan - dari), mulai = 0, px = 0, tunjuk = null, gulir = 0, tampak = true, id = 0, lalu = 0;
    terakhir = tujuan;
    function taruh(u) {
      var t = titik(u), g = (t[1] - CAKRA) * GESER; dalam.setAttribute('transform', letakOrang(t)); jejak.setAttribute('d', pita(0, Math.max(.004, u), .42));
      lapis.forEach(function (l) { if (l[0] === org) l[1] = g; });
      var sdr = [].slice.call(panggung.children).filter(function (x) { return x !== org; }), d = null; for (var i = 0; i < sdr.length; i++) if (+sdr[i].dataset.y > t[1]) { d = sdr[i]; break; }
      if (org.nextElementSibling !== d) panggung.insertBefore(org, d);
    }
    function langkah(w) {
      id = 0; if (!el.isConnected) { bersih(); return; }
      if (!tampak || document.hidden) return;
      id = requestAnimationFrame(langkah);
      if (w - lalu < 30) return; lalu = w;   // sekitar 30 gambar per detik: cukup halus, hemat baterai
      if (lama) {
        if (!mulai) { mulai = w; el.classList.add('jalan-cepat'); }
        var k = Math.min(1, (w - mulai) / lama), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; taruh(dari + (tujuan - dari) * e);
        if (k === 1) { lama = 0; el.classList.remove('jalan-cepat'); }
      }
      var tj = tunjuk == null ? Math.sin(w / 2600) * .6 + gulir : tunjuk; px += (tj - px) * .09;
      lapis.forEach(function (l) { l[0].style.transform = 'translateX(' + (px * l[1]).toFixed(2) + 'px)'; });
      tanah.style.transform = 'skewX(' + (Math.atan(px * GESER) * 57.296).toFixed(3) + 'deg)';
    }
    function jalan() { el.classList.toggle('diam', !tampak || document.hidden); if (!id && tampak && !document.hidden && el.isConnected) id = requestAnimationFrame(langkah); }
    function saatGulir() { if (!el.isConnected) return bersih(); var r = el.getBoundingClientRect(); gulir = Math.max(-1, Math.min(1, (r.top + r.height / 2) / window.innerHeight - .5)) * 1.2; }
    function bersih() { window.removeEventListener('scroll', saatGulir); document.removeEventListener('visibilitychange', jalan); if (io) io.disconnect(); cancelAnimationFrame(id); id = 0; }
    var io = window.IntersectionObserver ? new IntersectionObserver(function (l) { tampak = l[l.length - 1].isIntersecting; jalan(); }) : null;
    if (io) io.observe(el);
    kartu.addEventListener('pointermove', function (e) { var r = el.getBoundingClientRect(); tunjuk = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) * 2)); });
    ['pointerleave', 'pointercancel', 'pointerup'].forEach(function (n) { kartu.addEventListener(n, function () { tunjuk = null; }); });
    window.addEventListener('scroll', saatGulir, { passive: true }); document.addEventListener('visibilitychange', jalan);
    if (lama) taruh(dari); jalan();
  }

  /* ---------- Lukisan tiap kotak (200 x 120) ---------- */
  function lk(isi) { return '<svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + isi + '</svg>'; }
  function garis(l, w, t) { return '<path d="' + l + '" fill="none" stroke="' + w + '" stroke-width="' + (t || 2.5) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  var lukis = {
    materi: lk('<rect width="200" height="120" fill="#f6d9c4"/><path d="M0 92h200v28H0z" fill="#c98f66"/><path d="M0 92h200v4H0z" fill="#b57b53"/>' +
      '<g fill="#a63b22"><rect x="8" y="42" width="13" height="50" rx="2"/><rect x="36" y="38" width="10" height="54" rx="2" fill="#2c8556"/><rect x="22" y="50" width="13" height="42" rx="2" fill="#2777a6"/></g><path d="M8 50h13M8 54h13M22 58h13M36 47h10" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>' +
      '<ellipse cx="118" cy="103" rx="66" ry="6" opacity=".18"/><path d="M52 40q34-10 66 4 32-14 66-4v58q-34-9-66 4-32-13-66-4z" fill="#8c2f1a"/><path d="M56 36q32-9 62 5v56q-30-13-62-4z" fill="#fffaf0"/><path d="M180 36q-32-9-62 5v56q30-13 62-4z" fill="#fff"/><path d="M118 41v56q-7-4-14-5.500V37q8 1.500 14 4z" fill="#e4d6bd"/>' +
      garis('M65 49q18-4 34 1M65 59q18-4 34 1M65 69q18-4 34 1M65 79q12-3 22-1', '#cbb894') + garis('M131 78q16-5 38-2M131 86q12-4 28-3', '#cbb894') + '<path d="M133 68V50q16-5 34-3v18q-18-2-34 3z" fill="#ffe0a8"/><circle cx="143" cy="55" r="3" fill="#c84a2d"/><path d="M137 65l9-7 6 4 6-8 7 9q-14-1-28 2z" fill="#2c8556"/>' +
      '<path class="lk-pita" d="M158 33l12 .4V66l-6-6-6 6z" fill="#c84a2d"/>'),
    latihan: lk('<rect width="200" height="120" fill="#cfe8d6"/><g transform="rotate(-4 100 60)"><rect x="33" y="13" width="128" height="124" rx="4" opacity=".15"/><rect x="29" y="9" width="128" height="124" rx="4" fill="#fff"/><path d="M46 9v124" stroke="#ef9a8a" stroke-width="1.500"/><path d="M29 33h128M29 51h128M29 69h128M29 87h128M29 105h128" stroke="#cfe0ee" stroke-width="1.200"/>' +
      garis('M54 22h84', '#5c6b62', 3.5) + ['A', 'B', 'C', 'D', 'E'].map(function (x, i) { var y = 42 + i * 18, on = i === 2; return '<circle cx="60" cy="' + y + '" r="6.800" fill="' + (on ? '#2f7d54' : '#fff') + '" stroke="' + (on ? '#2f7d54' : '#8a978f') + '" stroke-width="1.600"/><text x="60" y="' + (y + 3.1) + '" fill="' + (on ? '#fff' : '#4c5a52') + '">' + x + '</text>' + garis('M74 ' + y + 'h' + [52, 38, 58, 44, 50][i], on ? '#2f7d54' : '#c3cdc6', 3); }).join('') + '</g>' +
      '<g class="lk-pensil"><path d="M136 82l40-46 11 9.500-40 46-14 5z" fill="#ffb52e"/><path d="M141.500 86.500l40-46 5.500 5-40 46z" fill="#e0922a"/><path d="M136 82l11 9.500-14 5z" fill="#f6d9b0"/><path d="M134.500 91l4 3.300-5.500 2.200z" fill="#2b2f3a"/><path d="M176 36l5-6q4-3 8.500.800t2 8.200l-4.500 6.500z" fill="#e8836f"/></g>'),
    paket: lk('<rect width="200" height="120" fill="#bcdcef"/><path d="M0 98h200v22H0z" fill="#86b6d2"/><ellipse cx="100" cy="107" rx="58" ry="5" opacity=".18"/><path d="M84 88h32l4 18H80z" fill="#3b4a55"/><path d="M66 104h68v5H66z" fill="#2b3740"/><rect x="26" y="8" width="148" height="86" rx="8" fill="#2b3740"/><rect x="32" y="14" width="136" height="74" rx="3" fill="#f7fbfd"/>' +
      '<path d="M32 17a3 3 0 0 1 3-3h130a3 3 0 0 1 3 3v12H32z" fill="#2777a6"/><text x="52" y="25" fill="#fff">CAT</text><rect x="126" y="16.500" width="38" height="10" rx="5" fill="#fff"/><text x="145" y="24.600" fill="#c23f31">100:00</text>' +
      garis('M40 39h62M40 47h48', '#8fa3b0', 3.5) + [58, 68, 78].map(function (y, i) { return '<circle cx="43" cy="' + y + '" r="3" fill="' + (i === 1 ? '#2777a6' : '#fff') + '" stroke="#2777a6" stroke-width="1.400"/>' + garis('M51 ' + y + 'h' + [40, 48, 34][i], '#c5d3dc', 3); }).join('') +
      (function () { var o = ''; for (var i = 0; i < 20; i++) o += '<rect x="' + (114 + i % 5 * 10) + '" y="' + (36 + (i / 5 | 0) * 12) + '" width="8" height="9.500" rx="1.800" fill="' + (i < 8 ? '#2c8556' : i === 8 ? '#ffb52e' : '#d6e1e8') + '"' + (i === 8 ? ' class="lk-kedip"' : '') + '/>'; return o; })()),
    game: lk('<rect width="200" height="120" fill="#9bd8ee"/><path d="M0 62h200v58H0z" fill="#3f9fc4"/>' + garis('M10 78h16M172 74h18M20 104h14M166 106h20', '#a6e0f2', 2.5) + '<g class="lk-apung"><path d="M32 74l68-32 70 32v10l-70 32-68-32z" fill="#a8713f"/><path d="M100 106l70-32v10l-70 32z" fill="#82532b"/><path d="M32 74l68-32 70 32-70 32z" fill="#79c37c"/><path d="M58 86l70-32 9 4-70 32z" fill="#f3e0b4"/>' +
      /* gedung isometrik */
      '<path d="M52 72V46l17-8 17 8v26l-17 8z" fill="#e07a5a"/><path d="M69 54l17-8v26l-17 8z" fill="#b04d30"/><path d="M50 47l19-15 19 15-19 9z" fill="#8c2f1a"/><path d="M57 58l5 2.300v7L57 65zM76 60.500l5-2.300v7l-5 2.300z" fill="#ffe39a"/>' +
      '<path d="M112 84V50l14-7 14 7v34l-14 7z" fill="#5aa7d3"/><path d="M126 57l14-7v34l-14 7z" fill="#2f749d"/><path d="M112 50l14-7 14 7-14 7z" fill="#a9d6ee"/><path d="M116 60l5 2.500v5l-5-2.500zM116 71l5 2.500v5l-5-2.500zM131 62.500l5-2.500v5l-5 2.500zM131 73.500l5-2.500v5l-5 2.500z" fill="#ffe39a"/>' +
      '<path d="M100 63v-7" stroke="#7a5236" stroke-width="3"/><circle cx="100" cy="49" r="9" fill="#3c8a5b"/><circle cx="98" cy="47" r="6.500" fill="#5fb179"/><path d="M150 78v-7" stroke="#7a5236" stroke-width="3"/><circle cx="150" cy="66" r="7" fill="#3c8a5b"/></g><path class="lk-bintang" d="M164 14l4.200 8.600 9.400 1.300-6.800 6.600 1.700 9.400-8.500-4.500-8.500 4.500 1.700-9.400-6.800-6.600 9.400-1.300z" fill="#ffc53d" stroke="#d98f1a" stroke-width="1.500"/>'),
    panduan: lk('<rect width="200" height="120" fill="#d8dfd2"/><path d="M18 24l42-10 40 10 40-10 42 10v84l-42-8-40 8-40-8-42 8z" opacity=".16" transform="translate(3 4)"/><path d="M18 22l42-10v88l-42 8z" fill="#fbeec9"/><path d="M60 12l40 10v86l-40-8z" fill="#ead6a2"/><path d="M100 22l40-10v88l-40 8z" fill="#fbeec9"/><path d="M140 12l42 10v86l-42-8z" fill="#ead6a2"/>' +
      '<path d="M18 74q22-14 42-4t40-4v42l-40-8-42 8z" fill="#9fcf9c" opacity=".75"/><path d="M118 17q-4 18 10 24t12 18v-47z" fill="#93cbe2" opacity=".8"/><path d="M140 59q8-6 16-4t26-8V22l-42-10z" fill="#7fbdd6" opacity=".8"/><path class="lk-rute" d="M34 88q14-26 32-20t30-14 26 8 22 14" fill="none" stroke="#c84a2d" stroke-width="3.200" stroke-linecap="round" stroke-dasharray="1 7"/><path d="M34 90q-9-10-9-16a9 9 0 0 1 18 0q0 6-9 16z" fill="#2f7d54"/><circle cx="34" cy="74" r="3.300" fill="#fff"/>' +
      '<g transform="translate(154 78)"><circle cx="2" cy="3" r="25" opacity=".18"/><circle r="25" fill="#b98232"/><circle r="20" fill="#fffaf0"/><path d="M0-17v5M0 17v-5M-17 0h5M17 0h-5" stroke="#6b5a3a" stroke-width="2.200" stroke-linecap="round"/><g class="lk-jarum"><path d="M0-15L5 0H-5z" fill="#c84a2d"/><path d="M0 15L5 0H-5z" fill="#4c5a52"/></g><circle r="2.600" fill="#fff" stroke="#6b5a3a" stroke-width="1.200"/></g>')
  };
  window.SKDPemandangan = { svg: svg, fase: fase, hidupkan: hidupkan, lukis: lukis };
})();
