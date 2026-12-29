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
    var resume = active ? '<div class="card resume"><div style="flex:1"><b>' + (active.paused ? IC('jeda') + ' Try Out dijeda:' : IC('jam') + ' Sesi belum selesai:') + '</b> ' + h(active.title) + '<div class="muted small">' + Object.keys(active.ans).length + '/' + active.refs.length + ' dijawab' + (active.paused ? ' · sisa waktu ' + A.fmtTime(active.sisa) : active.deadline ? ' · sisa waktu ' + A.fmtTime(active.deadline - Date.now()) : '') + '</div></div><a class="btn primary" href="#/ujian">Lanjutkan</a><button class="btn ghost" id="dropActive">Buang</button></div>' : '';
    function tile(href, ikon, judul, isi, cls, metrik) {
      return '<a class="card tile ' + cls + '" href="' + href + '"><span class="tile-ikon">' + IC(ikon) + '</span><h3>' + judul + '</h3><p class="muted small">' + isi + '</p><span class="tile-metrik">' + metrik + '</span></a>';
    }
    var pct = cap.n ? Math.round(cap.k / cap.n * 100) : 0;
    var sapa = { pagi: 'Selamat pagi', siang: 'Selamat siang', sore: 'Selamat sore', malam: 'Selamat malam' }[window.SKDGambar.fase(jam)];
    $a.innerHTML = '<div class="sapa"><div><small>' + sapa + ' · ' + kini.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) + '</small><h1>Halo, calon ASN</h1></div>' + A.countdownHtml() + '</div>' + resume +
      '<div class="utama"><a class="card jalan" href="#/kemajuan"><div class="kepala"><h2>Jalan menuju kantor</h2><span class="muted small">kemajuan ›</span></div>' + window.SKDGambar.pemandangan({ p: cap.n ? cap.k / cap.n : 0, sec: A.capaianSec(), jam: jam }) +
      '<div class="kaki"><span><b>' + pct + '%</b> · ' + cap.k + ' dari ' + cap.n + ' jenis dikuasai</span></div></a>' +
      '<div class="samping">' + fokusHtmlBeranda() + '<a class="card tiga" href="#/kemajuan"><div>' + IC('api') + '<b>' + ls.streak + '</b><span>hari beruntun</span></div><div>' + IC('pensil') + '<b>' + ls.today + '</b><span>soal hari ini</span></div><div>' + IC('piala') + '<b>' + (t.n ? t.best : '–') + '</b><span>try out terbaik</span></div></a></div></div>' +
      '<div class="tiles">' +
      tile('#/belajar', 'buku', 'Materi', 'Bacaan, cara cepat, dan trik', 't-belajar', 'TWK, TIU, TKP · ' + SKD.jenis.filter(A.adaBab).length + ' bab') +
      tile('#/latihan', 'pensil', 'Latihan Soal', 'Langsung tahu benar atau salah', 't-latihan', ls.done + ' dikerjakan') +
      tile('#/paket', 'target', 'Try Out', 'Simulasi CAT 100 menit', 't-paket', A.availablePaket().length + ' paket') +
      tile('game.html', 'game', 'Mini Game', 'Satu kota 3D untuk TWK, TIU, TKP', 't-game', bintangGame()) +
      tile('#/panduan', 'kompas', 'Panduan', 'Aturan dan ambang batas', 't-panduan', 'TWK · TIU · TKP') + '</div>' + A.footer();
    A.bindCountdown();
    var d = document.getElementById('dropActive');
    if (d) d.onclick = function () { A.confirmBox('Buang sesi?', 'Jawaban pada sesi ini akan hilang.', 'Buang', function () { A.dropActive(); A.route(); }, true); };
  }

  /* ================= FOKUS HARI INI ================= */
  /* skd-fokus = [[id topik, ...] urutan prioritas pilihan sendiri, waktu ubah]; kosong = urutan otomatis (yang paling lemah dulu) */
  function topikAda() { return SKD.materi.filter(function (m) { return A.babTopik(m.id).length; }); }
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
  /* kotak di Beranda: tiga prioritas teratas; mengurutkannya di halaman #/fokus */
  function fokusHtmlBeranda() {
    return '<section class="fokus fokus-hari" aria-label="Fokus hari ini"><a class="fh-kepala" href="#/fokus"><span class="fokus-ikon">' + IC('target') + '</span><span class="fokus-t"><b>Fokus hari ini</b><span>3 prioritas teratas</span></span><span class="fh-atur">Atur ›</span></a><ol class="fh-tiga">' +
      urutan().slice(0, 3).map(function (id, i) { var x = A.materiById[id]; return '<li class="b-' + x.b + '"><span class="fh-no">' + (i + 1) + '</span><a href="#/belajar/' + id + '"><b>' + h(x.n) + '</b><small>' + ketTopik(id) + '</small></a><a class="fh-latih" href="#/latihan/' + id + '" aria-label="Latih soal ' + h(x.n) + '">Latih</a></li>'; }).join('') + '</ol></section>';
  }
  function fokusIsi() {
    var l = urutan(), sendiri = !!(A.load('skd-fokus', null) || [])[0];
    return '<ol id="fhList">' + l.map(function (id, i) {
        var x = A.materiById[id];
        return '<li data-id="' + id + '" class="b-' + x.b + '"><button type="button" class="fh-seret" data-seret aria-label="Seret ' + h(x.n) + '" tabindex="-1">' + IC('seret') + '</button><span class="fh-no">' + (i + 1) + '</span><a href="#/belajar/' + id + '"><b>' + h(x.n) + '</b><small>' + ketTopik(id) + '</small></a>' +
          '<button type="button" data-geser="-1" aria-label="Naikkan ' + h(x.n) + '"' + (i ? '' : ' disabled') + '>' + IC('naik') + '</button><button type="button" data-geser="1" aria-label="Turunkan ' + h(x.n) + '"' + (i < l.length - 1 ? '' : ' disabled') + '>' + IC('turun') + '</button></li>';
      }).join('') + '</ol><button type="button" class="btn" id="fhAuto"' + (sendiri ? '' : ' disabled') + '>Urutkan dari yang paling lemah</button>';
  }
  function pageFokus() {
    A.setNav('home');
    A.root().innerHTML = '<div class="btn-row" style="margin-bottom:12px"><a class="btn sm" href="#/">← Beranda</a></div><div class="page-hero"><div><span class="hero-ikon">' + IC('target') + '</span><h1>Fokus hari ini</h1><p>Seret garis tiga atau tekan panah. Tiga teratas tampil di Beranda.</p></div></div><div class="fh-isi" id="fokusHari"></div>' + A.footer();
    document.body.dataset.page = 'fokus';   // supaya tombol rumah di HP tetap tampil
    pasangFokus();
  }
  function pasangFokus() {
    var kotak = document.getElementById('fokusHari'); if (!kotak) return;
    function gambar() { kotak.innerHTML = fokusIsi(); ikat(); }
    function ikat() {
      var daftar = document.getElementById('fhList');
      document.getElementById('fhAuto').onclick = function () { simpanUrutan(null); gambar(); A.toast('Urutan kembali otomatis'); };
      daftar.querySelectorAll('[data-geser]').forEach(function (b) {
        b.onclick = function () {
          var l = urutan(), id = b.parentNode.dataset.id, i = l.indexOf(id), k = i + (+b.dataset.geser); if (k < 0 || k >= l.length) return;
          l.splice(i, 1); l.splice(k, 0, id); simpanUrutan(l); var g = b.dataset.geser; gambar();
          var li = kotak.querySelector('li[data-id="' + id + '"]'), t = li.querySelector('[data-geser="' + g + '"]'); if (t.disabled) t = li.querySelector('[data-geser]:not([disabled])'); t.focus();
        };
      });
      daftar.querySelectorAll('[data-seret]').forEach(function (b) {
        b.onpointerdown = function (e) {
          if (e.button) return; e.preventDefault(); var li = b.parentNode, geser = false, gulir = 0, y = e.clientY, pid = e.pointerId; li.classList.add('dibawa');
          function letak() {
            var lain = [].slice.call(daftar.children).filter(function (x) { return x !== li; }), tuju = null;
            for (var i = 0; i < lain.length; i++) { var r = lain[i].getBoundingClientRect(); if (y < r.top + r.height / 2) { tuju = lain[i]; break; } }
            if (li.nextElementSibling !== tuju) { daftar.insertBefore(li, tuju); geser = true; [].forEach.call(daftar.children, function (x, i) { x.querySelector('.fh-no').textContent = i + 1; }); }
          }
          /* mendekati tepi layar: halaman ikut bergulir */
          function langkah() { var d = y < 110 ? -9 : y > window.innerHeight - 70 ? 9 : 0; if (d) { window.scrollBy(0, d); letak(); } gulir = requestAnimationFrame(langkah); }
          gulir = requestAnimationFrame(langkah);
          /* didengar dari window: tangkapan pointer di tombol lepas begitu barisnya dipindah */
          function gerak(ev) { if (ev.pointerId === pid) { y = ev.clientY; letak(); } }
          function selesai(ev) {
            if (ev.pointerId !== pid) return;
            window.removeEventListener('pointermove', gerak); window.removeEventListener('pointerup', selesai); window.removeEventListener('pointercancel', selesai); cancelAnimationFrame(gulir); li.classList.remove('dibawa');
            if (geser) { simpanUrutan([].map.call(daftar.children, function (x) { return x.dataset.id; })); gambar(); }
          }
          window.addEventListener('pointermove', gerak); window.addEventListener('pointerup', selesai); window.addEventListener('pointercancel', selesai);
        };
      });
    }
    gambar();
  }

  /* Cara mengerjakan, trik, dan jebakan: dipakai halaman Materi (belajar.js). Alamat lama #/materi/... diteruskan ke sana. */
  A.blokDaftar = function (judul, ikon, arr, cls) { return arr && arr.length ? '<div class="blok ' + (cls || '') + '"><h4>' + IC(ikon) + ' ' + judul + '</h4><ul>' + arr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' : ''; };
  function alihMateri(tid, jid) { location.replace('#/belajar' + (jid ? '/' + jid + '/cara' : tid ? '/' + tid : '')); }

  A.P.home = pageHome; A.P.materi = alihMateri; A.P.fokus = pageFokus;
})();
