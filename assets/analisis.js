/* Analisis hasil Try Out per JENIS soal (sama dengan daftar di menu Latihan).
 * SKDAnalisis.html(recs, sc, pg) : isi analisis untuk satu atau beberapa sesi
 * SKDAnalisis.ringkas()          : kartu ringkasan di Beranda
 * r.tm = { nomor: detik } dicatat oleh app.js; sesi lama belum punya data ini.
 */
(function () {
  'use strict';
  var A = window.SKDApp, h = A.h, SEC = A.SEC;

  /* ---------- Rekomendasi waktu (detik per soal) ----------
     Acuan belajar buatan situs ini, bukan ketentuan BKN. Jatah 100 menit untuk 110 soal (rata-rata 54 detik)
     dibagi menurut beban tiap jenis dan menyisakan beberapa menit untuk memeriksa ulang. */
  var W_TOPIK = { nasionalisme: 40, integritas: 45, 'bela-negara': 40, konsensus: 40, bahasa: 45,
    silogisme: 55, induktif: 60, analitis: 100, berhitung: 65, perbandingan: 55, deret: 60, cerita: 90, 'fig-serial': 45, 'fig-analogi': 45, 'fig-matriks': 50,
    'deret-huruf': 45, 'analogi-kata': 20, verbal: 60, kecukupan: 60 };
  var W_JENIS = { 'nas-sejarah': 35, 'bn-sejarah': 35, 'bn-nilai': 35, 'pil-uud': 35, 'pil-lembaga': 35, 'bhs-paragraf': 60, 'bhs-kata': 35, 'ana-cocok': 90, 'ana-peringkat': 80, 'cer-himpunan': 80 };
  function saran(id) { var j = A.jenisById[id]; return W_JENIS[id] || (j && W_TOPIK[j.topik]) || 40; }

  function kisi(j) { var m = A.materiById[j.topik]; return !!(m && m.kisi && !j.lama); }
  function secOf(j) { return A.materiById[j.topik].b; }
  function dtk(s) { s = Math.round(s); return s < 60 ? s + ' dtk' : Math.floor(s / 60) + ' mnt' + (s % 60 ? ' ' + (s % 60) + ' dtk' : ''); }
  function angka(x) { return (Math.round(x * 10) / 10).toString().replace('.', ','); }

  /* ---------- Hitung ---------- */
  function olah(recs) {
    var by = {}, soal = [], luar = 0;
    recs.forEach(function (r) {
      var tm = r.tm || {};
      r.refs.forEach(function (ref, i) {
        var q = A.Q(ref), id = q && SKD.jenisSoal(ref), j = id && A.jenisById[id]; if (!j) return;
        var a = r.ans[i], pt = A.pointsFor(q, a), d = tm[i] || 0, x = by[id] || (by[id] = { j: j, b: q.b, n: 0, pt: 0, benar: 0, kosong: 0, d: 0, nd: 0 });
        x.n++; x.pt += pt; if (a == null) x.kosong++; else if (A.isRight(q, a)) x.benar++;
        if (d && a != null) { x.d += d; x.nd++; }
        if (!kisi(j)) luar++;
        soal.push({ q: q, judul: r.title, tgl: r.date, ragu: !!(r.ragu && r.ragu[i]), no: i + 1, j: j, b: q.b, a: a, pt: pt, ok: a != null && A.isRight(q, a), d: d, s: saran(id) });
      });
    });
    var list = SKD.jenis.filter(function (j) { return kisi(j) || by[j.id]; }).map(function (j) { return nilai(by[j.id] || { j: j, b: secOf(j), n: 0 }); });
    return { list: list, uji: list.filter(function (x) { return x.jw; }), soal: soal, luar: luar, waktu: soal.some(function (x) { return x.d; }) };
  }
  /* Soal kosong tidak dipakai menilai kemampuan (bisa jadi hanya kehabisan waktu).
     Kuat: TWK/TIU >= 80% benar, TKP rata-rata >= 4,5 poin. Selain itu lemah. */
  function nilai(x) {
    x.s = saran(x.j.id); x.kisi = kisi(x.j);
    x.jw = x.n ? x.n - x.kosong : 0;                 // banyak soal yang dijawab
    if (!x.jw) { x.st = 'belum'; return x; }
    x.p = x.pt / (x.jw * 5);
    x.st = x.p >= (x.b === 'TKP' ? .9 : .8) ? 'kuat' : 'lemah';
    x.r = x.nd ? x.d / x.nd / x.s : null;
    x.tempo = x.r == null ? '' : x.r > 1.25 ? 'lambat' : x.r < .4 ? 'cepat' : 'pas';
    return x;
  }
  function hasil(x) {
    var k = x.kosong ? ' · ' + x.kosong + ' kosong' : '';
    return !x.n ? '–' : !x.jw ? x.kosong + ' soal kosong' : (x.b === 'TKP' ? 'rata-rata ' + angka(x.pt / x.jw) + ' poin' : x.benar + '/' + x.jw + ' benar') + k; }
  /* Prioritas = poin yang hilang per soal (dikecilkan bila datanya sedikit) + bagian yang belum lolos + kelambatan. */
  function prioritas(o, kurang) {
    return o.uji.filter(function (x) { return x.kisi && (x.st !== 'kuat' || x.tempo === 'lambat'); }).map(function (x) {
      x.pr = (x.jw - x.pt / 5) / (x.jw + 1) + (x.st !== 'kuat' && kurang[x.b] ? .25 : 0) + (x.tempo === 'lambat' ? Math.min(.2, (x.r - 1) * .2) : 0); return x;
    }).sort(function (a, b) { return b.pr - a.pr || b.n - a.n; });
  }
  function kelompok(o, b) {   // rata-rata per topik dalam satu bagian
    var m = {};
    o.uji.forEach(function (x) { if (!x.kisi || (b && x.b !== b)) return; var t = m[x.j.topik] || (m[x.j.topik] = { m: A.materiById[x.j.topik], n: 0, pt: 0 }); t.n += x.jw; t.pt += x.pt; });
    return Object.keys(m).map(function (k) { m[k].p = m[k].pt / (m[k].n * 5); return m[k]; });
  }

  /* ---------- Tampilan ---------- */
  var ST = { kuat: ['ok', 'Kuat'], lemah: ['bad', 'Lemah'], belum: ['abu', 'Belum diuji'], kosong: ['abu', 'Belum dijawab'] };
  function lencana(x) { return '<span class="badge ' + ST[x.n && !x.jw ? 'kosong' : x.st][0] + '">' + ST[x.n && !x.jw ? 'kosong' : x.st][1] + '</span>'; }
  function kesimpulan(o, kurang, pr) {
    var t = [], bagian = SEC.map(function (b) { var g = o.soal.filter(function (x) { return x.b === b; }), n = g.length, pt = 0; g.forEach(function (x) { pt += x.pt; }); return { b: b, n: n, p: n ? pt / n / 5 : 0 }; }).filter(function (x) { return x.n; });
    var urut = bagian.slice().sort(function (a, b) { return b.p - a.p; }), pct = function (x) { return Math.round(x.p * 100) + '%'; };
    if (urut.length > 1) t.push('Bagian dengan perolehan poin tertinggi adalah <b>' + urut[0].b + '</b> (' + pct(urut[0]) + ' dari poin maksimal), terendah <b>' + urut[urut.length - 1].b + '</b> (' + pct(urut[urut.length - 1]) + '). Persentase TKP wajar lebih tinggi karena setiap opsi bernilai.');
    var kb = Object.keys(kurang); if (kb.length) t.push('<b>' + kb.join(' dan ') + '</b> masih di bawah ambang batas, jadi jenis soal di bagian itu didahulukan.');
    var tp = kelompok(o).filter(function (x) { return x.n >= 4 && x.m.b !== 'TKP'; }).sort(function (a, b) { return b.p - a.p; });
    if (tp.length > 1 && tp[0].p > tp[tp.length - 1].p) t.push('Di TWK dan TIU, topik terkuatmu <b>' + h(tp[0].m.n) + '</b> (' + pct(tp[0]) + ') dan yang terlemah <b>' + h(tp[tp.length - 1].m.n) + '</b> (' + pct(tp[tp.length - 1]) + ').');
    if (o.waktu) {
      var ks = o.soal.filter(function (x) { return x.d && x.a != null && !x.ok; }), buru = ks.filter(function (x) { return x.d < x.s * .4; }).length, lama = ks.filter(function (x) { return x.d > x.s * 1.25; }).length, lambat = o.uji.filter(function (x) { return x.tempo === 'lambat'; }).length;
      if (ks.length) t.push('Dari ' + ks.length + ' soal yang belum tepat, ' + buru + ' dikerjakan terburu-buru, ' + lama + ' terlalu lama, dan ' + (ks.length - buru - lama) + ' dalam waktu wajar. ' + (buru > lama && buru >= ks.length / 3 ? 'Perbaikan tercepat: baca lebih teliti.' : lama >= ks.length / 3 ? 'Perbaikan tercepat: kuasai cara cepatnya, dan lewati dulu soal yang macet.' : 'Perbaikan utama: perkuat konsepnya.'));
      t.push(lambat ? lambat + ' jenis soal rata-rata lebih lama dari rekomendasi.' : 'Tidak ada jenis soal yang rata-ratanya jauh melebihi rekomendasi waktu.');
    }
    var ks2 = o.soal.filter(function (x) { return x.a == null; }).length; if (ks2) t.push('<b>' + ks2 + ' soal kosong.</b> Tidak ada nilai minus, jadi tebak saja kalau waktu hampir habis.');
    if (pr.length) t.push('Utamakan latihan <b>' + pr.slice(0, 3).map(function (x) { return '<a href="#/latihan/' + x.j.id + '">' + h(x.j.n) + '</a>'; }).join('</b>, <b>') + '</b>.');
    else t.push('Semua jenis yang diuji sudah kuat. Lanjutkan ke jenis yang belum diuji.');
    return '<ul class="an-simpul">' + t.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
  }

  function baris(x, src) {
    var w = x.nd ? x.d / x.nd : 0;
    return '<div class="an-item an-row" data-st="' + x.st + '"><div class="an-n"><a class="an-link" href="#/analisis/' + src + '/' + x.j.id + '">' + h(x.j.n) + '</a><div>' + lencana(x) + (x.kisi ? '' : '<span class="badge abu">Di luar kisi-kisi</span>') + '</div><span class="an-buka">' + (x.n ? 'Lihat ' + x.n + ' soal →' : 'Belum ada soal') + '</span></div>' +
      '<div class="an-h"><span class="small muted">Hasil</span>' + hasil(x) + '</div>' +
      '<div class="an-w"><span class="small muted">Waktumu</span><b class="' + (x.tempo === 'lambat' ? 'lama' : '') + '">' + (w ? dtk(w) : '–') + '</b></div><div class="an-w"><span class="small muted">Saran</span>' + dtk(x.s) + '</div>' +
      '<a class="btn sm" href="#/latihan/' + x.j.id + '">Latih</a></div>';
  }

  /* ---------- Soal yang dikerjakan (halaman #/analisis/<sesi|semua>/<jenis>) ---------- */
  function polos(t) { return String(t || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }
  /* Alasan untuk satu opsi, diambil dari pembahasan bila memang ditulis di sana: "• B ..." atau "Poin 4 (C): ...". */
  function alasan(q, Lt) {
    var e = String(q.e || ''), m;
    if (q.b === 'TKP') {
      m = polos(e.replace(/\n/g, ' ')).match(new RegExp('Poin ' + q.p[A.L.indexOf(Lt)] + '(?:\\s*\\([A-E]\\))?\\s*:?\\s+(.+?)(?=\\s+Poin [1-5]\\b|$)'));
      if (!m && q.p[A.L.indexOf(Lt)] === 5) m = polos(e.replace(/\n/g, ' ')).match(/^Terbaik (.+?)(?=\s+Poin [1-5]\b|$)/);
      return m ? m[1] : '';
    }
    var hit = '';
    e.split('\n').forEach(function (b) {
      var x = polos(b).match(/^•\s*([A-E](?:(?:\s*,\s*|\s+dan\s+|\s*,\s*dan\s+)[A-E])*)(?:\s*:|(?=\s+[a-z]))\s*(.+)$/);
      if (x && !hit && x[1].match(/[A-E]/g).indexOf(Lt) >= 0) hit = x[2];
    });
    return hit;
  }
  function kalimat(t) { t = t.trim(); return t.charAt(0).toUpperCase() + t.slice(1) + (/[.!?]$/.test(t) ? '' : '.'); }
  function kenapa(x) {
    var q = x.q, t = [], tkp = q.b === 'TKP', kunci = tkp ? A.L[q.p.indexOf(5)] : q.k, al = x.a != null ? alasan(q, x.a) : '', ak = alasan(q, kunci);
    function opsi(Lt) { var o = q.fig ? '' : String(q.o[A.L.indexOf(Lt)]).replace(/[.\s]+$/, ''); return '<b>' + Lt + '</b>' + (o && polos(o).length <= 160 ? ' (' + o + ')' : ''); }
    if (x.a == null) t.push('Soal ini tidak kamu jawab, jadi nilainya 0. Jawaban ' + (tkp ? 'berpoin 5' : 'yang benar') + ' adalah ' + opsi(kunci) + '.');
    else if (x.ok) t.push('Kamu memilih ' + opsi(x.a) + ', ' + (tkp ? 'opsi terbaik dengan 5 poin.' : 'jawaban yang benar.') + (al ? ' Alasannya: ' + h(kalimat(al)) : ''));
    else {
      t.push('Kamu memilih ' + opsi(x.a) + (tkp ? ' yang bernilai ' + x.pt + ' poin' : '') + ', sedangkan ' + (tkp ? 'opsi berpoin 5' : 'jawaban yang benar') + ' adalah ' + opsi(kunci) + '.');
      if (al) t.push('Kekurangan pilihan ' + x.a + ': ' + h(kalimat(al)));
      if (ak) t.push('Alasan memilih ' + kunci + ': ' + h(kalimat(ak)));
      else t.push('Alasan ' + kunci + ' yang ' + (tkp ? 'terbaik' : 'benar') + ' ada di Penjelasan di bawah.');
    }
    if (x.d) {
      var wkt = 'Waktumu ' + dtk(x.d) + ', saran ' + dtk(x.s) + '. ';
      if (x.a == null) t.push(wkt + (x.d > x.s ? 'Waktunya habis di soal ini tanpa jawaban. Tetap pilih satu opsi sebelum pindah.' : 'Kamu melewatinya. Tandai ragu-ragu dan tetap pilih satu opsi.'));
      else if (x.ok) t.push(wkt + (x.d > x.s * 1.25 ? 'Sudah tepat, tinggal dipercepat.' : x.d > x.s ? 'Tepat, dan waktunya masih wajar.' : 'Tepat dan masih dalam batas waktu.'));
      else t.push(wkt + (x.d < x.s * .4 ? 'Kemungkinan kamu terburu-buru dan ada detail soal atau opsi yang terlewat.' : x.d > x.s * 1.25 ? 'Kemungkinan cara mengerjakannya belum dikuasai, karena waktu lama pun belum tepat.' : 'Waktunya wajar, jadi kemungkinan yang perlu diperkuat adalah pemahaman konsepnya.'));
    }
    if (x.ragu) t.push(x.ok ? 'Kamu menandainya ragu-ragu. Pastikan alasannya kamu pahami, bukan sekadar tebakan yang tepat.' : 'Kamu juga menandainya ragu-ragu, jadi konsep ini memang perlu diulang.');
    return '<ul>' + t.map(function (y) { return '<li>' + y + '</li>'; }).join('') + '</ul>';
  }
  function lencanaSoal(x) { return x.a == null ? '<span class="badge abu">Kosong</span>' : x.b === 'TKP' ? '<span class="badge ' + (x.pt === 5 ? 'ok' : x.pt === 4 ? 'warn' : 'bad') + '">' + x.pt + ' poin</span>' : x.ok ? '<span class="badge ok">Benar</span>' : '<span class="badge bad">Salah</span>'; }
  function kartuSoal(x, banyakSesi) {
    var q = x.q, tkp = q.b === 'TKP', opsi = q.o.map(function (o, i) {
      var Lt = A.L[i], benar = tkp ? q.p[i] === 5 : Lt === q.k, cls = benar ? ' correct' : Lt === x.a ? ' wrong' : '';
      return '<div class="opt' + cls + (Lt === x.a ? ' sel' : '') + '"><span class="L">' + Lt + '</span><span class="opt-body">' + (q.fig ? window.Figural.opt(q.fig, i) : o) + (Lt === x.a ? ' <span class="badge">jawabanmu</span>' : '') + '</span>' + (tkp ? '<span class="pts">' + q.p[i] + '</span>' : '') + '</div>';
    }).join('');
    return '<div class="card an-soal"><div class="an-sh"><b>No. ' + x.no + '</b> ' + lencanaSoal(x) + (x.ragu ? ' <span class="badge warn">ragu</span>' : '') + ' <span class="small muted">' + (x.d ? dtk(x.d) : '') + (banyakSesi ? (x.d ? ' · ' : '') + h(x.judul) + ' · ' + A.fmtDate(x.tgl) : '') + '</span></div>' +
      '<div class="qtext">' + q.q + (q.fig ? window.Figural.stem(q.fig) : '') + '</div><div class="opts">' + opsi + '</div>' +
      '<div class="explain ' + (x.ok ? 'ok' : 'bad') + ' an-why"><h4>' + (x.a == null ? 'Kenapa tidak dapat nilai?' : x.ok ? 'Kenapa benar?' : tkp ? 'Kenapa belum 5 poin?' : 'Kenapa salah?') + '</h4>' + kenapa(x) + '</div>' +
      '<div class="explain"><h4>Penjelasan</h4><div class="body">' + q.e + '</div></div></div>';
  }
  var asal = null;   // { hash, y, pil }: tempat kembali setelah membuka satu jenis
  function pageJenis(src, id) {
    A.setNav('home');
    var recs = src === 'semua' ? A.history() : A.history().filter(function (r) { return src.split('+').indexOf(r.id) >= 0; }), j = A.jenisById[id], $a = A.root();
    var kembali = asal && asal.jenis === location.hash ? asal.hash : src === 'semua' ? '#/analisis' : src.indexOf('+') > 0 ? '#/banding/' + src.replace('+', '/') : '#/hasil/' + src;
    var atas = '<div class="btn-row" style="margin-bottom:12px"><a class="btn sm" href="' + h(kembali) + '">← Kembali</a></div>';
    if (!recs.length || !j) { $a.innerHTML = '<div class="btn-row"><a class="btn sm" href="#/">← Beranda</a></div><div class="empty">Data tidak ditemukan.</div>'; return; }
    var o = olah(recs), x = o.list.filter(function (y) { return y.j.id === id; })[0] || nilai({ j: j, b: secOf(j), n: 0 });
    var g = o.soal.filter(function (y) { return y.j.id === id; }).sort(function (a, b) { return (a.ok ? 1 : 0) - (b.ok ? 1 : 0) || b.tgl - a.tgl || a.no - b.no; });   // yang belum tepat lebih dulu
    $a.innerHTML = '<div class="an">' + atas + '<div class="page-hero b-' + x.b + '"><div><span class="badge ' + x.b + '">' + x.b + '</span> <span class="small">' + h(A.materiById[j.topik].n) + '</span><h1>' + h(j.n) + '</h1><p>' + (recs.length > 1 ? 'Gabungan ' + recs.length + ' sesi' : h(recs[0].title)) + '</p></div></div>' +
      '<div class="card an-kop"><div>' + lencana(x) + '</div><div><span class="small muted">Hasil</span>' + hasil(x) + '</div><div><span class="small muted">Waktumu</span><b class="' + (x.tempo === 'lambat' ? 'lama' : '') + '">' + (x.nd ? dtk(x.d / x.nd) : '–') + '</b></div><div><span class="small muted">Saran</span>' + dtk(x.s) + '</div>' +
      '<div class="btn-row"><a class="btn sm primary" href="#/latihan/' + id + '">Latih</a><a class="btn sm" href="#/materi/' + j.topik + '/' + id + '">Cara mengerjakan</a></div></div>' +
      '<div class="section-title"><h2>Soal yang kamu kerjakan</h2><span class="muted small">' + g.length + ' soal' + (g.length > 1 ? ', yang belum tepat lebih dulu' : '') + '</span></div>' +
      '<div class="stack">' + (g.length ? g.map(function (y) { return kartuSoal(y, recs.length > 1); }).join('') : '<div class="card muted">Jenis ini belum muncul di try out yang dianalisis. Kamu bisa langsung melatihnya.</div>') + '</div>' +
      (g.length ? atas.replace('margin-bottom', 'margin-top') : '') + '</div>' + A.footer();
  }
  A.P.jenisTO = pageJenis;

  function tabelSoal(o) {
    return '<details class="card an-det"><summary><b>⏱ Detik pengerjaan tiap soal</b> <span class="small muted">' + o.soal.length + ' soal</span></summary><div style="overflow:auto"><table class="tbl an-tbl"><tr><th>No</th><th>Jenis soal</th><th>Hasil</th><th>Waktumu</th><th>Saran</th><th>Selisih</th></tr>' +
      o.soal.map(function (x) {
        var s = x.d - x.s, hs = lencanaSoal(x);
        return '<tr><td>' + x.no + '</td><td><span class="badge ' + x.b + '">' + x.b + '</span> ' + h(x.j.n) + '</td><td>' + hs + '</td><td>' + (x.d ? '<b>' + x.d + '</b> dtk' : '–') + '</td><td>' + x.s + ' dtk</td><td>' + (x.d ? '<span class="' + (x.d > x.s * 1.25 ? 'lama' : 'muted') + '">' + (s > 0 ? '+' : s < 0 ? '−' : '') + Math.abs(s) + '</span>' : '–') + '</td></tr>';
      }).join('') + '</table></div></details>';
  }

  function html(recs, sc, pg) {
    var o = olah(recs), kurang = {};
    if (sc && pg) SEC.forEach(function (b) { if (sc.sec[b].skor < pg[b]) kurang[b] = 1; });
    var pr = prioritas(o, kurang), dalam = o.list.filter(function (x) { return x.kisi; }), nUji = dalam.filter(function (x) { return x.jw; }).length;
    var catatan = '<p class="small muted">' + nUji + ' dari ' + dalam.length + ' jenis soal Latihan sudah diuji. Soal kosong tidak dihitung sebagai kelemahan. ' + (recs.length === 1 ? 'Satu try out hanya memuat 1–3 soal per jenis, jadi anggap ini petunjuk awal. Gambarannya makin tepat setelah beberapa try out.' : 'Gabungan ' + recs.length + ' sesi, termasuk paket yang diulang.') + (o.waktu ? '' : ' <b>Waktu per soal belum tercatat pada sesi ini</b> karena pencatatannya baru dimulai; try out berikutnya akan tercatat.') + '</p>';
    var wk = o.waktu ? '<div class="grid g3 an-wk">' + SEC.map(function (b) {
      var g = o.soal.filter(function (x) { return x.b === b && x.d && x.a != null; }); if (!g.length) return '';
      var d = 0, s = 0; g.forEach(function (x) { d += x.d; s += x.s; });
      return '<div class="mini"><span>' + b + ' · rata-rata per soal</span><b class="' + (d > s * 1.25 ? 'lama' : '') + '">' + dtk(d / g.length) + '</b><span>saran ' + dtk(s / g.length) + '</span></div>';
    }).join('') + '</div>' : '';

    var tab = SEC.map(function (b) {
      var g = o.list.filter(function (x) { return x.b === b; }), last = '';
      return '<details class="card an-det" open data-sec="' + b + '"><summary><span class="badge ' + b + '">' + b + '</span> <b>' + g.filter(function (x) { return x.jw; }).length + ' dari ' + g.length + ' jenis diuji</b></summary>' + g.map(function (x) {
        var hd = x.j.topik !== last ? '<div class="an-topik" data-t="' + x.j.topik + '">' + A.ikon(x.j.topik) + ' ' + h(A.materiById[x.j.topik].n) + '</div>' : ''; last = x.j.topik; return hd + baris(x, recs.length > 1 ? 'semua' : recs[0].id);
      }).join('') + '</details>';
    }).join('');
    var f = [['semua', 'Semua'], ['lemah', 'Lemah'], ['kuat', 'Kuat']];
    function chip(k, v, t) { return '<button class="chip' + (v === 'semua' ? ' on' : '') + '" data-' + k + '="' + v + '">' + t + '</button>'; }

    return '<div class="an">' +
      '<div class="section-title"><h2>Kesimpulan</h2></div><div class="card">' + kesimpulan(o, kurang, pr) + wk + catatan + '</div>' +
      '<div class="section-title"><h2>Semua jenis soal</h2><span class="muted small">klik satu jenis untuk melihat soal dan analisisnya</span></div>' +
      '<div class="filters an-f">' + chip('anb', 'semua', 'Semua bagian') + SEC.map(function (b) { return chip('anb', b, b); }).join('') + '</div><div class="filters">' + f.map(function (x) { return chip('anf', x[0], x[1] + ' <span></span>'); }).join('') + '</div><p class="muted" id="anKosong" hidden>Tidak ada jenis soal untuk pilihan ini.</p><div class="stack">' + tab + (recs.length === 1 ? tabelSoal(o) : '') + '</div>' +
      '<p class="small muted">Kuat: TWK/TIU minimal 80% benar, TKP rata-rata minimal 4,5 poin. Di bawah itu dihitung lemah. Waktu berwarna merah berarti lebih dari 1,25 kali saran. Saran waktu dibuat situs ini dengan membagi 100 menit menurut beban tiap jenis soal, bukan ketentuan BKN.</p></div>';
  }

  function bind(root) {
    var balik = asal && asal.hash === location.hash ? asal : null, pil = balik ? balik.pil : { anb: 'semua', anf: 'semua' };
    asal = null;
    function cocok(e, v) { return v === 'semua' || e.dataset.st.split(' ').indexOf(v) >= 0; }
    function saring() {
      var total = 0, hit = {};
      root.querySelectorAll('[data-sec]').forEach(function (d) {
        var ada = 0, hd = null, hn = 0, sec = pil.anb === 'semua' || d.dataset.sec === pil.anb;
        d.querySelectorAll('.an-topik,.an-item').forEach(function (e) {
          if (e.classList.contains('an-topik')) { if (hd) hd.hidden = !hn; hd = e; hn = 0; return; }
          if (sec) root.querySelectorAll('[data-anf]').forEach(function (b) { var v = b.dataset.anf; if (cocok(e, v)) hit[v] = (hit[v] || 0) + 1; });
          var on = sec && cocok(e, pil.anf); e.hidden = !on; if (on) { ada++; hn++; }
        });
        if (hd) hd.hidden = !hn;
        d.hidden = !ada; total += ada;
      });
      root.querySelectorAll('[data-anf]').forEach(function (b) { b.querySelector('span').textContent = hit[b.dataset.anf] || 0; });
      var k = document.getElementById('anKosong'); if (k) k.hidden = !!total;
    }
    ['anb', 'anf'].forEach(function (k) {
      root.querySelectorAll('[data-' + k + ']').forEach(function (b) {
        b.classList.toggle('on', b.dataset[k] === pil[k]);
        b.onclick = function () { pil[k] = b.dataset[k]; root.querySelectorAll('[data-' + k + ']').forEach(function (x) { x.classList.toggle('on', x === b); }); saring(); };
      });
    });
    root.querySelectorAll('.an-link').forEach(function (a) {
      a.onclick = function () { asal = { hash: location.hash, jenis: a.getAttribute('href'), y: window.scrollY, pil: pil }; };
    });
    saring(); bindTren(root);
    if (balik) setTimeout(function () { window.scrollTo({ top: balik.y, behavior: 'instant' }); }, 0);
  }

  /* ---------- Diagram peningkatan tiap TO ----------
     Satu panel per nilai (Total, TWK, TIU, TKP) supaya skalanya tidak bercampur dan tiap garis mudah dibaca. */
  var MAX = { total: 550, TWK: 150, TIU: 175, TKP: 225 }, KUNCI = ['total', 'TWK', 'TIU', 'TKP'];
  function semuaTO() { return A.history().filter(function (r) { return r.full; }).sort(function (a, b) { return a.date - b.date; }); }   // lama ke baru
  function selisih(d, satuan) { return '<span class="an-sel ' + (d > 0 ? 'naik' : d < 0 ? 'turun' : '') + '">' + (d > 0 ? '▲ +' + angka(d) : d < 0 ? '▼ −' + angka(-d) : '= 0') + (satuan || '') + '</span>'; }
  function tglPendek(t) { return new Date(t).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }); }
  function linkBanding(id) {
    var to = semuaTO(); if (to.length < 2) return '';
    var i = to.length - 1; to.forEach(function (r, n) { if (r.id === id) i = n; }); if (!i) i = 1;
    return '#/banding/' + to[i - 1].id + '/' + to[i].id;
  }
  function panel(k, to, mulai, aktif) {
    var W = 340, H = 180, L = 36, R = 16, T = 28, B = 26, n = to.length, pg = k === 'total' ? 0 : A.PG[k], m = MAX[k], c = k === 'total' ? 'var(--primary)' : 'var(--' + k.toLowerCase() + ')';
    function X(i) { return n > 1 ? L + 14 + i * (W - L - R - 28) / (n - 1) : (L + W - R) / 2; }
    function Y(v) { return H - B - v / m * (H - T - B); }
    var v = to.map(function (r) { return r.sc[k]; }), ia = n - 1, lebar = n > 1 ? X(1) - X(0) : W - L - R;
    to.forEach(function (r, i) { if (r.id === aktif) ia = i; });   // angka besar = TO yang sedang dibuka, atau TO terakhir
    var grid = [0, k === 'total' ? 275 : pg, m].map(function (t) { var p = pg && t === pg; return '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(t) + '" y2="' + Y(t) + '" stroke="var(' + (p ? '--muted' : '--line') + ')"' + (p ? ' stroke-dasharray="4 4"' : '') + '/><text x="' + (L - 6) + '" y="' + (Y(t) + 4) + '" text-anchor="end"' + (p ? ' class="b"' : '') + '>' + t + '</text>'; }).join('');
    var titik = to.map(function (r, i) {
      var on = r.id === aktif, lbl = i === 0 || i === n - 1 || on || n <= 5;
      return '<circle cx="' + X(i) + '" cy="' + Y(v[i]) + '" r="' + (on ? 6 : 4.5) + '" fill="' + c + '" stroke="var(--card)" stroke-width="2"/>' + (lbl ? '<text class="v" text-anchor="middle" x="' + X(i) + '" y="' + (Y(v[i]) - 10) + '">' + v[i] + '</text>' : '') +
        (n <= 6 || i % 2 === (n - 1) % 2 ? '<text text-anchor="middle" x="' + X(i) + '" y="' + (H - 6) + '"' + (on ? ' class="b"' : '') + '>TO ' + (mulai + i) + '</text>' : '');
    }).join('');
    var kena = to.map(function (r, i) {
      var d = i ? v[i] - v[i - 1] : null, x0 = Math.max(0, X(i) - lebar / 2);
      return '<rect class="kena" tabindex="0" role="img" x="' + x0 + '" y="0" width="' + (Math.min(W, X(i) + lebar / 2) - x0) + '" height="' + H + '" fill="transparent" data-x="' + X(i) / W * 100 + '" data-t="TO ' + (mulai + i) + ' · ' + h(r.title) + ' · ' + tglPendek(r.date) + '" data-v="' + v[i] + ' poin' + (d == null ? '' : ' (' + (d > 0 ? '+' : d < 0 ? '−' : '±') + Math.abs(d) + ')') + '" aria-label="TO ' + (mulai + i) + ', ' + h(r.title) + ': ' + v[i] + ' poin"/>';
    }).join('');
    return '<div class="card an-pn"><div class="an-ph"><b>' + (k === 'total' ? 'Total' : k) + '</b><span class="an-pv">' + v[ia] + '<small> / ' + m + '</small></span></div><div class="small">' + (ia ? selisih(v[ia] - v[ia - 1]) + ' <span class="muted">dari TO sebelumnya</span>' : '<span class="muted">TO pertama di diagram</span>') + '</div>' +
      '<div class="an-sv"><svg viewBox="0 0 ' + W + ' ' + H + '">' + grid + (n > 1 ? '<polyline fill="none" stroke="' + c + '" stroke-width="2" stroke-linejoin="round" points="' + v.map(function (y, i) { return X(i) + ',' + Y(y); }).join(' ') + '"/>' : '') + titik + kena + '</svg><div class="an-tip" hidden></div></div></div>';
  }
  function tren(aktif) {
    var semua = semuaTO(); if (!semua.length) return '';
    var to = semua.slice(-10), mulai = semua.length - to.length + 1, link = linkBanding(aktif);
    return '<div class="section-title"><h2>Peningkatan tiap TO</h2>' + (link ? '<a class="btn sm primary" href="' + link + '">⇄ Bandingkan 2 TO</a>' : '<span class="muted small">banding 2 TO muncul setelah TO kedua</span>') + '</div>' +
      '<div class="grid g2 an-tren">' + KUNCI.map(function (k) { return panel(k, to, mulai, aktif); }).join('') + '</div>' +
      '<details class="status-more"><summary>Lihat angka tiap TO</summary><div class="card" style="padding:6px 12px;overflow:auto"><table class="tbl"><tr><th>TO</th><th>Paket</th><th>TWK</th><th>TIU</th><th>TKP</th><th>Total</th><th>Selisih</th></tr>' +
      to.map(function (r, i) { return '<tr><td>' + (mulai + i) + '</td><td><a href="#/hasil/' + r.id + '">' + h(r.title) + '</a> <span class="small muted">' + tglPendek(r.date) + '</span></td><td>' + r.sc.TWK + '</td><td>' + r.sc.TIU + '</td><td>' + r.sc.TKP + '</td><td><b>' + r.sc.total + '</b></td><td>' + (i ? selisih(r.sc.total - to[i - 1].sc.total) : '–') + '</td></tr>'; }).join('') + '</table></div></details>' +
      '<p class="small muted">Garis putus-putus adalah ambang batas: TWK ' + A.PG.TWK + ', TIU ' + A.PG.TIU + ', TKP ' + A.PG.TKP + '. Sentuh atau arahkan ke titik untuk melihat paketnya.</p>' +
      (semua.length > 10 ? '<p class="small muted">Diagram menampilkan 10 TO terakhir dari ' + semua.length + '.</p>' : '');
  }
  function bindTren(root) {
    root.querySelectorAll('.an-sv').forEach(function (d) {
      var tip = d.querySelector('.an-tip');
      d.querySelectorAll('.kena').forEach(function (e) {
        function buka() { tip.textContent = ''; var b = document.createElement('b'); b.textContent = e.dataset.v; var s = document.createElement('span'); s.textContent = e.dataset.t; tip.appendChild(b); tip.appendChild(s); tip.hidden = false; var x = +e.dataset.x; tip.style.left = x + '%'; tip.style.transform = 'translateX(' + (x < 30 ? '-15%' : x > 70 ? '-85%' : '-50%') + ')'; }
        e.addEventListener('pointerenter', buka); e.addEventListener('focus', buka); e.addEventListener('click', buka); e.addEventListener('blur', function () { tip.hidden = true; });
      });
      d.addEventListener('pointerleave', function (ev) { if (ev.pointerType !== 'touch') tip.hidden = true; });
    });
  }

  /* ---------- Banding dua TO: #/banding/<sebelum>/<sesudah> ---------- */
  function pageBanding(ida, idb) {
    A.setNav('home');
    var $a = A.root(), to = semuaTO(), atas = '<div class="btn-row" style="margin-bottom:12px"><a class="btn sm" href="#/analisis">← Kembali ke analisis</a></div>';
    if (to.length < 2) { $a.innerHTML = atas + '<div class="empty">Selesaikan minimal dua try out lengkap untuk membandingkan.</div>'; return; }
    function cari(id, d) { return to.filter(function (r) { return r.id === id; })[0] || d; }
    var a = cari(ida, to[to.length - 2]), b = cari(idb, to[to.length - 1]), t; if (a.date > b.date) { t = a; a = b; b = t; }   // yang lebih lama selalu "sebelum"
    function pilih(id, label, r) { return '<label class="an-sumber"><span class="small muted">' + label + '</span><select id="' + id + '">' + to.slice().reverse().map(function (x) { return '<option value="' + h(x.id) + '"' + (x === r ? ' selected' : '') + '>TO ' + (to.indexOf(x) + 1) + ' · ' + h(x.title) + ' · ' + tglPendek(x.date) + '</option>'; }).join('') + '</select></label>'; }
    var kepala = atas + '<h1>Bandingkan 2 Try Out</h1><p class="muted">Lihat apa yang naik dan turun di antara dua try out.</p><div class="grid g2 an-pilih">' + pilih('bdA', 'Sebelum', a) + pilih('bdB', 'Sesudah', b) + '</div>';
    function pasang() { ['bdA', 'bdB'].forEach(function (id) { document.getElementById(id).onchange = function () { location.hash = '#/banding/' + document.getElementById('bdA').value + '/' + document.getElementById('bdB').value; }; }); }
    if (a === b) { $a.innerHTML = kepala + '<div class="card muted" style="margin-top:16px">Pilih dua try out yang berbeda.</div>' + A.footer(); pasang(); return; }

    var oa = olah([a]), ob = olah([b]), src = a.id + '+' + b.id, by = {}, hit = { naik: 0, turun: 0, tetap: 0 };
    oa.list.forEach(function (x) { by[x.j.id] = { a: x, b: null }; });
    ob.list.forEach(function (x) { (by[x.j.id] = by[x.j.id] || { a: null, b: null }).b = x; });
    var list = SKD.jenis.filter(function (j) { return by[j.id]; }).map(function (j) {
      var p = by[j.id], xa = p.a && p.a.jw ? p.a : null, xb = p.b && p.b.jw ? p.b : null, d = xa && xb ? xb.p - xa.p : 0;
      var st = xa && xb ? (d > .04 ? 'naik' : d < -.04 ? 'turun' : 'tetap') : xb ? 'baru' : xa ? 'lama' : 'belum';
      if (kisi(j) && hit[st] != null) hit[st]++;
      return { j: j, b: secOf(j), a: xa, z: xb, d: d, st: st };
    });
    function ringkasSec(o, k) { var g = o.soal.filter(function (x) { return k === 'total' || x.b === k; }), w = g.filter(function (x) { return x.d && x.a != null; }), d = 0; w.forEach(function (x) { d += x.d; }); return { ok: g.filter(function (x) { return x.ok; }).length, ks: g.filter(function (x) { return x.a == null; }).length, w: w.length ? d / w.length : 0 }; }

    var ds = SEC.map(function (k) { return { k: k, d: b.sc[k] - a.sc[k] }; }).sort(function (x, y) { return y.d - x.d; }), dt = b.sc.total - a.sc.total, simpul = [];
    simpul.push('Skor total ' + (dt > 0 ? '<b>naik ' + dt + ' poin</b>' : dt < 0 ? '<b>turun ' + -dt + ' poin</b>' : '<b>tetap</b>') + ', dari ' + a.sc.total + ' menjadi ' + b.sc.total + '.');
    if (ds[0].d > 0) simpul.push('Kenaikan terbesar di <b>' + ds[0].k + '</b> (+' + ds[0].d + ' poin).');
    if (ds[2].d < 0) simpul.push('Penurunan terbesar di <b>' + ds[2].k + '</b> (−' + -ds[2].d + ' poin).');
    if (a.lulus !== b.lulus) simpul.push(b.lulus ? 'Sekarang sudah <b>memenuhi ambang batas</b>, sebelumnya belum.' : 'Sekarang <b>belum memenuhi ambang batas</b>, padahal sebelumnya sudah.');
    simpul.push('Dari ' + (hit.naik + hit.turun + hit.tetap) + ' jenis soal yang muncul di kedua TO: <b>' + hit.naik + ' naik</b>, ' + hit.tetap + ' tetap, <b>' + hit.turun + ' turun</b>.');
    var tr = list.filter(function (x) { return x.st === 'turun' && kisi(x.j); }).sort(function (x, y) { return x.d - y.d; }).slice(0, 3);
    if (tr.length) simpul.push('Periksa lagi yang paling turun: ' + tr.map(function (x) { return '<a href="#/latihan/' + x.j.id + '">' + h(x.j.n) + '</a>'; }).join(', ') + '.');
    var beda = a.pid && a.pid === b.pid ? 'Kedua TO memakai paket yang sama, jadi sebagian kenaikan bisa karena soalnya sudah pernah kamu lihat.' : 'Soal dan tingkat kesulitan kedua TO berbeda, jadi selisih kecil belum tentu berarti kemampuanmu berubah.';

    var skor = '<div class="card"><div class="an-lg small"><span><i class="lg-a"></i>Sebelum</span><span><i class="lg-b"></i>Sesudah</span><span><i class="lg-p"></i>Ambang batas</span></div>' + KUNCI.map(function (k) {
      var ra = ringkasSec(oa, k), rb = ringkasSec(ob, k), pg = k === 'total' ? 0 : A.PG[k];
      function bar(v, cls, nm) { return '<div class="bd-b"><div class="bd-t"><i class="' + cls + '" style="width:' + v / MAX[k] * 100 + '%"></i>' + (pg ? '<u style="left:' + pg / MAX[k] * 100 + '%"></u>' : '') + '</div><b><span class="sr">' + nm + ' </span>' + v + '</b></div>'; }
      function kecil(l, x, y, f) { return '<span>' + l + ' ' + f(x) + ' → <b>' + f(y) + '</b></span>'; }
      function sama(v) { return v; }
      return '<div class="bd-r"><div class="bd-h"><b>' + (k === 'total' ? 'Total' : k) + '</b> <span class="small muted">dari ' + MAX[k] + '</span> ' + selisih(b.sc[k] - a.sc[k], ' poin') + '</div>' + bar(a.sc[k], 'lg-a', 'Sebelum') + bar(b.sc[k], 'lg-b', 'Sesudah') +
        '<div class="bd-k small muted">' + kecil(k === 'TKP' ? 'Poin 5' : k === 'total' ? 'Benar/poin 5' : 'Benar', ra.ok, rb.ok, sama) + kecil('Kosong', ra.ks, rb.ks, sama) + (ra.w || rb.w ? kecil('Per soal', ra.w, rb.w, function (v) { return v ? dtk(v) : 'belum tercatat'; }) : '') + '</div></div>';
    }).join('') + '</div>';

    var NM = { naik: ['ok', '▲ Naik'], turun: ['bad', '▼ Turun'], tetap: ['abu', '= Tetap'], baru: ['abu', 'Baru diuji di sesudah'], lama: ['abu', 'Hanya di sebelum'], belum: ['abu', 'Belum diuji'] };
    function sel(l, x) { return '<div class="an-h"><span class="small muted">' + l + '</span>' + (x ? hasil(x) + (x.nd ? '<span class="small muted">' + dtk(x.d / x.nd) + '</span>' : '') : '–') + '</div>'; }
    var tab = SEC.map(function (s) {
      var last = ''; return '<details class="card an-det" open data-sec="' + s + '"><summary><span class="badge ' + s + '">' + s + '</span></summary>' + list.filter(function (x) { return x.b === s; }).map(function (x) {
        var hd = x.j.topik !== last ? '<div class="an-topik">' + A.ikon(x.j.topik) + ' ' + h(A.materiById[x.j.topik].n) + '</div>' : ''; last = x.j.topik;
        return hd + '<div class="an-item an-row bd-row" data-st="' + x.st + '"><div class="an-n"><a class="an-link" href="#/analisis/' + src + '/' + x.j.id + '">' + h(x.j.n) + '</a><div><span class="badge ' + NM[x.st][0] + '">' + NM[x.st][1] + '</span></div></div>' + sel('Sebelum', x.a) + sel('Sesudah', x.z) + '<a class="btn sm" href="#/latihan/' + x.j.id + '">Latih</a></div>';
      }).join('') + '</details>';
    }).join('');
    function chip(k, v, t) { return '<button class="chip" data-' + k + '="' + v + '">' + t + '</button>'; }
    $a.innerHTML = '<div class="an">' + kepala + '<div class="section-title"><h2>Kesimpulan</h2></div><div class="card"><ul class="an-simpul">' + simpul.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p class="small muted" style="margin-bottom:0">' + beda + '</p></div>' +
      '<div class="section-title"><h2>Skor per bagian</h2></div>' + skor +
      '<div class="section-title"><h2>Perubahan per jenis soal</h2><span class="muted small">klik satu jenis untuk melihat soal dari kedua TO</span></div>' +
      '<div class="filters an-f">' + chip('anb', 'semua', 'Semua bagian') + SEC.map(function (s) { return chip('anb', s, s); }).join('') + '</div><div class="filters">' + [['semua', 'Semua'], ['naik', 'Naik'], ['turun', 'Turun'], ['tetap', 'Tetap'], ['baru', 'Baru diuji'], ['lama', 'Hanya di sebelum'], ['belum', 'Belum diuji']].map(function (x) { return chip('anf', x[0], x[1] + ' <span></span>'); }).join('') + '</div><p class="muted" id="anKosong" hidden>Tidak ada jenis soal untuk pilihan ini.</p><div class="stack">' + tab + '</div>' +
      '<p class="small muted">Tiap jenis biasanya hanya 1–3 soal per TO, jadi naik atau turun di satu jenis masih petunjuk awal.</p></div>' + A.footer();
    pasang(); bind($a);
  }
  A.P.banding = pageBanding;

  function ringkas() {
    var r = A.history()[0];
    if (!r) return '<div class="card an-ring"><h2>📊 Analisis hasil Try Out</h2><p class="muted small">Selesaikan satu try out untuk melihat kekuatan, kelemahan, waktu tiap soal, dan latihan yang harus diutamakan.</p><a class="btn sm primary" href="#/paket">Mulai try out</a></div><div class="kotak-gap"></div>';
    var o = olah([r]), pr = prioritas(o, {}), k = o.uji.filter(function (x) { return x.kisi && x.st === 'kuat'; }), l = o.uji.filter(function (x) { return x.kisi && x.st === 'lemah'; });
    return '<div class="card an-ring"><h2>📊 Analisis hasil Try Out</h2><div class="small muted">' + h(r.title) + ' · ' + r.sc.total + ' poin · ' + A.fmtDate(r.date) + '</div>' +
      '<div class="an-hit"><span class="badge ok">' + k.length + ' jenis kuat</span><span class="badge bad">' + l.length + ' jenis lemah</span></div>' +
      (pr.length ? '<div class="small"><b>Utamakan:</b> ' + pr.slice(0, 3).map(function (x) { return '<a href="#/latihan/' + x.j.id + '">' + h(x.j.n) + '</a>'; }).join(', ') + '</div>' : '') +
      '<div class="btn-row" style="margin-top:12px"><a class="btn sm primary" href="#/analisis">Buka analisis lengkap</a><a class="btn sm" href="#/hasil/' + r.id + '">Hasil try out ini</a></div></div><div class="kotak-gap"></div>';
  }

  window.SKDAnalisis = { html: html, bind: bind, ringkas: ringkas, saran: saran, olah: olah, alasan: alasan, tren: tren };
})();
