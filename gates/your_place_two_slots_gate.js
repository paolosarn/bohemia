#!/usr/bin/env node
/* HIS PLACE: PUT IT ANYWHERE YOU OWN, AND SAY WHY (YOUR PLACE TWO 12/15/26; VAMILY rule 652, ask row 1190; Paolo on his place's MOVE
   with only the back row lit: 'why can't I move the thing I want to like a closer part? Like, what's going on? Like, it's not explained
   to me properly. Like, do I not own the other 8 slots? I don't even like how the slots don't even fill the whole thing.'; the record
   records/BOHEMIA_YOUR_PLACE_TWO_12_15_26.md).
   STATIC:
     S1 every piece his place can hold (each build's, his own buildings', the bosses' prizes', where his people sleep) has its picture on
        ALL TWELVE lots of his one camera, upright and sideways, at the PS1 size, the loading screen's size by night and by day, every
        state (measured before: HIS POT, the roof, the lookout and the tents on the back four only, the middle pieces never in front)
     S2 the screen's rule: twelve lots in YP2_ORDER once each; a thing fits a lot when the lot is HIS and it has the picture
        (homeLookFits, homeFeedPidFits through yp2Is), never by its row; MOVE's line is the words file's pick_spot
     S3 the words (rule 644): look.words pick_spot {thing}, the_thing {name}, pick_build, locked {n}; read by id, filled by homeW
   PLAY (the demo, his late save, his place planted with a garden bed, a water tank and HIS POT, night, real taps on the phone held
   upright; tools/bohemia_your_place_two_shots.js):
     L1 the slots cover his ground: every one of the twelve lots is his or locked, every empty one is drawn (his as survey paint, the
        rest locked with a padlock), and with 4 lots open some ARE locked
     L2 any lot of his takes a building: MOVE on HIS POT (a back-row piece) lights every lot of his but its own, the near row too; the
        build strip on an empty near lot offers a middle or back piece, not greyed
     L3 a built one moves: the pot set on a near lot stands there; MOVE onto the garden bed swaps them; the tank held and carried to an
        empty lot of his stands there
     L4 a locked one says why: a tap on a locked lot gets one line from one of his people with the plan's number in it; MOVE says
        'Pick a spot for his pot.'; the build strip says its line the first time
   PLANTED REDS (every run): S1 on a copy of the manifest with one lot of HIS POT taken out; L1 to L4 played again with the old rule
   (window.__YP2_OFF: no lot locked, a piece on its row and the rows behind, the old 'Where does it go?') and every leg must go red.
   node gates/your_place_two_slots_gate.js [--static] [--no-reds] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, d) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (d != null ? '  [' + String(d).slice(0, 300) + ']' : '')); };
const scr = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8');
const MAN = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/home_settlement/manifest.json'), 'utf8'));
const HB = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/home_base.json'), 'utf8'));

/* ---- S1: every piece on every lot ---- */
const pidsOf = () => { const m = scr.match(/var HF_PIECE = (\{[^\n]*\})\s*,\s*\/\*|var HF_PIECE = ([^\n]*);/); const out = new Set();
  const src = scr.slice(scr.indexOf('var HF_PIECE = '), scr.indexOf('\n', scr.indexOf('prize: { cook:')) + 1);
  for (const x of src.matchAll(/:\s*'([a-z_]+)'/g)) out.add(x[1]);
  ((HB.one_plan && HB.one_plan.tiers && HB.one_plan.tiers.pieces) || ['tents', 'shacks', 'reclaimed']).forEach(p => out.add(p));
  return [...out].filter(p => p !== 'yard' || true); };
const PIDS = pidsOf();
function missing(M) { const out = [], lots = (M.lots || []).map(L => L.n); const DY = M.hi && M.hi.day && M.hi.day.pieces;
  for (const pid of PIDS) { const D = M.pieces[pid]; if (!D) { out.push(pid + ' (no piece)'); continue; }
    for (const st of Object.keys(D.states)) for (const sh of ['tall', 'wide']) for (const n of lots) { const k = '1_' + sh + '_' + n;
      if (!(D.states[st].pics || {})[k]) out.push(pid + ' ' + st + ' ps1 ' + k);
      const H = M.hi && M.hi.pieces && M.hi.pieces[pid]; if (!(H && H.states[st] && H.states[st].pics[k])) out.push(pid + ' ' + st + ' hi ' + k);
      const Y = DY && DY[pid]; if (!(Y && Y.states[st] && Y.states[st].pics[k])) out.push(pid + ' ' + st + ' day ' + k);
      for (const [dir, E] of [['pieces', (D.states[st].pics || {})[k]], [(M.hi && M.hi.pieces_dir) || 'pieces_hi', H && H.states[st] && H.states[st].pics[k]], [(M.hi && M.hi.day && M.hi.day.pieces_dir) || 'pieces_hi_day', Y && Y.states[st] && Y.states[st].pics[k]]])
        if (E) for (const f of E.pictures) if (!fs.existsSync(path.join(ROOT, 'records/target/home_settlement', dir, f))) out.push(pid + ' file ' + dir + '/' + f); } }
  return out; }
const miss = missing(MAN);
ok('S1 every piece his place can hold (' + PIDS.length + ': ' + PIDS.join(' ') + ') has its picture on all 12 lots, upright and sideways, PS1, hi by night and by day, every state', miss.length === 0, miss.length + ' missing: ' + miss.slice(0, 6).join('; '));
{ const C = JSON.parse(JSON.stringify(MAN)); delete C.pieces.kitchen.states.built.pics['1_tall_3']; const m2 = missing(C);
  ok('S1 PLANTED RED: HIS POT without its near-row picture on lot 3 is caught', m2.some(x => /^kitchen built ps1 1_tall_3/.test(x)), m2.slice(0, 2).join('; ')); }

/* ---- S2: the rule in the screen ---- */
{ const m = scr.match(/var YP2_ORDER = \[([^\]]*)\]/), L = m ? m[1].split(',').map(Number) : [];
  ok('S2 YP2_ORDER is the twelve lots once each, the near row first', L.length === 12 && new Set(L).size === 12 && L.every(n => n >= 1 && n <= 12) && L.slice(0, 4).every(n => n <= 4), L.join(','));
  const fitsBody = (nm) => { const i = scr.indexOf('function ' + nm + '('); return i < 0 ? '' : scr.slice(i, scr.indexOf('\n', scr.indexOf('\n', i) + 1)); };
  ok('S2 homeLookFits: a lot of his with its picture (yp2Is), never by its row', /if\(!window\.__YP2_OFF\) return yp2Is\(n\) && \(t\.pid \? homeFeedHasPic/.test(fitsBody('homeLookFits')));
  ok('S2 homeFeedPidFits: a lot of his with its picture (yp2Is)', /if\(!window\.__YP2_OFF\) return yp2Is\(n\) && homeFeedHasPic/.test(fitsBody('homeFeedPidFits')));
  ok('S2 the owned lots: the map\'s open count plus his prizes, burned lots and where they sleep, never fewer than he has things, his pins kept', /function yp2Owned\(\)/.test(scr) && /buildLots\(\) \| 0\) \+ extra/.test(scr) && /grandfathered/.test(scr));
  ok('S2 MOVE says the words file\'s pick_spot (never the old \'Where does it go?\')', /yp2PickLine\(t\)/.test(scr) && /yp2W\(\)\.pick_spot/.test(scr)); }

/* ---- S3: the words ---- */
{ const W = (HB.look && HB.look.words) || {};
  ok('S3 look.words: pick_spot {thing}, the_thing {name}, pick_build, locked {n}; draft', /\{thing\}/.test(W.pick_spot || '') && /\{name\}/.test(W.the_thing || '') && !!W.pick_build && /\{n\}/.test(W.locked || '') && HB.look.draft === true,
    JSON.stringify({ p: W.pick_spot, t: W.the_thing, b: W.pick_build, l: W.locked })); }

if (process.argv.includes('--static')) { console.log('\n' + pass + ' passed, ' + fail + ' failed (static)'); process.exit(fail ? 1 : 0); }

/* ---- PLAY ---- */
function legs(L) { const out = [], all = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], I = L.inside || {};
  const has = (S, id) => { for (const k in (S && S.slots) || {}) if (S.slots[k].id === id) return +k; return null; };
  const occ = Object.keys(I.slots || {}).map(Number), dr = (I.drawn && I.drawn.plots || []).concat(I.drawn && I.drawn.locked || []).concat(occ);
  out.push(['L1 the slots cover his ground: all twelve his or locked, every empty one drawn, some locked at ' + I.lotsOpen + ' open',
    (I.owned || []).length + (I.locked || []).length === 12 && all.every(n => dr.indexOf(n) >= 0) && (I.locked || []).length > 0 && (I.drawn && I.drawn.locked || []).length === (I.locked || []).filter(n => occ.indexOf(n) < 0).length,
    'owned ' + (I.owned || []).join(',') + ' locked ' + (I.locked || []).join(',') + ' drawn ' + JSON.stringify(I.drawn)]);
  const mv = L.move || {}, can = (mv.move && mv.move.can) || [], own = (mv.owned || []).filter(n => n !== L.pot);
  const strip = (L.strip && L.strip.fits) || [], RW = { garden: 'middle', tank: 'middle', shed: 'middle', solar: 'middle', pump: 'middle', kennel: 'middle', roof: 'back', wall: 'front', stall: 'front', memorial: 'front' };
  out.push(['L2 any lot of his takes a building: MOVE on HIS POT lights every lot of his but its own (the near row too); the strip on a near lot offers a middle or back piece',
    L.pot != null && own.length > 0 && own.every(n => can.indexOf(n) >= 0) && can.some(n => n <= 4) && can.every(n => (mv.owned || []).indexOf(n) >= 0) && L.emptyLot != null && L.emptyLot <= 4 && strip.some(x => !/!$/.test(x) && RW[x] && RW[x] !== 'front'),
    'pot on ' + L.pot + ' can ' + can.join(',') + ' strip on ' + L.emptyLot + ': ' + strip.join(',')]);
  const near = L.near, potAt = has(L.moved, 'prize:cook'), sw = L.swapped || {}, sd = L.swapSaid || {};
  const tankTo = L.liftTo, tankAt = has(L.afterLift, 'tank');
  out.push(['L3 a built one moves: HIS POT onto a near lot, onto the garden bed (a swap), the tank held and carried',
    near != null && near <= 4 && potAt === near && !!sd.swap && has(sw, 'prize:cook') === sd.to && has(sw, 'garden') === sd.from && tankTo != null && tankAt === tankTo,
    'near ' + near + ' pot at ' + potAt + '; swap ' + JSON.stringify(sd) + '; tank to ' + tankTo + ' at ' + tankAt]);
  const said = L.lockedSaid || {}, ms = L.moveLockedSaid || {}, n0 = ((require(path.join(ROOT, 'records/target/bb/home_base.json')).plan || {}).grow) || 4;
  out.push(['L4 a locked one says why (one line from one of his, the plan\'s ' + n0 + ' in it), MOVE says pick a spot for his pot, the strip its line the first time',
    /Not ours yet/.test(said.line || '') && new RegExp('\\b' + n0 + '\\b').test(said.line || '') && (L.locked && L.locked.open === 'locked') && /Not ours yet/.test(ms.line || '') && /^Pick a spot for his pot\.$/.test((mv.pick || '')) && /pot/i.test(mv.line || '') && /Pick what we build here/.test((L.strip && L.strip.first && L.strip.first.line) || ''),
    JSON.stringify({ said: said.line, move: mv.pick, moveSaid: mv.line, moveLocked: ms.line, first: L.strip && L.strip.first && L.strip.first.line })]);
  return out; }
(async () => {
  const S = require(path.join(ROOT, 'tools/bohemia_your_place_two_shots.js'));
  const r = await S.run('phone_portrait', { shots: false, verbose: false });
  if (!r.log.opened) ok('PLAY his place opened', false, JSON.stringify(r.log).slice(0, 300));
  else { legs(r.log).forEach(x => ok(x[0], x[1], x[2])); ok('PLAY no page errors', !(r.log.errs || []).length, (r.log.errs || []).join(' | ')); }
  if (!process.argv.includes('--no-reds')) {
    const R = await S.run('phone_portrait', { shots: false, verbose: false, off: true });
    if (!R.log.opened) ok('PLANTED RED: his place opened', false);
    else legs(R.log).forEach(x => ok('PLANTED RED (the old rule) bites: ' + x[0].split(':')[0], !x[1], x[2]));
  }
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
