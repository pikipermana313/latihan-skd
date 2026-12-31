/* Kotak 3: Latihan Soal — satu soal per halaman, jawaban dan penjelasan langsung muncul. */
(function () {
  'use strict';
  var IC = window.SKDGambar.ic;
  var A = window.SKDApp, h = A.h, L = A.L, Q = A.Q, SEC = A.SEC;
  var IKON = { nasionalisme: 'bendera', integritas: 'perisai', 'bela-negara': 'bintang', konsensus: 'naskah', bahasa: 'pensil', silogisme: 'rantai', induktif: 'kaca', analitis: 'puzzle', berhitung: 'hitung', deret: 'angka', perbandingan: 'timbang', cerita: 'buku', 'fig-serial': 'bentuk', 'fig-analogi': 'ulang', 'fig-matriks': 'petak', 'analogi-kata': 'huruf', verbal: 'obrolan', kecukupan: 'ukur', 'deret-huruf': 'huruf', pelayanan: 'orang', jejaring: 'jaring', sosbud: 'warga', tik: 'laptop', profesionalisme: 'tas', antiradikal: 'hati' };
  var IKON_B = { TWK: IC('gedung'), TIU: IC('otak'), TKP: IC('hati') };
  A.ikon = function (topik) { return IC(IKON[topik] || 'buku'); };
  A.ikonB = IKON_B;

  /* ---------- Data dan penyimpanan ---------- */
  var JBY = {}; SKD.jenisSemua.forEach(function (j) { JBY[j.id] = j; });   // termasuk yang disembunyikan, untuk riwayat
  var MBY = {}; SKD.materiSemua.forEach(function (m) { MBY[m.id] = m; });
  A.jenisById = JBY; A.materiById = MBY;
  var store = A.load('skd-lat', {});                 // ref -> [skor 0..1, waktu]
  var meta = A.load('skd-lat-meta', { days: {} });    // hari -> jumlah soal dijawab
  A.onReload(function () { store = A.load('skd-lat', {}); meta = A.load('skd-lat-meta', { days: {} }); });
  var POOL = null, INFO = {};
  function pool() {
    if (!POOL) { POOL = SKD.buildPool(); INFO = {}; Object.keys(POOL).forEach(function (id) { POOL[id].forEach(function (x) { INFO[x.ref] = { j: id, lv: x.lv }; }); }); }
    return POOL;
  }
  function info(ref) { pool(); return INFO[ref]; }
  function dayKey(off) { var d = new Date(); d.setDate(d.getDate() - off); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function streak() { var s = 0, o = meta.days[dayKey(0)] ? 0 : 1; while (meta.days[dayKey(o + s)] && s < 400) s++; return s; }
  function skorOf(q, a) { return q.b === 'TKP' ? A.pointsFor(q, a) / 5 : (a === q.k ? 1 : 0); }
  function record(ref, c, ms) {
    store[ref] = [c, Date.now(), ms || 0]; A.save('skd-lat', store);
    var d = dayKey(0); meta.days[d] = (meta.days[d] || 0) + 1;
    var ks = Object.keys(meta.days).sort(); while (ks.length > 120) delete meta.days[ks.shift()];
    A.save('skd-lat-meta', meta);
  }
  function statOf(refs) {
    var done = 0, sum = 0, right = 0;
    refs.forEach(function (r) { var v = store[r]; if (v) { done++; sum += v[0]; if (v[0] === 1) right++; } });
    return { n: refs.length, done: done, right: right, acc: done ? Math.round(sum / done * 100) : null };
  }
  function jenisRefs(id, lv) { return (pool()[id] || []).filter(function (x) { return !lv || lv === 'semua' || x.lv === lv; }).map(function (x) { return x.ref; }); }
  function jenisStat(id) { return statOf(jenisRefs(id)); }
  function topikJenis(tid) { return SKD.jenis.filter(function (j) { return j.topik === tid; }); }
  function topikStat(tid) { var refs = []; topikJenis(tid).forEach(function (j) { refs = refs.concat(jenisRefs(j.id)); }); return statOf(refs); }
  function tampil(r) { var j = JBY[SKD.jenisSoal(r)]; return !(j && j.simpan); }
  function wrongRefs() { return Object.keys(store).filter(function (r) { return store[r][0] < 1 && Q(r) && tampil(r); }); }
  function lvCount(id) { var c = { faiz: 0, setara: 0, sulit: 0 }; (pool()[id] || []).forEach(function (x) { c[x.lv] = (c[x.lv] || 0) + 1; }); return c; }

  /* Ringkasan untuk kotak Status di Beranda */
  A.latStats = function () {
    var done = 0, sum = 0;
    Object.keys(store).forEach(function (r) { if (Q(r)) { done++; sum += store[r][0]; } });
    var weak = null;
    SKD.jenis.forEach(function (j) { var s = jenisStat(j.id); if (s.done >= 3 && (!weak || s.acc < weak.acc)) weak = { id: j.id, n: j.n, acc: s.acc, done: s.done }; });
    var total = 0; SKD.jenis.forEach(function (j) { total += (pool()[j.id] || []).length; });
    return { done: done, acc: done ? Math.round(sum / done * 100) : null, streak: streak(), today: meta.days[dayKey(0)] || 0, weak: weak, total: total, wrong: wrongRefs().length };
  };
  A.jenisStat = jenisStat; A.topikStat = topikStat; A.topikJenis = topikJenis; A.lvCount = lvCount;
  /* Persentase soal dikerjakan, dipakai di kartu sub materi dan jenis */
  A.pctHtml = function (s) {
    var p = s.n ? Math.round(s.done / s.n * 100) : 0;
    return '<span class="pct"><b>' + p + '%</b> dikerjakan <span class="muted">· ' + s.done + '/' + s.n + '</span></span>';
  };

  /* ---------- Berkas soal per jenis (Tahap B) ---------- */
  var loaded = {}, antre = {};      // antre: id -> yang menunggu berkas selesai diunduh
  function ensure(id, cb) {
    if (!SKD.jenisBerkas[id] || loaded[id]) return cb();
    if (antre[id]) { antre[id].push(cb); return; }
    antre[id] = [cb];
    function beres() { var a = antre[id]; delete antre[id]; a.forEach(function (f) { f(); }); }
    var s = document.createElement('script'); s.src = 'data/j/' + id + '.js';
    s.onload = function () { loaded[id] = 1; POOL = null; beres(); };
    s.onerror = function () { s.remove(); A.toast('Soal jenis ini belum bisa dimuat. Periksa internet.'); beres(); };
    document.head.appendChild(s);
  }
  /* Sesi TO per materi memakai soal dari data/j. Berkasnya dimuat dulu sebelum halaman dibuka.
     Mengembalikan true bila semua sudah ada; bila belum, cb(berhasil) dipanggil setelah selesai. */
  A.muatRefs = function (refs, cb) {
    var ids = {}; refs.forEach(function (r) { var s = r.split(':')[0]; if (s.indexOf('j-') === 0 && SKD.jenisBerkas[s.slice(2)] && !loaded[s.slice(2)]) ids[s.slice(2)] = 1; });
    ids = Object.keys(ids); var n = ids.length; if (!n) return true;
    ids.forEach(function (id) { ensure(id, function () { if (--n === 0) cb(ids.every(function (x) { return loaded[x]; })); }); });
    return false;
  };
  A.pernahLatihan = function (ref) { return !!store[ref]; };      // pernah dijawab di menu Latihan, kapan pun
  A.jenisRefs = function (id, lv) { return jenisRefs(id, lv); };

  /* ---------- Efek perayaan ---------- */
  A.confetti = function (n) {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var box = document.createElement('div'), cols = ['#2563eb', '#7c3aed', '#ea580c', '#16a34a', '#f59e0b', '#ec4899']; box.className = 'confetti';
    for (var i = 0; i < (n || 46); i++) { var s = document.createElement('i'); s.style.left = Math.random() * 100 + '%'; s.style.background = cols[i % cols.length]; s.style.animationDelay = (Math.random() * .5) + 's'; s.style.setProperty('--dx', (Math.random() * 180 - 90) + 'px'); s.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg'); box.appendChild(s); }
    document.body.appendChild(box); setTimeout(function () { box.remove(); }, 3000);
  };

  /* ---------- Halaman ---------- */
  var ST = { b: 'TWK' };         // pilihan bagian di halaman utama
  var S = null;                  // sesi latihan yang berjalan
  var cfg = { lv: 'faiz', mode: 'baru', n: 10 };
  var LV = { faiz: 'Al Faiz', setara: 'Setara', sulit: 'Lebih sulit' }, LV_CLS = { faiz: 'ok', setara: '', sulit: 'bad' };
  /* Jenis soal yang tersedia. Pada campuran, Al Faiz baru muncul bila semua jenisnya sudah punya soal itu. */
  function lvAda(id) {
    var js = mixJenis(id);
    return Object.keys(LV).filter(function (k) { return k === 'faiz' ? js.length && js.every(function (j) { return lvCount(j.id).faiz; }) : srcRefs(id, k).length; });
  }
  function lvPakai(id) { var a = lvAda(id); return a.indexOf(cfg.lv) >= 0 ? cfg.lv : a[0]; }

  function bar(p, cls) { return '<div class="bar thick ' + (cls || '') + '"><span style="width:' + (p || 0) + '%"></span></div>'; }
  function kisiBadge(ok) { return ok ? '<span class="badge ok">Sesuai patokan</span>' : '<span class="badge warn">Di luar kisi-kisi</span>'; }
  var TIU_KEL = [
    [IC('obrolan') + ' Verbal (penalaran)', ['silogisme', 'induktif', 'analitis', 'verbal']],
    [IC('angka') + ' Numerik', ['berhitung', 'deret', 'perbandingan', 'cerita', 'kecukupan', 'deret-huruf']],
    [IC('bentuk') + ' Figural', ['fig-serial', 'fig-analogi', 'fig-matriks']],
    [IC('buku') + ' Di luar kisi-kisi', ['analogi-kata']]
  ];
  A.gridTopik = function (b, list, card) {
    function grid(arr) { return '<div class="grid g3 stagger">' + arr.map(card).join('') + '</div>'; }
    if (b !== 'TIU') return grid(list);
    var sisa = list.slice();
    var html = TIU_KEL.map(function (k) {
      var arr = list.filter(function (m) { return k[1].indexOf(m.id) >= 0; });
      sisa = sisa.filter(function (m) { return arr.indexOf(m) < 0; });
      return arr.length ? '<div class="section-title"><h2>' + k[0] + '</h2><span class="muted small">' + arr.length + ' topik</span></div>' + grid(arr) : '';
    }).join('');
    return html + (sisa.length ? '<div class="section-title"><h2>Lainnya</h2></div>' + grid(sisa) : '');
  };
  function accBadge(s) { return s.done ? '<span class="badge ' + (s.acc >= 80 ? 'ok' : s.acc >= 55 ? 'warn' : 'bad') + '">' + s.acc + '% tepat</span>' : '<span class="badge">belum dicoba</span>'; }

  function pageUtama() {
    A.setNav('latihan');
    var st = A.latStats(), $a = A.root();
    var topiks = SKD.materi.filter(function (m) { return m.b === ST.b; });
    var card = function (m) {
      var js = topikJenis(m.id), s = topikStat(m.id), pr = s.n ? Math.round(s.done / s.n * 100) : 0;
      return '<a class="card topik-card b-' + m.b + '" href="#/latihan/' + m.id + '"><div class="tc-head"><span class="tc-ikon">' + A.ikon(m.id) + '</span><div><h3>' + h(m.n) + '</h3><div>' + kisiBadge(m.kisi) + '</div><span class="muted small">' + js.length + ' jenis soal · ' + s.n + ' soal</span></div></div>' + bar(pr) +
        '<div class="tc-foot">' + A.pctHtml(s) + accBadge(s) + '</div></a>';
    };
    $a.innerHTML = '<div class="page-hero hero-lat"><div><span class="hero-ikon">' + IC('pensil') + '</span><h1>Latihan Soal</h1><p>Satu soal per halaman. Jawab, langsung tahu benar atau salah beserta alasannya.</p></div>' +
      '<div class="hero-stats"><div><b>' + st.done + '</b><span>soal dikerjakan</span></div><div><b>' + (st.acc == null ? '–' : st.acc + '%') + '</b><span>ketepatan</span></div><div><b>' + st.streak + IC('api') + '</b><span>hari beruntun</span></div></div></div>' +
      '<div class="seg">' + SEC.map(function (b) { return '<button class="seg-b b-' + b + (ST.b === b ? ' on' : '') + '" data-b="' + b + '">' + IKON_B[b] + ' ' + b + '</button>'; }).join('') + '</div>' +
      '<a class="card salah-card mix-card" href="#/latihan/campur-' + ST.b + '"><span class="tc-ikon">' + IC('acak') + '</span><div style="flex:1"><h3 style="margin:0">Campuran semua jenis ' + ST.b + '</h3><span class="muted small">Soal acak dari ' + SKD.jenis.filter(function (j) { var mm = MBY[j.topik]; return mm && mm.b === ST.b && mm.kisi; }).length + ' jenis di ' + topiks.filter(function (m) { return m.kisi && topikJenis(m.id).length; }).length + ' topik ' + ST.b + ', dibagi merata.</span></div><b class="small">Mulai →</b></a>' +
      A.gridTopik(ST.b, topiks, card) +
      '<a class="card salah-card" href="#/latihan/salah"><span class="tc-ikon">' + IC('ulang') + '</span><div style="flex:1"><h3 style="margin:0">Soal yang pernah salah</h3><span class="muted small">' + (st.wrong ? 'Ada ' + st.wrong + ' soal untuk diulang sampai benar.' : 'Belum ada. Soal yang salah akan terkumpul di sini.') + '</span></div><b class="small">' + (st.wrong ? 'Ulangi →' : '') + '</b></a>' + A.footer();
    $a.querySelectorAll('[data-b]').forEach(function (b) { b.onclick = function () { ST.b = b.dataset.b; pageUtama(); }; });
    A.ensureSec(ST.b, function (baru) { if (baru && location.hash === '#/latihan') { A.root().classList.add('tenang'); pageUtama(); } });
  }

  function pageTopik(tid) {
    A.setNav('latihan');
    var m = MBY[tid], $a = A.root();
    if (!m || !topikJenis(tid).length) { location.replace('#/latihan'); return; }
    ensureTopik(tid, function () { renderTopik(m); });
  }
  function ensureTopik(tid, cb) {
    var ids = topikJenis(tid).filter(function (j) { return SKD.jenisBerkas[j.id]; }), n = ids.length;
    if (!n) return cb();
    ids.forEach(function (j) { ensure(j.id, function () { if (--n === 0) cb(); }); });
  }
  function renderTopik(m) {
    var $a = A.root(), js = topikJenis(m.id), s = topikStat(m.id);
    var rows = js.map(function (j) {
      var js2 = jenisStat(j.id), lc = lvCount(j.id), pr = js2.n ? Math.round(js2.done / js2.n * 100) : 0;
      return '<div class="card jenis-row b-' + m.b + '"><div class="jr-main"><h3>' + h(j.n) + ' ' + kisiBadge(m.kisi && !j.lama) + '</h3><p class="muted small">' + h(j.ciri) + '</p>' +
        '<div class="jr-meta"><span class="badge">' + js2.n + ' soal</span>' + (lc.faiz ? '<span class="badge ok">Al Faiz ' + lc.faiz + '</span>' : '') + (lc.setara ? '<span class="badge">Setara ' + lc.setara + '</span>' : '') + (lc.sulit ? '<span class="badge bad">Sulit ' + lc.sulit + '</span>' : '') + accBadge(js2) + '</div>' + bar(pr) + '<div class="jr-pct">' + A.pctHtml(js2) + '</div></div>' +
        '<div class="jr-act">' + (js2.n ? '<a class="btn primary" href="#/latihan/' + j.id + '">Latihan</a>' : '<span class="badge warn">segera hadir</span>') + '<a class="btn" href="#/materi/' + m.id + '/' + j.id + '">' + IC('buku') + ' Cara cepat</a></div></div>';
    }).join('');
    $a.innerHTML = '<div class="btn-row" style="margin-bottom:12px"><a class="btn sm" href="#/latihan">← Latihan Soal</a><a class="btn sm" href="#/materi/' + m.id + '">' + IC('buku') + ' Baca materi topik ini</a></div>' +
      '<div class="page-hero b-' + m.b + '"><div><span class="hero-ikon">' + A.ikon(m.id) + '</span><span class="badge">' + m.b + '</span> ' + kisiBadge(m.kisi) + '<h1>' + h(m.n) + '</h1><p>' + js.length + ' jenis soal · ' + s.n + ' soal · ' + s.done + ' sudah dikerjakan</p></div></div>' +
      (js.filter(function (j) { return jenisStat(j.id).n; }).length > 1 ? '<a class="card salah-card mix-card" href="#/latihan/campur-' + m.id + '"><span class="tc-ikon">' + IC('acak') + '</span><div style="flex:1"><h3 style="margin:0">Latihan campuran</h3><span class="muted small">Soal acak dari ' + js.length + ' jenis di topik ini (' + s.n + ' soal), dibagi merata.</span></div><b class="small">Mulai →</b></a>' : '') +
      '<div class="stack stagger">' + rows + '</div>' + A.footer();
    window.scrollTo({ top: 0 });
  }

  /* ---------- Sumber soal: satu jenis atau campuran (campur-<topik> / campur-TWK|TIU|TKP) ---------- */
  function mixKey(id) { return String(id).indexOf('campur-') === 0 ? String(id).slice(7) : null; }
  function mixJenis(id) {
    var k = mixKey(id);
    if (!k) return JBY[id] && !JBY[id].simpan ? [JBY[id]] : [];
    if (SEC.indexOf(k) >= 0) return SKD.jenis.filter(function (j) { var m = MBY[j.topik]; return m && m.b === k && m.kisi; });   // topik di luar kisi-kisi dilatih terpisah
    return MBY[k] ? topikJenis(k) : [];
  }
  function srcRefs(id, lv) { var r = []; mixJenis(id).forEach(function (j) { r = r.concat(jenisRefs(j.id, lv)); }); return r; }
  function ensureAll(js, cb) { var n = js.length; if (!n) return cb(); js.forEach(function (j) { ensure(j.id, function () { if (--n === 0) cb(); }); }); }
  /* Muat semua berkas soal satu bagian (supaya persentase akurat). cb(true) bila ada yang baru dimuat. */
  A.ensureSec = function (b, cb) {
    var js = SKD.jenis.filter(function (j) { var m = MBY[j.topik]; return m && m.b === b && SKD.jenisBerkas[j.id] && !loaded[j.id]; });
    if (!js.length) return cb(false);
    ensureAll(js, function () { cb(true); });
  };
  /* Campuran: soal diambil bergiliran dari tiap jenis supaya merata, lalu diacak. */
  function pickSrc(id, lv, mode, n) {
    var js = mixJenis(id);
    if (js.length < 2) return pick(srcRefs(id, lv), mode, n);
    var tiers = mode === 'baru'
      ? [function (r) { return !store[r]; }, function (r) { return store[r] && store[r][0] < 1; }, function (r) { return store[r] && store[r][0] === 1; }]
      : [function () { return true; }];
    var base = js.map(function (j) { return pick(jenisRefs(j.id, lv), mode, 1e9); }), out = [];
    tiers.forEach(function (t) {
      var lists = A.shuffle(base.map(function (l) { return l.filter(t); }));
      for (var i = 0; out.length < n && lists.some(function (l) { return i < l.length; }); i++)
        lists.forEach(function (l) { if (i < l.length && out.length < n) out.push(l[i]); });
    });
    return A.shuffle(out);
  }
  function srcInfo(id) {
    var k = mixKey(id), js = mixJenis(id);
    if (!k) { var j = JBY[id], m = MBY[j.topik]; return { n: j.n, ciri: j.ciri, b: m.b, ikon: A.ikon(m.id), tag: m.b + ' · ' + m.n, kisi: kisiBadge(m.kisi && !j.lama), back: '#/latihan/' + j.topik, backN: m.n, mat: '#/materi/' + j.topik + '/' + j.id, matN: IC('buku') + ' Cara cepat jenis ini' }; }
    if (SEC.indexOf(k) >= 0) {
      var nt = {}; js.forEach(function (j) { nt[j.topik] = 1; });
      return { n: 'Campuran semua jenis ' + k, ciri: 'Soal dari ' + js.length + ' jenis di ' + Object.keys(nt).length + ' topik ' + k + ', diambil bergiliran supaya merata, lalu diacak.', b: k, ikon: IC('acak'), tag: k + ' · campuran', kisi: '', back: '#/latihan', backN: 'Latihan Soal', mat: '', matN: '' };
    }
    var mm = MBY[k];
    return { n: 'Campuran ' + mm.n, ciri: 'Soal dari ' + js.length + ' jenis (' + js.map(function (j) { return j.n; }).join(', ') + '), diambil bergiliran supaya merata, lalu diacak.', b: mm.b, ikon: IC('acak'), tag: mm.b + ' · ' + mm.n, kisi: kisiBadge(mm.kisi), back: '#/latihan/' + k, backN: mm.n, mat: '#/materi/' + k, matN: IC('buku') + ' Baca materi topik ini' };
  }
  /* Pilihan jumlah soal: kelipatan 10, "Semua", atau angka yang diketik sendiri. */
  function nSelect(cnt) {
    var opts = [], x;
    for (x = 10; x < cnt && x <= 100; x += 10) opts.push([x, x + ' soal']);
    var ada = opts.some(function (o) { return o[0] === cfg.n; });
    opts.push([1e9, 'Semua (' + cnt + ' soal)'], ['tulis', 'Tulis sendiri…']);
    return menu('nSel', cfg.tulis ? 'tulis' : ada ? cfg.n : cfg.n >= cnt || opts.length < 3 ? 1e9 : opts[opts.length - 3][0], opts) +
      (cfg.tulis ? '<input class="nsel" id="nTulis" type="number" inputmode="numeric" min="1" max="' + cnt + '" value="' + Math.min(cfg.n, cnt) + '" aria-label="Tulis jumlah soal, 1 sampai ' + cnt + '"><span class="muted small">Isi 1 sampai ' + cnt + '.</span>' : '');
  }
  function menu(id, cur, arr) {
    return '<select class="nsel" id="' + id + '">' + arr.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === cur ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>';
  }

  function pageMulai(id) {
    A.setNav('latihan');
    var js = mixJenis(id);
    if (!js.length) { location.replace('#/latihan'); return; }
    if (mixKey(id) && SEC.indexOf(mixKey(id)) >= 0) A.root().innerHTML = '<div class="card empty"><div style="font-size:2.4rem">' + IC('jam') + '</div><h3>Memuat soal semua jenis…</h3><p class="muted">Pertama kali perlu mengunduh beberapa berkas soal.</p></div>';
    ensureAll(js, function () { renderMulai(id); });
  }
  function renderMulai(id, tetap) {
    var $a = A.root(), si = srcInfo(id), all = srcRefs(id), lv = lvPakai(id), refs = srcRefs(id, lv), s = statOf(all);
    var nWrong = refs.filter(function (r) { return store[r] && store[r][0] < 1; }).length;
    var cnt = refs.length;
    $a.innerHTML = '<div class="btn-row" style="margin-bottom:12px"><a class="btn sm" href="' + si.back + '">← ' + h(si.backN) + '</a>' + (si.mat ? '<a class="btn sm" href="' + si.mat + '">' + si.matN + '</a>' : '') + '</div>' +
      '<div class="page-hero b-' + si.b + '"><div><span class="hero-ikon">' + si.ikon + '</span><span class="badge">' + h(si.tag) + '</span> ' + si.kisi + '<h1>' + h(si.n) + '</h1><p>' + h(si.ciri) + '</p></div></div>' +
      '<div class="card start-card"><div class="kv"><span>Soal tersedia</span><b>' + s.n + '</b></div><div class="kv"><span>Sudah dikerjakan</span><b>' + s.done + ' · ' + (s.acc == null ? 'belum ada nilai' : s.acc + '% tepat') + '</b></div>' +
      '<div class="pilih"><label class="field" for="lvSel">Jenis soal</label>' + menu('lvSel', lv, lvAda(id).map(function (k) { return [k, LV[k] + ' (' + srcRefs(id, k).length + ' soal)']; })) +
      '<label class="field" for="modeSel">Urutan</label>' + menu('modeSel', cfg.mode, [['baru', 'Belum dikerjakan dulu'], ['acak', 'Acak'], ['salah', 'Yang salah saja (' + nWrong + ')']]) +
      '<label class="field" for="nSel">Jumlah soal per sesi</label>' + nSelect(cnt) + '</div>' +
      '<div class="btn-row" style="margin-top:20px"><button class="btn primary big" id="goL"' + (cnt ? '' : ' disabled') + '>Mulai latihan' + (cnt ? ' →' : ' (tidak ada soal)') + '</button></div></div>' + A.footer();
    var el = function (x) { return document.getElementById(x); };
    el('lvSel').onchange = function () { cfg.lv = this.value; renderMulai(id, 'lvSel'); };
    el('modeSel').onchange = function () { cfg.mode = this.value; };
    el('nSel').onchange = function () {
      cfg.tulis = this.value === 'tulis';
      if (!cfg.tulis) cfg.n = +this.value;
      renderMulai(id, cfg.tulis ? 'nTulis' : 'nSel');
    };
    var nt = el('nTulis');
    if (nt) nt.onkeydown = function (e) { if (e.key === 'Enter') el('goL').click(); };
    el('goL').onclick = function () {
      var n = nt ? Math.floor(+nt.value) : +el('nSel').value;
      if (!(n >= 1)) { A.toast('Tulis jumlah soal, minimal 1.'); nt.focus(); return; }
      cfg.n = nt ? Math.min(n, cnt) : n; mulai(id, null);
    };
    if (tetap) { el(tetap).focus(); if (tetap === 'nTulis') nt.select(); return; }
    window.scrollTo({ top: 0 });
  }

  /* ---------- Stopwatch (naik, tidak memaksa selesai) ---------- */
  var tmr = null;
  function fmtMs(ms) { var t = Math.floor(ms / 1000), m = Math.floor(t / 60), s = t % 60; return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'); }
  function nowMs() { return S && S.run ? S.cum + (Date.now() - S.run) : (S ? S.cum : 0); }   // waktu soal berjalan
  function setSum(i) { var a = Math.floor(i / 5) * 5, t = 0; for (var k = a; k < Math.min(a + 5, S.refs.length); k++) t += S.t[k] || 0; return t; }
  function stopTimer() { clearInterval(tmr); tmr = null; if (S && S.run) { S.cum += Date.now() - S.run; S.run = null; } }
  function startTimer() {
    clearInterval(tmr); if (!S) return;
    if (S.ans[S.i] == null && !document.hidden && !S.jeda) S.run = S.run || Date.now();
    tmr = setInterval(tickT, 500); tickT();
  }
  function tickT() {
    if (!S) { clearInterval(tmr); return; }
    var a = document.getElementById('tSoal'), b = document.getElementById('tSet');
    var cur = S.ans[S.i] == null ? nowMs() : S.t[S.i];
    if (a) a.textContent = fmtMs(cur);
    if (b) b.textContent = fmtMs(setSum(S.i) + (S.ans[S.i] == null ? cur : 0));
  }
  document.addEventListener('visibilitychange', function () {
    if (!S || !/^#\/latihan\/.+\/main$/.test(location.hash)) return;
    if (document.hidden) { if (S.run) { S.cum += Date.now() - S.run; S.run = null; } }
    else if (S.ans[S.i] == null && !S.run && !S.jeda) S.run = Date.now();
  });

  /* ---------- Sesi ---------- */
  function pick(refs, mode, n) {
    var sh = A.shuffle(refs);
    if (mode === 'salah') sh = sh.filter(function (r) { return store[r] && store[r][0] < 1; });
    else if (mode === 'baru') {
      var baru = sh.filter(function (r) { return !store[r]; }), salah = sh.filter(function (r) { return store[r] && store[r][0] < 1; }), benar = sh.filter(function (r) { return store[r] && store[r][0] === 1; });
      sh = baru.concat(salah, benar);
    }
    return sh.slice(0, n);
  }
  function mulai(id, refsOverride, judul, back) {
    var si = id === 'salah' ? null : srcInfo(id), refs = refsOverride || pickSrc(id, lvPakai(id), cfg.mode, cfg.n);
    if (!refs.length) { A.toast('Tidak ada soal untuk pilihan ini.'); return; }
    S = { t: [], cum: 0, run: null, id: id, refs: refs, i: 0, ans: {}, benar: 0, skor: 0, runut: 0, terbaik: 0, judul: judul || (si && si.n) || 'Latihan', back: back || (si ? si.back : '#/latihan'), sel: null };
    if (location.hash === '#/latihan/' + id + '/main') renderSoal(); else location.hash = '#/latihan/' + id + '/main';
  }
  function pageSesi(id) {
    if (!S || S.id !== id) { location.replace('#/latihan/' + (id === 'salah' ? 'salah' : id)); return; }
    document.body.classList.add('exam-mode'); renderSoal();
  }
  function renderSoal() {
    var $a = A.root();
    if (S.i >= S.refs.length) { renderRingkas(); return; }
    var q = Q(S.refs[S.i]), a = S.ans[S.i], rev = a != null, n = S.refs.length;
    var lv = info(S.refs[S.i]), tLabel = lv && (S.id === 'salah' || mixKey(S.id)) && JBY[lv.j] ? JBY[lv.j].n : q.t;
    var opts = q.o.map(function (o, i) {
      var Lt = L[i], cls = 'opt', extra = '';
      if (rev) {
        if (q.b === 'TKP') { var pt = q.p[i]; cls += pt === 5 ? ' correct' : (Lt === a ? ' wrong' : ''); extra = '<span class="pts">' + pt + ' poin</span>'; }
        else { if (Lt === q.k) cls += ' correct'; else if (Lt === a) cls += ' wrong'; }
      }
      return '<button class="' + cls + '" data-opt="' + Lt + '"' + (rev ? ' disabled' : '') + '><span class="L">' + Lt + '</span><span class="opt-body">' + (q.fig ? Figural.opt(q.fig, i) : o) + '</span>' + extra + '</button>';
    }).join('');
    var fb = '';
    if (rev) {
      var c = skorOf(q, a), ok = c === 1, pts = A.pointsFor(q, a);
      var head, sub;
      if (q.b === 'TKP') { head = ok ? IC('bintang') + ' Pilihan terbaik!' : (pts >= 4 ? IC('jempol') + ' Hampir tepat' : IC('lampu') + ' Masih bisa lebih baik'); sub = 'Poin kamu: <b>' + pts + '/5</b>' + (ok ? '' : ' · pilihan terbaik: <b>' + L[q.p.indexOf(5)] + '</b>'); }
      else { head = ok ? S.runut >= 3 ? IC('api') + ' Benar! ' + S.runut + ' beruntun' : IC('bintang') + ' Benar!' : IC('silang') + ' Belum tepat'; sub = ok ? 'Jawabanmu <b>' + a + '</b> tepat.' : 'Jawabanmu ' + a + '. Jawaban yang benar: <b>' + q.k + '</b>.'; }
      fb = '<div class="feedback ' + (ok ? 'ok' : (q.b === 'TKP' && pts >= 4 ? 'mid' : 'bad')) + '"><div class="fb-head">' + head + '</div><div>' + sub + '</div></div>' +
        '<div class="explain ' + (ok ? 'ok' : 'bad') + '"><h4>Kenapa begitu?</h4><div class="body">' + q.e + '</div></div>' +
        '<div class="btn-row lat-next"><button class="btn primary big" id="nextL">' + (S.i < n - 1 ? 'Lanjut →' : 'Lihat hasil →') + '</button></div>';
    }
    $a.innerHTML = '<div class="lat-wrap"><div class="lat-top"><button class="btn sm" id="exitL">' + IC('silang') + ' Keluar</button><div class="lat-title">' + h(S.judul) + '</div><span class="lat-count">' + (S.i + 1) + '/' + n + '</span><button class="btn sm" id="pauseL" title="Jeda (P)">' + IC('jeda') + ' Jeda</button></div>' +
      '<div class="bar thick lat-bar"><span style="width:' + (S.i / n * 100) + '%"></span></div>' +
      '<div class="lat-timer"><span>' + IC('jam') + ' Soal ini <b id="tSoal">00:00</b></span><span>· Set ' + (Math.floor(S.i / 5) + 1) + ' (soal ' + (Math.floor(S.i / 5) * 5 + 1) + '–' + Math.min(Math.floor(S.i / 5) * 5 + 5, n) + ') <b id="tSet">00:00</b></span></div>' +
      '<div class="card lat-card b-' + q.b + '"><div class="qnum"><span class="badge ' + q.b + '">' + q.b + '</span><span class="badge" style="background:var(--bg);color:var(--muted)">' + h(tLabel) + '</span>' + (lv ? '<span class="badge ' + LV_CLS[lv.lv] + '">' + LV[lv.lv] + '</span>' : '') + (S.runut >= 2 && !rev ? '<span class="badge ok">' + IC('api') + ' ' + S.runut + '</span>' : '') + '</div>' +
      '<div class="qtext">' + q.q + (q.fig ? Figural.stem(q.fig) : '') + '</div><div class="opts">' + opts + '</div>' + fb +
      '</div><p class="muted small kbd-hint" style="text-align:center">Pintasan: <kbd>A</kbd>–<kbd>E</kbd> jawab · <kbd>Enter</kbd> lanjut · <kbd>P</kbd> jeda</p>' +
      (S.jeda ? '<div class="lat-pause"><div class="lat-pause-box"><div style="font-size:3rem">' + IC('jeda') + '</div><h2>Latihan dijeda</h2><p class="muted">Stopwatch berhenti di <b>' + fmtMs(S.ans[S.i] == null ? nowMs() : S.t[S.i]) + '</b> untuk soal ini. Soal disembunyikan sampai kamu lanjut.</p><button class="btn primary big" id="resumeL">▶ Lanjutkan</button><p class="muted small" style="margin-top:10px">Tekan <kbd>P</kbd>, <kbd>Spasi</kbd>, atau <kbd>Enter</kbd> untuk lanjut</p></div></div>' : '') + '</div>';
    $a.querySelectorAll('[data-opt]').forEach(function (b) { b.onclick = function () { jawab(b.dataset.opt); }; });
    document.getElementById('exitL').onclick = keluar;
    document.getElementById('pauseL').onclick = jeda;
    var rz = document.getElementById('resumeL'); if (rz) rz.onclick = lanjutJeda;
    var nx = document.getElementById('nextL'); if (nx) nx.onclick = lanjut;
    if (!rev) window.scrollTo({ top: 0 });
    startTimer();
  }
  function jawab(Lt) {
    if (!S || S.ans[S.i] != null) return;
    var q = Q(S.refs[S.i]), c = skorOf(q, Lt);
    stopTimer(); S.t[S.i] = S.cum; S.cum = 0;
    S.ans[S.i] = Lt; S.skor += c; if (c === 1) { S.benar++; S.runut++; S.terbaik = Math.max(S.terbaik, S.runut); } else S.runut = 0;
    record(S.refs[S.i], c, S.t[S.i]); renderSoal();
    var f = document.querySelector('.feedback'); if (f && f.scrollIntoView) f.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  function lanjut() { if (!S || S.ans[S.i] == null) return; S.i++; S.cum = 0; S.run = null; renderSoal(); window.scrollTo({ top: 0 }); }
  function jeda() { if (!S || S.jeda || S.i >= S.refs.length) return; stopTimer(); S.jeda = true; renderSoal(); }
  function lanjutJeda() { if (!S || !S.jeda) return; S.jeda = false; renderSoal(); }
  function keluar() { A.confirmBox('Keluar dari latihan?', 'Jawaban yang sudah kamu isi tetap tersimpan di progres.', 'Keluar', function () { var b = S.back; stopTimer(); S = null; location.hash = b; }); }
  function renderRingkas() {
    stopTimer();
    var $a = A.root(), n = S.refs.length, p = Math.round(S.skor / n * 100), salah = [];
    var tot = 0; S.t.forEach(function (x) { tot += x || 0; });
    var wl = '';
    for (var k = 0; k < n; k++) {
      if (k % 5 === 0) { if (k) wl += '<div class="wl set"><span>Total set ' + (k / 5) + '</span><span>' + fmtMs(setSum(k - 1)) + '</span></div>'; }
      wl += '<div class="wl"><span>Soal ' + (k + 1) + '</span><span>' + fmtMs(S.t[k] || 0) + '</span></div>';
    }
    wl += '<div class="wl set"><span>Total set ' + Math.ceil(n / 5) + '</span><span>' + fmtMs(setSum(n - 1)) + '</span></div>';
    S.refs.forEach(function (r, i) { if (skorOf(Q(r), S.ans[i]) < 1) salah.push(r); });
    var msg = p >= 90 ? IC('piala') + ' Luar biasa!' : p >= 70 ? IC('bintang') + ' Bagus sekali!' : p >= 50 ? IC('jempol') + ' Lumayan, terus asah.' : IC('roket') + ' Jangan menyerah, ulangi pelan-pelan.';
    var tersisa = S.id !== 'salah' ? srcRefs(S.id, lvPakai(S.id)).filter(function (r) { return !store[r]; }).length : 0;
    var per = {}, perHtml = '';
    if (S.id === 'salah' || mixKey(S.id)) {
      S.refs.forEach(function (r, i) { var x = info(r), k = x ? x.j : '?'; per[k] = per[k] || { n: 0, sk: 0, ok: 0 }; per[k].n++; var c = skorOf(Q(r), S.ans[i]); per[k].sk += c; if (c === 1) per[k].ok++; });
      var ks = Object.keys(per).sort(function (a, b) { return per[a].sk / per[a].n - per[b].sk / per[b].n; });
      if (ks.length > 1) perHtml = '<div class="per-jenis"><h3>Hasil per jenis</h3>' + ks.map(function (k) {
        var v = per[k], pc = Math.round(v.sk / v.n * 100);
        return '<div class="pj"><span class="pj-n">' + h(JBY[k] ? JBY[k].n : 'Lainnya') + '</span><span class="pj-v">' + v.ok + '/' + v.n + '</span><span class="badge ' + (pc >= 80 ? 'ok' : pc >= 55 ? 'warn' : 'bad') + '">' + pc + '%</span></div>';
      }).join('') + '</div>';
    }
    $a.innerHTML = '<div class="lat-wrap"><div class="card summary"><div class="ring-wrap">' + A.ring(p, 100, '%', p >= 70 ? 'var(--ok)' : p >= 50 ? 'var(--warn)' : 'var(--bad)') + '</div><h1>' + msg + '</h1><p class="muted">' + h(S.judul) + '</p>' +
      '<div class="grid g3 sum-stats"><div class="card stat"><b>' + S.benar + '/' + n + '</b><span>tepat sempurna</span></div><div class="card stat"><b>' + S.terbaik + IC('api') + '</b><span>beruntun terbaik</span></div><div class="card stat"><b>' + salah.length + '</b><span>perlu diulang</span></div></div>' +
      '<div class="grid g3 sum-stats"><div class="card stat"><b>' + fmtMs(tot) + '</b><span>total waktu</span></div><div class="card stat"><b>' + fmtMs(tot / n) + '</b><span>rata-rata per soal</span></div><div class="card stat"><b>' + fmtMs(Math.max.apply(null, S.t.length ? S.t : [0])) + '</b><span>soal terlama</span></div></div>' +
      perHtml + '<details class="status-more" style="text-align:left"><summary>Waktu tiap soal dan tiap set 5 soal</summary><div class="waktu-list">' + wl + '</div></details>' +
      '<div class="btn-row" style="justify-content:center;margin-top:18px">' + (salah.length ? '<button class="btn primary big" id="rSalah">' + IC('ulang') + ' Ulangi ' + salah.length + ' soal yang salah</button>' : '') + (tersisa ? '<button class="btn' + (salah.length ? '' : ' primary big') + '" id="rLagi">Lanjut ' + Math.min(tersisa, cfg.n) + ' soal lagi</button>' : '') + '<a class="btn" href="' + S.back + '" id="rBack">Kembali</a></div></div></div>';
    if (p >= 70) A.confetti(p >= 90 ? 70 : 40);
    var rs = document.getElementById('rSalah'); if (rs) rs.onclick = function () { var jd = S.id, jl = S.judul, bk = S.back; mulai(jd, A.shuffle(salah), jl + ' · ulang', bk); };
    var rl = document.getElementById('rLagi'); if (rl) rl.onclick = function () { mulai(S.id, null, S.judul, S.back); };
    document.getElementById('rBack').onclick = function () { stopTimer(); S = null; document.body.classList.remove('exam-mode'); };
    window.scrollTo({ top: 0 });
  }
  function pageSalah() {
    A.setNav('latihan');
    var w = wrongRefs();
    if (!w.length) { A.root().innerHTML = '<div class="btn-row" style="margin-bottom:12px"><a class="btn sm" href="#/latihan">← Latihan Soal</a></div><div class="card empty"><div style="font-size:3rem">' + IC('target') + '</div><h3>Belum ada soal yang salah</h3><p>Kerjakan beberapa latihan dulu. Soal yang salah akan terkumpul di sini.</p></div>'; return; }
    S = null; cfg_salah(w);
  }
  function cfg_salah(w) { mulai('salah', A.shuffle(w).slice(0, 20), 'Soal yang pernah salah', '#/latihan'); }

  A.P.latihan = function (a, b) {
    if (!a) { S = null; return pageUtama(); }
    if (a === 'salah') { if (b === 'main') return pageSesi('salah'); return pageSalah(); }
    if (JBY[a] || (mixKey(a) && mixJenis(a).length)) { if (b === 'main') return pageSesi(a); S = null; return pageMulai(a); }
    S = null; return pageTopik(a);
  };

  document.addEventListener('keydown', function (e) {
    if (!S || !/^#\/latihan\/.+\/main$/.test(location.hash) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (!document.getElementById('modal').classList.contains('hidden')) return;
    var k = e.key.toUpperCase();
    if (S.jeda) { if (k === 'P' || e.key === ' ' || e.key === 'Enter') { e.preventDefault(); lanjutJeda(); } return; }
    if (k === 'P') { jeda(); return; }
    if (S.i < S.refs.length && k.length === 1 && L.indexOf(k) >= 0) jawab(k);
    else if (e.key === 'Enter' || e.key === 'ArrowRight') lanjut();
  });
})();
