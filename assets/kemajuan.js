/* Halaman Kemajuan (#/kemajuan): Status, Analisis Try Out, dan Ketercapaian dalam satu halaman.
   Alamat lama #/analisis dan #/capaian membuka halaman yang sama, langsung di bagiannya. */
(function () {
  'use strict';
  var A = window.SKDApp, IC = window.SKDGambar.ic;
  var BAG = [['status', 'grafik', 'Status'], ['analisis', 'kaca', 'Analisis'], ['capaian', 'medali', 'Ketercapaian']];
  var lepas = null;
  function el(id) { return document.getElementById('km-' + id); }
  function lompat(id, halus) {
    var e = el(id); if (!e) return;
    var y = id === 'status' ? 0 : e.getBoundingClientRect().top + window.scrollY - document.getElementById('topbar').offsetHeight - document.getElementById('kmTab').offsetHeight - 14;
    window.scrollTo({ top: Math.max(0, y), behavior: halus && !matchMedia('(prefers-reduced-motion:reduce)').matches ? 'smooth' : 'instant' });
  }
  function halaman(bagian) {
    if (lepas) lepas();
    A.setNav('kemajuan');
    A.root().innerHTML = '<div class="page-hero"><div><span class="hero-ikon">' + IC('grafik') + '</span><h1>Kemajuan</h1><p>Status, analisis try out, dan ketercapaianmu.</p></div></div>' +
      '<nav class="km-tab" id="kmTab" aria-label="Bagian halaman">' + BAG.map(function (b) { return '<button type="button" data-km="' + b[0] + '">' + IC(b[1]) + b[2] + '</button>'; }).join('') + '</nav>' +
      BAG.map(function (b) { return '<section class="km" id="km-' + b[0] + '" aria-label="' + b[2] + '"><h2 class="km-h">' + IC(b[1]) + (b[0] === 'analisis' ? 'Analisis Try Out' : b[2]) + '</h2><div></div></section>'; }).join('') + A.footer();
    el('status').lastChild.innerHTML = A.statusHtml();
    A.isiCapaian(el('capaian').lastChild);
    A.isiAnalisis(el('analisis').lastChild);
    var tombol = A.root().querySelectorAll('[data-km]');
    function tandai() {
      var kini = 'status', batas = document.getElementById('kmTab').getBoundingClientRect().bottom + 40;
      BAG.forEach(function (b) { if (el(b[0]).getBoundingClientRect().top <= batas) kini = b[0]; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && window.scrollY > 0) kini = 'capaian';
      tombol.forEach(function (t) { t.classList.toggle('on', t.dataset.km === kini); });
    }
    tombol.forEach(function (t) { t.onclick = function () { lompat(t.dataset.km, true); }; });
    window.addEventListener('scroll', tandai, { passive: true });
    lepas = function () { window.removeEventListener('scroll', tandai); lepas = null; };
    if (bagian) lompat(bagian);
    tandai();
  }
  var dulu = A.P.leave;
  A.P.leave = function () { if (lepas) lepas(); if (dulu) dulu(); };
  A.P.kemajuan = halaman;
})();
