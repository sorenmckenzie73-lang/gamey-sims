/* GAMEY SIMS · Arcade licence module (shared by every game).
   One Physics Arcade Pass key unlocks every game on the site (licences are stored per site, not per game).
   Single-game purchases unlock just that game. Verification goes straight to Gumroad's public licence API,
   so the arcade needs no server and scales with any number of games and players. */
const ArcadeLicense = (() => {
  const PASS_PID = 'QWjiHzyuknJlSXA7fL9JjQ==', STORE = 'https://sorenmckenzie3.gumroad.com', PASS_URL = STORE + '/l/arcade-pass';
  const KEY = 'cbp-arcade-lic-v1', MAXDEV = 3, RECHECK = 864e5, GRACE = 3 * 864e5;
  // Two devices for anyone who buys from TWO_FROM on. Earlier buyers were promised three and keep them.
  // Off (Infinity) until the Gumroad pages stop saying 3; then set it to that moment, e.g. Date.UTC(2026, 11, 24).
  const TWO_FROM = Infinity, devices = p => Date.parse((p && (p.sale_timestamp || p.created_at)) || '') >= TWO_FROM ? 2 : 3;
  let cfg = { gamePid: null, gameUrl: null, gameName: 'this game', price: '' }, store = {};
  function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && typeof s === 'object') store = s; } catch (e) { store = {}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  function mask(e) { if (!e || !e.includes('@')) return 'your account'; const [a, b] = e.split('@'); return a.slice(0, 1) + '••••@' + b; }
  function judge(j) {
    const p = j && j.purchase; if (!j || !j.success || !p) return 'This key was not found. Check it was copied exactly from your Gumroad receipt.';
    if (p.refunded || p.chargebacked || p.disputed) return 'This purchase was refunded or disputed, so the key is no longer active.';
    const now = Date.now(), ended = p.subscription_ended_at && Date.parse(p.subscription_ended_at) < now, canc = p.subscription_cancelled_at && Date.parse(p.subscription_cancelled_at) < now, failed = p.subscription_failed_at && now - Date.parse(p.subscription_failed_at) > 3 * 864e5;
    if (ended || canc) return 'This membership has ended, so its key is off. Get Game Pass again and use the new key you’re given.';
    if (failed) return 'The last membership payment failed. Update your payment details on Gumroad to keep playing.';
    return '';
  }
  async function verifyPid(pid, key, inc) {
    try { const r = await fetch('https://api.gumroad.com/v2/licenses/verify', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'product_id=' + encodeURIComponent(pid) + '&license_key=' + encodeURIComponent(key.trim()) + '&increment_uses_count=' + (inc ? 'true' : 'false') }); return await r.json(); }
    catch (e) { return { net: true }; }
  }
  // ---- accounts: switched on by an "api" address in catalog.json. The server decides; this only remembers its last answer. ----
  const API = (window.GSCFG || {}).api || '', ACCT = 'gs-acct';
  const acct = () => { try { return JSON.parse(localStorage.getItem(ACCT)); } catch (e) { return null; } };
  const setAcct = a => { try { a ? localStorage.setItem(ACCT, JSON.stringify(a)) : localStorage.removeItem(ACCT); } catch (e) {} };
  async function call(path, body) {
    const a = acct();
    try { const r = await fetch(API + '/' + path, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(Object.assign({ token: a && a.t }, body)) }), j = await r.json(); if (j.signedOut) setAcct(null); return j; }
    catch (e) { return { net: true, error: 'No connection. Check your internet and try again.' }; }
  }
  function keep(j) { const a = acct() || {}; if (j.token) a.t = j.token; if (j.email) a.email = j.email; if (j.owns) { a.owns = j.owns.filter(o => o.ok).map(o => o.pid); a.c = Date.now(); } if (a.t) setAcct(a); return a; }
  const has = a => !!a && Array.isArray(a.owns) && pids().some(p => a.owns.includes(p));
  async function checkAccount() {
    const a = acct(); if (!a || !a.t) return false; const age = Date.now() - (a.c || 0);
    if (has(a) && age >= -6e5 && age < 36e5) return true;
    const j = await call('me'); if (j.net) return has(a) && age >= -6e5 && age < GRACE; if (j.error) return false;
    return has(keep(j));
  }
  const pids = () => [PASS_PID, cfg.gamePid].filter(Boolean);
  async function activate(key) {
    if (API) { if (!acct()) return 'Sign in on the Account page first, then add your key there.'; const j = await call('claim', { key }); if (j.error) return j.error; keep(j); return ''; }
    let hit = null, j = null;
    for (const pid of pids()) { j = await verifyPid(pid, key, false); if (j.net) return 'No internet connection. Connect once to unlock, then you can play offline.'; if (j.success) { hit = pid; break; } }
    if (!hit) return judge(j); const bad = judge(j); if (bad) return bad;
    const already = store[hit] && store[hit].k === key.trim();
    const max = devices(j.purchase);
    if (!already && (j.uses || 0) >= max) return 'This key has already been used on ' + max + ' devices. Each key is for one person. Changed devices? Reply to your Gumroad receipt and we’ll sort it out.';
    if (!already) { const u = await verifyPid(hit, key, true); if (!u.success) return 'Could not finish unlocking. Check your connection and try again.'; if ((u.uses || 0) > max) return 'This key has already been used on ' + max + ' devices. Each key is for one person.'; }
    store[hit] = { k: key.trim(), e: mask((j.purchase || {}).email), c: Date.now() }; save(); return '';
  }
  // Returns true if this game is unlocked (pass or own purchase). Re-verifies daily, with three days' grace offline.
  // people trying the games out for us: a link with a code in it (test.html) opens everything until a date. catalog.json "testers" holds the codes' fingerprints, never the codes
  let trying = false;
  async function tester() {
    trying = false; let k = ''; try { k = localStorage.getItem('gs-try') || ''; } catch {} const T = (window.GSCFG || {}).testers || []; if (!k || !T.length) return false;
    try { const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(k)))].map(b => b.toString(16).padStart(2, '0')).join(''); trying = T.some(t => t.h === h && Date.now() < Date.parse(t.until)); } catch {}
    return trying;
  }
  async function check() {
    if (await tester()) return true;
    if (API) return checkAccount();
    load(); let ok = false;
    for (const pid of pids()) {
      const l = store[pid]; if (!l || typeof l.k !== 'string') continue;
      const age = Date.now() - l.c; if (age >= -6e5 && age < RECHECK) { ok = true; continue; }
      const j = await verifyPid(pid, l.k, false);
      if (j.net) { if (age >= -6e5 && age < GRACE) ok = true; continue; }
      if (judge(j)) { delete store[pid]; save(); continue; }
      l.c = Date.now(); save(); ok = true;
    }
    return ok;
  }
  function holder() { if (API) { const a = acct(); return has(a) ? { email: mask(a.email), pass: a.owns.includes(PASS_PID) } : null; } for (const pid of pids()) if (store[pid]) return { email: store[pid].e, pass: pid === PASS_PID }; return null; }
  function configure(c) { cfg = Object.assign(cfg, c); load(); }
  return { tester: () => trying, trying: tester, configure, activate, check, holder, judge, mask, API, acct, setAcct, call, keep, has, PASS_PID, PASS_URL, MAXDEV };
})();
export default ArcadeLicense;
