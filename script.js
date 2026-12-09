/* Balé BTN Redesign: prototipe demo. Semua data fiktif. Tidak terhubung ke sistem BTN.
   localStorage hanya menyimpan preferensi dan data contoh. Kata sandi, PIN, dan OTP tidak disimpan. */
'use strict';
(function () {
  var KEY = 'bale_demo_v4';
  var DAY = 864e5;
  var MAIN = ['home', 'rekening', 'transfer', 'qris', 'profil'];
  var DEMO_PIN = '123456';
  var DEMO_PW = 'bale123';

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rp(n) { return 'Rp ' + Math.round(n).toLocaleString('id-ID'); }
  function num(s) { return Number(String(s == null ? '' : s).replace(/\D/g, '')) || 0; }
  function pad(n, w) { n = String(n); while (n.length < (w || 2)) n = '0' + n; return n; }
  var BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  function fmtD(iso) { var d = new Date(iso); return d.getDate() + ' ' + BULAN[d.getMonth()] + ' ' + d.getFullYear(); }
  function fmtT(iso) { var d = new Date(iso); return pad(d.getHours()) + '.' + pad(d.getMinutes()); }
  function fmtDT(iso) { return fmtD(iso) + ', ' + fmtT(iso); }
  function isoDay(iso) { var d = new Date(iso); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function refGen() { return 'BTN' + String(Date.now()).slice(-8) + pad(Math.floor(Math.random() * 1000), 3); }

  /* ---------- ikon SVG ---------- */
  var P = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
    wallet: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18"/><circle cx="16.5" cy="14.5" r="1"/>',
    send: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
    qr: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h3M20 17v4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    bell: '<path d="M6 9a6 6 0 0 1 12 0c0 6 3 7 3 8H3c0-1 3-2 3-8z"/><path d="M10 21h4"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7"/><path d="M12 17v.01"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeoff: '<path d="M3 3l18 18"/><path d="M10.6 6.1A9.6 9.6 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.5 6.6A17 17 0 0 0 2 12s4 7 10 7a9.5 9.5 0 0 0 4-.9"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    bill: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    history: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 12v.01"/>',
    check: '<path d="M5 13l4 4L19 7"/>',
    alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.01"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.6l6.8-4.2M8.6 13.4l6.8 4.2"/>',
    chev: '<path d="M9 5l7 7-7 7"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
    file: '<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h6M9 17h6"/>',
    camera: '<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',
    close: '<path d="M5 5l14 14M19 5L5 19"/>',
    inn: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    out: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    chat: '<path d="M4 4h16v12H8l-4 4z"/>',
    calc: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h2M14 11h2M8 15h2M14 15h2M8 19h2M14 19h2"/>',
    logout: '<path d="M9 4H4v16h5M16 8l4 4-4 4M20 12H9"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    gear: '<path d="M4 6h9M19 6h1M4 12h3M13 12h7M4 18h11M19 18h1"/><circle cx="16" cy="6" r="2.2"/><circle cx="10" cy="12" r="2.2"/><circle cx="17" cy="18" r="2.2"/>'
  };
  function ic(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (P[n] || '') + '</svg>'; }

  /* ---------- data dan state ---------- */
  var CAT = { transfer: 'Transfer', qris: 'QRIS', topup: 'Top up', tagihan: 'Tagihan', gaji: 'Gaji', usaha: 'Hasil proyek', bonus: 'Bonus', bunga: 'Bunga', tabungan: 'Tabungan', lain: 'Lainnya' };
  var ST = { ok: 'Berhasil', proc: 'Sedang diproses', fail: 'Belum berhasil' };

  function seedState() {
    var now = Date.now();
    function at(d, h, m) { var t = new Date(now - d * DAY); t.setHours(h, m, 0, 0); return t.toISOString(); }
    var rows = [
      ['Gaji masuk', 'in', 5000000, 0, 8, 5, 'gaji'],
      ['Transfer ke Ibu', 'out', 500000, 1, 19, 30, 'transfer'],
      ['Pembayaran listrik', 'out', 250000, 2, 10, 12, 'tagihan'],
      ['Top up e-wallet', 'out', 100000, 3, 13, 45, 'topup'],
      ['Transfer masuk', 'in', 750000, 4, 16, 20, 'transfer'],
      ['Belanja QRIS Warung Bu Sari', 'out', 350000, 5, 12, 10, 'qris'],
      ['Transfer masuk hasil proyek', 'in', 2750000, 6, 9, 40, 'usaha'],
      ['Cicilan motor', 'out', 1800000, 7, 8, 30, 'lain'],
      ['Pembayaran internet', 'out', 250000, 8, 20, 5, 'tagihan']
    ];
    var older = [
      ['Gaji masuk', 'in', 5000000, 31, 8, 5, 'gaji'], ['Hasil proyek desain', 'in', 1500000, 33, 11, 20, 'usaha'], ['Bonus kinerja', 'in', 1000000, 36, 14, 0, 'bonus'],
      ['Transfer masuk dari kakak', 'in', 400000, 40, 10, 15, 'transfer'], ['Bunga tabungan', 'in', 12500, 44, 3, 0, 'bunga'],
      ['Cicilan motor', 'out', 1800000, 38, 8, 30, 'lain'], ['Belanja QRIS Minimarket', 'out', 600000, 35, 18, 10, 'qris'], ['Pembayaran listrik', 'out', 250000, 34, 9, 45, 'tagihan'], ['Top up e-wallet', 'out', 200000, 41, 15, 5, 'topup']
    ];
    var oldest = [
      ['Gaji masuk', 'in', 5000000, 62, 8, 5, 'gaji'], ['Hasil proyek desain', 'in', 2200000, 66, 11, 0, 'usaha'], ['Cicilan motor', 'out', 1800000, 68, 8, 30, 'lain'], ['Pembayaran listrik', 'out', 240000, 64, 9, 10, 'tagihan'], ['Belanja QRIS Pasar', 'out', 520000, 70, 17, 20, 'qris'],
      ['Gaji masuk', 'in', 5000000, 93, 8, 5, 'gaji'], ['Bonus akhir tahun', 'in', 1500000, 97, 14, 0, 'bonus'], ['Cicilan motor', 'out', 1800000, 98, 8, 30, 'lain'], ['Transfer ke Ibu', 'out', 700000, 95, 19, 0, 'transfer'],
      ['Gaji masuk', 'in', 5000000, 124, 8, 5, 'gaji'], ['Cicilan motor', 'out', 1800000, 128, 8, 30, 'lain'], ['Top up e-wallet', 'out', 300000, 126, 13, 0, 'topup'], ['Hasil proyek desain', 'in', 900000, 130, 10, 0, 'usaha'],
      ['Gaji masuk', 'in', 5000000, 154, 8, 5, 'gaji'], ['Cicilan motor', 'out', 1800000, 158, 8, 30, 'lain'], ['Pembayaran internet', 'out', 250000, 156, 20, 5, 'tagihan']
    ];
    rows = rows.concat(older).concat(oldest);
    var tx = rows.map(function (r, i) {
      return { id: 't' + (i + 1), desc: r[0], type: r[1], amount: r[2], date: at(r[3], r[4], r[5]), status: 'ok', ref: 'BTN' + (24071000 + i * 7311) + pad(i * 37, 3), cat: r[6], deducted: r[2] };
    });
    return {
      v: 2, balance: 12500000, tx: tx,
      goals: [{ id: 'g1', name: 'Tabungan Liburan', target: 10000000, current: 6500000, sched: 'monthly', amt: 500000 }],
      sHist: [
        { id: 'h1', goal: 'g1', type: 'in', amount: 1000000, date: at(20, 9, 0) },
        { id: 'h2', goal: 'g1', type: 'in', amount: 500000, date: at(40, 9, 0) }
      ],
      tickets: [], tnum: 1,
      bills: [
        { id: 'b1', type: 'Listrik', name: 'Listrik rumah', cust: '5312 3456 78', amount: 250000, due: isoDay(new Date(now + 5 * DAY).toISOString()), remind: true },
        { id: 'b2', type: 'Internet', name: 'Internet rumah', cust: '1200 4455', amount: 250000, due: isoDay(new Date(now + 9 * DAY).toISOString()), remind: true },
        { id: 'b3', type: 'Air', name: 'Air PDAM', cust: '0098 7766', amount: 85000, due: isoDay(new Date(now + 12 * DAY).toISOString()), remind: false }
      ],
      benef: [
        { id: 'p1', name: 'Ibu Sumiati', bank: 'Bank BTN', acc: '9876543210' },
        { id: 'p2', name: 'Budi Santoso', bank: 'BCA', acc: '1234567890' }
      ],
      simple: false, theme: 'light', fs: 0, hide: false, period: 'month', randPad: false, bio: true,
      notifs: [{ id: 'n1', title: 'Selamat datang di Balé BTN versi baru', text: 'Ini prototipe demo. Semua data fiktif dan tidak ada transaksi nyata.', read: false, date: new Date(now).toISOString() }],
      nset: { trx: true, promo: false, security: true },
      priv: { share: false, ads: false },
      devices: [{ id: 'd1', name: 'Ponsel ini', last: 'Hari ini', cur: true }, { id: 'd2', name: 'Tablet keluarga', last: '3 hari lalu', cur: false }],
      votes: {}, myVotes: {}
    };
  }

  var S;
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) { var o = JSON.parse(raw); if (o && o.v === 2) return o; }
    } catch (e) { /* abaikan */ }
    return seedState();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* abaikan */ } }
  S = load();
  if (!S.favBanks) S.favBanks = [];
  if (!S.recentBanks) S.recentBanks = [];

  var ui = {
    screen: 'onboard', ob: 0, stack: [],
    login: { attempts: 5 },
    otp: { purpose: 'login', channel: 'sms', sent: false, left: 0, timer: null },
    rk: { tab: 'all', range: '30', from: '', to: '', type: 'all', q: '' },
    tf: newTf(), qr: newQr(), tp: newTp(),
    st: { m: '', dir: 'in', sel: -1, bm: -1 }, ly: { q: '' }, hp: { tab: 'menu', pre: null }, bk: { q: '', cat: 'all' }, ib: { q: '' }, cam: null, idle: null, idleWarn: null
  };
  function newTf() { return { step: 0, view: 'home', mode: 'dom', q: '', country: '', swift: '', iacc: '', iname: '', addr: '', cur: '', iamt: 0, ck: false, sref: '', dest: '', bank: '', acc: '', name: '', amount: 0, note: '', sim: 'ok', busy: false, res: null, txid: null }; }
  function newQr() { return { tab: 'scan', phase: 'scan', merchant: null, amount: 0, busy: false, txid: null, hq: '', hr: '30' }; }
  function newTp() { return { tab: 'topup', step: 0, prov: null, number: '', amount: 0, sim: 'ok', busy: false, res: null, bq: '' }; }

  /* ---------- fungsi domain ---------- */
  function sorted() { return S.tx.slice().sort(function (a, b) { return new Date(b.date) - new Date(a.date); }); }
  function sameDay(a, b) { return new Date(a).toDateString() === new Date(b).toDateString(); }
  function inPeriod(t, p) {
    if (p === 'day') return sameDay(t.date, Date.now());
    return new Date(t.date).getTime() >= Date.now() - (p === 'week' ? 7 : 30) * DAY;
  }
  function sums(p) {
    var i = 0, o = 0;
    S.tx.forEach(function (t) { if (t.status === 'fail' || !inPeriod(t, p)) return; if (t.type === 'in') i += t.amount; else o += t.amount; });
    return { i: i, o: o };
  }
  function addNotif(title, text) {
    S.notifs.unshift({ id: 'n' + Date.now() + Math.floor(Math.random() * 99), title: title, text: text, read: false, date: new Date().toISOString() });
    if (S.notifs.length > 30) S.notifs.length = 30;
  }
  function addTx(o) {
    var t = { id: 't' + Date.now() + Math.floor(Math.random() * 99), desc: o.desc, type: o.type, amount: o.amount, date: new Date().toISOString(), status: o.status || 'ok', ref: refGen(), cat: o.cat || 'lain', deducted: o.deducted == null ? o.amount : o.deducted, note: o.note || '' };
    S.tx.unshift(t);
    if (S.nset.trx) addNotif(t.desc, ST[t.status] + ': ' + rp(t.amount) + '. No. referensi ' + t.ref);
    save();
    return t;
  }
  function greetWord() { var h = new Date().getHours(); return h < 11 ? 'pagi' : h < 15 ? 'siang' : h < 18 ? 'sore' : 'malam'; }
  function badge(s) { return '<span class="badge ' + s + '">' + ST[s] + '</span>'; }

  /* ---------- tampilan umum ---------- */
  function txRow(t) {
    var inn = t.type === 'in';
    var sign = t.status === 'fail' ? '' : (inn ? '+' : '-');
    var shown = t.status === 'fail' ? 'Rp 0 terpotong' : sign + rp(t.amount);
    return '<button class="tx" data-act="txDetail" data-id="' + t.id + '"><span class="ic ' + (inn ? 'in' : 'out') + '">' + ic(inn ? 'inn' : 'out') + '</span>' +
      '<span class="mid"><span class="nm">' + esc(t.desc) + '</span><span class="dt">' + fmtDT(t.date) + ' | ' + (inn ? 'Uang masuk' : 'Uang keluar') + '</span>' + badge(t.status) + '</span>' +
      '<span class="am ' + (inn ? 'in' : 'out') + '">' + shown + (t.status === 'fail' ? '<small>Nilai ' + rp(t.amount) + '</small>' : '') + '</span></button>';
  }
  function hint(t) { return '<p class="simple-hint">' + esc(t) + '</p>'; }
  function balText() { return S.hide ? 'Rp ••••••••' : rp(S.balance); }

  /* ---------- modal, toast, dialog ---------- */
  var lastFocus = null, cbOK = null;
  function modal(title, body, cls) {
    var w = document.createElement('div');
    w.className = 'modal-wrap' + (cls ? ' ' + cls : '');
    w.innerHTML = '<div class="backdrop" data-act="closeModal"></div><div class="modal" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><div class="modal-head"><h2>' + esc(title) + '</h2><button class="icon-btn" data-act="closeModal" aria-label="Tutup">' + ic('close') + '</button></div><div class="modal-body">' + body + '</div></div>';
    if (!$('#overlay').children.length) lastFocus = document.activeElement;
    $('#overlay').appendChild(w);
    var f = w.querySelector('input:not([type=hidden]),select,textarea,.modal-body button');
    if (f) { try { f.focus({ preventScroll: true }); } catch (e) { /* abaikan */ } }
    return w;
  }
  function closeModal() {
    var o = $('#overlay'), l = o.lastElementChild;
    if (l) o.removeChild(l);
    if (!o.children.length && lastFocus && document.contains(lastFocus)) { try { lastFocus.focus(); } catch (e) { /* abaikan */ } }
  }
  function closeAllModals() { $('#overlay').innerHTML = ''; }
  function toast(msg) {
    var t = document.createElement('div');
    t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    $('#app').appendChild(t);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 2800);
  }
  function loading(msg) {
    var w = document.createElement('div');
    w.className = 'modal-wrap loading'; w.style.alignItems = 'center'; w.style.justifyContent = 'center';
    w.innerHTML = '<div class="backdrop"></div><div class="modal" style="max-width:300px;border-radius:20px;text-align:center;padding:22px" role="alert"><div class="spinner"></div><p><b>' + esc(msg || 'Memproses...') + '</b></p></div>';
    $('#overlay').appendChild(w);
    return w;
  }
  function unload(w) { if (w && w.parentNode) w.parentNode.removeChild(w); }
  function confirmDlg(title, text, ok, okLabel, danger) {
    cbOK = ok;
    modal(title, '<p>' + text + '</p><div class="actions two"><button class="btn btn-ghost" data-act="closeModal">Batal</button><button class="btn ' + (danger ? 'btn-red' : '') + '" data-act="dlgOK">' + esc(okLabel || 'Ya, lanjutkan') + '</button></div>');
  }
  function info(title, html) { modal(title, html + '<div class="actions"><button class="btn" data-act="closeModal">Mengerti</button></div>'); }

  /* ---------- PIN ---------- */
  var pinSt = null;
  function pinPad(title, cb, desc) {
    pinSt = { val: '', cb: cb, tries: 3 };
    var keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
    var zero = '0';
    if (S.randPad) { var all = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']; for (var i = all.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = all[i]; all[i] = all[j]; all[j] = t; } zero = all.pop(); keys = all; }
    var kp = keys.map(function (k) { return '<button type="button" data-act="pinKey" data-k="' + k + '" aria-label="Angka ' + k + '">' + k + '</button>'; }).join('') +
      '<button type="button" data-act="pinDel" aria-label="Hapus">&#9003;</button><button type="button" data-act="pinKey" data-k="' + zero + '" aria-label="Angka ' + zero + '">' + zero + '</button><button type="button" data-act="closeModal" aria-label="Batal" style="font-size:1rem">Batal</button>';
    modal(title, '<p class="muted">' + esc(desc || 'Masukkan 6 angka PIN Anda.') + '</p><div class="pin-dots" id="pdots" aria-live="polite">' + '<i></i>'.repeat(6) + '</div><div class="msg err" id="perr" role="alert" hidden></div><div class="keypad">' + kp + '</div><p class="demo-note">Demo: PIN contoh ' + DEMO_PIN + '. ' + (S.randPad ? 'Posisi angka diacak (bisa dimatikan di Profil).' : 'Posisi angka tetap.') + '</p>');
  }
  function pinUpdate() {
    $$('#pdots i').forEach(function (d, i) { d.className = i < pinSt.val.length ? 'f' : ''; });
    if (pinSt.val.length === 6) {
      var ok = pinSt.val === DEMO_PIN;
      if (ok) { var cb = pinSt.cb; pinSt = null; closeModal(); cb(); }
      else {
        pinSt.tries--; pinSt.val = '';
        var e = $('#perr'); e.hidden = false;
        e.textContent = pinSt.tries > 0 ? 'PIN tidak sesuai. Sisa percobaan: ' + pinSt.tries + '.' : 'Percobaan habis. Tutup lalu coba lagi nanti atau gunakan Pemulihan akun.';
        $$('#pdots i').forEach(function (d) { d.className = ''; });
        if (pinSt.tries <= 0) { $$('.keypad button').forEach(function (b) { b.disabled = true; }); }
      }
    }
  }

  /* ---------- kamera ---------- */
  function stopCam() { if (ui.cam) { try { ui.cam.getTracks().forEach(function (t) { t.stop(); }); } catch (e) { /* abaikan */ } ui.cam = null; } }

  /* ---------- QR contoh ---------- */
  function seeded(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; }; }
  function drawQR(cv, seed) {
    var N = 29, px = 8, ctx = cv.getContext('2d'), r = seeded(seed);
    cv.width = cv.height = N * px;
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = '#0B2D69';
    function finder(x, y) { for (var i = 0; i < 7; i++) for (var j = 0; j < 7; j++) { var edge = i === 0 || j === 0 || i === 6 || j === 6; var core = i >= 2 && i <= 4 && j >= 2 && j <= 4; if (edge || core) ctx.fillRect((x + i) * px, (y + j) * px, px, px); } }
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var inF = (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9);
      if (!inF && r() > 0.52) ctx.fillRect(x * px, y * px, px, px);
    }
    finder(0, 0); finder(N - 7, 0); finder(0, N - 7);
  }

  /* ---------- layar ---------- */
  var SCREENS = {};
  var AFTER = {};
  function themeBtn() { var d = S.theme === 'dark'; return '<button class="icon-btn theme-btn" data-act="theme" aria-label="' + (d ? 'Ganti ke mode pagi' : 'Ganti ke mode malam') + '" title="' + (d ? 'Mode pagi' : 'Mode malam') + '">' + ic(d ? 'sun' : 'moon') + '</button>'; }
  function isAuth(n) { return n === 'login' || n === 'otp' || n === 'onboard'; }


  /* ---------- onboarding ---------- */
  var FF = 'font-family="Poppins,Arial,sans-serif"';
  var ART = [
    '<svg viewBox="0 0 320 240" role="img" aria-label="Ilustrasi dompet digital dengan kartu dan koin"><circle cx="160" cy="124" r="104" fill="#E7ECF5"/>' +
    '<g transform="rotate(-9 160 100)"><rect x="82" y="52" width="150" height="96" rx="16" fill="#fff" stroke="#0B2D69" stroke-width="3"/><rect x="98" y="72" width="54" height="9" rx="4.5" fill="#E31E24"/><rect x="98" y="92" width="90" height="7" rx="3.5" fill="#9FB0CF"/><rect x="98" y="108" width="64" height="7" rx="3.5" fill="#9FB0CF"/></g>' +
    '<rect x="64" y="104" width="190" height="104" rx="24" fill="#0B2D69"/><rect x="198" y="136" width="64" height="40" rx="16" fill="#fff"/><circle cx="220" cy="156" r="7" fill="#E31E24"/>' +
    '<circle cx="62" cy="66" r="21" fill="#fff" stroke="#0B2D69" stroke-width="3"/><text x="62" y="72" text-anchor="middle" font-size="16" font-weight="700" fill="#0B2D69" ' + FF + '>Rp</text>' +
    '<g transform="translate(246 40)"><rect width="46" height="46" rx="12" fill="#fff" stroke="#0B2D69" stroke-width="3"/><rect x="9" y="9" width="10" height="10" fill="#0B2D69"/><rect x="27" y="9" width="10" height="10" fill="#0B2D69"/><rect x="9" y="27" width="10" height="10" fill="#0B2D69"/><rect x="27" y="27" width="5" height="5" fill="#E31E24"/><rect x="33" y="33" width="4" height="4" fill="#0B2D69"/></g>' +
    '<circle cx="48" cy="170" r="7" fill="#E31E24"/><circle cx="276" cy="196" r="5" fill="#0B2D69"/></svg>',
    '<svg viewBox="0 0 320 240" role="img" aria-label="Ilustrasi grafik uang masuk dan keluar"><circle cx="160" cy="124" r="104" fill="#E7ECF5"/>' +
    '<rect x="48" y="44" width="224" height="156" rx="24" fill="#fff" stroke="#0B2D69" stroke-width="3"/>' +
    '<rect x="76" y="126" width="16" height="48" rx="6" fill="#0B2D69"/><rect x="96" y="146" width="16" height="28" rx="6" fill="#E31E24"/>' +
    '<rect x="132" y="102" width="16" height="72" rx="6" fill="#0B2D69"/><rect x="152" y="132" width="16" height="42" rx="6" fill="#E31E24"/>' +
    '<rect x="188" y="116" width="16" height="58" rx="6" fill="#0B2D69"/><rect x="208" y="110" width="16" height="64" rx="6" fill="#E31E24"/>' +
    '<rect x="232" y="84" width="16" height="90" rx="6" fill="#0B2D69"/><rect x="62" y="176" width="190" height="3" rx="1.5" fill="#9FB0CF"/>' +
    '<rect x="70" y="62" width="70" height="9" rx="4.5" fill="#9FB0CF"/>' +
    '<g transform="translate(236 26)"><circle cx="24" cy="24" r="24" fill="#0B2D69"/><path d="M24 14v20M16 27l8 8 8-8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>' +
    '<g transform="translate(34 164)"><circle cx="24" cy="24" r="24" fill="#E31E24"/><path d="M24 34V14M16 21l8-8 8 8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></svg>',
    '<svg viewBox="0 0 320 240" role="img" aria-label="Ilustrasi struk transaksi dengan tanda berhasil"><circle cx="160" cy="124" r="104" fill="#E7ECF5"/>' +
    '<path d="M96 34h128a12 12 0 0 1 12 12v156l-16-10-16 10-16-10-16 10-16-10-16 10-16-10-16 10V46a12 12 0 0 1 12-12z" fill="#fff" stroke="#0B2D69" stroke-width="3" stroke-linejoin="round"/>' +
    '<rect x="112" y="62" width="64" height="9" rx="4.5" fill="#0B2D69"/><rect x="112" y="86" width="96" height="7" rx="3.5" fill="#9FB0CF"/><rect x="112" y="104" width="76" height="7" rx="3.5" fill="#9FB0CF"/>' +
    '<rect x="112" y="128" width="96" height="30" rx="12" fill="#E7ECF5"/><circle cx="127" cy="143" r="6" fill="#E31E24"/><rect x="140" y="140" width="52" height="7" rx="3.5" fill="#0B2D69"/>' +
    '<g transform="translate(206 28)"><circle cx="26" cy="26" r="26" fill="#0B2D69" stroke="#fff" stroke-width="4"/><path d="M14 27l8 8 16-16" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>' +
    '<circle cx="62" cy="86" r="7" fill="#E31E24"/><circle cx="268" cy="176" r="6" fill="#0B2D69"/></svg>'
  ];
  var OB = [
    ['Kelola rekening dengan mudah.', 'Perbankan Lebih Mudah, Semua dalam Satu Genggaman.', 'Kelola saldo, transaksi, pembayaran, dan tabungan Anda dengan lebih sederhana.'],
    ['Pantau uang masuk dan keluar.', 'Lihat arus uang Anda dengan jelas.', 'Saldo, uang masuk, uang keluar, dan statistik bulanan ada di satu tempat.'],
    ['Transaksi lebih praktis dan transparan.', 'Biaya dan status selalu terlihat.', 'Biaya admin tampil sebelum Anda konfirmasi, lalu status transaksi bisa dipantau.']
  ];
  SCREENS.onboard = function () {
    var slides = OB.map(function (o, i) {
      return '<article class="ob-slide" aria-hidden="' + (i !== ui.ob) + '"><div class="ob-art">' + ART[i] + '</div><p class="kicker">' + o[0] + '</p><h1>' + o[1] + '</h1><p class="sub">' + o[2] + '</p></article>';
    }).join('');
    return '<section class="ob" aria-label="Pengenalan Balé BTN"><div class="ob-top"><span class="logo-mini" title="Logo placeholder">BALÉ BTN</span>' + themeBtn() + '</div>' +
      '<div class="ob-view"><div class="ob-track" id="obTrack">' + slides + '</div></div>' +
      '<div class="ob-dots" aria-hidden="true">' + OB.map(function (o, i) { return '<i class="' + (i === ui.ob ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
      '<div class="ob-foot"><button class="link" id="obSkip" data-act="obSkip">Lewati</button><button class="btn" id="obNext" data-act="obNext"></button></div></section>';
  };
  function obGo(n) {
    n = Math.max(0, Math.min(OB.length - 1, n)); ui.ob = n;
    var t = $('#obTrack'); if (t) t.style.transform = 'translateX(-' + (n * 100) + '%)';
    $$('.ob-dots i').forEach(function (d, i) { d.className = i === n ? 'on' : ''; });
    $$('.ob-slide').forEach(function (a, i) { a.setAttribute('aria-hidden', i !== n); });
    var last = n === OB.length - 1, nx = $('#obNext'), sk = $('#obSkip');
    if (nx) { nx.innerHTML = (last ? 'Mulai Sekarang' : 'Lanjut') + ic('chev'); nx.classList.toggle('wide', last); }
    if (sk) sk.hidden = last;
  }
  AFTER.onboard = function () { obGo(ui.ob); };
  (function () {
    var x0 = null;
    document.addEventListener('touchstart', function (e) { x0 = e.target.closest('.ob-view') ? e.touches[0].clientX : null; }, { passive: true });
    document.addEventListener('touchend', function (e) {
      if (x0 === null || ui.screen !== 'onboard') return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) obGo(ui.ob + (dx < 0 ? 1 : -1));
    }, { passive: true });
  })();

  SCREENS.login = function () {
    return '<div class="auth login"><div class="auth-hero"><div class="row between" style="align-items:flex-start"><div class="logo-ph">BALÉ BTN<small>Logo placeholder, bukan logo resmi</small></div>' + themeBtn() + '</div>' +
      '<h1>Selamat datang kembali</h1><p>Masuk dengan mudah dan aman untuk mengelola keuangan Anda.</p></div><div class="auth-body">' +
      '<form data-form="login" novalidate class="stack card login-card">' +
      '<div class="field"><label for="lid">ID pengguna</label><input id="lid" name="id" autocomplete="off" inputmode="text"></div>' +
      '<div class="field"><label for="lpw">Kata sandi atau PIN</label><div class="pw"><input id="lpw" name="pw" type="password" autocomplete="off"><button type="button" class="icon-btn" data-act="togglePw" aria-label="Tampilkan kata sandi" style="color:var(--navy)">' + ic('eye') + '</button></div></div>' +
      '<div id="lerr" class="msg err" role="alert" hidden></div>' +
      '<p class="muted small" id="lleft">Sisa percobaan masuk: ' + ui.login.attempts + ' dari 5</p>' +
      '<button class="btn btn-block" type="submit">Masuk</button></form>' +
      '<button class="btn btn-ghost btn-block" data-act="bioLogin">' + ic('shield') + 'Masuk dengan sidik jari atau wajah</button>' +
      '<div class="row between"><button class="link" data-act="forgot">Lupa kata sandi</button><button class="link" data-act="loginHelp">Bantuan</button></div>' +
      '<p class="demo-note">Demo: ID bebas (minimal 6 karakter). Kata sandi: ' + DEMO_PW + '. Tidak ada data yang disimpan.</p></div></div>';
  };

  var CH = [['sms', 'SMS', '0812 **** 3456'], ['wa', 'WhatsApp', '0812 **** 3456'], ['email', 'Email', 'bu****@mail.com']];
  SCREENS.otp = function () {
    var o = ui.otp, cur = CH.filter(function (c) { return c[0] === o.channel; })[0];
    var radios = CH.map(function (c) { return '<label class="' + (c[0] === o.channel ? 'on' : '') + '"><input type="radio" name="otpch" value="' + c[0] + '" data-in="otpch" ' + (c[0] === o.channel ? 'checked' : '') + (o.sent ? ' disabled' : '') + '><span><b>' + c[1] + '</b><br><span class="muted small">' + c[2] + '</span></span></label>'; }).join('');
    var body = o.sent ?
      '<div class="msg info">Kode dikirim melalui ' + cur[1] + ' ke ' + cur[2] + '. Demo: tidak ada kode yang benar-benar dikirim, masukkan 6 angka apa saja.</div>' +
      '<form data-form="otp" novalidate class="stack"><div class="field"><label for="otpc">Masukkan 6 angka kode</label><input id="otpc" name="code" inputmode="numeric" maxlength="6" autocomplete="off"></div><div id="oerr" class="msg err" role="alert" hidden></div>' +
      '<p id="cd" class="muted">Kirim ulang dalam ' + o.left + ' detik</p><button class="btn btn-block" type="submit">Verifikasi</button></form>' +
      '<button class="btn btn-ghost btn-block" id="resend" data-act="otpSend" ' + (o.left > 0 ? 'disabled' : '') + '>Kirim ulang kode</button>' :
      '<button class="btn btn-block" data-act="otpSend">Kirim kode</button>';
    return '<div class="auth"><button class="link" data-act="otpBack" style="justify-self:start">' + ic('back').replace('<svg', '<svg width="20" height="20"') + ' Kembali</button><h1>Verifikasi keamanan</h1>' +
      '<p class="muted">' + (o.purpose === 'recovery' ? 'Pemulihan akun: pilih tempat kode dikirim.' : 'Perangkat ini perlu diverifikasi. Pilih tempat kode dikirim.') + '</p>' +
      '<fieldset class="chan"><legend class="sr">Saluran pengiriman kode</legend>' + radios + '</fieldset>' + body +
      '<ol class="muted small" style="margin:0;padding-left:20px"><li>Pilih SMS, WhatsApp, atau email.</li><li>Tekan Kirim kode.</li><li>Masukkan 6 angka yang diterima.</li></ol></div>';
  };

  var PLBL = { day: 'Hari ini', week: 'Minggu ini', month: 'Bulan ini' };
  function sumBox(p) {
    var s = sums(p);
    return '<div class="flow"><button class="box in" data-act="flowGo" data-v="in"><span class="ico">' + ic('inn') + '</span><span class="lbl">UANG MASUK</span><span class="amt">' + (S.hide ? 'Rp ••••' : rp(s.i)) + '</span><span class="cap">' + PLBL[p] + '</span></button>' +
      '<button class="box out" data-act="flowGo" data-v="out"><span class="ico">' + ic('out') + '</span><span class="lbl">UANG KELUAR</span><span class="amt">' + (S.hide ? 'Rp ••••' : rp(s.o)) + '</span><span class="cap">' + PLBL[p] + '</span></button></div>';
  }
  function periodPills() {
    return '<div class="pills" role="group" aria-label="Periode">' + [['day', 'Hari ini'], ['week', 'Minggu ini'], ['month', 'Bulan ini']].map(function (p) { return '<button class="pill ' + (S.period === p[0] ? 'on' : '') + '" data-act="period" data-p="' + p[0] + '" aria-pressed="' + (S.period === p[0]) + '">' + p[1] + '</button>'; }).join('') + '</div>';
  }
  function goalCard(g) {
    var pc = Math.min(100, Math.round(g.current / g.target * 100));
    return '<div class="card"><div class="row between"><h3>' + esc(g.name) + '</h3><b>' + pc + '%</b></div>' +
      '<p class="small muted" style="margin-top:4px">Target ' + rp(g.target) + ' | Terkumpul ' + rp(g.current) + '</p>' +
      '<div class="bar" style="margin:10px 0" role="progressbar" aria-valuenow="' + pc + '" aria-valuemin="0" aria-valuemax="100"><span class="fill" style="width:' + pc + '%"></span></div>';
  }

  function qa(attrs, icon, label, red) { return '<button ' + attrs + '><span class="qi' + (red ? ' red' : '') + '">' + ic(icon) + '</span>' + label + '</button>'; }
  function ringSvg(pc) {
    return '<svg class="ring" viewBox="0 0 42 42" role="img" aria-label="Progres tabungan ' + pc + ' persen"><circle cx="21" cy="21" r="15.9155" fill="none" stroke="#E7ECF5" stroke-width="5"></circle>' +
      '<circle class="rfg" data-v="' + pc + '" cx="21" cy="21" r="15.9155" fill="none" stroke="#0B2D69" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 100" transform="rotate(-90 21 21)"></circle></svg>';
  }
  function goalHome(g) {
    var pc = Math.min(100, Math.round(g.current / g.target * 100));
    return '<section class="card" aria-label="Target tabungan"><div class="goal-row"><div class="ringwrap">' + ringSvg(pc) + '<b class="rpc">' + pc + '%</b></div>' +
      '<div class="grow"><p class="label-sm">' + esc(g.name) + '</p><p class="gamt"><b>' + rp(g.current) + '</b> / ' + rp(g.target) + '</p><p class="small muted">Progress: ' + pc + '%</p></div></div>' +
      '<div class="actions3"><button class="btn btn-sm" data-act="saveAdd" data-id="' + g.id + '">Tambah Tabungan</button><button class="btn btn-sm btn-ghost" data-act="goalEdit" data-id="' + g.id + '">Atur Target</button><button class="btn btn-sm btn-ghost" data-go="tabungan">Lihat Detail</button></div></section>';
  }
  AFTER.home = function () {
    var r = $$('.rfg'); if (!r.length) return;
    requestAnimationFrame(function () { requestAnimationFrame(function () { r.forEach(function (c) { var v = Number(c.getAttribute('data-v')); c.setAttribute('stroke-dasharray', v + ' ' + (100 - v)); }); }); });
  };

  SCREENS.home = function () {
    var rec = sorted().slice(0, 5);
    if (S.simple) {
      return '<div class="pad">' + hint('Ini tampilan sederhana. Hanya menu yang paling sering dipakai.') +
        '<section class="card navy"><p class="label">Saldo Anda</p><div class="bal-row"><strong class="balance" id="bal">' + balText() + '</strong><button class="icon-btn" data-act="toggleBal" aria-label="' + (S.hide ? 'Tampilkan saldo' : 'Sembunyikan saldo') + '" style="color:#fff">' + ic(S.hide ? 'eye' : 'eyeoff') + '</button></div></section>' +
        periodPills() + sumBox(S.period) +
        '<div class="big-actions"><button class="btn" data-go="transfer">' + ic('send') + 'Kirim uang (Transfer)</button><button class="btn" data-go="qris">' + ic('qr') + 'Bayar dengan QRIS</button><button class="btn" data-go="rekening">' + ic('history') + 'Riwayat uang masuk dan keluar</button><button class="btn btn-red" data-go="bantuan">' + ic('help') + 'Bantuan</button></div>' +
        '<button class="btn btn-ghost btn-block" data-go="layanan">Menu lainnya</button>' +
        '<button class="link" data-act="simpleOff" style="display:block;margin:auto">Kembali ke tampilan biasa</button></div>';
    }
    var g = S.goals[0];
    return '<div class="pad">' +
      '<section class="card navy" aria-label="Rekening utama"><div class="row between"><p class="label">SALDO REKENING UTAMA</p><span class="chip"><i></i>Aktif</span></div>' +
      '<div class="bal-row"><strong class="balance" id="bal">' + balText() + '</strong><button class="icon-btn" data-act="toggleBal" aria-label="' + (S.hide ? 'Tampilkan saldo' : 'Sembunyikan saldo') + '" style="color:#fff">' + ic(S.hide ? 'eye' : 'eyeoff') + '</button></div>' +
      '<p class="acc-line"><b>Tabungan Utama</b> | **** **** 7890</p><div class="row" style="margin-top:14px;flex-wrap:wrap"><button class="pill" data-act="copyAcc">' + ic('copy').replace('<svg', '<svg width="18" height="18" style="vertical-align:-3px"') + ' Salin nomor</button><button class="pill" data-go="rekening">Kelola rekening</button></div></section>' +
      '<section aria-label="Uang masuk dan keluar" class="stack">' + periodPills() + sumBox(S.period) + '</section>' +
      '<section aria-label="Menu utama"><div class="sec-head"><h2>Menu utama</h2><button class="link" data-go="layanan">Semua layanan</button></div><div class="quick">' +
      qa('data-go="transfer"', 'send', 'Transfer') + qa('data-go="qris"', 'qr', 'QRIS', true) + qa('data-act="goTopup" data-tab="topup"', 'phone', 'Top Up') +
      qa('data-act="goTopup" data-tab="bill"', 'bill', 'Bayar Tagihan') + qa('data-go="rekening"', 'history', 'Riwayat Transaksi') + qa('data-go="tabungan"', 'target', 'Tabungan') + '</div></section>' +
      '<section aria-label="Aktivitas terbaru"><div class="sec-head"><h2>Aktivitas terbaru</h2><button class="link" data-act="allTx">Lihat Semua</button></div><div>' + rec.map(txRow).join('') + '</div></section>' +
      (g ? goalHome(g) : '<section><h2>Target tabungan</h2><button class="btn btn-block" data-act="goalNew">Buat target tabungan</button></section>') + '</div>';
  };

  /* ----- rekening ----- */
  var TYPES = [['all', 'Semua jenis'], ['transfer', 'Transfer'], ['qris', 'QRIS'], ['topup', 'Top up'], ['tagihan', 'Tagihan'], ['gaji', 'Gaji'], ['usaha', 'Hasil proyek'], ['bonus', 'Bonus'], ['bunga', 'Bunga'], ['tabungan', 'Tabungan'], ['lain', 'Lainnya']];
  function filtered() {
    var f = ui.rk, now = Date.now();
    return sorted().filter(function (t) {
      if (f.tab !== 'all' && t.type !== f.tab) return false;
      if (f.type !== 'all' && t.cat !== f.type) return false;
      var ts = new Date(t.date).getTime();
      if (f.range === 'today' && !sameDay(t.date, now)) return false;
      if (f.range === '7' && ts < now - 7 * DAY) return false;
      if (f.range === '30' && ts < now - 30 * DAY) return false;
      if (f.range === 'custom') {
        if (f.from && isoDay(t.date) < f.from) return false;
        if (f.to && isoDay(t.date) > f.to) return false;
      }
      if (f.q) { var q = f.q.toLowerCase(); if ((t.desc + ' ' + t.ref).toLowerCase().indexOf(q) < 0) return false; }
      return true;
    });
  }
  function txListHtml() {
    var l = filtered(), i = 0, o = 0;
    l.forEach(function (t) { if (t.status === 'fail') return; if (t.type === 'in') i += t.amount; else o += t.amount; });
    return '<p class="small muted" style="margin-bottom:4px">' + l.length + ' transaksi | Masuk ' + rp(i) + ' | Keluar ' + rp(o) + '</p>' + (l.length ? l.map(txRow).join('') : '<div class="msg info">Tidak ada transaksi pada filter ini. Ubah periode atau kata kunci.</div>');
  }
  /* ----- statistik pie chart ----- */
  var PAL = ['#E31E24', '#B5161B', '#18407F', '#0B2D69', '#41598A', '#071E47', '#9FB0CF', '#F27A7E'];
  var BLN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  function mKey(d) { d = new Date(d); return d.getFullYear() + '-' + pad(d.getMonth() + 1); }
  function monthList() {
    var out = [], d = new Date(); d.setDate(1);
    for (var i = 0; i < 6; i++) { out.push({ k: mKey(d), n: BLN[d.getMonth()] + ' ' + d.getFullYear() }); d.setMonth(d.getMonth() - 1); }
    return out;
  }
  function statData() {
    var st = ui.st, map = {}, total = 0;
    S.tx.forEach(function (t) { if (t.status === 'fail' || t.type !== st.dir || mKey(t.date) !== st.m) return; map[t.cat] = (map[t.cat] || 0) + t.amount; total += t.amount; });
    var list = Object.keys(map).map(function (k) { return { k: k, name: CAT[k] || k, v: map[k] }; }).sort(function (a, b) { return b.v - a.v; });
    var A = [227, 30, 36], B = [11, 45, 105], n = list.length;
    list.forEach(function (x, i) { var t = n > 1 ? i / (n - 1) : 0; x.c = 'rgb(' + A.map(function (a, k) { return Math.round(a + (B[k] - a) * t); }).join(',') + ')'; x.p = total ? x.v / total * 100 : 0; });
    return { list: list, total: total };
  }
  function centerHtml(d) {
    var sel = ui.st.sel, x = d.list[sel];
    if (x) return '<span class="dc-l">' + esc(x.name) + '</span><b class="dc-v">' + (S.hide ? 'Rp ••••' : rp(x.v)) + '</b><span class="dc-l">' + x.p.toFixed(1).replace('.', ',') + '%</span>';
    return '<span class="dc-l">Total uang ' + (ui.st.dir === 'in' ? 'masuk' : 'keluar') + '</span><b class="dc-v">' + (S.hide ? 'Rp ••••' : rp(d.total)) + '</b><span class="dc-l">' + d.list.length + ' kategori</span>';
  }
  function shortLbl(k) { return BULAN[Number(k.slice(5)) - 1]; }
  function monthTotals() {
    return monthList().slice().reverse().map(function (m) {
      var i = 0, o = 0;
      S.tx.forEach(function (t) { if (t.status === 'fail' || mKey(t.date) !== m.k) return; if (t.type === 'in') i += t.amount; else o += t.amount; });
      return { k: m.k, lb: shortLbl(m.k), n: m.n, i: i, o: o };
    });
  }
  function barInfoHtml(m) {
    return '<b>' + esc(m.n) + '</b><span class="k in">Masuk ' + (S.hide ? 'Rp ••••' : rp(m.i)) + '</span><span class="k out">Keluar ' + (S.hide ? 'Rp ••••' : rp(m.o)) + '</span>';
  }
  function barsHtml() {
    var d = monthTotals(), mx = 1, sel = ui.st.bm >= 0 ? ui.st.bm : d.length - 1;
    d.forEach(function (m) { mx = Math.max(mx, m.i, m.o); });
    var cols = d.map(function (m, i) {
      return '<button class="bcol' + (i === sel ? ' on' : '') + '" data-act="barSel" data-i="' + i + '" aria-label="' + esc(m.n) + ': masuk ' + rp(m.i) + ', keluar ' + rp(m.o) + '"><span class="bpair"><span class="b in" data-h="' + Math.round(m.i / mx * 100) + '" style="height:0"></span><span class="b out" data-h="' + Math.round(m.o / mx * 100) + '" style="height:0"></span></span><span class="bl">' + m.lb + '</span></button>';
    }).join('');
    return '<div class="bars">' + cols + '</div><p class="binfo" id="barInfo" aria-live="polite">' + barInfoHtml(d[sel]) + '</p>';
  }
  function statSummary() {
    var s = sums('month'), diff = s.i - s.o;
    return '<div class="sum3"><div class="mini in"><span class="lbl">Total uang masuk</span><b>' + (S.hide ? 'Rp ••••' : rp(s.i)) + '</b><small>30 hari terakhir</small></div>' +
      '<div class="mini out"><span class="lbl">Total uang keluar</span><b>' + (S.hide ? 'Rp ••••' : rp(s.o)) + '</b><small>30 hari terakhir</small></div>' +
      '<div class="mini full"><span class="lbl">Sisa saldo</span><b>' + balText() + '</b><small>Selisih masuk dan keluar: ' + (S.hide ? 'Rp ••••' : (diff < 0 ? '-' : '+') + rp(Math.abs(diff))) + '</small></div></div>';
  }
  function barsCard() {
    return '<section class="card" aria-label="Aktivitas keuangan bulanan"><div class="row between" style="flex-wrap:wrap"><h3>Aktivitas 6 bulan</h3><span class="blegend"><span><i class="in"></i>Masuk</span><span><i class="out"></i>Keluar</span></span></div><div id="bars">' + barsHtml() + '</div></section>';
  }
  function statsInner() {
    var d = statData(), st = ui.st, who = st.dir === 'in' ? 'masuk' : 'keluar';
    if (!d.list.length) return '<div class="msg info">Belum ada uang ' + who + ' pada bulan ini.</div>';
    var acc = 0, segs = d.list.map(function (x, i) {
      var len = Math.max(0.2, x.p - (d.list.length > 1 ? 0.6 : 0)), start = acc; acc += x.p;
      return '<circle class="seg' + (st.sel >= 0 && st.sel !== i ? ' dim' : '') + (st.sel === i ? ' on' : '') + '" data-act="statSeg" data-i="' + i + '" data-len="' + len.toFixed(2) + '" cx="21" cy="21" r="15.9155" fill="none" stroke="' + x.c + '" stroke-width="6" stroke-dasharray="0 100" stroke-dashoffset="' + (-start).toFixed(2) + '" transform="rotate(-90 21 21)" tabindex="0" role="button" aria-label="' + esc(x.name) + ' ' + x.p.toFixed(1) + ' persen"></circle>';
    }).join('');
    var leg = d.list.map(function (x, i) {
      return '<button class="leg' + (st.sel === i ? ' on' : '') + '" data-act="statSeg" data-i="' + i + '"><i style="background:' + x.c + '"></i><span class="t"><b>' + esc(x.name) + '</b><small>' + (S.hide ? 'Rp ••••' : rp(x.v)) + '</small></span><span class="pc">' + x.p.toFixed(1).replace('.', ',') + '%</span></button>';
    }).join('');
    return '<div class="donut"><svg viewBox="0 0 42 42" role="img" aria-label="Diagram lingkaran uang ' + who + ' per kategori"><circle cx="21" cy="21" r="15.9155" fill="none" stroke="#E7ECF5" stroke-width="6"></circle>' + segs + '</svg><div class="dc" id="dc">' + centerHtml(d) + '</div></div><div class="legend">' + leg + '</div>';
  }
  function animateStats() {
    var segs = $$('#stats .seg'), bars = $$('#bars .b');
    if (bars.length) requestAnimationFrame(function () { requestAnimationFrame(function () { bars.forEach(function (b) { b.style.height = b.getAttribute('data-h') + '%'; }); }); });
    if (!segs.length) return;
    requestAnimationFrame(function () { requestAnimationFrame(function () { segs.forEach(function (c) { var l = c.getAttribute('data-len'); c.setAttribute('stroke-dasharray', l + ' ' + (100 - Number(l)).toFixed(2)); }); }); });
  }
  function statsCard() {
    var st = ui.st; if (!st.m) st.m = mKey(new Date());
    return '<section class="card" aria-label="Statistik bulanan"><h3 style="margin-bottom:10px">Statistik bulanan</h3>' +
      '<div class="toggle" role="tablist" aria-label="Pilih jenis">' + [['in', 'Uang Masuk', 'inn'], ['out', 'Uang Keluar', 'out']].map(function (t) { return '<button role="tab" aria-selected="' + (st.dir === t[0]) + '" class="' + (st.dir === t[0] ? 'on' : '') + '" data-act="statDir" data-v="' + t[0] + '">' + ic(t[2]) + '<span>' + t[1] + '</span></button>'; }).join('') + '</div>' +
      '<div class="field"><label for="stm">Bulan</label><select id="stm" data-in="stm">' + monthList().map(function (m) { return '<option value="' + m.k + '"' + (st.m === m.k ? ' selected' : '') + '>' + m.n + '</option>'; }).join('') + '</select></div>' +
      '<div id="stats" style="margin-top:12px">' + statsInner() + '</div></section>';
  }
  function refreshStats() { var e = $('#stats'); if (!e) return; e.innerHTML = statsInner(); animateStats(); $$('.toggle [data-act=statDir]').forEach(function (b) { var on = b.dataset.v === ui.st.dir; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); }); }

  SCREENS.rekening = function () {
    var f = ui.rk, s = sums('month'), mx = Math.max(s.i, s.o, 1);
    return '<div class="pad">' + hint('Di sini Anda melihat ke mana uang pergi dan dari mana uang datang.') +
      '<section class="card navy"><p class="label">Tabungan Utama</p><p class="acc-line">No. rekening 0012 3456 7890 | Status: Aktif</p><div class="bal-row"><strong class="balance">' + balText() + '</strong><button class="icon-btn" data-act="toggleBal" aria-label="Tampilkan atau sembunyikan saldo" style="color:#fff">' + ic(S.hide ? 'eye' : 'eyeoff') + '</button></div><p class="acc-line">Saldo tersedia: ' + (S.hide ? 'Rp ••••••••' : rp(S.balance)) + '</p></section>' +
      '<div class="tabs" role="tablist" aria-label="Jenis transaksi">' + [['all', 'Semua Transaksi'], ['in', 'Uang Masuk'], ['out', 'Uang Keluar']].map(function (t) { return '<button role="tab" aria-selected="' + (f.tab === t[0]) + '" class="' + (f.tab === t[0] ? 'on' : '') + '" data-act="rkTab" data-v="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<div class="stack"><div class="field"><label for="rq">Cari transaksi atau nomor referensi</label><input id="rq" data-in="rk" name="q" value="' + esc(f.q) + '" type="search" placeholder="Contoh: listrik"></div>' +
      '<div class="row"><div class="field grow"><label for="rr">Periode</label><select id="rr" data-in="rk" name="range">' + [['today', 'Hari ini'], ['7', '7 hari terakhir'], ['30', '30 hari terakhir'], ['custom', 'Tanggal sendiri']].map(function (o) { return '<option value="' + o[0] + '"' + (f.range === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>' +
      '<div class="field grow"><label for="rt">Jenis</label><select id="rt" data-in="rk" name="type">' + TYPES.map(function (o) { return '<option value="' + o[0] + '"' + (f.type === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div></div>' +
      '<div class="row" id="custom" ' + (f.range === 'custom' ? '' : 'hidden') + '><div class="field grow"><label for="rf">Dari</label><input id="rf" type="date" data-in="rk" name="from" value="' + esc(f.from) + '"></div><div class="field grow"><label for="rto">Sampai</label><input id="rto" type="date" data-in="rk" name="to" value="' + esc(f.to) + '"></div></div></div>' +
      '<div id="txlist">' + txListHtml() + '</div>' + '<h2 class="sec-h">Statistik rekening</h2>' + statSummary() + barsCard() +
      '<section class="card"><h3 style="margin-bottom:10px">Perbandingan 30 hari terakhir</h3><div class="stack"><div class="cmp"><span>Masuk</span><div class="bar"><span class="fill" style="width:' + Math.round(s.i / mx * 100) + '%"></span></div><span class="amt">' + rp(s.i) + '</span></div>' +
      '<div class="cmp"><span>Keluar</span><div class="bar red"><span class="fill" style="width:' + Math.round(s.o / mx * 100) + '%"></span></div><span class="amt">' + rp(s.o) + '</span></div>' +
      '<div class="cmp"><span>Selisih</span><span></span><span class="amt">' + (s.i - s.o < 0 ? '-' : '') + rp(Math.abs(s.i - s.o)) + '</span></div></div></section>' + statsCard() +
      '<button class="btn btn-block" data-act="stmt">' + ic('download') + 'Unduh Laporan Rekening</button></div>';
  };

  /* ----- transfer ----- */
  /* ---------- direktori bank dan dompet digital (data contoh) ---------- */
  var BKCAT = { bumn: 'Bank BUMN dan Syariah', swasta: 'Bank swasta nasional', digital: 'Bank digital', bpd: 'Bank pembangunan daerah (BPD)' };
  function mkB(cat, list) { return list.map(function (n) { var o = typeof n === 'string' ? { n: n } : n; o.c = cat; o.k = o.n.replace(/^(Bank|BPD) /, '').toLowerCase(); return o; }); }
  var BK = [].concat(
    mkB('bumn', ['Bank BTN', 'Bank Mandiri', 'BRI', 'BNI', 'Bank Syariah Indonesia (BSI)', 'Bank Muamalat', 'BCA Syariah', 'Bank Mega Syariah', 'BTPN Syariah', 'KB Bank Syariah', 'Bank Panin Dubai Syariah', 'Bank Victoria Syariah']),
    mkB('swasta', ['BCA', 'CIMB Niaga', 'Bank Danamon', 'Bank Permata', 'Maybank Indonesia', 'OCBC NISP', 'Bank Panin', 'UOB Indonesia', 'Bank Mega', 'Bank Sinarmas', 'KB Bukopin', 'Bank Commonwealth', 'Bank Artha Graha', 'Bank Maspion', 'Bank Mayapada', 'Bank QNB Indonesia', 'HSBC Indonesia', 'Bank BTPN', 'Bank Woori Saudara', 'Bank Capital Indonesia', 'Bank MNC']),
    mkB('digital', ['Bank Jago', 'SeaBank', 'Bank Neo Commerce', 'blu by BCA Digital', 'Allo Bank', 'Bank Raya', 'Superbank', 'Krom Bank', 'Bank Aladin Syariah', 'Bank Amar (Tyme)', 'Jenius (BTPN)', 'Saqu (Bank Sahabat Sampoerna)']),
    mkB('bpd', ['Bank Aceh Syariah', 'Bank Sumut', 'Bank Nagari (Sumatera Barat)', 'Bank Riau Kepri Syariah', 'Bank Jambi', 'Bank Sumsel Babel', 'Bank Bengkulu', 'Bank Lampung', 'Bank DKI', 'Bank BJB', 'Bank Jateng', 'BPD DIY', 'Bank Jatim', { n: 'Bank Banten', chk: true }, 'BPD Bali', 'Bank NTB Syariah', 'Bank NTT', 'Bank Kalbar', 'Bank Kalteng', 'Bank Kalsel', 'Bank Kaltimtara', 'Bank Sulselbar', 'Bank Sulteng', 'Bank Sultra', 'Bank SulutGo', 'Bank Maluku Malut', 'Bank Papua'])
  );
  BK.sort(function (a, b) { return a.k < b.k ? -1 : a.k > b.k ? 1 : 0; });
  var COUNTRIES = [
    { c: 'SG', n: 'Singapura', en: 'Singapore', f: '🇸🇬', cur: 'SGD', banks: ['DBS Bank', 'OCBC Bank', 'United Overseas Bank (UOB)', 'Standard Chartered Bank Singapore', 'Citibank Singapore', 'Maybank Singapore', 'HSBC Singapore'] },
    { c: 'MY', n: 'Malaysia', en: 'Malaysia', f: '🇲🇾', cur: 'MYR', banks: ['Maybank (Malayan Banking)', 'CIMB Bank', 'Public Bank', 'RHB Bank', 'Hong Leong Bank', 'AmBank', 'Bank Islam Malaysia'] },
    { c: 'US', n: 'Amerika Serikat', en: 'United States', f: '🇺🇸', cur: 'USD', banks: ['JPMorgan Chase', 'Bank of America', 'Wells Fargo', 'Citibank', 'U.S. Bank', 'PNC Bank'] },
    { c: 'GB', n: 'Inggris Raya', en: 'United Kingdom', f: '🇬🇧', cur: 'GBP', banks: ['HSBC UK', 'Barclays', 'Lloyds Bank', 'NatWest', 'Santander UK'] },
    { c: 'JP', n: 'Jepang', en: 'Japan', f: '🇯🇵', cur: 'JPY', banks: ['MUFG Bank', 'Sumitomo Mitsui Banking Corporation (SMBC)', 'Mizuho Bank', 'Resona Bank', 'Japan Post Bank'] },
    { c: 'KR', n: 'Korea Selatan', en: 'South Korea', f: '🇰🇷', cur: 'KRW', banks: ['KB Kookmin Bank', 'Shinhan Bank', 'Hana Bank', 'Woori Bank', 'NH NongHyup Bank', 'IBK Industrial Bank of Korea'] },
    { c: 'CN', n: 'Tiongkok', en: 'China', f: '🇨🇳', cur: 'CNY', banks: ['ICBC', 'China Construction Bank', 'Bank of China', 'Agricultural Bank of China', 'Bank of Communications', 'China Merchants Bank'] },
    { c: 'AU', n: 'Australia', en: 'Australia', f: '🇦🇺', cur: 'AUD', banks: ['Commonwealth Bank', 'Westpac', 'ANZ', 'National Australia Bank (NAB)', 'Macquarie Bank'] }
  ];
  var RATE = { USD: 16000, SGD: 12000, MYR: 3600, GBP: 20500, JPY: 105, KRW: 11.5, CNY: 2200, AUD: 10500 };
  var FEE_INTL = 150000;
  var ADDR_REQ = { US: 1, GB: 1, CN: 1, JP: 1, KR: 1 };
  var PROV = [
    { id: 'dana', name: 'DANA', ok: true, grp: 'id', ico: 'wallet', type: 'Top up e-wallet' }
  ].concat(['GoPay', 'OVO', 'ShopeePay', 'LinkAja', 'AstraPay', 'iSaku', 'Sakuku', 'DOKU', 'Virgo', 'Fazz', 'Netzme', 'MotionPay', 'YUKK'].map(function (n) { return { id: n.toLowerCase(), name: n, ok: false, grp: 'id', ico: 'wallet', type: 'Top up e-wallet', desc: n + ' adalah e-wallet Indonesia. Top up dari BTN membutuhkan kerja sama resmi yang belum ada.' }; }),
    [
      ['paypal', 'PayPal', 'Dompet online internasional', 'wallet', 'Dompet online untuk bayar dan menerima uang antarnegara. Pengisian saldo dari BTN membutuhkan kerja sama resmi yang belum ada.'],
      ['wise', 'Wise', 'Transfer internasional', 'send', 'Layanan kirim uang antarnegara. Lebih cocok lewat alur Transfer internasional, bukan top up.'],
      ['skrill', 'Skrill', 'Dompet online internasional', 'wallet', 'Dompet online internasional. Top up dari BTN belum tersedia dan butuh kerja sama resmi.'],
      ['neteller', 'Neteller', 'Dompet online internasional', 'wallet', 'Dompet online internasional. Top up dari BTN belum tersedia dan butuh kerja sama resmi.'],
      ['payoneer', 'Payoneer', 'Penerimaan pembayaran lintas negara', 'send', 'Dipakai menerima pembayaran dari luar negeri. Bukan tujuan top up dari rekening BTN.'],
      ['alipay', 'Alipay', 'Pembayaran merchant (QR)', 'qr', 'Dipakai membayar di merchant tertentu, bukan tujuan top up. Pembayaran QR lintas negara belum tersedia.'],
      ['wechatpay', 'WeChat Pay', 'Pembayaran merchant (QR)', 'qr', 'Dipakai membayar di merchant tertentu, bukan tujuan top up. Pembayaran QR lintas negara belum tersedia.'],
      ['grabpay', 'GrabPay', 'E-wallet regional', 'wallet', 'E-wallet regional. Top up dari BTN belum tersedia.'],
      ['tng', "Touch 'n Go eWallet", 'E-wallet regional', 'wallet', 'E-wallet Malaysia. Top up dari BTN belum tersedia.'],
      ['gcash', 'GCash', 'E-wallet regional', 'wallet', 'E-wallet Filipina. Top up dari BTN belum tersedia.'],
      ['kakaopay', 'KakaoPay', 'E-wallet regional', 'wallet', 'E-wallet Korea Selatan. Top up dari BTN belum tersedia.'],
      ['paypay', 'PayPay', 'E-wallet regional', 'wallet', 'E-wallet Jepang. Top up dari BTN belum tersedia.'],
      ['applepay', 'Apple Pay', 'Dompet kartu (kartu terhubung)', 'file', 'Menyimpan kartu debit atau kredit untuk membayar. Ini bukan top up saldo. Bergantung pada penerbitan kartu oleh bank.'],
      ['googlewallet', 'Google Wallet', 'Dompet kartu (kartu terhubung)', 'file', 'Menyimpan kartu debit atau kredit untuk membayar. Ini bukan top up saldo. Bergantung pada penerbitan kartu oleh bank.'],
      ['samsungwallet', 'Samsung Wallet', 'Dompet kartu (kartu terhubung)', 'file', 'Menyimpan kartu debit atau kredit untuk membayar. Ini bukan top up saldo. Bergantung pada penerbitan kartu oleh bank.']
    ].map(function (a) { return { id: a[0], name: a[1], ok: false, grp: 'intl', type: a[2], ico: a[3], desc: a[4] }; }),
    [{ id: 'pulsa', name: 'Pulsa', ok: true, grp: 'lain', ico: 'phone', type: 'Pulsa prabayar', kind: 'pulsa' }, { id: 'data', name: 'Paket data', ok: true, grp: 'lain', ico: 'phone', type: 'Paket data seluler', kind: 'pulsa' }]
  );
  function norm(x) { return String(x == null ? '' : x).toLowerCase(); }
  function ini(n) { var w = n.replace(/[()]/g, '').split(/\s+/).filter(function (x) { return !/^(bank|by|pt|bpd)$/i.test(x); }); var a = w[0] || n; return (w[1] ? a.charAt(0) + w[1].charAt(0) : a.slice(0, 2)).toUpperCase(); }
  function bankByName(n) { return BK.filter(function (b) { return b.n === n; })[0]; }
  function logoB(n, c) { return '<span class="blogo ' + (c || 'swasta') + '" aria-hidden="true">' + esc(ini(n)) + '</span>'; }
  function isFav(n) { return S.favBanks.indexOf(n) >= 0; }
  function pushRecent(n) { S.recentBanks = [n].concat(S.recentBanks.filter(function (x) { return x !== n; })).slice(0, 5); save(); }
  function bankRow(b) {
    var f = isFav(b.n);
    return '<div class="bk"><button class="bk-main" data-act="bkSel" data-n="' + esc(b.n) + '">' + logoB(b.n, b.c) + '<span class="t"><b>' + esc(b.n) + '</b><small>' + BKCAT[b.c] + (b.chk ? ' | Perlu dicek di daftar proyek' : '') + '</small></span></button>' +
      '<button class="star' + (f ? ' on' : '') + '" data-act="bkFav" data-n="' + esc(b.n) + '" aria-pressed="' + f + '" aria-label="' + (f ? 'Hapus dari favorit: ' : 'Jadikan favorit: ') + esc(b.n) + '">' + ic('star') + '</button></div>';
  }
  function countryBy(c) { return COUNTRIES.filter(function (x) { return x.c === c; })[0]; }
  function flagHtml(co) { return '<span class="flag"><i>' + co.f + '</i><b>' + co.c + '</b></span>'; }
  function frequentBanks() {
    var out = [];
    S.favBanks.concat(S.recentBanks, ['Bank BTN', 'BCA', 'Bank Mandiri', 'BRI', 'BNI', 'Bank Jago']).forEach(function (n) { if (out.indexOf(n) < 0 && bankByName(n)) out.push(n); });
    return out.slice(0, 6).map(bankByName);
  }
  function bankListHtml() {
    var q = norm(ui.bk.q.trim()), cat = ui.bk.cat, html = '';
    var list = BK.filter(function (b) {
      if (cat === 'fav' && !isFav(b.n)) return false;
      if (cat !== 'all' && cat !== 'fav' && b.c !== cat) return false;
      return !q || norm(b.n + ' ' + BKCAT[b.c]).indexOf(q) >= 0;
    });
    if (!list.length) return '<div class="msg info">' + (cat === 'fav' ? 'Belum ada bank favorit. Ketuk bintang pada bank untuk menyimpannya.' : 'Bank tidak ditemukan. Coba nama lain atau kategori lain.') + '</div>';
    if (!q && cat === 'all') {
      var rc = S.recentBanks.map(bankByName).filter(Boolean), fv = S.favBanks.map(bankByName).filter(Boolean);
      if (rc.length) html += '<h3 class="az">Terakhir dipakai</h3>' + rc.map(bankRow).join('');
      if (fv.length) html += '<h3 class="az">Favorit</h3>' + fv.map(bankRow).join('');
    }
    var last = '';
    list.forEach(function (b) { var L = b.k.charAt(0).toUpperCase(); if (L !== last) { last = L; html += '<h3 class="az" id="az' + L + '">' + L + '</h3>'; } html += bankRow(b); });
    return html;
  }
  function bankChips() {
    var cats = [['all', 'Semua (' + BK.length + ')'], ['fav', 'Favorit (' + S.favBanks.length + ')']].concat(Object.keys(BKCAT).map(function (k) { return [k, BKCAT[k] + ' (' + BK.filter(function (b) { return b.c === k; }).length + ')']; }));
    return '<div class="chips" role="group" aria-label="Kategori bank">' + cats.map(function (c) { return '<button class="chip-b' + (ui.bk.cat === c[0] ? ' on' : '') + '" data-act="bkCat" data-v="' + c[0] + '" aria-pressed="' + (ui.bk.cat === c[0]) + '">' + c[1] + '</button>'; }).join('') + '</div>';
  }
  function srow(logo, title, sub, attrs, tagHtml) { return '<div class="bk"><button class="bk-main" ' + attrs + '>' + logo + '<span class="t"><b>' + esc(title) + '</b><small>' + esc(sub) + '</small></span>' + (tagHtml || '') + '</button></div>'; }
  var PTAG = '<span class="tag prop">PROPOSED FEATURE</span>';
  function searchHtml(raw) {
    var q = norm(raw.trim()), html = '', n = 0;
    var banks = BK.filter(function (b) { return norm(b.n + ' ' + BKCAT[b.c]).indexOf(q) >= 0; });
    banks.sort(function (a, b) { return (isFav(b.n) ? 2 : 0) + (S.recentBanks.indexOf(b.n) >= 0 ? 1 : 0) - (isFav(a.n) ? 2 : 0) - (S.recentBanks.indexOf(a.n) >= 0 ? 1 : 0); });
    var wal = PROV.filter(function (p) { return p.grp !== 'lain' && norm(p.name + ' ' + p.type + ' ' + (p.grp === 'id' ? 'e-wallet indonesia dompet digital' : 'dompet digital internasional wallet')).indexOf(q) >= 0; });
    var ctr = COUNTRIES.filter(function (c) { return norm(c.n + ' ' + c.en + ' ' + c.c + ' ' + c.cur).indexOf(q) >= 0; });
    var ib = []; COUNTRIES.forEach(function (c) { c.banks.forEach(function (b) { if (norm(b + ' ' + c.n + ' ' + c.en).indexOf(q) >= 0) ib.push({ b: b, c: c }); }); });
    if (banks.length) { n += banks.length; html += '<h3 class="az">Bank di Indonesia</h3>' + banks.slice(0, 12).map(bankRow).join('') + (banks.length > 12 ? '<p class="small muted">' + (banks.length - 12) + ' bank lain. Persempit pencarian atau buka daftar lengkap.</p>' : ''); }
    if (wal.length) { n += wal.length; html += '<h3 class="az">E-wallet dan dompet digital</h3>' + wal.slice(0, 12).map(function (p) { return srow('<span class="blogo wal" aria-hidden="true">' + esc(ini(p.name)) + '</span>', p.name, p.type, 'data-act="swWallet" data-id="' + p.id + '"', p.ok ? '' : PTAG); }).join(''); }
    if (ctr.length) { n += ctr.length; html += '<h3 class="az">Negara tujuan</h3>' + ctr.map(function (c) { return srow(flagHtml(c), c.n, 'Mata uang ' + c.cur + ' | ' + c.banks.length + ' bank | transfer internasional', 'data-act="tfCountry" data-c="' + c.c + '"', PTAG); }).join(''); }
    if (ib.length) { n += ib.length; html += '<h3 class="az">Bank internasional</h3>' + ib.slice(0, 10).map(function (x) { return srow(flagHtml(x.c), x.b, x.c.n, 'data-act="tfIBank" data-c="' + x.c.c + '" data-n="' + esc(x.b) + '"', PTAG); }).join(''); }
    return n ? html : '<div class="msg info">Tidak ada hasil untuk "' + esc(raw) + '". Coba nama bank, e-wallet, negara, atau kategori seperti digital dan syariah.</div>';
  }
  function benefRow(b) {
    var co = b.intl ? countryBy(b.country) : null;
    return '<div class="bk"><button class="bk-main" data-act="tfBenef" data-id="' + b.id + '">' + (co ? flagHtml(co) : logoB(b.bank, (bankByName(b.bank) || {}).c)) + '<span class="t"><b>' + esc(b.name) + '</b><small>' + esc(b.bank) + ' | ' + esc(b.acc) + '</small></span></button>' +
      '<button class="star" data-act="benefEdit" data-id="' + b.id + '" aria-label="Ubah penerima ' + esc(b.name) + '">' + ic('edit') + '</button><button class="star del" data-act="benefDel" data-id="' + b.id + '" aria-label="Hapus penerima ' + esc(b.name) + '">' + ic('close') + '</button></div>';
  }
  function domHome() {
    var recTx = sorted().filter(function (x) { return x.cat === 'transfer' && x.type === 'out'; }).slice(0, 3);
    return '<div class="stack"><h2>Jenis transfer</h2>' +
      '<button class="dest" data-act="tfDest" data-d="btn">' + ic('wallet') + '<span class="t"><b>Sesama BTN</b><span>Tanpa biaya admin</span></span>' + ic('chev') + '</button>' +
      '<button class="dest" data-act="tfDest" data-d="bifast">' + ic('send') + '<span class="t"><b>BI-FAST</b><span>Ke bank lain, biaya ' + rp(FEE.bifast) + ' (contoh)</span></span>' + ic('chev') + '</button>' +
      '<button class="dest" data-act="tfDest" data-d="bank">' + ic('send') + '<span class="t"><b>Bank lain</b><span>Biaya ' + rp(FEE.bank) + ' (contoh)</span></span>' + ic('chev') + '</button>' +
      '<button class="dest" data-act="tfDest" data-d="online">' + ic('send') + '<span class="t"><b>Transfer online</b><span>Hanya jika didukung bank penerima. Biaya ' + rp(FEE.online) + ' (contoh)</span></span>' + ic('chev') + '</button></div>' +
      '<div><h2 style="margin-bottom:6px">Sering dipakai</h2>' + frequentBanks().map(bankRow).join('') + '<button class="btn btn-ghost btn-block" style="margin-top:10px" data-act="tfPickBank">Lihat semua bank (' + BK.length + ')</button></div>' +
      '<div><h2 style="margin-bottom:6px">Penerima tersimpan</h2>' + (S.benef.length ? S.benef.map(benefRow).join('') : '<p class="muted">Belum ada. Penerima bisa disimpan setelah transfer.</p>') + '</div>' +
      (recTx.length ? '<div><h2 style="margin-bottom:6px">Transfer terakhir</h2>' + recTx.map(txRow).join('') + '</div>' : '');
  }
  function intlHome() {
    return '<div class="stack"><div class="prop-banner"><b>PROPOSED FEATURE</b><span>Transfer internasional belum tersedia. Koridor, kurs, dan biaya di sini hanya contoh untuk demo. Tidak ada uang yang dikirim.</span></div><h2>Pilih negara tujuan</h2>' +
      COUNTRIES.map(function (c) { return '<button class="dest" data-act="tfCountry" data-c="' + c.c + '">' + flagHtml(c) + '<span class="t"><b>' + c.n + '</b><span>Mata uang ' + c.cur + ' | ' + c.banks.length + ' bank</span></span>' + ic('chev') + '</button>'; }).join('') + '</div>';
  }
  function tfResHtml() { var t = ui.tf; return t.q.trim() ? searchHtml(t.q) : (t.mode === 'intl' ? intlHome() : domHome()); }
  function tfStart() {
    var t = ui.tf;
    if (t.view === 'bank') {
      return '<div class="pad">' + stepsBar(1) + '<button class="link" data-act="tfViewBack">' + ic('back').replace('<svg', '<svg width="20" height="20"') + ' Kembali</button><h1>Pilih bank tujuan</h1>' +
        '<div class="field search"><label for="bkq" class="sr">Cari bank</label><span class="sico">' + ic('search') + '</span><input id="bkq" type="search" data-in="bkq" placeholder="Cari nama bank" value="' + esc(ui.bk.q) + '" autocomplete="off"></div>' + bankChips() + '<div id="bklist">' + bankListHtml() + '</div></div>';
    }
    if (t.view === 'ibank') {
      var co = countryBy(t.country);
      return '<div class="pad">' + stepsBar(1) + '<button class="link" data-act="tfViewBack">' + ic('back').replace('<svg', '<svg width="20" height="20"') + ' Pilih negara lain</button><div class="prop-banner"><b>PROPOSED FEATURE</b><span>Daftar bank hanya contoh. Belum ada koridor transfer yang terverifikasi.</span></div>' +
        '<div class="row">' + flagHtml(co) + '<h1>' + co.n + '</h1></div><div class="field search"><label for="ibq" class="sr">Cari bank</label><span class="sico">' + ic('search') + '</span><input id="ibq" type="search" data-in="ibq" placeholder="Cari nama bank" value="' + esc(ui.ib.q) + '" autocomplete="off"></div><div id="iblist">' + ibListHtml() + '</div></div>';
    }
    var tabs = '<div class="tabs two" role="tablist" aria-label="Jenis tujuan">' + [['dom', 'Domestik'], ['intl', 'Internasional']].map(function (x) { return '<button role="tab" aria-selected="' + (t.mode === x[0]) + '" class="' + (t.mode === x[0] ? 'on' : '') + '" data-act="tfMode" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>';
    return '<div class="pad">' + stepsBar(0) + hint('Langkah 1 dari 5: pilih domestik atau internasional, lalu pilih tujuan.') + '<h1>Kirim uang ke mana?</h1>' + tabs +
      '<div class="field search"><label for="tfq" class="sr">Cari tujuan</label><span class="sico">' + ic('search') + '</span><input id="tfq" type="search" data-in="tfq" placeholder="Cari bank, e-wallet, negara" value="' + esc(t.q) + '" autocomplete="off"></div><div id="tfres">' + tfResHtml() + '</div></div>';
  }
  function ibListHtml() {
    var co = countryBy(ui.tf.country), q = norm(ui.ib.q.trim());
    var l = co.banks.filter(function (b) { return !q || norm(b).indexOf(q) >= 0; }).sort();
    return l.length ? l.map(function (b) { return srow(flagHtml(co), b, co.n, 'data-act="tfIBank" data-c="' + co.c + '" data-n="' + esc(b) + '"'); }).join('') : '<div class="msg info">Bank tidak ditemukan.</div>';
  }
  function iEst() {
    var t = ui.tf, cur = t.cur || (countryBy(t.country) || {}).cur, rate = RATE[cur], idr = Math.round((t.iamt || 0) * rate), total = idr + FEE_INTL;
    return '<dl class="kv"><dt>Kurs contoh</dt><dd>1 ' + cur + ' = ' + rp(rate) + '</dd><dt>Perkiraan nilai</dt><dd>' + rp(idr) + '</dd><dt>Biaya transfer (contoh)</dt><dd>' + rp(FEE_INTL) + '</dd></dl><hr class="sep"><dl class="kv"><dt><b>Perkiraan total</b></dt><dd class="total">' + rp(total) + '</dd></dl><p class="small muted">Kurs dan biaya adalah angka contoh, bukan kurs real-time dan bukan biaya resmi. Biaya bank perantara belum diketahui.</p>';
  }
  function tfIntl() {
    var t = ui.tf, co = countryBy(t.country), req = !!ADDR_REQ[co.c];
    if (t.step === 1) {
      var curs = [co.cur].concat(co.cur === 'USD' ? [] : ['USD']);
      return '<div class="pad">' + stepsBar(2) + '<div class="prop-banner"><b>PROPOSED FEATURE</b><span>Simulasi saja. Tidak ada uang yang dikirim.</span></div><h1>Data penerima</h1>' +
        '<section class="card"><div class="row">' + flagHtml(co) + '<span class="grow"><b>' + esc(t.bank) + '</b><br><span class="muted small">' + co.n + '</span></span><button class="link" data-act="tfBack">Ganti</button></div></section>' +
        '<form data-form="tfINext" novalidate class="stack">' +
        '<div class="field"><label for="isw">Kode SWIFT/BIC bank penerima</label><input id="isw" data-in="tf" name="swift" maxlength="11" autocomplete="off" value="' + esc(t.swift) + '"><p class="hint">8 atau 11 huruf dan angka. Wajib untuk transfer internasional. Lihat di dokumen rekening penerima.</p></div>' +
        '<div class="field"><label for="iac">Nomor rekening atau IBAN penerima</label><input id="iac" data-in="tf" name="iacc" maxlength="34" autocomplete="off" value="' + esc(t.iacc) + '"></div>' +
        '<div class="field"><label for="inm">Nama penerima sesuai rekening</label><input id="inm" data-in="tf" name="iname" maxlength="60" autocomplete="off" value="' + esc(t.iname) + '"></div>' +
        '<div class="field"><label for="iad">Alamat penerima ' + (req ? '(wajib untuk ' + co.n + ', aturan contoh)' : '(boleh kosong)') + '</label><input id="iad" data-in="tf" name="addr" maxlength="100" autocomplete="off" value="' + esc(t.addr) + '"></div>' +
        '<div class="field"><label for="icu">Mata uang transfer</label><select id="icu" data-in="tf" name="cur">' + curs.map(function (c) { return '<option' + ((t.cur || co.cur) === c ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select></div>' +
        '<div class="field"><label for="iam">Jumlah yang diterima (<span id="icl">' + (t.cur || co.cur) + '</span>)</label><input id="iam" data-in="tf" name="iamt" inputmode="numeric" autocomplete="off" value="' + (t.iamt ? t.iamt.toLocaleString('id-ID') : '') + '"></div>' +
        '<section class="card" id="iest" aria-live="polite">' + iEst() + '</section>' +
        '<div id="terr" class="msg err" role="alert" hidden></div><div class="actions two"><button type="button" class="btn btn-ghost" data-act="tfBack">Kembali</button><button class="btn" type="submit">Lanjut</button></div></form></div>';
    }
    var cur = t.cur || co.cur, idr = Math.round(t.iamt * RATE[cur]), total = idr + FEE_INTL;
    if (t.step === 2) {
      return '<div class="pad">' + stepsBar(3) + '<div class="prop-banner"><b>PROPOSED FEATURE</b><span>Periksa data. Tidak ada uang yang dikirim atau dipotong.</span></div><h1>Periksa sebelum simulasi</h1>' +
        '<section class="card"><dl class="kv"><dt>Negara</dt><dd>' + co.n + '</dd><dt>Bank penerima</dt><dd>' + esc(t.bank) + '</dd><dt>SWIFT/BIC</dt><dd>' + esc(t.swift) + '</dd><dt>Rekening/IBAN</dt><dd>' + esc(t.iacc) + '</dd><dt>Nama penerima</dt><dd>' + esc(t.iname) + '</dd><dt>Alamat</dt><dd>' + esc(t.addr || '-') + '</dd><dt>Jumlah diterima</dt><dd>' + t.iamt.toLocaleString('id-ID') + ' ' + cur + '</dd></dl></section>' +
        '<section class="card">' + iEst() + '<dl class="kv" style="margin-top:8px"><dt>Estimasi waktu proses</dt><dd>Belum tersedia</dd></dl><p class="small muted">Estimasi waktu hanya ditampilkan bila sudah diverifikasi penyedia yang terhubung.</p></section>' +
        '<label class="chan-one"><input type="checkbox" data-chg="tfCk" ' + (t.ck ? 'checked' : '') + '><span>Saya sudah memeriksa nama, rekening, dan kode SWIFT/BIC penerima.</span></label><div id="terr" class="msg err" role="alert" hidden></div>' +
        '<div class="actions two"><button class="btn btn-ghost" data-act="tfBack">Ubah data</button><button class="btn" data-act="tfISend" ' + (t.busy ? 'disabled' : '') + '>Jalankan simulasi</button></div></div>';
    }
    return '<div class="pad">' + stepsBar(4) + '<div class="result"><div class="big proc">' + ic('clock') + '</div><h1 id="rtitle">Simulasi selesai.</h1><p style="margin-top:6px">Transfer internasional masih PROPOSED FEATURE. Tidak ada uang yang dikirim atau dipotong.</p></div>' +
      '<section class="card"><dl class="kv"><dt>Penerima</dt><dd>' + esc(t.iname) + '</dd><dt>Bank</dt><dd>' + esc(t.bank) + ' (' + co.c + ')</dd><dt>Jumlah diterima</dt><dd>' + t.iamt.toLocaleString('id-ID') + ' ' + cur + '</dd><dt>Uang terpotong</dt><dd>Rp 0</dd><dt>Status</dt><dd>Simulasi, fitur usulan</dd><dt>No. simulasi</dt><dd>' + esc(t.sref) + '</dd></dl></section>' +
      (!S.benef.some(function (b) { return b.acc === t.iacc; }) ? '<button class="btn btn-ghost btn-block" data-act="benefSave">Simpan penerima ini</button>' : '') + '<button class="btn btn-block" data-act="tfDone">Selesai</button></div>';
  }

  var DIR = { '9876543210': 'Ibu Sumiati', '1234567890': 'Budi Santoso', '5551234567': 'Dewi Lestari', '7001122334': 'Andi Pratama', '0012345678': 'Siti Rahayu' };
  var FEE = { btn: 0, bank: 6500, bifast: 2500, online: 6500 };
  var DNAME = { btn: 'Sesama BTN', bank: 'Bank lain', bifast: 'BI-FAST', online: 'Transfer online' };
  function stepsBar(n) {
    return '<p class="steps">' + ['Tujuan', 'Bank', 'Data', 'Cek', 'Hasil'].map(function (x, i) { return i === n ? '<b>' + (i + 1) + '. ' + x + '</b>' : (i + 1) + '. ' + x; }).join(' &gt; ') + '</p>';
  }
  SCREENS.transfer = function () {
    var t = ui.tf;
    if (t.dest === 'intl' && t.step > 0) return tfIntl();
    if (t.step === 0) return tfStart();
    if (t.step === 1) {
      var bk = bankByName(t.bank) || {};
      var bankSel = t.dest === 'btn' ? '<div class="field"><span class="lab">Bank tujuan</span><div class="msg info">Bank BTN</div></div>' :
        '<div class="field"><span class="lab">Bank tujuan</span><div class="bk sel">' + logoB(t.bank, bk.c) + '<span class="t grow"><b>' + esc(t.bank) + '</b><small>' + (BKCAT[bk.c] || '') + '</small></span><button type="button" class="link" data-act="tfPickBank">Ganti</button></div></div>' +
        '<div class="field"><label for="tdest">Jenis transfer</label><select id="tdest" data-in="tf" name="dest">' + ['bifast', 'bank', 'online'].map(function (d) { return '<option value="' + d + '"' + (t.dest === d ? ' selected' : '') + '>' + DNAME[d] + '</option>'; }).join('') + '</select></div>';
      return '<div class="pad">' + stepsBar(2) + hint('Langkah 3 dari 5: isi nomor rekening dan jumlah uang.') + '<h1>' + DNAME[t.dest] + '</h1>' +
        '<form data-form="tfNext" novalidate class="stack">' + bankSel +
        '<div class="field"><label for="tacc">Nomor rekening tujuan</label><input id="tacc" data-in="tf" name="acc" inputmode="numeric" maxlength="16" autocomplete="off" value="' + esc(t.acc) + '"><div class="namebox" id="nameBox" aria-live="polite"></div></div>' +
        '<div class="field"><label for="tamt">Jumlah uang (Rp)</label><input id="tamt" data-in="tf" name="amount" inputmode="numeric" autocomplete="off" value="' + (t.amount ? t.amount.toLocaleString('id-ID') : '') + '"><p class="hint">Saldo Anda ' + rp(S.balance) + '. Minimal Rp 10.000.</p></div>' +
        '<div class="field"><label for="tnote">Catatan (boleh kosong)</label><input id="tnote" data-in="tf" name="note" maxlength="50" value="' + esc(t.note) + '"></div>' +
        '<p id="feeLine"><b>Biaya admin: ' + rp(FEE[t.dest]) + '</b> (terlihat sebelum Anda konfirmasi)</p>' + (t.dest === 'online' ? '<p class="small muted">Transfer online hanya berjalan jika bank penerima mendukung (data contoh).</p>' : '') +
        '<div id="terr" class="msg err" role="alert" hidden></div>' +
        '<details><summary class="link">Nomor rekening contoh untuk demo</summary><ul style="margin:6px 0 0;padding-left:20px">' + Object.keys(DIR).map(function (k) { return '<li>' + k + ' (' + DIR[k] + ')</li>'; }).join('') + '</ul></details>' +
        '<div class="actions two"><button type="button" class="btn btn-ghost" data-act="tfBack">Kembali</button><button type="submit" class="btn">Lanjut</button></div></form></div>';
    }
    if (t.step === 2) {
      var fee = FEE[t.dest], total = t.amount + fee;
      return '<div class="pad">' + stepsBar(3) + hint('Langkah 4 dari 5: periksa dulu. Uang belum dikirim.') + '<h1>Periksa sebelum kirim</h1>' +
        '<section class="card"><dl class="kv"><dt>Nama penerima</dt><dd>' + esc(t.name) + '</dd><dt>Bank tujuan</dt><dd>' + esc(t.dest === 'btn' ? 'Bank BTN' : t.bank) + '</dd><dt>Nomor rekening</dt><dd>' + esc(t.acc) + '</dd><dt>Jenis</dt><dd>' + DNAME[t.dest] + '</dd><dt>Jumlah transfer</dt><dd>' + rp(t.amount) + '</dd><dt>Biaya admin</dt><dd>' + rp(fee) + '</dd></dl><hr class="sep"><dl class="kv"><dt><b>Total dipotong</b></dt><dd class="total">' + rp(total) + '</dd></dl></section>' +
        (total >= 5000000 ? '<div class="msg info">Transaksi nilai besar. Anda akan diminta PIN untuk verifikasi keamanan.</div>' : '') +
        '<div class="field"><label for="tsim">Hasil simulasi (khusus demo)</label><select id="tsim" data-in="tf" name="sim"><option value="ok">Berhasil</option><option value="proc"' + (t.sim === 'proc' ? ' selected' : '') + '>Sedang diproses</option><option value="fail"' + (t.sim === 'fail' ? ' selected' : '') + '>Belum berhasil</option></select></div>' +
        '<div class="actions two"><button class="btn btn-ghost" data-act="tfBack">Ubah data</button><button class="btn" data-act="tfSend" ' + (t.busy ? 'disabled' : '') + '>Ya, kirim sekarang</button></div></div>';
    }
    var r = t.res, tx = S.tx.filter(function (x) { return x.id === t.txid; })[0] || {};
    var title = r === 'ok' ? 'Transfer berhasil.' : r === 'proc' ? 'Transfer sedang diproses.' : 'Transfer belum berhasil.';
    var body = r === 'ok' ? 'Uang sudah terkirim ke ' + esc(t.name) + '.' : r === 'proc' ? 'Jangan ulangi transaksi sebelum status diperbarui.' : 'Saldo dan status transaksi sedang diperiksa. Saldo Anda tidak berkurang.';
    return '<div class="pad">' + stepsBar(4) + '<div class="result"><div class="big ' + (r === 'ok' ? '' : r) + '">' + ic(r === 'ok' ? 'check' : r === 'proc' ? 'clock' : 'alert') + '</div><h1 id="rtitle">' + title + '</h1><p style="margin-top:6px">' + body + '</p></div>' +
      '<section class="card"><dl class="kv"><dt>Penerima</dt><dd>' + esc(t.name) + '</dd><dt>Jumlah</dt><dd>' + rp(t.amount) + '</dd><dt>Uang terpotong</dt><dd id="ded">' + rp(tx.deducted || 0) + '</dd><dt>Status</dt><dd id="rst">' + ST[tx.status || r] + '</dd><dt>No. referensi</dt><dd>' + esc(tx.ref || '-') + '</dd><dt>Waktu</dt><dd>' + fmtDT(tx.date || new Date().toISOString()) + '</dd></dl></section>' +
      (r === 'proc' ? '<button class="btn btn-block" data-act="tfRefresh">Perbarui status (demo)</button>' : '') +
      (r === 'fail' ? '<button class="btn btn-block" data-act="tfRetry">Coba lagi</button>' : '') +
      (r !== 'fail' && !S.benef.some(function (b) { return b.acc === t.acc; }) ? '<button class="btn btn-ghost btn-block" data-act="benefSave">Simpan penerima ini</button>' : '') +
      (r !== 'ok' ? '<button class="btn btn-ghost btn-block" data-act="reportTx" data-id="' + esc(tx.id || '') + '">Lapor masalah transaksi ini</button>' : '') +
      '<button class="btn btn-block ' + (r === 'ok' ? '' : 'btn-ghost') + '" data-act="tfDone">Selesai</button></div>';
  };

  /* ----- QRIS ----- */
  var MERCH = [['Warung Bu Sari', 25000], ['Minimarket Sejahtera', 87500], ['Kedai Kopi Senja', 42000], ['Apotek Sehat', 63000]];
  SCREENS.qris = function () {
    var q = ui.qr;
    var tabs = '<div class="tabs" role="tablist">' + [['scan', 'Scan QRIS'], ['mine', 'QRIS Saya'], ['hist', 'Riwayat']].map(function (t) { return '<button role="tab" aria-selected="' + (q.tab === t[0]) + '" class="' + (q.tab === t[0] ? 'on' : '') + '" data-act="qrTab" data-v="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>';
    if (q.tab === 'mine') {
      return '<div class="pad">' + tabs + '<div class="qrbox"><canvas id="myqr" role="img" aria-label="Contoh kode QR"></canvas><p><b>Rekening Utama | **** 7890</b></p><p class="small muted" style="text-align:center">QR contoh untuk demo. Ini bukan kode pembayaran asli.</p></div><div class="actions two"><button class="btn" data-act="qrSave">' + ic('download') + 'Simpan QR</button><button class="btn btn-ghost" data-act="qrShare">' + ic('share') + 'Bagikan</button></div></div>';
    }
    if (q.tab === 'hist') {
      var l = sorted().filter(function (t) { return t.cat === 'qris' && (q.hr === 'all' || new Date(t.date).getTime() >= Date.now() - Number(q.hr) * DAY) && (!q.hq || (t.desc + ' ' + t.ref).toLowerCase().indexOf(q.hq.toLowerCase()) >= 0); });
      return '<div class="pad">' + tabs + '<div class="row"><div class="field grow"><label for="hq">Cari nama toko atau nomor referensi</label><input id="hq" type="search" data-in="qh" name="hq" value="' + esc(q.hq) + '"></div><div class="field"><label for="hr">Periode</label><select id="hr" data-in="qh" name="hr"><option value="7"' + (q.hr === '7' ? ' selected' : '') + '>7 hari</option><option value="30"' + (q.hr === '30' ? ' selected' : '') + '>30 hari</option><option value="all"' + (q.hr === 'all' ? ' selected' : '') + '>Semua</option></select></div></div><div id="qhl">' + (l.length ? l.map(txRow).join('') : '<div class="msg info">Belum ada pembayaran QRIS pada filter ini.</div>') + '</div></div>';
    }
    if (q.phase === 'confirm') {
      return '<div class="pad"><h1>Konfirmasi pembayaran</h1><section class="card"><dl class="kv"><dt>Nama toko</dt><dd>' + esc(q.merchant) + '</dd><dt>Dibayar dari</dt><dd>Tabungan Utama</dd><dt>Saldo saat ini</dt><dd>' + rp(S.balance) + '</dd></dl></section>' +
        '<form data-form="qrPay" novalidate class="stack"><div class="field"><label for="qamt">Jumlah bayar (Rp)</label><input id="qamt" data-in="qamt" inputmode="numeric" value="' + q.amount.toLocaleString('id-ID') + '"></div><div id="qerr" class="msg err" role="alert" hidden></div><div class="actions two"><button type="button" class="btn btn-ghost" data-act="qrCancel">Batal</button><button class="btn" type="submit" ' + (q.busy ? 'disabled' : '') + '>Bayar sekarang</button></div></form></div>';
    }
    if (q.phase === 'done') {
      var tx = S.tx.filter(function (x) { return x.id === q.txid; })[0] || {};
      return '<div class="pad"><div class="result"><div class="big">' + ic('check') + '</div><h1>Pembayaran berhasil.</h1></div><section class="card"><dl class="kv"><dt>Toko</dt><dd>' + esc(q.merchant) + '</dd><dt>Jumlah</dt><dd>' + rp(tx.amount || 0) + '</dd><dt>Status</dt><dd>Berhasil</dd><dt>No. referensi</dt><dd>' + esc(tx.ref || '') + '</dd></dl></section><div class="actions two"><button class="btn btn-ghost" data-act="qrHist">Lihat riwayat QRIS</button><button class="btn" data-go="home">Selesai</button></div></div>';
    }
    return '<div class="pad">' + tabs + hint('Arahkan kamera ke kode QR di toko. Jika kamera tidak bisa dipakai, tekan Simulasi pindai.') +
      '<div class="viewfinder" id="vf"><video id="vid" playsinline muted hidden></video><i class="corner c1"></i><i class="corner c2"></i><i class="corner c3"></i><i class="corner c4"></i><i class="scan"></i><p id="vmsg" style="position:relative">Arahkan kamera ke kode QRIS</p></div>' +
      '<div class="actions"><button class="btn" data-act="qrCam">' + ic('camera') + 'Aktifkan kamera</button><button class="btn btn-red" data-act="qrSim">Simulasi pindai (demo)</button>' +
      '<label class="btn btn-ghost" style="cursor:pointer">' + ic('file') + 'Pilih gambar QR contoh<input type="file" accept="image/*" data-chg="qrFile" hidden></label></div>' +
      '<p class="small muted">Prototipe tidak membaca kode QR sungguhan. Pemindaian dan gambar yang dipilih hanya memicu toko contoh.</p></div>';
  };

  /* ----- top up dan tagihan ----- */
  var AMTS = [20000, 50000, 100000, 200000, 500000];
  function relDue(iso) {
    var d = Math.round((new Date(iso + 'T12:00:00') - Date.now()) / DAY);
    return d < 0 ? 'Lewat ' + (-d) + ' hari' : d === 0 ? 'Jatuh tempo hari ini' : d + ' hari lagi';
  }
  function tpListHtml() {
    var q = norm((ui.tp.bq || '').trim()), G = [['id', 'E-wallet Indonesia'], ['intl', 'Dompet digital internasional'], ['lain', 'Pulsa dan paket data']];
    var out = G.map(function (g) {
      var items = PROV.filter(function (p) { return p.grp === g[0] && (!q || norm(p.name + ' ' + p.type + ' ' + g[1]).indexOf(q) >= 0); });
      if (!items.length) return '';
      return '<h3 class="az">' + g[1] + '</h3>' + (g[0] === 'intl' ? '<p class="small muted" style="margin-bottom:6px">Bukan tujuan top up. Ada yang untuk transfer internasional, pembayaran merchant, atau kartu terhubung. Semua PROPOSED FEATURE.</p>' : '') +
        '<div>' + items.map(function (p) { var v = S.votes[p.id] || 0; return '<button class="svc" data-act="tpProv" data-id="' + p.id + '">' + ic(p.ico) + '<span class="t"><b>' + esc(p.name) + '</b><br><span class="muted small">' + esc(p.type) + '</span></span>' + (p.ok ? '<span class="tag">Contoh tersedia</span>' : '<span class="tag prop">PROPOSED FEATURE' + (v ? ' (' + v + ')' : '') + '</span>') + '</button>'; }).join('') + '</div>';
    }).join('');
    return out || '<div class="msg info">Tidak ada hasil. Coba nama lain.</div>';
  }
  SCREENS.topup = function () {
    var t = ui.tp;
    var tabs = '<div class="tabs two" role="tablist">' + [['topup', 'Top Up'], ['bill', 'Bayar Tagihan']].map(function (x) { return '<button role="tab" aria-selected="' + (t.tab === x[0]) + '" class="' + (t.tab === x[0] ? 'on' : '') + '" data-act="tpTab" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>';
    if (t.tab === 'bill') {
      return '<div class="pad">' + tabs + hint('Tagihan yang sudah disimpan tidak perlu diisi ulang.') + '<h2>Tagihan tersimpan</h2><div class="stack">' + (S.bills.length ? S.bills.map(function (b) {
        return '<div class="card"><div class="row between"><h3>' + esc(b.name) + '</h3><b>' + rp(b.amount) + '</b></div><p class="small muted">' + esc(b.type) + ' | No. ' + esc(b.cust) + '</p><p><b>Jatuh tempo ' + fmtD(b.due + 'T12:00:00') + '</b> (' + relDue(b.due) + ')</p>' +
          '<div class="setrow" style="border:0;min-height:48px"><span>Ingatkan saya</span><label class="switch"><input type="checkbox" data-in="billRemind" data-id="' + b.id + '" ' + (b.remind ? 'checked' : '') + ' aria-label="Pengingat ' + esc(b.name) + '"><i></i></label></div>' +
          '<div class="actions two"><button class="btn" data-act="billPay" data-id="' + b.id + '">Bayar</button><button class="btn btn-ghost" data-act="billDel" data-id="' + b.id + '">Hapus</button></div></div>'; }).join('') : '<p class="muted">Belum ada tagihan tersimpan.</p>') + '</div><button class="btn btn-block" data-act="billAdd">' + ic('plus') + 'Tambah tagihan</button></div>';
    }
    if (t.step === 0) {
      return '<div class="pad">' + tabs + hint('Pilih dulu tujuan top up.') + '<h2>Pilih tujuan</h2><div class="field search"><label for="tpq" class="sr">Cari e-wallet</label><span class="sico">' + ic('search') + '</span><input id="tpq" type="search" data-in="tpq" placeholder="Cari e-wallet, pulsa, atau paket data" value="' + esc(t.bq || '') + '" autocomplete="off"></div><div id="tpl">' + tpListHtml() + '</div>' +
        '<p class="small muted">Hanya penyedia berlabel contoh tersedia yang bisa dicoba. Penyedia PROPOSED FEATURE belum tersedia dan tidak ada kerja sama aktif.</p></div>';
    }
    if (t.step === 1) {
      var p = PROV.filter(function (x) { return x.id === t.prov; })[0];
      return '<div class="pad">' + tabs + '<h1>' + p.name + '</h1><form data-form="tpNext" novalidate class="stack"><div class="field"><label for="tpn">' + (p.kind === 'pulsa' ? 'Nomor HP' : 'Nomor HP akun ' + p.name) + '</label><input id="tpn" data-in="tpn" inputmode="numeric" maxlength="13" value="' + esc(t.number) + '" placeholder="08xxxxxxxxxx"></div>' +
        '<div class="field"><span class="lab">Pilih nominal</span><div class="pills">' + AMTS.map(function (a) { return '<button type="button" class="pill ' + (t.amount === a ? 'on' : '') + '" data-act="tpAmt" data-a="' + a + '">' + rp(a) + '</button>'; }).join('') + '</div></div>' +
        '<p><b>Biaya layanan: ' + rp(1000) + '</b> (contoh)</p><div id="terr" class="msg err" role="alert" hidden></div><div class="actions two"><button type="button" class="btn btn-ghost" data-act="tpBack">Kembali</button><button class="btn" type="submit">Lanjut</button></div></form></div>';
    }
    if (t.step === 2) {
      var pr = PROV.filter(function (x) { return x.id === t.prov; })[0], total = t.amount + 1000;
      return '<div class="pad">' + tabs + '<h1>Periksa sebelum bayar</h1><section class="card"><dl class="kv"><dt>Tujuan</dt><dd>' + pr.name + '</dd><dt>Nomor</dt><dd>' + esc(t.number) + '</dd><dt>Nominal</dt><dd>' + rp(t.amount) + '</dd><dt>Biaya layanan</dt><dd>' + rp(1000) + '</dd></dl><hr class="sep"><dl class="kv"><dt><b>Total</b></dt><dd class="total">' + rp(total) + '</dd></dl></section>' +
        '<div class="field"><label for="tpsim">Hasil simulasi (khusus demo)</label><select id="tpsim" data-in="tpsim"><option value="ok">Berhasil</option><option value="proc"' + (t.sim === 'proc' ? ' selected' : '') + '>Saldo terpotong, tujuan belum menerima</option><option value="fail"' + (t.sim === 'fail' ? ' selected' : '') + '>Belum berhasil, saldo tidak terpotong</option></select></div>' +
        '<div class="actions two"><button class="btn btn-ghost" data-act="tpBack">Ubah</button><button class="btn" data-act="tpSend" ' + (t.busy ? 'disabled' : '') + '>Ya, bayar sekarang</button></div></div>';
    }
    var r = t.res, tx = S.tx.filter(function (x) { return x.id === t.txid; })[0] || {};
    var refund = r === 'ok' ? 'Tidak diperlukan' : r === 'fail' ? 'Tidak ada uang yang terpotong' : 'Belum ada pengembalian. Perkiraan waktu belum tersedia dari BTN.';
    return '<div class="pad"><div class="result"><div class="big ' + (r === 'ok' ? '' : r) + '">' + ic(r === 'ok' ? 'check' : r === 'proc' ? 'clock' : 'alert') + '</div><h1>' + (r === 'ok' ? 'Top up berhasil.' : r === 'proc' ? 'Top up sedang diproses.' : 'Top up belum berhasil.') + '</h1></div>' +
      '<section class="card"><dl class="kv"><dt>Uang terpotong</dt><dd>' + rp(tx.deducted || 0) + '</dd><dt>Status</dt><dd>' + ST[tx.status || r] + '</dd><dt>No. referensi</dt><dd>' + esc(tx.ref || '') + '</dd><dt>Status pengembalian</dt><dd>' + refund + '</dd></dl></section>' +
      (r === 'proc' ? '<button class="btn btn-block" data-act="tpRefresh">Perbarui status (demo)</button><button class="btn btn-red btn-block" data-act="reportTx" data-id="' + esc(tx.id || '') + '" data-pri="1">Lapor uang terpotong (prioritas)</button>' : '') +
      '<button class="btn btn-ghost btn-block" data-act="tpDone">Selesai</button></div>';
  };

  /* ----- tabungan ----- */
  var SCHED = { none: 'Tanpa jadwal', daily: 'Harian', weekly: 'Mingguan', monthly: 'Bulanan' };
  function estimate(g) {
    var rem = g.target - g.current;
    if (rem <= 0) return 'Target tercapai';
    if (!g.sched || g.sched === 'none' || !g.amt) return 'Belum ada jadwal otomatis';
    var n = Math.ceil(rem / g.amt), d = new Date();
    if (g.sched === 'daily') d.setDate(d.getDate() + n); else if (g.sched === 'weekly') d.setDate(d.getDate() + 7 * n); else d.setMonth(d.getMonth() + n);
    return 'Perkiraan selesai ' + fmtD(d.toISOString()) + ' (' + n + ' kali setor)';
  }
  SCREENS.tabungan = function () {
    var tot = S.goals.reduce(function (a, g) { return a + g.current; }, 0);
    return '<div class="pad">' + hint('Tabungan membantu menyisihkan uang sedikit demi sedikit.') +
      '<section class="card navy"><p class="label">Tabungan Saya</p><div class="bal-row"><strong class="balance">' + (S.hide ? 'Rp ••••••••' : rp(tot)) + '</strong></div><p class="acc-line">Total dari ' + S.goals.length + ' target. Saldo rekening utama ' + (S.hide ? 'Rp ••••' : rp(S.balance)) + '.</p></section>' +
      '<h2>Target tabungan</h2><div class="stack">' + (S.goals.length ? S.goals.map(function (g) {
        var pc = Math.min(100, Math.round(g.current / g.target * 100));
        return goalCard(g) + '<dl class="kv small"><dt>Sisa yang dibutuhkan</dt><dd>' + rp(Math.max(0, g.target - g.current)) + '</dd><dt>Jadwal</dt><dd>' + SCHED[g.sched || 'none'] + (g.amt && g.sched !== 'none' ? ' ' + rp(g.amt) : '') + '</dd></dl><p class="small" style="margin-top:6px"><b>' + estimate(g) + '</b></p>' +
          '<div class="actions" style="grid-template-columns:1fr 1fr;gap:6px"><button class="btn btn-sm" data-act="saveAdd" data-id="' + g.id + '">Tambah tabungan</button><button class="btn btn-sm btn-ghost" data-act="saveOut" data-id="' + g.id + '">Tarik</button><button class="btn btn-sm btn-ghost" data-act="goalEdit" data-id="' + g.id + '">Atur target</button><button class="btn btn-sm btn-ghost" data-act="autoRun" data-id="' + g.id + '">Simulasi setoran otomatis</button></div></div>'; }).join('') : '<p class="muted">Belum ada target. Buat target pertama Anda.</p>') + '</div>' +
      '<button class="btn btn-block" data-act="goalNew">' + ic('plus') + 'Buat target baru</button>' +
      '<h2>Riwayat tabungan</h2><div>' + (S.sHist.length ? S.sHist.slice().sort(function (a, b) { return new Date(b.date) - new Date(a.date); }).slice(0, 15).map(function (h) { var g = S.goals.filter(function (x) { return x.id === h.goal; })[0]; return '<div class="setrow"><span class="t"><b>' + (h.type === 'in' ? 'Setoran' : 'Penarikan') + ' ' + esc(g ? g.name : 'target dihapus') + '</b><span>' + fmtDT(h.date) + '</span></span><b style="color:' + (h.type === 'in' ? 'var(--navy)' : 'var(--red-700)') + '">' + (h.type === 'in' ? '+' : '-') + rp(h.amount) + '</b></div>'; }).join('') : '<p class="muted">Belum ada riwayat.</p>') + '</div></div>';
  };

  /* ----- semua layanan ----- */
  var SVC = [
    ['TRANSAKSI', [['Transfer', 'go:transfer'], ['BI-FAST', 'go:transfer:bifast'], ['QRIS', 'go:qris'], ['Top Up', 'go:topup:topup'], ['Pembayaran', 'go:topup:bill']]],
    ['REKENING', [['Informasi saldo', 'go:rekening'], ['Mutasi rekening (riwayat uang masuk dan keluar)', 'go:rekening'], ['Laporan rekening', 'stmt'], ['Bukti transaksi', 'receipt']]],
    ['KREDIT DAN KPR', [['Informasi KPR', 'info:kpr'], ['Simulasi cicilan', 'kprsim'], ['Status pengajuan', 'info:kpr'], ['Jadwal angsuran', 'info:kpr'], ['Pelunasan', 'info:kpr']]],
    ['INVESTASI', [['Informasi SBN ritel', 'info:inv'], ['ORI', 'info:inv'], ['SBR', 'info:inv'], ['Sukuk', 'info:inv'], ['Reksadana', 'info:inv']]],
    ['LAYANAN LAINNYA', [['Pajak', 'info:oth'], ['Asuransi', 'info:oth'], ['Pembelian digital', 'go:topup:topup'], ['Layanan BTN lainnya', 'info:oth']]]
  ];
  SCREENS.layanan = function () {
    var q = ui.ly.q.toLowerCase();
    var out = SVC.map(function (g) {
      var items = g[1].filter(function (i) { return !q || i[0].toLowerCase().indexOf(q) >= 0 || g[0].toLowerCase().indexOf(q) >= 0; });
      if (!items.length) return '';
      return '<section class="svc-group"><h3>' + g[0] + '</h3>' + items.map(function (i) {
        var proto = /^info:(inv|kpr|oth)/.test(i[1]);
        return '<button class="svc" data-act="svc" data-a="' + i[1] + '" data-n="' + esc(i[0]) + '">' + ic(i[1].indexOf('go:') === 0 ? 'chev' : 'file') + '<span class="t">' + esc(i[0]) + '</span>' + (proto ? '<span class="tag prop">Usulan layanan</span>' : '') + '</button>'; }).join('') + '</section>';
    }).join('');
    return '<div class="pad"><h1>Semua Layanan</h1><div class="field"><label for="lq">Cari layanan</label><input id="lq" type="search" data-in="lq" value="' + esc(ui.ly.q) + '" placeholder="Contoh: tagihan"></div><div id="lylist">' + (out || '<div class="msg info">Layanan tidak ditemukan.</div>') + '</div></div>';
  };

  /* ----- profil ----- */
  function sw(id, label, desc, on, extra) {
    return '<div class="setrow"><span class="t"><b>' + label + '</b>' + (desc ? '<span>' + desc + '</span>' : '') + '</span><label class="switch"><input type="checkbox" data-in="' + id + '" ' + (on ? 'checked' : '') + ' aria-label="' + esc(label) + '"><i></i></label></div>';
  }
  function row(label, desc, act) { return '<button class="svc" data-act="' + act + '"><span class="t"><b>' + label + '</b>' + (desc ? '<br><span class="muted small">' + desc + '</span>' : '') + '</span>' + ic('chev') + '</button>'; }
  SCREENS.profil = function () {
    return '<div class="pad"><section class="card navy"><h2>Bapak/Ibu Pengguna</h2><p class="acc-line">ID pengguna contoh | Tabungan Utama **** 7890</p></section>' +
      '<section><h2>Tampilan dan kemudahan</h2>' + sw('theme', 'Mode malam', 'Layar gelap, nyaman di malam hari', S.theme === 'dark') + sw('simple', 'Mode Sederhana', 'Tombol besar, menu lebih sedikit, bahasa mudah', S.simple) +
      '<div class="setrow"><span class="t"><b>Ukuran huruf</b><span>Saat ini: ' + ['Normal', 'Besar', 'Sangat besar'][S.fs] + '</span></span><span class="row"><button class="btn btn-sm btn-ghost" data-act="fsDown" aria-label="Perkecil huruf" ' + (S.fs === 0 ? 'disabled' : '') + '>A-</button><button class="btn btn-sm" data-act="fsUp" aria-label="Perbesar huruf" ' + (S.fs === 2 ? 'disabled' : '') + '>A+</button></span></div>' + '</section>' +
      '<section><h2>Keamanan</h2>' + row('Ubah kata sandi', '', 'chgPw') + row('Ubah email', 'bu****@mail.com', 'chgEmail') + row('Ubah nomor HP', '0812 **** 3456', 'chgPhone') + row('Pengaturan PIN', 'Alternatif jika wajah gagal', 'pinSet') +
      sw('bio', 'Masuk dengan sidik jari atau wajah', 'PIN tetap tersedia sebagai cadangan', S.bio) + sw('randPad', 'Acak posisi angka keypad PIN', 'Mati: posisi angka tetap, lebih mudah', S.randPad) + row('Perangkat tepercaya', S.devices.length + ' perangkat', 'devices') + '</section>' +
      '<section><h2>Notifikasi dan privasi</h2>' + sw('n_trx', 'Notifikasi transaksi', '', S.nset.trx) + sw('n_promo', 'Info promo', '', S.nset.promo) + sw('n_sec', 'Peringatan keamanan', '', S.nset.security) + sw('p_share', 'Bagikan data untuk penawaran', '', S.priv.share) + sw('p_ads', 'Iklan sesuai minat', '', S.priv.ads) + '</section>' +
      '<section class="stack"><button class="btn btn-block" data-go="bantuan">' + ic('help') + 'Bantuan dan pengaduan</button><button class="btn btn-ghost btn-block" data-act="resetDemo">Reset data demo</button><button class="btn btn-ghost btn-block" data-act="logout">' + ic('logout') + 'Keluar</button></section></div>';
  };

  /* ----- bantuan ----- */
  var FAQ = [
    ['Uang saya terpotong tetapi belum sampai. Apa yang harus dilakukan?', 'Catat nomor referensi di Riwayat. Buka Bantuan, pilih Lapor masalah, lalu pilih kategori Uang terpotong belum diterima. Laporan ini ditandai prioritas.'],
    ['Kode OTP tidak masuk.', 'Pilih saluran lain (SMS, WhatsApp, atau email) di layar verifikasi, lalu kirim ulang setelah hitung mundur selesai.'],
    ['Wajah atau sidik jari tidak terbaca.', 'Gunakan PIN. Tombol PIN selalu tersedia di layar masuk.'],
    ['Saya lupa kata sandi.', 'Tekan Lupa kata sandi di layar masuk. Pemulihan bisa dilakukan lewat aplikasi, tanpa ke cabang selama diizinkan BTN.'],
    ['Bagaimana pindah dari aplikasi BTN Mobile yang lama?', 'Tiga langkah: 1) Buka aplikasi baru dan masuk. 2) Verifikasi perangkat lewat kode. 3) Data rekening tampil otomatis.'],
    ['Biaya transfer berapa?', 'Biaya ditampilkan sebelum Anda menekan konfirmasi. Angka di demo ini hanya contoh.']
  ];
  var TSTEP = ['Laporan diterima', 'Sedang diperiksa', 'Menunggu tindak lanjut', 'Selesai'];
  SCREENS.bantuan = function () {
    var h = ui.hp;
    var tabs = '<div class="tabs" role="tablist">' + [['menu', 'Bantuan'], ['report', 'Lapor masalah'], ['track', 'Pantau laporan']].map(function (t) { return '<button role="tab" aria-selected="' + (h.tab === t[0]) + '" class="' + (h.tab === t[0] ? 'on' : '') + '" data-act="hpTab" data-v="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>';
    if (h.tab === 'report') {
      var pre = h.pre || {};
      return '<div class="pad">' + tabs + '<h1>Lapor masalah</h1><form data-form="report" novalidate class="stack">' +
        '<div class="field"><label for="rc">Kategori</label><select id="rc" name="cat"><option value="">Pilih kategori</option><option value="pri"' + (pre.pri ? ' selected' : '') + '>Uang terpotong belum diterima (prioritas)</option><option>Transfer gagal atau tertunda</option><option>Tidak bisa masuk atau OTP</option><option>QRIS</option><option>Top up</option><option>Saran fitur</option><option>Lainnya</option></select></div>' +
        '<div class="field"><label for="rrf">Nomor referensi transaksi (boleh kosong)</label><input id="rrf" name="ref" value="' + esc(pre.ref || '') + '"></div>' +
        '<div class="field"><label for="rd">Ceritakan masalahnya</label><textarea id="rd" name="desc" maxlength="500"></textarea></div>' +
        '<div class="field"><label for="ra">Lampiran (boleh kosong)</label><input id="ra" type="file" name="file" accept="image/*,.pdf"></div>' +
        '<label class="row" style="min-height:44px"><input type="checkbox" name="human" style="width:22px;height:22px"> Saya ingin dihubungi petugas</label>' +
        '<div id="rerr" class="msg err" role="alert" hidden></div><button class="btn btn-block" type="submit">Kirim laporan</button><p class="small muted">Demo: tidak ada laporan nyata yang terkirim. Nomor tiket hanya contoh.</p></form></div>';
    }
    if (h.tab === 'track') {
      return '<div class="pad">' + tabs + '<h1>Pantau laporan</h1><div class="stack">' + (S.tickets.length ? S.tickets.map(function (t) {
        return '<div class="card"><div class="row between"><h3>' + esc(t.no) + '</h3><span class="tag ' + (t.pri ? 'prop' : '') + '">' + (t.pri ? 'Prioritas' : 'Biasa') + '</span></div><p class="small muted">' + esc(t.cat) + ' | Dikirim ' + fmtDT(t.date) + (t.ref ? ' | Ref ' + esc(t.ref) : '') + '</p><p style="margin-top:4px">Status: <b>' + TSTEP[t.step] + '</b></p>' +
          '<div class="stepper">' + TSTEP.map(function (s, i) { return '<div class="' + (i < t.step ? 'done' : i === t.step ? 'now' : '') + (t.step === 3 && i === 3 ? ' done' : '') + '"><i></i>' + s + '</div>'; }).join('') + '</div>' +
          '<p class="small muted" style="margin-top:8px">Target waktu respons: akan diisi BTN (belum ada angka resmi).' + (t.human ? ' Anda meminta dihubungi petugas.' : '') + '</p>' +
          (t.step < 3 ? '<button class="btn btn-sm btn-ghost" style="margin-top:8px" data-act="tkAdv" data-id="' + t.no + '">Majukan status (demo)</button>' : '') + '</div>'; }).join('') : '<div class="msg info">Belum ada laporan. Buat laporan di tab Lapor masalah.</div>') + '</div></div>';
    }
    return '<div class="pad">' + tabs + '<h1>Bantuan</h1><div>' +
      '<button class="svc" data-act="helpWA">' + ic('chat') + '<span class="t"><b>WhatsApp bantuan resmi</b><br><span class="muted small">Nomor resmi diisi BTN saat integrasi</span></span></button>' +
      '<button class="svc" data-act="helpCC">' + ic('phone') + '<span class="t"><b>Contact center</b><br><span class="muted small">Info antrean dan minta dihubungi balik</span></span></button>' +
      '<button class="svc" data-act="hpTab" data-v="report">' + ic('alert') + '<span class="t"><b>Lapor masalah</b></span></button>' +
      '<button class="svc" data-act="hpTab" data-v="track">' + ic('clock') + '<span class="t"><b>Pantau laporan</b></span></button>' +
      '<button class="svc" data-act="suggest">' + ic('plus') + '<span class="t"><b>Usulkan fitur</b></span></button></div>' +
      '<h2>Pertanyaan yang sering muncul</h2><div>' + FAQ.map(function (f) { return '<details class="faq"><summary>' + esc(f[0]) + '</summary><p>' + esc(f[1]) + '</p></details>'; }).join('') + '</div></div>';
  };

  /* ---------- kerangka: topbar, nav, render ---------- */
  var TITLES = { home: '', rekening: 'Rekening', transfer: 'Transfer', qris: 'QRIS', profil: 'Profil', topup: 'Top Up dan Tagihan', tabungan: 'Tabungan', layanan: 'Semua Layanan', bantuan: 'Bantuan dan pengaduan' };
  function unreadCount() { return S.notifs.filter(function (n) { return !n.read; }).length; }
  function renderTop() {
    var s = ui.screen, bar = $('#topbar'), home = s === 'home', main = MAIN.indexOf(s) >= 0 && !ui.stack.length;
    var left = home ? '<button class="avatar" data-go="profil" aria-label="Profil">' + ic('user') + '</button>' : main ? '<span class="logo-mini" title="Logo placeholder">BALÉ BTN</span>' : '<button class="icon-btn" data-act="back" aria-label="Kembali">' + ic('back') + '</button>';
    var ttl = home ? '<span class="ttl hello"><small>Selamat ' + greetWord() + ', </small><b>Bapak/Ibu</b></span>' : '<span class="ttl">' + esc(TITLES[s] || '') + '</span>';
    bar.innerHTML = '<div class="top-row">' + left + ttl +
      themeBtn() + '<button class="icon-btn" data-act="bell" aria-label="Notifikasi, ' + unreadCount() + ' belum dibaca">' + ic('bell') + (unreadCount() ? '<i class="dot"></i>' : '') + '</button>' +
      '<button class="icon-btn" data-go="bantuan" aria-label="Bantuan">' + ic('help') + '</button>' + (home ? '<button class="icon-btn" data-go="profil" aria-label="Pengaturan">' + ic('gear') + '</button>' : '') + '</div>';
  }
  function renderNav() {
    var s = ui.screen, items = [['home', 'Beranda', 'home'], ['rekening', 'Rekening', 'wallet'], ['transfer', 'Transfer', 'send'], ['qris', 'QRIS', 'qr'], ['profil', 'Profil', 'user']];
    $('#bottomnav').innerHTML = items.map(function (i) {
      var on = s === i[0] || (i[0] === 'home' && ['topup', 'tabungan', 'layanan'].indexOf(s) >= 0 && false);
      if (i[0] === 'qris') return '<button class="nav-btn nav-qr ' + (on ? 'on' : '') + '" data-go="qris" aria-label="QRIS" ' + (on ? 'aria-current="page"' : '') + '><span class="circle">' + ic('qr') + '</span><span>QRIS</span></button>';
      return '<button class="nav-btn ' + (on ? 'on' : '') + '" data-go="' + i[0] + '" ' + (on ? 'aria-current="page"' : '') + '>' + ic(i[2]) + '<span>' + i[1] + '</span></button>';
    }).join('');
  }
  function render(keepScroll) {
    var s = ui.screen, noChrome = isAuth(s);
    var root = document.documentElement;
    root.className = 'fs' + S.fs + (S.theme === 'dark' ? ' dark' : '');
    var mt = document.querySelector('meta[name=theme-color]'); if (mt) mt.setAttribute('content', S.theme === 'dark' ? '#0B1226' : '#0B2D69');
    $('#app').classList.toggle('simple', !!S.simple);
    $('#topbar').hidden = noChrome; $('#bottomnav').hidden = noChrome;
    if (!noChrome) { renderTop(); renderNav(); }
    var sc = $('#screen'), top = sc.scrollTop;
    sc.innerHTML = SCREENS[s]();
    sc.classList.remove('enter'); void sc.offsetWidth; if (!keepScroll) sc.classList.add('enter');
    sc.scrollTop = keepScroll ? top : 0;
    if (AFTER[s]) AFTER[s]();
  }
  AFTER.qris = function () { var c = $('#myqr'); if (c) drawQR(c, 'bale-demo-qr-' + (S.tx.length % 1)); };
  AFTER.rekening = function () { animateStats(); };
  AFTER.transfer = function () { if (ui.tf.step === 1) nameCheck(); };
  AFTER.otp = function () { };

  function go(name, keep) {
    stopCam(); closeAllModals();
    if (name === ui.screen && MAIN.indexOf(name) < 0) { render(); return; }
    if (MAIN.indexOf(name) >= 0) ui.stack = []; else ui.stack.push(ui.screen);
    if (name === 'transfer' && !keep) ui.tf = newTf();
    if (name === 'qris' && !keep) ui.qr = newQr();
    if (name === 'topup' && !keep) ui.tp = newTp();
    if (name === 'bantuan' && !keep) ui.hp = { tab: 'menu', pre: null };
    ui.screen = name; render();
  }
  function back() { stopCam(); closeAllModals(); ui.screen = ui.stack.pop() || 'home'; render(); }

  /* ---------- logika transfer ---------- */
  function nameCheck() {
    var t = ui.tf, box = $('#nameBox'); if (!box) return;
    var acc = t.acc.replace(/\D/g, '');
    if (acc.length < 10) { t.name = ''; box.className = 'namebox'; box.textContent = acc.length ? 'Nomor rekening harus 10 sampai 16 angka.' : ''; return; }
    if (DIR[acc]) { t.name = DIR[acc]; box.className = 'namebox ok'; box.textContent = 'Nama penerima: ' + t.name + ' (terverifikasi, data contoh)'; }
    else { t.name = ''; box.className = 'namebox bad'; box.textContent = 'Nomor rekening tidak ditemukan di data contoh.'; }
  }
  function tfFinish() {
    var t = ui.tf, fee = FEE[t.dest], total = t.amount + fee;
    t.busy = true;
    var l = loading('Memproses transfer...');
    setTimeout(function () {
      unload(l);
      var tx;
      if (t.sim === 'fail') { tx = addTx({ desc: 'Transfer ke ' + t.name, type: 'out', amount: total, status: 'fail', cat: 'transfer', deducted: 0 }); }
      else { S.balance -= total; tx = addTx({ desc: 'Transfer ke ' + t.name, type: 'out', amount: total, status: t.sim, cat: 'transfer', deducted: total }); }
      save(); t.res = t.sim; t.txid = tx.id; t.step = 3; t.busy = false; render();
    }, 1100);
  }
  function tfSend() {
    var t = ui.tf; if (t.busy) return;
    var total = t.amount + FEE[t.dest];
    if (total > S.balance) { toast('Saldo tidak cukup untuk transfer ini.'); return; }
    if (total >= 5000000) pinPad('Verifikasi keamanan', tfFinish, 'Transaksi nilai besar. Masukkan PIN.'); else tfFinish();
  }

  /* ---------- logika lain ---------- */
  function stmtRows(from, to) {
    return sorted().filter(function (t) { var d = isoDay(t.date); return (!from || d >= from) && (!to || d <= to); }).reverse();
  }
  function stmtHtml(rows) {
    var i = 0, o = 0;
    rows.forEach(function (t) { if (t.status === 'fail') return; if (t.type === 'in') i += t.amount; else o += t.amount; });
    return '<table style="width:100%;border-collapse:collapse;font-size:.85rem"><thead><tr><th align="left">Tanggal</th><th align="left">Keterangan</th><th align="right">Masuk</th><th align="right">Keluar</th></tr></thead><tbody>' + rows.map(function (t) { return '<tr><td style="padding:4px 2px;border-bottom:1px solid #D5DDEB">' + fmtD(t.date) + '</td><td style="border-bottom:1px solid #D5DDEB">' + esc(t.desc) + '<br><small>' + esc(t.ref) + ' | ' + ST[t.status] + '</small></td><td align="right" style="border-bottom:1px solid #D5DDEB">' + (t.type === 'in' && t.status !== 'fail' ? rp(t.amount) : '') + '</td><td align="right" style="border-bottom:1px solid #D5DDEB">' + (t.type === 'out' && t.status !== 'fail' ? rp(t.amount) : '') + '</td></tr>'; }).join('') + '</tbody><tfoot><tr><td colspan="2"><b>Jumlah</b></td><td align="right"><b>' + rp(i) + '</b></td><td align="right"><b>' + rp(o) + '</b></td></tr></tfoot></table>';
  }
  function download(name, text, mime) {
    var b = new Blob([text], { type: mime || 'text/plain' }), a = document.createElement('a');
    a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function csv(rows) {
    return 'Tanggal,Waktu,Keterangan,Jenis,Jumlah,Status,Referensi\n' + rows.map(function (t) { return [fmtD(t.date), fmtT(t.date), '"' + t.desc.replace(/"/g, '""') + '"', t.type === 'in' ? 'Masuk' : 'Keluar', t.amount, ST[t.status], t.ref].join(','); }).join('\n');
  }
  function stmtDialog() {
    var to = isoDay(new Date().toISOString()), from = isoDay(new Date(Date.now() - 30 * DAY).toISOString());
    modal('Laporan rekening', '<div class="row"><div class="field grow"><label for="sf">Dari</label><input id="sf" type="date" value="' + from + '"></div><div class="field grow"><label for="st">Sampai</label><input id="st" type="date" value="' + to + '"></div></div><div id="sview"></div>' +
      '<div class="actions two"><button class="btn" data-act="stmtView">Lihat laporan</button><button class="btn btn-ghost" data-act="stmtCsv">' + ic('download') + 'Unduh (CSV)</button><button class="btn btn-ghost" data-act="stmtPrint">Cetak atau simpan PDF</button><button class="btn btn-ghost" data-act="stmtShare">' + ic('share') + 'Bagikan</button></div><p class="small muted">Untuk PDF: pilih Cetak, lalu pilih Simpan sebagai PDF di jendela cetak. Laporan demo, bukan dokumen resmi.</p>');
  }
  function getRange() { return stmtRows($('#sf').value, $('#st').value); }

  function saveAddDialog(id, out) {
    var g = S.goals.filter(function (x) { return x.id === id; })[0]; if (!g) return;
    modal((out ? 'Tarik dari ' : 'Tambah ke ') + g.name, '<form data-form="' + (out ? 'saveOut' : 'saveAdd') + '" data-id="' + id + '" novalidate class="stack"><p class="muted">' + (out ? 'Terkumpul ' + rp(g.current) : 'Saldo rekening ' + rp(S.balance)) + '</p><div class="field"><label for="sa">Jumlah (Rp)</label><input id="sa" data-in="money" inputmode="numeric" autocomplete="off"></div><div id="serr" class="msg err" role="alert" hidden></div><div class="actions two"><button type="button" class="btn btn-ghost" data-act="closeModal">Batal</button><button class="btn" type="submit">' + (out ? 'Tarik' : 'Tambah') + '</button></div></form>');
  }
  function goalDialog(id) {
    var g = S.goals.filter(function (x) { return x.id === id; })[0] || { name: '', target: 0, sched: 'monthly', amt: 0 };
    var presets = ['Dana darurat', 'Pendidikan', 'Renovasi rumah', 'Liburan', 'Kendaraan'];
    modal(id ? 'Atur target' : 'Buat target baru', '<form data-form="goal" data-id="' + (id || '') + '" novalidate class="stack"><div class="field"><label for="gp">Pilih contoh nama</label><select id="gp" data-in="goalPreset"><option value="">Tulis sendiri</option>' + presets.map(function (p) { return '<option>' + p + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="gn">Nama target</label><input id="gn" name="name" maxlength="30" value="' + esc(g.name) + '"></div><div class="field"><label for="gt">Jumlah target (Rp)</label><input id="gt" name="target" data-in="money" inputmode="numeric" value="' + (g.target ? g.target.toLocaleString('id-ID') : '') + '"></div>' +
      '<div class="field"><label for="gs">Setoran otomatis</label><select id="gs" name="sched">' + Object.keys(SCHED).map(function (k) { return '<option value="' + k + '"' + (g.sched === k ? ' selected' : '') + '>' + SCHED[k] + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="ga">Jumlah setiap setor (Rp)</label><input id="ga" name="amt" data-in="money" inputmode="numeric" value="' + (g.amt ? g.amt.toLocaleString('id-ID') : '') + '"></div><div id="gerr" class="msg err" role="alert" hidden></div>' +
      '<div class="actions ' + (id ? 'two' : '') + '"><button type="submit" class="btn">Simpan</button>' + (id ? '<button type="button" class="btn btn-ghost" data-act="goalDel" data-id="' + id + '">Hapus target</button>' : '') + '</div></form>');
  }
  function reportPrefill(txid, pri) {
    var t = S.tx.filter(function (x) { return x.id === txid; })[0];
    ui.hp = { tab: 'report', pre: { ref: t ? t.ref : '', pri: !!pri || (t && t.status === 'proc') } };
    go('bantuan', true);
  }
  function simpleOnOff(on) { S.simple = on; save(); render(); toast(on ? 'Mode Sederhana aktif.' : 'Kembali ke tampilan biasa.'); }

  function txDetail(id) {
    var t = S.tx.filter(function (x) { return x.id === id; })[0]; if (!t) return;
    var extra = t.status === 'proc' ? '<div class="msg info">Transaksi ini masih diproses. Jangan ulangi sebelum status berubah. Uang terpotong: ' + rp(t.deducted) + '. Status pengembalian: belum ada, perkiraan waktu belum tersedia.</div>' : t.status === 'fail' ? '<div class="msg err">Transaksi belum berhasil. Uang yang terpotong: Rp 0.</div>' : '';
    modal('Detail transaksi', '<dl class="kv"><dt>Keterangan</dt><dd>' + esc(t.desc) + '</dd><dt>Jenis</dt><dd>' + (t.type === 'in' ? 'Uang masuk' : 'Uang keluar') + ' (' + CAT[t.cat] + ')</dd><dt>Tanggal</dt><dd>' + fmtD(t.date) + '</dd><dt>Jam</dt><dd>' + fmtT(t.date) + '</dd><dt>Jumlah</dt><dd>' + rp(t.amount) + '</dd><dt>Status</dt><dd>' + ST[t.status] + '</dd><dt>No. referensi</dt><dd>' + esc(t.ref) + '</dd></dl>' + extra +
      '<div class="actions"><button class="btn btn-ghost" data-act="txCopy" data-ref="' + esc(t.ref) + '">' + ic('copy') + 'Salin nomor referensi</button><button class="btn btn-ghost" data-act="txReceipt" data-id="' + t.id + '">Bagikan bukti transaksi</button><button class="btn btn-red" data-act="reportTx" data-id="' + t.id + '">Ada masalah? Lapor</button></div>');
  }
  function copyText(txt, msg) {
    var done = function () { toast(msg || 'Disalin.'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done); else done();
  }

  /* ---------- aksi klik ---------- */
  var ACT = {
    tfMode: function (el) { ui.tf.mode = el.dataset.v; ui.tf.q = ''; render(true); },
    tfViewBack: function () { var t = ui.tf; if (t.view === 'ibank') { t.view = 'home'; t.mode = 'intl'; } else if (t.bank && t.dest && t.dest !== 'intl') { t.step = 1; } else { t.view = 'home'; } render(); },
    tfPickBank: function () { var t = ui.tf; t.step = 0; t.view = 'bank'; ui.bk.q = ''; render(); },
    bkCat: function (el) { ui.bk.cat = el.dataset.v; render(true); },
    bkFav: function (el) { var n = el.dataset.n, i = S.favBanks.indexOf(n); if (i >= 0) S.favBanks.splice(i, 1); else S.favBanks.push(n); save(); render(true); toast(i >= 0 ? 'Dihapus dari favorit.' : 'Disimpan ke favorit.'); },
    bkSel: function (el) {
      var t = ui.tf, n = el.dataset.n; pushRecent(n);
      if (t.dest === 'intl') { t = ui.tf = newTf(); }
      t.bank = n; if (n === 'Bank BTN') t.dest = 'btn'; else if (!t.dest || t.dest === 'btn') t.dest = 'bifast';
      t.step = 1; if (t.view !== 'bank') t.view = 'bank'; render();
    },
    swWallet: function (el) { ui.tp = newTp(); ui.tp.tab = 'topup'; go('topup', true); ACT.tpProv({ dataset: { id: el.dataset.id } }); },
    tfCountry: function (el) { var t = ui.tf; t.dest = 'intl'; t.country = el.dataset.c; t.view = 'ibank'; t.step = 0; t.q = ''; ui.ib.q = ''; t.cur = ''; render(); },
    tfIBank: function (el) { var t = ui.tf; t.dest = 'intl'; t.country = el.dataset.c; t.bank = el.dataset.n; t.view = 'ibank'; t.step = 1; t.cur = t.cur || ''; render(); },
    tfISend: function () {
      var t = ui.tf; if (t.busy) return;
      if (!t.ck) { showErr('terr', 'Centang dulu pernyataan bahwa data penerima sudah Anda periksa.'); return; }
      t.busy = true; var l = loading('Menjalankan simulasi...');
      setTimeout(function () { unload(l); t.sref = 'SIM' + String(Date.now()).slice(-8); t.step = 3; t.busy = false; render(); }, 900);
    },
    benefEdit: function (el) {
      var b = S.benef.filter(function (x) { return x.id === el.dataset.id; })[0]; if (!b) return;
      var fields = '<div class="field"><label for="ben">Nama penerima</label><input id="ben" name="name" maxlength="60" value="' + esc(b.name) + '"></div>' +
        (b.intl ? '<div class="field"><label for="bsw">Kode SWIFT/BIC</label><input id="bsw" name="swift" maxlength="11" value="' + esc(b.swift || '') + '"></div><div class="field"><label for="bac">Nomor rekening atau IBAN</label><input id="bac" name="acc" maxlength="34" value="' + esc(b.acc) + '"></div><div class="field"><label for="bad">Alamat penerima</label><input id="bad" name="addr" maxlength="100" value="' + esc(b.addr || '') + '"></div>' :
          '<div class="field"><label for="bbk">Bank</label><select id="bbk" name="bank">' + BK.map(function (k) { return '<option' + (k.n === b.bank ? ' selected' : '') + '>' + esc(k.n) + '</option>'; }).join('') + '</select></div><div class="field"><label for="bac">Nomor rekening</label><input id="bac" name="acc" inputmode="numeric" maxlength="16" value="' + esc(b.acc) + '"></div>');
      modal('Ubah penerima', '<form data-form="benefEdit" data-id="' + b.id + '" novalidate class="stack">' + fields + '<div id="beerr" class="msg err" role="alert" hidden></div><button class="btn btn-block" type="submit">Simpan perubahan</button></form>');
    },
    closeModal: function () { closeModal(); },
    dlgOK: function () { var f = cbOK; cbOK = null; closeModal(); if (f) f(); },
    back: function () { back(); },
    toggleBal: function () { S.hide = !S.hide; save(); render(true); var b = $('#bal'); if (b) b.classList.add('reveal'); },
    period: function (el) { S.period = el.dataset.p; save(); render(true); },
    copyAcc: function () { copyText('001234567890', 'Nomor rekening disalin (contoh).'); },
    flowGo: function (el) { var r = { day: 'today', week: '7', month: '30' }[S.period]; ui.rk = { tab: el.dataset.v, range: r, from: '', to: '', type: 'all', q: '' }; go('rekening'); },
    barSel: function (el) { var i = Number(el.dataset.i); ui.st.bm = i; $$('#bars .bcol').forEach(function (c, k) { c.classList.toggle('on', k === i); }); var d = monthTotals(); $('#barInfo').innerHTML = barInfoHtml(d[i]); },
    theme: function () { S.theme = S.theme === 'dark' ? 'light' : 'dark'; save(); render(true); toast(S.theme === 'dark' ? 'Mode malam aktif.' : 'Mode pagi aktif.'); },
    obNext: function () { if (ui.ob < OB.length - 1) obGo(ui.ob + 1); else { ui.screen = 'login'; render(); } },
    obSkip: function () { ui.screen = 'login'; render(); },
    statDir: function (el) { ui.st.dir = el.dataset.v; ui.st.sel = -1; refreshStats(); },
    statSeg: function (el) { var i = Number(el.dataset.i); ui.st.sel = ui.st.sel === i ? -1 : i; var d = statData(), segs = $$('#stats .seg'), legs = $$('#stats .leg'); segs.forEach(function (c, k) { c.classList.toggle('on', ui.st.sel === k); c.classList.toggle('dim', ui.st.sel >= 0 && ui.st.sel !== k); }); legs.forEach(function (b, k) { b.classList.toggle('on', ui.st.sel === k); }); var dc = $('#dc'); if (dc) dc.innerHTML = centerHtml(d); },
    allTx: function () { ui.rk = { tab: 'all', range: '30', from: '', to: '', type: 'all', q: '' }; go('rekening'); },
    goTopup: function (el) { ui.tp = newTp(); ui.tp.tab = el.dataset.tab; go('topup', true); },
    togglePw: function (el) { var i = $('#lpw'); var show = i.type === 'password'; i.type = show ? 'text' : 'password'; el.innerHTML = ic(show ? 'eyeoff' : 'eye'); el.setAttribute('aria-label', show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'); },
    loginHelp: function () { info('Bantuan masuk', '<ul style="padding-left:20px"><li>Pastikan ID dan kata sandi benar.</li><li>Jika wajah tidak terbaca, pakai PIN.</li><li>Jika lupa kata sandi, pakai Lupa kata sandi. Pemulihan dilakukan di aplikasi.</li><li>Kode OTP bisa dikirim lewat SMS, WhatsApp, atau email.</li></ul>'); },
    forgot: function () { modal('Pemulihan akun', '<p>Pulihkan akun langsung di aplikasi dalam 3 langkah:</p><ol style="padding-left:20px"><li>Pilih tempat kode dikirim.</li><li>Masukkan kode.</li><li>Buat kata sandi baru.</li></ol><div class="actions"><button class="btn" data-act="recStart">Mulai pemulihan</button></div>'); },
    recStart: function () { closeAllModals(); ui.otp = { purpose: 'recovery', channel: 'sms', sent: false, left: 0, timer: null }; ui.screen = 'otp'; render(); },
    bioLogin: function () {
      if (!S.bio) { info('Biometrik belum aktif', '<p>Aktifkan di Profil setelah masuk. Untuk sekarang, gunakan kata sandi atau PIN.</p>'); return; }
      var l = loading('Memindai wajah...');
      setTimeout(function () { unload(l); modal('Wajah belum dikenali', '<div class="msg err">Wajah belum dikenali. Anda bisa memakai PIN sebagai alternatif.</div><div class="actions"><button class="btn" data-act="pinLogin">Masukkan PIN</button><button class="btn btn-ghost" data-act="closeModal">Kembali</button></div>'); }, 1200);
    },
    pinLogin: function () { closeModal(); pinPad('Masuk dengan PIN', function () { startSession(); }); },
    pinKey: function (el) { if (pinSt && pinSt.val.length < 6) { pinSt.val += el.dataset.k; pinUpdate(); } },
    pinDel: function () { if (pinSt) { pinSt.val = pinSt.val.slice(0, -1); pinUpdate(); } },
    otpBack: function () { clearInterval(ui.otp.timer); ui.screen = 'login'; render(); },
    otpSend: function () {
      var o = ui.otp; clearInterval(o.timer); o.sent = true; o.left = 60; render();
      o.timer = setInterval(function () {
        o.left--; var cd = $('#cd'), rs = $('#resend');
        if (cd) cd.textContent = o.left > 0 ? 'Kirim ulang dalam ' + o.left + ' detik' : 'Anda bisa mengirim ulang kode.';
        if (rs) rs.disabled = o.left > 0;
        if (o.left <= 0 || ui.screen !== 'otp') clearInterval(o.timer);
      }, 1000);
    },
    txDetail: function (el) { txDetail(el.dataset.id); },
    txCopy: function (el) { copyText(el.dataset.ref, 'Nomor referensi disalin.'); },
    txReceipt: function (el) {
      var t = S.tx.filter(function (x) { return x.id === el.dataset.id; })[0]; if (!t) return;
      var txt = 'Bukti transaksi (DEMO)\n' + t.desc + '\n' + rp(t.amount) + '\n' + fmtDT(t.date) + '\nStatus: ' + ST[t.status] + '\nNo. referensi: ' + t.ref;
      if (navigator.share) navigator.share({ title: 'Bukti transaksi demo', text: txt }).catch(function () { }); else copyText(txt, 'Bukti disalin. Tempel di aplikasi lain.');
    },
    reportTx: function (el) { reportPrefill(el.dataset.id, el.dataset.pri); },
    rkTab: function (el) { ui.rk.tab = el.dataset.v; render(true); },
    stmt: function () { stmtDialog(); },
    stmtView: function () { var r = getRange(); $('#sview').innerHTML = r.length ? stmtHtml(r) : '<div class="msg info">Tidak ada transaksi pada rentang ini.</div>'; },
    stmtCsv: function () { download('laporan-rekening-demo.csv', csv(getRange()), 'text/csv'); toast('File CSV diunduh.'); },
    stmtPrint: function () { var r = getRange(); $('#printArea').innerHTML = '<h2>Laporan rekening (DEMO)</h2><p>Rekening **** 7890. Bukan dokumen resmi.</p>' + stmtHtml(r); window.print(); },
    stmtShare: function () { var r = getRange(), txt = 'Laporan rekening DEMO: ' + r.length + ' transaksi.\n' + r.map(function (t) { return fmtD(t.date) + ' ' + t.desc + ' ' + (t.type === 'in' ? '+' : '-') + rp(t.amount); }).join('\n'); if (navigator.share) navigator.share({ title: 'Laporan rekening demo', text: txt }).catch(function () { }); else copyText(txt, 'Ringkasan laporan disalin.'); },
    /* transfer */
    tfDest: function (el) { var t = ui.tf; t.dest = el.dataset.d; t.q = ''; if (t.dest === 'btn') { t.bank = 'Bank BTN'; t.step = 1; } else { t.bank = ''; t.step = 0; t.view = 'bank'; ui.bk.q = ''; } render(); },
    tfBenef: function (el) {
      var b = S.benef.filter(function (x) { return x.id === el.dataset.id; })[0]; if (!b) return; var t = ui.tf;
      if (b.intl) { t.dest = 'intl'; t.country = b.country; t.bank = b.bank; t.swift = b.swift || ''; t.iacc = b.acc; t.iname = b.name; t.addr = b.addr || ''; t.view = 'ibank'; t.step = 1; render(); return; }
      t.dest = b.bank === 'Bank BTN' ? 'btn' : 'bifast'; t.bank = b.bank; t.acc = b.acc; t.view = 'bank'; t.step = 1; render();
    },
    benefDel: function (el) { confirmDlg('Hapus penerima', 'Hapus penerima tersimpan ini? Tindakan ini tidak bisa dibatalkan.', function () { S.benef = S.benef.filter(function (b) { return b.id !== el.dataset.id; }); save(); render(true); }, 'Ya, hapus', true); },
    tfBack: function () { var t = ui.tf; t.step = Math.max(0, t.step - 1); render(); },
    tfSend: function () { tfSend(); },
    tfRefresh: function () { var tx = S.tx.filter(function (x) { return x.id === ui.tf.txid; })[0]; if (tx) { tx.status = 'ok'; ui.tf.res = 'ok'; save(); addNotif('Transfer berhasil', 'Status ' + tx.ref + ' kini Berhasil.'); render(); toast('Status diperbarui: Berhasil.'); } },
    tfRetry: function () { ui.tf.step = 2; ui.tf.res = null; render(); },
    tfDone: function () { go('home'); },
    benefSave: function () {
      var t = ui.tf;
      if (t.dest === 'intl') S.benef.push({ id: 'p' + Date.now(), intl: true, country: t.country, name: t.iname, bank: t.bank, acc: t.iacc, swift: t.swift, addr: t.addr });
      else S.benef.push({ id: 'p' + Date.now(), name: t.name, bank: t.dest === 'btn' ? 'Bank BTN' : t.bank, acc: t.acc });
      save(); render(true); toast('Penerima disimpan.');
    },
    /* qris */
    qrTab: function (el) { stopCam(); ui.qr.tab = el.dataset.v; ui.qr.phase = ui.qr.phase === 'done' ? 'scan' : ui.qr.phase; render(); },
    qrHist: function () { ui.qr.tab = 'hist'; ui.qr.phase = 'scan'; render(); },
    qrCam: function () {
      var msg = $('#vmsg');
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { msg.textContent = 'Kamera tidak tersedia di perangkat ini. Pakai Simulasi pindai.'; return; }
      navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }).then(function (st) {
        ui.cam = st; var v = $('#vid'); if (!v) { stopCam(); return; } v.srcObject = st; v.hidden = false; v.play(); msg.textContent = 'Kamera aktif. Prototipe tidak membaca QR, tekan Simulasi pindai.';
      }, function () { msg.textContent = 'Izin kamera ditolak. Pakai Simulasi pindai.'; });
    },
    qrSim: function () { var m = MERCH[Math.floor(Math.random() * MERCH.length)]; ACT.qrPick(m); },
    qrPick: function (m) { stopCam(); ui.qr.merchant = m[0]; ui.qr.amount = m[1]; ui.qr.phase = 'confirm'; render(); },
    qrCancel: function () { ui.qr.phase = 'scan'; render(); },
    qrSave: function () { var c = $('#myqr'); if (!c) return; c.toBlob(function (b) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'qris-saya-demo.png'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400); toast('Gambar QR contoh disimpan.'); }); },
    qrShare: function () { var txt = 'QR contoh Balé BTN (demo, bukan kode pembayaran asli).'; if (navigator.share) navigator.share({ title: 'QRIS demo', text: txt }).catch(function () { }); else copyText(txt, 'Teks disalin.'); },
    /* top up */
    tpTab: function (el) { ui.tp = newTp(); ui.tp.tab = el.dataset.v; render(); },
    tpProv: function (el) {
      var p = PROV.filter(function (x) { return x.id === el.dataset.id; })[0];
      if (p.ok) { ui.tp.prov = p.id; ui.tp.step = 1; render(); return; }
      var v = S.votes[p.id] || 0, mine = S.myVotes[p.id];
      modal(p.name + ': PROPOSED FEATURE', '<p>' + esc(p.desc || (p.name + ' belum tersedia di Balé BTN.')) + '</p><p>Status: usulan. Belum ada kerja sama aktif.</p><p><b>Dukungan saat ini: ' + v + '</b> (hanya hitungan demo di perangkat ini)</p><div class="actions"><button class="btn" data-act="vote" data-id="' + p.id + '" ' + (mine ? 'disabled' : '') + '>' + (mine ? 'Sudah Anda dukung' : 'Dukung usulan ini') + '</button><button class="btn btn-ghost" data-act="closeModal">Tutup</button></div>');
    },
    vote: function (el) { var id = el.dataset.id; if (S.myVotes[id]) return; S.myVotes[id] = true; S.votes[id] = (S.votes[id] || 0) + 1; save(); closeModal(); render(true); toast('Terima kasih. Dukungan Anda tercatat (demo).'); },
    tpAmt: function (el) { ui.tp.number = ($('#tpn') || {}).value || ui.tp.number; ui.tp.amount = Number(el.dataset.a); render(true); },
    tpBack: function () { var t = ui.tp; t.step = Math.max(0, t.step - 1); render(); },
    tpSend: function () {
      var t = ui.tp; if (t.busy) return; var total = t.amount + 1000;
      if (total > S.balance) { toast('Saldo tidak cukup.'); return; }
      t.busy = true; var l = loading('Memproses top up...');
      setTimeout(function () {
        unload(l); var p = PROV.filter(function (x) { return x.id === t.prov; })[0], tx;
        if (t.sim === 'fail') tx = addTx({ desc: 'Top up ' + p.name, type: 'out', amount: total, status: 'fail', cat: 'topup', deducted: 0 });
        else { S.balance -= total; tx = addTx({ desc: 'Top up ' + p.name, type: 'out', amount: total, status: t.sim, cat: 'topup', deducted: total }); }
        save(); t.res = t.sim; t.txid = tx.id; t.step = 3; t.busy = false; render();
      }, 1100);
    },
    tpRefresh: function () { var tx = S.tx.filter(function (x) { return x.id === ui.tp.txid; })[0]; if (tx) { tx.status = 'ok'; ui.tp.res = 'ok'; save(); render(); toast('Status diperbarui: Berhasil.'); } },
    tpDone: function () { go('home'); },
    billPay: function (el) {
      var b = S.bills.filter(function (x) { return x.id === el.dataset.id; })[0]; if (!b) return;
      confirmDlg('Bayar tagihan', 'Bayar ' + esc(b.name) + ' sebesar <b>' + rp(b.amount) + '</b> dari Tabungan Utama?', function () {
        if (b.amount > S.balance) { toast('Saldo tidak cukup.'); return; }
        S.balance -= b.amount; var tx = addTx({ desc: 'Pembayaran ' + b.name.toLowerCase(), type: 'out', amount: b.amount, cat: 'tagihan' });
        var d = new Date(b.due + 'T12:00:00'); d.setMonth(d.getMonth() + 1); b.due = isoDay(d.toISOString()); save(); render(true);
        info('Pembayaran berhasil', '<p>Tagihan sudah dibayar. No. referensi <b>' + esc(tx.ref) + '</b>. Jatuh tempo berikutnya ' + fmtD(b.due + 'T12:00:00') + '.</p>');
      }, 'Ya, bayar');
    },
    billDel: function (el) { confirmDlg('Hapus tagihan', 'Hapus tagihan tersimpan ini?', function () { S.bills = S.bills.filter(function (b) { return b.id !== el.dataset.id; }); save(); render(true); }, 'Ya, hapus', true); },
    billAdd: function () {
      var due = isoDay(new Date(Date.now() + 7 * DAY).toISOString());
      modal('Tambah tagihan', '<form data-form="billAdd" novalidate class="stack"><div class="field"><label for="bt">Jenis</label><select id="bt" name="type">' + ['Listrik', 'Air', 'Internet', 'Telepon', 'Pajak kendaraan', 'Lainnya'].map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select></div><div class="field"><label for="bn">Nama tagihan</label><input id="bn" name="name" maxlength="30"></div><div class="field"><label for="bc">Nomor pelanggan</label><input id="bc" name="cust" inputmode="numeric" maxlength="20"></div><div class="field"><label for="ba">Perkiraan jumlah (Rp)</label><input id="ba" name="amount" data-in="money" inputmode="numeric"></div><div class="field"><label for="bd">Jatuh tempo</label><input id="bd" name="due" type="date" value="' + due + '"></div><div id="berr" class="msg err" role="alert" hidden></div><button class="btn btn-block" type="submit">Simpan</button></form>');
    },
    /* tabungan */
    saveAdd: function (el) { saveAddDialog(el.dataset.id, false); },
    saveOut: function (el) { saveAddDialog(el.dataset.id, true); },
    goalNew: function () { goalDialog(null); },
    goalEdit: function (el) { goalDialog(el.dataset.id); },
    goalDel: function (el) { var id = el.dataset.id; closeModal(); confirmDlg('Hapus target', 'Saldo target akan dikembalikan ke rekening utama. Lanjutkan?', function () { var g = S.goals.filter(function (x) { return x.id === id; })[0]; if (g) { S.balance += g.current; if (g.current) addTx({ desc: 'Pengembalian tabungan ' + g.name, type: 'in', amount: g.current, cat: 'tabungan' }); } S.goals = S.goals.filter(function (x) { return x.id !== id; }); save(); render(true); }, 'Ya, hapus', true); },
    autoRun: function (el) {
      var g = S.goals.filter(function (x) { return x.id === el.dataset.id; })[0]; if (!g) return;
      if (!g.amt || g.sched === 'none') { toast('Atur jadwal otomatis dulu di Atur target.'); return; }
      var a = Math.min(g.amt, g.target - g.current); if (a <= 0) { toast('Target sudah tercapai.'); return; }
      if (a > S.balance) { toast('Saldo tidak cukup.'); return; }
      S.balance -= a; g.current += a; S.sHist.push({ id: 'h' + Date.now(), goal: g.id, type: 'in', amount: a, date: new Date().toISOString() }); addTx({ desc: 'Setoran otomatis ' + g.name, type: 'out', amount: a, cat: 'tabungan' }); save(); render(true); toast('Satu setoran otomatis dijalankan (simulasi).');
    },
    /* layanan */
    svc: function (el) {
      var a = el.dataset.a, n = el.dataset.n;
      if (a.indexOf('go:') === 0) { var p = a.split(':'); if (p[1] === 'topup') { ui.tp = newTp(); ui.tp.tab = p[2]; go('topup', true); } else if (p[1] === 'transfer' && p[2] === 'bifast') { ui.tf = newTf(); ui.tf.dest = 'bifast'; ui.tf.step = 1; go('transfer', true); } else go(p[1]); return; }
      if (a === 'stmt') { stmtDialog(); return; }
      if (a === 'kprsim') { kprDialog(); return; }
      if (a === 'receipt') { ui.rk = { tab: 'all', range: '30', from: '', to: '', type: 'all', q: '' }; go('rekening'); toast('Pilih transaksi untuk melihat bukti.'); return; }
      info(n, '<p>Layanan ini belum tersedia di prototipe. Halaman ini hanya menunjukkan letaknya di Semua Layanan.</p><p class="muted small">Ditampilkan sebagai tersedia hanya jika didukung layanan resmi BTN atau integrasi yang diberi label jelas.</p>');
    },
    /* profil */
    simpleOff: function () { simpleOnOff(false); },
    fsUp: function () { S.fs = Math.min(2, S.fs + 1); save(); render(true); },
    fsDown: function () { S.fs = Math.max(0, S.fs - 1); save(); render(true); },
    chgPw: function () { modal('Ubah kata sandi', '<form data-form="chgPw" novalidate class="stack"><div class="field"><label for="op">Kata sandi lama</label><input id="op" type="password" autocomplete="off"></div><div class="field"><label for="np">Kata sandi baru (minimal 8 karakter)</label><input id="np" type="password" autocomplete="off"></div><div class="field"><label for="np2">Ulangi kata sandi baru</label><input id="np2" type="password" autocomplete="off"></div><div id="cerr" class="msg err" role="alert" hidden></div><button class="btn btn-block" type="submit">Simpan</button><p class="small muted">Demo: kata sandi tidak disimpan.</p></form>'); },
    chgEmail: function () { modal('Ubah email', '<form data-form="chgContact" data-k="email" novalidate class="stack"><div class="field"><label for="ce">Email baru</label><input id="ce" type="email" autocomplete="off"></div><div id="cerr" class="msg err" role="alert" hidden></div><p class="small muted">Anda akan diminta kode verifikasi di aplikasi, tanpa ke cabang (demo).</p><button class="btn btn-block" type="submit">Kirim kode verifikasi</button></form>'); },
    chgPhone: function () { modal('Ubah nomor HP', '<form data-form="chgContact" data-k="phone" novalidate class="stack"><div class="field"><label for="ce">Nomor HP baru</label><input id="ce" inputmode="numeric" maxlength="13" autocomplete="off"></div><div id="cerr" class="msg err" role="alert" hidden></div><p class="small muted">Anda akan diminta kode verifikasi di aplikasi (demo).</p><button class="btn btn-block" type="submit">Kirim kode verifikasi</button></form>'); },
    pinSet: function () { modal('Pengaturan PIN', '<p>PIN dipakai sebagai alternatif jika sidik jari atau wajah gagal, dan untuk transaksi bernilai besar.</p><p class="msg info">Demo: PIN tidak disimpan. PIN contoh ' + DEMO_PIN + '.</p><div class="actions"><button class="btn" data-act="pinTry">Coba keypad PIN</button></div>'); },
    pinTry: function () { closeModal(); pinPad('Coba keypad PIN', function () { toast('PIN benar (demo).'); }); },
    devices: function () {
      modal('Perangkat tepercaya', '<div id="devl">' + S.devices.map(function (d) { return '<div class="setrow"><span class="t"><b>' + esc(d.name) + '</b><span>Terakhir dipakai: ' + esc(d.last) + (d.cur ? ' (perangkat ini)' : '') + '</span></span>' + (d.cur ? '' : '<button class="btn btn-sm btn-ghost" data-act="devDel" data-id="' + d.id + '">Hapus</button>') + '</div>'; }).join('') + '</div>');
    },
    devDel: function (el) { S.devices = S.devices.filter(function (d) { return d.id !== el.dataset.id; }); save(); closeModal(); ACT.devices(); render(true); },
    resetDemo: function () { confirmDlg('Reset data demo', 'Semua data contoh dan pengaturan kembali ke awal. Lanjutkan?', function () { try { localStorage.removeItem(KEY); } catch (e) { /* abaikan */ } S = seedState(); ui.rk = { tab: 'all', range: '30', from: '', to: '', type: 'all', q: '' }; ui.st = { m: '', dir: 'in', sel: -1 }; ui.tf = newTf(); ui.qr = newQr(); ui.tp = newTp(); save(); ui.stack = []; ui.screen = 'home'; render(); toast('Data demo direset.'); }, 'Ya, reset', true); },
    logout: function () { endSession(); },
    bell: function () {
      var list = S.notifs.length ? S.notifs.map(function (n) { return '<div class="setrow" style="align-items:flex-start"><span class="t"><b>' + (n.read ? '' : '<span style="color:var(--red)">Baru </span>') + esc(n.title) + '</b><span>' + esc(n.text) + '<br>' + fmtDT(n.date) + '</span></span></div>'; }).join('') : '<p class="muted">Belum ada notifikasi.</p>';
      modal('Notifikasi', list + '<div class="actions"><button class="btn btn-ghost" data-act="readAll">Tandai semua sudah dibaca</button></div>');
      S.notifs.forEach(function (n) { n.read = true; }); save(); renderTop();
    },
    readAll: function () { closeModal(); toast('Semua sudah dibaca.'); },
    /* bantuan */
    hpTab: function (el) { ui.hp.tab = el.dataset.v; if (el.dataset.v !== 'report') ui.hp.pre = null; render(); },
    helpWA: function () { info('WhatsApp bantuan resmi', '<p>Nomor WhatsApp resmi akan diisi BTN saat integrasi. Prototipe ini sengaja tidak menampilkan nomor.</p>'); },
    helpCC: function () { modal('Contact center', '<p>Perkiraan antrean: belum tersedia di demo.</p><p>Jika Anda tidak ingin menunggu, minta dihubungi balik.</p><form data-form="callback" novalidate class="stack"><div class="field"><label for="cbn">Nomor HP untuk dihubungi</label><input id="cbn" inputmode="numeric" maxlength="13"></div><div id="cberr" class="msg err" role="alert" hidden></div><button class="btn btn-block" type="submit">Minta dihubungi balik</button></form>'); },
    suggest: function () { modal('Usulkan fitur', '<form data-form="suggest" novalidate class="stack"><div class="field"><label for="sg">Fitur apa yang Anda butuhkan?</label><textarea id="sg" maxlength="300"></textarea></div><div id="sgerr" class="msg err" role="alert" hidden></div><button class="btn btn-block" type="submit">Kirim usulan</button><p class="small muted">Demo: usulan tidak benar-benar terkirim.</p></form>'); },
    tkAdv: function (el) { var t = S.tickets.filter(function (x) { return x.no === el.dataset.id; })[0]; if (t && t.step < 3) { t.step++; save(); addNotif('Laporan ' + t.no, 'Status: ' + TSTEP[t.step]); render(true); } }
  };
  function kprDialog() {
    modal('Simulasi cicilan KPR', '<form data-form="kpr" novalidate class="stack"><div class="field"><label for="k1">Harga rumah (Rp)</label><input id="k1" data-in="money" inputmode="numeric" value="500.000.000"></div><div class="field"><label for="k2">Uang muka (%)</label><input id="k2" inputmode="numeric" value="20"></div><div class="field"><label for="k3">Tenor (tahun)</label><select id="k3"><option>10</option><option selected>15</option><option>20</option></select></div><div class="field"><label for="k4">Bunga per tahun (%)</label><input id="k4" inputmode="decimal" value="8"></div><button class="btn btn-block" type="submit">Hitung</button><div id="kres"></div><p class="small muted">Hitungan contoh, bukan penawaran resmi BTN.</p></form>');
  }

  /* ---------- input dan form ---------- */
  var IN = {
    tfq: function (el) { ui.tf.q = el.value; var r = $('#tfres'); if (r) r.innerHTML = tfResHtml(); },
    bkq: function (el) { ui.bk.q = el.value; var r = $('#bklist'); if (r) r.innerHTML = bankListHtml(); },
    ibq: function (el) { ui.ib.q = el.value; var r = $('#iblist'); if (r) r.innerHTML = ibListHtml(); },
    tpq: function (el) { ui.tp.bq = el.value; var r = $('#tpl'); if (r) r.innerHTML = tpListHtml(); },
    otpch: function (el) { ui.otp.channel = el.value; $$('.chan label').forEach(function (l) { l.classList.toggle('on', l.contains(el)); }); },
    rk: function (el) {
      ui.rk[el.name] = el.value;
      if (el.name === 'range') { $('#custom').hidden = el.value !== 'custom'; }
      $('#txlist').innerHTML = txListHtml();
    },
    qh: function (el) { ui.qr[el.name] = el.value; var l = sorted().filter(function (t) { var q = ui.qr; return t.cat === 'qris' && (q.hr === 'all' || new Date(t.date).getTime() >= Date.now() - Number(q.hr) * DAY) && (!q.hq || (t.desc + ' ' + t.ref).toLowerCase().indexOf(q.hq.toLowerCase()) >= 0); }); $('#qhl').innerHTML = l.length ? l.map(txRow).join('') : '<div class="msg info">Belum ada pembayaran QRIS pada filter ini.</div>'; },
    tf: function (el) {
      var t = ui.tf, n = el.name;
      if (n === 'amount') { var v = num(el.value); t.amount = v; el.value = v ? v.toLocaleString('id-ID') : ''; }
      else if (n === 'acc') { t.acc = el.value.replace(/\D/g, ''); el.value = t.acc; nameCheck(); }
      else if (n === 'iamt') { var iv = num(el.value); t.iamt = iv; el.value = iv ? iv.toLocaleString('id-ID') : ''; var ie = $('#iest'); if (ie) ie.innerHTML = iEst(); }
      else if (n === 'swift') { t.swift = el.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); el.value = t.swift; }
      else if (n === 'iacc') { t.iacc = el.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); el.value = t.iacc; }
      else if (n === 'cur') { t.cur = el.value; var ie2 = $('#iest'); if (ie2) ie2.innerHTML = iEst(); var cl = $('#icl'); if (cl) cl.textContent = el.value; }
      else if (n === 'dest') { t.dest = el.value; var fl = $('#feeLine'); if (fl) fl.innerHTML = '<b>Biaya admin: ' + rp(FEE[t.dest]) + '</b> (terlihat sebelum Anda konfirmasi)'; }
      else t[n] = el.value;
    },
    stm: function (el) { ui.st.m = el.value; ui.st.sel = -1; refreshStats(); },
    qamt: function (el) { var v = num(el.value); ui.qr.amount = v; el.value = v ? v.toLocaleString('id-ID') : ''; },
    tpn: function (el) { ui.tp.number = el.value.replace(/\D/g, ''); el.value = ui.tp.number; },
    tpsim: function (el) { ui.tp.sim = el.value; },
    money: function (el) { var v = num(el.value); el.value = v ? v.toLocaleString('id-ID') : ''; },
    goalPreset: function (el) { if (el.value) $('#gn').value = el.value; },
    lq: function (el) { ui.ly.q = el.value; var tmp = SCREENS.layanan(); var d = document.createElement('div'); d.innerHTML = tmp; $('#lylist').innerHTML = d.querySelector('#lylist').innerHTML; },
    billRemind: function (el) { var b = S.bills.filter(function (x) { return x.id === el.dataset.id; })[0]; if (b) { b.remind = el.checked; save(); toast(el.checked ? 'Pengingat dinyalakan.' : 'Pengingat dimatikan.'); } },
    simple: function (el) { simpleOnOff(el.checked); },
    theme: function (el) { S.theme = el.checked ? 'dark' : 'light'; save(); render(true); },
    bio: function (el) { S.bio = el.checked; save(); },
    randPad: function (el) { S.randPad = el.checked; save(); },
    n_trx: function (el) { S.nset.trx = el.checked; save(); },
    n_promo: function (el) { S.nset.promo = el.checked; save(); },
    n_sec: function (el) { S.nset.security = el.checked; save(); },
    p_share: function (el) { S.priv.share = el.checked; save(); },
    p_ads: function (el) { S.priv.ads = el.checked; save(); }
  };
  var CHG = {
    tfCk: function (el) { ui.tf.ck = el.checked; },
    qrFile: function (el) { if (el.files && el.files[0]) { toast('Gambar dipilih. Prototipe memakai toko contoh.'); ACT.qrSim(); } }
  };
  function showErr(id, msg) { var e = $('#' + id); if (!e) return; e.hidden = !msg; e.textContent = msg || ''; }
  var FORM = {
    login: function (f) {
      var id = $('#lid').value.trim(), pw = $('#lpw').value;
      if (ui.login.attempts <= 0) { showErr('lerr', 'Akun dikunci sementara. Gunakan Lupa kata sandi untuk pemulihan lewat aplikasi.'); return; }
      if (navigator.onLine === false) { showErr('lerr', 'Koneksi internet terputus. Periksa jaringan dan coba kembali.'); return; }
      if (id.length < 6) { showErr('lerr', 'ID pengguna minimal 6 karakter. Silakan periksa kembali.'); return; }
      if (!pw) { showErr('lerr', 'Kata sandi belum diisi.'); return; }
      if (pw !== DEMO_PW) {
        ui.login.attempts--; showErr('lerr', ui.login.attempts > 0 ? 'Kata sandi yang Anda masukkan tidak sesuai. Silakan periksa kembali.' : 'Percobaan habis. Akun dikunci sementara. Gunakan Lupa kata sandi.');
        $('#lleft').textContent = 'Sisa percobaan masuk: ' + ui.login.attempts + ' dari 5'; $('#lpw').value = ''; return;
      }
      ui.login.attempts = 5; ui.otp = { purpose: 'login', channel: 'sms', sent: false, left: 0, timer: null }; ui.screen = 'otp'; render();
    },
    otp: function (f) {
      var c = $('#otpc').value.replace(/\D/g, '');
      if (c.length !== 6) { showErr('oerr', 'Kode harus 6 angka. Silakan periksa kembali.'); return; }
      clearInterval(ui.otp.timer);
      if (ui.otp.purpose === 'recovery') {
        modal('Buat kata sandi baru', '<form data-form="newPw" novalidate class="stack"><div class="field"><label for="n1">Kata sandi baru (minimal 8 karakter)</label><input id="n1" type="password" autocomplete="off"></div><div class="field"><label for="n2">Ulangi kata sandi</label><input id="n2" type="password" autocomplete="off"></div><div id="nerr" class="msg err" role="alert" hidden></div><button class="btn btn-block" type="submit">Simpan</button><p class="small muted">Demo: kata sandi tidak disimpan. Kata sandi demo tetap ' + DEMO_PW + '.</p></form>');
        return;
      }
      startSession();
    },
    newPw: function (f) { var a = $('#n1').value, b = $('#n2').value; if (a.length < 8) { showErr('nerr', 'Kata sandi minimal 8 karakter.'); return; } if (a !== b) { showErr('nerr', 'Kata sandi tidak sama. Silakan periksa kembali.'); return; } closeAllModals(); ui.login.attempts = 5; ui.screen = 'login'; render(); toast('Pemulihan selesai (demo). Masuk dengan kata sandi demo.'); },
    chgPw: function () { var o = $('#op').value, a = $('#np').value, b = $('#np2').value; if (!o) { showErr('cerr', 'Kata sandi lama belum diisi.'); return; } if (a.length < 8) { showErr('cerr', 'Kata sandi baru minimal 8 karakter.'); return; } if (a !== b) { showErr('cerr', 'Kata sandi baru tidak sama.'); return; } closeModal(); toast('Kata sandi diubah (demo, tidak disimpan).'); },
    chgContact: function (f) {
      var v = $('#ce').value.trim(), k = f.dataset.k;
      if (k === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { showErr('cerr', 'Format email belum benar.'); return; }
      if (k === 'phone' && !/^08\d{8,11}$/.test(v)) { showErr('cerr', 'Nomor HP harus diawali 08 dan 10 sampai 13 angka.'); return; }
      closeModal(); toast('Kode verifikasi dikirim (demo). Perubahan tidak disimpan.');
    },
    tfINext: function () {
      var t = ui.tf, co = countryBy(t.country), cur = t.cur || co.cur, msg = '';
      var idr = Math.round(t.iamt * RATE[cur]);
      if (!/^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/.test(t.swift)) msg = 'Kode SWIFT/BIC harus 8 atau 11 karakter, contoh format AAAABBCC atau AAAABBCCXXX.';
      else if (t.iacc.length < 6) msg = 'Nomor rekening atau IBAN terlalu pendek.';
      else if (t.iname.trim().length < 3) msg = 'Isi nama penerima sesuai rekening.';
      else if (ADDR_REQ[co.c] && t.addr.trim().length < 8) msg = 'Alamat penerima wajib diisi untuk negara ini (aturan contoh).';
      else if (t.iamt < 1) msg = 'Isi jumlah yang diterima.';
      else if (idr + FEE_INTL > S.balance) msg = 'Perkiraan total melebihi saldo Anda ' + rp(S.balance) + '.';
      if (msg) { showErr('terr', msg); return; }
      t.cur = cur; t.ck = false; t.step = 2; render();
    },
    benefEdit: function (f) {
      var b = S.benef.filter(function (x) { return x.id === f.dataset.id; })[0]; if (!b) return;
      var E = f.elements, nm = E.name.value.trim(), ac = E.acc.value.replace(b.intl ? /[^A-Za-z0-9]/g : /\D/g, '');
      if (nm.length < 2) { showErr('beerr', 'Nama penerima terlalu pendek.'); return; }
      if (b.intl) { var sw = E.swift.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (!/^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/.test(sw)) { showErr('beerr', 'Kode SWIFT/BIC tidak valid.'); return; } if (ac.length < 6) { showErr('beerr', 'Nomor rekening terlalu pendek.'); return; } b.swift = sw; b.addr = E.addr.value.trim(); b.acc = ac.toUpperCase(); }
      else { if (ac.length < 10 || ac.length > 16) { showErr('beerr', 'Nomor rekening harus 10 sampai 16 angka.'); return; } b.bank = E.bank.value; b.acc = ac; }
      b.name = nm; save(); closeModal(); render(true); toast('Penerima diperbarui.');
    },
    tfNext: function () {
      var t = ui.tf, fee = FEE[t.dest], msg = '';
      if (t.dest !== 'btn' && !t.bank) msg = 'Pilih bank tujuan.';
      else if (t.acc.length < 10 || t.acc.length > 16) msg = 'Nomor rekening harus 10 sampai 16 angka.';
      else if (!t.name) msg = 'Nomor rekening belum terverifikasi. Pakai nomor contoh di bawah.';
      else if (t.amount < 10000) msg = 'Jumlah minimal Rp 10.000.';
      else if (t.amount + fee > S.balance) msg = 'Saldo tidak cukup. Saldo Anda ' + rp(S.balance) + '.';
      if (msg) { showErr('terr', msg); return; }
      t.step = 2; render();
    },
    qrPay: function () {
      var q = ui.qr; if (q.busy) return;
      if (q.amount < 1000) { showErr('qerr', 'Jumlah minimal Rp 1.000.'); return; }
      if (q.amount > S.balance) { showErr('qerr', 'Saldo tidak cukup.'); return; }
      q.busy = true; var l = loading('Memproses pembayaran...');
      setTimeout(function () { unload(l); S.balance -= q.amount; var tx = addTx({ desc: 'Bayar QRIS ' + q.merchant, type: 'out', amount: q.amount, cat: 'qris' }); q.txid = tx.id; q.phase = 'done'; q.busy = false; render(); }, 1000);
    },
    tpNext: function () {
      var t = ui.tp; t.number = ($('#tpn').value || '').replace(/\D/g, '');
      if (!/^08\d{8,11}$/.test(t.number)) { showErr('terr', 'Nomor HP harus diawali 08 dan 10 sampai 13 angka.'); return; }
      if (!t.amount) { showErr('terr', 'Pilih nominal dulu.'); return; }
      t.step = 2; render();
    },
    billAdd: function (f) {
      var E = f.elements, name = E.name.value.trim(), amt = num(E.amount.value);
      if (!name) { showErr('berr', 'Nama tagihan belum diisi.'); return; }
      if (E.cust.value.replace(/\D/g, '').length < 4) { showErr('berr', 'Nomor pelanggan minimal 4 angka.'); return; }
      if (amt < 1000) { showErr('berr', 'Jumlah belum diisi.'); return; }
      S.bills.push({ id: 'b' + Date.now(), type: E.type.value, name: name, cust: E.cust.value.trim(), amount: amt, due: E.due.value, remind: true }); save(); closeModal(); render(true); toast('Tagihan disimpan.');
    },
    saveAdd: function (f) {
      var g = S.goals.filter(function (x) { return x.id === f.dataset.id; })[0], a = num($('#sa').value);
      if (a < 1000) { showErr('serr', 'Jumlah minimal Rp 1.000.'); return; }
      if (a > S.balance) { showErr('serr', 'Saldo rekening tidak cukup.'); return; }
      S.balance -= a; g.current += a; S.sHist.push({ id: 'h' + Date.now(), goal: g.id, type: 'in', amount: a, date: new Date().toISOString() }); addTx({ desc: 'Setoran tabungan ' + g.name, type: 'out', amount: a, cat: 'tabungan' }); save(); closeModal(); render(true); toast('Tabungan bertambah ' + rp(a) + '.');
    },
    saveOut: function (f) {
      var g = S.goals.filter(function (x) { return x.id === f.dataset.id; })[0], a = num($('#sa').value);
      if (a < 1000) { showErr('serr', 'Jumlah minimal Rp 1.000.'); return; }
      if (a > g.current) { showErr('serr', 'Jumlah melebihi tabungan terkumpul.'); return; }
      S.balance += a; g.current -= a; S.sHist.push({ id: 'h' + Date.now(), goal: g.id, type: 'out', amount: a, date: new Date().toISOString() }); addTx({ desc: 'Penarikan tabungan ' + g.name, type: 'in', amount: a, cat: 'tabungan' }); save(); closeModal(); render(true); toast('Penarikan ' + rp(a) + ' berhasil.');
    },
    goal: function (f) {
      var E = f.elements, name = E.name.value.trim(), target = num(E.target.value), amt = num(E.amt.value), sched = E.sched.value, id = f.dataset.id;
      if (!name) { showErr('gerr', 'Nama target belum diisi.'); return; }
      if (target < 100000) { showErr('gerr', 'Target minimal Rp 100.000.'); return; }
      if (sched !== 'none' && amt < 1000) { showErr('gerr', 'Isi jumlah setoran, atau pilih Tanpa jadwal.'); return; }
      if (id) { var g = S.goals.filter(function (x) { return x.id === id; })[0]; g.name = name; g.target = target; g.sched = sched; g.amt = sched === 'none' ? 0 : amt; }
      else S.goals.push({ id: 'g' + Date.now(), name: name, target: target, current: 0, sched: sched, amt: sched === 'none' ? 0 : amt });
      save(); closeModal(); render(true); toast('Target tersimpan.');
    },
    kpr: function () {
      var price = num($('#k1').value), dp = Number($('#k2').value) || 0, yrs = Number($('#k3').value), rate = (Number(String($('#k4').value).replace(',', '.')) || 0) / 100 / 12;
      var loan = price * (1 - dp / 100), n = yrs * 12, pay = rate ? loan * rate / (1 - Math.pow(1 + rate, -n)) : loan / n;
      $('#kres').innerHTML = price < 1 ? '<div class="msg err">Isi harga rumah.</div>' : '<div class="card"><dl class="kv"><dt>Pokok pinjaman</dt><dd>' + rp(loan) + '</dd><dt>Cicilan per bulan</dt><dd class="total">' + rp(pay) + '</dd><dt>Total bayar</dt><dd>' + rp(pay * n) + '</dd></dl></div>';
    },
    report: function (f) {
      var E = f.elements, cat = E.cat.value, d = E.desc.value.trim();
      if (!cat) { showErr('rerr', 'Pilih kategori masalah.'); return; }
      if (d.length < 10) { showErr('rerr', 'Ceritakan masalahnya minimal 10 huruf.'); return; }
      var no = 'BTN-DEMO-' + new Date().getFullYear() + '-' + pad(S.tnum++, 3), catName = E.cat.options[E.cat.selectedIndex].text;
      S.tickets.unshift({ no: no, cat: catName, ref: E.ref.value.trim(), desc: d, file: E.file.files[0] ? E.file.files[0].name : '', date: new Date().toISOString(), step: 0, pri: cat === 'pri', human: E.human.checked });
      addNotif('Laporan diterima', 'Nomor tiket contoh ' + no); save(); ui.hp = { tab: 'track', pre: null }; render(); modal('Laporan diterima', '<p>Nomor tiket contoh Anda:</p><h1>' + no + '</h1><p class="muted">Demo: tidak ada laporan nyata yang terkirim.</p><div class="actions"><button class="btn" data-act="closeModal">Lihat status</button></div>');
    },
    callback: function () { var v = $('#cbn').value.replace(/\D/g, ''); if (!/^08\d{8,11}$/.test(v)) { showErr('cberr', 'Nomor HP harus diawali 08 dan 10 sampai 13 angka.'); return; } closeModal(); toast('Permintaan dihubungi balik dicatat (demo).'); },
    suggest: function () { var v = $('#sg').value.trim(); if (v.length < 5) { showErr('sgerr', 'Tuliskan usulan Anda.'); return; } closeModal(); toast('Terima kasih. Usulan dicatat (demo).'); }
  };

  /* ---------- sesi ---------- */
  function startSession() {
    closeAllModals(); ui.stack = []; ui.screen = 'home'; render(); armIdle();
    addNotif('Masuk berhasil', 'Perangkat ini dikenali. ' + fmtDT(new Date().toISOString())); save();
  }
  function endSession() {
    clearTimeout(ui.idle); clearTimeout(ui.idleWarn); stopCam(); closeAllModals();
    ui.screen = 'login'; ui.stack = []; ui.login.attempts = 5; render();
  }
  function armIdle() {
    clearTimeout(ui.idle); clearTimeout(ui.idleWarn);
    if (isAuth(ui.screen)) return;
    ui.idleWarn = setTimeout(function () {
      if (isAuth(ui.screen)) return;
      modal('Sesi akan berakhir', '<p>Demi keamanan, sesi berakhir dalam 60 detik jika tidak ada aktivitas.</p><div class="actions"><button class="btn" data-act="closeModal">Tetap masuk</button></div>');
    }, 4 * 60 * 1000);
    ui.idle = setTimeout(function () { endSession(); toast('Sesi berakhir. Silakan masuk kembali.'); }, 5 * 60 * 1000);
  }

  /* ---------- pendengar global ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act],[data-go]');
    if (!el || (el.tagName === 'LABEL' && el.querySelector('input'))) { return; }
    armIdle();
    if (el.dataset.go) { go(el.dataset.go); return; }
    var fn = ACT[el.dataset.act];
    if (fn) fn(el, e);
  });
  document.addEventListener('input', function (e) {
    var el = e.target.closest('[data-in]'); if (!el) return;
    armIdle();
    var fn = IN[el.dataset.in]; if (fn) fn(el, e);
  });
  document.addEventListener('change', function (e) {
    var el = e.target.closest('[data-chg]'); if (!el) return;
    var fn = CHG[el.dataset.chg]; if (fn) fn(el, e);
  });
  document.addEventListener('submit', function (e) {
    var f = e.target.closest('form[data-form]'); if (!f) return;
    e.preventDefault(); armIdle();
    var fn = FORM[f.dataset.form]; if (fn) fn(f);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && $('#overlay').lastElementChild && !$('#overlay .loading')) closeModal();
  });

  render();
})();
