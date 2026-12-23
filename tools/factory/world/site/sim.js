// ============ THE SIMULATOR: rules only, no drawing. Same seed + same choices = same story.
'use strict';
const SIM = (() => {
  const DT = 0.1, MAXE = 230;
  const cl = (v, a, b) => v < a ? a : v > b ? b : v;
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const OPS = { '>=': (a, b) => a >= b, '<=': (a, b) => a <= b };
  function create(pack, seed, opt = {}) {
    const HALF = pack.half || 600, A = {}; for (const a of pack.assets.concat(opt.custom || [])) A[a.id] = a;
    const r = rng(seed), S = { pack, seed, A, t: 0, tick: 0, ents: [], m: {}, timed: [], wait: [], log: [], fx: [], placed: {}, used: {}, eaten: {}, born: {}, peak: {}, cnt: {}, tags: {}, hist: [], energy: pack.energy, free: !!opt.free, ended: null, nid: 1, queue: [], script: [], ruleT: {}, hold: {}, r };
    for (const k in pack.meters) S.m[k] = pack.meters[k].start;
    const fits = (x, rg) => !rg ? 0 : x < rg[0] ? rg[0] - x : x > rg[1] ? x - rg[1] : 0;
    function say(txt, k = '') { S.log.push({ t: S.t, txt, k }); }
    function add(id, x, o = {}) { const a = A[id]; if (!a || S.ents.length >= MAXE) return null; const e = { n: S.nid++, id, a, x: cl(x, -HALF + 10, HALF - 10), z: r(), h: r(), v: r(), dir: r() < .5 ? -1 : 1, e: o.e ?? .8, age: o.age ?? 0, m: o.m ?? .5, cd: 1 + r() * 3, tgt: null, look: r(), wx: null, born: S.t }; S.ents.push(e); return e; }
    function recount() { const c = {}, g = { alive: 0, plant: 0 }, sp = new Set(); for (const e of S.ents) { if (e.dead) continue; c[e.id] = (c[e.id] || 0) + 1; for (const q of e.a.tags || []) g[q] = (g[q] || 0) + 1; if (e.a.kind === 'animal') { g.alive++; sp.add(e.id); } else if (e.a.kind === 'plant') g.plant++; } g.kinds = sp.size; S.cnt = c; S.tags = g; for (const k in c) S.peak['n:' + k] = Math.max(S.peak['n:' + k] || 0, c[k]); for (const k in g) S.peak['t:' + k] = Math.max(S.peak['t:' + k] || 0, g[k]); }
    // one number for any question the rules can ask
    function val(key) { const i = key.indexOf(':'), k = i < 0 ? key : key.slice(0, i), q = key.slice(i + 1); return k === 'n' ? S.cnt[q] || 0 : k === 't' ? S.tags[q] || 0 : k === 'm' ? S.m[q] || 0 : k === 'u' ? S.used[q] || 0 : k === 'p' ? S.placed[q] || 0 : k === 'e' ? S.eaten[q] || 0 : k === 'pk' ? S.peak[q] || 0 : k === 'year' ? S.t : 0; }
    const ok = conds => (conds || []).every(([k, op, v]) => OPS[op](val(k), v));
    const is = (e, q) => e.id === q || q === 'alive' && e.a.kind === 'animal' || q === 'plant' && e.a.kind === 'plant' || q === 'place' && e.a.kind === 'place' || (e.a.tags || []).includes(q);
    function die(e, why) { if (e.dead) return; e.dead = why; S.fx.push({ k: 'gone', x: e.x, e, why, t: S.t }); }
    function run(list, x) { for (const f of list || []) { const [op, a, b, c] = f;
      if (op === 'm') S.m[a] = cl(S.m[a] + b, 0, 100); else if (op === 'mt') S.timed.push({ m: a, v: b / c, left: c });
      else if (op === 'kill') { const s = c && S.cnt[c] ? .55 : 1; for (const e of S.ents) if (!e.dead && is(e, a) && r() < b * s) die(e, 'power'); }
      else if (op === 'spawn') for (let i = 0; i < b; i++) add(a, x == null ? (r() - .5) * 2 * HALF : x + (r() - .5) * 120, { age: A[a] && A[a].life ? A[a].life * .2 : 0, m: .5 });
      else if (op === 'turn') for (const e of S.ents) { if (!e.dead && is(e, a) && A[b] && r() < c) { e.id = b; e.a = A[b]; e.age = 0; e.e = .8; e.tgt = null; S.fx.push({ k: 'turn', x: e.x, e, t: S.t }); } }
      else if (op === 'feed') { for (const e of S.ents) if (!e.dead && is(e, a)) { if (e.a.kind === 'plant') e.m = cl(e.m + b, 0, 1); else e.e = cl(e.e + b, 0, 1); } } } }
    S.val = val; S.ok = ok; S.say = say; S.add = add; S.recount = recount;
    S.canPay = id => S.free || S.energy >= (A[id].cost || 0);
    S.place = (id, x, quiet) => { const a = A[id]; S.why = ''; if (!a || S.ended) return false; if (!S.canPay(id)) { S.why = 'energy'; return false; } if (a.kind !== 'power' && S.ents.length >= MAXE - 6) { S.why = 'full'; return false; } const at = Math.round(x); x = at; if (a.kind === 'place') { x = room(a, at); if (x == null) { S.why = 'room'; return false; } } if (!S.free) S.energy -= a.cost || 0; if (!quiet) S.script.push([S.tick, id, at]); S.last = S.t; S.placed[id] = (S.placed[id] || 0) + 1;
      if (a.kind === 'power') { S.used[id] = (S.used[id] || 0) + 1; S.fx.push({ k: 'power', id, a, x, t: S.t }); S.wait.push({ at: S.t + (a.delay || 0), fx: a.fx, x, say: a.say }); }
      else { const n = a.group || 1; for (let i = 0; i < n; i++) add(id, x + (n > 1 ? (i - (n - 1) / 2) * (a.gap || 22) + (r() - .5) * 8 : 0), { age: a.life ? a.life * (.15 + r() * .15) : 0, m: .6, e: .85 }); } recount(); return true; };
    // places need floor space: slide to the nearest free spot
    function room(a, x) { const w = (a.w || 60) / 2; for (let d = 0; d < HALF * 2; d += 6) for (const q of d ? [x + d, x - d] : [x]) { if (Math.abs(q) > HALF - w) continue; let hit = false; for (const o of S.ents) if (!o.dead && o.a.kind === 'place' && Math.abs(o.x - q) < w + (o.a.w || 60) / 2) { hit = true; break; } if (!hit) return q; } return null; }
    S.remove = e => { S.script.push([S.tick, '!', e.n]); die(e, 'removed'); S.last = S.t; };
    function animal(e) { const a = e.a, dt = DT; e.age += dt; e.cd -= dt; let bad = 0; for (const k in a.likes || {}) bad += fits(S.m[k] ?? 50, a.likes[k]); e.bad = bad; e.e -= (a.hunger ?? .07) * dt + bad * .004 * dt; if (e.e <= 0) return die(e, bad > 4 ? 'weather' : 'hunger'); if (e.age > a.life * (.85 + e.v * .3)) return die(e, 'age');
      e.act = 'walk'; let sp = (a.speed || 20) * (.8 + e.v * .4);
      // eat straight from a town store
      for (const q of a.eats || []) if (q[0] === 'm' && q[1] === ':') { const k = q.slice(2); if (S.m[k] > 1 && e.e < .95) { const b = (a.hunger ?? .07) * 1.7 * dt; S.m[k] = cl(S.m[k] - b * (a.bite || 2), 0, 100); e.e = cl(e.e + b, 0, 1); } }
      // look for food or something to chase
      e.look -= dt; if (e.look <= 0 || e.tgt && e.tgt.dead) { e.look = .5 + r() * .7; e.tgt = null; let best = 1e9; const want = e.e < .8, F = a.eats || [], H = a.hunts || []; let danger = 0;
        for (const o of S.ents) { if (o.dead || o === e) continue; const d = Math.abs(o.x - e.x); if (want && d < best) { let hit = false; for (const q of F) if (is(o, q)) { hit = true; break; } if (hit && o.id !== e.id && (o.a.kind === 'plant' ? o.m > .12 : (a.pw || 1) >= (o.a.pw || 1) * .55 && d < 420)) { best = d * (o.a.kind === 'plant' ? 1 + e.v : 1); e.tgt = o; } }
          if (!want || !e.tgt) for (const q of H) if (is(o, q) && o.id !== e.id && d < 260 && d < best) { best = d; e.tgt = o; }
          if (o.a.kind === 'animal' && d < 55 && o.tgt === e) danger = o.x < e.x ? 1 : -1; }
        e.run = danger; if (!e.tgt && !danger && r() < .5) e.wx = cl(e.x + (r() - .5) * 220, -HALF + 20, HALF - 20); }
      let gx = null; if (e.run) { gx = e.x + e.run * 80; sp *= 1.25; } else if (e.tgt) { gx = e.tgt.x; if (e.tgt.a.kind === 'animal') sp *= 1.35; } else if (e.wx != null) gx = e.wx;
      if (gx != null) { const d = gx - e.x, st = sp * dt, reach = e.tgt && !e.run ? (a.reach || 14) : 2; if (Math.abs(d) > reach) { e.dir = d < 0 ? -1 : 1; e.x = cl(e.x + e.dir * Math.min(st, Math.abs(d)), -HALF + 6, HALF - 6); } else { if (e.tgt && !e.run) bite(e, e.tgt); else { e.wx = null; e.act = 'stand'; } } } else e.act = 'stand';
      // babies
      if (e.cd <= 0 && e.e > .58 && e.age > a.life * .13 && a.breed) { e.cd = 1; let k = a.breed; for (const id in S.boost) for (const [q, v] of S.boost[id]) if (is(e, q)) k *= 1 + v; const n = S.cnt[e.id] || 0, lim = capOf(a); if ((n >= 2 || a.solo) && n < lim && r() < k * (1 - n / lim * .7)) { const c = add(e.id, e.x + (r() - .5) * 16, { e: .62 }); if (c) { S.born[e.id] = (S.born[e.id] || 0) + 1; S.cnt[e.id]++; e.e -= .12; e.cd = 2; S.fx.push({ k: 'born', x: e.x, e: c, t: S.t }); } } }
    }
    function capOf(a) { let l = a.max || 26; if (a.home) l = Math.min(l, a.home.base + (S.cnt[a.home.id] || 0) * a.home.per); return Math.max(1, l); }
    function bite(e, o) { const a = e.a; e.act = 'eat'; if (o.a.kind === 'plant') { const b = Math.min(o.m, .55 * DT); o.m -= b; e.e = cl(e.e + b * (o.a.food || 2) / (a.mass || 2) * 1.6, 0, 1); if (e.e > .97) e.tgt = null; if (o.m <= .02) { die(o, 'eaten'); S.eaten[o.id] = (S.eaten[o.id] || 0) + 1; } return; }
      if (e.hit > S.t) return; e.hit = S.t + .7; const p = cl(.5 * (a.pw || 1) / Math.max(.5, o.a.pw || 1), .06, .95); if (r() < p) { S.eaten[o.id] = (S.eaten[o.id] || 0) + 1; e.tgt = null; if (a.turns && A[a.turns] && !(o.a.tags || []).includes('tough')) { o.id = a.turns; o.a = A[a.turns]; o.age = 0; o.e = .8; o.tgt = null; e.e = cl(e.e + .4, 0, 1); S.fx.push({ k: 'turn', x: o.x, e: o, t: S.t }); } else { die(o, 'eaten'); e.e = cl(e.e + .35 + (o.a.mass || 1) / (a.mass || 1) * .6, 0, 1); } } else { S.fx.push({ k: 'miss', x: o.x, e: o, t: S.t }); if (r() < cl((o.a.pw || 1) / (a.pw || 1) - .5, 0, .8) * .3) die(e, 'fight'); else { e.e -= .04; e.tgt = null; e.look = 1; } } }
    function plantStep(e) { const a = e.a; let bad = 0; for (const k in a.likes || {}) bad += fits(S.m[k] ?? 50, a.likes[k]); if (bad > 0) { e.m -= bad * .009 * DT; if (e.m <= 0) return die(e, 'weather'); } else { e.m = cl(e.m + (a.grow || .1) * (1.1 - e.m) * DT, 0, 1); if (e.m > .7 && r() < (a.spread || .05) * DT && S.tags.plant < (S.pack.maxPlants || 85)) { const x = cl(e.x + (r() < .5 ? -1 : 1) * (18 + r() * 80), -HALF + 10, HALF - 10); for (const o of S.ents) if (!o.dead && o.a.kind === 'plant' && Math.abs(o.x - x) < 11) return; add(e.id, x, { m: .15 }); } } }
    S.flush = () => { while (S.queue.length && S.queue[0][0] <= S.tick) { const q = S.queue.shift(); if (q[1] === '!') { const e = S.ents.find(e => e.n === q[2]); if (e) S.remove(e); } else S.place(q[1], q[2]); } };
    S.step = () => { if (S.ended) return; S.flush(); S.tick++; S.t = S.tick * DT; if (!S.free) S.energy = Math.min(pack.energy, S.energy + (pack.regen || 1) * DT);
      S.boost = {}; for (const id in S.cnt) if (A[id] && A[id].boost) S.boost[id] = A[id].boost;
      for (const k in pack.meters) { const q = pack.meters[k]; let d = (q.base - S.m[k]) * (q.back || .02); for (const id in S.cnt) { const w = A[id] && A[id].gives; if (w && w[k]) d += w[k] * (A[id].kind === 'place' && !A[id].adds ? Math.pow(S.cnt[id], .55) : S.cnt[id]); } S.m[k] = cl(S.m[k] + d * DT, 0, 100); }
      S.timed = S.timed.filter(q => { S.m[q.m] = cl(S.m[q.m] + q.v * DT, 0, 100); return (q.left -= DT) > 0; });
      S.wait = S.wait.filter(q => { if (q.at > S.t) return true; run(q.fx, q.x); if (q.say) say(q.say, 'big'); recount(); return false; });
      for (let i = 0, n = S.ents.length; i < n; i++) { const e = S.ents[i]; if (e.dead) continue; if (e.a.kind === 'animal') animal(e); else if (e.a.kind === 'plant') plantStep(e); }
      const before = S.cnt; S.ents = S.ents.filter(e => !e.dead); recount(); for (const id in before) if (!S.cnt[id] && A[id].kind === 'animal' && (S.peak['n:' + id] || 0) > 1) say(`The last ${A[id].name} is gone.`, 'sad'); for (const id in S.cnt) { const n = S.cnt[id]; if (A[id].kind === 'animal') for (const q of [10, 20]) if (n >= q && !S.hold['h' + id + q]) { S.hold['h' + id + q] = 1; say(`${n} ${A[id].many || A[id].name + 's'} now.`, 'good'); } }
      if (S.tick % 5 === 0) for (const q of pack.rules || []) { if (q.once !== false && S.ruleT[q.id]) continue; if (S.ruleT[q.id] && S.t - S.ruleT[q.id] < (q.gap || 20)) continue; if (r() < (q.chance ?? 1) * .5 && ok(q.if)) { S.ruleT[q.id] = S.t; if (q.say) say(q.say, 'big'); if (q.show) S.fx.push({ k: 'power', id: q.show, a: A[q.show], x: 0, t: S.t }); run(q.do); recount(); } }
      if (S.tick % 10 === 0) { const h = {}; for (const id in S.cnt) if (A[id].kind === 'animal') h[id] = S.cnt[id]; S.hist.push(h); }
      const early = S.t > 6 && S.t - (S.last ?? 0) > 5; if (early) for (const q of pack.endings) if (q.early && ok(q.if)) { S.hold[q.id] = (S.hold[q.id] || 0) + DT; if (S.hold[q.id] > 4) return S.finish(q); } else if (q.early) S.hold[q.id] = 0;
      if (S.t >= pack.years) S.finish(); };
    S.finish = q => { recount(); S.ended = q || pack.endings.find(e => ok(e.if)) || pack.endings[pack.endings.length - 1]; return S.ended; };
    recount(); for (const [id, xs] of pack.start || []) for (const x of xs) { const e = add(id, x, { m: .7, age: A[id] && A[id].life ? A[id].life * .2 : 0 }); if (e) e.born = -9; } recount(); return S; }
  // play many random games without drawing: which endings come up, and how often
  function bots(pack, n = 200, seed = 1, plan) { const out = {}; for (const e of pack.endings) out[e.id] = 0; const R = rng(seed * 977 + 5); for (let i = 0; i < n; i++) { const S = create(pack, seed * 1000 + i); const as = pack.assets.filter(a => !a.hidden); const like = plan ? plan : (() => { const k = 2 + Math.floor(R() * 5), l = []; const calm = as.filter(q => q.kind === 'animal' && !(q.tags || []).includes('hunter')); if (calm.length) l.push(calm[Math.floor(R() * calm.length)].id); for (let j = 0; j < k; j++) l.push(as[Math.floor(R() * as.length)].id); return l; })(); while (!S.ended) { if (S.tick % 12 === 0 && R() < (S.t < 25 ? .9 : .28)) { let id = !S.tags.alive && R() < .7 ? like[0] : like[Math.floor(R() * like.length)]; if (S.A[id].kind === 'power' && R() < .72) id = as[Math.floor(R() * as.length)].id; S.place(id, (R() - .5) * 1.7 * (pack.half || 600)); } S.step(); } out[S.ended.id]++; } return out; }
  return { create, bots, DT, MAXE, rng };
})();
if (typeof module !== 'undefined') module.exports = SIM;
