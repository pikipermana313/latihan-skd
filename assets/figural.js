/* Renderer soal figural sederhana (SVG).
 * fig: { seq:[sel, sel, ..., null], opts:[sel x5] }          deret
 *   atau { grid:[9 sel, sel terakhir null], opts:[sel x5] }  matriks 3x3
 *   atau { ana:[sel, sel, sel, null], opts:[sel x5] }       analogi  A : B = C : ?
 *   atau { odd:1, opts:[sel x5] }                          ketidaksamaan (tanpa gambar soal)
 * sel  : satu bentuk atau array bentuk.
 * bentuk: { s:'circle|square|triangle|diamond|pentagon|hexagon|heptagon|star|arrow|line|cross|dot|semi',
 *           atau { s:'net', p:[[x, y, lebar, tinggi], ...] } jaring-jaring, titik 0,0 di tengah kotak
 *           x:50, y:50, z:30 (ukuran), r:0 (rotasi derajat), f:0 kosong|1 penuh|2 setengah }
 */
(function () {
  var NS = 0;
  function poly(n, z, start) {
    var pts = [];
    for (var i = 0; i < n; i++) {
      var a = (start + i * 360 / n) * Math.PI / 180;
      pts.push((Math.cos(a) * z).toFixed(1) + ',' + (Math.sin(a) * z).toFixed(1));
    }
    return pts.join(' ');
  }
  function star(z) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var rr = i % 2 ? z * 0.45 : z, a = (-90 + i * 36) * Math.PI / 180;
      pts.push((Math.cos(a) * rr).toFixed(1) + ',' + (Math.sin(a) * rr).toFixed(1));
    }
    return pts.join(' ');
  }
  function shape(sh) {
    var x = sh.x == null ? 50 : sh.x, y = sh.y == null ? 50 : sh.y, z = sh.z || 30, r = sh.r || 0, f = sh.f || 0;
    var fill = f === 1 ? 'currentColor' : 'none', defs = '', id = '';
    if (f === 2) { id = 'h' + (NS++); defs = '<defs><clipPath id="' + id + '"><rect x="' + (-z - 2) + '" y="' + (-z - 2) + '" width="' + (z + 2) + '" height="' + (2 * z + 4) + '"/></clipPath></defs>'; }
    var body;
    switch (sh.s) {
      case 'circle': body = '<circle r="' + z + '"/>'; break;
      case 'dot': body = '<circle r="' + (z / 4) + '"/>'; fill = 'currentColor'; break;
      case 'square': body = '<rect x="' + (-z * .85) + '" y="' + (-z * .85) + '" width="' + (z * 1.7) + '" height="' + (z * 1.7) + '"/>'; break;
      case 'triangle': body = '<polygon points="' + poly(3, z, -90) + '"/>'; break;
      case 'diamond': body = '<polygon points="' + poly(4, z, -90) + '"/>'; break;
      case 'pentagon': body = '<polygon points="' + poly(5, z, -90) + '"/>'; break;
      case 'hexagon': body = '<polygon points="' + poly(6, z, 0) + '"/>'; break;
      case 'heptagon': body = '<polygon points="' + poly(7, z, -90) + '"/>'; break;
      case 'star': body = '<polygon points="' + star(z) + '"/>'; break;
      case 'semi': body = '<path d="M' + (-z) + ',0 A' + z + ',' + z + ' 0 0 1 ' + z + ',0 Z"/>'; break;
      case 'line': body = '<line x1="0" y1="' + (-z) + '" x2="0" y2="' + z + '"/>'; break;
      case 'cross': body = '<path d="M0,' + (-z) + 'V' + z + 'M' + (-z) + ',0H' + z + '"/>'; break;
      case 'arrow': body = '<path d="M0,' + z + 'V' + (-z) + 'M' + (-z * .55) + ',' + (-z * .45) + 'L0,' + (-z) + 'L' + (z * .55) + ',' + (-z * .45) + '"/>'; break;
      case 'net': body = '<path d="' + sh.p.map(function (k) { return 'M' + k[0] + ',' + k[1] + 'h' + k[2] + 'v' + k[3] + 'h' + (-k[2]) + 'z'; }).join('') + '"/>'; break;
      default: body = '';
    }
    var g = '<g transform="translate(' + x + ',' + y + ') rotate(' + r + ')" style="color:var(--text)" fill="none" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">';
    if (f === 2) {
      // garis luar + setengah terisi
      return g + defs + body.replace('/>', ' fill="none"/>') + '<g clip-path="url(#' + id + ')">' + body.replace('/>', ' fill="currentColor"/>') + '</g></g>';
    }
    return g + body.replace('/>', ' fill="' + fill + '"/>') + '</g>';
  }
  function cell(sel) {
    var list = Array.isArray(sel) ? sel : [sel];
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' + list.map(shape).join('') + '</svg>';
  }
  function slot(s) { return s == null ? '<span class="q">?</span>' : cell(s); }
  window.Figural = {
    // gambar soal: matriks 3x3 jika ada fig.grid, selain itu deret
    stem: function (fig) { return fig.grid ? this.grid(fig) : fig.ana ? this.ana(fig) : fig.seq ? this.seq(fig) : ''; },
    ana: function (fig) {
      var a = fig.ana.map(slot);
      return '<div class="fig">' + a[0] + '<span class="sep">:</span>' + a[1] + '<span class="sep">=</span>' + a[2] + '<span class="sep">:</span>' + a[3] + '</div>';
    },
    seq: function (fig) {
      return '<div class="fig">' + fig.seq.map(slot).join('') + '</div>';
    },
    grid: function (fig) {
      return '<div class="fig grid3">' + fig.grid.map(slot).join('') + '</div>';
    },
    opt: function (fig, i) { return '<div class="fig">' + cell(fig.opts[i]) + '</div>'; }
  };
})();
