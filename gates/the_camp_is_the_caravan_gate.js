#!/usr/bin/env node
/* THE CAMP IS THE CARAVAN (CAMP SIX 12/5; VAMILY rule 515(b), Paolo 12/5: 'our camp retinue people... they don't move... that's how
   Battle Brothers does caravans... you kind of want to protect your caravan... not every battle... in the outdoors... most of them
   will'). THREE LANES, ONE CARAVAN: STAFF SIX decides who of the camp stands in a fight, COMBAT TEN where they stand, and the camp is
   where they come from. This gate holds the seams the three share, so a change in one lane that breaks the others goes red:
   C1 WHO, ONE PERSON (node, engine/bohemia_camp.js): every follower the fight is handed (BohemiaCamp.staff()) is the person the camp
      draws by the fire (BohemiaCamp.row(id): the same name and face), and after one dies and the job is filled again, both say the new
      person; nobody the camp does not have
   C2 AT CAMP, ALL OF THEM (headless, slices/BOHEMIA_FIGHT.html): a crew that finds him camped finds every one of the camp's people on
      the board (the caravan is the camp: STAFF SIX's 'not every fight' never leaves a camp fight without them)
   C3 AT CAMP, BY HIS OWN PIECE (headless): each stands within two tiles of his own piece of the camp (the camp's hand-over names whose
      piece, slices/bohemia_camp_board.js handOver 'follower'), never in front of his front column (campOwnSpots); --plant takes the
      names off the pieces: red
   C4 ON THE ROAD, AT THE BACK (headless): in a road fight the camp's people stand behind his front column, the caravan at the back of
      his line (COMBAT TEN's 'where' keeps it; Battle Brothers' wagons)
   C5 THE CARAVAN PITCHES THE CAMP (the demo upright, a suburb fight won with the cook and the blacksmith along, MAKE CAMP): the shell
      keeps each of the camp's people by the follower he is (__CAMP_FROM_FIGHT.men staff), the camp starts each follower where he stood
      in the fight (BohemiaCampLook.state().caravan from), and his cart's first reading in the set-up is there, never 900 px off the road;
      --plant (window.__CAMP_CARAVAN_OFF_ROAD in the camp's page: the way it was): red
   C7 AT CAMP AT NIGHT, THEY HOLD (headless, CAMP SIX's NEXT (1) once COMBAT ELEVEN made the caravan stand still, archetypes.staff
      stands_still): a crew finds him camped at night, played to its end on AUTO: every one of the camp's people still standing never
      leaves the tile he started on, by his own piece of the camp, the whole fight (Battle Brothers' wagons never move); the fire is
      not stood on; --plant lets them walk (stands_still off): red
   C6 THE DOOR (static): the alpha and the demo hand the fight BohemiaCamp.staff() and keep the staff id for the camp
   node gates/the_camp_is_the_caravan_gate.js [--plant] [--no-page]   (about 3 min; --no-page about 10 s) */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const PLANT = process.argv.includes('--plant'), PAGE = !process.argv.includes('--no-page');
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + String(why).slice(0, 420) + ']' : '')); };

const store = {};
global.window = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } } };
require(path.join(ROOT, 'engine/bohemia_people_mix.js'));
require(path.join(ROOT, 'engine/bohemia_names.js'));
const CAMP = require(path.join(ROOT, 'engine/bohemia_camp.js'));
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
const freshCamp = ids => { Object.keys(store).forEach(k => delete store[k]); ids.forEach(id => CAMP.hire(id)); return CAMP.staff(); };
console.log('THE CAMP IS THE CARAVAN (CAMP SIX)');

/* C1 */
{ const st = freshCamp(['cook', 'scout', 'surgeon']), bad = [];
  st.forEach(p => { const r = CAMP.row(p.id); if (!r || r.name !== p.name || r.look !== p.look) bad.push(p.id + ': fight ' + p.name + '/' + p.look + ' camp ' + (r && r.name) + '/' + (r && r.look)); });
  const was = st.filter(p => p.id === 'cook')[0];
  CAMP.lose('cook', 'dead', null); CAMP.hire('cook');
  const now = CAMP.staff().filter(p => p.id === 'cook')[0], r = CAMP.row('cook');
  const newOk = !!now && !!r && now.name === r.name && now.look === r.look && (now.look !== was.look || now.name !== was.name);
  const ids = CAMP.staff().map(p => p.id).sort().join(','), ret = CAMP.retinue().slice().sort().join(',');
  leg(!bad.length && newOk && ids === ret, '*** C1 WHO, ONE PERSON ***: the fight\'s camp people are the camp\'s by the fire (name and face), the new cook after one died in both, nobody else',
    (bad.join('; ') || 'all the same') + '; new cook ' + (now ? now.name : '-') + ' / camp ' + (r ? r.name : '-') + '; ids ' + ids + ' vs ' + ret); }

/* C2 + C3: a crew finds him camped (the camp's hand-over with the fire and each follower's piece) */
{ const ctx = engine(), F = ctx.FIGHT, staff = freshCamp(['cook', 'scout', 'surgeon']); let all = 0, own = 0, n = 0, behind = 0; const why = [];
  const PIECES = [[2.5, 6.5, 4.2, 7.3, 0.6, 4.1, 3.4, 9.2], [1.5, 5.5, 3.1, 4.2, 0.4, 7.6, 2.2, 8.8], [2.6, 7.4, 0.9, 5.2, 3.9, 6.1, 1.2, 9.6]];
  for (const P of PIECES) for (const seed of [3, 4, 5]) {
    n++; ctx.setSeed(seed);
    const pieces = [{ sprite: 'fire', kind: 'fire', key: 'fire', u: P[0], v: P[1] }, { sprite: 'f_cook', kind: 'follower', key: 'f_cook', follower: 'cook', u: P[2], v: P[3] },
      { sprite: 'f_scout', kind: 'follower', key: 'f_scout', follower: 'scout', u: P[4], v: P[5] }, { sprite: 'f_surgeon', kind: 'follower', key: 'f_surgeon', follower: 'surgeon', u: P[6], v: P[7] }];
    if (PLANT) pieces.forEach(p => { delete p.follower; });
    F.setup({ auto: true, formation: null, seed, kind: 'suburb', night: true, deploy: false, company: [{ background: 'daytaler' }, { background: 'daytaler' }, { background: 'daytaler' }], cap: 12, staff,
      party: { count: 5, faction: 'brigands', days: 4 }, camp: { pieces } });
    const S = F.S, on = S.units.filter(u => u.staff && F.onField(u)), front = S.cols[0];
    if (on.length === staff.length) all++; else why.push('seed ' + seed + ': ' + on.length + ' of ' + staff.length + ' on the board');
    const near = on.filter(u => { const p = pieces.filter(q => q.key === 'f_' + u.staffId)[0]; return p && Math.max(Math.abs(u.x - Math.floor(p.u)), Math.abs(u.y - Math.floor(p.v))) <= 2; });
    if (near.length === on.length && on.length) own++; else why.push('seed ' + seed + ': by his piece ' + near.length + ' of ' + on.length + ' ' + JSON.stringify(on.map(u => [u.staffId, u.x, u.y, u.slot])));
    if (on.every(u => u.x < front)) behind++;
  }
  leg(all === n, '*** C2 AT CAMP, ALL OF THEM ***: a crew that finds him camped finds every one of the camp\'s people on the board', all + ' of ' + n + (why.length ? '; ' + why.slice(0, 2).join('; ') : ''));
  leg(own === n && behind === n, '*** C3 AT CAMP, BY HIS OWN PIECE ***: each within two tiles of his own piece of the camp, none in front of his front column', 'by his piece ' + own + ' of ' + n + ', behind his front column ' + behind + ' of ' + n + (why.length ? '; ' + why.slice(0, 2).join('; ') : '')); }

/* C7: at camp at night, played out: the caravan holds its ground by its own pieces */
{ const H = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
  const ctx = H.engine(PLANT ? { patch: r => r.replace('if (arche(u).stands_still) {', 'if (false) {') } : undefined), F = ctx.FIGHT, staff = freshCamp(['cook', 'scout', 'surgeon']);
  let held = 0, n = 0, moves = 0; const why = [];
  const PIECES = [[2.5, 6.5, 4.2, 7.3, 0.6, 4.1, 3.4, 9.2], [1.5, 5.5, 3.1, 4.2, 0.4, 7.6, 2.2, 8.8]];
  for (const P of PIECES) for (const seed of [3, 4, 5]) {
    n++; ctx.setSeed(seed);
    const pieces = [{ sprite: 'fire', kind: 'fire', key: 'fire', u: P[0], v: P[1] }, { sprite: 'f_cook', kind: 'follower', key: 'f_cook', follower: 'cook', u: P[2], v: P[3] },
      { sprite: 'f_scout', kind: 'follower', key: 'f_scout', follower: 'scout', u: P[4], v: P[5] }, { sprite: 'f_surgeon', kind: 'follower', key: 'f_surgeon', follower: 'surgeon', u: P[6], v: P[7] }];
    F.setup({ auto: true, formation: null, seed, kind: 'suburb', night: true, deploy: false, company: [{ background: 'daytaler' }, { background: 'daytaler' }, { background: 'daytaler' }], cap: 12, staff,
      party: { count: 5, faction: 'brigands', days: 4 }, camp: { pieces } });
    const start = {}; F.S.units.filter(u => u.staff && F.onField(u)).forEach(u => { start[u.staffId] = [u.x, u.y]; });
    let g = 0, walked = [];
    while (!F.S.over && g < 200000) { const u = F.current(); if (!u) break; F.aiStep(u); g++;
      F.S.units.forEach(q => { if (q.staff && start[q.staffId] && !q.dead && F.onField(q) && (q.x !== start[q.staffId][0] || q.y !== start[q.staffId][1])) { walked.push(q.staffId + '@' + q.x + ',' + q.y); start[q.staffId] = [q.x, q.y]; } }); }
    moves += walked.length;
    const fire = [Math.floor(P[0]), Math.floor(P[1])], onFire = F.S.units.some(q => q.staff && F.onField(q) && q.x === fire[0] && q.y === fire[1]);
    if (!walked.length && !onFire && Object.keys(start).length === staff.length) held++; else why.push('seed ' + seed + ': walked ' + walked.slice(0, 4).join(' ') + (onFire ? ' ON THE FIRE' : '') + ' (' + Object.keys(start).length + ' on the board)');
  }
  leg(held === n, '*** C7 AT CAMP AT NIGHT, THEY HOLD ***: a crew finds him camped at night, played out on AUTO: the camp\'s people never leave their tiles by their own pieces, nobody on the fire',
    held + ' of ' + n + ' fights, ' + moves + ' steps' + (why.length ? '; ' + why.slice(0, 2).join('; ') : '')); }

/* C4: road fights, the caravan behind his line */
{ const ctx = engine(), F = ctx.FIGHT, staff = freshCamp(['cook', 'scout', 'surgeon', 'blacksmith']); let good = 0, n = 0; const why = [];
  for (let seed = 1; seed <= 12; seed++) {
    ctx.setSeed(seed); F.setup({ auto: true, formation: null, seed, kind: ['suburb', 'strip', 'freeway'][seed % 3], night: seed % 2 === 0, deploy: false,
      company: [{ background: 'daytaler' }, { background: 'daytaler' }, { background: 'daytaler' }, { background: 'daytaler' }], cap: 12, staff, party: { count: 6, faction: 'brigands', days: 4 } });
    const S = F.S, on = S.units.filter(u => u.staff && F.onField(u)), front = S.cols[0]; n++;
    if (on.length && on.every(u => u.x < front)) good++; else why.push('seed ' + seed + ' (' + S.boardDef.name + '): ' + JSON.stringify(on.map(u => [u.staffId, u.x])) + ' front ' + front);
  }
  leg(good === n, '*** C4 ON THE ROAD, AT THE BACK ***: the camp\'s people stand behind his front column, the caravan at the back of his line', good + ' of ' + n + (why.length ? '; ' + why.slice(0, 2).join('; ') : '')); }

/* C6 */
{ const door = f => { const s = fs.readFileSync(path.join(ROOT, 'slices', f), 'utf8'); return /BCs\.staff\(\); if\(sf && sf\.length\) o\.staff = sf;/.test(s) && /if\(v\.staff && v\.staffId\) o\.staff = String\(v\.staffId\)/.test(s); };
  const hand = /if \(p\.follower\) o\.follower = p\.follower;/.test(fs.readFileSync(path.join(ROOT, 'slices/bohemia_camp_board.js'), 'utf8'));
  leg(door('BOHEMIA_ALPHA_0_9.html') && door('BOHEMIA_DEMO.html') && hand, '*** C6 THE DOOR ***: the alpha and the demo hand the fight BohemiaCamp.staff() and keep each one\'s follower for the camp; the camp\'s hand-over names whose piece'); }

/* C5 */
async function page() {
  const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js')), K = require(path.join(ROOT, 'tools/bohemia_camp_is_the_board.js'));
  const d = await D.open({ profile: 'phone_portrait', door: 120000, engage: true });
  const p = d.page, errs = []; p.on('pageerror', e => { const st = String(e && e.stack || ''); if (/camp_(look|board)|SETTLEMENT|dog_belt/.test(st)) errs.push(String(e && e.message || e).slice(0, 140)); });
  try {
    await p.waitForTimeout(2500);
    await d.fr.evaluate(() => { BohemiaCamp.hire('cook'); BohemiaCamp.hire('blacksmith'); });
    const carts = [];
    if (PLANT) await p.context().addInitScript(() => { window.__CAMP_CARAVAN_OFF_ROAD = true; });   /* a settlement page made from now on */
    const r = await K.oneFight(d, { fam: '^suburb$', end: 'won', onLoot: async () => {
      if (PLANT) for (const f of p.frames()) { if (/SETTLEMENT_SCREEN/.test(f.url())) await f.evaluate(() => { window.__CAMP_CARAVAN_OFF_ROAD = true; }).catch(() => {}); }   /* one already up: before MAKE CAMP */
    } });
    if (r.err) { leg(false, '*** C5 THE CARAVAN PITCHES THE CAMP ***', r.err); return; }
    const kept = await p.evaluate(() => (window.__CAMP_FROM_FIGHT && window.__CAMP_FROM_FIGHT.men || []).filter(m => m.staff).map(m => m.staff));
    const sf = K.settle(p);
    let cv = null;
    for (let k = 0; k < 80 && sf; k++) {
      const s = await sf.evaluate(() => { const L = BohemiaCampLook.state(); return { caravan: L.caravan || [], pitch: !!(L.pitch && L.pitch.on), carts: JSON.parse(JSON.stringify(window.__CAMP_CARTS || {})) }; }).catch(() => null);
      if (s) { Object.keys(s.carts).forEach(f => { const q = s.carts[f]; if (q.pitch && !carts.some(c => c.f === f)) carts.push({ f, x: q.x, y: q.y }); }); cv = s.caravan; }
      if (carts.length >= 2) break; await p.waitForTimeout(80);
    }
    try { await p.screenshot({ path: require(path.join(ROOT, 'tools', 'bohemia_proof_shot.js')).proofShot(path.join(ROOT, 'slices/vote/CAMP6_THE_CARAVAN_PITCHES_12_5.png')) }); } catch (e) {}
    await p.waitForTimeout(1800);
    try { await p.screenshot({ path: require(path.join(ROOT, 'tools', 'bohemia_proof_shot.js')).proofShot(path.join(ROOT, 'slices/vote/CAMP6_THE_CARAVAN_PITCHED_12_5.png')) }); } catch (e) {}
    const res = (cv || []).map(c => { const first = carts.filter(q => q.f === c.follower)[0]; return { f: c.follower, from: c.from, first: first ? [first.x, first.y] : null,
      off: c.from && first ? Math.round(Math.hypot(first.x - c.from[0], first.y - c.from[1])) : null }; });
    const good = kept.indexOf('cook') >= 0 && kept.indexOf('blacksmith') >= 0 && res.length === 2 && res.every(q => q.from && q.off != null && q.off <= 80) && !errs.length;
    leg(good, '*** C5 THE CARAVAN PITCHES THE CAMP ***: after the fight each of the camp\'s people starts the camp where he stood in it, his cart\'s first reading there, never off the road',
      'kept ' + JSON.stringify(kept) + '; ' + JSON.stringify(res) + (errs.length ? '; errors ' + errs.slice(0, 2).join(' | ') : ''));
  } catch (e) { leg(false, '*** C5 THE CARAVAN PITCHES THE CAMP ***', 'threw: ' + String(e.message).slice(0, 200)); }
  finally { await d.close(); }
}
(async () => {
  if (PAGE) await page();
  console.log('\nTHE CAMP IS THE CARAVAN: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
