// Firebase link: live leaderboard, chat, teams, notices, tournaments, play-time reports, join codes.
// If js/firebase-config.js is not filled in, the app silently stays in offline mode.
import { CONFIG } from './firebase-config.js';
const B = 'https://www.gstatic.com/firebasejs/10.12.2/';
const normCode = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');

if (CONFIG && CONFIG.apiKey && !CONFIG.apiKey.startsWith('PASTE')) {
  try {
    const [{ initializeApp }, { getAuth, signInAnonymously }, F] = await Promise.all([
      import(B + 'firebase-app.js'), import(B + 'firebase-auth.js'), import(B + 'firebase-database.js')]);
    const app = initializeApp(CONFIG), auth = getAuth(app), d = F.getDatabase(app);
    const uid = (await signInAnonymously(auth)).user.uid;
    const prof = () => { try { return JSON.parse(localStorage.getItem('sk')) || {}; } catch (e) { return {}; } };
    const rows = snap => { const a = []; snap.forEach(c => { a.push({ ...c.val(), id: c.key, u: c.key }); }); return a; };

    const codeKey = k => {
      const c = normCode(k || prof().k || prof().code);
      return c || ('uid:' + uid);
    };
const linkCode = code => {
  if (!code) return;
  F.set(F.ref(d, `codeLinks/${code}/${uid}`), true).catch(() => {});
};
const attemptId = () => `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    Object.assign(window.NET, {
      live: true, uid, req: CONFIG.requireCode !== false,
      submit({ cls, game, score, total, n, a, k }) {
        const code = normCode(k || prof().k || prof().code);
    if (code) {
      linkCode(code);
F.set(F.ref(d, `attempts/${code}/${attemptId()}`), {
  k: code,
  uid,
  cls: cls || '',
  game: game || '',
  s: Math.max(0, Math.min(100000, Number(score) || 0)),
  total: Number(total) || 0,
  n: n || '',
  a: a || '',
  t: Date.now()
}).catch(() => {});
      this.bump({ cls, game, score, n, a, k: code });
    }
        if (code) {
          F.update(F.ref(d, `roster/${code}`), {
            uid,
            penName: n,
            avatar: a
          }).catch(() => {});
        }
      },
      bump({ cls, game, score, n, a, k }) {
        const code = normCode(k || prof().k || prof().code);
        const s = Math.max(0, Math.min(100000, Number(score) || 0));
        if (!code || !cls || !game || !s) return;
        linkCode(code);
        const day = new Date().toLocaleDateString('sv');
        [game, 'total', 'day-' + day].forEach(g => {
          F.update(F.ref(d, `lb/${cls}/${g}/${code}`), { k: code, n: n || '?', a: a || '', t: Date.now(), s: F.increment(s) })
            .catch(e => console.warn('Score not saved', g, e));
        });
      },
      async myTotal(cls, code) {
        try { return (await F.get(F.ref(d, `lb/${cls}/total/${normCode(code)}/s`))).val() || 0; } catch (e) { return 0; }
      },
      watchLB(cls, game, cb) {
        if (cls === '*') {
          const data = {}, us = ['6', '7', '8', '9', 'all'].map(c =>
            F.onValue(F.query(F.ref(d, `lb/${c}/${game}`), F.orderByChild('s'), F.limitToLast(40)), s => {
              data[c] = rows(s).map(x => ({ ...x, c }));
              cb(Object.values(data).flat().sort((a, b) => b.s - a.s));
            })
          );
          return () => us.forEach(u => u());
        }
        return F.onValue(F.query(F.ref(d, `lb/${cls}/${game}`), F.orderByChild('s'), F.limitToLast(40)), s => cb(rows(s).reverse()));
      },
      watchChat(cls, cb) {
        return F.onValue(F.query(F.ref(d, `chat/${cls}`), F.orderByChild('ts'), F.limitToLast(40)), s => cb(rows(s)));
      },
   addTeam() {},
      watchTeams(cls, cb) {
        const E = { 'अग्नि': '🔥', 'जल': '💧', 'वायु': '🌪️', 'पृथ्वी': '🌍' };
        return F.onValue(cls === '*' ? F.ref(d, 'teams') : F.ref(d, `teams/${cls}`), s => {
          let v = s.val() || {};
          if (cls === '*') {
            const t = {};
            Object.values(v).forEach(o => Object.keys(o || {}).forEach(k => { t[k] = (t[k] || 0) + o[k]; }));
            v = t;
          }
          cb(Object.keys(E).map(k => ({ n: k, e: E[k], s: v[k] || 0 })).sort((a, b) => b.s - a.s));
        });
      },
      watchFree(cb) {
        return F.onValue(F.ref(d, 'settings/freeChat'), s => { NET.free = s.val() === true; cb(); });
      },
      send(cls, o) {
        const p = prof();
        const m = { u: uid, k: normCode(p.k || p.code), n: p.n || '?', a: p.a || '🦚', ts: F.serverTimestamp() };
        if (o.p != null) m.p = o.p; else m.t = o.t;
        F.push(F.ref(d, `chat/${cls}`), m).catch(() => {});
      },
      async claim(code) {
        code = normCode(code);
        if (!code) return { ok: false };
        try {
          const s = await F.get(F.ref(d, `roster/${code}`));
          const v = s.val();
          if (!v) return { ok: false };
         await F.update(F.ref(d, `roster/${code}`), { uid });
          await F.set(F.ref(d, `codeLinks/${code}/${uid}`), true);
          return { ok: true, c: v.c, n: v.penName || v.n || '', a: v.avatar || v.a || '' };
        } catch (e) {
          return { ok: false };
        }
      },
      async wipe(code) {
        const c = normCode(code);
        const ps = [], lb = (await F.get(F.ref(d, 'lb'))).val() || {};
        for (const cls in lb) {
          for (const g in lb[cls]) {
            const node = lb[cls][g] || {};
            if (node[uid]) ps.push(F.remove(F.ref(d, `lb/${cls}/${g}/${uid}`)));
            if (c && node[c]) ps.push(F.remove(F.ref(d, `lb/${cls}/${g}/${c}`)));
          }
        }
        ps.push(F.remove(F.ref(d, `players/${uid}`)));
        if (c) ps.push(F.remove(F.ref(d, `roster/${c}/uid`)));
        await Promise.allSettled(ps);
      },
      async getReset(code) {
        const c = normCode(code);
        let rs = 0, ra = 0;
        try { if (c) rs = (await F.get(F.ref(d, `roster/${c}/rs`))).val() || 0; } catch (e) {}
        try { ra = (await F.get(F.ref(d, 'settings/resetAll'))).val() || 0; } catch (e) {}
        return { rs, ra };
      },
      async myClass(code) {
        const c = normCode(code);
        try { return ((await F.get(F.ref(d, `roster/${c}`))).val() || {}).c || null; } catch (e) { return null; }
      },
      putPlayer(o) {
        const p = prof();
        const c = normCode(o.k || o.code || p.k || p.code);
        F.update(F.ref(d, `players/${uid}`), { ...o, k: c || o.k || '' }).catch(() => {});
        if (c) {
         const patch = { uid };
          if (o.n) patch.penName = o.n;
          if (o.a) patch.avatar = o.a;
          F.update(F.ref(d, `roster/${c}`), patch).catch(() => {});
        }
      },
      setUsage(day, sec) {
        const p = prof();
        const c = normCode(p.k || p.code);
        const val = Math.min(86400, Math.round(sec));
        F.set(F.ref(d, `usage/${uid}/${day}`), val).catch(() => {});
        if (c) F.runTransaction(F.ref(d, `usageByCode/${c}/${day}`), cur => Math.max(cur || 0, val)).catch(() => {});
      },
      async getUsage() {
        try { return (await F.get(F.ref(d, `usage/${uid}`))).val() || {}; } catch (e) { return {}; }
      },
      watchNotices(cb) { return F.onValue(F.ref(d, 'notices'), s => cb(rows(s).sort((a, b) => b.ts - a.ts))); },
      watchTourneys(cb) { return F.onValue(F.ref(d, 'tournaments'), s => cb(rows(s))); },
      watchT(tid, cb) { return F.onValue(F.query(F.ref(d, `tscores/${tid}`), F.orderByChild('s'), F.limitToLast(40)), s => cb(rows(s).reverse())); },
      submitT(tid, o) {
        const p = prof();
        const c = normCode(o.k || p.k || p.code);
        const key = c || uid;
        F.runTransaction(F.ref(d, `tscores/${tid}/${key}`), cur =>
          (cur && cur.s >= o.s) ? undefined : { ...o, k: c || '', uid }
        ).catch(() => {});
      }
    });
    if (window.onNet) window.onNet();
    if (document.querySelector('#lb')) document.querySelector('nav button[data-t="l"]').click();
  } catch (e) { console.warn('Offline mode:', e); }
}
window.NETPEND = false;
if (window.onNetDone) window.onNetDone();
