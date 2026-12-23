/* GAMEY SIMS · Arcade licence module (shared by every game).
   One Physics Arcade Pass key unlocks every game on the site (licences are stored per site, not per game).
   Single-game purchases unlock just that game. Verification goes straight to Gumroad's public licence API,
   so the arcade needs no server and scales with any number of games and players. */
const ArcadeLicense = (() => {
  const PASS_PID = 'QWjiHzyuknJlSXA7fL9JjQ==', STORE = 'https://sorenmckenzie3.gumroad.com', PASS_URL = STORE + '/l/arcade-pass';
  const KEY = 'cbp-arcade-lic-v1', MAXDEV = 3, RECHECK = 7 * 864e5, GRACE = 10 * 864e5;
  let cfg = { gamePid: null, gameUrl: null, gameName: 'this game', price: '' }, store = {};
  function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && typeof s === 'object') store = s; } catch (e) { store = {}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  function mask(e) { if (!e || !e.includes('@')) return 'your account'; const [a, b] = e.split('@'); return a.slice(0, 1) + '••••@' + b; }
  function judge(j) {
    const p = j && j.purchase; if (!j || !j.success || !p) return 'This key was not found. Check it was copied exactly from your Gumroad receipt.';
    if (p.refunded || p.chargebacked || p.disputed) return 'This purchase was refunded or disputed, so the key is no longer active.';
    const now = Date.now(), ended = p.subscription_ended_at && Date.parse(p.subscription_ended_at) < now, canc = p.subscription_cancelled_at && Date.parse(p.subscription_cancelled_at) < now, failed = p.subscription_failed_at && now - Date.parse(p.subscription_failed_at) > 3 * 864e5;
    if (ended || canc) return 'This membership has ended. Rejoin the Physics Arcade Pass to keep playing.';
    if (failed) return 'The last membership payment failed. Update your payment details on Gumroad to keep playing.';
    return '';
  }
  async function verifyPid(pid, key, inc) {
    try { const r = await fetch('https://api.gumroad.com/v2/licenses/verify', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'product_id=' + encodeURIComponent(pid) + '&license_key=' + encodeURIComponent(key.trim()) + '&increment_uses_count=' + (inc ? 'true' : 'false') }); return await r.json(); }
    catch (e) { return { net: true }; }
  }
  const pids = () => [PASS_PID, cfg.gamePid].filter(Boolean);
  async function activate(key) {
    let hit = null, j = null;
    for (const pid of pids()) { j = await verifyPid(pid, key, false); if (j.net) return 'No internet connection. Connect once to unlock, then you can play offline.'; if (j.success) { hit = pid; break; } }
    if (!hit) return judge(j); const bad = judge(j); if (bad) return bad;
    const already = store[hit] && store[hit].k === key.trim();
    if (!already && (j.uses || 0) >= MAXDEV) return 'This key is already active on ' + MAXDEV + ' devices. Each key is for one person. Contact support through Gumroad if you changed devices.';
    if (!already) await verifyPid(hit, key, true);
    store[hit] = { k: key.trim(), e: mask((j.purchase || {}).email), c: Date.now() }; save(); return '';
  }
  // Returns true if this game is unlocked (pass or own purchase). Re-verifies weekly, offline grace period.
  async function check() {
    load(); let ok = false;
    for (const pid of pids()) {
      const l = store[pid]; if (!l || typeof l.k !== 'string') continue;
      if (Date.now() - l.c < RECHECK) { ok = true; continue; }
      const j = await verifyPid(pid, l.k, false);
      if (j.net) { if (Date.now() - l.c < GRACE) ok = true; continue; }
      if (judge(j)) { delete store[pid]; save(); continue; }
      l.c = Date.now(); save(); ok = true;
    }
    return ok;
  }
  function holder() { for (const pid of pids()) if (store[pid]) return { email: store[pid].e, pass: pid === PASS_PID }; return null; }
  function configure(c) { cfg = Object.assign(cfg, c); load(); }
  return { configure, activate, check, holder, judge, mask, PASS_PID, PASS_URL, MAXDEV };
})();
export default ArcadeLicense;
