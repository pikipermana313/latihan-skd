/* Halaman Materi (#/belajar dan #/belajar/<id jenis>).
 * Isi bab dimuat saat dibuka dari data/m/<id topik>.js, satu bab untuk tiap jenis soal di data/jenis.js:
 *   SKD.bab['<id jenis>'] = { inti, isi: [[judul, html], ...], hafal: [html, ...], contoh: { q, a } }
 * Pembantu isi: SKD.mT('kepala|kolom', 'sel|sel', ...) = tabel, SKD.mU('butir', ...) = daftar,
 *   SKD.mO('baris', ...) = otretan ({a|b} = pecahan, ~x~ = dicoret), SKD.mF(fig, 'keterangan') = gambar figural,
 *   SKD.mK('tindakan poin 5', ..., 'tindakan poin 1') = tangga poin TKP.
 */
(function () {
  'use strict';
  var IC = window.SKDGambar.ic;
  var A = window.SKDApp, h = A.h, B = 'TWK';
  var ADA = ['nasionalisme', 'integritas', 'bela-negara', 'konsensus', 'bahasa',
    'silogisme', 'induktif', 'analitis', 'berhitung', 'deret', 'perbandingan', 'cerita', 'kecukupan', 'fig-serial', 'fig-analogi', 'fig-matriks', 'analogi-kata',
    'pelayanan', 'jejaring', 'sosbud', 'tik', 'profesionalisme', 'antiradikal'];   // topik yang sudah punya berkas data/m/
  var TANPA_MISI = ['num-taksir', 'num-setara', 'cer-optimasi', 'ind-argumen', 'kc-data', 'fm-gabung'];   // belum punya misi di game.html
  SKD.bab = {};
  SKD.mT = function (kepala) {
    function baris(s, t) { return '<tr>' + s.split('|').map(function (x) { return '<' + t + '>' + x + '</' + t + '>'; }).join('') + '</tr>'; }
    return '<div class="mt-wrap"><table class="mt"><thead>' + baris(kepala, 'th') + '</thead><tbody>' + [].slice.call(arguments, 1).map(function (r) { return baris(r, 'td'); }).join('') + '</tbody></table></div>';
  };
  SKD.mU = function () { return '<ul>' + [].map.call(arguments, function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; };
  SKD.mO = function () {
    return '<div class="mt-otret">' + [].map.call(arguments, function (x) {
      return '<div>' + x.replace(/\{([^|{}]+)\|([^{}]+)\}/g, '<span class="mt-pec"><span>$1</span><span>$2</span></span>').replace(/~([^~]+)~/g, '<s>$1</s>') + '</div>';
    }).join('') + '</div>';
  };
  SKD.mF = function (fig, ket) { return '<figure class="mt-fig">' + window.Figural.stem(fig) + (ket ? '<figcaption>' + ket + '</figcaption>' : '') + '</figure>'; };
  SKD.mK = function () { return '<ol class="mt-poin">' + [].map.call(arguments, function (x, i) { return '<li><b>' + (5 - i) + '</b><span>' + x + '</span></li>'; }).join('') + '</ol>'; };

  function ada(tid) { return ADA.indexOf(tid) >= 0; }
  A.adaBab = function (j) { return ada(j.topik) && !j.lama; };
  function babTopik(tid) { return A.topikJenis(tid).filter(A.adaBab); }

  var muat = {};
  function ambil(tid, ok, gagal) {
    if (muat[tid] === true) return ok();
    var s = document.createElement('script');
    s.src = 'data/m/' + tid + '.js';
    s.onload = function () { muat[tid] = true; ok(); };
    s.onerror = function () { s.remove(); gagal(); };
    document.head.appendChild(s);
  }

  function daftarBab() {
    var isi = SKD.materi.filter(function (m) { return m.b === B && ada(m.id); }).map(function (m) {
      return '<section class="card mt-topik b-' + m.b + '"><div class="tc-head"><span class="tc-ikon">' + A.ikon(m.id) + '</span><h3>' + h(m.n) + '</h3></div><ol>' +
        babTopik(m.id).map(function (j) { return '<li><a href="#/belajar/' + j.id + '">' + h(j.n) + '</a></li>'; }).join('') + '</ol></section>';
    }).join('');
    var $a = A.root();
    var game = B === 'TWK' ? '<a class="card" href="game.html" style="display:flex;gap:14px;align-items:center;margin-top:14px"><span style="font-size:2rem">' + IC('game') + '</span><span><b>Belajar sambil main: Kota ASN</b><br><span class="muted">24 misi 3D untuk semua bab TWK, lengkap dengan pengenalan istilah.</span></span></a>'
      : B === 'TIU' ? '<a class="card" href="game.html#logika" style="display:flex;gap:14px;align-items:center;margin-top:14px"><span style="font-size:2rem">' + IC('game') + '</span><span><b>Belajar sambil main: Kota Logika</b><br><span class="muted">37 misi 3D untuk bab TIU. Tiap misi dimulai dari contoh yang dikerjakan langkah demi langkah.</span></span></a>'
      : '<a class="card" href="game.html#bijak" style="display:flex;gap:14px;align-items:center;margin-top:14px"><span style="font-size:2rem">' + IC('game') + '</span><span><b>Belajar sambil main: Kota Bijak</b><br><span class="muted">24 misi 3D untuk semua bab TKP. Lihat akibat tiap tindakan, lalu susun poin 1 sampai 5.</span></span></a>';
    $a.innerHTML = '<div class="page-hero hero-materi"><div><span class="hero-ikon">' + IC('buku') + '</span><h1>Materi</h1><p>Baca materinya dulu, lalu latih soalnya.</p></div></div>' +
      '<div class="seg">' + A.SEC.map(function (b) { return '<button class="seg-b b-' + b + (B === b ? ' on' : '') + '" data-sec="' + b + '">' + A.ikonB[b] + ' ' + b + '</button>'; }).join('') + '</div>' +
      game + (isi ? '<div class="grid g2 stagger" style="margin-top:14px">' + isi + '</div>'
        : '<div class="card" style="margin-top:14px"><b>Materi ' + B + ' segera hadir.</b><p class="muted">Sementara itu, cara mengerjakan tiap jenis soal ' + B + ' bisa dibaca di Jenis Soal.</p><a class="btn" href="#/materi">Buka Jenis Soal</a></div>') + A.footer();
    $a.querySelectorAll('[data-sec]').forEach(function (b) { b.onclick = function () { B = b.dataset.sec; daftarBab(); }; });
  }

  function halamanBab(j) {
    var m = A.materiById[j.topik], d = SKD.bab[j.id], semua = [];
    B = m.b;
    SKD.materi.forEach(function (x) { if (x.b === m.b && ada(x.id)) semua = semua.concat(babTopik(x.id)); });
    var i = semua.indexOf(j), prev = semua[i - 1], next = semua[i + 1];
    var aksi = '<div class="btn-row">' + (TANPA_MISI.indexOf(j.id) >= 0 ? '' : '<a class="btn" href="game.html#' + j.id + '">' + IC('game') + ' Main misi</a>') + '<a class="btn primary" href="#/latihan/' + j.id + '">' + IC('pensil') + ' Latihan bab ini</a><a class="btn" href="#/materi/' + m.id + '/' + j.id + '">' + IC('tangga') + ' Cara mengerjakan</a></div>';
    A.root().innerHTML = '<div class="btn-row" style="margin-bottom:12px"><a class="btn sm" href="#/belajar">← Semua materi</a></div>' +
      '<div class="page-hero b-' + m.b + '"><div><span class="hero-ikon">' + A.ikon(m.id) + '</span><span class="badge">' + h(m.n) + '</span><h1>' + h(j.n) + '</h1></div></div>' +
      '<article class="card mt-isi"><p class="mt-inti">' + d.inti + '</p>' +
      d.isi.map(function (s) { return '<h2>' + s[0] + '</h2>' + s[1]; }).join('') +
      '<div class="blok trik"><h4>' + IC('pin') + ' Wajib hafal</h4>' + SKD.mU.apply(null, d.hafal) + '</div>' +
      '<div class="blok contoh"><h4>' + IC('catatan') + ' Contoh penerapan</h4><div>' + d.contoh.q + '</div><details><summary>Lihat jawaban</summary><div>' + d.contoh.a + '</div></details></div>' + aksi + '</article>' +
      '<nav class="mt-nav" aria-label="Pindah bab">' + (prev ? '<a class="btn" href="#/belajar/' + prev.id + '">← ' + h(prev.n) + '</a>' : '<span></span>') + (next ? '<a class="btn" href="#/belajar/' + next.id + '">' + h(next.n) + ' →</a>' : '') + '</nav>' + A.footer();
  }

  A.P.belajar = function (id) {
    A.setNav('belajar');
    var j = A.jenisById[id];
    if (!j || !A.adaBab(j)) return daftarBab();
    var hs = location.hash;
    if (muat[j.topik] !== true) A.root().innerHTML = '<div class="card">Memuat materi…</div>';
    ambil(j.topik, function () { if (location.hash === hs) halamanBab(j); }, function () {
      if (location.hash === hs) A.root().innerHTML = '<div class="card"><b>Materi belum bisa dimuat.</b><p class="muted">Periksa sambungan internet, lalu coba lagi.</p><button class="btn primary" id="cobaLagi">Coba lagi</button></div>';
      var c = document.getElementById('cobaLagi'); if (c) c.onclick = A.route;
    });
  };
})();
