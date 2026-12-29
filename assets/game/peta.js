/* Map besar Kota SKD: tiga kawasan (GM.kawasan) dan alun-alun dalam satu daratan 50 x 44 satuan.
 *   Kota ASN (TWK) kiri atas, Kota Logika (TIU) kanan atas, Kota Bijak (TKP) kiri bawah, alun-alun kanan bawah.
 * Kawasan dirakit dengan koordinat sendiri (25 x 20, tengah 0,0), lalu digeser oleh GM.geser.
 */
{
const { b, tulis, grup, halang, W } = GM, KANAN = Math.PI / 2, { rindang, mobil } = GM.alat, X = 12.5, Z = 12;
const jln = '#59646e', trot = '#d9dde0';
/* papan nama kawasan: [pusat x, pusat z, tulisan, warna, letak papan x, z, lebar] */
const KAWASAN = { asn: [-X, -Z, 'TWK', W.r, 6.5, 9.2, 4], logika: [X, -Z, 'TIU', W.b, .3, 7.5, 3], bijak: [-X, Z, 'TKP', W.g, 0, 9.2, 4] };
GM.pusatKawasan = id => KAWASAN[id].slice(0, 2);

function alunAlun() {
  const R = GM.R(); b(R, '#86cb74', 0, -.6, 0, 25, .6, 20); b(R, W.o, 0, -1.6, 0, 25, 1, 20);
  b(R, trot, 0, 0, 0, 24.9, .05, 3); b(R, jln, 0, .02, 0, 24.9, .06, 2.1); for (let i = -11; i < 12; i += 1.6) b(R, '#ffffff', i, .04, 0, .8, .06, .1);
  /* kolam */
  b(R, trot, 0, 0, 5.8, 13, .08, 6); b(R, '#e8eef2', 0, .04, 5.8, 11, .2, 4.4); b(R, '#5fd0ee', 0, .1, 5.8, 10.4, .18, 3.8); b(R, '#e8eef2', 0, .1, 5.8, 1.6, .5, 1.6); b(R, '#a6e0f5', 0, .6, 5.8, .5, 1, .5); halang(0, 5.8, 11, 4.4);
  /* lapangan dan tiang bendera */
  b(R, trot, 0, 0, -5.6, 12, .08, 6.4); b(R, '#9bd986', 0, .03, -5.6, 10.8, .08, 5.2); b(R, trot, 0, .03, -5.6, 1.4, .1, 6.2);
  b(R, '#ffffff', 0, .08, -6, 2.2, .3, 2.2); b(R, '#e8eef2', 0, .38, -6, 1.3, .3, 1.3); b(R, W.y, 0, .68, -6, .16, 5.2, .16); b(R, W.r, .95, 5.2, -6, 1.8, .6, .08); b(R, '#ffffff', .95, 4.6, -6, 1.8, .6, .08); halang(0, -6, 2.2, 2.2);
  for (const [x, z] of [[-9.6, -7.6], [-9.6, -3.4], [9.8, -7.6], [9.8, -3.2], [-9.8, 4], [-9.8, 8], [9.8, 4], [9.8, 8]]) rindang(x, z, 1.1);
}

GM.adegan.peta = () => {
  const R = GM.R(), jalanan = [];
  for (const [id, [x, z, nama, warna, px, pz, lebar]] of Object.entries(KAWASAN)) jalanan.push(GM.geser(x, z, () => {
    const hasil = GM.kawasan[id](), g = grup(id, px, pz, [px, pz + 1], 3, nama);
    for (const i of [-1, 1]) b(g, W.k, i * (lebar / 2 - .2), 0, 0, .2, 1.4, .2); b(g, warna, 0, .9, 0, lebar, 1.5, .3); tulis(g, nama, warna, '#ffffff', 0, 1.65, .16, lebar - .3, 1.3); halang(px, pz, lebar, .4); return hasil;
  }));
  GM.geser(X, Z, alunAlun);
  /* jalan penghubung di antara kawasan atas dan bawah */
  b(R, '#86cb74', 0, -.6, 0, 50, .6, 4); b(R, W.o, 0, -1.6, 0, 50, 1, 4); b(R, trot, 0, 0, 0, 49.9, .05, 3); b(R, jln, 0, .02, 0, 49.9, .06, 2.1);
  for (let i = -24; i < 25; i += 1.6) b(R, '#ffffff', i, .04, 0, .8, .06, .1);
  b(R, trot, -X, 0, -1.7, 3, .05, .7); b(R, jln, -X, .02, -1.5, 2.1, .06, 1.1); for (const x of [-4, 3.9]) b(R, trot, x - X, .01, 1.7, 1.6, .05, .7); b(R, trot, X, .01, 1.8, 1.4, .05, 1.2);
  /* [warna, arah, x awal, baris z, memutari bundaran] */
  const kend = [[W.y, 1, -20, -Z, 1], [W.r, -1, 4, -Z, 1], [W.g, 1, 6, -Z, 1], [W.b, -1, -6, Z], [W.y, 1, 9, Z]].map(([w, arah, x, z, putar]) => { const q = new THREE.Group(); mobil(q, w); q.scale.setScalar(.62); q.rotation.y = arah * KANAN; q.position.set(x, .08, z - arah * .55); R.add(q); GM.padatkan(q); q.userData.jalan = [arah, z, putar]; return q; });
  return {
    batas: [24.5, 21], mulai: [-X + 4, -Z + 11.5, .7], bayang: 36, fok: { x: 1, y: 0, z: 1, l: 61, t: 45 }, cepat: 1,
    wilayah: p => Object.keys(KAWASAN).find(id => Math.abs(p.x - KAWASAN[id][0]) < X && Math.abs(p.z - KAWASAN[id][1]) < 11),
    /* mobil berhenti kalau pemain di jalan di depannya */
    tiap(wk, dt) {
      const p = GM.anda() && GM.anda().g.position; jalanan.forEach(k => k.tiap && k.tiap(wk, dt));
      for (const q of kend) {
        const [s, z, putar] = q.userData.jalan, d = p ? (p.x - q.position.x) * s : 9; if (p && Math.abs(p.z - q.position.z) < .9 && d > 0 && d < 2.6) continue;
        q.position.x += s * dt * 2.2; if (q.position.x * s > 24.2) q.position.x = -24.2 * s;
        const f = putar ? Math.max(0, Math.min(1, (4.6 - Math.abs(q.position.x + X)) / 1.6)) : 0; q.position.z = z - s * (.55 + 2 * f * f * (3 - 2 * f));
      }
    }
  };
};
}
