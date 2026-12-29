/* Hitung mundur hari SKD (dipakai Beranda) dan bagian Ketercapaian di halaman Kemajuan (centang per jenis dan sub materi). */
(function () {
  'use strict';
  var IC = window.SKDGambar.ic;
  var A = window.SKDApp, h = A.h, SEC = A.SEC;

  /* ================= HITUNG MUNDUR SKD ================= */
  // skd-tgl = ['YYYY-MM-DD', waktu ubah]
  function tgl() { var v = A.load('skd-tgl', null); return v && v[0] ? v[0] : null; }
  function sisaHari(s) {
    var p = s.split('-'), t = new Date(+p[0], +p[1] - 1, +p[2]), n = new Date();
    n = new Date(n.getFullYear(), n.getMonth(), n.getDate());
    return Math.round((t - n) / 86400000);
  }
  function fmtTgl(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }
  A.countdownHtml = function () {
    var s = tgl();
    if (!s) return '<button class="cd cd-kosong" id="cdBtn" type="button"><span class="cd-ikon">' + IC('kalender') + '</span><b>Atur tanggal SKD</b><span>untuk hitung mundur</span></button>';
    var d = sisaHari(s), isi;
    if (d > 0) isi = '<span class="cd-angka">' + d + '</span><b>hari lagi</b><span>menuju SKD</span>';
    else if (d === 0) isi = '<span class="cd-angka">' + IC('roket') + '</span><b>Hari ini SKD!</b><span>Tenang dan fokus</span>';
    else isi = '<span class="cd-angka">✓</span><b>SKD sudah lewat</b><span>ketuk untuk ganti tanggal</span>';
    return '<button class="cd" id="cdBtn" type="button" title="Ubah tanggal SKD">' + isi + '<small>' + fmtTgl(s) + ' ' + IC('pensil') + '</small></button>';
  };
  A.bindCountdown = function () {
    var b = document.getElementById('cdBtn'); if (!b) return;
    b.onclick = function () {
      A.modal('<h3>' + IC('kalender') + ' Tanggal pelaksanaan SKD</h3><p class="muted small">Isi sesuai jadwal di kartu ujianmu atau pengumuman resmi BKN. Tanggal ini ikut tersimpan di akun.</p>' +
        '<input type="date" id="cdIn" class="in-date" value="' + (tgl() || '') + '">' +
        '<div class="btn-row" style="justify-content:flex-end;margin-top:16px">' + (tgl() ? '<button class="btn ghost" data-del>Hapus</button>' : '') + '<button class="btn" data-x>Batal</button><button class="btn primary" data-ok>Simpan</button></div>', function (box) {
        box.querySelector('[data-x]').onclick = A.closeModal;
        var del = box.querySelector('[data-del]');
        if (del) del.onclick = function () { A.save('skd-tgl', [null, Date.now()]); A.closeModal(); A.route(); };
        box.querySelector('[data-ok]').onclick = function () {
          var v = box.querySelector('#cdIn').value;
          if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) { A.toast('Pilih tanggal dulu'); return; }
          A.save('skd-tgl', [v, Date.now()]); A.closeModal(); A.route(); A.toast('Tanggal SKD disimpan');
        };
      });
    };
  };

  /* ================= KETERCAPAIAN ================= */
  // skd-cek = { idJenis: [1|0, waktu ubah] }
  function cek() { return A.load('skd-cek', {}); }
  function isCek(c, id) { return !!(c[id] && c[id][0]); }
  function setCek(ids, on) { var c = cek(), t = Date.now(); ids.forEach(function (id) { c[id] = [on ? 1 : 0, t]; }); A.save('skd-cek', c); }
  A.jenisCek = function (id) { return isCek(cek(), id); }; A.setCekJenis = setCek;   // dipakai ceklis Fokus hari ini
  // Hanya jenis pada topik ber-kisi true (lihat data/materi.js) dan bukan 'lama'
  function masukKisi(j) { var m = A.materiById[j.topik]; return !!(m && m.kisi && !j.lama); }
  function kJenis(tid) { return A.topikJenis(tid).filter(masukKisi); }
  function jenisSec(b) { return SKD.jenis.filter(function (j) { return masukKisi(j) && A.materiById[j.topik].b === b; }); }
  function pct(s) { return s.n ? Math.round(s.done / s.n * 100) : 0; }
  A.capaianRingkas = function () {
    var c = cek(), js = SKD.jenis.filter(masukKisi), n = js.length, k = js.filter(function (j) { return isCek(c, j.id); }).length;
    return { n: n, k: k };
  };
  function pring(p, isi, cls) { return '<div class="pring ' + (cls || '') + '" style="--p:' + p + '"><div>' + isi + '</div></div>'; }

  var CS = { b: 'TWK' };
  var wadah = null;
  function isiCapaian(el) {
    wadah = el; render();
    A.ensureSec(CS.b, function (baru) { if (baru && wadah && wadah.isConnected) keepScroll(render); });
  }
  A.capaianSec = function () {
    var c = cek(), o = {};
    SEC.forEach(function (b) { var js = jenisSec(b); o[b] = [js.filter(function (j) { return isCek(c, j.id); }).length, js.length]; });
    return o;
  };
  function render() {
    var $a = wadah, c = cek(), all = A.capaianRingkas();
    var segs = SEC.map(function (b) {
      var js = jenisSec(b), k = js.filter(function (j) { return isCek(c, j.id); }).length;
      return '<button class="seg-b b-' + b + (CS.b === b ? ' on' : '') + '" data-sec="' + b + '">' + A.ikonB[b] + ' ' + b + ' <small>' + k + '/' + js.length + '</small></button>';
    }).join('');
    var topiks = SKD.materi.filter(function (m) { return m.b === CS.b; });
    var cards = topiks.map(function (m) {
      var js = kJenis(m.id); if (!js.length) return '';
      var k = js.filter(function (j) { return isCek(c, j.id); }).length, full = k === js.length, ts = js.reduce(function (t, j) { var s = A.jenisStat(j.id); t.n += s.n; t.done += s.done; return t; }, { n: 0, done: 0 });
      var rows = js.map(function (j) {
        var s = A.jenisStat(j.id), p = pct(s), on = isCek(c, j.id), siap = !on && s.done >= 10 && s.acc >= 80;
        return '<label class="cap-j' + (on ? ' on' : '') + '"><input type="checkbox" class="cek" data-j="' + j.id + '"' + (on ? ' checked' : '') + '><span class="cap-jn">' + h(j.n) +
          (siap ? ' <span class="badge ok">siap dicentang?</span>' : '') + '<small>' + (s.n ? '<b>' + p + '%</b> dikerjakan · ' + s.done + '/' + s.n + (s.done ? ' · ' + s.acc + '% tepat' : '') : 'soal segera hadir') + '</small>' +
          '<span class="minibar"><i style="width:' + p + '%"></i></span></span>' + (s.n ? '<a class="cap-go" href="#/latihan/' + j.id + '" title="Latihan jenis ini">' + IC('pensil') + '</a>' : '') + '</label>';
      }).join('');
      return '<section class="card cap-t b-' + m.b + (full ? ' full' : '') + '"><div class="cap-head"><label class="cap-tcek" title="Centang semua jenis di sub materi ini"><input type="checkbox" class="cek big" data-t="' + m.id + '"' + (full ? ' checked' : '') + '></label>' +
        '<span class="tc-ikon">' + A.ikon(m.id) + '</span><div style="flex:1;min-width:0"><h3>' + h(m.n) + '</h3><span class="small muted">' + k + '/' + js.length + ' jenis dikuasai · <b>' + pct(ts) + '%</b> soal dikerjakan</span></div>' +
        pring(Math.round(k / js.length * 100), full ? IC('piala') : k + '<small>/' + js.length + '</small>', 'sm') + '</div><div class="cap-list">' + rows + '</div></section>';
    }).join('');
    var pAll = all.n ? Math.round(all.k / all.n * 100) : 0;
    $a.innerHTML = '<div class="card cap-atas">' + pring(pAll, pAll + '<small>persen</small>', 'xl') + '<div><b class="f">' + all.k + ' dari ' + all.n + ' jenis dikuasai</b><p class="small muted">Centang jenis soal yang sudah kamu kuasai. Analogi kata tidak dihitung karena di luar kisi-kisi.</p></div></div>' +
      '<div class="seg">' + segs + '</div>' +
      '<p class="muted small" style="margin:0 0 14px">Tanda <span class="badge ok">siap dicentang?</span> muncul bila kamu sudah mengerjakan ≥10 soal jenis itu dengan ketepatan ≥80%.</p>' +
      '<div class="cap-grid stagger">' + cards + '</div>';
    $a.querySelectorAll('[data-sec]').forEach(function (b) { b.onclick = function () { CS.b = b.dataset.sec; keepScroll(function () { isiCapaian(wadah); }); }; });
    $a.querySelectorAll('input[data-j]').forEach(function (i) {
      i.onchange = function () {
        setCek([i.dataset.j], i.checked);
        var m = A.jenisById[i.dataset.j], js = kJenis(m.topik), c2 = cek();
        if (i.checked && js.every(function (j) { return isCek(c2, j.id); })) { A.confetti(); A.toast('Sub materi ' + A.materiById[m.topik].n + ' tuntas!'); }
        keepScroll(render);
      };
    });
    $a.querySelectorAll('input[data-t]').forEach(function (i) {
      i.onchange = function () {
        setCek(kJenis(i.dataset.t).map(function (j) { return j.id; }), i.checked);
        if (i.checked) { A.confetti(); A.toast('Sub materi ditandai tuntas'); }
        keepScroll(render);
      };
    });
  }
  function keepScroll(fn) { var y = window.scrollY; A.root().classList.add('tenang'); fn(); window.scrollTo(0, y); }

  A.isiCapaian = isiCapaian;
})();
