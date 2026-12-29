/* Ikon satu gaya dan pemandangan beranda. Semua digambar sebagai SVG supaya ikut warna tema dan tetap tampil tanpa internet.
   Kelas "d" = bidang berwarna lembut di belakang garis. */
(function () {
  'use strict';
  function d(p) { return '<path class="d" d="' + p + '"/>'; }
  function g(p) { return '<path d="' + p + '"/>'; }
  var I = {
    rumah: d('M5 11v9h14v-9l-7-6z') + g('M3 12l9-8 9 8M5 10.5V20h14v-9.5M10 20v-5h4v5'),
    buku: d('M12 6C10 4.6 7 4 3 4v14c4 0 7 .6 9 2 2-1.400 5-2 9-2V4c-4 0-7 .6-9 2z') + g('M12 6C10 4.6 7 4 3 4v14c4 0 7 .6 9 2 2-1.4 5-2 9-2V4c-4 0-7 .6-9 2zM12 6v14'),
    lampu: d('M12 3a6.500 6.500 0 0 0-4 11.600V17h8v-2.400A6.500 6.500 0 0 0 12 3z') + g('M12 3a6.500 6.500 0 0 0-4 11.600V17h8v-2.400A6.500 6.500 0 0 0 12 3zM9.500 20.500h5M12 17v-5'),
    pensil: d('M4 20l1-4.500L16 4.500 19.500 8 8.500 19z') + g('M4 20l1-4.500L16 4.500 19.500 8 8.500 19zM13.500 7l3.500 3.500'),
    target: '<circle class="d" cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    grafik: d('M4 12h4v8H4zM10 5h4v15h-4zM16 9h4v11h-4z') + g('M4 12h4v8H4zM10 5h4v15h-4zM16 9h4v11h-4z'),
    kompas: '<circle class="d" cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="9"/>' + g('M15.500 8.500l-2 5-5 2 2-5z'),
    medali: '<circle class="d" cx="12" cy="15" r="6"/><circle cx="12" cy="15" r="6"/>' + g('M8.500 10L5 3h5l2 4.500L14 3h5l-3.500 7M10 15l1.500 1.500L14.500 13.500'),
    api: d('M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2.500 1.500-4 2.500-5 .3 1.500 1 2.300 2 2.500C10 8.500 10.500 5.500 12 3z') + g('M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2.500 1.500-4 2.500-5 .3 1.500 1 2.300 2 2.500C10 8.500 10.500 5.500 12 3z'),
    kalender: d('M4 6h16v14H4z') + g('M4 6h16v14H4zM4 10.500h16M8.500 3.500V8M15.500 3.500V8M8 15h3'),
    orang: d('M4.500 20.500c.5-4.500 3.500-6.500 7.500-6.500s7 2 7.500 6.500z') + '<circle cx="12" cy="8" r="4"/>' + g('M4.500 20.500c.5-4.500 3.500-6.500 7.500-6.500s7 2 7.500 6.500'),
    tema: d('M12 3a9 9 0 0 0 0 18z') + '<circle cx="12" cy="12" r="9"/>' + g('M12 3v18M12 8h5.500M12 12h7M12 16h5.500'),
    jeda: g('M8.500 5v14M15.500 5v14'),
    jam: '<circle class="d" cx="12" cy="13" r="8"/><circle cx="12" cy="13" r="8"/>' + g('M12 9v4l2.500 2M9.500 2.500h5'),
    ulang: g('M4.500 12a7.500 7.500 0 0 1 13-5l2 2M19.500 4v5h-5M19.500 12a7.500 7.500 0 0 1-13 5l-2-2M4.500 20v-5h5'),
    acak: g('M3 7h3.500c4 0 6 10 10 10H21M3 17h3.500c1.500 0 2.700-1.400 3.700-3.200M13.500 9.500C14.400 8 15.400 7 16.500 7H21M18.500 4.500L21 7l-2.500 2.500M18.500 14.500L21 17l-2.500 2.500'),
    petir: d('M13 3L5 13.500h6L10 21l9-11h-6.500z') + g('M13 3L5 13.500h6L10 21l9-11h-6.500z'),
    tangga: d('M3 20v-4h6v-5h6V6h6v14z') + g('M3 20v-4h6v-5h6V6h6M3 20h18V6'),
    awas: d('M12 4L2.500 20h19z') + g('M12 4L2.500 20h19zM12 10v4.500M12 17.200v.1'),
    catatan: d('M5 3.500h10l4 4v13H5z') + g('M5 3.500h10l4 4v13H5zM9 10h6M9 13.500h6M9 17h3.500'),
    pin: d('M8 3.500h8l-1 6 3 4H6l3-4z') + g('M8 3.500h8l-1 6 3 4H6l3-4zM12 13.500V21'),
    piala: d('M7 4h10v6a5 5 0 0 1-10 0z') + g('M7 4h10v6a5 5 0 0 1-10 0zM7 6H4c0 3 1 5 3.500 5M17 6h3c0 3-1 5-3.500 5M12 15v4M8 20h8'),
    jempol: d('M8 11l4-7.500c1.500 0 2.300 1 2 2.500L13.500 9H19c1 0 1.600.9 1.400 1.800L19 18c-.2 1-1 1.500-2 1.500H8z') + g('M8 11l4-7.500c1.500 0 2.300 1 2 2.500L13.500 9H19c1 0 1.600.9 1.400 1.800L19 18c-.2 1-1 1.500-2 1.500H8zM8 11H4v8.500h4z'),
    seret: g('M8 7h8M8 12h8M8 17h8'),
    naik: g('M6 14.5l6-6 6 6'),
    turun: g('M6 9.5l6 6 6-6'),
    silang: g('M6 6l12 12M18 6L6 18'),
    centang: g('M4.500 12.500l5 5L19.500 7'),
    game: d('M7 7h10a5 5 0 0 1 4.500 6l-.8 4a2.300 2.300 0 0 1-4 1L15 16H9l-1.700 2a2.300 2.300 0 0 1-4-1l-.8-4A5 5 0 0 1 7 7z') + g('M7 7h10a5 5 0 0 1 4.500 6l-.8 4a2.300 2.300 0 0 1-4 1L15 16H9l-1.700 2a2.300 2.300 0 0 1-4-1l-.8-4A5 5 0 0 1 7 7zM8 10v3.500M6.300 11.700h3.500M15.500 13h.1M17.500 10.700h.1'),
    roket: d('M12 3c3 2 4.500 5 4.500 8.500L15 16H9l-1.500-4.500C7.500 8 9 5 12 3z') + g('M12 3c3 2 4.500 5 4.500 8.500L15 16H9l-1.500-4.500C7.500 8 9 5 12 3zM7.700 12L5 15v3l4-2M16.300 12l2.700 3v3l-4-2M12 19v2.500') + '<circle cx="12" cy="9.500" r="1.500"/>',
    obrolan: d('M3.500 5h17v11.500H11L6.500 20.500v-4h-3z') + g('M3.500 5h17v11.500H11L6.500 20.500v-4h-3zM8 9.500h8M8 12.500h5'),
    angka: d('M4 4h16v16H4z') + g('M4 4h16v16H4zM8 9h2v6M13.500 9h3l-3 6h3'),
    bentuk: d('M12 3l5 8H7z') + g('M12 3l5 8H7zM4 14h6.500v6.500H4z') + '<circle cx="17" cy="17.200" r="3.400"/>',
    gedung: d('M4 10l8-5.500L20 10v10H4z') + g('M3 10l9-6 9 6zM5 10v9M9.700 10v9M14.300 10v9M19 10v9M3 20h18'),
    otak: d('M12 5C9 2.500 5.500 5 6 8c-3 1-3 5.500-.5 7-.5 3.500 4 5.500 6.500 3 2.500 2.500 7 .5 6.500-3 2.500-1.500 2.500-6-.5-7 .5-3-3-5.500-6-3z') + g('M12 5C9 2.500 5.500 5 6 8c-3 1-3 5.500-.5 7-.5 3.500 4 5.500 6.500 3 2.500 2.500 7 .5 6.500-3 2.500-1.500 2.500-6-.5-7 .5-3-3-5.500-6-3zM12 5v13M9 9.500c.3 1.300 1.300 2 3 2M15 13c-.3 1.200-1.300 1.800-3 1.800'),
    hati: d('M12 20C5 15.500 3 12 3 8.700 3 4.500 9 3 12 7.500 15 3 21 4.500 21 8.700 21 12 19 15.500 12 20z') + g('M12 20C5 15.500 3 12 3 8.700 3 4.500 9 3 12 7.500 15 3 21 4.500 21 8.700 21 12 19 15.500 12 20z'),
    bendera: d('M6 4h13v5H6z') + g('M6 21V4h13v10H6M6 9h13'),
    perisai: d('M12 3l8 3v6c0 4.500-3.500 7.500-8 9-4.500-1.500-8-4.500-8-9V6z') + g('M12 3l8 3v6c0 4.500-3.500 7.500-8 9-4.500-1.500-8-4.500-8-9V6zM8.500 12l2.500 2.500 4.500-5'),
    bintang: d('M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z') + g('M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z'),
    naskah: d('M7 4h12v13H7z') + g('M7 17V6a2 2 0 0 0-4 0v2h4M5 4h12a2 2 0 0 1 2 2v11M7 17h14v1a2.500 2.500 0 0 1-2.500 2.500H9.500A2.500 2.500 0 0 1 7 18zM10.500 8.500h5M10.500 12h5'),
    rantai: g('M10 14a4 4 0 0 0 5.700 0l3-3A4 4 0 0 0 13 5.300l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3A4 4 0 0 0 11 18.700l1-1'),
    kaca: '<circle class="d" cx="10.500" cy="10.500" r="6.500"/><circle cx="10.500" cy="10.500" r="6.500"/>' + g('M15.500 15.500L21 21'),
    puzzle: d('M4 8h4.500a2.200 2.200 0 1 1 4 0H17v4.500a2.200 2.200 0 1 1 0 4V20H4z') + g('M4 8h4.500a2.200 2.200 0 1 1 4 0H17v4.500a2.200 2.200 0 1 1 0 4V20H4z'),
    hitung: d('M5 3h14v18H5z') + g('M5 3h14v18H5zM8.500 7h7M8.500 12h.1M12 12h.1M15.500 12h.1M8.500 16.500h.1M12 16.500h.1M15.500 16.500h.1'),
    timbang: d('M3 13h7a3.500 3.500 0 0 1-7 0zM14 13h7a3.500 3.500 0 0 1-7 0z') + g('M12 4v16M8 20h8M6.500 7h11M6.500 7L3 13h7zM17.500 7L14 13h7zM3 13a3.500 3.500 0 0 0 7 0M14 13a3.500 3.500 0 0 0 7 0'),
    petak: d('M4 4h7v7H4zM13 13h7v7h-7z') + g('M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'),
    huruf: d('M3 5h18v14H3z') + g('M3 5h18v14H3zM6.500 15.500L9 8.500l2.500 7M7.400 13.200h3.200M14.500 8.500v7h2.200a1.900 1.900 0 0 0 0-3.800h-2.200 1.800a1.600 1.600 0 0 0 0-3.200z'),
    ukur: d('M3 15L15 3l6 6L9 21z') + g('M3 15L15 3l6 6L9 21zM7 11l2 2M10 8l3 3M13 5l2 2'),
    jaring: '<circle class="d" cx="12" cy="6" r="3"/><circle cx="12" cy="6" r="3"/><circle cx="5.500" cy="17.500" r="3"/><circle cx="18.500" cy="17.500" r="3"/>' + g('M10.500 8.600L7 15M13.500 8.600L17 15M8.500 17.500h7'),
    warga: d('M2.500 20c.3-3.700 2.300-5.500 5.500-5.500s5.200 1.800 5.500 5.500z') + '<circle cx="8" cy="9" r="3.200"/><circle cx="16.500" cy="8" r="2.700"/>' + g('M2.500 20c.3-3.700 2.300-5.500 5.500-5.500s5.200 1.800 5.500 5.500zM15 13.600c3.600-.6 6.200 1.200 6.500 5.400h-4.500'),
    laptop: d('M5 5h14v10H5z') + g('M5 5h14v10H5zM2.500 19h19l-2.500-4H5z'),
    tas: d('M3.500 8h17v11.500h-17z') + g('M3.500 8h17v11.500h-17zM8.500 8V5h7v3M3.500 13h17M12 12v2.500')
  };
  function ic(n, k) { return '<svg class="ic' + (k ? ' ' + k : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (I[n] || I.buku) + '</svg>'; }

  /* ---------- Pemandangan "Jalan menuju kantor" ----------
     Jalan terisi sesuai p (0..1); langit mengikuti jam; papan tiap bagian menunjukkan jumlah jenis yang dikuasai. */
  var RUAS = [[[-12, 212], [70, 232], [118, 206], [96, 178]], [[96, 178], [78, 154], [150, 146], [204, 158]], [[204, 158], [262, 170], [292, 150], [268, 130]], [[268, 130], [252, 116], [292, 108], [318, 107]]];
  function titik(u) {   // titik pada jalan menurut panjang, bukan menurut parameter kurva
    var pts = [], total = 0;
    RUAS.forEach(function (r) {
      for (var i = pts.length ? 1 : 0; i <= 24; i++) {
        var t = i / 24, m = 1 - t, a = m * m * m, b = 3 * m * m * t, c = 3 * m * t * t, e = t * t * t;
        var x = a * r[0][0] + b * r[1][0] + c * r[2][0] + e * r[3][0], y = a * r[0][1] + b * r[1][1] + c * r[2][1] + e * r[3][1], q = pts[pts.length - 1];
        if (q) total += Math.sqrt((x - q[0]) * (x - q[0]) + (y - q[1]) * (y - q[1]));
        pts.push([x, y, total]);
      }
    });
    var cari = total * u, k = pts.length - 1;
    for (var j = 0; j < pts.length; j++) if (pts[j][2] >= cari) { k = j; break; }
    return pts[k];
  }
  function fase(jam) { return jam >= 5 && jam < 11 ? 'pagi' : jam >= 11 && jam < 15 ? 'siang' : jam >= 15 && jam < 18 ? 'sore' : 'malam'; }
  var L = {
    pagi: { a: '#bfe3f5', b: '#ffe9cf', s: 1, sx: 74, sy: 62, m: '#ffd873', g3: '#b7d8c4', g2: '#8fc79f', g1: '#6db582', w: '#5b8fb0' },
    siang: { a: '#8fd0f2', b: '#dff3fb', s: 1, sx: 92, sy: 36, m: '#ffd34d', g3: '#aed8bd', g2: '#82c394', g1: '#5fae76', w: '#4f86a8' },
    sore: { a: '#f7a97c', b: '#ffe0a8', s: 1, sx: 62, sy: 84, m: '#ff8a55', g3: '#c79a86', g2: '#8fa877', g1: '#6b9767', w: '#ffe39a' },
    malam: { a: '#1d2858', b: '#45549a', s: 0, sx: 78, sy: 40, m: '#fff0bd', g3: '#33497f', g2: '#2c5a63', g1: '#2f6f58', w: '#ffd873' }
  };
  function pohon(x, y, s, w) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-2 0h4v-8h-4z" fill="#7a5236"/><path d="M0-34L10-18H6L13-6H-13L-6-18H-10z" fill="' + w + '"/></g>'; }
  function awan(x, y, s, o, k) { return '<g class="' + k + '"><path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0 0a9 9 0 0 1 9-9 13 13 0 0 1 25-2 10 10 0 0 1 14 11z" fill="#fff" opacity="' + o + '"/></g>'; }
  function papan(x, y, w, b, isi, tuntas) {
    return '<g transform="translate(' + x + ' ' + y + ')"><ellipse cx="0" cy="1" rx="9" ry="2.500" opacity=".18"/><path d="M-2 0h4v-20h-4z" fill="#8a5c3b"/><rect x="-25" y="-43" width="50" height="26" rx="6" fill="#6f4529"/><rect x="-25" y="-45" width="50" height="25" rx="6" fill="' + w + '"/>' +
      '<text x="0" y="-34.500" class="pp">' + b + '</text><text x="0" y="-24.500" class="pp2">' + (tuntas ? 'tuntas' : isi) + '</text></g>';
  }
  /* o = { p: 0..1, sec: { TWK: [k, n], ... }, jam } */
  function pemandangan(o) {
    var f = fase(o.jam), c = L[f], p = Math.max(0, Math.min(1, o.p)), malam = f === 'malam', t = titik(.09 + p * .85), jejak = Math.max(.001, .09 + p * .85) * 100;
    var jalan = 'M' + RUAS[0][0].join(' ') + RUAS.map(function (r) { return 'C' + r[1].join(' ') + ' ' + r[2].join(' ') + ' ' + r[3].join(' '); }).join('');
    var bintang = '';
    if (malam) [[30, 24], [120, 18], [148, 52], [186, 26], [222, 46], [250, 16], [38, 78], [352, 20], [376, 48], [110, 74]].forEach(function (b, i) { bintang += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + (i % 3 ? 1.1 : 1.7) + '" fill="#fff" opacity="' + (i % 2 ? .6 : .95) + '"/>'; });
    var jendela = '';
    [282, 299, 338, 355].forEach(function (x) { [66, 84].forEach(function (y) { jendela += '<rect x="' + x + '" y="' + y + '" width="10" height="11" rx="1.500" fill="' + c.w + '"/>'; }); });
    var S = o.sec;
    return '<svg class="pmd" viewBox="0 0 400 220" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Jalan menuju kantor, sudah ditempuh ' + Math.round(p * 100) + ' persen">' +
      '<defs><linearGradient id="pmL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c.a + '"/><stop offset=".62" stop-color="' + c.b + '"/></linearGradient></defs>' +
      '<rect width="400" height="220" fill="url(#pmL)"/>' + bintang +
      '<circle cx="' + c.sx + '" cy="' + c.sy + '" r="30" fill="' + c.m + '" opacity=".22"/>' + (malam ? '<path d="M84 24a17 17 0 1 0 12 26 14 14 0 0 1-12-26z" fill="' + c.m + '"/>' : '<circle cx="' + c.sx + '" cy="' + c.sy + '" r="17" fill="' + c.m + '"/>') +
      awan(138, 46, .95, malam ? .16 : .85, 'aw1') + awan(206, 78, .6, malam ? .12 : .7, 'aw2') +
      '<path d="M0 118Q46 82 100 108T206 98 300 92 400 104V220H0z" fill="' + c.g3 + '"/>' +
      '<path d="M0 146Q70 112 150 134T290 112 400 116V220H0z" fill="' + c.g2 + '"/>' +
      pohon(30, 142, .8, malam ? '#1f4a4a' : '#4f9a6c') + pohon(52, 138, .6, malam ? '#1f4a4a' : '#4f9a6c') + pohon(168, 136, .7, malam ? '#1f4a4a' : '#4f9a6c') + pohon(236, 126, .55, malam ? '#1f4a4a' : '#4f9a6c') +
      /* gedung kantor */
      '<path d="M270 110h108v-3H270z" fill="#000" opacity=".12"/><rect x="274" y="58" width="100" height="50" fill="#fff4dd"/><rect x="274" y="100" width="100" height="8" fill="#e6cfa3"/>' + jendela +
      '<rect x="312" y="54" width="24" height="54" fill="#fffaf0"/><path d="M308 56l16-14 16 14z" fill="#cf5a3c"/><path d="M268 58h40v-5h-36zM340 53h36l4 5h-40z" fill="#cf5a3c"/><path d="M317 108V86a7 7 0 0 1 14 0v22z" fill="#8a5c3b"/><circle cx="324" cy="66" r="4" fill="#ffcf5a"/>' +
      '<path d="M390 116V34" stroke="#f2ead8" stroke-width="2.400" stroke-linecap="round"/><g class="bdr"><path d="M389 35q-8-4-14 0t-14 0v7q8 4 14 0t14 0z" fill="#e23d32"/><path d="M389 42q-8-4-14 0t-14 0v7q8 4 14 0t14 0z" fill="#fff"/></g>' +
      '<path d="M0 182Q90 150 190 150T400 122V220H0z" fill="' + c.g1 + '"/>' +
      '<path d="' + jalan + '" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="25" transform="translate(0 3)"/><path d="' + jalan + '" fill="none" stroke="' + (malam ? '#d9c79b' : '#f7e6bd') + '" stroke-width="22" stroke-linecap="round"/>' +
      '<path d="' + jalan + '" fill="none" stroke="#c9ab6c" stroke-width="2" stroke-dasharray="7 8"/>' +
      '<path class="jejak" pathLength="100" d="' + jalan + '" fill="none" stroke="#ffb52e" stroke-width="9" stroke-linecap="round" stroke-dasharray="' + jejak.toFixed(1) + ' 200"/>' +
      papan(48, 186, '#c84a2d', 'TWK', S.TWK[0] + '/' + S.TWK[1], S.TWK[0] === S.TWK[1]) + papan(158, 204, '#2777a6', 'TIU', S.TIU[0] + '/' + S.TIU[1], S.TIU[0] === S.TIU[1]) + papan(330, 186, '#2c8556', 'TKP', S.TKP[0] + '/' + S.TKP[1], S.TKP[0] === S.TKP[1]) +
      pohon(382, 206, 1, malam ? '#1d4f43' : '#3f8f62') + pohon(232, 212, .8, malam ? '#1d4f43' : '#3f8f62') +
      /* pejalan: hitam putih, seragam peserta ujian */
      '<g transform="translate(' + t[0].toFixed(1) + ' ' + t[1].toFixed(1) + ')"><ellipse cx="0" cy="2" rx="9" ry="2.600" opacity=".22"/><path d="M-4-12h3.600V1H-4zM.6-12h3.600V1H.6z" fill="#2b2f3a"/><rect x="-9" y="-25" width="6" height="12" rx="2.500" fill="#cf5a3c"/><path d="M-6.500-12v-9a6.500 6.500 0 0 1 13 0v9z" fill="#fff" stroke="#d8d2c4" stroke-width=".6"/><path d="M-1-27h2l1 9-2 2-2-2z" fill="#2b2f3a"/><circle cx="0" cy="-33" r="6.500" fill="#f6c9a0"/><path d="M-6.800-33a6.800 6.800 0 0 1 13.600-1.200q-4 1-7.200-2-2 2.700-6.400 3.200z" fill="#2b2f3a"/><circle cx="2" cy="-32.500" r=".9" fill="#2b2f3a"/><circle cx="-2" cy="-32.500" r=".9" fill="#2b2f3a"/></g></svg>';
  }
  window.SKDGambar = { ic: ic, pemandangan: pemandangan, fase: fase };
})();
