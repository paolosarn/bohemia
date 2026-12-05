#!/usr/bin/env node
/* BOHEMIA -- BOSSES TWO gate, 12/4 (the 11/29 record's NEXT 2; rules 482, 493(c), 495, 497, 499(h), 510). THE SEED, the ladder's 21st
   (records/BOHEMIA_THE_BOSS_LADDER_v7_8_7_26.md row 21: what was saved from before; besting him: save seed, so a harvest repeats without
   you finding one). Record: records/BOHEMIA_BOSSES_THE_SEED_12_4_26.md.

     D1  his rows: WORLD TWO's map row (his sign) after THE SOIL's; his boss row (his place, his verb SEED, his seed beds, a lair a
         named prize guards: The Pruning Hook); THE SEED STORE in his place's table, earned by SEED alone, its cost and give, ECONOMY's
         worth, the lot catalogue's row; his pictures on disk (his library and his bed before and after, the plot's sprouts, SEED's icon)
     M1  every verb's mark has its own picture: each boss row's verb names a place_after that boss_places.json holds (BOSSES TWO 12/4:
         the map's marks were a list typed by hand and SOW was never on it, so every SOW drew THE FILTER's water)
     W1  played for real on the demo upright (the twenty before him found by their signs and felled the map's own way): found by his
         sign, fought to LEAVE, his map changed ('SEED BEDS ARE YOURS' on his card), no page error
     V1  his verb: at his place the phone's band is SEED, a real tap on it plants a plot
     Y1  the plot pays: a day on the map's own clock and the plots put FOOD in the wagon with no stop and no tap
     R1  his ground: a stop on one of his seed beds picks FOOD
     B1  his building: the home engine's own locks, read from the bosses beaten, open THE SEED STORE (and it was shut before him: D1)
     H1  his own body: his row's look is his own model on the fight's sheet (kind boss, own kit), his face on the bosses' strip and in
         PORTRAIT's manifest, and the boss on the walked board wears it
     K1  his hand's person: THE LIBRARIAN moves in at your place and his place's ONE CAMERA (HOME BASE 11/28) has her on the glass by
         name (BOSSES THREE 12/5, BOSSES TWO's NEXT 3; tools/bohemia_bosses_his_camera.js, the next-three gate's own walk, one place)
   Planted fails for each. One phone, under ten minutes, in the foreground. */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const MAP = J('records/target/bb/boss_map.json').bosses, DATA = J('records/target/bb/boss_act_one.json'), ROWS = DATA.bosses;
const HB = J('records/target/bb/home_base.json'), HW = J('records/target/bb/home_worth.json').earned.value, W = J('records/target/bb/weapons.json').rows;
const PICS = J('slices/boss_places/boss_places.json').pictures;
const LB = fs.readFileSync(path.join(ROOT, 'engine/bohemia_lotbuild.js'), 'utf8');
console.log('\nTHE SEED (the ladder\'s 21st; rules 497, 510)\n');

const pics = ['seedlibrary_before_0', 'seedlibrary_after_0', 'seedbed_before_0', 'seedbed_after_0', 'sprouts_0'].map(k => 'slices/boss_places/' + k + '.png').concat(['slices/boss_places/hand_seed.png']);
const D1 = (mapRows, rows, hb) => {
  const mi = mapRows.findIndex(b => b.n === 'THE SEED'), m = mapRows[mi], r = rows.filter(b => b.n === 'THE SEED')[0], u = hb.unlocks && hb.unlocks.seedstore;
  const prize = r && W.filter(w => w.name === r.boss.weapon)[0];
  return !!m && mi > 0 && mapRows[mi - 1].n === 'THE SOIL' && m.sign && m.sign.says && !('act' in m) && !!r && !('act' in r) && r.verb && r.verb.id === 'seed'
    && r.beds && r.lair && (DATA.verbs_order || []).indexOf('seed') >= 0
    && !!prize && prize.named && prize.named.guarded_by === 'THE SEED'
    && !!u && !u.start && (u.by || []).length === 1 && u.by[0].kind === 'boss' && u.by[0].verb === 'seed' && !!hb.builds.seedstore && !!HW.seedstore && HW.seedstore.from === 'THE SEED'
    && /id: 'seedstore'/.test(LB) && pics.every(p => fs.existsSync(path.join(ROOT, p)));
};
ok('D1 his rows, THE SEED STORE earned by SEED alone, his prize, and his pictures on disk', D1(MAP, ROWS, HB), pics.filter(p => !fs.existsSync(path.join(ROOT, p))).join(', ') || 'all there');
const hbOpen = JSON.parse(JSON.stringify(HB)); hbOpen.unlocks.seedstore = { start: true };
ok('P1 planted: THE SEED STORE open from the start turns D1 red', !D1(MAP, ROWS, hbOpen), 'start: true');

const M1 = rows => rows.filter(b => b.verb).every(b => !!b.verb.place_after && !!PICS[b.verb.place_after]);
ok('M1 every verb\'s mark has its own picture (its row\'s place_after, on disk in boss_places.json)', M1(ROWS),
  ROWS.filter(b => b.verb && !(b.verb.place_after && PICS[b.verb.place_after])).map(b => b.verb.id).join(', ') || ROWS.filter(b => b.verb).length + ' verbs');
ok('P2 planted: SOW with no place_after (the bug: it drew THE FILTER\'s water) turns M1 red',
  !M1(ROWS.map(b => b.verb && b.verb.id === 'sow' ? Object.assign({}, b, { verb: Object.assign({}, b.verb, { place_after: null }) }) : b)), 'sow');
const BJ = fs.readFileSync(path.join(ROOT, 'slices/bohemia_bosses.js'), 'utf8');
ok('M2 the map draws a mark from its row, never from a list typed in the page', /function propOf\(id\)/.test(BJ) && !/var PROP = \{/.test(BJ), 'propOf');

const out = fs.mkdtempSync(path.join(os.tmpdir(), 'theseed-'));
cp.spawnSync('node', [path.join(ROOT, 'tools/bohemia_bosses_the_whole_ladder_11_26_26.js'), 'phone_portrait', out],
  { env: Object.assign({}, process.env, { LADDER_ONLY: 'THE SEED', LADDER_QUICK: 'read', LADDER_AFTER: '1', LADDER_CAM: '1', LADDER_THROTTLE: '1', LADDER_SPEED: '4' }), encoding: 'utf8', timeout: 540000 });
let x = null; try { x = fs.readFileSync(path.join(out, 'ladder.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l)).filter(r => r.n === 'THE SEED' && r.ok)[0]; } catch (e) {}
const W1 = q => !!q && q.ok.S && q.ok.F && q.ok.M && q.ok.E && (Array.isArray(q.errs) ? q.errs.length === 0 : (q.errs | 0) === 0) && /SEED BEDS ARE YOURS/.test(String(q.cardText || '') + ' ' + JSON.stringify(q.cardLines || []));
ok('W1 played for real: found by his sign, fought to LEAVE, his map changed, his card says the seed beds are yours', W1(x),
  x ? JSON.stringify({ ok: x.ok, errs: x.errs, card: (x.cardLines || []).join(' | ') }) : 'not walked');
ok('P3 planted: a walk with no map change turns W1 red', !W1(x && Object.assign({}, x, { ok: Object.assign({}, x.ok, { M: false }) })), 'M false');
const A = x && x.after;
const V1 = a => !!a && a.verbHere && a.verbHere.id === 'seed' && /button/.test(String(a.tapped)) && !!a.used && a.used.id === 'seed' && !!a.plots && a.plots.n >= 1;
ok('V1 his verb: the phone\'s band is SEED at his place, a real tap on it plants a plot', V1(A), A ? JSON.stringify({ band: A.verbHere && A.verbHere.button, tapped: A.tapped, plots: A.plots }) : 'not walked');
ok('P4 planted: a tap that planted nothing turns V1 red', !V1(A && Object.assign({}, A, { plots: { n: 0 } })), 'no plot');
const Y1 = a => !!a && a.daily && a.daily.paid && a.daily.paid.got > 0 && a.daily.paid.plots >= 1;
ok('Y1 the plot pays: a day on the map\'s own clock and the plots put FOOD in the wagon, no stop, no tap', Y1(A), A ? JSON.stringify(A.daily) : 'not walked');
ok('P5 planted: a day that paid nothing turns Y1 red', !Y1(A && Object.assign({}, A, { daily: { paid: { got: 0, plots: 1 } } })), 'got 0');
const R1 = a => !!a && a.held && a.held.marks > 0 && a.stop && a.stop.food > 0;
ok('R1 his ground: a stop on one of his seed beds picks FOOD', R1(A), A ? JSON.stringify({ held: A.held, stop: A.stop && { food: A.stop.food } }) : 'not walked');
ok('P6 planted: a bed that gave nothing turns R1 red', !R1(A && Object.assign({}, A, { stop: { food: 0 } })), 'food 0');
const B1 = a => !!a && a.locks && a.locks.seedstore && a.locks.seedstore.open && a.locks.seedstore.by === 'boss';
ok('B1 his building: the home engine opens THE SEED STORE from the bosses beaten', B1(A), A && A.locks ? JSON.stringify(A.locks.seedstore) : 'not walked');
ok('P7 planted: THE SEED STORE still shut turns B1 red', !B1(A && Object.assign({}, A, { locks: { seedstore: { open: false } } })), 'shut');
const RIG = J('slices/fight_rig/fight_rig.json'), FACES = J('records/target/portrait/crew/BOHEMIA_CREW_FACES.json').faces;
const H1 = (rows, walked) => { const r = rows.filter(b => b.n === 'THE SEED')[0], lk = r && r.boss.look, L = lk && RIG.looks[lk];
  const strip = (RIG.faces.more || []).filter(m => m.file === 'faces_bosses.webp')[0];
  return !!L && L.kind === 'boss' && L.boss === 'THE SEED' && L.own_kit === true && fs.existsSync(path.join(ROOT, 'slices/fight_rig', L.file))
    && !!strip && strip.order.indexOf(lk) >= 0 && !!FACES[lk] && FACES[lk].boss === true && !!walked && walked.himLook === lk; };
ok('H1 his own body: his row\'s look is his own model (own kit), his face on the bosses\' strip and in the portraits, and the boss on the walked board wears it', H1(ROWS, x),
  x ? 'row ' + (ROWS.filter(b => b.n === 'THE SEED')[0] || {}).boss.look + ', board ' + x.himLook : 'not walked');
ok('P8 planted: a crowd stand-in on his row turns H1 red', !H1(ROWS.map(b => b.n === 'THE SEED' ? Object.assign({}, b, { boss: Object.assign({}, b.boss, { look: 'person_trades_2' }) }) : b), x && Object.assign({}, x, { himLook: 'person_trades_2' })), 'person_trades_2');
/* BOSSES THREE 12/5 (BOSSES TWO's NEXT 3: 'not walked by a gate'): the person his hand names moves in at your place and his place's
   ONE CAMERA (HOME BASE 11/28: its camera bar is gone) has her on the glass (tools/bohemia_bosses_his_camera.js, the next-three gate's own walk, one place) */
const CAM = require(path.join(ROOT, 'tools/bohemia_bosses_his_camera.js')), KC = A && A.cam;
ok('K1 THE LIBRARIAN, his hand, lives at your place and his place\'s one camera has her on the glass', CAM.personOnCam(KC), KC ? JSON.stringify(KC) : 'not walked');
ok('P9 planted: somebody who does not live there is not on the camera (K1 reads her by name, not anybody)', !!KC && !KC.ghostOn && !CAM.personOnCam(Object.assign({}, KC, { on: KC.ghostOn })), JSON.stringify(KC && KC.ghost));
try { fs.rmSync(out, { recursive: true, force: true }); } catch (e) {}
console.log('\nTHE SEED: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
