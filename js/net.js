// Real-time leaderboard + class chat (Firebase Realtime Database, anonymous auth).
// If js/firebase-config.js is not filled in, the app silently stays in local/offline mode.
import { CONFIG } from './firebase-config.js';
const V = '10.12.2', B = `https://www.gstatic.com/firebasejs/${V}/`;
if (CONFIG && CONFIG.apiKey && !CONFIG.apiKey.startsWith('PASTE')) {
  try {
    const [{ initializeApp }, { getAuth, signInAnonymously }, F] = await Promise.all([
      import(B + 'firebase-app.js'), import(B + 'firebase-auth.js'), import(B + 'firebase-database.js')]);
    const app = initializeApp(CONFIG), auth = getAuth(app), d = F.getDatabase(app);
    const cred = await signInAnonymously(auth), uid = cred.user.uid;
    const prof = () => { try { return JSON.parse(localStorage.getItem('sk')) || {}; } catch (e) { return {}; } };
    Object.assign(window.NET, {
      live: true, uid,
      submit({ cls, game, score, total, n, a }) {
        F.runTransaction(F.ref(d, `lb/${cls}/${game}/${uid}`), cur => (cur && cur.s >= score) ? undefined : { n, a, s: score, t: Date.now() }).catch(() => {});
        F.set(F.ref(d, `lb/${cls}/total/${uid}`), { n, a, s: total, t: Date.now() }).catch(() => {});
      },
      watchLB(cls, game, cb) {
        return F.onValue(F.query(F.ref(d, `lb/${cls}/${game}`), F.orderByChild('s'), F.limitToLast(10)), snap => {
          const rows = []; snap.forEach(c => { rows.push({ ...c.val(), u: c.key }); }); cb(rows.reverse());
        });
      },
      watchChat(cls, cb) {
        return F.onValue(F.query(F.ref(d, `chat/${cls}`), F.orderByChild('ts'), F.limitToLast(40)), snap => {
          const rows = []; snap.forEach(c => { rows.push(c.val()); }); cb(rows);
        });
      },
      addTeam(cls, team, s) { F.runTransaction(F.ref(d, `teams/${cls}/${team}`), cur => (cur || 0) + s).catch(() => {}); },
      watchTeams(cls, cb) {
        const E = { 'अग्नि': '🔥', 'जल': '💧', 'वायु': '🌪️', 'पृथ्वी': '🌍' };
        return F.onValue(F.ref(d, `teams/${cls}`), snap => { const v = snap.val() || {}; cb(Object.keys(E).map(k => ({ n: k, e: E[k], s: v[k] || 0 })).sort((a, b) => b.s - a.s)); });
      },
      watchFree(cb) { return F.onValue(F.ref(d, 'settings/freeChat'), s => { NET.free = s.val() === true; cb(); }); },
      send(cls, o) {
        const p = prof(); const m = { u: uid, n: p.n || '?', a: p.a || '🦚', ts: F.serverTimestamp() };
        if (o.p != null) m.p = o.p; else m.t = o.t;
        F.push(F.ref(d, `chat/${cls}`), m).catch(() => {});
      }
    });
    if (document.querySelector('#lb')) document.querySelector('nav button[data-t="l"]').click();
  } catch (e) { console.warn('Offline mode:', e); }
}
