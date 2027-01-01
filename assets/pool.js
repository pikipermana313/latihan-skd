/* Kolam soal per JENIS.
 * Soal lama (paket 1–9 dan soal latihan) dipetakan ke jenis lewat topik dan kata kunci (data/jenis.js).
 * Soal baru per jenis (Tahap B) dimuat dari data/j/<id>.js dan masuk lewat SKD.soal['j-<id>'].
 */
(function () {
  var TWK_T = { 'Nasionalisme': 'nasionalisme', 'Integritas': 'integritas', 'Bela Negara': 'bela-negara', 'Pilar Negara': 'konsensus', 'Bahasa Indonesia': 'bahasa' };
  var TKP_T = { 'Pelayanan publik': 'pelayanan', 'Jejaring kerja': 'jejaring', 'Sosial budaya': 'sosbud', 'Teknologi informasi': 'tik', 'Profesionalisme': 'profesionalisme', 'Anti-radikalisme': 'antiradikal' };
  var TIU_T = { 'Silogisme': 'silogisme', 'Logika': 'silogisme', 'Penalaran induktif': 'induktif', 'Penalaran analitis': 'analitis', 'Soal cerita': 'cerita', 'Analogi': 'analogi-kata', 'Penalaran verbal': 'verbal', 'Kecukupan data': 'kecukupan' };
  var BATAS = { setara: 30, sulit: 70 };
  var SETARA_TIU = 80;                              // TIU: 80 setara + 70 sulit = 150 soal per jenis
  var SETARA_LEBIH = { 'cer-kerja': 130, 'cer-jarak': 100,   // tipe pola Al Faiz diperbanyak (tangki, stok habis, selisih waktu)
    'kc-data': 115, 'der-tabel': 100, 'sil-kondisi': 90, 'sil-kuantor': 90, 'ind-sebab': 85, 'ind-argumen': 95, 'ind-generalisasi': 85, 'fa-transform': 90,   // tambahan pola TO JadiASN 6
    'nas-persatuan': 50, 'nas-cinta': 35, 'nas-identitas': 35, 'nas-sejarah': 35, 'nas-global': 35, 'int-data': 35, 'int-teladan': 40, 'int-gratifikasi': 35, 'int-konflik': 35,
    'bn-nilai': 40, 'bn-peran': 40, 'bn-ancaman': 35, 'pil-uud': 35, 'pil-pancasila': 45, 'pil-nkri': 35, 'bhs-paragraf': 40, 'bhs-efektif': 35,
    'pel-etika': 40, 'pel-inklusi': 35, 'pel-sistem': 40, 'pel-keluhan': 50, 'jej-mitra': 55, 'jej-lintas': 45, 'jej-konflik': 45, 'jej-relasi': 40, 'sos-adat': 50, 'sos-mediasi': 40,
    'tik-hoaks': 40, 'tik-ai': 40, 'tik-adopsi': 40, 'tik-aman': 35, 'prof-tenggat': 35, 'prof-salah': 56, 'prof-etika': 55, 'rad-simbol': 35, 'rad-benci': 35, 'rad-ajakan': 35 };
  var KAJI_E ={ 'deret': 1, 'deret-huruf': 1, 'fig-serial': 1, 'fig-analogi': 1, 'fig-matriks': 1, 'berhitung': 1, 'perbandingan': 1 };

  function topikOf(q, setId) {
    if (setId.indexOf('lat-') === 0) return setId.slice(4);
    if (setId.indexOf('j-') === 0) return null;
    if (q.b === 'TWK') return TWK_T[q.t] || null;
    if (q.b === 'TKP') return TKP_T[q.t] || null;
    if (TIU_T[q.t]) return TIU_T[q.t];
    var raw = String(q.q || '');
    if (q.fig) return q.fig.grid ? 'fig-matriks' : (q.fig.ana || q.fig.odd) ? 'fig-analogi' : 'fig-serial';
    if (q.t === 'Deret & pola') return /^\s*[A-Z](\s*,\s*[A-Z]){2,}/.test(raw) || /deret huruf/i.test(raw) ? 'deret-huruf' : 'deret';
    if (q.t === 'Numerik') return /hubungan.*(benar|p dan q)|\bp\s*=|\bq\s*=/i.test(raw) ? 'perbandingan' : 'berhitung';
    if (q.t === 'Figural') return 'fig-serial';
    return null;
  }
  var cacheRe = {};
  function re(src) { return cacheRe[src] || (cacheRe[src] = new RegExp(src, 'i')); }

  /* Id jenis untuk satu soal: tanda q.j (bila ada), nama berkas jenis, atau kata kunci. */
  SKD.jenisSoal = function (ref) {
    var sid = ref.split(':')[0], q = (SKD.soal[sid] || [])[+ref.split(':')[1]];
    if (sid.indexOf('j-') === 0) return sid.slice(2);
    if (!q) return null;
    if (q.j) return q.j;
    var j = jenisOf(q, topikOf(q, sid)); return j ? j.id : null;
  };

  function jenisOf(q, topik) {
    if (topik === 'verbal') return SKD.jenisSemua.filter(function (j) { return j.id === 'ind-argumen'; })[0];   // soal argumen lama: jenis ind-argumen
    var list = SKD.jenisSemua.filter(function (j) { return j.topik === topik; });
    if (!list.length) return null;
    if (q.fig && q.fig.odd) { var o = list.filter(function (j) { return j.id === 'fa-beda'; })[0]; if (o) return o; }
    var text = String(q.q || '') + (KAJI_E[topik] ? ' ' + String(q.e || '') : '');
    text = text.toLowerCase();
    for (var i = 0; i < list.length; i++) if (list[i].kw && re(list[i].kw).test(text)) return list[i];
    return list.filter(function (j) { return j.d; })[0] || list[0];
  }

  function build() {
    var pool = {};
    SKD.jenis.forEach(function (j) { pool[j.id] = []; });
    var packLv = {};
    SKD.paket.forEach(function (p) { packLv[p.id] = p.level === 'Sulit' ? 'sulit' : 'setara'; });
    Object.keys(SKD.soal).forEach(function (sid) {
      if (sid.indexOf('to-') === 0) return;       // soal khusus TO per materi: tidak muncul di Latihan
      var isJ = sid.indexOf('j-') === 0;
      (SKD.soal[sid] || []).forEach(function (q, i) {
        var j;
        if (q.arsip) return;                      // soal paket yang sudah diganti
        if (isJ) j = SKD.jenisSemua.filter(function (x) { return x.id === sid.slice(2); })[0];
        else j = (q.j && SKD.jenisSemua.filter(function (x) { return x.id === q.j; })[0]) || jenisOf(q, topikOf(q, sid));
        if (!j || j.simpan) return;
        pool[j.id].push({ ref: sid + ':' + i, pr: isJ ? 0 : (sid.indexOf('lat-') === 0 ? 1 : 2), lv: isJ ? (q.lv || 'setara') : (sid.indexOf('lat-') === 0 ? 'setara' : (packLv[sid] || 'setara')) });
      });
    });
    /* Batas per jenis: TWK dan TKP 30 setara + 70 sulit, TIU 80 setara + 70 sulit. Soal khusus jenis (data/j) didahulukan,
       lalu soal latihan lama, terakhir soal paket yang dipetakan lewat kata kunci. Tingkat 'faiz' (pola TO Al Faiz) di luar batas ini. */
    var bag = {}, setaraMaks = {};
    SKD.materi.forEach(function (m) { bag[m.id] = m.b; });
    SKD.jenis.forEach(function (j) { setaraMaks[j.id] = SETARA_LEBIH[j.id] || (bag[j.topik] === 'TIU' ? SETARA_TIU : BATAS.setara); });
    Object.keys(pool).forEach(function (id) {
      var c = { faiz: 0, setara: 0, sulit: 0 };
      pool[id] = pool[id].map(function (x, n) { x.n = n; return x; })
        .sort(function (a, b) { return a.pr - b.pr || a.n - b.n; })
        .filter(function (x) { return x.lv === 'faiz' || ++c[x.lv] <= (x.lv === 'sulit' ? BATAS.sulit : setaraMaks[id]); })
        .sort(function (a, b) { return a.n - b.n; })
        .map(function (x) { return { ref: x.ref, lv: x.lv }; });
    });
    return pool;
  }
  SKD.buildPool = build;
  SKD.topikOfT = function (b, t) { return TWK_T[t] || TKP_T[t] || TIU_T[t] || ({ 'Deret & pola': 'deret', 'Numerik': 'berhitung', 'Figural': 'fig-serial' })[t] || ''; };
})();
