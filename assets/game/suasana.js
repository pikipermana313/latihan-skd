/* Suasana game: bunyi, percikan, langit berawan, air, dan gerak bicara. Dipanggil dari mesin.js lewat GM.
 * Semua bunyi dibuat langsung oleh peramban (tanpa berkas suara) dan bisa dimatikan lewat tombol di bilah atas.
 */
{
const { $, b, W, sc, diam, angin, padatkan } = GM;
/* ---------- Bunyi ---------- */
let AC = null, suara = true; try { suara = localStorage.getItem('skd-game-suara') !== '0'; } catch (e) {}
const nada = (f, mulai, lama, keras = .08, bentuk = 'triangle', ke) => {
  const t = AC.currentTime + mulai, o = AC.createOscillator(), g = AC.createGain(); o.type = bentuk; o.frequency.setValueAtTime(f, t); if (ke) o.frequency.exponentialRampToValueAtTime(ke, t + lama);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(keras, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + lama); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + lama + .02);
};
const SKALA = [262, 294, 330, 392, 440, 523, 587, 659];
const BUNYI = {
  klik: () => nada(520, 0, .06, .035, 'sine', 700),
  benar: () => [523, 659, 784].forEach((f, i) => nada(f, i * .08, .22)),
  salah: () => { nada(220, 0, .22, .07, 'triangle', 150); nada(165, .12, .28, .06, 'triangle', 110); },
  nada: i => nada(SKALA[(i || 0) % 8], 0, .3, .09),
  kartu: () => [784, 988, 1175, 1568].forEach((f, i) => nada(f, i * .06, .3, .05, 'sine')),
  menang: () => [392, 523, 659, 784, 1047].forEach((f, i) => { nada(f, i * .13, .4); nada(f / 2, i * .13, .4, .04, 'sine'); }),
  waktu: () => { nada(180, 0, .7, .06, 'sine', 900); nada(270, .1, .7, .04, 'sine', 1200); },
  rana: () => { nada(1800, 0, .03, .04, 'square'); nada(900, .07, .04, .04, 'square'); }
};
GM.bunyi = (n, i) => { if (!suara || document.hidden) return; try { AC = AC || new (window.AudioContext || webkitAudioContext)(); if (AC.state === 'suspended') { AC.resume(); if (!navigator.userActivation || !navigator.userActivation.hasBeenActive) return; } BUNYI[n](i); } catch (e) {} };
const tb = $('suara'), rupa = () => { tb.className = suara ? '' : 'mati'; tb.setAttribute('aria-pressed', suara); tb.setAttribute('aria-label', suara ? 'Matikan suara' : 'Nyalakan suara'); };
tb.onclick = () => { suara = !suara; try { localStorage.setItem('skd-game-suara', suara ? '1' : '0'); } catch (e) {} rupa(); GM.bunyi('klik'); }; rupa();

/* ---------- Percikan: satu kumpulan balok kecil yang dipakai bergantian ---------- */
const N = 140, butir = [], im = new THREE.InstancedMesh(new THREE.BoxGeometry(.13, .13, .13), new THREE.MeshBasicMaterial(), N), O = new THREE.Object3D(), WARNA = [W.r, W.y, W.g, W.b, '#ffffff', W.a].map(w => new THREE.Color(w)), DEBU = new THREE.Color('#e9dcc2');
im.frustumCulled = false; O.scale.setScalar(0); O.updateMatrix(); for (let i = 0; i < N; i++) { im.setMatrixAt(i, O.matrix); im.setColorAt(i, DEBU); butir.push({ umur: 0 }); } sc.add(im); let giliran = 0;
function lontar(x, y, z, vx, vy, vz, umur, warna, besar = 1, berat = 9) { const i = giliran++ % N; butir[i] = { x, y, z, vx, vy, vz, umur, penuh: umur, besar, berat, p: Math.random() * 6 }; im.setColorAt(i, warna); im.instanceColor.needsUpdate = true; }
GM.percik = (p, n = 26) => { if (diam) return; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 1 + Math.random() * 2.6; lontar(p.x, 2, p.z, Math.cos(a) * v, 3.5 + Math.random() * 3.5, Math.sin(a) * v, 1 + Math.random() * .7, WARNA[i % 6]); } };

/* ---------- Awan dan burung di sekeliling ruangan ---------- */
let udara = [], sisaDebu = 0, air = null;
GM.hiasUdara = info => {
  udara = []; if (info.geser || info.cepat || info.tanpaAwan) return; const w = info.awan || '#ffffff';
  [[-11, 4.4, -11, 1.1], [-15, 2.5, -4, .9], [-3.5, 3.6, -14, 1], [6, 1, -13, .8], [-13, -4, 6, 1], [9, -7, 7, 1.1], [2, -7, 11, .9]].forEach(([x, y, z, s], i) => {
    const g = new THREE.Group(); for (const [a, c, u, t] of [[0, 0, 2.6, .9], [1.3, .1, 1.5, .7], [-1.3, .05, 1.6, .6], [.2, .5, 1.5, .8]]) b(g, w, a * s, c * s, 0, u * s, t * s, 1.3 * s).castShadow = false;
    g.position.set(x, y, z); GM.R().add(g); padatkan(g); g.children.forEach(m => { m.castShadow = m.receiveShadow = false; }); udara.push({ g, x, y, f: i * 1.7 });
  });
};
/* permukaan air bergelombang */
GM.air = u => {
  const c = GM.kanvas(128, 128, g => { g.fillStyle = '#3fb2df'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#58c0e6'; for (const [x, y, a] of [[8, 14, 30], [70, 30, 40], [28, 58, 26], [92, 74, 28], [12, 96, 44], [66, 112, 30]]) g.fillRect(x, y, a, 3); g.fillStyle = '#b4e8f6'; for (const [x, y] of [[20, 17], [84, 33], [100, 77], [30, 99]]) g.fillRect(x, y, 10, 2); });
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(u / 9, u / 9); t.anisotropy = 4; const m = new THREE.Mesh(new THREE.PlaneGeometry(u, u), new THREE.MeshBasicMaterial({ map: t })); m.rotation.x = -Math.PI / 2; m.position.y = -1.2; GM.R().add(m); air = t; return m;
};
GM.suasana = (wk, dt) => {
  if (diam) return; for (const q of udara) { q.g.position.x = q.x + Math.sin(wk * .07 + q.f) * 2.2; q.g.position.y = q.y + Math.sin(wk * .4 + q.f) * .15; }
  if (air) { air.offset.x = wk * .012; air.offset.y = Math.sin(wk * .25) * .03; }
  const p = GM.anda(); if (p && p.jalan && !GM.ringan && (sisaDebu -= dt) < 0) { sisaDebu = .11; lontar(p.g.position.x, .08, p.g.position.z, (Math.random() - .5) * .8, .6, (Math.random() - .5) * .8, .45, DEBU, .9, 1); }
  let ada = 0; butir.forEach((q, i) => { if (q.umur <= 0) return; ada = 1; q.umur -= dt; q.vy -= q.berat * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.y < .07) { q.y = .07; q.vy *= -.35; q.vx *= .7; q.vz *= .7; } O.position.set(q.x, q.y, q.z); O.rotation.set(q.p + wk * 5, q.p + wk * 4, 0); O.scale.setScalar(q.umur <= 0 ? 0 : q.besar * Math.min(1, q.umur / q.penuh * 2.5)); O.updateMatrix(); im.setMatrixAt(i, O.matrix); });
  if (ada) im.instanceMatrix.needsUpdate = true;
};
/* tokoh yang berbicara di panel ikut menggerakkan mulut, tangan, dan potretnya */
let potret = 0;
GM.saatPanel = ({ siapa, mood, gambar, html }) => {
  clearInterval(potret); const el = $('isi'); if (!diam) { el.classList.remove('masuk'); void el.offsetWidth; el.classList.add('masuk'); }
  const lama = Math.min(4, Math.max(1, html.replace(/<[^>]+>/g, '').length / 28)), o = gambar ? GM.pemandu() : GM.cariTokoh(siapa); if (o && (gambar || siapa !== 'anda')) o.bicara = lama;
  if (gambar || diam) return; const g = $('wajah').getContext('2d'), habis = performance.now() + lama * 1000; let i = 0;
  potret = setInterval(() => { i++; const bk = siapa !== 'anda' && performance.now() < habis && i % 2; GM.wajah(g, GM.ORANG[siapa], mood, i % 22 === 0, bk); }, 150);
};
}
