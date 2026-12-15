#!/usr/bin/env node
/* ============================================================================
   THE MOB ON THE STRIP GATE (MOB HOME ONE 12/15/26, VAMILY rule 653, ask rows 1187 and 1192)

   PAOLO 12/15: 'For the mobs base whatever u think is best prob touching the strip idgaf whatever to help it not feel cluttered with
   other nearby settlements. I just feel it should touch the strip tho'.

   It reads THE VALLEY ITSELF (om.at: what each block was, the Strip's own blocks) and judges the Mob's seat by ITS OWN reading, never
   by the page's helpers (mobStripTouches, mobStripPick):
     M1  THE MOB TOUCHES THE STRIP where it reads as the Strip: two blocks or more of the boulevard with the casino row beside them (a
         resort, a casino or a Strip landmark within two blocks across) share a side with its painted ground (a fortress, 4 x 4);
         none of its ground is the Strip, a freeway, the water, a peak or a landmark (the overmap's BIG masses; the Strip's resorts and
         casinos allowed); its seat is ground, not a street
     M2  THE MOST ROOM: its ground stands at least ROOM open blocks from every other town's ground (the bench, his late save's valley:
         8; a rolled valley: 3), and no spot touching the Strip has more (my own scan of every one)
     M3  ONE ANSWER: the painter's town list, the turf's seat, the door (a block beside its ground opens the Mob), its parties' home,
         the turf at its seat, and the bar's rumours (the town screen's keeper, read through the map) all stand it on the new spot
     M4  NOTHING POINTS AT THE OLD SPOT: no town opens on the old seat's block, no Mob party leaves from it, the painter has no Mob
         there
     M5  EVERY OTHER SEAT STANDS WHERE IT STOOD (the bench's baked seats; a rolled game's own seats)
     M6  THE BENCH'S BAKED ANSWER IS THE RULE: MOB_STRIP_BENCH is what the rule works out live from CT_BASES_BAKED
     M7  HIS LATE SAVE (day 52, 44,000 batteries, ten killers): the Mob's town opens at its new home, its screen is the Mob's, the
         pit stands in it (rule 375)
     M8  A ROLLED GAME BEGUN BEFORE THE RULE (code K7QM9X: its Mob stood at a casino 25 blocks east of the Strip) moves too: M1, M2,
         M3's turf, painter and door, M5
     M9  PLANTED: the old seats are caught (the bench's 41,29 by M2: the Network's ground touching it; the rolled game's by M1)
     M10 nothing threw
   node gates/the_mob_on_the_strip_gate.js [--bench-only]
   ============================================================================ */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
const BENCH_ONLY = process.argv.includes('--bench-only');
const ROOM_BENCH = 8, ROOM_ROLLED = 3, CODE = 'K7QM9X';
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };

/* in the page: my own reading of the valley and of the Mob's seat (no page helper of the rule is called) */
function judge(args) {
  const N = om.n, BIG = window.BohemiaOvermap && BohemiaOvermap.BIG;
  const g = (x, y) => { const t = x >= 0 && y >= 0 && x < N && y < N ? om.at(x, y) : null; return t ? (t.was || t.district) : null; };
  const bad = d => !d || d === 'strip' || d === 'rail' || d === 'mall' || (d !== 'resort' && d !== 'casino' && !!BIG && BIG.has(d));
  const size = f => { const t = mapTierOf(f); return t === 'fortress' ? 4 : t === 'town' ? 3 : 2; };
  const foot = (x, y, n) => ({ x0: x - (n >> 1), y0: y - (n >> 1), n });
  const room = (a, b) => Math.max(Math.max(b.x0 - (a.x0 + a.n - 1), a.x0 - (b.x0 + b.n - 1), 0), Math.max(b.y0 - (a.y0 + a.n - 1), a.y0 - (b.y0 + b.n - 1), 0)) - 1;
  /* the Strip as it reads: a 'strip' block with a resort, a casino or a Strip landmark within two blocks across it */
  const row = (a, b) => g(a, b) === 'strip' && [-2, -1, 1, 2].some(k => /^(resort|casino|luxor|sphere|highroller|strat|sign)$/.test(g(a + k, b) || ''));
  const fits = (x, y, n) => { const F = foot(x, y, n), seen = new Set(); let why = null;
    if (F.x0 < 0 || F.y0 < 0 || F.x0 + n > N || F.y0 + n > N) return { touch: 0, why: 'off the valley' };
    const sd = g(x, y); if (bad(sd) || /^(arterial|street|residential)$/.test(sd || '')) why = 'its seat is ' + sd;
    for (let b = F.y0; b < F.y0 + n; b++) for (let a = F.x0; a < F.x0 + n; a++) { const d = g(a, b); if (bad(d) && !why) why = 'its ground holds ' + d + ' at ' + a + ',' + b;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (row(a + dx, b + dy)) seen.add((a + dx) + ',' + (b + dy)); }
    const touch = seen.size; if (touch < 2 && !why) why = 'it touches the Strip\'s casino row along ' + touch + ' block' + (touch === 1 ? '' : 's');
    return { touch, why }; };
  const B = ctBases(), M = B.Mob, n = size('Mob'), others = {};
  const src = args.seeded ? (window.__WORLD_BASES && __WORLD_BASES.bases) : CT_BASES_BAKED;
  for (const f in src) if (f !== 'Mob' && f !== 'Custom' && src[f]) others[f] = src[f];
  const roomOf = (x, y) => { const me = foot(x, y, n); let r = 99, near = null; for (const f in others) { const k = room(me, foot(others[f].x | 0, others[f].y | 0, size(f))); if (k < r) { r = k; near = f; } } return { r, near }; };
  const here = fits(M.x, M.y, n), hr = roomOf(M.x, M.y);
  let best = -99, bestAt = null, spots = 0;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const f = fits(x, y, n); if (!f.touch || f.why) continue; spots++; const r = roomOf(x, y).r; if (r > best) { best = r; bestAt = [x, y]; } }
  const old = M.was || null, oldFit = old ? fits(old.x, old.y, n) : null, oldRoom = old ? roomOf(old.x, old.y) : null;
  /* M3: one answer */
  const ts = (turfSeats() || []).find(s => s.faction === 'Mob') || null;
  let vb = null; try { vb = (vbTownsInput() || []).find(t => t.name === 'Mob') || null; } catch (e) {}
  const F = foot(M.x, M.y, n); let door = null;
  for (let yy = F.y0 - 1; yy <= F.y0 + n && !door; yy++) for (let xx = F.x0 - 1; xx <= F.x0 + n && !door; xx++) {
    const on = xx >= F.x0 && xx < F.x0 + n && yy >= F.y0 && yy < F.y0 + n; if (!on && cityWalkable(xx, yy)) door = [xx, yy]; }
  const atDoor = door ? townAtDoor(door[0], door[1]) : null;
  let parties = []; try { parties = (partiesAll() || []).filter(p => p.from && p.from.faction === 'Mob').map(p => [p.from.x, p.from.y]); } catch (e) {}
  let turf = null; try { const tg = turfGrid(); const c = tg && tg.at(M.x, M.y); turf = c ? (c.faction || c.holder || null) : null; } catch (e) {}
  /* M4: the old spot */
  const oldTown = old ? townAtDoor(old.x, old.y, true) : null;
  const partyOld = old ? parties.filter(p => p[0] === old.x && p[1] === old.y).length : 0;
  /* M5 */
  const moved = Object.keys(others).filter(f => B[f] && f !== 'Custom' && ((B[f].x | 0) !== (others[f].x | 0) || (B[f].y | 0) !== (others[f].y | 0)));
  return { mob: { x: M.x, y: M.y, strip: !!M.strip }, old, touch: here.touch, why: here.why, room: hr.r, near: hr.near, best, bestAt, spots,
    oldTouch: oldFit && oldFit.touch, oldWhy: oldFit && oldFit.why, oldRoom: oldRoom && oldRoom.r, oldNear: oldRoom && oldRoom.near,
    turfSeat: ts && [ts.x, ts.y], vb: vb && [vb.bx, vb.by], door, atDoor: atDoor && atDoor.name, parties, turf, oldTown: oldTown && oldTown.name, partyOld,
    vbOld: old && vb ? (vb.bx === old.x && vb.by === old.y) : false, moved, seeded: !!args.seeded, ws: WORLD_SEED,
    baked: (typeof MOB_STRIP_BENCH !== 'undefined') ? MOB_STRIP_BENCH : null,
    live: !args.seeded && typeof mobStripPick === 'function' ? (s => s && { x: s.x, y: s.y, room: s.room })(mobStripPick(om, CT_BASES_BAKED, '')) : null };
}

async function ready(fr) {
  await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && typeof ctBases === 'function' && ctBases() && ctBases().Mob, null, { timeout: 180000 });
}

(async () => {
  const errs = [];
  /* THE BENCH: his late save's valley */
  let d = await open({ profile: 'phone_portrait', fog: false, engage: false,
    arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}" });
  d.page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    await ready(d.fr);
    /* his late save: day 52, 44,000 batteries, ten killers (tools/bohemia_coordinator_late_save_eyes.js) */
    await d.fr.evaluate(() => { try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {} try { loopSettleBats(44000, 'late save'); } catch (e) {} });
    await d.page.waitForTimeout(2500);
    const r = await d.fr.evaluate(judge, { seeded: false });
    const sameXY = (a, b) => !!a && !!b && (a[0] | 0) === (b[0] | 0) && (a[1] | 0) === (b[1] | 0);
    ok('M1 the bench: the Mob\'s ground touches the Strip (' + r.mob.x + ',' + r.mob.y + ', along ' + r.touch + ')', r.touch > 0 && !r.why && r.mob.strip, r.why || null);
    ok('M2 the bench: ' + r.room + ' open blocks to the nearest town (' + r.near + '), at least ' + ROOM_BENCH + ', and no spot touching the Strip has more (best ' + r.best + ' of ' + r.spots + ' spots)',
      r.room >= ROOM_BENCH && r.room === r.best, r.bestAt && r.bestAt.join(','));
    ok('M3 the bench: the painter, the turf, the door, its parties and the turf at its seat all say the new spot',
      sameXY(r.vb, [r.mob.x, r.mob.y]) && sameXY(r.turfSeat, [r.mob.x, r.mob.y]) && r.atDoor === 'Mob' && r.parties.length > 0 && r.parties.every(p => sameXY(p, [r.mob.x, r.mob.y])) && r.turf === 'Mob',
      'painter ' + r.vb + ', turf ' + r.turfSeat + ', door ' + (r.door || '-') + '->' + r.atDoor + ', ' + r.parties.length + ' parties, turf at seat ' + r.turf);
    ok('M4 the bench: nothing at the old spot ' + (r.old ? r.old.x + ',' + r.old.y : '-'), !!r.old && r.oldTown !== 'Mob' && !r.partyOld && !r.vbOld, 'opens ' + (r.oldTown || 'nothing') + ', ' + r.partyOld + ' parties');
    ok('M5 the bench: every other seat stands where it stood', !r.moved.length, r.moved.join(','));
    ok('M6 the bench\'s baked answer is the rule worked live', !!r.baked && !!r.live && r.baked.x === r.live.x && r.baked.y === r.live.y && r.baked.room === r.live.room && r.live.x === r.mob.x && r.live.y === r.mob.y,
      JSON.stringify(r.baked) + ' vs ' + JSON.stringify(r.live));
    ok('M9 PLANTED: the old seat (' + (r.old ? r.old.x + ',' + r.old.y : '-') + ', ' + r.oldRoom + ' open blocks to the ' + r.oldNear + ') is caught by M2',
      !!r.old && !(r.oldRoom >= ROOM_BENCH && r.oldRoom === r.best));
    /* the bar's rumours: the keeper's nearest town to the Mob, read through the map, is the one nearest its NEW seat */
    /* M7: the Mob's town opens at its new home, from his late save */
    await d.fr.evaluate(() => { const b = ctBases().Mob; try { loopClose(); } catch (e) {} city.x = b.x; city.y = b.y + 3; loopOpenTown({ name: 'Mob', x: b.x, y: b.y, tier: mapTierOf('Mob') }); });
    let sf = null;
    for (let i = 0; i < 60 && !sf; i++) { await d.page.waitForTimeout(500);
      for (const f of d.page.frames()) { if (!/SETTLEMENT_SCREEN/.test(f.url())) continue;
        const st = await f.evaluate(() => window.BohemiaSettlement && BohemiaSettlement.state && BohemiaSettlement.state.place ? BohemiaSettlement.state.place.name : null).catch(() => null);
        if (st === 'Mob') sf = f; } }
    const op = await d.fr.evaluate(() => LOOP.open && { name: LOOP.open.name, x: LOOP.open.x, y: LOOP.open.y });
    let pit = null, bar = null;
    if (sf) {
      for (let i = 0; i < 20 && !pit; i++) { await d.page.waitForTimeout(400); pit = await sf.evaluate(() => window.BohemiaArenaTown && BohemiaArenaTown.lastSpot ? BohemiaArenaTown.lastSpot() : null).catch(() => null); }
      /* a raid on the Mob told at the Church's bar: how far the keeper puts it is how far the map stands it, never the old spot */
      bar = await sf.evaluate(() => { if (!window.BohemiaBarNews || !BohemiaBarNews.ready()) return null;
        const W = window.parent, B = W.ctBases(), M = B.Mob, C = B.Church;
        const L = BohemiaBarNews.list({ here: { name: 'Church', block: [C.x, C.y] }, day: 4, ledger: { marks: [{ place: 'Mob', trait: 'raided', from: 0, until: 99, by: 'Reds' }] } });
        const it = L.find(x => x.place === 'Mob');
        return { dist: it ? Math.round(it.dist * 10) / 10 : null, want: Math.round(Math.hypot(M.x - C.x, M.y - C.y) * 10) / 10,
                 old: M.was ? Math.round(Math.hypot(M.was.x - C.x, M.was.y - C.y) * 10) / 10 : null, dir: it && it.dir }; }).catch(e => ({ err: String(e).slice(0, 120) }));
    }
    ok('M7 his late save: the Mob\'s town opens at its new home', !!op && op.name === 'Mob' && op.x === r.mob.x && op.y === r.mob.y && !!sf, JSON.stringify(op));
    ok('M7 and the pit stands in it (rule 375)', !!pit, pit ? 'at ' + pit.x + ',' + pit.y : 'no pit drawn');
    ok('M3 the bar\'s rumours: the Church\'s keeper tells the Mob ' + (bar && bar.dist) + ' blocks off to the ' + (bar && bar.dir) + ', where the map stands it (' + (bar && bar.want) + '), not the old spot (' + (bar && bar.old) + ')',
      !!bar && bar.dist != null && bar.dist === bar.want && bar.dist !== bar.old, JSON.stringify(bar));
  } catch (e) { ok('the bench measured', false, String(e && e.message || e).slice(0, 300)); }
  await d.close();

  if (!BENCH_ONLY) {
    /* A ROLLED GAME BEGUN BEFORE THE RULE: its own seats, its Mob far off the Strip */
    d = await open({ profile: 'phone_portrait', fog: false, engage: false,
      arm: "try { localStorage.setItem('bohemia.world.bench.v1', '" + CODE + "'); localStorage.setItem('bohemia.world.bench.bowl', '1'); } catch (e) {}" });
    d.page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
    try {
      await ready(d.fr);
      await d.page.waitForTimeout(2500);
      const r = await d.fr.evaluate(judge, { seeded: true });
      const sameXY = (a, b) => !!a && !!b && (a[0] | 0) === (b[0] | 0) && (a[1] | 0) === (b[1] | 0);
      ok('M8 ' + CODE + ': the game walks its own code', r.ws === CODE, r.ws);
      ok('M8 ' + CODE + ': M1 the Mob\'s ground touches the Strip (' + r.mob.x + ',' + r.mob.y + ', along ' + r.touch + ')', r.touch > 0 && !r.why && r.mob.strip, r.why || null);
      ok('M8 ' + CODE + ': M2 ' + r.room + ' open blocks to the nearest town (' + r.near + '), at least ' + ROOM_ROLLED + ', the most of ' + r.spots + ' spots', r.room >= ROOM_ROLLED && r.room === r.best, r.bestAt && r.bestAt.join(','));
      ok('M8 ' + CODE + ': M3 the painter, the turf, the door and its parties say the new spot',
        sameXY(r.vb, [r.mob.x, r.mob.y]) && sameXY(r.turfSeat, [r.mob.x, r.mob.y]) && r.atDoor === 'Mob' && r.parties.length > 0 && r.parties.every(p => sameXY(p, [r.mob.x, r.mob.y])),
        'painter ' + r.vb + ', turf ' + r.turfSeat + ', door ->' + r.atDoor + ', ' + r.parties.length + ' parties');
      ok('M8 ' + CODE + ': M4 nothing at the old spot ' + (r.old ? r.old.x + ',' + r.old.y : '-'), !!r.old && r.oldTown !== 'Mob' && !r.partyOld && !r.vbOld);
      ok('M8 ' + CODE + ': M5 every other seat stands where its code stood it', !r.moved.length, r.moved.join(','));
      ok('M9 PLANTED: the game\'s old seat (' + (r.old ? r.old.x + ',' + r.old.y : '-') + ') is caught by M1', !!r.old && !(r.oldTouch > 0 && !r.oldWhy), 'touch ' + r.oldTouch + (r.oldWhy ? ', ' + r.oldWhy : ''));
    } catch (e) { ok('M8 measured', false, String(e && e.message || e).slice(0, 300)); }
    await d.close();
  }
  const real = errs.filter(e => !/ResizeObserver|AudioContext|play\(\) request|NotAllowedError/.test(e));
  ok('M10 nothing threw', !real.length, real.slice(0, 2).join(' | '));
  console.log('\nTHE MOB ON THE STRIP: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
