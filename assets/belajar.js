/* Halaman Materi: #/belajar, #/belajar/<id topik>, #/belajar/<id jenis>, dan #/belajar/<id jenis>/cara (langsung ke cara mengerjakan).
 * Cara mengerjakan, trik, dan jebakan tiap jenis soal diambil dari data/jenis.js dan data/materi.js.
 * Isi bab dimuat saat dibuka dari data/m/<id topik>.js, satu bab untuk tiap jenis soal di data/jenis.js:
 *   SKD.bab['<id jenis>'] = { inti, isi: [[judul, html], ...], hafal: [html, ...], contoh: { q, a } }
 * Pembantu isi: SKD.mT('kepala|kolom', 'sel|sel', ...) = tabel, SKD.mU('butir', ...) = daftar,
 *   SKD.mO('baris', ...) = otretan ({a|b} = pecahan, ~x~ = dicoret), SKD.mF(fig, 'keterangan') = gambar figural,
 *   SKD.mG('id foto') = foto asli dari data/g/foto.js, ditaruh di dalam baris atau paragraf yang membahasnya,
 *   SKD.mK('tindakan poin 5', ..., 'tindakan poin 1') = tangga poin TKP.
 */
(function () {
  'use strict';
  var IC = window.SKDGambar.ic;
  var A = window.SKDApp, h = A.h, B = 'TWK';
  var ADA = ['nasionalisme', 'integritas', 'bela-negara', 'konsensus', 'bahasa',
    'silogisme', 'induktif', 'analitis', 'berhitung', 'deret', 'perbandingan', 'cerita', 'kecukupan', 'fig-serial', 'fig-analogi', 'fig-matriks', 'analogi-kata',
    'pelayanan', 'jejaring', 'sosbud', 'tik', 'profesionalisme', 'antiradikal'];   // topik yang sudah punya berkas data/m/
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
  SKD.mG = function (id) { var f = SKD.foto[id]; return '<figure class="mt-foto"><button type="button" data-foto="' + id + '" aria-label="Perbesar foto: ' + h(f[0]) + '"><img src="gambar/sejarah/' + id + '.webp" alt="" loading="lazy"></button><figcaption>' + h(f[0]) + ' <small>' + h(f[1]) + ' · ' + h(f[2]) + '</small></figcaption></figure>'; };
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('.mt-foto [data-foto]'); if (!t) return;
    var id = t.dataset.foto, f = SKD.foto[id], d = document.createElement('dialog'); d.className = 'mt-besar';
    d.innerHTML = '<img src="gambar/sejarah/' + id + '.webp" alt=""><p>' + h(f[0]) + '. ' + h(f[1]) + ', ' + h(f[2]) + '. <a href="' + h(f[3]) + '" target="_blank" rel="noopener">Sumber: Wikimedia Commons</a></p><button type="button" class="btn primary">Tutup</button>';
    d.onclick = function (x) { if (!x.target.closest('a')) d.close(); }; d.onclose = function () { d.remove(); };
    window.addEventListener('hashchange', function () { if (d.open) d.close(); }, { once: true });
    document.body.appendChild(d); d.showModal();
  });
  SKD.mK = function () { return '<ol class="mt-poin">' + [].map.call(arguments, function (x, i) { return '<li><b>' + (5 - i) + '</b><span>' + x + '</span></li>'; }).join('') + '</ol>'; };

  function ada(tid) { return ADA.indexOf(tid) >= 0; }
  A.adaBab = function (j) { return ada(j.topik) && !j.lama; };
  function babTopik(tid) { return A.topikJenis(tid).filter(A.adaBab); }
  A.babTopik = babTopik;

  var muat = {};
  function ambil(tid, ok, gagal) {
    if (muat[tid] === true) return ok();
    var s = document.createElement('script');
    s.src = 'data/m/' + tid + '.js';
    s.onload = function () { muat[tid] = true; ok(); };
    s.onerror = function () { s.remove(); gagal(); };
    document.head.appendChild(s);
  }

  // PDF gabungan infografis per bidang; buat ulang dengan ../alat-soal/infografis/gabung.py jika gambar berubah
  var PDF_MB = { TWK: 13, TIU: 21, TKP: 14 };
  function daftarBab() {
    var isi = SKD.materi.filter(function (m) { return m.b === B && ada(m.id); }).map(function (m) {
      return '<section class="card mt-topik b-' + m.b + '" id="tp-' + m.id + '"><div class="tc-head"><span class="tc-ikon">' + A.ikon(m.id) + '</span><h3>' + h(m.n) + (m.kisi ? '' : ' <span class="badge warn">Di luar kisi-kisi</span>') + '</h3></div><ol>' +
        babTopik(m.id).map(function (j) { return '<li><a href="#/belajar/' + j.id + '">' + h(j.n) + '</a></li>'; }).join('') + '</ol><details class="mt-umum"><summary>Cara umum, trik, dan jebakan</summary><p>' + m.apa + '</p>' + A.blokDaftar('Cara umum', 'tangga', m.cara, 'cara') + A.blokDaftar('Trik cepat', 'petir', m.trik, 'trik') + A.blokDaftar('Jebakan', 'awas', m.jebakan, 'jebakan') +
        (m.b === 'TIU' ? '' : '<p class="small muted">Trik ini adalah pola untuk menimbang opsi, bukan kunci resmi BKN.</p>') + '</details></section>';
    }).join('');
    var $a = A.root();
    $a.innerHTML = '<div class="page-hero hero-materi"><div><span class="hero-ikon">' + IC('buku') + '</span><h1>Materi</h1><p>Tiap bab berisi bacaan dan cara mengerjakan jenis soalnya.</p></div></div>' +
      '<div class="seg">' + A.SEC.map(function (b) { return '<button class="seg-b b-' + b + (B === b ? ' on' : '') + '" data-sec="' + b + '">' + A.ikonB[b] + ' ' + b + '</button>'; }).join('') + '</div>' +
      '<div class="btn-row" style="margin-top:14px"><a class="btn" id="unduh-info" href="gambar/pdf/Infografis-' + B + '.pdf" download="Infografis-' + B + '.pdf">' + IC('unduh') + ' Unduh infografis ' + B + ' (' + PDF_MB[B] + ' MB)</a></div>' +
      (isi ? '<div class="grid g2 stagger" style="margin-top:14px">' + isi + '</div>'
        : '<div class="card" style="margin-top:14px"><b>Materi ' + B + ' segera hadir.</b></div>') + A.footer();
    $a.querySelectorAll('[data-sec]').forEach(function (b) { b.onclick = function () { B = b.dataset.sec; daftarBab(); }; });
  }

  function halamanBab(j) {
    var m = A.materiById[j.topik], d = SKD.bab[j.id], semua = [];
    B = m.b;
    SKD.materi.forEach(function (x) { if (x.b === m.b && ada(x.id)) semua = semua.concat(babTopik(x.id)); });
    var i = semua.indexOf(j), prev = semua[i - 1], next = semua[i + 1];
    var aksi = '<div class="btn-row"><a class="btn primary" href="#/latihan/' + j.id + '">' + IC('pensil') + ' Latihan bab ini</a></div>';
    A.root().innerHTML = '<div class="btn-row" style="margin-bottom:12px"><a class="btn sm" href="#/belajar">← Semua materi</a></div>' +
      '<div class="page-hero b-' + m.b + '"><div><span class="hero-ikon">' + A.ikon(m.id) + '</span><span class="badge">' + h(m.n) + '</span><h1>' + h(j.n) + '</h1></div></div>' +
      '<a class="mt-info" id="infografis" href="gambar/info/' + j.id + '.webp" target="_blank" rel="noopener"><img src="gambar/info/' + j.id + '.webp" width="1080" height="1920" alt="Infografis ' + h(j.n) + '. Isinya ringkasan dari bacaan di bawah."></a>' +
      '<div class="mt-pilih"><button type="button" class="btn sm" data-ke="bacaan">' + IC('buku') + ' Bacaan</button><button type="button" class="btn sm" data-ke="cara">' + IC('tangga') + ' Cara mengerjakan</button></div>' +
      '<article class="card mt-isi" id="bacaan"><p class="mt-inti">' + d.inti + '</p>' +
      d.isi.map(function (s) { return '<h2>' + s[0] + '</h2>' + s[1]; }).join('') +
      '<div class="blok trik"><h4>' + IC('pin') + ' Wajib hafal</h4>' + SKD.mU.apply(null, d.hafal) + '</div>' +
      '<div class="blok contoh"><h4>' + IC('catatan') + ' Contoh penerapan</h4><div>' + d.contoh.q + '</div><details><summary>Lihat jawaban</summary><div>' + d.contoh.a + '</div></details></div></article>' +
      '<section class="card mt-isi mt-cara" id="cara"><h2>' + IC('tangga') + ' Cara mengerjakan soalnya</h2><p>' + h(j.ciri) + '</p>' + A.blokDaftar('Langkah', 'tangga', j.cara, 'cara') + A.blokDaftar('Trik dan rumus cepat', 'petir', j.trik, 'trik') + A.blokDaftar('Jebakan di topik ini', 'awas', m.jebakan, 'jebakan') +
      (j.contoh ? '<div class="blok contoh"><h4>' + IC('catatan') + ' Contoh singkat</h4><p>' + j.contoh + '</p></div>' : '') + aksi + '</section>' +
      '<nav class="mt-nav" aria-label="Pindah bab">' + (prev ? '<a class="btn" href="#/belajar/' + prev.id + '">← ' + h(prev.n) + '</a>' : '<span></span>') + (next ? '<a class="btn" href="#/belajar/' + next.id + '">' + h(next.n) + ' →</a>' : '') + '</nav>' + A.footer();
  }

  /* gambar yang gagal dimuat (belum ada atau tanpa internet) tidak meninggalkan kotak kosong */
  document.addEventListener('error', function (e) { var a = e.target.closest && e.target.closest('.mt-info'); if (a) a.remove(); }, true);
  function gulirKe(id, halus) {
    var e = document.getElementById(id); if (!e) return;
    window.scrollTo({ top: Math.max(0, e.getBoundingClientRect().top + window.scrollY - document.getElementById('topbar').offsetHeight - 12), behavior: halus && !matchMedia('(prefers-reduced-motion:reduce)').matches ? 'smooth' : 'instant' });
  }
  A.P.belajar = function (id, bagian) {
    A.setNav('belajar');
    var j = A.jenisById[id];
    if (!j && A.materiById[id] && ada(id)) { B = A.materiById[id].b; daftarBab(); setTimeout(function () { gulirKe('tp-' + id); }, 0); return; }
    if (!j || !A.adaBab(j)) return daftarBab();
    function buka() {
      halamanBab(j); A.root().querySelectorAll('[data-ke]').forEach(function (b) { b.onclick = function () { gulirKe(b.dataset.ke, true); }; });
      if (bagian === 'cara') setTimeout(function () { gulirKe('cara'); }, 0);
    }
    var hs = location.hash;
    if (muat[j.topik] !== true) A.root().innerHTML = '<div class="card">Memuat materi…</div>';
    ambil(j.topik, function () { if (location.hash === hs) buka(); }, function () {
      if (location.hash === hs) A.root().innerHTML = '<div class="card"><b>Materi belum bisa dimuat.</b><p class="muted">Periksa sambungan internet, lalu coba lagi.</p><button class="btn primary" id="cobaLagi">Coba lagi</button></div>';
      var c = document.getElementById('cobaLagi'); if (c) c.onclick = A.route;
    });
  };
})();
