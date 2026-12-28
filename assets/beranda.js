/* Beranda (kotak 1–7) dan halaman Jenis Soal (penjelasan, cara cepat, tips). */
(function () {
  'use strict';
  var A = window.SKDApp, h = A.h, SEC = A.SEC, SEC_NAME = A.SEC_NAME, PG = A.PG;

  function bar(v, max, pg, bg) {
    return '<div class="bar thick"><span style="width:' + Math.min(100, (v || 0) / max * 100) + '%;background:var(--' + bg.toLowerCase() + ')"></span><i class="pg" style="left:' + (pg / max * 100) + '%"></i></div>';
  }

  function bar2(s) { var p = s.n ? Math.round(s.done / s.n * 100) : 0; return '<div class="bar"><span style="width:' + p + '%"></span></div>' + A.pctHtml(s); }

  /* ================= BERANDA ================= */
  function pageHome() {
    A.setNav('home');
    var history = A.history(), active = A.active(), $a = A.root();
    var to = history.filter(function (r) { return r.full && r.mode === 'simulasi'; }), n = to.length;
    function rata(k) { return n ? Math.round(to.reduce(function (m, r) { return m + r.sc[k]; }, 0) / n) : null; }
    var best = to.reduce(function (m, r) { return Math.max(m, r.sc.total); }, 0), nLulus = to.filter(function (r) { return r.lulus; }).length;
    var ls = A.latStats(), MAX = { TWK: 150, TIU: 175, TKP: 225 };

    var resume = active ? '<div class="card resume"><div style="flex:1"><b>' + (active.paused ? '⏸ Try Out dijeda:' : '⏳ Sesi belum selesai:') + '</b> ' + h(active.title) + '<div class="muted small">' + Object.keys(active.ans).length + '/' + active.refs.length + ' dijawab' + (active.paused ? ' · ⏸ dijeda, sisa waktu ' + A.fmtTime(active.sisa) : active.deadline ? ' · sisa waktu ' + A.fmtTime(active.deadline - Date.now()) : '') + '</div></div><a class="btn primary" href="#/ujian">Lanjutkan</a><button class="btn ghost" id="dropActive">Buang</button></div>' : '';

    var bars = SEC.map(function (b) {
      var v = rata(b);
      return '<div class="sbar"><div class="sbar-h"><span class="badge ' + b + '">' + b + '</span><b>' + (v == null ? '–' : v) + '</b><span class="muted small">/ ' + MAX[b] + ' · batas ' + PG[b] + '</span></div>' + bar(v, MAX[b], PG[b], b) + '</div>';
    }).join('');

    var fokus = ls.weak
      ? '<div class="fokus"><span class="fokus-ikon">🎯</span><div style="flex:1"><b>Fokus berikutnya</b><div class="small muted">' + h(ls.weak.n) + ' · ketepatan baru ' + ls.weak.acc + '%</div></div><a class="btn sm primary" href="#/latihan/' + ls.weak.id + '">Latih</a></div>'
      : '<div class="fokus"><span class="fokus-ikon">🚀</span><div style="flex:1"><b>Mulai dari mana?</b><div class="small muted">Pilih satu jenis soal di Latihan, lalu jawab 10 soal pertama.</div></div><a class="btn sm primary" href="#/latihan">Mulai</a></div>';

    function mini(v, l) { return '<div class="mini"><b>' + v + '</b><span>' + l + '</span></div>'; }
    var status = '<section class="card status-card"><div class="kotak-head"><span class="kotak-no">1</span><h2>Status</h2><a class="small" href="#/analisis" style="margin-left:auto">Analisis lengkap →</a></div>' +
      '<div class="mini-strip">' + mini(n, 'Try Out selesai') + mini(n ? rata('total') : '–', 'rata-rata') + mini(n ? best : '–', 'terbaik') + mini(n ? nLulus + '/' + n : '–', 'lulus') + mini(ls.today, 'latihan hari ini') + mini(ls.streak + '🔥', 'hari beruntun') + '</div>' +
      '<details class="status-more"><summary>Lihat rincian TWK / TIU / TKP dan fokus belajar</summary><div class="status-grid"><div><div class="s-title">🎯 Nilai rata-rata per bagian</div>' + bars + '</div>' +
      '<div><div class="s-title">✏️ Latihan: ' + ls.done + ' dikerjakan' + (ls.acc == null ? '' : ' · ' + ls.acc + '% tepat') + '</div>' + fokus +
      '<div class="small muted" style="margin-top:10px">' + ls.wrong + ' soal menunggu diulang · bank soal ' + ls.total + '</div></div></div></details></section>';

    function tile(no, href, ikon, judul, isi, cls, metrik) {
      return '<a class="card tile ' + cls + '" href="' + href + '"><div class="tile-top"><span class="kotak-no">' + no + '</span><span class="tile-ikon">' + ikon + '</span></div><h3>' + judul + '</h3><p class="muted small">' + isi + '</p><span class="tile-metrik">' + metrik + '</span></a>';
    }
    var nTopik = SKD.materi.length, nJenis = SKD.jenis.length, cap = A.capaianRingkas();
    var tiles = '<div class="grid g2 tiles stagger">' +
      tile(3, '#/belajar', '📖', 'Materi', 'Bacaan ringkas tiap bab: penjelasan, tabel, dan yang wajib dihafal.', 't-belajar wide', 'TWK · ' + SKD.jenis.filter(A.adaBab).length + ' bab') +
      tile(4, '#/materi', '📚', 'Jenis Soal', 'Penjelasan tiap jenis, cara cepat, trik, dan jebakan.', 't-materi', nTopik + ' topik · ' + nJenis + ' jenis') +
      tile(5, '#/latihan', '✏️', 'Latihan Soal', 'Satu soal per halaman, langsung tahu benar atau salah.', 't-latihan', ls.done + ' dikerjakan' + (ls.acc == null ? '' : ' · ' + ls.acc + '% tepat')) +
      tile(6, '#/paket', '🎯', 'Try Out', 'Simulasi CAT 100 menit dengan 110 soal.', 't-paket', A.availablePaket().length + ' paket' + (n ? ' · terbaik ' + best : '')) +
      tile(7, '#/panduan', '🧭', 'Panduan', 'Aturan, ambang batas, dan strategi per bagian.', 't-panduan', 'TWK · TIU · TKP') + '</div>';

    var capTile = tile(2, '#/capaian', '🏅', 'Ketercapaian', 'Centang jenis soal dan sub materi yang sudah kamu kuasai.', 't-capaian cap-tile', cap.k + '/' + cap.n + ' jenis dikuasai · ' + (cap.n ? Math.round(cap.k / cap.n * 100) : 0) + '%');
    var hari = new Date().getHours(), sapa = hari < 11 ? 'Selamat pagi' : hari < 15 ? 'Selamat siang' : hari < 19 ? 'Selamat sore' : 'Selamat malam';
    $a.innerHTML = '<div class="page-hero hero-home"><div><span class="hero-ikon">👋</span><h1>' + sapa + '!</h1><p>' + (ls.streak ? 'Kamu sudah ' + ls.streak + ' hari beruntun berlatih. Pertahankan!' : 'Latihan sedikit tiap hari lebih ampuh daripada maraton semalam.') + '</p></div>' + A.countdownHtml() + '</div>' +
      resume + status + '<div class="kotak-gap"></div>' + window.SKDAnalisis.ringkas() + capTile + '<div class="kotak-gap"></div>' + tiles + A.footer();
    A.bindCountdown();
    var d = document.getElementById('dropActive');
    if (d) d.onclick = function () { A.confirmBox('Buang sesi?', 'Jawaban pada sesi ini akan hilang.', 'Buang', function () { A.dropActive(); A.route(); }, true); };
  }

  /* ================= JENIS SOAL ================= */
  var MST = { b: 'TWK', kisi: false };
  function kisiBadge(m) { return m.kisi ? '<span class="badge ok">Kisi-kisi 674</span>' : '<span class="badge warn">Di luar kisi-kisi</span>'; }
  function daftar(judul, ikon, arr, cls) { return arr && arr.length ? '<div class="blok ' + (cls || '') + '"><h4>' + ikon + ' ' + judul + '</h4><ul>' + arr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' : ''; }

  function pageMateri(tid, jid) {
    A.setNav('materi');
    var $a = A.root(), m = A.materiById[tid];
    if (!m) {
      var list = SKD.materi.filter(function (x) { return x.b === MST.b && (!MST.kisi || x.kisi); });
      var card = function (x) {
        var js = A.topikJenis(x.id);
        return '<a class="card topik-card b-' + x.b + '" href="#/materi/' + x.id + '"><div class="tc-head"><span class="tc-ikon">' + A.ikon(x.id) + '</span><div><h3>' + h(x.n) + '</h3><div>' + kisiBadge(x) + '</div></div></div><p class="muted small">' + x.apa + '</p><div class="tc-foot"><span class="small muted">' + js.length + ' jenis soal</span><b class="small">Pelajari →</b></div>' + bar2(A.topikStat(x.id)) + '</a>';
      };
      $a.innerHTML = '<div class="page-hero hero-materi"><div><span class="hero-ikon">📚</span><h1>Jenis Soal</h1><p>Kenali tiap jenis soal, pelajari cara cepatnya, lalu latih di kotak Latihan Soal.</p></div></div>' +
        '<div class="seg">' + SEC.map(function (b) { return '<button class="seg-b b-' + b + (MST.b === b ? ' on' : '') + '" data-sec="' + b + '">' + A.ikonB[b] + ' ' + b + '</button>'; }).join('') + '</div>' +
        '<label class="chip"><input type="checkbox" id="onlyKisi"' + (MST.kisi ? ' checked' : '') + '> Hanya yang masuk kisi-kisi 674</label>' +
        '<p class="muted small" style="margin:10px 0 14px">' + SEC_NAME[MST.b] + '</p>' + A.gridTopik(MST.b, list, card) + A.footer();
      $a.querySelectorAll('[data-sec]').forEach(function (b) { b.onclick = function () { MST.b = b.dataset.sec; pageMateri(); }; });
      document.getElementById('onlyKisi').onchange = function () { MST.kisi = this.checked; pageMateri(); };
      A.ensureSec(MST.b, function (baru) { if (baru && location.hash === '#/materi') { A.root().classList.add('tenang'); pageMateri(); } });
      return;
    }
    MST.b = m.b;
    var js = A.topikJenis(m.id);
    var jenisHtml = js.map(function (j) {
      var st = A.jenisStat(j.id), open = jid === j.id ? ' open' : '';
      return '<details class="card jenis-det b-' + m.b + '" id="jn-' + j.id + '"' + open + '><summary><span class="jd-n">' + h(j.n) + ' ' + kisiBadge({ kisi: m.kisi && !j.lama }) + '</span><span class="badge">' + (st.n ? Math.round(st.done / st.n * 100) + '% dikerjakan · ' : '') + st.n + ' soal</span></summary>' +
        '<div class="jd-body"><p>' + h(j.ciri) + '</p>' + daftar('Cara mengerjakan', '🪜', j.cara, 'cara') + daftar('Trik dan rumus cepat', '⚡', j.trik, 'trik') +
        (j.contoh ? '<div class="blok contoh"><h4>📝 Contoh singkat</h4><p>' + j.contoh + '</p></div>' : '') +
        '<div class="btn-row">' + (st.n ? '<a class="btn primary" href="#/latihan/' + j.id + '">✏️ Latihan jenis ini</a>' : '<span class="badge warn">soal latihan segera hadir</span>') + (A.adaBab(j) ? '<a class="btn" href="#/belajar/' + j.id + '">📖 Baca materi</a>' : '') + '</div></div></details>';
    }).join('');
    $a.innerHTML = '<div class="btn-row" style="margin-bottom:12px"><a class="btn sm" href="#/materi">← Semua topik</a><a class="btn sm" href="#/latihan/' + m.id + '">✏️ Latihan topik ini</a></div>' +
      '<div class="page-hero b-' + m.b + '"><div><span class="hero-ikon">' + A.ikon(m.id) + '</span><span class="badge">' + m.b + '</span> ' + kisiBadge(m) + '<h1>' + h(m.n) + '</h1><p>' + m.apa + '</p></div></div>' +
      '<div class="section-title"><h2>Ringkasan topik</h2></div><div class="grid g3 stagger">' + daftar('Cara umum', '🪜', m.cara, 'cara card') + daftar('Trik cepat', '⚡', m.trik, 'trik card') + daftar('Jebakan', '⚠️', m.jebakan, 'jebakan card') + '</div>' +
      (m.b === 'TKP' || m.b === 'TWK' ? '<p class="small muted">Trik di atas adalah pola untuk menimbang opsi, bukan kunci resmi BKN.</p>' : '') +
      '<div class="section-title"><h2>Jenis-jenis soal (' + js.length + ')</h2><span class="muted small">ketuk untuk membuka</span></div><div class="stack">' + jenisHtml + '</div>' + A.footer();
    if (jid) { var el = document.getElementById('jn-' + jid); if (el && el.scrollIntoView) setTimeout(function () { el.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 80); }
    else window.scrollTo({ top: 0 });
    var hs = location.hash;
    A.ensureSec(m.b, function (baru) { if (baru && location.hash === hs) { A.root().classList.add('tenang'); var y = window.scrollY; pageMateri(tid, jid); window.scrollTo(0, y); } });
  }

  A.P.home = pageHome; A.P.materi = pageMateri;
})();
