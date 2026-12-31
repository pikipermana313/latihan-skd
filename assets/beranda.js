/* Beranda (termasuk kotak Fokus hari ini) dan bagian Status. */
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
    return '<div class="fokus"><span class="fokus-ikon">' + IC(w ? 'target' : 'roket') + '</span><div class="fokus-t"><small>' + (w ? 'Paling perlu dilatih' : 'Mulai dari mana?') + '</small><b>' + (w ? h(w.n) : 'Jawab 10 soal pertama') + '</b><span>' + (w ? 'Ketepatan baru ' + w.acc + '%' : 'Pilih satu jenis soal di Latihan') + '</span></div><a class="btn putih" href="#/latihan' + (w ? '/' + w.id : '') + '">' + (w ? 'Latih' : 'Mulai') + '</a></div>';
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
    var resume = active ? '<div class="card resume"><div style="flex:1"><b>' + (active.paused ? IC('jeda') + ' Try Out dijeda:' : IC('jam') + ' Sesi belum selesai:') + '</b> ' + h(active.title) + '<div class="muted small">' + Object.keys(active.ans).length + '/' + active.refs.length + ' dijawab' + (active.paused ? (active.sisa != null ? ' · sisa waktu ' + A.fmtTime(active.sisa) : ' · tanpa batas waktu') : active.deadline ? ' · sisa waktu ' + A.fmtTime(active.deadline - Date.now()) : '') + '</div></div><a class="btn primary" href="#/ujian">Lanjutkan</a><button class="btn ghost" id="dropActive">Buang</button></div>' : '';
    function tile(href, lukis, judul, isi, cls, metrik) {
      return '<a class="card tile ' + cls + '" href="' + href + '"><span class="tile-lukis">' + window.SKDPemandangan.lukis[lukis] + '</span><span class="tile-t"><h3>' + judul + '</h3><p class="muted small">' + isi + '</p><span class="tile-metrik">' + metrik + '</span></span></a>';
    }
    var pct = cap.n ? Math.round(cap.k / cap.n * 100) : 0;
    var sapa = { pagi: 'Selamat pagi', siang: 'Selamat siang', sore: 'Selamat sore', malam: 'Selamat malam' }[window.SKDPemandangan.fase(jam)];
    $a.innerHTML = '<div class="sapa"><div><small>' + sapa + ' · ' + kini.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) + '</small><h1>Halo, calon ASN</h1></div>' + A.countdownHtml() + '</div>' + resume +
      '<div class="utama"><a class="card jalan" href="#/kemajuan"><div class="kepala"><h2>Jalan menuju kantor</h2><span class="muted small">kemajuan ›</span></div>' + window.SKDPemandangan.svg({ p: cap.n ? cap.k / cap.n : 0, sec: A.capaianSec(), jam: jam }) +
      '<div class="kaki"><span><b>' + pct + '%</b> · ' + cap.k + ' dari ' + cap.n + ' jenis dikuasai</span></div></a>' +
      '<div class="samping">' + fokusHtmlBeranda() + '<a class="card tiga" href="#/kemajuan"><div class="k-kal">' + IC('api') + '<b>' + ls.streak + '</b><span>hari beruntun</span></div><div class="k-lbr">' + IC('pensil') + '<b>' + ls.today + '</b><span>soal hari ini</span></div><div class="k-pia">' + IC('piala') + '<b>' + (t.n ? t.best : '–') + '</b><span>try out terbaik</span></div></a></div></div>' +
      '<div class="tiles">' +
      tile('#/belajar', 'materi', 'Materi', 'Bacaan, cara cepat, dan trik', 't-belajar', 'TWK, TIU, TKP · ' + SKD.jenis.filter(A.adaBab).length + '&nbsp;bab') +
      tile('#/latihan', 'latihan', 'Latihan Soal', 'Langsung tahu benar atau salah', 't-latihan', ls.done + ' dikerjakan') +
      tile('#/paket', 'paket', 'Try Out', '110 soal, atau per materi saja', 't-paket', A.availablePaket().length + ' paket') +
      tile('game.html', 'game', 'Mini Game', 'Satu kota 3D untuk TWK, TIU, TKP', 't-game', bintangGame()) +
      tile('#/panduan', 'panduan', 'Panduan', 'Aturan dan ambang batas', 't-panduan', 'TWK · TIU · TKP') + '</div>' + A.footer();
    pasangRekom(document.getElementById('fhTO')); A.bindCountdown(); window.SKDPemandangan.hidupkan($a.querySelector('.pmd'));
    var d = document.getElementById('dropActive');
    if (d) d.onclick = function () { A.confirmBox('Buang sesi?', 'Jawaban pada sesi ini akan hilang.', 'Buang', function () { A.dropActive(); A.route(); }, true); };
  }

  /* ================= FOKUS HARI INI ================= */
  /* skd-fokus = [[id topik, ...] urutan prioritas pilihan sendiri, waktu ubah]; kosong = urutan otomatis (yang paling lemah dulu) */
  function topikAda() { return SKD.materi.filter(function (m) { return m.kisi && A.babTopik(m.id).length; }); }
  function urutOtomatis() {
    var t = topikAda().map(function (m, i) { var s = A.topikStat(m.id); return { id: m.id, i: i, v: s.done >= 3 ? s.acc : 101 }; });
    return t.sort(function (a, b) { return a.v - b.v || a.i - b.i; }).map(function (x) { return x.id; });
  }
  function urutan() {
    var v = A.load('skd-fokus', null), auto = urutOtomatis(); if (!v || !v[0]) return auto;
    var pakai = v[0].filter(function (id) { return auto.indexOf(id) >= 0; });
    return pakai.concat(auto.filter(function (id) { return pakai.indexOf(id) < 0; }));   // topik baru masuk di akhir
  }
  function simpanUrutan(l) { A.save('skd-fokus', [l, Date.now()]); }
  function ketTopik(id) { var x = A.materiById[id], s = A.topikStat(id); return x.b + (s.done ? ' · ' + s.acc + '% tepat' : ' · belum dilatih'); }
  /* Ceklis memakai data yang sama dengan Ketercapaian (skd-cek per jenis), jadi ikut tersinkron dan ikut memajukan "Jalan menuju kantor". */
  function hitungCek(tid) { var js = A.babTopik(tid); return { n: js.length, k: js.filter(function (j) { return A.jenisCek(j.id); }).length }; }
  function tuntas(tid) { var c = hitungCek(tid); return c.k === c.n; }
  /* kotak di Beranda: tiga teratas yang belum diceklis; mengurutkan dan menceklis di halaman #/fokus */
  function fokusHtmlBeranda() {
    var tiga = urutan().filter(function (id) { return !tuntas(id); }).slice(0, 3);
    return '<section class="fokus fokus-hari" aria-label="Fokus hari ini"><span class="fh-jepit" aria-hidden="true"></span><div class="fh-kertas"><a class="fh-kepala" href="#/fokus"><span class="fokus-t"><b>Fokus hari ini</b><span>' + (tiga.length ? 'Prioritas teratas' : 'Semua subtema sudah diceklis') + '</span></span><span class="fh-atur">Atur ›</span></a><ol class="fh-tiga">' +
      tiga.map(function (id, i) { var x = A.materiById[id], c = hitungCek(id); return '<li class="b-' + x.b + '"><span class="fh-no">' + (i + 1) + '</span><a href="#/fokus/' + id + '"><b>' + h(x.n) + '</b><small>' + ketTopik(id) + ' · ' + c.k + '/' + c.n + ' jenis</small></a><a class="fh-latih" href="#/latihan/' + id + '" aria-label="Latih soal ' + h(x.n) + '">Latih</a></li>'; }).join('') + '</ol><div class="fh-to" id="fhTO"></div></div></section>';
  }
  /* ---------- Rekomendasi dari hasil TO ----------
     Memakai 3 TO terakhir tiap bagian (TO per Materi dan try out 110 soal). Jenis yang diceklis sesudah TO itu dianggap sudah diperbaiki. */
  function toTerakhir() {
    var hit = { TWK: 0, TIU: 0, TKP: 0 }, o = [];
    A.history().slice().sort(function (a, b) { return new Date(b.date) - new Date(a.date); }).forEach(function (r) {
      var bg = r.bag ? [r.bag] : r.full ? A.SEC : []; bg = bg.filter(function (b) { return hit[b] < 3; });
      if (bg.length) { bg.forEach(function (b) { hit[b]++; }); o.push({ r: r, bg: bg }); }
    });
    return o;
  }
  /* skd-to-ring = { idTO: { idJenis: [banyak dijawab, poin] } }: ringkasan tersimpan supaya Beranda tidak memuat berkas soal berulang kali */
  function ringTO(list) {
    var lama = A.load('skd-to-ring', {}), baru = {}, ubah = false;
    list.forEach(function (x) {
      if (lama[x.r.id]) { baru[x.r.id] = lama[x.r.id]; return; }
      var o = baru[x.r.id] = {}; ubah = true;
      window.SKDAnalisis.olah([x.r]).soal.forEach(function (q) { if (q.a == null) return; var y = o[q.j.id] || (o[q.j.id] = [0, 0]); y[0]++; y[1] += q.pt; });
    });
    if (ubah) try { localStorage.setItem('skd-to-ring', JSON.stringify(baru)); } catch (e) {}
    return baru;
  }
  /* 0 = semua salah, 1 = sempurna. Poin TKP mulai dari 1, jadi disetarakan dulu supaya adil dibanding TWK dan TIU. */
  function mutu(b, jw, pt) { return b === 'TKP' ? (pt / jw - 1) / 4 : pt / jw / 5; }
  function lemahTO(b, jw, pt) { return pt / jw / 5 < (b === 'TKP' ? .9 : .8); }
  function rekomTO(list) {
    var ring = ringTO(list), ck = A.load('skd-cek', {}), ada = {}, per = {};
    topikAda().forEach(function (m) { ada[m.id] = m; });
    list.forEach(function (x) {
      var o = ring[x.r.id], tgl = new Date(x.r.date).getTime();
      Object.keys(o).forEach(function (id) {
        var j = A.jenisById[id], m = j && ada[j.topik]; if (!m || x.bg.indexOf(m.b) < 0) return;
        if (ck[id] && ck[id][0] && ck[id][1] > tgl) return;
        var t = per[m.id] || (per[m.id] = { m: m, jw: 0, pt: 0, js: {} }), y = t.js[id] || (t.js[id] = { j: j, jw: 0, pt: 0 });
        t.jw += o[id][0]; t.pt += o[id][1]; y.jw += o[id][0]; y.pt += o[id][1];
      });
    });
    return Object.keys(per).map(function (k) { var t = per[k]; t.v = mutu(t.m.b, t.jw, t.pt); return t; })
      .filter(function (t) { return t.jw >= 2 && lemahTO(t.m.b, t.jw, t.pt); })
      .sort(function (a, b) { return a.v - b.v || b.jw - a.jw; }).slice(0, 3);
  }
  function rekomIsi(list) {
    var l = rekomTO(list);
    if (!l.length) return '<p class="fh-ket">Tidak ada materi lemah yang tersisa dari TO terakhirmu.</p>';
    return '<ul class="fh-tiga">' + l.map(function (t) {
      var b = t.m.b, n = h(t.m.n), js = Object.keys(t.js).map(function (k) { return t.js[k]; }).filter(function (y) { return lemahTO(b, y.jw, y.pt); })
        .sort(function (a, c) { return mutu(b, a.jw, a.pt) - mutu(b, c.jw, c.pt) || c.jw - a.jw; }).slice(0, 2);
      return '<li class="b-' + b + '"><a href="#/fokus/' + t.m.id + '"><b>' + n + '</b><small>' + b + ' · ' + (b === 'TKP' ? 'rata-rata ' + (Math.round(t.pt / t.jw * 10) / 10).toString().replace('.', ',') + ' poin' : t.pt / 5 + ' dari ' + t.jw + ' benar') + '</small>' +
        (js.length ? '<small>Pelajari: ' + js.map(function (y) { return h(y.j.n); }).join('; ') + '</small>' : '') + '</a><a class="fh-latih" href="#/belajar/' + (js.length && A.adaBab(js[0].j) ? js[0].j.id : t.m.id) + '" aria-label="Materi ' + n + '">Materi</a></li>';
    }).join('') + '</ul>';
  }
  function pasangRekom(el) {
    if (!el) return;
    var list = toTerakhir(), kep = '<div class="fh-sub"><b>Dari hasil TO</b><span>' + (list.length ? 'Materi terlemah di TO terakhir' : '') + '</span></div>';
    if (!list.length) { el.innerHTML = kep + '<p class="fh-ket">Belum ada hasil. <a href="#/to-materi">Kerjakan TO per Materi</a> untuk tahu materi yang perlu dipelajari.</p>'; return; }
    function isi() { el.innerHTML = kep + rekomIsi(list); }
    var ring = A.load('skd-to-ring', {}), refs = []; list.forEach(function (x) { if (!ring[x.r.id]) refs = refs.concat(x.r.refs); });
    if (A.muatRefs(refs, function (ok) { if (!el.isConnected) return; if (ok) isi(); else el.innerHTML = kep + '<p class="fh-ket">Belum bisa dimuat. Periksa internet, lalu buka lagi halaman ini.</p>'; })) isi();
    else el.innerHTML = kep + '<p class="fh-ket">Memuat hasil TO…</p>';
  }
  var terbuka = {};   // subtema yang sedang dibuka di halaman Fokus
  function jenisHtml(id) {
    return A.babTopik(id).map(function (j) {
      var s = A.jenisStat(j.id);
      return '<li><label><input type="checkbox" class="cek" data-j="' + j.id + '"' + (A.jenisCek(j.id) ? ' checked' : '') + '><span><b>' + h(j.n) + '</b><small>' + (s.done ? s.done + ' soal · ' + s.acc + '% tepat' : 'belum dilatih') + '</small></span></label>' +
        '<span class="fh-aksi"><a href="game.html#' + j.id + '" aria-label="Mini Game ' + h(j.n) + '">Mini Game</a><a href="#/belajar/' + j.id + '" aria-label="Materi ' + h(j.n) + '">Materi</a><a href="#/latihan/' + j.id + '" aria-label="Latih ' + h(j.n) + '">Latih</a></span></li>';
    }).join('');
  }
  function fokusIsi() {
    var l = urutan(), sendiri = !!(A.load('skd-fokus', null) || [])[0];
    return '<ol id="fhList">' + l.map(function (id) {
        var x = A.materiById[id], b = !!terbuka[id], n = h(x.n);
        return '<li data-id="' + id + '" class="fh-topik b-' + x.b + (b ? ' buka' : '') + '"><div class="fh-baris"><button type="button" class="fh-seret" aria-label="Pindahkan ' + n + ', seret atau tekan panah atas dan bawah">' + IC('seret') + '</button><span class="fh-no"></span>' +
          '<label class="fh-cek"><input type="checkbox" class="cek" data-t aria-label="Ceklis semua jenis ' + n + '"></label>' +
          '<button type="button" class="fh-buka" aria-expanded="' + b + '" aria-controls="fj-' + id + '"><span><b>' + n + '</b><small>' + ketTopik(id) + '</small></span><span class="fh-hit"></span>' + IC('turun') + '</button></div>' +
          '<ul class="fh-jenis" id="fj-' + id + '"' + (b ? '' : ' hidden') + '>' + jenisHtml(id) + '</ul></li>';
      }).join('') + '</ol><div class="btn-row"><button type="button" class="btn" id="fhAuto"' + (sendiri ? '' : ' disabled') + '>Urutkan dari yang paling lemah</button><button type="button" class="btn" id="fhKosong">Kosongkan ceklis</button></div>';
  }
  function pageFokus(tid) {
    A.setNav('home');
    if (tid && A.materiById[tid]) { terbuka = {}; terbuka[tid] = true; }
    A.root().innerHTML = '<div class="btn-row" style="margin-bottom:12px"><a class="btn sm" href="#/">← Beranda</a></div><div class="page-hero"><div><span class="hero-ikon">' + IC('target') + '</span><h1>Fokus hari ini</h1><p>Seret untuk mengurutkan, ketuk untuk melihat jenisnya, ceklis yang sudah dikuasai.</p></div></div><div class="card fh-to fh-to-hal" id="fhTO"></div><div class="fh-isi" id="fokusHari"></div>' + A.footer();
    document.body.dataset.page = 'fokus';   // supaya tombol rumah di HP tetap tampil
    pasangFokus(); pasangRekom(document.getElementById('fhTO'));
    var li = tid && document.querySelector('.fh-topik[data-id="' + tid + '"]');
    if (li) setTimeout(function () { li.scrollIntoView({ block: 'center' }); }, 60);
  }
  function pasangFokus() {
    var kotak = document.getElementById('fokusHari'), daftar, baruSeret = 0; if (!kotak) return;
    var tenang = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function baris() { return [].slice.call(daftar.children); }
    function gambar() { kotak.innerHTML = fokusIsi(); ikat(); }
    function nomori() {   // nomor, tanda tiga teratas, dan keadaan ceklis tiap subtema
      var atas = 0;
      baris().forEach(function (li, i) {
        var c = hitungCek(li.dataset.id), penuh = c.k === c.n, cb = li.querySelector('[data-t]');
        li.querySelector('.fh-no').textContent = i + 1; li.querySelector('.fh-hit').textContent = c.k + '/' + c.n;
        cb.checked = penuh; cb.indeterminate = c.k > 0 && !penuh;
        li.classList.toggle('selesai', penuh); li.classList.toggle('teratas', !penuh && atas < 3); if (!penuh) atas++;
      });
    }
    function simpan() { simpanUrutan(baris().map(function (x) { return x.dataset.id; })); document.getElementById('fhAuto').disabled = false; }
    /* pindahkan baris; baris lain meluncur ke tempat barunya */
    function pindah(li, tuju) {
      var lama = baris().map(function (x) { return [x, x.offsetTop]; }); daftar.insertBefore(li, tuju); nomori();
      if (!tenang) lama.forEach(function (p) { var beda = p[1] - p[0].offsetTop; if (beda && p[0] !== li && p[0].animate) p[0].animate([{ transform: 'translateY(' + beda + 'px)' }, { transform: 'none' }], { duration: 170, easing: 'ease-out' }); });
    }
    function mulaiSeret(li, pid, y0) {
      var y = y0, gulir = 0, geser = false;
      daftar.classList.add('menyeret'); li.classList.add('dibawa');
      var pegang = Math.min(28, li.offsetHeight / 2);
      function letak() {
        var atas = daftar.getBoundingClientRect().top, py = y - atas, tuju = null, lain = baris().filter(function (x) { return x !== li; });
        for (var i = 0; i < lain.length; i++) if (py < lain[i].offsetTop + lain[i].offsetHeight / 2) { tuju = lain[i]; break; }
        if (li.nextElementSibling !== tuju) { pindah(li, tuju); geser = true; }
        li.style.transform = 'translateY(' + (py - pegang - li.offsetTop) + 'px) scale(1.02)';
      }
      /* mendekati tepi layar: halaman ikut bergulir */
      function langkah() { var d = y < 110 ? -9 : y > window.innerHeight - 70 ? 9 : 0; if (d) { window.scrollBy(0, d); letak(); } gulir = requestAnimationFrame(langkah); }
      function gerak(ev) { if (ev.pointerId === pid) { y = ev.clientY; letak(); } }
      function tahan(ev) { ev.preventDefault(); }   // layar tidak ikut tergulir saat baris dibawa
      function selesai(ev) {
        if (ev.pointerId !== pid) return;
        window.removeEventListener('pointermove', gerak); window.removeEventListener('pointerup', selesai); window.removeEventListener('pointercancel', selesai); window.removeEventListener('touchmove', tahan);
        cancelAnimationFrame(gulir); li.style.transform = ''; li.classList.remove('dibawa'); daftar.classList.remove('menyeret'); baruSeret = Date.now();
        if (geser && li.isConnected) simpan();
      }
      /* didengar dari window: tangkapan pointer lepas begitu barisnya dipindah */
      window.addEventListener('pointermove', gerak); window.addEventListener('pointerup', selesai); window.addEventListener('pointercancel', selesai); window.addEventListener('touchmove', tahan, { passive: false });
      letak(); gulir = requestAnimationFrame(langkah);
    }
    function ikat() {
      daftar = document.getElementById('fhList'); nomori();
      document.getElementById('fhAuto').onclick = function () { simpanUrutan(null); gambar(); A.toast('Urutan kembali otomatis'); };
      document.getElementById('fhKosong').onclick = function () {
        A.confirmBox('Kosongkan semua ceklis?', 'Ceklis ini sama dengan Ketercapaian di halaman Kemajuan, jadi posisi di Jalan menuju kantor kembali ke awal.', 'Kosongkan', function () {
          var ids = []; urutan().forEach(function (t) { A.babTopik(t).forEach(function (j) { if (A.jenisCek(j.id)) ids.push(j.id); }); });
          if (ids.length) A.setCekJenis(ids, false); gambar(); A.toast('Ceklis dikosongkan');
        }, true);
      };
      baris().forEach(function (li) {
        var id = li.dataset.id, isi = li.querySelector('.fh-jenis'), brs = li.querySelector('.fh-baris'), sr = li.querySelector('.fh-seret'), bk = li.querySelector('.fh-buka');
        bk.onclick = function () {
          if (Date.now() - baruSeret < 350) return;
          var b = isi.hidden; isi.hidden = !b; li.classList.toggle('buka', b); bk.setAttribute('aria-expanded', b); if (b) terbuka[id] = true; else delete terbuka[id];
        };
        li.querySelector('[data-t]').onchange = function (e) {
          var on = e.target.checked; A.setCekJenis(A.babTopik(id).map(function (j) { return j.id; }), on);
          isi.querySelectorAll('[data-j]').forEach(function (c) { c.checked = on; }); nomori(); if (on) A.toast(A.materiById[id].n + ' selesai');
        };
        isi.onchange = function (e) {
          if (!e.target.dataset.j) return; A.setCekJenis([e.target.dataset.j], e.target.checked); nomori();
          if (e.target.checked && tuntas(id)) A.toast(A.materiById[id].n + ' selesai');
        };
        sr.onkeydown = function (e) {
          var k = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0; if (!k) return; e.preventDefault();
          var l = baris(), i = l.indexOf(li) + k; if (i < 0 || i >= l.length) return;
          pindah(li, k < 0 ? l[i] : l[i].nextElementSibling); simpan(); sr.focus();
        };
        /* garis tiga: langsung terbawa. Bagian lain: tahan sebentar, supaya layar tetap bisa digulir */
        brs.onpointerdown = function (e) {
          if (e.button || !e.isPrimary || e.target.closest('.fh-cek')) return;
          if (e.target.closest('.fh-seret')) { e.preventDefault(); sr.focus({ preventScroll: true }); mulaiSeret(li, e.pointerId, e.clientY); return; }
          var x0 = e.clientX, y0 = e.clientY, pid = e.pointerId, jeda = setTimeout(function () { lepas(); if (navigator.vibrate) navigator.vibrate(12); mulaiSeret(li, pid, y0); }, 280);
          function lepas() { clearTimeout(jeda); window.removeEventListener('pointermove', cekGerak); window.removeEventListener('pointerup', lepas); window.removeEventListener('pointercancel', lepas); }
          function cekGerak(ev) {
            if (Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) < 9) return; lepas();
            if (ev.pointerType === 'mouse') mulaiSeret(li, pid, ev.clientY);   // tetikus: geser langsung menyeret
          }
          window.addEventListener('pointermove', cekGerak); window.addEventListener('pointerup', lepas); window.addEventListener('pointercancel', lepas);
        };
        brs.oncontextmenu = function (e) { if (daftar.classList.contains('menyeret')) e.preventDefault(); };
      });
    }
    gambar();
  }

  /* Cara mengerjakan, trik, dan jebakan: dipakai halaman Materi (belajar.js). Alamat lama #/materi/... diteruskan ke sana. */
  A.blokDaftar = function (judul, ikon, arr, cls) { return arr && arr.length ? '<div class="blok ' + (cls || '') + '"><h4>' + IC(ikon) + ' ' + judul + '</h4><ul>' + arr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' : ''; };
  function alihMateri(tid, jid) { location.replace('#/belajar' + (jid ? '/' + jid + '/cara' : tid ? '/' + tid : '')); }

  A.P.home = pageHome; A.P.materi = alihMateri; A.P.fokus = pageFokus;
})();
