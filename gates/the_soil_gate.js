#!/usr/bin/env node
/* BOHEMIA -- BOSSES gate, 11/29, the routine 'BOSSES: 19 and up, each a building' (rules 482, 493, 495, 497: 'bosses 19 and up toward
   the 60, each found by a sign, each handing a verb, and each beaten boss opening his building at his place'). THE SOIL, the ladder's
   20th (rule 510, 12/4: ONE ACT; the ladder is one ladder). Records: records/BOHEMIA_BOSSES_THE_SOIL_11_29_26.md,
   records/BOHEMIA_BOSSES_THE_SOIL_HIS_OWN_BODY_12_4_26.md.

     D1  his rows: WORLD TWO's map row (his sign) after THE MIDWIFE's; his boss row (his place, his verb SOW, his fairways, a
         lair a named prize guards); YOUR FIELDS in his place's table, earned by SOW alone, its cost and give, ECONOMY's worth, the lot
         catalogue's row; his pictures on disk (his clubhouse and his fairway before and after, the seed tray, SOW's icon)
     W1  played for real on the demo upright (the nineteen before him found by their signs and felled the map's own way): found by his
         sign, fought to LEAVE, his map changed ('HIS GREENS ARE EVERYBODY\'S FIELDS' on his card), no page error
     V1  RE-AIMED 12/12 (BOSSES SEVEN, VAMILY rule 568(b)): his help is AT YOUR PLACE: THE GREENKEEPER lives there and says it; a morning
         away from it puts by his row's food, no button
     N1  no SOW button anywhere: no boss band on the phone, no verb on the bosses' API
     R1  RE-AIMED 12/12 (568(b)): a stop on one of his fairways picks nothing
     B1  his building: the home engine's own locks, read from the bosses beaten, open YOUR FIELDS (and it was shut before him: D1)
     H1  HIS OWN BODY (12/4): his row's look is his own model on the fight's sheet (kind 'boss', own_kit, his pieces), his face on the
         bosses' strip and in PORTRAIT's manifest, and in the walked fight the boss on the board wears it (never a crowd stand-in)
     K1  his hand's person: THE GREENKEEPER moves in at your place and his place's ONE CAMERA (HOME BASE 11/28) has her on the glass by
         name (BOSSES THREE 12/5, BOSSES TWO's NEXT 3; tools/bohemia_bosses_his_camera.js, the next-three gate's own walk, one place)
   Planted fails for each. One phone, under ten minutes, in the foreground. */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const MAP = J('records/target/bb/boss_map.json').bosses, ROWS = J('records/target/bb/boss_act_one.json').bosses;
const HB = J('records/target/bb/home_base.json'), HW = J('records/target/bb/home_worth.json').earned.value, W = J('records/target/bb/weapons.json').rows;
const LB = fs.readFileSync(path.join(ROOT, 'engine/bohemia_lotbuild.js'), 'utf8');
console.log('\nTHE SOIL (the ladder\'s 20th; rules 497, 510)\n');

const pics = ['clubhouse_before_0', 'clubhouse_after_0', 'fairway_before_0', 'fairway_after_0', 'seedtray_0'].map(k => 'slices/boss_places/' + k + '.png').concat(['slices/boss_places/hand_sow.png']);
const D1 = (mapRows, rows, hb) => {
  const mi = mapRows.findIndex(b => b.n === 'THE SOIL'), m = mapRows[mi], r = rows.filter(b => b.n === 'THE SOIL')[0], u = hb.unlocks && hb.unlocks.field;
  const prize = r && W.filter(w => w.name === r.boss.weapon)[0];
  return !!m && mi > 0 && mapRows[mi - 1].n === 'THE MIDWIFE' && m.sign && m.sign.says && !!r && r.verb && r.verb.id === 'sow' && r.fairways && r.lair
    && !!prize && prize.named && prize.named.guarded_by === 'THE SOIL'
    && !!u && !u.start && (u.by || []).length === 1 && u.by[0].kind === 'boss' && u.by[0].verb === 'sow' && !!hb.builds.field && !!HW.field && HW.field.from === 'THE SOIL'
    && /id: 'field'/.test(LB) && pics.every(p => fs.existsSync(path.join(ROOT, p)));
};
ok('D1 his rows, YOUR FIELDS earned by SOW alone, and his pictures on disk', D1(MAP, ROWS, HB), pics.filter(p => !fs.existsSync(path.join(ROOT, p))).join(', ') || 'all there');
const hbOpen = JSON.parse(JSON.stringify(HB)); hbOpen.unlocks.field = { start: true };
ok('P1 planted: YOUR FIELDS open from the start turns D1 red', !D1(MAP, ROWS, hbOpen), 'start: true');

const out = fs.mkdtempSync(path.join(os.tmpdir(), 'thesoil-'));
cp.spawnSync('node', [path.join(ROOT, 'tools/bohemia_bosses_the_whole_ladder_11_26_26.js'), 'phone_portrait', out],
  { env: Object.assign({}, process.env, { LADDER_ONLY: 'THE SOIL', LADDER_QUICK: 'read', LADDER_AFTER: '1', LADDER_CAM: '1', LADDER_THROTTLE: '1', LADDER_SPEED: '4' }), encoding: 'utf8', timeout: 540000 });
let x = null; try { x = fs.readFileSync(path.join(out, 'ladder.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l)).filter(r => r.n === 'THE SOIL' && r.ok)[0]; } catch (e) {}
const W1 = q => !!q && q.ok.S && q.ok.F && q.ok.M && q.ok.E && (Array.isArray(q.errs) ? q.errs.length === 0 : (q.errs | 0) === 0) && /GREENS ARE EVERYBODY'S FIELDS/.test(String(q.cardText || '') + ' ' + JSON.stringify(q.cardLines || []));
ok('W1 played for real: found by his sign, fought to LEAVE, his map changed, his card says his greens are everybody\'s fields', W1(x),
  x ? JSON.stringify({ ok: x.ok, errs: x.errs, card: (x.cardLines || []).join(' | ') }) : 'not walked');
ok('P2 planted: a walk with no map change turns W1 red', !W1(x && Object.assign({}, x, { ok: Object.assign({}, x.ok, { M: false }) })), 'M false');
const A = x && x.after, ROW = ROWS.filter(b => b.n === 'THE SOIL')[0] || {};
/* RE-AIMED 12/12 (BOSSES SEVEN, VAMILY rule 568(b): 'when we kill bosses, I don't want their little bullshit action trophy... on my phone'):
   his help is AT YOUR PLACE, by itself (tools/bohemia_bosses_at_home_legs.js, the late bosses' one reading) */
const AH = require(path.join(ROOT, 'tools/bohemia_bosses_at_home_legs.js'));
const V1 = a => AH.standsThere(a, ROW) && AH.dayPaid(a, ROW);
ok('V1 at your place: THE GREENKEEPER lives there and says it; a morning away from it puts by ' + JSON.stringify((ROW.verb && ROW.verb.home && ROW.verb.home.day) || {}) + ', no button', V1(A),
  A ? JSON.stringify({ does: A.home0 && A.home0.does, says: A.says, morning: A.morning && A.morning.last && A.morning.last.gave, wagon: A.morning && A.morning.food }) : 'not walked');
ok('P4 planted: a morning that paid nothing turns V1 red', !V1(A && Object.assign({}, A, { morning: { last: { gave: {} }, food: 0 } })), 'nothing put by');
ok('N1 no boss button anywhere: no band on the phone, no verb on the bosses\' API', AH.noBand(A), A ? JSON.stringify({ band: A.band, api: A.api }) : 'not walked');
ok('P5 planted: the band back on the phone turns N1 red', !AH.noBand(A && Object.assign({}, A, { band: { vb: true, band: true } })), 'a .vb');
ok('R1 his ground: a stop on one of his fairways picks nothing (his help is at your place)', AH.stopNothing(A), A ? JSON.stringify({ held: A.held, stop: A.stop && { food: A.stop.food } }) : 'not walked');
ok('P6 planted: a stop that gave food turns R1 red', !AH.stopNothing(A && Object.assign({}, A, { stop: { food: 2 } })), 'food 2');
const B1 = a => !!a && a.locks && a.locks.field && a.locks.field.open && a.locks.field.by === 'boss';
ok('B1 his building: the home engine opens YOUR FIELDS from the bosses beaten', B1(A), A && A.locks ? JSON.stringify(A.locks.field) : 'not walked');
ok('P5 planted: FIELDS still shut turns B1 red', !B1(A && Object.assign({}, A, { locks: { field: { open: false } } })), 'shut');
const RIG = J('slices/fight_rig/fight_rig.json'), FACES = J('records/target/portrait/crew/BOHEMIA_CREW_FACES.json').faces;
const H1 = (rows, walked) => { const r = rows.filter(b => b.n === 'THE SOIL')[0], lk = r && r.boss.look, L = lk && RIG.looks[lk];
  const strip = (RIG.faces.more || []).filter(m => m.file === 'faces_bosses.webp')[0];
  return !!L && L.kind === 'boss' && L.boss === 'THE SOIL' && L.own_kit === true && fs.existsSync(path.join(ROOT, 'slices/fight_rig', L.file))
    && !!strip && strip.order.indexOf(lk) >= 0 && !!FACES[lk] && FACES[lk].boss === true && !!walked && walked.himLook === lk; };
ok('H1 his own body: his row\'s look is his own model (own kit), his face on the bosses\' strip and in the portraits, and the boss on the walked board wears it', H1(ROWS, x),
  x ? 'row ' + (ROWS.filter(b => b.n === 'THE SOIL')[0] || {}).boss.look + ', board ' + x.himLook : 'not walked');
ok('P6 planted: a crowd stand-in on his row (person_trades_1) turns H1 red', !H1(ROWS.map(b => b.n === 'THE SOIL' ? Object.assign({}, b, { boss: Object.assign({}, b.boss, { look: 'person_trades_1' }) }) : b), x && Object.assign({}, x, { himLook: 'person_trades_1' })), 'person_trades_1');
/* BOSSES THREE 12/5 (BOSSES TWO's NEXT 3: 'not walked by a gate'): the person his hand names moves in at your place and his place's
   ONE CAMERA (HOME BASE 11/28: its camera bar is gone) has her on the glass (tools/bohemia_bosses_his_camera.js, the next-three gate's own walk, one place) */
const CAM = require(path.join(ROOT, 'tools/bohemia_bosses_his_camera.js')), KC = A && A.cam;
ok('K1 THE GREENKEEPER, his hand, lives at your place and his place\'s one camera has her on the glass', CAM.personOnCam(KC), KC ? JSON.stringify(KC) : 'not walked');
ok('P7 planted: somebody who does not live there is not on the camera (K1 reads her by name, not anybody)', !!KC && !KC.ghostOn && !CAM.personOnCam(Object.assign({}, KC, { on: KC.ghostOn })), JSON.stringify(KC && KC.ghost));
try { fs.rmSync(out, { recursive: true, force: true }); } catch (e) {}
console.log('\nTHE SOIL: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
