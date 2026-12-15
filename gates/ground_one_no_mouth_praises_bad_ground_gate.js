#!/usr/bin/env node
/* ==========================================================================
   NO MOUTH PRAISES BAD GROUND, AND THE NUMBERS ARE REAL  (GROUND ONE, 12/15/26; VAMILY rule 658(a)(b), ask row 1206)

   PAOLO 12/15, his screen (records/paolo_screens/PAOLO_THIS_IS_IT_ON_A_BAD_SPOT_12_15_26.png: TOBIAS PIKE says 'This is it. Plant it.'
   over WATER 1 of 3, POWER 0, ROAD 3, SAFE 2, SCRAP 1, FOOD 1, ANARCHISTS 7 BLOCKS, HELD BY ANARCHISTS): 'bro how are you going to tell
   me this is it when its dogshit... thse pretend asss numbers anyway'.

   ENGINE (engine/bohemia_home.js grade, step, whyOf; records/target/bb/home_base.json grade and flow; pure):
     G1  HIS SCREEN: the ground under it (only the wash for water, no live power, a road at the door, the Anarchists' turf, one block
         of scrap, one of food) is WEAK; arriving there his man never says 'This is it'; he says the water is far and who holds it,
         and where better ground is (WALK THERE gold, PLANT still his), or that nothing better is near
     G2  good ground (the lake next door, a live line, a road, nobody's, food near) is the only ground that hears 'This is it. Plant
         it.' (arriving) and 'Good ground. Plant it here.' (standing on it)
     G3  fair ground says what is thin and 'It'll do'; never 'this is it'
     G4  A BAD SPOT NEVER GETS 'THIS IS IT': 6,144 grades made from every mix of the real things (water, power, road, threats, food),
         on arrival and standing: the good lines only where the verdict is good, every other line names a fault; one gold button a step
     G5  THE PIPS FOLLOW THE THINGS: a pump on a dead block gives 0 and on a live one 3, the wash 1 at most, a flood basin and dead pools
         0, the lake 3; a live line 3, a standing solar plant 3, a stripped one 0, dead panels 1, a dead substation 0; a road 3, the
         freeway 2; each threat costs SAFE once (held 1, held at blood 2, a camp, a lair, a crew, a raid, a grave), the market and the
         game add to food
     G6  A TAP ON A PIP SAYS WHY: every one of the six marks, on every grade of G4, has its why in plain words from the words file (no
         slot left unfilled, never empty)
     G7  the words are by id, drafted; no sentence of them typed in the engine or the glass
     P1  PLANTED: the old step (any plantable ground arriving: 'This is it. Plant it.') reads red on G4
     P2  PLANTED: the old grade (a kind's distance, whatever it is: the dead pump and the dry basin counted as water) reads red on G5
     P3  PLANTED: a why that says nothing reads red on G6
   ON THE MAP (the demo, his late save AND a fresh start; --profile, default the phone upright):
     M1  EVERY PIP COMES FROM THE MAP: 40 plantable blocks across the valley, the gate re-reads water, power, road and safe off the raw
         map itself (om.at's districts, POWER.at's live circuits, the solar side, turfAt and who is at blood, the wild's homes, the
         seats' crews where they stand, the raids ledger, his map's graves and bosses) and they equal the game's own; P planted: the
         old by-distance reading disagrees on the same blocks
     M2  THE PIP CHANGES WHEN THE MAP DOES: a dry block; a reservoir edited in beside it (the map's own edit seam) and its WATER is 3,
         said 'A reservoir, next door.'; a pump with no power edited in instead and its WATER is what it was; the edit taken out, back
     M3  ON THE GLASS by real taps: LOOK FOR GROUND where he stands; the line is the engine's for that ground, never 'This is it' or
         'Good ground' on ground that is not good; the six marks are the grade's; a real tap on WATER and his man says the water's why,
         the same pip again and the line comes back; P planted: the old line forced on that ground reads red
     M4  GOOD GROUND, by real taps: stood beside a block the map reads good, 'Good ground. Plant it here.'
     M5  WALKED: on weak ground with better further off, WALK THERE walks him there, and where he stops his man says what that ground
         is: 'This is it' only if it is good
   --shots <dir>: a picture of the panel at each moment (weak, a pip's why, good) for the record.
   About 2 minutes a way; --engine a second.
   ========================================================================== */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && !g ? '  [' + String(x).slice(0, 900) + ']' : '')); };
const done = () => { console.log('NO MOUTH PRAISES BAD GROUND: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };

/* ---------------- ENGINE ---------------- */
const H = require(path.join(ROOT, 'engine/bohemia_home.js'));
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/home_base.json'), 'utf8'));
H.setData(DATA);
const FL = DATA.flow, GOOD_ARR = FL.lines.arrived, GOOD_STAND = FL.lines.good;
console.log('ENGINE');
const probe = (src, extra) => Object.assign({ district: 'suburb', near: {}, nearest: { name: 'Anarchists', d: 7 }, crew: null, src }, extra || {});
const S = (water, power, road, threats, food, scrap) => ({ water, power, road, threats: threats || [], food: food || { n: 0 }, scrap: scrap || { n: 0, looted: 0 } });
const arrive = (g, better) => H.step({ offer: true, open: true, going: true, here: { g }, target: [5, 5], at: [5, 6], better: better || null });
const stand = (g, better) => H.step({ offer: true, open: true, here: { g }, better: better || null });
const BETTER = { x: 9, y: 9, dir: 'NORTH-EAST', g: { verdict: 'good' } };
/* G1 his screen */
const his = H.grade(probe(S([{ k: 'wash', d: 2, dir: 'WEST' }, { k: 'pump_dead', d: 4, dir: 'NORTH' }], [{ k: 'panels', d: 9, dir: 'SOUTH' }], [{ k: 'road', d: 1, dir: 'EAST' }],
  [{ k: 'held', crew: 'Anarchists', d: 0 }], { n: 1 }, { n: 1, looted: 0 }), { crew: 'Anarchists' }));
const h1 = arrive(his, BETTER), h2 = arrive(his, null), h3 = stand(his, BETTER);
const g1ok = h1.line !== GOOD_ARR && !/this is it|good ground/i.test(h1.line + h2.line + h3.line) && /water/i.test(h1.line) && /Anarchists' turf/.test(h1.line) && /north-east/.test(h1.line)
  && /Nothing better near/.test(h2.line) && h1.buttons.filter(b => b.gold).map(b => b.id).join() === 'walk' && h1.buttons.some(b => b.id === 'plant_weak') && h2.buttons[0].id === 'plant' && h2.buttons[0].gold;
ok('G1 HIS SCREEN: the ground reads WATER ' + his.water + ' POWER ' + his.power + ' ROAD ' + his.road + ' SAFE ' + (3 - his.danger) + ' SCRAP ' + his.scrap + ' FOOD ' + his.food + ', ' + his.verdict.toUpperCase()
   + '; arriving, his man says "' + h1.line + '" (' + h1.buttons.map(b => b.id + (b.gold ? '*' : '')).join(' ') + '); with nothing better: "' + h2.line + '"',
   his.verdict === 'weak' && his.water === 1 && his.power <= 1 && g1ok, JSON.stringify([his, h1, h2, h3]));
/* G2 good ground */
const goodG = H.grade(probe(S([{ k: 'lake', d: 1, dir: 'EAST' }], [{ k: 'grid', d: 2, dir: 'SOUTH' }], [{ k: 'road', d: 1, dir: 'NORTH' }], [], { n: 1, market: { name: 'Blues', d: 3, dir: 'EAST' } }, { n: 3 })));
ok('G2 good ground (' + goodG.verdict + '): arriving "' + arrive(goodG).line + '", standing "' + stand(goodG).line + '"', goodG.verdict === 'good' && arrive(goodG).line === GOOD_ARR && stand(goodG).line === GOOD_STAND, JSON.stringify(goodG));
/* G3 fair ground */
const fairG = H.grade(probe(S([{ k: 'lake', d: 1 }], [{ k: 'grid', d: 2 }], [{ k: 'road', d: 1 }], [], { n: 0 })));
ok('G3 fair ground (' + fairG.verdict + ', ' + fairG.wrong + '): "' + arrive(fairG).line + '" / "' + stand(fairG).line + '"', fairG.verdict === 'fair' && /It'll do/.test(arrive(fairG).line) && !/this is it|good ground/i.test(arrive(fairG).line + stand(fairG).line), JSON.stringify(fairG));
/* G4 every mix */
const WAT = [[], [{ k: 'wash', d: 1 }], [{ k: 'pump_dead', d: 1 }], [{ k: 'lake', d: 2 }], [{ k: 'lake', d: 5 }], [{ k: 'pump', d: 1 }], [{ k: 'reservoir', d: 3 }, { k: 'basin', d: 0 }], [{ k: 'springs', d: 4 }]];
const POW = [[], [{ k: 'panels', d: 1 }], [{ k: 'grid', d: 0 }], [{ k: 'stripped', d: 1 }]];
const ROA = [[{ k: 'road', d: 1 }], [{ k: 'freeway', d: 1 }], [{ k: 'road', d: 4 }], [{ k: 'ramp', d: 2 }]];
const THR = [[], [{ k: 'held', crew: 'Mob', d: 0 }], [{ k: 'held_hostile', crew: 'Cartel', d: 0 }], [{ k: 'camp', name: 'BONE CAMP', d: 3, dir: 'WEST' }], [{ k: 'lair', beast: 'coyote', d: 2, dir: 'NORTH' }, { k: 'crew', crew: 'Reds', d: 5, dir: 'EAST' }],
  [{ k: 'raid', name: 'Church', day: 40, d: 4, dir: 'SOUTH' }, { k: 'grave', name: 'RAY', d: 1, dir: 'EAST' }]];
const FOO = [{ n: 0 }, { n: 1 }, { n: 0, market: { name: 'Church', d: 2, dir: 'SOUTH' } }, { n: 3, game: { d: 4, dir: 'WEST' } }];
const SCR = [{ n: 0, looted: 3 }, { n: 4, looted: 0 }];
const ALL = [];
WAT.forEach(w => POW.forEach(p => ROA.forEach(r => THR.forEach(t => FOO.forEach(f => SCR.forEach(sc => {
  const crew = (t.find(x => /^held/.test(x.k)) || {}).crew || null; ALL.push(H.grade(probe(S(w, p, r, t, f, sc), { crew }))); }))))));
const MARKS = ['water', 'power', 'road', 'safe', 'scrap', 'food'];
const neverPraise = (step) => ALL.every(g => [arrive(g, BETTER), arrive(g, null), stand(g, BETTER), stand(g, null)].every(st => {
  const s = step(g, st), praise = s.line === GOOD_ARR || s.line === GOOD_STAND || /this is it|good ground/i.test(s.line);
  if (g.verdict === 'good') return praise; return !praise && s.line.length > 0 && (s.buttons || []).filter(b => b.gold).length === 1; }));
const vc = ALL.reduce((m, g) => (m[g.verdict] = (m[g.verdict] || 0) + 1, m), {});
ok('G4 A BAD SPOT NEVER GETS \'THIS IS IT\': ' + ALL.length + ' grades (' + Object.keys(vc).map(k => vc[k] + ' ' + k).join(', ') + '), arriving and standing, with and without better ground: the good lines only on good ground, one gold button each',
   ALL.length === WAT.length * POW.length * ROA.length * THR.length * FOO.length * SCR.length && vc.good > 0 && vc.fair > 0 && vc.weak > 0 && neverPraise((g, st) => st), JSON.stringify(vc));
/* P1 planted: the old step */
ok('P1 planted: the old step (any plantable ground arriving: "This is it. Plant it.") reads red on G4', !neverPraise((g, st) => st.id === 'arrived' ? { line: 'This is it. Plant it.', buttons: [{ id: 'plant', gold: true }] } : st));
/* G5 the pips follow the things */
const one = (w, p, r, t, f) => H.grade(probe(S(w || [], p || [], r || [{ k: 'road', d: 1 }], t || [], f || { n: 0 })));
const pipsOk = (gr) => {
  const c = [
    [gr([{ k: 'pump_dead', d: 0 }]).water, 0], [gr([{ k: 'pump', d: 0 }]).water, 3], [gr([{ k: 'wash', d: 0 }]).water, 1], [gr([{ k: 'basin', d: 0 }]).water, 0], [gr([{ k: 'pool', d: 0 }]).water, 0],
    [gr([{ k: 'lake', d: 0 }]).water, 3], [gr([{ k: 'lake', d: 3 }]).water, 2], [gr([{ k: 'lake', d: 6 }]).water, 1], [gr([{ k: 'lake', d: 7 }]).water, 0],
    [gr(null, [{ k: 'grid', d: 1 }]).power, 3], [gr(null, [{ k: 'plant', d: 2 }]).power, 2], [gr(null, [{ k: 'stripped', d: 0 }]).power, 0], [gr(null, [{ k: 'panels', d: 0 }]).power, 1], [gr(null, [{ k: 'substation', d: 0 }]).power, 0],
    [gr(null, null, [{ k: 'road', d: 1 }]).road, 3], [gr(null, null, [{ k: 'freeway', d: 1 }]).road, 2], [gr(null, null, [{ k: 'ramp', d: 2 }]).road, 2],
    [3 - gr(null, null, null, []).danger, 3], [3 - gr(null, null, null, [{ k: 'held', crew: 'Mob' }]).danger, 2], [3 - gr(null, null, null, [{ k: 'held_hostile', crew: 'Cartel' }]).danger, 1],
    [3 - gr(null, null, null, [{ k: 'camp', d: 2 }, { k: 'camp', d: 4 }]).danger, 2], [3 - gr(null, null, null, [{ k: 'held_hostile', crew: 'Cartel' }, { k: 'camp', d: 2 }, { k: 'lair', d: 1 }]).danger, 0],
    [gr(null, null, null, null, { n: 0 }).food, 0], [gr(null, null, null, null, { n: 0, market: { name: 'Church', d: 2 } }).food, 2], [gr(null, null, null, null, { n: 0, market: { name: 'Church', d: 9 } }).food, 0],
    [gr(null, null, null, null, { n: 0, game: { d: 3 } }).food, 1]];
  return { ok: c.every(x => x[0] === x[1]), got: c.map(x => x[0]).join(''), want: c.map(x => x[1]).join('') }; };
const p5 = pipsOk(one);
ok('G5 THE PIPS FOLLOW THE THINGS (' + p5.got + '): a dead pump 0, a live one 3, the wash 1, a dry basin and dead pools 0, the lake by distance; a live line 3, a solar plant, a stripped one 0, dead panels 1, a dead substation 0; a road 3, the freeway 2; each threat once; the market and the game feed you', p5.ok, JSON.stringify(p5));
/* P2 planted: the old grade (every kind counted by distance, whatever it is) */
const oldGrade = (w, p, r, t, f) => { const near = { water: null, power: null, road: null }, mn = (L, k) => (L || []).forEach(s => { if (near[k] == null || s.d < near[k]) near[k] = s.d; });
  mn(w, 'water'); mn(p, 'power'); mn(r || [{ k: 'road', d: 1 }], 'road'); return H.grade({ district: 'suburb', near: Object.assign(near, { danger: 20, scrap: 0, food: f ? f.n : 0 }) }); };
ok('P2 planted: the old grade (a kind\'s distance, whatever it is) reads red on G5 (' + pipsOk(oldGrade).got + ')', !pipsOk(oldGrade).ok);
/* G6 every pip has its why */
const whysOk = (why) => ALL.every(g => MARKS.every(k => { const t = why(g, k); return typeof t === 'string' && t.length >= 6 && t.length <= 80 && !/[{}]|undefined|null|NaN/.test(t); }));
const sample = MARKS.map(k => k + ': "' + H.whyOf(his, k) + '"').join('; ');
ok('G6 A TAP ON A PIP SAYS WHY, every mark of all ' + ALL.length + ' grades; his screen\'s: ' + sample, whysOk(H.whyOf), sample);
ok('P3 planted: a why that says nothing reads red on G6', !whysOk(() => ''));
/* G7 the words by id, drafted, none typed in the code */
const code = fs.readFileSync(path.join(ROOT, 'engine/bohemia_home.js'), 'utf8') + fs.readFileSync(path.join(ROOT, 'slices/bohemia_your_place.js'), 'utf8');
const typed = ["Water's far", 'Better ground', 'It\'ll do', 'Dig for it', 'A live line', 'Nothing better near'].filter(t => code.indexOf(t) >= 0);
ok('G7 the words by id (flow.lines good_fair/good_weak/arrived_fair/arrived_weak/better_*, flow.wrong, flow.whys), drafted, none typed in the engine or the glass' + (typed.length ? ' (typed: ' + typed + ')' : ''),
   FL.draft === true && !!FL.wrong && !!FL.whys && ['good_fair', 'good_weak', 'arrived_fair', 'arrived_weak', 'better_way', 'better_far', 'better_none'].every(k => FL.lines[k]) && !typed.length, JSON.stringify(typed));
if (process.argv.includes('--engine')) done();

/* ---------------- ON THE MAP ---------------- */
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const GL = require(path.join(ROOT, 'tools/bohemia_your_place_glass.js'));
const PROF = arg('--profile') || 'phone_portrait', SHOTS = arg('--shots');
const HIRES = [['THE ROAD KNIGHT', 'hedge_knight', 9], ['THE BLADE', 'swordmaster', 8], ['THE GUN FOR HIRE', 'sellsword', 9], ['OLD SARGE', 'retired_soldier', 8], ['WILD ONE', 'wildman', 8]];
/* the gate's own reading of the raw map: never homeProbe (M1) */
const RECOUNT = (blocks) => {
  const D = HOME.data, G = D.grade, R = Math.max(G.water.near[2], G.power.near[2], G.road.near[2]) + 1, mine = BohemiaBetween.mine(), NM = s => String(s || '').toUpperCase().replace(/[\s_]/g, '');
  const mk = (d, nr) => d <= nr[0] ? 3 : d <= nr[1] ? 2 : d <= nr[2] ? 1 : 0;
  let SS = null; try { const R0 = window.BOH_REGION; if (R0 && R0.ready && R0.solarSide) { const s = R0.solarSide(); SS = { lobe: s.lobe, plant: s.plant, plants: s.plants, K: R0.K, D: R0.D }; } } catch (e) {}
  const WBH = (window.BohemiaWild && BohemiaWild.homes) || [], ps = (partiesAll() || []).filter(p => p && p.agenda === 'crew' && p.at && p.from && NM(p.from.faction || p.from) !== NM(mine));
  const bs = ctBases() || {}, raids = (hbRec().raids || []), HS = (window.BohemiaHisMap && BohemiaHisMap.state()) || {};
  return blocks.map(([x, y]) => {
    let water = 0, power = 0, road = 0;
    for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) { const bx = x + dx, by = y + dy, d = Math.max(Math.abs(dx), Math.abs(dy));
      if (SS && bx + SS.K >= 0 && by + SS.K >= 0 && bx + SS.K < SS.D) { const k = (by + SS.K) * SS.D + (bx + SS.K); if (k < SS.lobe.length && SS.lobe[k] === 2 && SS.plant[k]) { const pl = SS.plants[SS.plant[k] - 1]; power = Math.max(power, Math.min(G.power.as[pl.stripped ? 'stripped' : 'plant'], mk(d, G.power.near))); } }
      const c = om.at(bx, by); if (!c) continue; const kd = c.district; let live = false; try { live = !!POWER.at(bx, by).live; } catch (e) {}
      const wk = G.water.from[kd]; if (wk) { const kk = wk + ((G.water.on_grid || []).indexOf(kd) >= 0 && !live ? '_dead' : ''); water = Math.max(water, Math.min(G.water.as[kk], mk(d, G.water.near))); }
      const pk = live ? 'grid' : G.power.from[kd]; if (pk) power = Math.max(power, Math.min(G.power.as[pk], mk(d, G.power.near)));
      const rk = G.road.from[kd]; if (rk) road = Math.max(road, Math.min(G.road.as[rk], mk(d, G.road.near))); }
    const cb = (ax, ay) => Math.max(Math.abs(ax - x), Math.abs(ay - y)), SF = G.safe, kinds = {};
    const tf = turfAt(x, y), crew = tf && tf.faction; if (crew && NM(crew) !== NM(mine)) { const b = BohemiaBetween.between(mine, crew) || BohemiaBetween.between(crew, mine); kinds[(b && (b.war || b.sign === 'hostile')) ? 'held_hostile' : 'held'] = 1; }
    WBH.forEach(h => { if (!h || !isFinite(h.x)) return; const bt = h.kind === 'beasts'; if (cb(h.x, h.y) <= (bt ? SF.lair_within : SF.camp_within)) kinds[bt ? 'lair' : 'camp'] = 1; });
    ps.forEach(p => { if (cb(p.at.x, p.at.y) <= SF.crew_within) kinds.crew = 1; });
    raids.forEach(r => { const b = bs[r.base]; if (b && (DAY.day | 0) - (r.day | 0) <= SF.raid_days && cb(b.x | 0, b.y | 0) <= SF.raid_within) kinds.raid = 1; });
    (HS.crosses || []).forEach(c => { if (cb(c.x, c.y) <= SF.grave_within) kinds.grave = 1; });
    const fo = (HS.boss && HS.boss.found) || {}, fl = (HS.boss && HS.boss.fallen) || {}; Object.keys(fo).forEach(n => { if (!fl[n] && cb(fo[n].x, fo[n].y) <= SF.boss_within) kinds.boss = 1; });
    const safe = Math.max(0, Math.min(3, SF.start - Object.keys(kinds).reduce((m, k) => m + (SF.cost[k] || 0), 0)));
    const g = BohemiaHome.grade(homeProbe(x, y)), old = (() => { const p = homeProbe(x, y); delete p.src; return BohemiaHome.grade(p); })();
    return { at: [x, y], want: [water, power, road, safe], got: [g.water, g.power, g.road, 3 - g.danger], old: [old.water, old.power, old.road, 3 - old.danger], verdict: g.verdict };
  }); };
/* a real press: a finger on the phones, the mouse on the laptop (it has no touchscreen) */
async function hit(P, x, y) { const touch = await P.evaluate(() => matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0).catch(() => false);
  if (touch) { try { await P.touchscreen.tap(x, y); return; } catch (e) {} } await P.mouse.click(x, y); }
async function press(P, F, id, settle) { await GL.until(F, [], 20000); const b = await GL.button(P, F, id); if (!b) return null; await hit(P, b.x, b.y); await P.waitForTimeout(settle == null ? 900 : settle); return b; }
async function settle(P, F) {
  for (let i = 0; i < 160; i++) { if (await F.evaluate(() => !!(window.BohemiaHome && BohemiaHome.data() && window.BohemiaYourPlace && window.__YOUR_PLACE && window.BohemiaWild && BohemiaWild.homes && BohemiaWild.homes.length)).catch(() => false)) break; await P.waitForTimeout(250); }
}
async function shot(P, name) { if (!SHOTS) return; fs.mkdirSync(SHOTS, { recursive: true }); await P.screenshot({ path: path.join(SHOTS, PROF + '_' + name + '.png') }).catch(() => {}); }
/* the face's line as drawn, the marks, and what the engine says for the ground under it */
const READ = () => { const c = window.__YOUR_PLACE || {}, d = document.getElementById('yourplace'), s = BohemiaHomeMap.state(), h = s && s.here;
  const st = BohemiaHome.step({ offer: true, open: true, here: h, better: s && s.better });
  return { step: c.step, shown: !!c.shown, line: d ? ((d.querySelector('.line') || {}).textContent || '').replace(/\s+/g, ' ').trim() : '', marks: d ? [...d.querySelectorAll('.mk')].map(m => +m.dataset.n) : [],
    want: h && h.g ? [h.g.water, h.g.power, h.g.road, 3 - h.g.danger, h.g.scrap, h.g.food] : null, verdict: h && h.g ? h.g.verdict : null, engine: st.line, better: s && s.better ? { dir: s.better.dir, v: s.better.g.verdict, far: s.better.far } : null,
    whyWater: h && h.g ? BohemiaHome.whyOf(h.g, 'water') : null,
    overBar: (() => { const b = document.getElementById('topbar'); if (!d || !b || !d.classList.contains('on')) return false; const q = d.getBoundingClientRect(), t = b.getBoundingClientRect();
      return t.width > 0 && t.height > 0 && !(q.right <= t.left || q.left >= t.right || q.bottom <= t.top + 1 || q.top >= t.bottom - 1); })() }; };
async function look(P, F) {
  await F.evaluate(() => { DAY.day = Math.max(DAY.day | 0, 2); try { loopClose(); } catch (e) {} try { render(); } catch (e) {} });
  await GL.until(F, ['offer', 'pill', 'good', 'bad', 'none', 'arrived'], 30000);
  /* a thumb presses again if the panel moved under it (it steps aside for another face, and lays itself again every quarter second) */
  for (let k = 0; k < 4; k++) { const s = await GL.state(F); if (!s || ['good', 'bad', 'none'].indexOf(s.step) >= 0) break;
    if (s.step === 'offer') await press(P, F, 'look', 1200);
    else if (s.step === 'pill') { const r = await press(P, F, 'pill', 1200); if (!r) await F.evaluate(() => BohemiaYourPlace.press('pill')); }
    else await P.waitForTimeout(1000);
    const t = await GL.until(F, ['good', 'bad', 'none'], 6000); if (t && !t.timedOut) break; }
  await GL.until(F, ['good', 'bad', 'none'], 20000); await P.waitForTimeout(900);
  /* every word drawn (his mouth says them on the beat) */
  for (let i = 0; i < 30; i++) { const all = await F.evaluate(() => { const is = document.querySelectorAll('#yourplace .line i'); return is.length > 0 && [...is].every(x => x.classList.contains('on')); }).catch(() => false); if (all) break; await P.waitForTimeout(250); }
}
async function tapMark(P, F, k) {
  const fe = await F.frameElement(), fb = await fe.boundingBox();
  const r = await F.evaluate(k => { const e = document.querySelector('#yourplace .mk[data-mk="' + k + '"]'); if (!e) return null; const q = e.getBoundingClientRect(); const h = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2);
    return { x: q.left + q.width / 2, y: q.top + q.height / 2, w: q.width, h: q.height, hit: !!h && e.contains(h) }; }, k);
  if (!r) return null; await hit(P, fb.x + r.x, fb.y + r.y); await P.waitForTimeout(700);
  for (let i = 0; i < 30; i++) { const all = await F.evaluate(() => [...document.querySelectorAll('#yourplace .line i')].every(x => x.classList.contains('on'))).catch(() => false); if (all) break; await P.waitForTimeout(250); }
  return r;
}
(async () => {
  for (const way of ['late', 'fresh']) {
    console.log('ON THE MAP, ' + PROF + ', ' + (way === 'late' ? 'HIS LATE SAVE (day 52)' : 'A FRESH START'));
    const armS = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
    const d = await drive.open({ profile: PROF, fog: false, engage: false, arm: armS, alpha: process.argv.includes('--alpha') });
    const P = d.page, F = d.fr, errs = []; P.on('pageerror', e => errs.push(String(e).slice(0, 200)));
    try {
      await F.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && typeof loopSettleBats === 'function', null, { timeout: 180000 });
      if (way === 'late') await F.evaluate(([HI]) => { localStorage.setItem('bohemia.hired.v1', JSON.stringify(HI.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
        try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {} DAY.day = 52; loopSettleBats(44000, 'late save'); }, [HIRES]);
      await settle(P, F); await P.waitForTimeout(2500);
      /* M1 every pip from the map */
      const m1 = await F.evaluate('var RECOUNT = ' + RECOUNT.toString() + ';(' + (() => { const pl = []; for (let y = 2; y < 94; y += 1) for (let x = 2; x < 94; x += 1) { const p = homeProbe(x, y); if (!p) continue; const g = BohemiaHome.grade(p); if (g && g.ok) pl.push([x, y]); }
        const pick = []; const step = Math.max(1, Math.floor(pl.length / 40)); for (let i = 0; i < pl.length && pick.length < 40; i += step) pick.push(pl[i]); return RECOUNT(pick); }).toString() + ')()');
      const same = m1.filter(r => r.want.join() === r.got.join()), oldSame = m1.filter(r => r.old.join() === r.want.join()), vs = m1.reduce((m, r) => (m[r.verdict] = (m[r.verdict] || 0) + 1, m), {});
      ok('M1 EVERY PIP COMES FROM THE MAP: ' + same.length + ' of ' + m1.length + ' blocks across the valley read the same WATER, POWER, ROAD and SAFE as the gate\'s own count off the raw map (' + Object.keys(vs).map(k => vs[k] + ' ' + k).join(', ') + ')',
         m1.length >= 30 && same.length === m1.length, JSON.stringify(m1.filter(r => r.want.join() !== r.got.join()).slice(0, 4)));
      ok('P planted: the old by-distance reading disagrees with the map on ' + (m1.length - oldSame.length) + ' of the same blocks', m1.length - oldSame.length > 0, JSON.stringify(m1.slice(0, 2)));
      /* M2 the pip changes when the map does */
      const m2 = await F.evaluate(() => { const S0 = BohemiaHomeMap.state(); let at = null;
        for (let r = 0; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r && !at; dx++) { const x = city.x + dx, y = city.y + dy, p = homeProbe(x, y); if (!p) continue; const g = BohemiaHome.grade(p);
          if (g.ok && g.water <= 1) { const nb = om.at(x + 1, y); if (nb && ['suburb', 'desert', 'commercial', 'apartment', 'estate', 'trailer', 'park'].indexOf(nb.district) >= 0) at = [x, y]; } }
        if (!at) return null; const [x, y] = at, key = (x + 1) + ',' + y, bump = () => { CITY_FRAME++; };
        const read = () => { bump(); const g = BohemiaHome.grade(homeProbe(x, y)); return { water: g.water, why: BohemiaHome.whyOf(g, 'water') }; };
        const before = read(); EDITS.cells = EDITS.cells || {}; const had = EDITS.cells[key];
        EDITS.cells[key] = 'reservoir'; const res = read(); EDITS.cells[key] = 'pumpstation'; const pump = read();
        if (had === undefined) delete EDITS.cells[key]; else EDITS.cells[key] = had; const after = read(); return { at, before, res, pump, after }; });
      ok('M2 THE PIP CHANGES WHEN THE MAP DOES at ' + (m2 && m2.at) + ': WATER ' + (m2 && [m2.before.water, m2.res.water, m2.pump.water, m2.after.water].join(' -> ')) + ' (a reservoir edited in beside it: "' + (m2 && m2.res.why) + '"; a pump with no power instead: "' + (m2 && m2.pump.why) + '"; taken out)',
         !!m2 && m2.before.water <= 1 && m2.res.water === 3 && /reservoir, next door/i.test(m2.res.why) && m2.pump.water === m2.before.water && m2.after.water === m2.before.water, JSON.stringify(m2));
      /* M3 on the glass where he stands */
      await look(P, F);
      const r3 = await F.evaluate(READ);
      const praise = t => /this is it|good ground/i.test(t || '');
      ok('M3 on the glass (' + r3.step + ', the ground ' + r3.verdict + '): his man says "' + r3.line + '"; the engine says "' + r3.engine + '"; the marks ' + r3.marks.join('') + ' are the grade\'s ' + (r3.want || []).join('') + '; the panel clear of the top bar (' + !r3.overBar + ')',
         r3.shown && r3.line === r3.engine && (r3.verdict === 'good' ? praise(r3.line) : !praise(r3.line)) && r3.marks.join() === (r3.want || []).join() && r3.marks.length === 6 && !r3.overBar, JSON.stringify(r3));
      await shot(P, way + '_1_his_ground');
      const tw = await tapMark(P, F, 'water'), r3b = await F.evaluate(READ);
      ok('M3 a real tap on WATER (' + (tw ? Math.round(tw.w) + 'x' + Math.round(tw.h) + (tw.hit ? '' : ' MISSED') : 'NO PIP') + '): his man says "' + r3b.line + '" (the why: "' + r3b.whyWater + '")', !!tw && tw.hit && r3b.line === r3b.whyWater, JSON.stringify(r3b));
      await shot(P, way + '_2_why_water');
      await tapMark(P, F, 'water'); const r3c = await F.evaluate(READ);
      ok('M3 the same pip again: the step\'s line back ("' + r3c.line + '")', r3c.line === r3c.engine, JSON.stringify(r3c));
      /* planted: the old line forced on this ground */
      const p3 = await F.evaluate(async () => { const st0 = BohemiaHome.step; BohemiaHome.step = function (c) { const s = st0(c); if (s.id === 'good' || s.id === 'arrived') return Object.assign({}, s, { line: 'This is it. Plant it.', verdict: null }); return s; };
        await new Promise(r => setTimeout(r, 6000)); const d = document.getElementById('yourplace'), line = d ? ((d.querySelector('.line') || {}).textContent || '').replace(/\s+/g, ' ').trim() : '';
        BohemiaHome.step = st0; const s = BohemiaHomeMap.state(); return { line, verdict: s.here && s.here.g && s.here.g.verdict }; });
      ok('P planted: the old line forced on this ground (' + p3.verdict + ') reads red on M3 ("' + p3.line + '")', p3.verdict === 'good' || praise(p3.line), JSON.stringify(p3));
      await P.waitForTimeout(3000);
      /* M5 walked: from weak ground with better further off, WALK THERE, and what his man says where he stops */
      const r5a = await F.evaluate(READ);
      if (r5a.better && r5a.verdict !== 'good' && /Better/.test(r5a.line)) {
        await press(P, F, 'walk', 1500);
        const ar = await GL.until(F, ['arrived'], 90000); await P.waitForTimeout(2500);
        const st5 = await GL.until(F, ['arrived'], 30000), r5 = await F.evaluate(READ);   /* on the glass again if another face held it a few beats */
        ok('M5 WALKED ' + (r5a.better.far ? 'far ' : '') + String(r5a.better.dir).toLowerCase() + ' to ' + r5a.better.v + ' ground: where he stops (' + (st5 && st5.step) + ', ' + r5.verdict + ') his man says "' + (st5 && st5.shownLine) + '"',
           !!ar && !ar.timedOut && st5.step === 'arrived' && (r5.verdict === 'good' ? st5.shownLine === GOOD_ARR : !praise(st5.shownLine) && st5.shownLine.length > 0), JSON.stringify([ar, st5, r5]));
        await shot(P, way + '_3_walked_there');
      } else console.log('  --   M5 not walked here: ' + JSON.stringify({ line: r5a.line, verdict: r5a.verdict, better: r5a.better }));
      /* M4 good ground: stood beside a block the map reads good */
      const g4 = await F.evaluate(() => { let best = null; for (let y = 1; y < 95; y++) for (let x = 1; x < 95; x++) { if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && ch.g.verdict === 'good') { const d = Math.max(Math.abs(x - city.x), Math.abs(y - city.y)); if (!best || d < best.d) best = { at: [x, y], d }; } }
        if (!best) return null; try { BohemiaYourPlace.press('close'); } catch (e) {} city.x = best.at[0]; city.y = best.at[1]; try { render(); } catch (e) {} return best; });
      if (g4) { await P.waitForTimeout(1500); await look(P, F); const r4 = await F.evaluate(READ);
        ok('M4 GOOD GROUND at ' + g4.at + ' (' + r4.verdict + '): "' + r4.line + '", the marks ' + r4.marks.join(''), r4.verdict === 'good' && r4.line === GOOD_STAND && r4.step === 'good', JSON.stringify(r4));
        /* the picture the moment his last word is drawn (another face, the company's goal, can take the glass a few beats later) */
        await GL.until(F, ['good'], 20000);
        for (let i = 0; i < 40; i++) { const all = await F.evaluate(() => { const is = document.querySelectorAll('#yourplace.on .line i'); return is.length > 0 && [...is].every(x => x.classList.contains('on')); }).catch(() => false); if (all) break; await P.waitForTimeout(150); }
        await shot(P, way + '_4_good_ground'); }
      else ok('M4 GOOD GROUND: none in this valley to stand beside', false);
      ok('no page error', errs.length === 0, JSON.stringify(errs.slice(0, 3)));
    } catch (e) { ok('the walk ran', false, String(e && e.stack || e).slice(0, 600)); }
    await d.close();
  }
  done();
})();
