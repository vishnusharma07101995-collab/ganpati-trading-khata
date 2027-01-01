(function () {
'use strict';
var L = window.Logic, A = window.Android;

var T = {
 hi: {due:'आपको लेना है',adv:'एडवांस जमा',sale:'आज का उधार',recv:'आज की जमा',search:'नाम या नंबर खोजें',all:'सभी',onlyDue:'बकाया',high:'सबसे ज़्यादा',newCust:'+ नया ग्राहक',noCust:'अभी कोई ग्राहक नहीं है।\nनीचे बटन से पहला ग्राहक जोड़ें।',none:'कोई नहीं मिला',customers:'ग्राहक',
  name:'नाम',mobile:'मोबाइल नंबर',address:'पता',opening:'पुराना बकाया (अगर है)',save:'सेव करें',edit:'बदलें',del:'हटाएँ',cancel:'रद्द करें',needName:'नाम लिखें',badPhone:'मोबाइल नंबर सही नहीं है',badAmt:'सही रकम लिखें',editCust:'ग्राहक बदलें',
  credit:'उधार दिया',payment:'जमा मिला',addCredit:'🔴 उधार / बिक्री',addPay:'🟢 जमा',amount:'रकम (₹)',date:'तारीख',note:'सामान / विवरण',photo:'बिल की फोटो (गैलरी से)',viewPhoto:'बिल फोटो देखें',sendSms:'ग्राहक को SMS भेजें',entries:'अभी कोई एंट्री नहीं',openingRow:'पुराना बकाया',bal:'बाकी',
  call:'कॉल',remind:'रिमाइंडर',qr:'QR',pdf:'PDF',info:'बदलें',saved:'सेव हो गया',noPhone:'इस ग्राहक का मोबाइल नंबर नहीं है',noDue:'इस ग्राहक पर कोई बकाया नहीं है',message:'मैसेज',wa:'WhatsApp पर भेजें',smsSend:'SMS भेजें',done:'बंद करें',
  delEntry:'यह एंट्री हमेशा के लिए हटाएँ?',delCust:'ग्राहक को रीसायकल बिन में डालें?',delForever:'हमेशा के लिए मिटाएँ? यह वापस नहीं आएगा।',bin:'रीसायकल बिन',restore:'वापस लाएँ',empty:'खाली है',
  qrTitle:'पेमेंट QR',qrAmt:'रकम (खाली छोड़ें तो ग्राहक खुद भरेगा)',makeQr:'QR बनाएँ',qrWa:'QR WhatsApp पर भेजें',share:'और ऐप से भेजें',needUpi:'पहले सेटिंग में अपनी UPI ID डालें',badUpi:'UPI ID सही नहीं है',scan:'किसी भी UPI ऐप से स्कैन करें',check:'भेजने से पहले एक बार खुद स्कैन करके नाम जाँच लें।',
  settings:'सेटिंग',lang:'ऐप की भाषा',msgLang:'मैसेज की भाषा',firm:'फ़र्म का नाम',myPhone:'आपका मोबाइल',upi:'आपकी UPI ID',upiName:'UPI पर नाम (अंग्रेज़ी में)',autoSms:'हर एंट्री पर SMS अपने-आप भेजें',allowSms:'SMS अनुमति दें',appSet:'ऐप की सेटिंग खोलें',smsHelp:'अनुमति न मिले तो: ऐप की सेटिंग → ऊपर ⋮ → "Allow restricted settings", फिर SMS अनुमति दें।',
  templates:'मैसेज के शब्द',tplHelp:'{name} {firm} {amount} {balance} को वैसे ही रहने दें।',tCredit:'उधार का मैसेज',tPay:'जमा का मैसेज',tRem:'रिमाइंडर',reset:'मूल शब्द वापस लाएँ',pin:'PIN लॉक (4 से 6 अंक, खाली = बंद)',badPin:'PIN 4 से 6 अंक का हो',enterPin:'PIN डालें',wrong:'गलत PIN',
  backup:'बैकअप और रिस्टोर',doBackup:'बैकअप सेव करें',doRestore:'बैकअप से वापस लाएँ',restoreAsk:'अभी का सारा हिसाब इस बैकअप से बदल जाएगा। आगे बढ़ें?',restored:'हिसाब वापस आ गया',badBackup:'यह सही बैकअप फ़ाइल नहीं है',backupOk:'बैकअप सेव हो गया',backupFail:'बैकअप सेव नहीं हुआ',backupDue:'⚠️ बैकअप लेना बाकी है। यहाँ दबाएँ।',saveFail:'सेव नहीं हुआ! फ़ोन में जगह जाँचें।',loadFail:'हिसाब की फ़ाइल नहीं पढ़ी जा सकी। कुछ बदला नहीं गया है।',
  hDate:'तारीख',hDetail:'विवरण',stmt:'खाता विवरण'},
 en: {due:'You will receive',adv:'Advance held',sale:"Today's credit",recv:"Today's collection",search:'Search name or number',all:'All',onlyDue:'Due',high:'Highest first',newCust:'+ New customer',noCust:'No customers yet.\nAdd your first one below.',none:'No match',customers:'customers',
  name:'Name',mobile:'Mobile number',address:'Address',opening:'Previous due (if any)',save:'Save',edit:'Edit',del:'Delete',cancel:'Cancel',needName:'Enter a name',badPhone:'Mobile number is not valid',badAmt:'Enter a valid amount',editCust:'Edit customer',
  credit:'Credit given',payment:'Payment received',addCredit:'🔴 Credit / Sale',addPay:'🟢 Payment',amount:'Amount (₹)',date:'Date',note:'Items / note',photo:'Bill photo (from gallery)',viewPhoto:'View bill photo',sendSms:'Send SMS to customer',entries:'No entries yet',openingRow:'Previous due',bal:'Bal',
  call:'Call',remind:'Remind',qr:'QR',pdf:'PDF',info:'Edit',saved:'Saved',noPhone:'This customer has no mobile number',noDue:'This customer has nothing due',message:'Message',wa:'Send on WhatsApp',smsSend:'Send SMS',done:'Close',
  delEntry:'Delete this entry permanently?',delCust:'Move customer to recycle bin?',delForever:'Delete forever? This cannot be undone.',bin:'Recycle bin',restore:'Restore',empty:'Empty',
  qrTitle:'Payment QR',qrAmt:'Amount (leave empty to let customer enter)',makeQr:'Create QR',qrWa:'Send QR on WhatsApp',share:'Share with other app',needUpi:'Add your UPI ID in Settings first',badUpi:'UPI ID is not valid',scan:'Scan with any UPI app',check:'Scan it yourself once and check the name before sending.',
  settings:'Settings',lang:'App language',msgLang:'Message language',firm:'Firm name',myPhone:'Your mobile',upi:'Your UPI ID',upiName:'Name shown in UPI (English)',autoSms:'Send SMS automatically on every entry',allowSms:'Allow SMS',appSet:'Open app settings',smsHelp:'If blocked: app settings → ⋮ at top → "Allow restricted settings", then allow SMS.',
  templates:'Message wording',tplHelp:'Keep {name} {firm} {amount} {balance} as they are.',tCredit:'Credit message',tPay:'Payment message',tRem:'Reminder',reset:'Restore default wording',pin:'PIN lock (4–6 digits, empty = off)',badPin:'PIN must be 4–6 digits',enterPin:'Enter PIN',wrong:'Wrong PIN',
  backup:'Backup & restore',doBackup:'Save backup',doRestore:'Restore from backup',restoreAsk:'All current records will be replaced by this backup. Continue?',restored:'Records restored',badBackup:'Not a valid backup file',backupOk:'Backup saved',backupFail:'Backup failed',backupDue:'⚠️ Backup is due. Tap here.',saveFail:'Not saved! Check phone storage.',loadFail:'Could not read your records file. Nothing was changed.',
  hDate:'Date',hDetail:'Detail',stmt:'Account statement'}
};

var db, view = {page:'home', id:null, q:'', filter:'all'}, sheetOpen = false, locked = false;

function defaults() {
  return {v:1, settings:{lang:'hi', msgLang:'hi', firm:'गणपति ट्रेडिंग कंपनी', phone:'', upi:'', upiName:'Ganpati Trading Company', autoSms:true, pin:'', templates:{}, lastBackup:0}, customers:[]};
}
function t(k) { return T[db.settings.lang][k]; }
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function nice(d) { var p = d.split('-'); return p[2] + '/' + p[1] + '/' + p[0].slice(2); }
function toast(m) { $('toast').innerHTML = '<span>' + esc(m) + '</span>'; clearTimeout(toast.h); toast.h = setTimeout(function () { $('toast').innerHTML = ''; }, 2600); }
function save() { if (!A.save(JSON.stringify(db))) { alert(t('saveFail')); return false; } return true; }
function cust(id) { return db.customers.filter(function (c) { return c.id === id; })[0]; }
function live() { return db.customers.filter(function (c) { return !c.deleted; }); }

function on(root, sel, fn) {
  Array.prototype.forEach.call(root.querySelectorAll(sel), function (el) {
    el.addEventListener('click', function () { fn(el); });
  });
}
function sheet(html) { $('sheet').innerHTML = '<div class="panel">' + html + '</div>'; sheetOpen = true; on($('sheet'), '[data-close]', closeSheet); return $('sheet'); }
function closeSheet() { $('sheet').innerHTML = ''; sheetOpen = false; }

/* ---------- screens ---------- */
function render() {
  document.documentElement.lang = db.settings.lang;
  if (view.page === 'customer' && cust(view.id) && !cust(view.id).deleted) renderCustomer(cust(view.id));
  else { view.page = 'home'; renderHome(); }
}

function renderHome() {
  var due = 0, adv = 0, sale = 0, recv = 0, day = today();
  live().forEach(function (c) {
    var b = L.balance(c);
    if (b > 0) due += b; else adv -= b;
    c.entries.forEach(function (e) { if (e.date === day) { if (e.type === 'credit') sale += e.amount; else recv += e.amount; } });
  });
  var stale = live().length && Date.now() - db.settings.lastBackup > 7 * 864e5;
  $('app').innerHTML = '<header><div class="bar"><div class="logo">ग</div><div class="grow"><h1>' + esc(db.settings.firm) + '</h1><div class="sub">' + live().length + ' ' + t('customers') + '</div></div>'
    + '<button class="icon" id="langBtn">' + (db.settings.lang === 'hi' ? 'EN' : 'हि') + '</button><button class="icon" id="setBtn">⚙️</button></div>'
    + '<div class="hero"><div class="label">' + t('due') + '</div><div class="big">' + L.money(due) + '</div>' + (adv ? '<div class="label">' + t('adv') + ': ' + L.money(adv) + '</div>' : '')
    + '<div class="split"><div class="stat">' + t('sale') + '<b>' + L.money(sale) + '</b></div><div class="stat">' + t('recv') + '<b>' + L.money(recv) + '</b></div></div></div></header>'
    + '<main>' + (stale ? '<button class="banner" id="bk">' + t('backupDue') + '</button>' : '')
    + '<input class="search" id="q" placeholder="🔍 ' + t('search') + '" value="' + esc(view.q) + '">'
    + '<div class="chips">' + [['all','all'],['due','onlyDue'],['high','high']].map(function (f) { return '<button class="chip' + (view.filter === f[0] ? ' on' : '') + '" data-f="' + f[0] + '">' + t(f[1]) + '</button>'; }).join('')
    + '<button class="chip" id="qrBtn">▦ ' + t('qrTitle') + '</button></div><div id="list"></div></main><button class="fab" id="add">' + t('newCust') + '</button>';
  var app = $('app');
  $('q').addEventListener('input', function () { view.q = this.value; list(); });
  $('add').onclick = function () { customerForm(); };
  $('setBtn').onclick = settings;
  $('qrBtn').onclick = function () { qrForm(null); };
  if ($('bk')) $('bk').onclick = backup;
  $('langBtn').onclick = function () { db.settings.lang = db.settings.lang === 'hi' ? 'en' : 'hi'; save(); render(); };
  on(app, '[data-f]', function (el) { view.filter = el.getAttribute('data-f'); render(); });
  list();
}

function list() {
  var q = view.q.trim().toLowerCase();
  var rows = live().filter(function (c) {
    return (!q || c.name.toLowerCase().indexOf(q) >= 0 || c.phone.indexOf(q) >= 0) && (view.filter !== 'due' || L.balance(c) > 0);
  });
  function last(c) { return c.entries.reduce(function (m, e) { return Math.max(m, e.at); }, c.at); }
  rows.sort(view.filter === 'high' ? function (a, b) { return L.balance(b) - L.balance(a); } : function (a, b) { return last(b) - last(a); });
  $('list').innerHTML = rows.length ? rows.map(function (c) {
    var b = L.balance(c);
    return '<button class="row" data-id="' + c.id + '"><div class="av">' + esc(Array.from(c.name)[0]) + '</div><div class="grow"><div class="name">' + esc(c.name) + '</div><div class="small">' + esc(c.phone || c.address) + '</div></div>'
      + '<div class="amt ' + (b > 0 ? 'red' : 'green') + '">' + L.money(b) + '<span>' + (b < 0 ? t('adv') : t('bal')) + '</span></div></button>';
  }).join('') : '<div class="empty">' + (live().length ? t('none') : t('noCust').replace('\n', '<br>')) + '</div>';
  on($('list'), '[data-id]', function (el) { view.page = 'customer'; view.id = el.getAttribute('data-id'); render(); window.scrollTo(0, 0); });
}

function renderCustomer(c) {
  var b = L.balance(c), run = c.opening || 0;
  var rows = L.sorted(c).map(function (e) {
    run += e.type === 'credit' ? e.amount : -e.amount;
    return '<button class="row entry" data-e="' + e.id + '"><div class="grow"><div class="name">' + t(e.type) + '</div><div class="small">' + nice(e.date) + (e.note ? ' · ' + esc(e.note) : '') + (e.img ? ' · 📎' : '') + '</div></div>'
      + '<div class="amt ' + (e.type === 'credit' ? 'red' : 'green') + '">' + L.money(e.amount) + '<span>' + t('bal') + ' ' + (run < 0 ? '−' : '') + L.money(run) + '</span></div></button>';
  }).reverse().join('');
  if (c.opening) rows += '<div class="row"><div class="grow small">' + t('openingRow') + '</div><div class="amt">' + L.money(c.opening) + '</div></div>';
  $('app').innerHTML = '<header><div class="bar"><button class="icon" id="back">←</button><div class="grow"><h1>' + esc(c.name) + '</h1><div class="sub">' + esc([c.phone, c.address].filter(Boolean).join(' · ')) + '</div></div><button class="icon" id="delC">🗑</button></div>'
    + '<div class="hero"><div class="label">' + (b < 0 ? t('adv') : t('due')) + '</div><div class="big">' + L.money(b) + '</div></div></header><main><div class="actions">'
    + [['call','📞'],['remind','🔔'],['qr','▦'],['pdf','📄'],['info','✏️']].map(function (a) { return '<button class="act" data-a="' + a[0] + '"><i>' + a[1] + '</i>' + t(a[0]) + '</button>'; }).join('')
    + '</div>' + (rows || '<div class="empty">' + t('entries') + '</div>') + '</main><div class="bottom"><button class="btn r" id="cr">' + t('addCredit') + '</button><button class="btn g" id="pay">' + t('addPay') + '</button></div>';
  $('back').onclick = function () { view.page = 'home'; render(); };
  $('cr').onclick = function () { entryForm(c, 'credit'); };
  $('pay').onclick = function () { entryForm(c, 'payment'); };
  $('delC').onclick = function () { if (confirm(t('delCust'))) { c.deleted = Date.now(); save(); view.page = 'home'; render(); } };
  on($('app'), '[data-e]', function (el) { var e = c.entries.filter(function (x) { return x.id === el.getAttribute('data-e'); })[0]; entryForm(c, e.type, e); });
  on($('app'), '[data-a]', function (el) {
    var a = el.getAttribute('data-a');
    if (a === 'info') customerForm(c);
    else if (a === 'qr') qrForm(c);
    else if (a === 'pdf') statement(c);
    else if (!L.phone(c.phone)) toast(t('noPhone'));
    else if (a === 'call') A.dial(c.phone);
    else if (L.balance(c) <= 0) toast(t('noDue'));
    else messageSheet(c, compose(c, 'reminder'));
  });
}

/* ---------- forms ---------- */
function field(id, label, value, attrs, cls) { return '<label for="' + id + '">' + label + '</label><input class="field ' + (cls || '') + '" id="' + id + '" value="' + esc(value) + '" ' + (attrs || '') + '>'; }

function customerForm(c) {
  var s = sheet('<h2>' + (c ? t('editCust') : t('newCust').replace('+ ', '')) + '</h2>'
    + field('cn', t('name'), c ? c.name : '', 'maxlength="60"') + field('cp', t('mobile'), c ? c.phone : '', 'type="tel" maxlength="16"')
    + field('ca', t('address'), c ? c.address : '', 'maxlength="120"') + field('co', t('opening'), c && c.opening ? c.opening / 100 : '', 'inputmode="decimal"')
    + '<div class="stack"><button class="btn gold" id="ok">' + t('save') + '</button><button class="btn ghost" data-close>' + t('cancel') + '</button></div>');
  s.querySelector('#ok').onclick = function () {
    var name = $('cn').value.trim(), phone = $('cp').value.trim(), o = $('co').value.trim();
    var opening = o ? L.parseAmount(o) : 0;
    if (!name) return toast(t('needName'));
    if (phone && !L.phone(phone)) return toast(t('badPhone'));
    if (opening === null) return toast(t('badAmt'));
    if (!c) { c = {id:uid(), at:Date.now(), entries:[]}; db.customers.push(c); view.page = 'customer'; view.id = c.id; }
    c.name = name; c.phone = phone; c.address = $('ca').value.trim(); c.opening = opening;
    save(); closeSheet(); render();
  };
}

function shrink(file, done) {
  var reader = new FileReader();
  reader.onload = function () {
    var img = new Image();
    img.onload = function () {
      var k = Math.min(1, 1200 / Math.max(img.width, img.height)), cv = document.createElement('canvas');
      cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      done(cv.toDataURL('image/jpeg', 0.72).split(',')[1]);
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function entryForm(c, type, e) {
  var photo = null, canSms = !!L.phone(c.phone);
  var s = sheet('<h2 class="' + (type === 'credit' ? 'red' : 'green') + '">' + t(type) + ' · ' + esc(c.name) + '</h2>'
    + field('ea', t('amount'), e ? e.amount / 100 : '', 'inputmode="decimal" autocomplete="off"', 'money')
    + field('ed', t('date'), e ? e.date : today(), 'type="date"') + field('en', t('note'), e ? e.note : '', 'maxlength="120"')
    + field('ef', t('photo'), '', 'type="file" accept="image/*"')
    + (e && e.img ? '<img class="full" src="data:image/jpeg;base64,' + A.getImage(e.img) + '" alt="' + t('viewPhoto') + '">' : '')
    + (canSms ? '<label class="check"><input type="checkbox" id="es"' + (!e && db.settings.autoSms ? ' checked' : '') + '>' + t('sendSms') + '</label>' : '')
    + '<div class="stack"><button class="btn ' + (type === 'credit' ? 'r' : 'g') + '" id="ok">' + t('save') + '</button>'
    + (e ? '<button class="btn ghost" id="rm">' + t('del') + '</button>' : '') + '<button class="btn ghost" data-close>' + t('cancel') + '</button></div>');
  s.querySelector('#ef').addEventListener('change', function () { if (this.files[0]) shrink(this.files[0], function (b) { photo = b; }); });
  s.querySelector('#ok').onclick = function () {
    var amount = L.parseAmount($('ea').value), date = $('ed').value;
    if (!amount) return toast(t('badAmt'));
    var sms = canSms && $('es').checked;
    var isNew = !e, before = e ? JSON.stringify(e) : null;
    if (!e) e = {id:uid(), at:Date.now(), type:type};
    e.amount = amount; e.date = date || today(); e.note = $('en').value.trim();
    if (photo) { var id = uid(); if (A.saveImage(id, photo)) e.img = id; }
    if (isNew) c.entries.push(e);
    if (!save()) { if (isNew) { c.entries.pop(); e = null; } else { var old = JSON.parse(before); c.entries[c.entries.indexOf(e)] = old; e = old; } return; }
    closeSheet(); render();
    var text = compose(c, e.type, e.amount);
    if (sms) A.sendSms(L.phone(c.phone), text, c.name);
    if (canSms && isNew) messageSheet(c, text, sms); else toast(sms ? t('message') + ' ✓' : t('saved'));
  };
  if (e) s.querySelector('#rm').onclick = function () {
    if (!confirm(t('delEntry'))) return;
    c.entries.splice(c.entries.indexOf(e), 1); save(); closeSheet(); render();
  };
}

function compose(c, kind, amount) {
  var lang = db.settings.msgLang, tpl = db.settings.templates[lang + '_' + kind] || L.TEMPLATES[lang][kind];
  var text = L.message(tpl, {name:c.name, firm:db.settings.firm, amount:amount ? L.money(amount) : ''}, L.balance(c), lang);
  return db.settings.phone ? text + '\n📞 ' + db.settings.phone : text;
}

function messageSheet(c, text, smsSent) {
  var s = sheet('<h2>' + t('message') + '</h2><div class="msg">' + esc(text) + '</div><div class="stack"><button class="btn wa" id="w">' + t('wa') + '</button>'
    + (smsSent ? '' : '<button class="btn" id="m">' + t('smsSend') + '</button>') + '<button class="btn ghost" data-close>' + t('done') + '</button></div>');
  s.querySelector('#w').onclick = function () { A.whatsapp(L.phone(c.phone), text); closeSheet(); };
  if (!smsSent) s.querySelector('#m').onclick = function () { A.sendSms(L.phone(c.phone), text, c.name); closeSheet(); };
}

/* ---------- QR ---------- */
function drawQr(link, paise, payee) {
  var qr = qrcode(0, 'M'); qr.addData(link); qr.make();
  var n = qr.getModuleCount(), cv = document.createElement('canvas'), W = 900, H = 1240;
  cv.width = W; cv.height = H;
  var x = cv.getContext('2d');
  var g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0f1b3d'); g.addColorStop(1, '#1d2d5f');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.textAlign = 'center';
  function line(text, y, size, color, weight) {
    x.fillStyle = color;
    do { x.font = (weight || 700) + ' ' + size + 'px system-ui, "Noto Sans Devanagari", sans-serif'; size -= 2; } while (x.measureText(text).width > W - 80 && size > 18);
    x.fillText(text, W / 2, y);
  }
  line(db.settings.firm, 112, 58, '#edcc7a', 800);
  line(paise ? L.money(paise) : t('scan'), 220, paise ? 88 : 40, '#ffffff', 800);
  x.fillStyle = '#ffffff'; x.fillRect(110, 270, 680, 680);
  var cell = Math.floor(600 / n), off = Math.round((W - cell * n) / 2), top = 270 + Math.round((680 - cell * n) / 2);
  x.fillStyle = '#000000';
  for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) if (qr.isDark(r, k)) x.fillRect(off + k * cell, top + r * cell, cell, cell);
  line(payee, 1040, 40, '#ffffff');
  line(db.settings.upi, 1095, 34, '#edcc7a', 500);
  line(t('scan'), 1175, 30, '#c9cde0', 500);
  return cv.toDataURL('image/png');
}

function qrForm(c) {
  if (!L.validVpa(db.settings.upi)) { toast(t('needUpi')); return settings(); }
  var due = c ? L.balance(c) : 0;
  var s = sheet('<h2>' + t('qrTitle') + (c ? ' · ' + esc(c.name) : '') + '</h2>' + field('qa', t('qrAmt'), due > 0 ? due / 100 : '', 'inputmode="decimal"', 'money')
    + '<div class="stack"><button class="btn gold" id="mk">' + t('makeQr') + '</button></div><div id="qo"></div><div class="stack"><button class="btn ghost" data-close>' + t('done') + '</button></div>');
  s.querySelector('#mk').onclick = function () {
    var raw = $('qa').value.trim(), paise = raw ? L.parseAmount(raw) : 0;
    if (paise === null || (raw && !paise)) return toast(t('badAmt'));
    var link = L.upiLink(db.settings.upi, db.settings.upiName, paise, c ? c.name : '');
    var png = drawQr(link, paise, db.settings.firm), number = c ? L.phone(c.phone) : '';
    var caption = db.settings.firm + (paise ? '\n' + L.money(paise) : '') + '\nUPI: ' + db.settings.upi;
    $('qo').innerHTML = '<img class="full" id="qi" src="' + png + '"><div class="small">' + t('check') + '</div><div class="stack"><button class="btn wa" id="qw">' + t('qrWa') + '</button><button class="btn ghost" id="qs">' + t('share') + '</button></div>';
    $('qw').onclick = function () { A.shareImage(png.split(',')[1], number, caption, true); };
    $('qs').onclick = function () { A.shareImage(png.split(',')[1], number, caption, false); };
    $('qi').scrollIntoView({behavior:'smooth'});
  };
}

function statement(c) {
  var run = c.opening || 0;
  function signed(v) { return (v < 0 ? '-' : '') + L.money(v); }
  var rows = c.opening ? [['', t('openingRow'), '', '', signed(run)]] : [];
  L.sorted(c).forEach(function (e) {
    var cr = e.type === 'credit'; run += cr ? e.amount : -e.amount;
    rows.push([nice(e.date), e.note || t(e.type), cr ? L.money(e.amount) : '', cr ? '' : L.money(e.amount), signed(run)]);
  });
  A.sharePdf(JSON.stringify({firm:db.settings.firm, sub:t('stmt') + ' · ' + nice(today()) + (db.settings.phone ? ' · ' + db.settings.phone : ''), customer:c.name + (c.phone ? ' · ' + c.phone : ''),
    head:[t('hDate'), t('hDetail'), t('credit'), t('payment'), t('bal')], rows:rows, total:(run < 0 ? t('adv') : t('due')) + ': ' + L.money(run)}), L.phone(c.phone));
}

/* ---------- settings, bin, backup ---------- */
function select(id, label, v) { return '<label>' + label + '</label><select class="field" id="' + id + '"><option value="hi"' + (v === 'hi' ? ' selected' : '') + '>हिंदी</option><option value="en"' + (v === 'en' ? ' selected' : '') + '>English</option></select>'; }

function settings() {
  var st = db.settings, ml = st.msgLang;
  function tpl(kind, label) { return '<label>' + label + '</label><textarea class="field" id="tp_' + kind + '">' + esc(st.templates[ml + '_' + kind] || L.TEMPLATES[ml][kind]) + '</textarea>'; }
  var s = sheet('<h2>' + t('settings') + '</h2>' + field('sf', t('firm'), st.firm, 'maxlength="60"') + field('sp', t('myPhone'), st.phone, 'type="tel" maxlength="16"')
    + field('su', t('upi'), st.upi, 'autocapitalize="off" autocomplete="off" placeholder="name@bank"') + field('sn', t('upiName'), st.upiName, 'maxlength="40"') + select('sl', t('lang'), st.lang) + select('sm', t('msgLang'), ml)
    + '<label class="check"><input type="checkbox" id="sa"' + (st.autoSms ? ' checked' : '') + '>' + t('autoSms') + '</label>'
    + (A.smsAllowed() ? '' : '<div class="stack"><button class="btn ghost" id="perm">' + t('allowSms') + '</button><button class="btn ghost" id="aset">' + t('appSet') + '</button><div class="small">' + t('smsHelp') + '</div></div>')
    + field('pn', t('pin'), st.pin, 'type="password" inputmode="numeric" maxlength="6"')
    + '<h3>' + t('templates') + '</h3><div class="small">' + t('tplHelp') + '</div>' + tpl('credit', t('tCredit')) + tpl('payment', t('tPay')) + tpl('reminder', t('tRem'))
    + '<div class="stack"><button class="btn ghost" id="rs">' + t('reset') + '</button><button class="btn gold" id="ok">' + t('save') + '</button><button class="btn ghost" data-close>' + t('cancel') + '</button></div>'
    + '<h3>' + t('backup') + '</h3><div class="stack"><button class="btn" id="bk2">' + t('doBackup') + '</button><button class="btn ghost" id="rst">' + t('doRestore') + '</button><button class="btn ghost" id="bin">🗑 ' + t('bin') + '</button></div>');
  if (s.querySelector('#perm')) { $('perm').onclick = function () { A.askSmsPermission(); }; $('aset').onclick = function () { A.appSettings(); }; }
  $('bk2').onclick = backup;
  $('rst').onclick = function () { A.importBackup(); };
  $('bin').onclick = bin;
  $('rs').onclick = function () { ['credit','payment','reminder'].forEach(function (k) { $('tp_' + k).value = L.TEMPLATES[$('sm').value][k]; }); };
  $('sm').onchange = function () { var v = this.value; ['credit','payment','reminder'].forEach(function (k) { $('tp_' + k).value = st.templates[v + '_' + k] || L.TEMPLATES[v][k]; }); };
  $('ok').onclick = function () {
    var upi = $('su').value.trim(), pin = $('pn').value.trim(), lang = $('sm').value;
    if (upi && !L.validVpa(upi)) return toast(t('badUpi'));
    if (pin && !/^\d{4,6}$/.test(pin)) return toast(t('badPin'));
    st.firm = $('sf').value.trim() || defaults().settings.firm; st.phone = $('sp').value.trim(); st.upi = upi; st.pin = pin;
    st.upiName = L.ascii($('sn').value) || defaults().settings.upiName;
    st.lang = $('sl').value; st.msgLang = lang; st.autoSms = $('sa').checked;
    ['credit','payment','reminder'].forEach(function (k) {
      var v = $('tp_' + k).value.trim();
      if (!v || v === L.TEMPLATES[lang][k]) delete st.templates[lang + '_' + k]; else st.templates[lang + '_' + k] = v;
    });
    save(); closeSheet(); render(); toast(t('saved'));
  };
}

function bin() {
  var gone = db.customers.filter(function (c) { return c.deleted; });
  var s = sheet('<h2>' + t('bin') + '</h2>' + (gone.length ? gone.map(function (c) {
    return '<div class="row"><div class="grow"><div class="name">' + esc(c.name) + '</div><div class="small">' + L.money(L.balance(c)) + '</div></div><button class="chip" data-r="' + c.id + '">' + t('restore') + '</button><button class="chip red" data-x="' + c.id + '">' + t('del') + '</button></div>';
  }).join('') : '<div class="empty">' + t('empty') + '</div>') + '<button class="btn ghost" data-close>' + t('done') + '</button>');
  on(s, '[data-r]', function (el) { delete cust(el.getAttribute('data-r')).deleted; save(); bin(); render(); });
  on(s, '[data-x]', function (el) { if (confirm(t('delForever'))) { db.customers.splice(db.customers.indexOf(cust(el.getAttribute('data-x'))), 1); save(); bin(); render(); } });
}

function backup() {
  var images = {};
  db.customers.forEach(function (c) { c.entries.forEach(function (e) { if (e.img) images[e.img] = A.getImage(e.img); }); });
  A.exportBackup(JSON.stringify({app:'ganpati-khata', data:db, images:images}), 'ganpati-khata-' + today() + '.json');
}
window.onBackupSaved = function (ok) { if (ok) { db.settings.lastBackup = Date.now(); save(); render(); } toast(t(ok ? 'backupOk' : 'backupFail')); };

function valid(d) {
  var id = /^[a-z0-9]{1,40}$/;
  return d && d.v === 1 && d.settings && Array.isArray(d.customers) && d.customers.every(function (c) {
    return id.test(c.id) && typeof c.name === 'string' && c.name && typeof c.phone === 'string' && Number.isInteger(c.opening || 0) && Array.isArray(c.entries) && c.entries.every(function (e) {
      return id.test(e.id) && (e.type === 'credit' || e.type === 'payment') && Number.isInteger(e.amount) && /^\d{4}-\d{2}-\d{2}$/.test(e.date) && (!e.img || id.test(e.img));
    });
  });
}
function adopt(d) {
  var s = defaults().settings;
  Object.keys(s).forEach(function (k) { if (d.settings[k] === undefined) d.settings[k] = s[k]; });
  ['lang','msgLang'].forEach(function (k) { if (d.settings[k] !== 'en') d.settings[k] = 'hi'; });
  return d;
}
window.onBackupLoaded = function (text) {
  var b;
  try { b = JSON.parse(text); } catch (err) { return toast(t('badBackup')); }
  if (!b || b.app !== 'ganpati-khata' || !valid(b.data)) return toast(t('badBackup'));
  if (!confirm(t('restoreAsk'))) return;
  Object.keys(b.images || {}).forEach(function (k) { A.saveImage(k, b.images[k]); });
  db = adopt(b.data); save(); closeSheet(); view.page = 'home'; render(); toast(t('restored'));
};

/* ---------- lock, back button, start ---------- */
function lock() {
  if (!db.settings.pin) return;
  locked = true;
  $('lock').innerHTML = '<div><div class="logo">ग</div><h1>' + esc(db.settings.firm) + '</h1><p>' + t('enterPin') + '</p><input class="field" id="pi" type="password" inputmode="numeric" maxlength="6"></div>';
  $('pi').addEventListener('input', function () {
    if (this.value === db.settings.pin) { locked = false; $('lock').innerHTML = ''; }
    else if (this.value.length >= db.settings.pin.length) { this.value = ''; toast(t('wrong')); }
  });
}
var hiddenAt = 0;
window.onAppHidden = function () { hiddenAt = Date.now(); };
window.onAppShown = function () {
  /* a short trip to the gallery or WhatsApp should not ask for the PIN again */
  if (hiddenAt && Date.now() - hiddenAt > 60000 && !locked) { closeSheet(); lock(); }
  hiddenAt = 0;
};
window.onBack = function () {
  if (locked) return false;
  if (sheetOpen) { closeSheet(); return true; }
  if (view.page === 'customer') { view.page = 'home'; render(); return true; }
  return false;
};

(function start() {
  var raw = A.load(), d = null;
  if (raw) { try { d = JSON.parse(raw); } catch (e) { d = null; } }
  if (raw && !valid(d)) { db = defaults(); document.getElementById('app').innerHTML = '<div class="empty">' + t('loadFail') + '</div>'; return; }
  db = d ? adopt(d) : defaults();
  render(); lock();
})();
})();
