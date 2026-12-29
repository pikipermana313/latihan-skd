/* Sinkron progres antarperangkat (HP <-> laptop) lewat Supabase.
 * Masuk dengan email + kode dari email (tanpa sandi). Tiap akun hanya bisa
 * membaca/menulis datanya sendiri (dijaga RLS di database).
 * Tanpa akun, aplikasi tetap jalan seperti biasa (data hanya di browser ini). */
(function () {
  'use strict';
  var URL_ = 'https://zzdtqwxtdelfittsdlmc.supabase.co';
  var KEY = 'sb_publishable_Bxl5v0ftr2JkmT-crl8CpA_vAs3P2ZV';   // kunci publik (aman di sisi klien)
  var KEYS = ['skd-history', 'skd-active', 'skd-lat', 'skd-lat-meta', 'skd-hclr', 'skd-cek', 'skd-tgl', 'skd-fokus'];
  var A = window.SKDApp, h = A.h;

  function get(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function put(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  var auth = get('skd-auth', null);          // {at, rt, exp, email, uid}
  var ts = get('skd-sync-ts', {});           // waktu ubah lokal per kunci
  var state = { busy: false, last: get('skd-sync-last', 0), err: '' };

  /* ---------- Permintaan ke Supabase ---------- */
  function req(path, opt) {
    opt = opt || {};
    var hd = { apikey: KEY, 'Content-Type': 'application/json' };
    if (opt.token) hd.Authorization = 'Bearer ' + opt.token;
    if (opt.prefer) hd.Prefer = opt.prefer;
    return fetch(URL_ + path, { method: opt.method || 'GET', headers: hd, body: opt.body ? JSON.stringify(opt.body) : undefined }).then(function (r) {
      return r.text().then(function (t) {
        var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {}
        if (!r.ok) { var e = new Error((j && (j.msg || j.message || j.error_description || j.error)) || ('HTTP ' + r.status)); e.status = r.status; throw e; }
        return j;
      });
    });
  }
  function setAuth(j) {
    auth = { at: j.access_token, rt: j.refresh_token, exp: Date.now() + (j.expires_in || 3600) * 1000, email: j.user ? j.user.email : auth && auth.email, uid: j.user ? j.user.id : auth && auth.uid };
    put('skd-auth', auth);
  }
  function token() {
    if (!auth) return Promise.reject(new Error('Belum masuk'));
    if (Date.now() < auth.exp - 60000) return Promise.resolve(auth.at);
    return req('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: auth.rt } })
      .then(function (j) { setAuth(j); return auth.at; })
      .catch(function (e) { if (e.status === 400 || e.status === 401) { signOutLocal(false); } throw e; });
  }

  /* ---------- Gabung data dua perangkat ---------- */
  function localData() {
    return { v: 1, h: get('skd-history', []), a: get('skd-active', null), l: get('skd-lat', {}), m: get('skd-lat-meta', { days: {} }), c: get('skd-hclr', 0), k: get('skd-cek', {}), t: get('skd-tgl', null), f: get('skd-fokus', null), ta: ts['skd-active'] || 0 };
  }
  function merge(x, y) {
    x = x || {}; y = y || {};
    var c = Math.max(x.c || 0, y.c || 0);
    var byId = {};
    (x.h || []).concat(y.h || []).forEach(function (r) { if (r && r.id && (r.date || 0) > c && !byId[r.id]) byId[r.id] = r; });
    var hist = Object.keys(byId).map(function (k) { return byId[k]; }).sort(function (a, b) { return b.date - a.date; }).slice(0, 60);
    var l = {}, lx = x.l || {}, ly = y.l || {};
    Object.keys(lx).forEach(function (k) { l[k] = lx[k]; });
    Object.keys(ly).forEach(function (k) { if (!l[k] || (ly[k][1] || 0) > (l[k][1] || 0)) l[k] = ly[k]; });
    var days = {}, dx = (x.m && x.m.days) || {}, dy = (y.m && y.m.days) || {};
    Object.keys(dx).concat(Object.keys(dy)).forEach(function (d) { days[d] = Math.max(dx[d] || 0, dy[d] || 0); });
    var ks = Object.keys(days).sort(); while (ks.length > 120) delete days[ks.shift()];
    var k = {}, kx = x.k || {}, ky = y.k || {};       // centang ketercapaian: per jenis, yang terbaru menang
    Object.keys(kx).forEach(function (j) { k[j] = kx[j]; });
    Object.keys(ky).forEach(function (j) { if (!k[j] || (ky[j][1] || 0) > (k[j][1] || 0)) k[j] = ky[j]; });
    var t = x.t || null; if (y.t && (!t || (y.t[1] || 0) > (t[1] || 0))) t = y.t;   // tanggal SKD
    var f = x.f || null; if (y.f && (!f || (y.f[1] || 0) > (f[1] || 0))) f = y.f;   // urutan fokus hari ini
    var useX = (x.ta || 0) >= (y.ta || 0), a = useX ? x.a : y.a;
    if (a && byId[a.id]) a = null;          // sesi itu sudah selesai di perangkat lain
    return { v: 1, h: hist, a: a || null, l: l, m: { days: days }, c: c, k: k, t: t, f: f, ta: Math.max(x.ta || 0, y.ta || 0) };
  }
  function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function applyLocal(d) {
    var before = localData();
    put('skd-history', d.h); put('skd-active', d.a); put('skd-lat', d.l); put('skd-lat-meta', d.m); put('skd-hclr', d.c || 0); put('skd-cek', d.k || {}); put('skd-tgl', d.t || null); put('skd-fokus', d.f || null);
    ts['skd-active'] = d.ta || 0; put('skd-sync-ts', ts);
    var changed = !same(before.h, d.h) || !same(before.a, d.a) || !same(before.l, d.l) || !same(before.m, d.m) || !same(before.k, d.k || {}) || !same(before.t, d.t || null) || !same(before.f, d.f || null);
    if (changed && A.reloadLocal) A.reloadLocal();
    return changed;
  }

  /* ---------- Sinkron: ambil, gabung, simpan lokal, kirim ---------- */
  var pending = null;
  function sync() {
    if (!auth) return Promise.resolve();
    if (state.busy) { return pending; }
    state.busy = true; state.err = ''; paint();
    pending = token().then(function (t) {
      return req('/rest/v1/progress?select=data', { token: t }).then(function (rows) {
        var remote = rows && rows[0] ? rows[0].data : null, mine = localData(), m = merge(mine, remote);
        applyLocal(m);
        if (remote && same(merge(remote, {}), m)) return;      // server sudah sama
        return req('/rest/v1/progress', { method: 'POST', token: t, prefer: 'resolution=merge-duplicates,return=minimal', body: { user_id: auth.uid, data: m, updated_at: new Date().toISOString() } });
      });
    }).then(function () {
      state.last = Date.now(); put('skd-sync-last', state.last);
    }).catch(function (e) {
      state.err = navigator.onLine === false ? 'Offline, akan dikirim saat online' : (e.message || 'Gagal sinkron');
    }).then(function () { state.busy = false; pending = null; paint(); if (again) { again = false; schedule(); } });
    return pending;
  }
  var timer = null, again = false;
  function schedule() { if (!auth) return; if (state.busy) { again = true; return; } clearTimeout(timer); timer = setTimeout(sync, 3000); }
  function changed(k) {
    if (KEYS.indexOf(k) < 0) return;
    if (k === 'skd-active') { ts[k] = Date.now(); put('skd-sync-ts', ts); }
    schedule();
  }

  /* ---------- Masuk / keluar ---------- */
  function wipeLocal() { KEYS.forEach(function (k) { put(k, null); }); ts = {}; put('skd-sync-ts', null); put('skd-sync-last', null); state.last = 0; if (A.reloadLocal) A.reloadLocal(); }
  function signOutLocal(wipe) {
    if (wipe) wipeLocal();
    auth = null; put('skd-auth', null); paint();
  }
  function sendCode(email) {
    var back = encodeURIComponent(location.origin + location.pathname);
    return req('/auth/v1/otp?redirect_to=' + back, { method: 'POST', body: { email: email, create_user: true } });
  }
  function finishLogin(j) {
    var owner = get('skd-owner', null);
    if (owner && j.user && owner !== j.user.id) wipeLocal();   // data lokal milik akun lain: jangan dicampur
    setAuth(j); put('skd-owner', auth.uid);
    return sync();
  }
  function verify(email, code) {
    return req('/auth/v1/verify', { method: 'POST', body: { type: 'email', email: email, token: code } }).then(finishLogin);
  }
  /* Masuk lewat tautan di email: Supabase mengarahkan kembali ke situs dengan #access_token=... */
  function fromLink() {
    var hs = location.hash;
    if (hs.indexOf('access_token=') < 0 && hs.indexOf('error_description=') < 0) return;
    var p = new URLSearchParams(hs.replace(/^#\/?/, ''));
    window.history.replaceState(null, '', location.pathname + location.search + '#/');
    if (!p.get('access_token')) { setTimeout(function () { A.toast('Tautan masuk sudah tidak berlaku. Minta tautan baru.'); }, 300); return; }
    var j = { access_token: p.get('access_token'), refresh_token: p.get('refresh_token'), expires_in: +p.get('expires_in') || 3600 };
    req('/auth/v1/user', { token: j.access_token }).then(function (u) { j.user = u; return finishLogin(j); })
      .then(function () { A.toast('Masuk sebagai ' + auth.email + '. Progres disinkronkan.'); })
      .catch(function (e) { A.toast('Gagal masuk: ' + e.message); });
  }
  function signOut() {
    var t = auth && auth.at;
    sync().then(function () { if (t) return req('/auth/v1/logout', { method: 'POST', token: t }).catch(function () {}); })
      .then(function () { signOutLocal(true); put('skd-owner', null); A.toast('Sudah keluar. Progres aman tersimpan di akun.'); });
  }

  /* ---------- Tampilan ---------- */
  function fmtAgo(t) { if (!t) return 'belum pernah'; var s = Math.round((Date.now() - t) / 1000); return s < 60 ? 'baru saja' : s < 3600 ? Math.round(s / 60) + ' menit lalu' : s < 86400 ? Math.round(s / 3600) + ' jam lalu' : new Date(t).toLocaleString('id-ID'); }
  function paint() {
    var b = document.getElementById('acctBtn'); if (!b) return;
    b.classList.toggle('on', !!auth); b.classList.toggle('err', !!(auth && state.err));
    b.title = auth ? 'Akun: ' + auth.email + (state.err ? ' (' + state.err + ')' : '') : 'Masuk untuk sinkron HP & laptop';
    var s = document.getElementById('acctStat');
    if (s) s.innerHTML = state.busy ? 'Menyinkronkan…' : state.err ? '<span style="color:var(--bad)">' + h(state.err) + '</span>' : 'Terakhir sinkron: ' + fmtAgo(state.last);
  }
  var inp = 'class="masuk-in"';
  function kepala(judul, ket) { return '<div class="masuk-kepala"><img src="assets/icons/ikon.svg" alt=""><div><h3>' + judul + '</h3><p>' + ket + '</p></div></div>'; }
  function openAccount() {
    if (auth) {
      A.modal(kepala('Akun & sinkron', 'Progres sama di HP dan laptop') + '<p>Masuk sebagai <b>' + h(auth.email) + '</b>.</p><p class="small muted" id="acctStat"></p>' +
        '<p class="small muted">Progres latihan, riwayat try out, dan sesi yang belum selesai otomatis sama di semua perangkat yang masuk dengan email ini.</p>' +
        '<div class="btn-row" style="justify-content:flex-end"><button class="btn danger" data-out>Keluar</button><button class="btn" data-x>Tutup</button><button class="btn primary" data-sync>Sinkron sekarang</button></div>', function (b) {
          b.querySelector('[data-x]').onclick = A.closeModal;
          b.querySelector('[data-sync]').onclick = function () { sync(); };
          b.querySelector('[data-out]').onclick = function () { A.confirmBox('Keluar dari akun?', 'Progres tetap tersimpan di akun. Data di browser ini dihapus agar tidak terlihat orang lain yang memakai perangkat ini.', 'Keluar', signOut, true); };
          paint();
        });
      return;
    }
    stepEmail('');
  }
  function stepEmail(val, msg) {
    A.modal(kepala('Masuk untuk sinkron', 'Progres sama di HP dan laptop') + '<p class="small muted">Masukkan email. Kami kirim email berisi tautan masuk, tanpa kata sandi. Progres di perangkat ini akan ikut tersimpan ke akunmu.</p>' +
      '<form data-f><input type="email" required autocomplete="email" placeholder="nama@email.com" ' + inp + ' value="' + h(val) + '">' +
      '<p class="small" style="color:var(--bad);min-height:1.2em" data-m>' + h(msg || '') + '</p>' +
      '<div class="btn-row" style="justify-content:flex-end"><button type="button" class="btn" data-x>Batal</button><button class="btn primary" data-go>Kirim kode</button></div></form>', function (b) {
        var f = b.querySelector('[data-f]'), i = f.querySelector('input'), go = b.querySelector('[data-go]');
        b.querySelector('[data-x]').onclick = A.closeModal; setTimeout(function () { i.focus(); }, 50);
        f.onsubmit = function (e) {
          e.preventDefault(); var em = i.value.trim().toLowerCase(); go.disabled = true; go.textContent = 'Mengirim…';
          sendCode(em).then(function () { stepCode(em); }).catch(function (er) {
            go.disabled = false; go.textContent = 'Kirim kode';
            b.querySelector('[data-m]').textContent = er.status === 429 ? 'Terlalu sering meminta kode. Coba lagi beberapa menit lagi.' : 'Gagal mengirim kode: ' + er.message;
          });
        };
      });
  }
  function stepCode(email) {
    A.modal(kepala('Cek email', 'Tinggal satu langkah lagi') + '<p class="small muted">Email masuk dikirim ke <b>' + h(email) + '</b> (cek juga folder Spam). Buka email itu <b>di perangkat ini</b> lalu klik tautan masuknya. Jika email berisi kode angka, ketik di bawah.</p>' +
      '<form data-f><input inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="Kode dari email" ' + inp + '>' +
      '<p class="small" style="color:var(--bad);min-height:1.2em" data-m></p>' +
      '<div class="btn-row" style="justify-content:flex-end"><button type="button" class="btn" data-back>Ganti email</button><button class="btn primary" data-go>Masuk</button></div></form>', function (b) {
        var f = b.querySelector('[data-f]'), i = f.querySelector('input'), go = b.querySelector('[data-go]');
        i.classList.add('kode');
        b.querySelector('[data-back]').onclick = function () { stepEmail(email); }; setTimeout(function () { i.focus(); }, 50);
        f.onsubmit = function (e) {
          e.preventDefault(); var c = i.value.replace(/\D/g, ''); if (c.length < 6) { b.querySelector('[data-m]').textContent = 'Kode minimal 6 angka.'; return; }
          go.disabled = true; go.textContent = 'Memeriksa…';
          verify(email, c).then(function () { A.closeModal(); A.toast('Masuk. Progres disinkronkan.'); }).catch(function (er) {
            go.disabled = false; go.textContent = 'Masuk';
            b.querySelector('[data-m]').textContent = er.status === 403 || er.status === 400 ? 'Kode salah atau kedaluwarsa.' : 'Gagal: ' + er.message;
          });
        };
      });
  }

  /* ---------- Pasang ---------- */
  var btn = document.createElement('button');
  btn.className = 'icon-btn acct-btn'; btn.id = 'acctBtn'; btn.setAttribute('aria-label', 'Akun dan sinkron'); btn.innerHTML = window.SKDGambar.ic('orang');
  var theme = document.getElementById('themeBtn'); theme.parentNode.insertBefore(btn, theme);
  btn.onclick = openAccount;
  fromLink();
  window.SKDSync = { changed: changed, sync: sync, open: openAccount, signedIn: function () { return !!auth; } };
  paint();
  if (auth) sync();
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && auth && Date.now() - state.last > 15000) sync(); });
  window.addEventListener('online', function () { if (auth) sync(); });
})();
