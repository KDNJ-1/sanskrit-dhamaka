import { CONFIG } from './firebase-config.js';
const B = 'https://www.gstatic.com/firebasejs/10.12.2/', $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
if (!CONFIG || !CONFIG.apiKey || CONFIG.apiKey.startsWith('PASTE')) { app.innerHTML = '<div class="card">Firebase is not configured. Fill in <code>js/firebase-config.js</code> first (see README).</div>'; throw 0; }
const [{ initializeApp }, A, F] = await Promise.all([import(B + 'firebase-app.js'), import(B + 'firebase-auth.js'), import(B + 'firebase-database.js')]);
const fa = initializeApp(CONFIG), auth = A.getAuth(fa), db = F.getDatabase(fa);
const get = async p => (await F.get(F.ref(db, p))).val() || {}, ref = p => F.ref(db, p);
const GN = { tiles: 'सप्तस्वर Piano Tiles', pop: 'बुद्बुद-विस्फोट Bubble Burst', shoot: 'शब्द-तोप Word Cannon', rush: 'शीघ्रम् Rapid Fire', blast: 'विभक्ति-विस्फोट Case Blast', builder: 'सारणी-संयोजन Table Builder', trio: 'त्रिलिङ्ग-मेलन Gender Trio', match: 'युग्म-मेलन Match Up', gender: 'लिङ्ग-विवेक Gender Sorter', spot: 'दोष-दर्शन Spot the Mistake', race: 'सारणी-दौड़ Table Race', listen: 'श्रवण-पहचान Listen & Pick', flash: 'स्मृति-पत्र Flashcards' };
const CLS = { all: 'सभी / All', 6: 'कक्षा 6', 7: 'कक्षा 7', 8: 'कक्षा 8', 9: 'कक्षा 9-10' };
const CK = ['all', '6', '7', '8', '9'];
 let tab = 'stu', R = {}, P = {}, U = {}, A_ATT = {}, CL = {}, msg = '';
const day = (o = 0) => new Date(Date.now() - o * 864e5).toLocaleDateString('sv');
const mins = s => Math.round((s || 0) / 60);
$('#out').onclick = () => A.signOut(auth);
A.onAuthStateChanged(auth, async u => {
  if (!u || u.isAnonymous) return login();
  $('#who').textContent = u.email; $('#out').hidden = false;
  try { const ok = (await F.get(ref('admins/' + u.uid))).val(); if (ok !== true) return nope(u); } catch (e) { return nope(u); }
  await load(); render();
});
function login(e) {
  $('#out').hidden = true; $('#who').textContent = '';
  app.innerHTML = `<div class="card" style="max-width:380px;margin:40px auto"><h2>🔐 Teacher login</h2><label>Email<input id="em" type="email" autocomplete="username"></label><label>Password<input id="pw" type="password" autocomplete="current-password"></label><p class="warn" id="er">${esc(e || '')}</p><button id="go">Login</button></div>`;
  $('#go').onclick = async () => { try { await A.signInWithEmailAndPassword(auth, $('#em').value.trim(), $('#pw').value); } catch (x) { login('Wrong email or password.'); } };
}
function nope(u) { app.innerHTML = `<div class="card"><h2>⛔ Not a teacher account yet</h2><p>In Firebase → Realtime Database → Data, add a node <b>admins</b> → <b class="code">${esc(u.uid)}</b> = <b>true</b>, then refresh this page.</p></div>`; $('#out').hidden = false; }
async function fixClass() {
  await load(); const lb = await get('lb'), by = {}, up = {}; let moved = 0;
  Object.values(R).forEach(r => { if (r.uid && r.c) by[r.uid] = r; });
 for (const cc in lb) for (const g in lb[cc]) for (const u in lb[cc][g]) {
  const r = by[u];
  if (!r || r.c === cc) continue;
  const x = lb[cc][g][u], ex = lb[r.c] && lb[r.c][g] && lb[r.c][g][u];
  if (!ex || ex.s < x.s) up[`lb/${r.c}/${g}/${u}`] = x;
  up[`lb/${cc}/${g}/${u}`] = null;
  moved++;
}
 if (Object.keys(up).length) await F.update(ref(''), up);
  return moved;
}
async function load() { [R, P, U, A_ATT, CL] = await Promise.all([get('roster'), get('players'), get('usage'), get('attempts'), get('codeLinks')]); }
const normCode = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');

function uidsForCode(code, lb = {}) {
  const c = normCode(code);
  const set = new Set();
  const r = R[c];
  if (r && r.uid) set.add(r.uid);
  for (const [uid, p] of Object.entries(P || {})) {
    if (normCode(p && p.k) === c) set.add(uid);
  }
  for (const uId of Object.keys(CL[c] || {})) {
  set.add(uId);
}
  for (const cls in lb) {
    for (const game in lb[cls]) {
      for (const [key, x] of Object.entries(lb[cls][game] || {})) {
        if (x && normCode(x.k) === c) {
          if (x.uid) set.add(x.uid);
          if (key !== c) set.add(key);
        }
      }
    }
  }
  return [...set];
}

const rowsOf = () => Object.keys(R).map(code => {
  const r = R[code] || {};
  const linkedUids = uidsForCode(code);
  const primaryUid = r.uid || linkedUids[0] || '';
  const p = P[primaryUid] || {};

  // Merge usage across all devices linked to this joinCode (max per day avoids double-counting identical syncs)
  const mergedUsage = {};
  for (const uId of linkedUids) {
    const uObj = U[uId] || {};
    for (const [dKey, sec] of Object.entries(uObj)) {
      mergedUsage[dKey] = Math.max(mergedUsage[dKey] || 0, Number(sec) || 0);
    }
  }

  const d7 = [...Array(7)].reduce((a, _, i) => a + (mergedUsage[day(i)] || 0), 0);
  const mo = Object.keys(mergedUsage)
    .filter(k => k.slice(0, 7) == day().slice(0, 7))
    .reduce((a, k) => a + mergedUsage[k], 0);

  const latestPen = r.penName || p.n || '';
  const latestAvatar = r.avatar || p.a || '';

  return {
    code,
    n: r.n,
    c: r.c,
    uid: primaryUid,
    uids: linkedUids,
    p: { ...p, n: latestPen, a: latestAvatar },
    u: mergedUsage,
    today: mergedUsage[day()] || 0,
    d7,
    mo
  };
}).sort((a, b) => (a.c + a.n).localeCompare(b.c + a.n));
const st = m => m >= 120 ? '<span class="warn">🛑 ' + m + '</span>' : m >= 90 ? '<span class="mid">⚠️ ' + m + '</span>' : m;
function tabs() { return `<nav class="noprint">${[['stu', '👩‍🎓 विद्यार्थी Students'], ['tim', '⏱ समय Time'], ['sco', '🏆 स्कोर Scores'], ['not', '📢 सूचना Notices'], ['tou', '🎯 टूर्नामेंट Tournaments'], ['set', '⚙️ सेटिंग Settings']].map(x => `<button class="${tab == x[0] ? 'on' : 'sec'}" data-t="${x[0]}">${x[1]}</button>`).join('')}<button class="sec" data-t="rf">🔄 Refresh</button></nav>${msg ? `<div class="card ok">${msg}</div>` : ''}`; }
async function render() {
  app.innerHTML = tabs() + '<div id="body"><p>Loading…</p></div>'; msg = '';
  document.querySelectorAll('nav [data-t]').forEach(b => b.onclick = async () => { if (b.dataset.t == 'rf') { await load(); return render(); } tab = b.dataset.t; render(); });
  await ({ stu, tim, sco, not: notices, tou, set })[tab]();
}
const body = h => { $('#body').innerHTML = h; };
// ---- students
async function stu() {
  const L = rowsOf();
  body(`<div class="card"><h2>➕ विद्यार्थी जोड़ो Add students</h2><small>हर पंक्ति: <b>नाम, कक्षा</b> (कक्षा = 6, 7, 8 या 9). Example: <code>Rahul Patil, 7</code>. हर विद्यार्थी के लिए जॉइन कोड बनेगा।</small><textarea id="ns" placeholder="Rahul Patil, 7&#10;Sneha Joshi, 8"></textarea><button id="add">कोड बनाओ Generate codes</button></div>
  <div class="card"><h2>विद्यार्थी सूची (${L.length})</h2><button class="sec noprint" id="csv">⬇️ CSV</button> <button class="sec noprint" id="fixc">🛠️ गलत कक्षा के स्कोर ठीक करो</button> <button class="sec noprint" onclick="print()">🖨️ Print codes</button><table><tr><th>नाम<th>कक्षा<th>जॉइन कोड<th>स्थिति<th>उपनाम<th>दल<th>XP<th>आज (मि.)<th>7 दिन<th>महीना<th>अंतिम खेल<th class="noprint"></tr>${L.map(r => `<tr><td>${esc(r.n)}<td><select data-cc="${esc(r.code)}" style="width:auto">${CK.map(c => `<option value="${c}" ${r.c == c ? 'selected' : ''}>${CLS[c]}</option>`).join('')}</select><td class="code">${esc(r.code)}<td>${r.uid ? '<span class="ok">✅ जुड़ा</span>' : '⏳ बाकी'}<td>${esc(r.p.a || '')} ${esc(r.p.n || '')}<td>${esc(r.p.tm || '')}<td>${r.p.xp || 0}<td>${st(mins(r.today))}<td>${mins(r.d7)}<td>${mins(r.mo)}<td>${r.p.last ? new Date(r.p.last).toLocaleString('hi-IN') : '—'}<td class="noprint">${r.uid ? `<button class="sec" data-rs="${esc(r.code)}">कोड रीसेट</button> ` : ''}<button class="sec" data-ra="${esc(r.code)}">↺ अंक रीसेट</button> <button class="red" data-dl="${esc(r.code)}">हटाओ</button></tr>`).join('')}</table><small>नया फोन/ब्राउज़र हो तो "कोड रीसेट" दबाओ, ताकि विद्यार्थी फिर से जुड़ सके।</small></div>`);
  $('#add').onclick = async () => {
    const lines = $('#ns').value.split('\n').map(x => x.trim()).filter(Boolean), up = {}, out = [], AL = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    for (const l of lines) { const [n, c] = l.split(',').map(x => x.trim()); if (!n) continue; let code; do { code = Array.from({ length: 6 }, () => AL[Math.random() * AL.length | 0]).join(''); } while (R[code] || up[code]); up[code] = { n, c: ['6', '7', '8', '9'].includes(c) ? c : 'all', ts: Date.now() }; out.push([n, up[code].c, code]); }
    if (!out.length) return; await F.update(ref('roster'), up); await load(); msg = `✅ ${out.length} कोड बने। नीचे सूची में हैं; प्रिंट करके बाँटो।`; render();
  };
  $('#csv').onclick = () => { const t = 'Name,Class,Code,Joined,PenName,Team,XP,TodayMin,Min7d,MinMonth\n' + L.map(r => [r.n, r.c, r.code, r.uid ? 'yes' : 'no', r.p.n || '', r.p.tm || '', r.p.xp || 0, mins(r.today), mins(r.d7), mins(r.mo)].map(x => `"${String(x).replace(/"/g, '""')}"`).join(',')).join('\n'); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + t], { type: 'text/csv' })); a.download = 'students.csv'; a.click(); };
  document.querySelectorAll('[data-cc]').forEach(s => s.onchange = async () => { await F.set(ref(`roster/${s.dataset.cc}/c`), s.value); const m = await fixClass(); await load(); msg = `✅ कक्षा बदली; ${m} स्कोर सही कक्षा में ले जाए गए`; render(); });
  $('#fixc').onclick = async () => { const m = await fixClass(); await load(); msg = m ? `✅ ${m} स्कोर गलत कक्षा से सही कक्षा में ले जाए गए` : '✅ सब स्कोर पहले से सही कक्षा में हैं'; render(); };
  document.querySelectorAll('[data-rs]').forEach(b => b.onclick = async () => { if (confirm('कोड रीसेट करें?')) { await F.remove(ref(`roster/${b.dataset.rs}/uid`)); await load(); render(); } });
  document.querySelectorAll('[data-ra]').forEach(b => b.onclick = async () => { const r = R[b.dataset.ra]; if (!confirm(r.n + ' के सारे अंक, रैंक और गलतियाँ रीसेट करें? (खेल-समय का रिकॉर्ड बना रहेगा)')) return; const up = {}; up[`roster/${b.dataset.ra}/rs`] = Date.now(); if (r.uid) { const lb = await get('lb'); for (const c in lb) for (const g in lb[c]) if (lb[c][g][r.uid]) up[`lb/${c}/${g}/${r.uid}`] = null; const tt = await get('tscores'); for (const t in tt) if (tt[t][r.uid]) up[`tscores/${t}/${r.uid}`] = null; up[`players/${r.uid}/xp`] = 0; up[`players/${r.uid}/best`] = null; } await F.update(ref(''), up); await load(); msg = '✅ ' + r.n + ' का खाता रीसेट हुआ; अगली बार ऐप खुलते ही उसके फ़ोन पर भी अंक शून्य हो जाएँगे।'; render(); });
  document.querySelectorAll('[data-dl]').forEach(b => b.onclick = async () => { if (confirm('यह विद्यार्थी सूची से हटाएँ?')) { await F.remove(ref('roster/' + b.dataset.dl)); await load(); render(); } });
}
// ---- time
async function tim() {
  const L = rowsOf(), days = [...Array(14)].map((_, i) => day(i));
  body(`<div class="card"><h2>⏱ खेल-समय रिपोर्ट (मिनट)</h2><small>🛑 = 120 मि. सीमा पूरी, ⚠️ = 90+ मि.</small><table><tr><th>नाम<th>कक्षा${days.map(d => `<th>${d.slice(5)}`).join('')}<th>महीना</tr>${L.map(r => `<tr><td>${esc(r.n)}<td>${esc(r.c)}${days.map(d => `<td>${st(mins(r.u[d]))}`).join('')}<td><b>${mins(r.mo)}</b></tr>`).join('')}</table></div>`);
}
// ---- scores
async function sco() {
  body(`<div class="card"><h2>🏆 स्कोर</h2><div class="row"><label>कक्षा<select id="cl"><option value="*">🌐 सभी कक्षाएँ एक साथ</option>${CK.map(c => `<option value="${c}">${CLS[c]}</option>`).join('')}</select></label><label>खेल<select id="gm"><option value="total">कुल Total</option>${Object.keys(GN).map(k => `<option value="${k}">${GN[k]}</option>`).join('')}<option value="daily-${day()}">आज की चुनौती Daily</option></select></label><label>गणना<select id="mode"><option value="sum">जोड़ (All sessions)</option><option value="max">सर्वश्रेष्ठ (Best)</option></select></label></div><button class="sec" id="rfs">🔄 ताज़ा करो</button> <button class="sec" id="mergeCode">🧩 कोड से स्कोर जोड़ो (Merge)</button><div id="sl"></div></div>
  <div class="card"><h2>🧹 रीसेट</h2><button class="red" id="r1">चुनी कक्षा का पूरा लीडरबोर्ड हटाओ</button> <button class="red" id="r2">चुनी कक्षा के दल-अंक हटाओ</button> <button class="red" id="r3">⚠️ सभी विद्यार्थियों के अंक रीसेट (नई शुरुआत)</button></div>`);

  const latestNameFor = (code, fallbackRow, uidList) => {
    const c = normCode(code);
    if (c && R[c] && R[c].penName) return { a: R[c].avatar || fallbackRow.a || '🦚', n: R[c].penName };
    let best = null;
    for (const uId of uidList) {
      const pl = P[uId];
      if (pl && pl.n && (!best || (pl.last || 0) >= (best.last || 0))) best = pl;
    }
    return best ? { a: best.a || fallbackRow.a || '🦚', n: best.n } : { a: fallbackRow.a || '🦚', n: fallbackRow.n || '?' };
  };

  const show = async () => {
   const cc = $('#cl').value, g = $('#gm').value, mode = $('#mode').value;
const cs = cc == '*' ? ['6', '7', '8', '9', 'all'] : [cc], grp = new Map();

    for (const cls of cs) {
const v = await get(`lb/${cls}/${g}`);
for (const [u, x] of Object.entries(v || {})) {
  if (!x) continue;
        const code = normCode(x.k || (R[u] ? u : ''));
        const k = code ? ('c:' + code) : ('n:' + String(x.n || '').toLowerCase());
        const o = grp.get(k) || { code, x, us: [], uids: new Set(), sum: 0, max: -1, latestT: 0, c: cls };
        o.us.push(cls + '|' + u);
        if (x.uid) o.uids.add(x.uid);
        if (!code) o.uids.add(u);
        const sc = Number(x.s) || 0;
        o.sum += sc;
        if (sc >= o.max) { o.max = sc; o.c = cls; }
        if ((x.t || 0) >= o.latestT) { o.latestT = x.t || 0; o.x = x; }
        grp.set(k, o);
      }
    }
    const attByCode = A_ATT || {};
    for (const [code, entries] of Object.entries(attByCode)) {
      const cCode = normCode(code);
      if (!cCode) continue;
      for (const [aid, x] of Object.entries(entries || {})) {
        if (!x) continue;
        if (cc !== '*' && cc !== 'all' && x.cls && String(x.cls) !== String(cc)) continue;
        if (g !== 'total' && x.game && String(x.game) !== String(g)) continue;
        const k = 'c:' + cCode;
        const o = grp.get(k) || { code: cCode, x, us: [], uids: new Set(), sum: 0, max: -1, latestT: 0, c: cc };
        if (x.uid) o.uids.add(x.uid);
        const sc = Number(x.s) || 0;
        o.sum += sc;
        if (sc >= o.max) { o.max = sc; o.c = cc; }
        if ((x.t || 0) >= o.latestT) { o.latestT = x.t || 0; o.x = x; }
        grp.set(k, o);
      }
    }
    const L = rowsOf();
    const rows = [...grp.values()]
      .map(o => ({ ...o, score: mode === 'max' ? o.max : o.sum, disp: latestNameFor(o.code, o.x, [...o.uids]) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 50);
    $('#sl').innerHTML = rows.length
      ? `<table><tr><th>#<th>उपनाम<th>कोड<th>स्कोर<th>विद्यार्थी<th>डिवाइस<th></tr>${rows.map((o, i) => {
          const r = L.find(z => z.code === o.code || z.uids.some(id => o.uids.has(id)));
          return `<tr><td>${i + 1}<td>${esc(o.disp.a)} ${esc(o.disp.n)}${cc == '*' ? ' <small>(' + esc(CLS[o.c] || o.c) + ')</small>' : ''}<td class="code">${esc(o.code || '—')}<td>${Math.round(o.score * 100) / 100}<td>${esc(r ? r.n : '—')}<td>${o.us.length > 1 ? '<span class="mid">×' + o.us.length + ' (मर्ज)</span>' : '1'}<td><button class="red" data-d="${o.us.join(',')}">हटाओ</button></tr>`;
        }).join('')}</table>`
      : '<p>कोई स्कोर नहीं</p>';
    document.querySelectorAll('[data-d]').forEach(b => b.onclick = async () => {
      for (const q of b.dataset.d.split(',')) {
        const [dCls, u] = q.split('|');
        if (dCls && u) await F.remove(ref(`lb/${dCls}/${g}/${u}`));
      }
      show();
    });
  };

  $('#mergeCode').onclick = async () => {
   const cc = $('#cl').value, g = $('#gm').value;
    const cs = cc == '*' ? ['6', '7', '8', '9', 'all'] : [cc];
    const up = {};
    let merged = 0;
    for (const cls of cs) {
     const v = await get(`lb/${cls}/${g}`);
      const buckets = new Map();
      for (const [u, x] of Object.entries(v || {})) {
        const code = normCode(x.k || (R[u] ? u : ''));
        if (!code) continue;
        const arr = buckets.get(code) || [];
        arr.push({ u, x });
        buckets.set(code, arr);
      }
      for (const [code, arr] of buckets.entries()) {
        if (arr.length < 2 && arr[0].u === code) continue;
        const sum = arr.reduce((a, it) => a + (Number(it.x.s) || 0), 0);
        const newest = arr.slice().sort((a, b) => (b.x.t || 0) - (a.x.t || 0))[0].x;
        const pen = (R[code] && R[code].penName) || newest.n;
        const av = (R[code] && R[code].avatar) || newest.a;
        up[`lb/${cls}/${g}/${code}`] = { ...newest, k: code, n: pen, a: av, s: Math.round(sum * 100) / 100 };
        for (const it of arr) if (it.u !== code) up[`lb/${cls}/${g}/${it.u}`] = null;
        merged++;
      }
    }
    if (Object.keys(up).length) await F.update(ref(''), up);
    msg = merged ? `✅ ${merged} विद्यार्थी के रिकॉर्ड कोड के हिसाब से जुड़ गए` : '✅ मर्ज करने के लिए कोई अलग रिकॉर्ड नहीं मिला';
    render();
  };

  $('#rfs').onclick = () => show();
  $('#cl').onchange = $('#gm').onchange = $('#mode').onchange = show;
  show();
  $('#r1').onclick = async () => { if ($('#cl').value == '*') return alert('पहले कोई एक कक्षा चुनो'); if (confirm('पक्का हटाएँ?')) { await F.remove(ref('lb/' + $('#cl').value)); msg = '✅ हटा दिया'; render(); } };
  $('#r2').onclick = async () => { if ($('#cl').value == '*') return alert('पहले कोई एक कक्षा चुनो'); if (confirm('पक्का हटाएँ?')) { await F.remove(ref('teams/' + $('#cl').value)); msg = '✅ हटा दिया'; render(); } };
  $('#r3').onclick = async () => { if (!confirm('सभी विद्यार्थियों के अंक, लीडरबोर्ड, दल-अंक और टूर्नामेंट-स्कोर रीसेट करें? (खेल-समय का रिकॉर्ड बना रहेगा)')) return; const up = { lb: null, teams: null, tscores: null, 'settings/resetAll': Date.now() }; Object.keys(P).forEach(u => { up[`players/${u}/xp`] = 0; up[`players/${u}/best`] = null; }); await F.update(ref(''), up); await load(); msg = '✅ सब रीसेट हो गया; सबके फ़ोन पर अगली बार ऐप खुलते ही अंक शून्य हो जाएँगे।'; render(); };
}
// ---- notices
async function notices() {
  const N = await get('notices');
  body(`<div class="card"><h2>📢 नई सूचना New notice</h2><label>शीर्षक Title<input id="nt" maxlength="80"></label><label>संदेश Message<textarea id="nb" maxlength="600"></textarea></label><div class="row"><label>किसके लिए<select id="nc">${CK.map(c => `<option value="${c}">${CLS[c]}</option>`).join('')}</select></label><label>कितने दिन दिखे (0 = हटाने तक)<input id="ne" type="number" min="0" value="7"></label></div><label class="chk"><input type="checkbox" id="np" checked> खोलते ही पॉपअप भी दिखाओ</label><br><button id="ns">भेजो Post</button></div>
  <div class="card"><h2>चालू सूचनाएँ</h2><table><tr><th>शीर्षक<th>किसके लिए<th>तारीख<th>समाप्ति<th></tr>${Object.entries(N).sort((a, b) => b[1].ts - a[1].ts).map(([id, x]) => `<tr><td>${esc(x.t)}<td>${esc(CLS[x.c] || x.c)}<td>${new Date(x.ts).toLocaleDateString('hi-IN')}<td>${x.exp ? new Date(x.exp).toLocaleDateString('hi-IN') : '—'}<td><button class="red" data-d="${id}">हटाओ</button></tr>`).join('')}</table></div>`);
  $('#ns').onclick = async () => { const t = $('#nt').value.trim(); if (!t) return; const e = +$('#ne').value; await F.push(ref('notices'), { t, b: $('#nb').value.trim(), c: $('#nc').value, pop: $('#np').checked, ts: Date.now(), exp: e ? Date.now() + e * 864e5 : 0 }); msg = '✅ सूचना भेज दी'; render(); };
  document.querySelectorAll('[data-d]').forEach(b => b.onclick = async () => { await F.remove(ref('notices/' + b.dataset.d)); render(); });
}
// ---- tournaments
const loc = ms => { const d = new Date(ms - new Date().getTimezoneOffset() * 6e4); return d.toISOString().slice(0, 16); };
async function tou() {
  const T = await get('tournaments');
  body(`<div class="card"><h2>🎯 नया टूर्नामेंट New tournament</h2><label>नाम Title<input id="tt" maxlength="60" placeholder="रविवार विशेष / Sunday Special"></label><label>विवरण Description<textarea id="td" maxlength="400"></textarea></label>
  <div class="row"><label>प्रकार Format<select id="tf"><option value="single">एक खेल, सबसे अच्छा स्कोर</option><option value="multi">कई खेल, सबसे अच्छे स्कोर का जोड़</option></select></label><label>किसके लिए<select id="tc">${CK.map(c => `<option value="${c}">${CLS[c]}</option>`).join('')}</select></label><label>शुरू<input id="ts" type="datetime-local"></label><label>समाप्त<input id="te" type="datetime-local"></label></div>
  <button class="sec" id="sun">📅 इस रविवार 10:00–20:00 भरो</button><label>खेल चुनो (एक-खेल में सिर्फ़ एक)</label><div>${Object.keys(GN).map(k => `<label class="chk"><input type="checkbox" name="gk" value="${k}"> ${GN[k]}</label>`).join('')}</div><button id="tp">टूर्नामेंट बनाओ Create</button></div>
  <div class="card"><h2>सभी टूर्नामेंट</h2>${Object.entries(T).sort((a, b) => b[1].s - a[1].s).map(([id, x]) => { const n = Date.now(), s = n < x.s ? '⏳ आगामी' : n <= x.e ? '🟢 चल रहा' : '✅ समाप्त'; return `<div class="card"><b>${esc(x.t)}</b> ${s} · ${esc(CLS[x.c] || x.c)}<br><small>${new Date(x.s).toLocaleString('hi-IN')} → ${new Date(x.e).toLocaleString('hi-IN')} · ${esc(x.f == 'single' ? 'एक खेल' : 'कई खेल')}: ${x.g.map(k => esc(GN[k] || k)).join(', ')}</small><br><button class="sec" data-v="${id}">स्कोरबोर्ड</button> <button class="red" data-d="${id}">हटाओ</button><div id="v${id}"></div></div>`; }).join('') || '<p>अभी कोई नहीं</p>'}</div>`);
  $('#sun').onclick = () => { const d = new Date(); d.setDate(d.getDate() + ((7 - d.getDay()) % 7)); d.setHours(10, 0, 0, 0); const e = new Date(d); e.setHours(20); $('#ts').value = loc(+d); $('#te').value = loc(+e); };
  $('#tp').onclick = async () => { const t = $('#tt').value.trim(), g = [...document.querySelectorAll('[name=gk]:checked')].map(x => x.value), f = $('#tf').value, s = +new Date($('#ts').value), e = +new Date($('#te').value);
    if (!t || !g.length || !(s < e)) return alert('नाम, खेल और सही समय भरो'); if (f == 'single' && g.length != 1) return alert('एक-खेल प्रकार में सिर्फ़ एक खेल चुनो');
    await F.push(ref('tournaments'), { t, d: $('#td').value.trim(), f, g, c: $('#tc').value, s, e, ts: Date.now() }); msg = '✅ टूर्नामेंट बन गया'; render(); };
  document.querySelectorAll('[data-d]').forEach(b => b.onclick = async () => { if (confirm('टूर्नामेंट और उसके स्कोर हटाएँ?')) { await F.remove(ref('tournaments/' + b.dataset.d)); await F.remove(ref('tscores/' + b.dataset.d)); render(); } });
  document.querySelectorAll('[data-v]').forEach(b => b.onclick = async () => { const v = await get('tscores/' + b.dataset.v), L = rowsOf(); $('#v' + b.dataset.v).innerHTML = `<table><tr><th>#<th>उपनाम<th>स्कोर<th>विद्यार्थी</tr>${Object.entries(v).sort((a, b) => b[1].s - a[1].s).map(([u, x], i) => `<tr><td>${i + 1}<td>${esc(x.a)} ${esc(x.n)}<td>${x.s}<td>${esc((L.find(r => r.uid == u) || {}).n || '—')}</tr>`).join('')}</table>`; });
}
// ---- settings / chat
async function set() {
  const fc = (await F.get(ref('settings/freeChat'))).val() === true;
  body(`<div class="card"><h2>💬 चैट</h2><p>खुला टाइपिंग: <b>${fc ? 'चालू' : 'बंद (सिर्फ़ तैयार संदेश)'}</b></p><button id="fc">${fc ? 'बंद करो' : 'चालू करो'}</button></div><div class="card"><h2>चैट संदेश देखो / हटाओ</h2><label>कक्षा<select id="cc">${CK.map(c => `<option value="${c}">${CLS[c]}</option>`).join('')}</select></label><div id="cl2"></div><button class="red" id="cx">इस कक्षा की पूरी चैट हटाओ</button></div>`);
  $('#fc').onclick = async () => { await F.set(ref('settings/freeChat'), !fc); render(); };
  const QP = ['👍 शाबाश!', '😂 हा हा', '🔥 कमाल!', '🤝 साथ खेलें?', '💪 फिर से!', '🙏 धन्यवाद', '🎯 ये मुश्किल था', '🦚 मोरू!'];
  const show = async () => { const c = $('#cc').value, v = await get('chat/' + c); $('#cl2').innerHTML = Object.entries(v).slice(-40).map(([id, m]) => `<div>${esc(m.a)} <b>${esc(m.n)}</b>: ${esc(m.p != null ? QP[m.p] : m.t)} <button class="red" data-d="${id}">✕</button></div>`).join('') || '<p>कोई संदेश नहीं</p>'; document.querySelectorAll('[data-d]').forEach(b => b.onclick = async () => { await F.remove(ref(`chat/${c}/${b.dataset.d}`)); show(); }); };
  $('#cc').onchange = show; show();
  $('#cx').onclick = async () => { if (confirm('पक्का?')) { await F.remove(ref('chat/' + $('#cc').value)); show(); } };
}
