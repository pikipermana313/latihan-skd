/* Beranda, bagian Status, dan halaman Jenis Soal (penjelasan, cara cepat, tips). */
(function () {
  'use strict';
  var IC = window.SKDGambar.ic;
  var A = window.SKDApp, h = A.h, SEC = A.SEC, SEC_NAME = A.SEC_NAME, PG = A.PG;

  function bar(v, max, pg, bg) {
    return '<div class="bar thick"><span style="width:' + Math.min(100, (v || 0) / max * 100) + '%;background:var(--' + bg.toLowerCase() + ')"></span><i class="pg" style="left:' + (pg / max * 100) + '%"></i></div>';
  }

  function bar2(s) { var p = s.n ? Math.round(s.done / s.n * 100) : 0; return '<div class="bar"><span style="width:' + p + '%"></span></div>' + A.pctHtml(s); }

  /* ================= STATUS (dipakai halaman Kemajuan) ================= */
  function ringkasTO() {
    var to = A.history().filter(function (r) { return r.full && r.mode === 'simulasi'; }), n = to.length;
    return { n: n, rata: function (k) { return n ? Math.round(to.reduce(function (m, r) { return m + r.sc[k]; }, 0) / n) : null; },
      best: to.reduce(function (m, r) { return Math.max(m, r.sc.total); }, 0), lulus: to.filter(function (r) { return r.lulus; }).length };
  }
  function fokusHtml(ls) {
    var w = ls.weak;
    return '<div class="fokus"><span class="fokus-ikon">' + IC(w ? 'target' : 'roket') + '</span><div class="fokus-t"><small>' + (w ? 'Fokus hari ini' : 'Mulai dari mana?') + '</small><b>' + (w ? h(w.n) : 'Jawab 10 soal pertama') + '</b><span>' + (w ? 'Ketepatan baru ' + w.acc + '%' : 'Pilih satu jenis soal di Latihan') + '</span></div><a class="btn putih" href="#/latihan' + (w ? '/' + w.id : '') + '">' + (w ? 'Latih' : 'Mulai') + '</a></div>';
  }
  A.statusHtml = function () {
    var t = ringkasTO(), n = t.n, ls = A.latStats(), MAX = { TWK: 150, TIU: 175, TKP: 225 };
    function mini(ik, v, l) { return '<div class="mini">' + IC(ik) + '<b>' + v + '</b><span>' + l + '</span></div>'; }
    var bars = SEC.map(function (b) {
      var v = t.rata(b);
      return '<div class="sbar"><div class="sbar-h"><span class="badge ' + b + '">' + b + '</span><b>' + (v == null ? '–' : v) + '</b><span class="muted small">/ ' + MAX[b] + ' · batas ' + PG[b] + '</span></div>' + bar(v, MAX[b], PG[b], b) + '</div>';
    }).join('');
    return '<div class="card status-card"><div class="mini-strip">' + mini('target', n, 'try out selesai') + mini('grafik', n ? t.rata('total') : '–', 'nilai rata-rata') + mini('piala', n ? t.best : '–', 'nilai terbaik') + mini('centang', n ? t.lulus + '/' + n : '–', 'lulus') + mini('pensil', ls.today, 'latihan hari ini') + mini('api', ls.streak, 'hari beruntun') + '</div>' +
      '<div class="status-grid"><div><div class="s-title">Nilai rata-rata per bagian</div>' + bars + '</div><div><div class="s-title">Latihan</div>' + fokusHtml(ls) +
      '<p class="small muted">' + ls.done + ' soal dikerjakan' + (ls.acc == null ? '' : ' · ' + ls.acc + '% tepat') + ' · ' + ls.wrong + ' menunggu diulang · bank soal ' + ls.total + '</p></div></div></div>';
  };

  /* ================= BERANDA ================= */
  /* jumlah misi (satu per bab) dan bintang yang tersimpan oleh game.html */
  function bintangGame() {
    var s = {}, bab = SKD.jenis.filter(A.adaBab);
    try { s = (JSON.parse(localStorage.getItem('skd-game')) || {}).bintang || {}; } catch (e) {}
    var n = bab.reduce(function (a, j) { return a + (s[j.id] || 0); }, 0);
    /* enam misi alur antarlembaga tidak punya bab sendiri */
    var alur = ['alur-uu', 'alur-apbn', 'alur-hakim', 'alur-pemilu', 'alur-berhenti', 'alur-perppu'];
    n += alur.reduce(function (a, id) { return a + (s[id] || 0); }, 0);
    return bab.length + alur.length + ' misi · ' + n + ' bintang';
  }
  function pageHome() {
    A.setNav('home');
    var active = A.active(), $a = A.root(), t = ringkasTO(), ls = A.latStats(), cap = A.capaianRingkas(), kini = new Date(), jam = kini.getHours();
    var resume = active ? '<div class="card resume"><div style="flex:1"><b>' + (active.paused ? IC('jeda') + ' Try Out dijeda:' : IC('jam') + ' Sesi belum selesai:') + '</b> ' + h(active.title) + '<div class="muted small">' + Object.keys(active.ans).length + '/' + active.refs.length + ' dijawab' + (active.paused ? ' · sisa waktu ' + A.fmtTime(active.sisa) : active.deadline ? ' · sisa waktu ' + A.fmtTime(active.deadline - Date.now()) : '') + '</div></div><a class="btn primary" href="#/ujian">Lanjutkan</a><button class="btn ghost" id="dropActive">Buang</button></div>' : '';
    function tile(href, ikon, judul, isi, cls, metrik) {
      return '<a class="card tile ' + cls + '" href="' + href + '"><span class="tile-ikon">' + IC(ikon) + '</span><h3>' + judul + '</h3><p class="muted small">' + isi + '</p><span class="tile-metrik">' + metrik + '</span></a>';
    }
    var pct = cap.n ? Math.round(cap.k / cap.n * 100) : 0;
    var sapa = { pagi: 'Selamat pagi', siang: 'Selamat siang', sore: 'Selamat sore', malam: 'Selamat malam' }[window.SKDGambar.fase(jam)];
    $a.innerHTML = '<div class="sapa"><div><small>' + sapa + ' · ' + kini.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) + '</small><h1>Halo, calon ASN</h1></div>' + A.countdownHtml() + '</div>' + resume +
      '<div class="utama"><a class="card jalan" href="#/capaian"><div class="kepala"><h2>Jalan menuju kantor</h2><span class="muted small">detail ›</span></div>' + window.SKDGambar.pemandangan({ p: cap.n ? cap.k / cap.n : 0, sec: A.capaianSec(), jam: jam }) +
      '<div class="kaki"><span><b>' + pct + '%</b> · ' + cap.k + ' dari ' + cap.n + ' jenis dikuasai</span></div></a>' +
      '<div class="samping">' + fokusHtml(ls) + '<a class="card tiga" href="#/kemajuan"><div>' + IC('api') + '<b>' + ls.streak + '</b><span>hari beruntun</span></div><div>' + IC('pensil') + '<b>' + ls.today + '</b><span>soal hari ini</span></div><div>' + IC('piala') + '<b>' + (t.n ? t.best : '–') + '</b><span>try out terbaik</span></div></a></div></div>' +
      '<div class="tiles">' +
      tile('#/belajar', 'buku', 'Materi', 'Bacaan ringkas tiap bab', 't-belajar', 'TWK, TIU, TKP · ' + SKD.jenis.filter(A.adaBab).length + ' bab') +
      tile('#/materi', 'lampu', 'Jenis Soal', 'Cara cepat, trik, dan jebakan', 't-materi', SKD.jenis.length + ' jenis') +
      tile('#/latihan', 'pensil', 'Latihan Soal', 'Langsung tahu benar atau salah', 't-latihan', ls.done + ' dikerjakan') +
      tile('#/paket', 'target', 'Try Out', 'Simulasi CAT 100 menit', 't-paket', A.availablePaket().length + ' paket') +
      tile('game.html', 'game', 'Mini Game', 'Satu kota 3D untuk TWK, TIU, TKP', 't-game', bintangGame()) +
      tile('#/kemajuan', 'grafik', 'Kemajuan', 'Status, analisis, ketercapaian', 't-capaian', t.n ? t.n + ' try out' : 'belum ada try out') +
      tile('#/panduan', 'kompas', 'Panduan', 'Aturan dan ambang batas', 't-panduan', 'TWK · TIU · TKP') + '</div>' + A.footer();
    A.bindCountdown();
    var d = document.getElementById('dropActive');
    if (d) d.onclick = function () { A.confirmBox('Buang sesi?', 'Jawaban pada sesi ini akan hilang.', 'Buang', function () { A.dropActive(); A.route(); }, true); };
  }

  /* ================= JENIS SOAL ================= */
  var MST = { b: 'TWK' };
  function kisiBadge(m) { return m.kisi ? '<span class="badge ok">Sesuai patokan</span>' : '<span class="badge warn">Di luar patokan</span>'; }
  function daftar(judul, ikon, arr, cls) { return arr && arr.length ? '<div class="blok ' + (cls || '') + '"><h4>' + ikon + ' ' + judul + '</h4><ul>' + arr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' : ''; }

  function pageMateri(tid, jid) {
    A.setNav('materi');
    var $a = A.root(), m = A.materiById[tid];
    if (!m || !A.topikJenis(tid).length) {
      var list = SKD.materi.filter(function (x) { return x.b === MST.b; });
      var card = function (x) {
        var js = A.topikJenis(x.id);
        return '<a class="card topik-card b-' + x.b + '" href="#/materi/' + x.id + '"><div class="tc-head"><span class="tc-ikon">' + A.ikon(x.id) + '</span><div><h3>' + h(x.n) + '</h3><div>' + kisiBadge(x) + '</div></div></div><p class="muted small">' + x.apa + '</p><div class="tc-foot"><span class="small muted">' + js.length + ' jenis soal</span><b class="small">Pelajari →</b></div>' + bar2(A.topikStat(x.id)) + '</a>';
      };
      $a.innerHTML = '<div class="page-hero hero-materi"><div><span class="hero-ikon">' + IC('lampu') + '</span><h1>Jenis Soal</h1><p>Kenali tiap jenis soal, pelajari cara cepatnya, lalu latih di kotak Latihan Soal.</p></div></div>' +
        '<div class="seg">' + SEC.map(function (b) { return '<button class="seg-b b-' + b + (MST.b === b ? ' on' : '') + '" data-sec="' + b + '">' + A.ikonB[b] + ' ' + b + '</button>'; }).join('') + '</div>' +
        '<p class="muted small" style="margin:10px 0 14px">' + SEC_NAME[MST.b] + '</p>' + A.gridTopik(MST.b, list, card) + A.footer();
      $a.querySelectorAll('[data-sec]').forEach(function (b) { b.onclick = function () { MST.b = b.dataset.sec; pageMateri(); }; });
      A.ensureSec(MST.b, function (baru) { if (baru && location.hash === '#/materi') { A.root().classList.add('tenang'); pageMateri(); } });
      return;
    }
    MST.b = m.b;
    var js = A.topikJenis(m.id);
    var jenisHtml = js.map(function (j) {
      var st = A.jenisStat(j.id), open = jid === j.id ? ' open' : '';
      return '<details class="card jenis-det b-' + m.b + '" id="jn-' + j.id + '"' + open + '><summary><span class="jd-n">' + h(j.n) + ' ' + kisiBadge({ kisi: m.kisi && !j.lama }) + '</span><span class="badge">' + (st.n ? Math.round(st.done / st.n * 100) + '% dikerjakan · ' : '') + st.n + ' soal</span></summary>' +
        '<div class="jd-body"><p>' + h(j.ciri) + '</p>' + daftar('Cara mengerjakan', IC('tangga'), j.cara, 'cara') + daftar('Trik dan rumus cepat', IC('petir'), j.trik, 'trik') +
        (j.contoh ? '<div class="blok contoh"><h4>' + IC('catatan') + ' Contoh singkat</h4><p>' + j.contoh + '</p></div>' : '') +
        '<div class="btn-row">' + (st.n ? '<a class="btn primary" href="#/latihan/' + j.id + '">' + IC('pensil') + ' Latihan jenis ini</a>' : '<span class="badge warn">soal latihan segera hadir</span>') + (A.adaBab(j) ? '<a class="btn" href="#/belajar/' + j.id + '">' + IC('buku') + ' Baca materi</a>' : '') + '</div></div></details>';
    }).join('');
    $a.innerHTML = '<div class="btn-row" style="margin-bottom:12px"><a class="btn sm" href="#/materi">← Semua topik</a><a class="btn sm" href="#/latihan/' + m.id + '">' + IC('pensil') + ' Latihan topik ini</a></div>' +
      '<div class="page-hero b-' + m.b + '"><div><span class="hero-ikon">' + A.ikon(m.id) + '</span><span class="badge">' + m.b + '</span> ' + kisiBadge(m) + '<h1>' + h(m.n) + '</h1><p>' + m.apa + '</p></div></div>' +
      '<div class="section-title"><h2>Ringkasan topik</h2></div><div class="grid g3 stagger">' + daftar('Cara umum', IC('tangga'), m.cara, 'cara card') + daftar('Trik cepat', IC('petir'), m.trik, 'trik card') + daftar('Jebakan', IC('awas'), m.jebakan, 'jebakan card') + '</div>' +
      (m.b === 'TKP' || m.b === 'TWK' ? '<p class="small muted">Trik di atas adalah pola untuk menimbang opsi, bukan kunci resmi BKN.</p>' : '') +
      '<div class="section-title"><h2>Jenis-jenis soal (' + js.length + ')</h2><span class="muted small">ketuk untuk membuka</span></div><div class="stack">' + jenisHtml + '</div>' + A.footer();
    if (jid) { var el = document.getElementById('jn-' + jid); if (el && el.scrollIntoView) setTimeout(function () { el.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 80); }
    else window.scrollTo({ top: 0 });
    var hs = location.hash;
    A.ensureSec(m.b, function (baru) { if (baru && location.hash === hs) { A.root().classList.add('tenang'); var y = window.scrollY; pageMateri(tid, jid); window.scrollTo(0, y); } });
  }

  A.P.home = pageHome; A.P.materi = pageMateri;
})();
