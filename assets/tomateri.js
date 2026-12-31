/* TO per Materi (#/to-materi): try out satu bagian saja (TWK, TIU, atau TKP).
 * Soal: kira-kira separuh soal khusus TO (data/to/*.js, SKD.soal['to-twk'] dst.), sisanya dari Latihan (data/j).
 * Aturan tetap: soal yang pernah dijawab di menu Latihan, kapan pun, TIDAK PERNAH dipakai di sini.
 * Kalau stok kurang, TO dibuat lebih pendek; soal Latihan yang sudah dikerjakan tidak dipakai sebagai cadangan.
 */
(function () {
  'use strict';
  var IC = window.SKDGambar.ic;
  var A = window.SKDApp, h = A.h, SEC = A.SEC;
  var JML = { TWK: 30, TIU: 35, TKP: 45 }, SARAN = { TWK: 20, TIU: 45, TKP: 30 };
  var TIPE = { faiz: 'Al Faiz', setara: 'Setara', sulit: 'Lebih sulit' };
  var KET = { faiz: 'Pola dan susunan materi seperti try out Al Faiz', setara: 'Setingkat soal ujian', sulit: 'Dinaikkan dari soal ujian' };
  /* Banyak soal tiap topik. Al Faiz mengikuti susunan Paket 16. */
  var RATA_TIU = { silogisme: 4, induktif: 3, analitis: 4, berhitung: 4, deret: 4, perbandingan: 1, cerita: 4, 'fig-serial': 3, 'fig-analogi': 2, 'fig-matriks': 3, kecukupan: 3 };
  var KUOTA = {
    TWK: { faiz: { nasionalisme: 4, integritas: 4, 'bela-negara': 4, konsensus: 12, bahasa: 6 }, lain: { nasionalisme: 6, integritas: 6, 'bela-negara': 6, konsensus: 6, bahasa: 6 } },
    TIU: { faiz: { silogisme: 2, induktif: 2, analitis: 4, berhitung: 4, deret: 4, cerita: 2, 'fig-serial': 2, 'fig-analogi': 3, 'fig-matriks': 3, 'analogi-kata': 2, kecukupan: 7 }, lain: RATA_TIU },
    TKP: { faiz: { pelayanan: 8, jejaring: 8, sosbud: 7, tik: 7, profesionalisme: 8, antiradikal: 7 }, lain: { pelayanan: 8, jejaring: 7, sosbud: 7, tik: 7, profesionalisme: 8, antiradikal: 8 } }
  };
  function kuota(b, tipe) { return KUOTA[b][tipe] || KUOTA[b].lain; }
  /* Soal Latihan TIU tidak punya tingkat Al Faiz: polanya sudah masuk ke soal setara. */
  function lvLatihan(b, tipe) { return b === 'TIU' && tipe === 'faiz' ? 'setara' : tipe; }

  /* ---------- Memilih soal ---------- */
  function pernahTO() {
    var o = {}; A.history().forEach(function (r) { if (r.bag) r.refs.forEach(function (x) { o[x] = 1; }); });
    return o;
  }
  function soalBaru(b, tipe, topik) {
    var sid = 'to-' + b.toLowerCase(), o = [];
    (SKD.soal[sid] || []).forEach(function (q, i) { var j = A.jenisById[q.j]; if (q.lv === tipe && j && j.topik === topik) o.push({ ref: sid + ':' + i, j: q.j, baru: 1 }); });
    return o;
  }
  function soalLatihan(b, tipe, topik) {
    var o = [];
    A.topikJenis(topik).forEach(function (j) {
      A.jenisRefs(j.id, lvLatihan(b, tipe)).forEach(function (r) { if (r.indexOf('j-') === 0 && !A.pernahLatihan(r)) o.push({ ref: r, j: j.id }); });
    });
    return o;
  }
  /* Ambil n soal, jenis yang paling sedikit terpakai didahulukan. */
  function ambil(stok, n, pakai, hit) {
    var out = [], per = {};
    A.shuffle(stok).forEach(function (x) { if (!pakai[x.ref]) (per[x.j] = per[x.j] || []).push(x); });
    while (out.length < n) {
      var ks = A.shuffle(Object.keys(per).filter(function (k) { return per[k].length; })); if (!ks.length) break;
      ks.sort(function (a, c) { return (hit[a] || 0) - (hit[c] || 0); });
      var x = per[ks[0]].pop(); hit[x.j] = (hit[x.j] || 0) + 1; pakai[x.ref] = 1; out.push(x);
    }
    return out;
  }
  function susun(b, tipe) {
    var k = kuota(b, tipe), sudah = pernahTO(), pakai = {}, hit = {}, per = {}, kurang = 0, ids = Object.keys(k);
    function segar(x) { return !sudah[x.ref]; }
    function lama(x) { return sudah[x.ref]; }
    ids.forEach(function (t) {
      var br = soalBaru(b, tipe, t), lt = soalLatihan(b, tipe, t), g = per[t] = ambil(br.filter(segar), Math.ceil(k[t] / 2), pakai, hit);
      /* urutan cadangan: Latihan yang belum pernah keluar di TO, soal baru sisanya, lalu yang pernah keluar di TO */
      [lt.filter(segar), br.filter(segar), lt.filter(lama), br.filter(lama)].forEach(function (s) { if (g.length < k[t]) Array.prototype.push.apply(g, ambil(s, k[t] - g.length, pakai, hit)); });
      kurang += k[t] - g.length;
    });
    ids.forEach(function (t) {      // topik yang habis digantikan topik lain di bagian yang sama
      if (kurang <= 0) return;
      var tb = ambil(soalLatihan(b, tipe, t).concat(soalBaru(b, tipe, t)), kurang, pakai, hit); kurang -= tb.length; Array.prototype.push.apply(per[t], tb);
    });
    var out = []; SKD.materi.forEach(function (m) { if (per[m.id]) out = out.concat(A.shuffle(per[m.id])); });
    return out;
  }
  A.susunTO = susun;
  /* TO dijeda, lalu sebagian soalnya sempat dikerjakan di Latihan: soal yang belum dijawab diganti. */
  A.P.segarkanTO = function (s) {
    var pakai = {}; s.refs.forEach(function (r) { pakai[r] = 1; });
    s.refs.forEach(function (r, i) {
      if (s.ans[i] != null || !A.pernahLatihan(r)) return;
      var id = SKD.jenisSoal(r), j = A.jenisById[id], st = soalLatihan(s.bag, s.tipe, j.topik), sm = st.filter(function (x) { return x.j === id && !pakai[x.ref]; });
      var x = ambil(sm.length ? sm : st, 1, pakai, {})[0]; if (!x) return;
      s.refs[i] = x.ref; delete s.ragu[i]; if (s.tm) delete s.tm[i];
    });
  };

  /* ---------- Halaman pilihan ---------- */
  var cfg = A.load('skd-to-cfg', null) || { b: 'TWK', tipe: 'faiz', w: 'saran', mnt: 30 };
  function simpanCfg() { try { localStorage.setItem('skd-to-cfg', JSON.stringify(cfg)); } catch (e) {} }
  function pilihan(nama, nilai, kini, judul, ket) {
    return '<label class="to-op' + (nilai === kini ? ' on' : '') + '"><input type="radio" name="' + nama + '" value="' + nilai + '"' + (nilai === kini ? ' checked' : '') + '><span><b>' + judul + '</b><small>' + ket + '</small></span></label>';
  }
  function halaman(b) {
    A.setNav('paket');
    if (SEC.indexOf(b) >= 0) cfg.b = b;
    gambar(false);
    A.ensureSec(cfg.b, function () { if (location.hash.indexOf('#/to-materi') === 0) gambar(true); });
  }
  function stok(b, tipe) {
    var n = 0, br = 0; Object.keys(kuota(b, tipe)).forEach(function (t) { n += soalLatihan(b, tipe, t).length; br += soalBaru(b, tipe, t).length; });
    return { lat: n, baru: br };
  }
  function gambar(siap) {
    var $a = A.root(), b = cfg.b, st = siap ? stok(b, cfg.tipe) : null, lalu = A.history().filter(function (r) { return r.bag === b; });
    $a.innerHTML = '<div class="btn-row" style="margin-bottom:12px"><a class="btn sm" href="#/paket">← Try Out</a></div>' +
      '<div class="page-hero b-' + b + '"><div><span class="hero-ikon">' + IC('target') + '</span><h1>TO per Materi</h1><p>Kerjakan satu bagian saja. Di akhir terlihat materi mana yang lemah.</p></div></div>' +
      '<div class="to-form"><div class="card"><h3>1. Bagian</h3><div class="to-grid">' + SEC.map(function (x) { return pilihan('toB', x, b, x, JML[x] + ' soal'); }).join('') + '</div>' +
      '<h3>2. Tipe soal</h3><div class="to-grid">' + Object.keys(TIPE).map(function (x) { return pilihan('toT', x, cfg.tipe, TIPE[x], KET[x]); }).join('') + '</div>' +
      '<h3>3. Waktu</h3><div class="to-grid">' + pilihan('toW', 'selesai', cfg.w, 'Sampai selesai', 'Tanpa batas, lama pengerjaan tetap dicatat') + pilihan('toW', 'saran', cfg.w, 'Rekomendasi', SARAN[b] + ' menit untuk ' + b) + pilihan('toW', 'sendiri', cfg.w, 'Ketik sendiri', 'Tentukan menitnya') + '</div>' +
      '<div class="to-mnt"' + (cfg.w === 'sendiri' ? '' : ' hidden') + '><label class="field" for="toMnt">Lama waktu (menit)</label><input class="nsel" id="toMnt" type="number" inputmode="numeric" min="1" max="300" value="' + cfg.mnt + '"></div>' +
      '<p class="small muted" id="toStok">' + (st ? 'Tersedia ' + st.baru + ' soal baru khusus TO dan ' + st.lat + ' soal Latihan yang belum pernah kamu kerjakan. Soal yang pernah dikerjakan di Latihan tidak akan muncul.' : 'Memuat soal ' + b + '…') + '</p>' +
      '<button class="btn primary big" id="toGo"' + (siap ? '' : ' disabled') + '>Mulai TO ' + b + ' →</button></div>' +
      (lalu.length ? '<div class="card"><h3 style="margin-top:0">TO ' + b + ' sebelumnya</h3>' + lalu.slice(0, 8).map(function (r) { return '<a class="to-lalu" href="#/hasil/' + r.id + '"><span><b>' + h(TIPE[r.tipe] || '') + '</b><small class="muted">' + A.fmtDate(r.date) + '</small></span><b>' + r.sc[b] + '<small class="muted"> / ' + r.refs.length * 5 + '</small></b></a>'; }).join('') + '</div>' : '') + '</div>' + A.footer();
    function ganti(nama, fn) { $a.querySelectorAll('[name=' + nama + ']').forEach(function (e) { e.onchange = function () { fn(e.value); simpanCfg(); var y = window.scrollY; $a.classList.add('tenang'); halaman(); window.scrollTo({ top: y, behavior: 'instant' }); var f = $a.querySelector('[name=' + nama + ']:checked'); if (f) f.focus({ preventScroll: true }); }; }); }
    ganti('toB', function (v) { cfg.b = v; }); ganti('toT', function (v) { cfg.tipe = v; }); ganti('toW', function (v) { cfg.w = v; });
    var im = document.getElementById('toMnt'); im.oninput = function () { var v = Math.round(+im.value); if (v >= 1 && v <= 300) { cfg.mnt = v; simpanCfg(); } };
    document.getElementById('toGo').onclick = function () {
      var mnt = cfg.w === 'saran' ? SARAN[b] : 0;
      if (cfg.w === 'sendiri') { mnt = Math.round(+im.value); if (!(mnt >= 1 && mnt <= 300)) { A.toast('Isi waktu 1 sampai 300 menit.'); im.focus(); return; } }
      var x = susun(b, cfg.tipe); if (!x.length) { A.toast('Soal untuk pilihan ini sudah habis dikerjakan.'); return; }
      function mulai() { A.startSession({ mode: 'simulasi', title: 'TO ' + b + ' · ' + TIPE[cfg.tipe], refs: x.map(function (y) { return y.ref; }), bag: b, tipe: cfg.tipe, durasi: mnt * 60000 }); }
      if (x.length < JML[b]) A.confirmBox('Soal tersisa ' + x.length, 'Sebagian besar soal tipe ini sudah kamu kerjakan di Latihan, jadi TO ini hanya berisi ' + x.length + ' dari ' + JML[b] + ' soal.', 'Tetap mulai', mulai); else mulai();
    };
  }
  A.P.toMateri = halaman;

  /* ---------- Hasil ---------- */
  function angka(x) { return (Math.round(x * 10) / 10).toString().replace('.', ','); }
  function dtk(s) { s = Math.round(s); return s < 60 ? s + ' dtk' : Math.floor(s / 60) + ' mnt' + (s % 60 ? ' ' + s % 60 + ' dtk' : ''); }
  function perTopik(recs, b) {
    var m = {};
    window.SKDAnalisis.olah(recs).soal.forEach(function (x) {
      if (x.b !== b) return;
      var t = m[x.j.topik] || (m[x.j.topik] = { m: A.materiById[x.j.topik], n: 0, jw: 0, ok: 0, pt: 0, d: 0, nd: 0, s: 0 });
      t.n++; if (x.a == null) return;
      t.jw++; t.pt += x.pt; if (x.ok) t.ok++; if (x.d) { t.d += x.d; t.s += x.s; t.nd++; }
    });
    return Object.keys(m).map(function (k) { var t = m[k]; t.p = t.jw ? t.pt / t.jw / 5 : null; t.st = t.p == null ? 'kosong' : t.p >= (b === 'TKP' ? .9 : .8) ? 'kuat' : 'lemah'; return t; })
      .sort(function (a, c) { return (a.p == null ? 2 : a.p) - (c.p == null ? 2 : c.p) || c.jw - a.jw; });
  }
  function hasilT(t, b) { return t.p == null ? 'Belum dijawab' : (b === 'TKP' ? 'rata-rata ' + angka(t.pt / t.jw) + ' poin' : t.ok + ' dari ' + t.jw + ' benar') + (t.n > t.jw ? ' · ' + (t.n - t.jw) + ' kosong' : ''); }
  var LB = { kuat: ['ok', 'Kuat'], lemah: ['bad', 'Lemah'], kosong: ['abu', 'Kosong'] };
  function tabel(list, b) {
    return list.map(function (t) {
      var lambat = t.nd && t.d > t.s * 1.25;
      return '<div class="to-row"><div class="to-nm">' + A.ikon(t.m.id) + '<div><b>' + h(t.m.n) + '</b><span class="small muted">' + hasilT(t, b) + '</span></div><span class="badge ' + LB[t.st][0] + '">' + LB[t.st][1] + '</span></div>' +
        '<div class="bar"><span style="width:' + Math.round((t.p || 0) * 100) + '%;background:var(--' + (t.st === 'lemah' ? 'bad' : 'ok') + ')"></span></div>' +
        '<div class="to-kk small"><span class="muted">' + (t.nd ? 'Rata-rata <b class="' + (lambat ? 'lama' : '') + '">' + dtk(t.d / t.nd) + '</b> per soal, saran ' + dtk(t.s / t.nd) : '') + '</span><span><a href="#/materi/' + t.m.id + '">Materi</a> · <a href="#/latihan/' + t.m.id + '">Latihan</a></span></div></div>';
    }).join('');
  }
  function deret(a) { return a.length < 3 ? a.join(' dan ') : a.slice(0, -1).join(', ') + ', dan ' + a[a.length - 1]; }
  function simpul(list, b) {
    var ada = list.filter(function (t) { return t.p != null; }); if (!ada.length) return 'Belum ada soal yang dijawab, jadi kekuatanmu di ' + b + ' belum bisa dinilai.';
    var lm = ada.filter(function (t) { return t.st === 'lemah'; }), min = ada[0], max = ada[ada.length - 1];
    function nm(t) { return '<b>' + h(t.m.n) + '</b> (' + hasilT(t, b).split(' · ')[0] + ')'; }
    if (!lm.length) return 'Semua materi ' + b + ' yang diuji sudah kuat. Yang masih bisa dinaikkan: ' + nm(min) + '.';
    var bw = ada.filter(function (t) { return Math.abs(t.p - min.p) < .001; });
    return 'Di ' + b + ', kamu paling lemah di materi ' + deret(bw.slice(0, 3).map(nm)) + '.' + (max.p > min.p ? ' Nilai tertinggi di ' + nm(max) + '.' : '');
  }
  A.P.hasilTO = function (r, sc) {
    A.setNav('');
    var b = r.bag, s = sc.sec[b], pg = A.PG[b], cukup = r.refs.length === JML[b], $a = A.root(), list = perTopik([r], b), nb = r.refs.filter(function (x) { return x.indexOf('to-') === 0; }).length;
    var semua = A.history().filter(function (x) { return x.bag === b; }), gab = semua.length > 1 ? perTopik(semua, b) : null;
    $a.innerHTML = '<div class="btn-row" style="margin-bottom:12px"><a class="btn sm" href="#/">← Beranda</a><a class="btn sm" href="#/to-materi/' + b + '">TO per Materi</a></div>' +
      '<div class="card to-kop"><div class="sec-score">' + A.ring(s.skor, s.max, '/ ' + s.max, 'var(--' + b.toLowerCase() + ')') + '<div><h1>' + h(r.title) + '</h1><div class="small muted">' + A.fmtDate(r.date) + ' · selesai dalam ' + A.fmtTime(r.dur) + (r.batas ? ' dari ' + Math.round(r.batas / 60000) + ' menit' : ', tanpa batas waktu') + '</div><div class="small" style="margin-top:6px">' +
      (b === 'TKP' ? 'Poin 5: <b>' + s.benar + '</b> · Poin 1–4: ' + s.salah : 'Benar <b>' + s.benar + '</b> · Salah ' + s.salah) + ' · Kosong ' + s.kosong + '</div>' +
      (cukup ? '<div class="small" style="margin-top:6px">Ambang batas ' + b + ' ' + pg + ': ' + (s.skor >= pg ? '<b style="color:var(--ok)">memenuhi</b>' : '<b style="color:var(--bad)">kurang ' + (pg - s.skor) + ' poin</b>') + '</div>' : '') + '</div></div>' +
      '<div class="btn-row"><a class="btn primary" href="#/bahas/' + r.id + '">Lihat pembahasan</a><a class="btn" href="#/to-materi/' + b + '">TO baru</a></div></div>' +
      '<div class="section-title"><h2>Materi terlemah sampai terkuat</h2></div><div class="card"><p class="to-simpul">' + simpul(list, b) + '</p>' + tabel(list, b) +
      '<p class="small muted" style="margin-bottom:0">Kuat: ' + (b === 'TKP' ? 'rata-rata minimal 4,5 poin' : 'minimal 80% benar') + '. Soal kosong tidak dihitung sebagai kelemahan. TO ini berisi ' + nb + ' soal baru dan ' + (r.refs.length - nb) + ' soal dari Latihan.</p></div>' +
      (gab ? '<details class="card lipat"><summary>' + IC('grafik') + '<b>Gabungan ' + semua.length + ' TO ' + b + '</b><span class="small muted">kesimpulan lebih kuat</span></summary><p class="to-simpul">' + simpul(gab, b) + '</p>' + tabel(gab, b) + '</details>' : '') +
      window.SKDAnalisis.html([r], sc, cukup ? A.PG : null) + A.footer();
    window.SKDAnalisis.bind($a);
  };
})();
