/* Latihan SKD CPNS — aplikasi satu halaman, tanpa server. */
(function () {
  'use strict';
  var SEC = ['TWK', 'TIU', 'TKP'];
  var SEC_NAME = { TWK: 'Tes Wawasan Kebangsaan', TIU: 'Tes Intelegensia Umum', TKP: 'Tes Karakteristik Pribadi' };
  var PG = { TWK: 65, TIU: 80, TKP: 166 };          // nilai ambang batas formasi umum
  function pgOf(pid) { var p = pid && paketById(pid); return (p && p.pg) || PG; }   // ambang batas per paket (kedinasan berbeda)
  var DURASI = 100 * 60 * 1000;                     // 100 menit
  var L = 'ABCDE';
  var $app = document.getElementById('app');

  /* ---------- Penyimpanan ---------- */
  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { toast('Penyimpanan browser penuh/nonaktif'); } }
  var history = load('skd-history', []);
  var active = load('skd-active', null);
  function saveActive() { save('skd-active', active); }

  /* ---------- Data ---------- */
  function paketById(id) { return SKD.paket.filter(function (p) { return p.id === id; })[0]; }
  function availablePaket() { return SKD.paket.filter(function (p) { return (SKD.soal[p.id] || []).length; }); }
  function Q(ref) { var s = ref.split(':'); return (SKD.soal[s[0]] || [])[+s[1]]; }
  function refsOf(pid) {
    var list = SKD.soal[pid] || [], refs = [];
    SEC.forEach(function (b) { list.forEach(function (q, i) { if (q.b === b) refs.push(pid + ':' + i); }); });
    return refs;
  }
  function allRefs() { var r = []; availablePaket().forEach(function (p) { r = r.concat(refsOf(p.id)); }); return r; }
  function subtopics(b) {
    var m = {};
    allRefs().forEach(function (r) { var q = Q(r); if (q && q.b === b) m[q.t] = (m[q.t] || 0) + 1; });
    return Object.keys(m).sort().map(function (t) { return { t: t, n: m[t] }; });
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- Penilaian ---------- */
  function pointsFor(q, a) {
    if (a == null) return 0;
    var i = L.indexOf(a);
    if (q.b === 'TKP') return q.p ? q.p[i] : 0;
    return a === q.k ? 5 : 0;
  }
  function isRight(q, a) { return q.b === 'TKP' ? pointsFor(q, a) === 5 : a === q.k; }
  function score(refs, ans) {
    var r = { total: 0, sec: {}, topic: {} };
    SEC.forEach(function (b) { r.sec[b] = { skor: 0, max: 0, benar: 0, salah: 0, kosong: 0, n: 0 }; });
    refs.forEach(function (ref, idx) {
      var q = Q(ref); if (!q) return;
      var a = ans[idx], s = r.sec[q.b], pt = pointsFor(q, a);
      s.n++; s.max += 5; s.skor += pt; r.total += pt;
      if (a == null) s.kosong++; else if (isRight(q, a)) s.benar++; else s.salah++;
      var key = q.b + '|' + q.t, t = r.topic[key] || (r.topic[key] = { b: q.b, t: q.t, got: 0, max: 0, n: 0 });
      t.got += pt; t.max += 5; t.n++;
    });
    return r;
  }
  function isFull(refs) { var c = { TWK: 0, TIU: 0, TKP: 0 }; refs.forEach(function (r) { var q = Q(r); if (q) c[q.b]++; }); return c.TWK >= 30 && c.TIU >= 35 && c.TKP >= 45; }
  function lulus(sc, pg) { pg = pg || PG; return SEC.every(function (b) { return sc.sec[b].skor >= pg[b]; }); }

  /* ---------- Util UI ---------- */
  function h(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmtTime(ms) { ms = Math.max(0, ms); var s = Math.floor(ms / 1000), m = Math.floor(s / 60); var hh = Math.floor(m / 60); m = m % 60; s = s % 60; return (hh ? hh + ':' : '') + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'); }
  function fmtDate(t) { var d = new Date(t); return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) + ' ' + d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }); }
  function toast(msg) { var t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('show'); }, 2200); }
  function modal(html, bind) {
    var m = document.getElementById('modal'); document.getElementById('modalBox').innerHTML = html; m.classList.remove('hidden');
    m.onclick = function (e) { if (e.target === m) closeModal(); };
    if (bind) bind(document.getElementById('modalBox'));
  }
  function closeModal() { document.getElementById('modal').classList.add('hidden'); }
  function confirmBox(title, text, okLabel, onOk, danger) {
    modal('<h3>' + title + '</h3><p class="muted">' + text + '</p><div class="btn-row" style="justify-content:flex-end"><button class="btn" data-x>Batal</button><button class="btn ' + (danger ? 'danger' : 'primary') + '" data-ok>' + okLabel + '</button></div>', function (b) {
      b.querySelector('[data-x]').onclick = closeModal;
      b.querySelector('[data-ok]').onclick = function () { closeModal(); onOk(); };
    });
  }
  function ring(val, max, label, color) {
    var p = max ? Math.round(val / max * 100) : 0;
    return '<div class="ring" style="--p:' + p + ';--c:' + (color || 'var(--primary)') + '"><div><span>' + val + '<small>' + label + '</small></span></div></div>';
  }
  function setNav(name) {
    document.querySelectorAll('[data-nav]').forEach(function (a) { a.classList.toggle('active', a.dataset.nav === name); });
    document.getElementById('nav').classList.remove('open');
  }
  function footer() { return '<div class="footer">Latihan SKD CPNS · soal ditulis ulang dari pola try out & simulasi CAT BKN, ditambah soal prediksi. Bukan situs resmi BKN.<br>Data riwayat tersimpan hanya di browser ini.</div>'; }

  /* ---------- Sesi ujian ---------- */
  function startSession(opt) {
    var start = function () {
      active = { id: 'S' + Date.now(), mode: opt.mode, title: opt.title, pid: opt.pid || null, refs: opt.refs, ans: {}, ragu: {}, cur: 0, start: Date.now(), deadline: opt.mode === 'simulasi' ? Date.now() + (opt.durasi || DURASI) : null, seen: {} };
      saveActive(); location.hash = '#/ujian';
    };
    if (active) confirmBox('Ada sesi yang belum selesai', 'Sesi "' + h(active.title) + '" akan dihapus jika kamu memulai sesi baru.', 'Mulai baru', start, true);
    else start();
  }
  function finishSession() {
    if (!active) return;
    var sc = score(active.refs, active.ans), full = isFull(active.refs);
    var rec = { id: active.id, date: Date.now(), mode: active.mode, title: active.title, pid: active.pid, refs: active.refs, ans: active.ans, ragu: active.ragu, dur: Date.now() - active.start,
      sc: { TWK: sc.sec.TWK.skor, TIU: sc.sec.TIU.skor, TKP: sc.sec.TKP.skor, total: sc.total }, full: full, lulus: full ? lulus(sc, pgOf(active.pid)) : null };
    history.unshift(rec); if (history.length > 60) history.length = 60;
    save('skd-history', history); active = null; save('skd-active', null);
    location.hash = '#/hasil/' + rec.id;
  }

  var timerId = null;
  function renderExam() {
    if (!active) { location.hash = '#/'; return; }
    document.body.classList.add('exam-mode');
    var s = active, n = s.refs.length;
    if (s.cur >= n) s.cur = n - 1;
    var q = Q(s.refs[s.cur]), a = s.ans[s.cur], latihan = s.mode === 'latihan', revealed = latihan && a != null;
    s.seen[s.cur] = 1;
    var answered = Object.keys(s.ans).length;

    var opts = q.o.map(function (o, i) {
      var Lt = L[i], cls = 'opt', extra = '';
      if (revealed) {
        if (q.b === 'TKP') { var pt = q.p[i]; cls += pt === 5 ? ' correct' : (Lt === a ? ' wrong' : ''); extra = '<span class="pts">' + pt + ' poin</span>'; }
        else { if (Lt === q.k) cls += ' correct'; else if (Lt === a) cls += ' wrong'; }
      } else if (Lt === a) cls += ' sel';
      var body = q.fig ? Figural.opt(q.fig, i) : o;
      return '<button class="' + cls + '" data-opt="' + Lt + '"' + (revealed ? ' disabled' : '') + '><span class="L">' + Lt + '</span><span class="opt-body">' + body + '</span>' + extra + '</button>';
    }).join('');

    var explain = '';
    if (revealed) {
      var ok = isRight(q, a), pts = pointsFor(q, a);
      var verdict = q.b === 'TKP' ? 'Kamu mendapat ' + pts + ' poin' + (pts === 5 ? ' — jawaban terbaik!' : ' (jawaban terbaik: ' + L[q.p.indexOf(5)] + ')') : (ok ? 'Benar! +5 poin' : 'Kurang tepat. Jawaban benar: ' + q.k);
      explain = '<div class="explain ' + (ok ? 'ok' : 'bad') + '"><div class="verdict">' + verdict + '</div><h4>Pembahasan</h4><div class="body">' + q.e + '</div></div>';
    }

    // panel nomor per bagian
    var counts = { TWK: 0, TIU: 0, TKP: 0 }, firstIdx = {};
    s.refs.forEach(function (r, i) { var qq = Q(r); if (qq) { counts[qq.b]++; if (firstIdx[qq.b] == null) firstIdx[qq.b] = i; } });
    var tabs = SEC.filter(function (b) { return counts[b]; }).map(function (b) { return '<button data-jump="' + firstIdx[b] + '" class="' + (q.b === b ? 'on' : '') + '">' + b + ' (' + counts[b] + ')</button>'; }).join('');
    var nums = s.refs.map(function (r, i) {
      var c = 'num';
      if (latihan && s.ans[i] != null) c += isRight(Q(r), s.ans[i]) ? ' right' : ' wrongn';
      else if (s.ragu[i]) c += ' ragu'; else if (s.ans[i] != null) c += ' ans';
      if (i === s.cur) c += ' cur';
      return '<button class="' + c + '" data-jump="' + i + '">' + (i + 1) + '</button>';
    }).join('');
    var legend = latihan ? '<span><i style="background:var(--ok)"></i>Benar/poin 5</span><span><i style="background:var(--bad)"></i>Belum tepat</span><span><i></i>Belum dijawab</span>'
      : '<span><i style="background:var(--ok)"></i>Dijawab</span><span><i style="background:var(--warn)"></i>Ragu-ragu</span><span><i></i>Belum</span>';

    $app.innerHTML =
      '<div class="exam-head"><span class="badge">' + (latihan ? 'Mode Latihan' : 'Simulasi CAT') + '</span><span class="title">' + h(s.title) + '</span>' +
      '<span class="muted small">' + answered + '/' + n + ' dijawab</span>' +
      '<span class="timer" id="timer">--:--</span>' +
      '<button class="btn sm" id="exitBtn" title="Simpan & keluar">Keluar</button>' +
      '<button class="btn sm primary" id="finishBtn">Selesai</button></div>' +
      '<div class="exam"><div class="card">' +
      '<div class="qnum">Soal ' + (s.cur + 1) + ' dari ' + n + ' <span class="badge ' + q.b + '">' + q.b + '</span><span class="badge" style="background:var(--bg);color:var(--muted)">' + h(q.t) + '</span></div>' +
      '<div class="qtext">' + q.q + (q.fig ? Figural.stem(q.fig) : '') + '</div>' +
      '<div class="opts">' + opts + '</div>' + explain +
      '<div class="exam-nav"><button class="btn" id="prevBtn"' + (s.cur ? '' : ' disabled') + '>← Sebelumnya</button>' +
      (latihan ? '' : '<button class="btn warn" id="raguBtn">' + (s.ragu[s.cur] ? '✓ Ragu-ragu' : 'Ragu-ragu') + '</button>') +
      '<span class="spacer"></span>' +
      (s.cur < n - 1 ? '<button class="btn primary" id="nextBtn">Berikutnya →</button>' : '<button class="btn primary" id="finish2">Selesai & lihat hasil</button>') +
      '</div><p class="muted small kbd-hint" style="margin:14px 0 0">Pintasan: <kbd>A</kbd>–<kbd>E</kbd> pilih jawaban · <kbd>←</kbd> <kbd>→</kbd> pindah soal' + (latihan ? '' : ' · <kbd>R</kbd> ragu-ragu') + '</p></div>' +
      '<aside class="card panel"><div class="sect-tabs">' + tabs + '</div><div class="numgrid">' + nums + '</div><div class="legend">' + legend + '</div></aside></div>';

    $app.querySelectorAll('[data-opt]').forEach(function (b) { b.onclick = function () { choose(b.dataset.opt); }; });
    $app.querySelectorAll('[data-jump]').forEach(function (b) { b.onclick = function () { go(+b.dataset.jump); }; });
    var el;
    if ((el = document.getElementById('prevBtn'))) el.onclick = function () { go(s.cur - 1); };
    if ((el = document.getElementById('nextBtn'))) el.onclick = function () { go(s.cur + 1); };
    if ((el = document.getElementById('raguBtn'))) el.onclick = toggleRagu;
    document.getElementById('exitBtn').onclick = function () { saveActive(); location.hash = '#/'; toast('Sesi disimpan. Lanjutkan kapan saja dari Beranda.'); };
    document.getElementById('finishBtn').onclick = askFinish;
    if ((el = document.getElementById('finish2'))) el.onclick = askFinish;
    tick(); clearInterval(timerId); timerId = setInterval(tick, 1000);
    window.scrollTo({ top: 0 });
  }
  function tick() {
    var t = document.getElementById('timer'); if (!t || !active) { clearInterval(timerId); return; }
    if (active.deadline) {
      var left = active.deadline - Date.now();
      t.textContent = '⏱ ' + fmtTime(left); t.classList.toggle('low', left < 5 * 60 * 1000);
      if (left <= 0) { clearInterval(timerId); toast('Waktu habis! Jawaban dikumpulkan otomatis.'); finishSession(); }
    } else t.textContent = '⏱ ' + fmtTime(Date.now() - active.start);
  }
  function choose(Lt) {
    var s = active; if (s.mode === 'latihan' && s.ans[s.cur] != null) return;
    if (s.mode === 'simulasi' && s.ans[s.cur] === Lt) delete s.ans[s.cur]; else s.ans[s.cur] = Lt;
    saveActive(); renderExam();
  }
  function toggleRagu() { var s = active; if (s.ragu[s.cur]) delete s.ragu[s.cur]; else s.ragu[s.cur] = 1; saveActive(); renderExam(); }
  function go(i) { if (i < 0 || i >= active.refs.length) return; active.cur = i; saveActive(); renderExam(); }
  function askFinish() {
    var n = active.refs.length, ans = Object.keys(active.ans).length, rg = Object.keys(active.ragu).length;
    var info = 'Terjawab <b>' + ans + '</b> dari ' + n + ' soal.' + (n - ans ? ' <b>' + (n - ans) + '</b> soal belum dijawab (nilai 0).' : '') + (rg ? ' Ada <b>' + rg + '</b> soal ditandai ragu-ragu.' : '');
    confirmBox('Akhiri sesi?', info, 'Ya, selesai', finishSession);
  }
  document.addEventListener('keydown', function (e) {
    if (!active || location.hash !== '#/ujian' || !document.getElementById('modal').classList.contains('hidden')) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key.toUpperCase();
    if (L.indexOf(k) >= 0 && k.length === 1) choose(k);
    else if (e.key === 'ArrowRight') go(active.cur + 1);
    else if (e.key === 'ArrowLeft') go(active.cur - 1);
    else if (k === 'R' && active.mode === 'simulasi') toggleRagu();
  });

  /* ---------- Halaman ---------- */
  function bestOf(pid) { var b = null; history.forEach(function (r) { if (r.pid === pid && r.full) { if (!b || r.sc.total > b.sc.total) b = r; } }); return b; }
  function paketCard(p) {
    var refs = refsOf(p.id), b = bestOf(p.id);
    return '<div class="card paket-card"><div class="meta"><span class="badge">' + h(p.tag) + '</span><span class="badge ' + (p.level === 'Sulit' ? 'bad' : 'warn') + '">' + h(p.level) + '</span><span class="badge" style="background:var(--bg);color:var(--muted)">' + refs.length + ' soal</span></div>' +
      '<h3>' + h(p.nama) + ' — ' + h(p.judul) + '</h3><p>' + h(p.desc) + '</p>' + (p.pg ? '<p class="small muted">Ambang batas paket ini: TWK ' + p.pg.TWK + ' · TIU ' + p.pg.TIU + ' · TKP ' + p.pg.TKP + '</p>' : '') +
      '<div class="best">' + (b ? 'Skor terbaik: <b>' + b.sc.total + '</b> ' + (b.lulus ? '<span class="badge ok">Lulus PG</span>' : '<span class="badge bad">Belum lulus PG</span>') : 'Belum pernah dikerjakan') + '</div>' +
      '<div class="btn-row"><button class="btn primary" data-sim="' + p.id + '">Simulasi CAT (100 mnt)</button><button class="btn" data-lat="' + p.id + '">Mode Latihan</button></div></div>';
  }
  function bindPaketButtons() {
    $app.querySelectorAll('[data-sim]').forEach(function (b) { b.onclick = function () { var p = paketById(b.dataset.sim); startSession({ mode: 'simulasi', title: p.nama + ' · ' + p.judul, pid: p.id, refs: refsOf(p.id) }); }; });
    $app.querySelectorAll('[data-lat]').forEach(function (b) { b.onclick = function () { var p = paketById(b.dataset.lat); startSession({ mode: 'latihan', title: p.nama + ' · ' + p.judul, pid: p.id, refs: refsOf(p.id) }); }; });
  }

  function pageHome() {
    setNav('home');
    var to = history.filter(function (r) { return r.full && r.mode === 'simulasi'; }), n = to.length;
    function rata(k) { return n ? Math.round(to.reduce(function (m, r) { return m + r.sc[k]; }, 0) / n) : null; }
    var best = to.reduce(function (m, r) { return Math.max(m, r.sc.total); }, 0), nLulus = to.filter(function (r) { return r.lulus; }).length;
    var dijawab = {};
    history.forEach(function (r) { r.refs.forEach(function (ref, i) { if (r.ans[i] != null && ref.indexOf('lat-') !== 0) dijawab[ref] = 1; }); });
    function stat(v, label) { return '<div class="card stat"><b>' + v + '</b><span>' + label + '</span></div>'; }
    var perSec = SEC.map(function (bg) {
      var v = rata(bg), max = { TWK: 150, TIU: 175, TKP: 225 }[bg];
      return '<div class="card"><span class="badge ' + bg + '">' + bg + '</span><h3 style="margin:8px 0">' + (v == null ? '–' : v) + ' <span class="muted small">rata-rata / ' + max + '</span></h3>' +
        '<div class="bar"><span style="width:' + ((v || 0) / max * 100) + '%;background:var(--' + bg.toLowerCase() + ')"></span><i class="pg" style="left:' + (PG[bg] / max * 100) + '%"></i></div>' +
        '<div class="small muted" style="margin-top:6px">Ambang batas ' + PG[bg] + (v == null ? '' : v >= PG[bg] ? ' · <b style="color:var(--ok)">memenuhi</b>' : ' · <b style="color:var(--bad)">kurang ' + (PG[bg] - v) + '</b>') + '</div></div>';
    }).join('');
    var resume = active ? '<div class="card resume"><div style="flex:1"><b>Sesi belum selesai:</b> ' + h(active.title) + '<div class="muted small">' + Object.keys(active.ans).length + '/' + active.refs.length + ' dijawab' + (active.deadline ? ' · sisa waktu ' + fmtTime(active.deadline - Date.now()) : '') + '</div></div><a class="btn primary" href="#/ujian">Lanjutkan</a><button class="btn ghost" id="dropActive">Buang</button></div>' : '';
    var recent = history.slice(0, 3).map(histRow).join('');
    function menu(no, href, judul, isi, tombol) { return '<a class="card menu-card" href="' + href + '"><span class="menu-no">' + no + '</span><h3>' + judul + '</h3><p class="muted small">' + isi + '</p><b class="small">' + tombol + ' →</b></a>'; }
    $app.innerHTML = '<h1>Latihan SKD CPNS</h1>' + resume +
      '<div class="section-title"><h2>1. Status belajar</h2><a href="#/analisis">Analisis & riwayat lengkap →</a></div>' +
      '<div class="grid g4">' + stat(n, 'try out selesai') + stat(n ? rata('total') : '–', 'rata-rata nilai (maks 550)') + stat(n ? best : '–', 'nilai terbaik') + stat(n ? nLulus + '/' + n : '–', 'lulus ambang batas') + '</div>' +
      '<div class="grid g3" style="margin-top:16px">' + perSec + '</div>' +
      '<p class="muted small">Soal pernah dijawab: <b>' + Object.keys(dijawab).length + '</b> dari ' + allRefs().length + ' · sesi tersimpan: <b>' + history.length + '</b>. Nilai di atas hanya dihitung dari Simulasi CAT lengkap.</p>' +
      (recent ? '<div class="card" style="padding:6px 12px;overflow:auto"><table class="tbl">' + histHead() + recent + '</table></div>' : '') +
      '<div class="section-title"><h2>Menu belajar</h2></div><div class="grid g3">' +
      menu(2, '#/materi', 'Pembahasan Jenis Soal', 'Penjelasan, trik cepat, dan latihan tiap jenis soal TWK, TIU, dan TKP.', 'Pelajari & latihan') +
      menu(3, '#/paket', 'Kerjakan Try Out', availablePaket().length + ' paket soal lengkap (110 soal, 100 menit) dan simulasi acak.', 'Pilih paket') +
      menu(4, '#/panduan', 'Panduan SKD CPNS', 'Aturan, ambang batas, strategi, dan cara memakai situs.', 'Baca panduan') +
      '</div>' + footer();
    var d = document.getElementById('dropActive'); if (d) d.onclick = function () { confirmBox('Buang sesi?', 'Jawaban pada sesi ini akan hilang.', 'Buang', function () { active = null; save('skd-active', null); route(); }, true); };
  }
  function histHead() { return '<tr><th>Tanggal</th><th>Sesi</th><th>TWK</th><th>TIU</th><th>TKP</th><th>Total</th><th></th></tr>'; }
  function histRow(r) {
    var pg = pgOf(r.pid);
    function c(b) { var v = r.sc[b]; return r.full ? '<span style="color:' + (v >= pg[b] ? 'var(--ok)' : 'var(--bad)') + ';font-weight:700">' + v + '</span>' : v; }
    return '<tr><td class="small muted">' + fmtDate(r.date) + '</td><td>' + h(r.title) + '<div class="small muted">' + (r.mode === 'simulasi' ? 'Simulasi' : 'Latihan') + ' · ' + r.refs.length + ' soal</div></td><td>' + c('TWK') + '</td><td>' + c('TIU') + '</td><td>' + c('TKP') + '</td><td><b>' + r.sc.total + '</b> ' + (r.lulus === true ? '<span class="badge ok">Lulus</span>' : r.lulus === false ? '<span class="badge bad">TL</span>' : '') + '</td><td style="white-space:nowrap"><a class="btn sm" href="#/hasil/' + r.id + '">Hasil</a> <a class="btn sm" href="#/bahas/' + r.id + '">Bahas</a></td></tr>';
  }

  function pagePaket() {
    setNav('paket');
    $app.innerHTML = '<h1>Kerjakan Try Out</h1><p class="muted">Setiap paket berisi 110 soal (TWK 30, TIU 35, TKP 45) seperti SKD sungguhan. <b>Simulasi CAT</b>: 100 menit, nilai dan pembahasan muncul di akhir. <b>Mode Latihan</b>: tanpa batas waktu, pembahasan muncul setiap kali kamu menjawab.</p>' +
      '<div class="grid g2">' + availablePaket().map(paketCard).join('') + '</div>' +
      '<div class="card" style="margin-top:16px"><h3>Simulasi acak campuran</h3><p class="muted">110 soal diambil acak dari semua paket CPNS (paket kedinasan tidak ikut) dengan komposisi resmi. Cocok untuk try out ulang tanpa hafal urutan.</p><button class="btn primary" id="mixBtn">Mulai simulasi acak</button></div>' + footer();
    bindPaketButtons();
    document.getElementById('mixBtn').onclick = function () {
      var all = allRefs().filter(function (r) { return !(paketById(r.split(':')[0]) || {}).kedinasan; }), refs = [];
      [['TWK', 30], ['TIU', 35], ['TKP', 45]].forEach(function (x) { refs = refs.concat(shuffle(all.filter(function (r) { return Q(r).b === x[0]; })).slice(0, x[1])); });
      startSession({ mode: 'simulasi', title: 'Simulasi Acak Campuran', refs: refs });
    };
  }

  function pageTopik(pre) {
    setNav('materi');
    var st = pageTopik.st = pageTopik.st || { b: 'TIU', t: {}, n: 10 };
    if (pre) { st.b = pre.b; st.t = {}; st.t[pre.t] = 1; }
    var subs = subtopics(st.b);
    var wrongRefs = wrongPool();
    $app.innerHTML = '<div class="btn-row" style="margin-bottom:12px"><a class="btn sm" href="#/materi">← Pembahasan Jenis Soal</a></div><h1>Latihan per Topik</h1><p class="muted">Pilih bagian dan subtopik yang ingin diasah. Soal diambil acak dari semua paket, dan pembahasan langsung muncul setiap kali kamu menjawab.</p>' +
      '<div class="card"><label class="field">Bagian</label><div class="chips" style="margin:8px 0 18px">' + SEC.map(function (b) { return '<button class="chip ' + (st.b === b ? 'on' : '') + '" data-b="' + b + '">' + b + ' — ' + SEC_NAME[b] + '</button>'; }).join('') + '</div>' +
      '<label class="field">Subtopik <span class="muted small" style="font-weight:400">(kosongkan = semua)</span></label><div class="chips" style="margin:8px 0 18px">' + subs.map(function (s) { return '<button class="chip ' + (st.t[s.t] ? 'on' : '') + '" data-t="' + h(s.t) + '">' + h(s.t) + ' <span class="muted">(' + s.n + ')</span></button>'; }).join('') + '</div>' +
      '<label class="field" style="max-width:220px">Jumlah soal<select id="nSel">' + [5, 10, 15, 20, 30].map(function (n) { return '<option ' + (st.n === n ? 'selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label>' +
      '<div class="btn-row" style="margin-top:18px"><button class="btn primary" id="goT">Mulai latihan</button></div></div>' +
      '<div class="card" style="margin-top:16px"><h3>Ulangi soal yang pernah salah</h3><p class="muted">' + (wrongRefs.length ? 'Ada <b>' + wrongRefs.length + '</b> soal yang pernah kamu jawab salah (TKP: poin di bawah 4). Kerjakan lagi sampai benar.' : 'Belum ada. Soal yang kamu jawab salah akan terkumpul di sini.') + '</p><button class="btn" id="goW"' + (wrongRefs.length ? '' : ' disabled') + '>Latih soal salah</button></div>' + footer();
    $app.querySelectorAll('[data-b]').forEach(function (b) { b.onclick = function () { st.b = b.dataset.b; st.t = {}; pageTopik(); }; });
    $app.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { if (st.t[b.dataset.t]) delete st.t[b.dataset.t]; else st.t[b.dataset.t] = 1; b.classList.toggle('on'); }; });
    document.getElementById('nSel').onchange = function () { st.n = +this.value; };
    document.getElementById('goT').onclick = function () {
      var keys = Object.keys(st.t);
      var pool = allRefs().filter(function (r) { var q = Q(r); return q.b === st.b && (!keys.length || st.t[q.t]); });
      var refs = shuffle(pool).slice(0, st.n);
      startSession({ mode: 'latihan', title: 'Latihan ' + st.b + (keys.length ? ' · ' + keys.join(', ') : ''), refs: refs });
    };
    document.getElementById('goW').onclick = function () { startSession({ mode: 'latihan', title: 'Ulangi Soal Salah', refs: shuffle(wrongRefs).slice(0, 30) }); };
  }
  function wrongPool() {
    var last = {};
    history.slice().reverse().forEach(function (r) { r.refs.forEach(function (ref, i) { var q = Q(ref), a = r.ans[i]; if (!q || a == null) return; last[ref] = q.b === 'TKP' ? pointsFor(q, a) >= 4 : a === q.k; }); });
    return Object.keys(last).filter(function (k) { return !last[k] && k.indexOf('lat-') !== 0; });
  }

  function findRec(id) { return history.filter(function (r) { return r.id === id; })[0]; }
  function pageHasil(id) {
    setNav('');
    var r = findRec(id); if (!r) { $app.innerHTML = '<div class="empty">Hasil tidak ditemukan.</div>'; return; }
    var sc = score(r.refs, r.ans), full = r.full, PG = pgOf(r.pid);
    var secCards = SEC.filter(function (b) { return sc.sec[b].n; }).map(function (b) {
      var s = sc.sec[b], color = 'var(--' + b.toLowerCase() + ')';
      var pgLine = full ? '<div class="bar" style="margin-top:10px"><span style="width:' + (s.skor / s.max * 100) + '%;background:' + color + '"></span><i class="pg" style="left:' + (PG[b] / s.max * 100) + '%"></i></div><div class="small muted" style="margin-top:4px">Ambang batas ' + PG[b] + ' · ' + (s.skor >= PG[b] ? '<b style="color:var(--ok)">Memenuhi</b>' : '<b style="color:var(--bad)">Kurang ' + (PG[b] - s.skor) + '</b>') + '</div>' : '';
      return '<div class="card"><div class="sec-score">' + ring(s.skor, s.max, '/ ' + s.max, color) + '<div><span class="badge ' + b + '">' + b + '</span><div style="margin-top:6px" class="small">' + (b === 'TKP' ? 'Poin 5: <b>' + s.benar + '</b> · lainnya: ' + s.salah : 'Benar <b>' + s.benar + '</b> · Salah ' + s.salah) + ' · Kosong ' + s.kosong + '</div></div></div>' + pgLine + '</div>';
    }).join('');
    var topics = Object.keys(sc.topic).map(function (k) { return sc.topic[k]; }).sort(function (a, b) { return a.got / a.max - b.got / b.max; });
    var trows = topics.map(function (t) { var p = Math.round(t.got / t.max * 100); return '<tr><td><span class="badge ' + t.b + '">' + t.b + '</span> ' + h(t.t) + '</td><td>' + t.n + '</td><td style="min-width:160px"><div class="bar"><span style="width:' + p + '%;background:' + (p >= 70 ? 'var(--ok)' : p >= 50 ? 'var(--warn)' : 'var(--bad)') + '"></span></div></td><td><b>' + p + '%</b></td><td><button class="btn sm" data-lt="' + t.b + '|' + h(t.t) + '">Latih</button></td></tr>'; }).join('');
    var verdict = full ? '<div class="lulus ' + (r.lulus ? 'y' : 'n') + '">' + (r.lulus ? '✔ Memenuhi ambang batas SKD' : '✘ Belum memenuhi ambang batas') + '</div>' : '';
    var tips = '';
    if (full && !r.lulus) {
      var low = SEC.filter(function (b) { return sc.sec[b].skor < PG[b]; });
      tips = '<div class="explain bad" style="margin-top:14px"><h4>Yang perlu dikejar</h4><div class="body">' + low.map(function (b) { var need = PG[b] - sc.sec[b].skor; return '• ' + b + ': kurang ' + need + ' poin' + (b === 'TKP' ? ' (sekitar ' + Math.ceil(need / 2) + ' soal yang poinnya naik dari 3 ke 5)' : ' (≈ ' + Math.ceil(need / 5) + ' jawaban benar lagi)'); }).join('\n') + '\nIngat: semua bagian harus lulus. Nilai total tinggi tidak menolong jika satu bagian di bawah ambang batas.</div></div>';
    }
    $app.innerHTML = '<div class="btn-row" style="margin-bottom:12px"><a class="btn sm" href="#/">← Beranda</a></div>' +
      '<div class="card" style="display:flex;gap:24px;align-items:center;flex-wrap:wrap"><div><div class="muted small">' + h(r.title) + ' · ' + fmtDate(r.date) + ' · ' + fmtTime(r.dur) + '</div><div class="score-big">' + sc.total + ' <span class="muted" style="font-size:1.2rem">/ ' + (sc.sec.TWK.max + sc.sec.TIU.max + sc.sec.TKP.max) + '</span></div><div style="margin-top:8px">' + verdict + '</div></div>' +
      '<div class="btn-row" style="margin-left:auto"><a class="btn primary" href="#/bahas/' + r.id + '">Lihat pembahasan</a>' + (r.pid ? '<button class="btn" id="again">Ulangi paket</button>' : '') + '</div></div>' + tips +
      '<div class="grid g3" style="margin-top:16px">' + secCards + '</div>' +
      '<div class="section-title"><h2>Kekuatan per subtopik</h2><span class="muted small">diurutkan dari yang paling lemah</span></div><div class="card" style="padding:6px 12px;overflow:auto"><table class="tbl"><tr><th>Subtopik</th><th>Soal</th><th>Penguasaan</th><th></th><th></th></tr>' + trows + '</table></div>' + footer();
    bindLatihTopik();
    var ag = document.getElementById('again'); if (ag) ag.onclick = function () { var p = paketById(r.pid); startSession({ mode: r.mode, title: p.nama + ' · ' + p.judul, pid: p.id, refs: refsOf(p.id) }); };
  }
  function bindLatihTopik() {
    $app.querySelectorAll('[data-lt]').forEach(function (b) { b.onclick = function () { var x = b.dataset.lt.split('|'); location.hash = '#/topik'; setTimeout(function () { pageTopik({ b: x[0], t: x[1] }); }, 0); }; });
  }

  function pageBahas(id) {
    setNav('');
    var r = findRec(id); if (!r) { $app.innerHTML = '<div class="empty">Data tidak ditemukan.</div>'; return; }
    var f = pageBahas.f = pageBahas.f && pageBahas.f.id === id ? pageBahas.f : { id: id, v: 'semua' };
    var items = r.refs.map(function (ref, i) { return { i: i, q: Q(ref), a: r.ans[i] }; }).filter(function (x) {
      if (!x.q) return false;
      if (f.v === 'salah') return x.a == null || !isRight(x.q, x.a);
      if (f.v === 'ragu') return r.ragu && r.ragu[x.i];
      if (SEC.indexOf(f.v) >= 0) return x.q.b === f.v;
      return true;
    });
    var html = items.map(function (x) {
      var q = x.q, a = x.a, pt = pointsFor(q, a), ok = a != null && isRight(q, a);
      var opts = q.o.map(function (o, i) {
        var Lt = L[i], cls = 'opt', extra = '';
        if (q.b === 'TKP') { extra = '<span class="pts">' + q.p[i] + '</span>'; if (q.p[i] === 5) cls += ' correct'; else if (Lt === a) cls += ' wrong'; }
        else { if (Lt === q.k) cls += ' correct'; else if (Lt === a) cls += ' wrong'; }
        if (Lt === a) cls += ' sel';
        return '<div class="' + cls + '"><span class="L">' + Lt + '</span><span class="opt-body">' + (q.fig ? Figural.opt(q.fig, i) : o) + (Lt === a ? ' <span class="badge">jawabanmu</span>' : '') + '</span>' + extra + '</div>';
      }).join('');
      var status = a == null ? '<span class="badge warn">Tidak dijawab</span>' : q.b === 'TKP' ? '<span class="badge ' + (pt === 5 ? 'ok' : pt >= 4 ? 'warn' : 'bad') + '">' + pt + ' poin</span>' : (ok ? '<span class="badge ok">Benar</span>' : '<span class="badge bad">Salah</span>');
      return '<div class="card review-item"><div class="qnum">No. ' + (x.i + 1) + ' <span class="badge ' + q.b + '">' + q.b + '</span><span class="badge" style="background:var(--bg);color:var(--muted)">' + h(q.t) + '</span>' + status + (r.ragu && r.ragu[x.i] ? '<span class="badge warn">ragu</span>' : '') + '</div><div class="qtext">' + q.q + (q.fig ? Figural.stem(q.fig) : '') + '</div><div class="opts">' + opts + '</div><div class="explain"><h4>Pembahasan</h4><div class="body">' + q.e + '</div></div></div>';
    }).join('');
    var fl = [['semua', 'Semua'], ['salah', 'Salah / kosong'], ['ragu', 'Ragu-ragu'], ['TWK', 'TWK'], ['TIU', 'TIU'], ['TKP', 'TKP']];
    $app.innerHTML = '<div class="btn-row" style="margin-bottom:12px"><a class="btn sm" href="#/hasil/' + r.id + '">← Kembali ke hasil</a></div><h1>Pembahasan</h1><p class="muted">' + h(r.title) + '. Jawaban hijau adalah kunci (pada TKP, opsi berpoin 5). Untuk TKP, angka di kanan menunjukkan poin tiap opsi.</p>' +
      '<div class="filters">' + fl.map(function (x) { return '<button class="chip ' + (f.v === x[0] ? 'on' : '') + '" data-f="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      (html || '<div class="empty">Tidak ada soal untuk filter ini.</div>') + footer();
    $app.querySelectorAll('[data-f]').forEach(function (b) { b.onclick = function () { f.v = b.dataset.f; pageBahas(id); }; });
  }

  function pageAnalisis() {
    setNav('home');
    if (!history.length) { $app.innerHTML = '<h1>Analisis</h1><div class="card empty">Belum ada data. Kerjakan satu paket atau latihan topik dulu, lalu analisis kelemahanmu akan muncul di sini.<div style="margin-top:14px"><a class="btn primary" href="#/paket">Mulai latihan</a></div></div>' + footer(); return; }
    var agg = {};
    history.forEach(function (r) { var sc = score(r.refs, r.ans); Object.keys(sc.topic).forEach(function (k) { var t = sc.topic[k], a = agg[k] || (agg[k] = { b: t.b, t: t.t, got: 0, max: 0, n: 0 }); a.got += t.got; a.max += t.max; a.n += t.n; }); });
    var topics = Object.keys(agg).map(function (k) { return agg[k]; }).sort(function (a, b) { return a.got / a.max - b.got / b.max; });
    var fulls = history.filter(function (r) { return r.full; }).slice(0, 10).reverse();
    var trend = '';
    if (fulls.length) {
      var W = 640, H = 200, max = 550, step = fulls.length > 1 ? (W - 60) / (fulls.length - 1) : 0;
      function y(v) { return H - 24 - v / max * (H - 44); }
      var lines = SEC.map(function (b) { var c = 'var(--' + b.toLowerCase() + ')'; return '<polyline fill="none" stroke="' + c + '" stroke-width="2.5" points="' + fulls.map(function (r, i) { return (40 + i * step) + ',' + y(r.sc[b]); }).join(' ') + '"/>' + fulls.map(function (r, i) { return '<circle cx="' + (40 + i * step) + '" cy="' + y(r.sc[b]) + '" r="3.5" fill="' + c + '"/>'; }).join(''); }).join('');
      var tot = '<polyline fill="none" stroke="var(--primary)" stroke-width="3" points="' + fulls.map(function (r, i) { return (40 + i * step) + ',' + y(r.sc.total); }).join(' ') + '"/>';
      var grid = [0, 100, 200, 300, 400, 500].map(function (v) { return '<line x1="34" x2="' + (W - 10) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="var(--line)"/><text x="28" y="' + (y(v) + 4) + '" font-size="10" text-anchor="end" fill="var(--muted)">' + v + '</text>'; }).join('');
      trend = '<div class="section-title"><h2>Tren skor try out lengkap</h2><span class="small muted"><b style="color:var(--primary)">━</b> Total <b style="color:var(--twk)">━</b> TWK <b style="color:var(--tiu)">━</b> TIU <b style="color:var(--tkp)">━</b> TKP</span></div><div class="card"><svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto">' + grid + lines + tot + '</svg></div>';
    }
    var rows = topics.map(function (t) { var p = Math.round(t.got / t.max * 100); return '<tr><td><span class="badge ' + t.b + '">' + t.b + '</span> ' + h(t.t) + '</td><td>' + t.n + '</td><td style="min-width:160px"><div class="bar"><span style="width:' + p + '%;background:' + (p >= 70 ? 'var(--ok)' : p >= 50 ? 'var(--warn)' : 'var(--bad)') + '"></span></div></td><td><b>' + p + '%</b></td><td><button class="btn sm" data-lt="' + t.b + '|' + h(t.t) + '">Latih</button></td></tr>'; }).join('');
    var weak = topics.slice(0, 3).map(function (t) { return '<b>' + h(t.t) + '</b> (' + t.b + ')'; }).join(', ');
    $app.innerHTML = '<h1>Analisis Kemampuan</h1><p class="muted">Gabungan dari ' + history.length + ' sesi. Fokuskan latihan pada subtopik berwarna merah.</p>' +
      '<div class="explain"><h4>Prioritas belajar</h4><div class="body">Tiga subtopik terlemahmu saat ini: ' + weak + '. Latih 10–15 soal per subtopik, baca pembahasannya, lalu ulangi dengan menu "Ulangi soal yang pernah salah".</div></div>' + trend +
      '<div class="section-title"><h2>Penguasaan per subtopik</h2></div><div class="card" style="padding:6px 12px;overflow:auto"><table class="tbl"><tr><th>Subtopik</th><th>Soal</th><th>Penguasaan</th><th></th><th></th></tr>' + rows + '</table></div>' +
      '<div class="section-title"><h2>Semua riwayat</h2><button class="btn sm danger" id="clearH">Hapus riwayat</button></div><div class="card" style="padding:6px 12px;overflow:auto"><table class="tbl">' + histHead() + history.map(histRow).join('') + '</table></div>' + footer();
    bindLatihTopik();
    document.getElementById('clearH').onclick = function () { confirmBox('Hapus semua riwayat?', 'Seluruh skor dan data analisis di browser ini akan dihapus permanen.', 'Hapus', function () { history = []; save('skd-history', history); route(); }, true); };
  }

  /* ---------- Halaman Pembahasan ---------- */
  var bahan = { b: 'TWK', kisi: false };
  function latRefs(id) { return (SKD.soal['lat-' + id] || []).map(function (_, i) { return 'lat-' + id + ':' + i; }); }
  function kisiBadge(m) { return m.kisi ? '<span class="badge ok">Kisi-kisi Kepmen 674</span>' : '<span class="badge warn">Di luar kisi-kisi</span>'; }
  function soalBahas(ref, no) {
    var q = Q(ref);
    var opts = q.o.map(function (o, i) {
      var key = q.b === 'TKP' ? q.p[i] === 5 : L[i] === q.k;
      return '<div class="opt' + (key ? ' key' : '') + '"><span class="L">' + L[i] + '</span><span class="opt-body">' + (q.fig ? Figural.opt(q.fig, i) : o) + '</span>' + (q.b === 'TKP' ? '<span class="pts">' + q.p[i] + ' poin</span>' : '') + '</div>';
    }).join('');
    var kunci = q.b === 'TKP' ? L[q.p.indexOf(5)] : q.k;
    return '<div class="card review-item bahan-soal"><div class="qnum">Latihan ' + no + '</div>' +
      '<div class="qtext">' + q.q + (q.fig ? Figural.stem(q.fig) : '') + '</div><div class="opts">' + opts + '</div>' +
      '<button class="btn sm" data-jawab aria-expanded="false" style="margin-top:12px">Lihat jawaban & pembahasan</button>' +
      '<div class="explain jawab"><div class="verdict">' + (q.b === 'TKP' ? 'Jawaban terbaik (5 poin): ' : 'Jawaban: ') + kunci + '</div><div class="body">' + q.e + '</div></div></div>';
  }
  function daftar(judul, arr) { return arr && arr.length ? '<h3>' + judul + '</h3><ul>' + arr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : ''; }
  function pageMateri(id) {
    setNav('materi');
    var m = SKD.materi.filter(function (x) { return x.id === id; })[0];
    if (!m) {
      var cards = SKD.materi.filter(function (x) { return x.b === bahan.b && (!bahan.kisi || x.kisi); }).map(function (x) {
        return '<a class="card kat" href="#/materi/' + x.id + '"><div>' + kisiBadge(x) + '</div><h3>' + h(x.n) + '</h3><p class="muted small">' + x.apa + '</p><b class="small">Materi + ' + latRefs(x.id).length + ' soal latihan →</b></a>';
      }).join('');
      $app.innerHTML = '<h1>Pembahasan Jenis Soal</h1><p class="muted">Penjelasan, cara mengerjakan, trik cepat, dan soal latihan khusus (berbeda dari soal try out) untuk tiap jenis soal. Label menunjukkan mana yang masuk kisi-kisi KepmenPANRB 674/2026.</p>' +
        '<div class="card resume" style="margin-bottom:16px"><div style="flex:1"><b>Latihan</b><div class="muted small">Buka satu jenis soal untuk latihan khusus, atau campur beberapa topik dan ulangi soal yang pernah salah.</div></div><a class="btn primary" href="#/topik">Latihan campuran & soal salah</a></div>' +
        '<div class="filters">' + SEC.map(function (b) { return '<button class="chip ' + (bahan.b === b ? 'on' : '') + '" data-sec="' + b + '">' + b + ' — ' + SEC_NAME[b] + '</button>'; }).join('') +
        '<label class="chip"><input type="checkbox" id="onlyKisi"' + (bahan.kisi ? ' checked' : '') + '> Hanya yang masuk kisi-kisi</label></div>' +
        '<div class="grid g3">' + cards + '</div>' + footer();
      $app.querySelectorAll('[data-sec]').forEach(function (b) { b.onclick = function () { bahan.b = b.dataset.sec; pageMateri(); }; });
      document.getElementById('onlyKisi').onchange = function () { bahan.kisi = this.checked; pageMateri(); };
      return;
    }
    bahan.b = m.b;
    var refs = latRefs(m.id);
    $app.innerHTML = '<div class="btn-row" style="margin-bottom:12px"><a class="btn sm" href="#/materi">← Semua kategori</a></div>' +
      '<div class="card prose"><div><span class="badge ' + m.b + '">' + m.b + '</span> ' + kisiBadge(m) + '</div><h1>' + h(m.n) + '</h1><p>' + m.apa + '</p>' +
      daftar('Cara mengerjakan', m.cara) + daftar('Trik cepat', m.trik) + daftar('Jebakan yang sering muncul', m.jebakan) +
      (m.b === 'TKP' || m.b === 'TWK' ? '<p class="small muted">Trik di atas adalah pola untuk menimbang opsi, bukan kunci resmi BKN.</p>' : '') +
      '<button class="btn primary" id="latKat">Kerjakan ' + refs.length + ' soal ini sebagai sesi latihan</button></div>' +
      '<div class="section-title"><h2>Soal latihan (' + refs.length + ')</h2></div>' +
      refs.map(function (r, i) { return soalBahas(r, i + 1); }).join('') + footer();
    $app.querySelectorAll('[data-jawab]').forEach(function (b) { b.onclick = function () { var open = b.parentNode.classList.toggle('show'); b.setAttribute('aria-expanded', open); b.textContent = open ? 'Sembunyikan jawaban' : 'Lihat jawaban & pembahasan'; }; });
    document.getElementById('latKat').onclick = function () { startSession({ mode: 'latihan', title: 'Latihan · ' + m.n, refs: refs }); };
  }

  function pagePanduan() {
    setNav('panduan');
    $app.innerHTML = '<div class="prose"><h1>Panduan SKD CPNS</h1>' +
      '<div class="grid g3">' + SEC.map(function (b) { return '<div class="card"><span class="badge ' + b + '">' + b + '</span><h3 style="margin:8px 0">' + SEC_NAME[b] + '</h3><div class="kv"><span>Jumlah soal</span><b>' + ({ TWK: 30, TIU: 35, TKP: 45 })[b] + '</b></div><div class="kv"><span>Nilai maksimal</span><b>' + ({ TWK: 150, TIU: 175, TKP: 225 })[b] + '</b></div><div class="kv"><span>Ambang batas</span><b>' + PG[b] + '</b></div><div class="kv"><span>Penilaian</span><b>' + (b === 'TKP' ? '1–5 tiap opsi' : 'Benar 5, salah 0') + '</b></div></div>'; }).join('') + '</div>' +
      '<div class="card" style="margin-top:16px"><h3 style="margin-top:0">Aturan penting</h3><ul>' +
      '<li>Waktu total <b>100 menit</b> untuk 110 soal, kurang dari 1 menit per soal.</li>' +
      '<li>Tidak ada nilai minus. <b>Jangan biarkan soal kosong</b>, tebak saja jika waktu habis.</li>' +
      '<li>Kamu harus lulus <b>ketiga</b> ambang batas sekaligus. Total tinggi tidak menolong jika satu bagian gagal.</li>' +
      '<li>Ambang batas di situs ini memakai formasi umum (TWK 65, TIU 80, TKP 166). Formasi khusus (cum laude, disabilitas, putra-putri Papua, dll.) memakai ketentuan berbeda. Selalu cek pengumuman resmi KemenPANRB/BKN tahun berjalan.</li>' +
      '<li><b>SKD sekolah kedinasan 2026</b> (KepmenPANRB 406/2026): jumlah soal, waktu, dan penilaian sama, tetapi ambang batasnya <b>TWK 65, TIU 80, TKP 156</b>. Peserta afirmasi daerah tertentu: total minimal 281 dan TIU minimal 55. Materi TIU kedinasan memuat analogi kata dan figural ketidaksamaan (mencari gambar yang berbeda). Paket kedinasan di situs ini dinilai dengan ambang batas tersebut.</li></ul></div>' +
      '<div class="grid g3" style="margin-top:16px">' +
      '<div class="card"><h3 style="margin-top:0"><span class="badge TWK">TWK</span> Strategi</h3><ul class="small"><li>Materi: Nasionalisme, Integritas, Bela Negara, Pilar Negara (Pancasila, UUD 1945, NKRI, Bhinneka), Bahasa Indonesia.</li><li>Soal studi kasus: pilih jawaban yang <b>konstitusional, damai, inklusif, dan berjangka panjang</b>.</li><li>Waspadai opsi yang memaksa, diskriminatif, atau sekadar simbolis.</li><li>Hafal pasal kunci UUD 1945 (Pasal 1, 18, 27–34, 37) serta sejarah sidang BPUPKI/PPKI.</li></ul></div>' +
      '<div class="card"><h3 style="margin-top:0"><span class="badge TIU">TIU</span> Strategi</h3><ul class="small"><li>Kerjakan dulu soal cepat (analogi, silogisme, deret). Tunda soal cerita panjang.</li><li>Deret: cek selisih, selisih bertingkat, kali/bagi, lalu pola lompat (ganjil-genap).</li><li>Silogisme: "Semua A adalah B" tidak berarti "Semua B adalah A".</li><li>Hitung cepat: 12,5% = 1/8, 37,5% = 3/8, 62,5% = 5/8, 87,5% = 7/8.</li></ul></div>' +
      '<div class="card"><h3 style="margin-top:0"><span class="badge TKP">TKP</span> Strategi</h3><ul class="small"><li>6 aspek: Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK, Profesionalisme, Anti-Radikalisme.</li><li>Poin 5 biasanya: <b>proaktif, solutif, sesuai aturan, mengutamakan kepentingan organisasi/publik</b>.</li><li>Poin rendah: pasif, menyalahkan, melanggar prosedur, emosional, mementingkan diri.</li><li>Semua opsi bernilai. Pilih yang <b>paling</b> ideal, bukan sekadar baik.</li></ul></div></div>' +
      '<div class="card" style="margin-top:16px"><h3 style="margin-top:0">Cara memakai situs ini</h3><ol><li>Kerjakan satu paket dengan <b>Mode Latihan</b> untuk memahami pola dan membaca pembahasan.</li><li>Ambil paket berikutnya dengan <b>Simulasi CAT</b> 100 menit agar terbiasa dengan tekanan waktu.</li><li>Buka <b>Analisis & riwayat lengkap</b> di Beranda, lalu latih subtopik terlemah lewat menu <b>Pembahasan</b>.</li><li>Ulangi soal yang pernah salah sampai semuanya hijau.</li></ol><p class="small muted">Pintasan keyboard saat ujian: <kbd>A</kbd>–<kbd>E</kbd> memilih jawaban, <kbd>←</kbd>/<kbd>→</kbd> pindah soal, <kbd>R</kbd> menandai ragu-ragu. Progres tersimpan otomatis. Jika browser tertutup, lanjutkan dari Beranda (timer simulasi tetap berjalan).</p></div>' +
      '<div class="card" style="margin-top:16px"><h3 style="margin-top:0">Sumber & catatan</h3><ul class="small"><li>Pola soal diolah dari: Simulasi CAT SKD BKN (cat.bkn.go.id/simulasi) serta try out RekrutmenCPNS.id (Batch #44, Road to CPNS 2026, Road to CPNS 2027). Semua soal sudah <b>ditulis ulang</b> dan tidak menyalin teks aslinya.</li><li>Paket prediksi disusun dari analisis frekuensi subtopik dan kisi-kisi SKD terbaru (KepmenPANRB tentang nilai ambang batas).</li><li>Situs ini bukan situs resmi BKN/KemenPANRB.</li></ul></div></div>' + footer();
  }

  /* ---------- Router ---------- */
  function route() {
    var hs = location.hash || '#/', parts = hs.slice(2).split('/');
    clearInterval(timerId); document.body.classList.remove('exam-mode'); closeModal();
    switch (parts[0]) {
      case 'ujian': return renderExam();
      case 'paket': return pagePaket();
      case 'topik': return pageTopik();
      case 'analisis': return pageAnalisis();
      case 'panduan': return pagePanduan();
      case 'materi': return pageMateri(parts[1]);
      case 'hasil': return pageHasil(parts[1]);
      case 'bahas': return pageBahas(parts[1]);
      default: window.scrollTo({ top: 0 }); return pageHome();
    }
  }
  window.addEventListener('hashchange', function () { route(); if (location.hash !== '#/ujian') window.scrollTo({ top: 0 }); });
  document.getElementById('refreshBtn').onclick = function () {
    if (navigator.onLine === false) return toast('Tidak ada internet. Coba lagi saat tersambung.');
    toast('Memuat versi terbaru…');
    location.reload();
  };
  document.getElementById('themeBtn').onclick = function () {
    var d = document.documentElement, dark = d.dataset.theme !== 'dark';
    if (dark) d.dataset.theme = 'dark'; else delete d.dataset.theme;
    try { localStorage.setItem('skd-theme', dark ? 'dark' : 'light'); } catch (e) {}
  };
  document.getElementById('menuBtn').onclick = function () { document.getElementById('nav').classList.toggle('open'); };
  route();
})();
