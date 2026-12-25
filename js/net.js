// Firebase link: live leaderboard, chat, teams, notices, tournaments, play-time reports, join codes.
// If js/firebase-config.js is not filled in, the app silently stays in offline mode.
import { CONFIG } from './firebase-config.js';
const B = 'https://www.gstatic.com/firebasejs/10.12.2/';
if (CONFIG && CONFIG.apiKey && !CONFIG.apiKey.startsWith('PASTE')) {
  try {
    const [{ initializeApp }, { getAuth, signInAnonymously }, F] = await Promise.all([
      import(B + 'firebase-app.js'), import(B + 'firebase-auth.js'), import(B + 'firebase-database.js')]);
    const app = initializeApp(CONFIG), auth = getAuth(app), d = F.getDatabase(app);
    const uid = (await signInAnonymously(auth)).user.uid;
    const prof = () => { try { return JSON.parse(localStorage.getItem('sk')) || {}; } catch (e) { return {}; } };
    const rows = snap => { const a = []; snap.forEach(c => { a.push({ ...c.val(), id: c.key, u: c.key }); }); return a; };
    Object.assign(window.NET, {
      live: true, uid, req: CONFIG.requireCode !== false,
      submit({ cls, game, score, total, n, a, k }) {
        F.runTransaction(F.ref(d, `lb/${cls}/${game}/${uid}`), cur => (cur && cur.s >= score) ? undefined : { n, a, k: k || '', s: score, t: Date.now() }).catch(() => {});
        F.set(F.ref(d, `lb/${cls}/total/${uid}`), { n, a, k: k || '', s: total, t: Date.now() }).catch(() => {});
      },
      watchLB(cls, game, cb) {
        if (cls === '*') { const data = {}, us = ['6', '7', '8', '9', 'all'].map(c => F.onValue(F.query(F.ref(d, `lb/${c}/${game}`), F.orderByChild('s'), F.limitToLast(40)), s => { data[c] = rows(s).map(x => ({ ...x, c })); cb(Object.values(data).flat().sort((a, b) => b.s - a.s)); })); return () => us.forEach(u => u()); }
        return F.onValue(F.query(F.ref(d, `lb/${cls}/${game}`), F.orderByChild('s'), F.limitToLast(40)), s => cb(rows(s).reverse())); },
      watchChat(cls, cb) { return F.onValue(F.query(F.ref(d, `chat/${cls}`), F.orderByChild('ts'), F.limitToLast(40)), s => cb(rows(s))); },
      addTeam(cls, team, s) { F.runTransaction(F.ref(d, `teams/${cls}/${team}`), cur => (cur || 0) + s).catch(() => {}); },
      watchTeams(cls, cb) {
        const E = { 'अग्नि': '🔥', 'जल': '💧', 'वायु': '🌪️', 'पृथ्वी': '🌍' };
        return F.onValue(cls === '*' ? F.ref(d, 'teams') : F.ref(d, `teams/${cls}`), s => { let v = s.val() || {}; if (cls === '*') { const t = {}; Object.values(v).forEach(o => Object.keys(o || {}).forEach(k => { t[k] = (t[k] || 0) + o[k]; })); v = t; } cb(Object.keys(E).map(k => ({ n: k, e: E[k], s: v[k] || 0 })).sort((a, b) => b.s - a.s)); });
      },
      watchFree(cb) { return F.onValue(F.ref(d, 'settings/freeChat'), s => { NET.free = s.val() === true; cb(); }); },
      send(cls, o) {
        const p = prof(); const m = { u: uid, n: p.n || '?', a: p.a || '🦚', ts: F.serverTimestamp() };
        if (o.p != null) m.p = o.p; else m.t = o.t;
        F.push(F.ref(d, `chat/${cls}`), m).catch(() => {});
      },
      // join code: claim once; the teacher's list stays private
      async claim(code) {
        code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
        if (!code) return { ok: false };
        try { const s = await F.get(F.ref(d, `roster/${code}`)); const v = s.val(); if (v && v.uid === uid) return { ok: true, c: v.c }; } catch (e) {}
        try { await F.set(F.ref(d, `roster/${code}/uid`), uid); } catch (e) { return { ok: false }; }
        try { const v = (await F.get(F.ref(d, `roster/${code}`))).val() || {}; return { ok: true, c: v.c }; } catch (e) { return { ok: true }; }
      },
      async wipe(code) {
        const ps = [], lb = (await F.get(F.ref(d, 'lb'))).val() || {};
        for (const c in lb) for (const g in lb[c]) if (lb[c][g] && lb[c][g][uid]) ps.push(F.remove(F.ref(d, `lb/${c}/${g}/${uid}`)));
        ps.push(F.remove(F.ref(d, `players/${uid}`)));
        if (code) ps.push(F.remove(F.ref(d, `roster/${code}/uid`)));
        await Promise.allSettled(ps);
      },
      async getReset(code) {
        let rs = 0, ra = 0;
        try { if (code) rs = (await F.get(F.ref(d, `roster/${code}/rs`))).val() || 0; } catch (e) {}
        try { ra = (await F.get(F.ref(d, 'settings/resetAll'))).val() || 0; } catch (e) {}
        return { rs, ra };
      },
      async myClass(code) { try { return ((await F.get(F.ref(d, `roster/${code}`))).val() || {}).c || null; } catch (e) { return null; } },
      putPlayer(o) { F.update(F.ref(d, `players/${uid}`), o).catch(() => {}); },
      setUsage(day, sec) { F.set(F.ref(d, `usage/${uid}/${day}`), Math.min(86400, Math.round(sec))).catch(() => {}); },
      async getUsage() { try { return (await F.get(F.ref(d, `usage/${uid}`))).val() || {}; } catch (e) { return {}; } },
      watchNotices(cb) { return F.onValue(F.ref(d, 'notices'), s => cb(rows(s).sort((a, b) => b.ts - a.ts))); },
      watchTourneys(cb) { return F.onValue(F.ref(d, 'tournaments'), s => cb(rows(s))); },
      watchT(tid, cb) { return F.onValue(F.query(F.ref(d, `tscores/${tid}`), F.orderByChild('s'), F.limitToLast(40)), s => cb(rows(s).reverse())); },
      submitT(tid, o) { F.runTransaction(F.ref(d, `tscores/${tid}/${uid}`), cur => (cur && cur.s >= o.s) ? undefined : { ...o, k: o.k || '' }).catch(() => {}); }
    });
    if (window.onNet) window.onNet();
    if (document.querySelector('#lb')) document.querySelector('nav button[data-t="l"]').click();
  } catch (e) { console.warn('Offline mode:', e); }
}
window.NETPEND = false;
if (window.onNetDone) window.onNetDone();
