#!/usr/bin/env node
/* BOHEMIA -- BOSSES THREE gate, 12/5 (BOSSES TWO's NEXT 1; rules 482, 493(c), 495, 497, 499(h), 510, 512). THE VAT, the ladder's 22nd
   (records/BOHEMIA_THE_BOSS_LADDER_v7_8_7_26.md row 22: the surviving bioreactors; besting him: culture protein at volume, it feeds a
   city, and real meat becomes a luxury). Record: records/BOHEMIA_BOSSES_THE_VAT_12_5_26.md.

     D1  his rows: WORLD TWO's map row (his sign) after THE SEED's; his boss row (his hall, his verb CULTURE with its price and its
         food in the row, his feed tanks, a lair a named prize guards: The Last Cleaver); THE VAT in his place's table, earned by
         CULTURE alone, ECONOMY's worth, the lot catalogue's row, its sound; his pictures on disk (his hall and his feed tank before
         and after, the starter, CULTURE's icon)
     C1  CULTURE's price lives in its row alone: the page carries no typed copy of it (BOSSES THREE 12/5: ECONOMY's battery table finds
         the fade's price by the first 'cost = V.cost | 0 || n' in the page, and a typed fallback in CULTURE's batch was taken for the
         fade's and rewritten to 1)
     W1  played for real on the demo upright (the twenty-one before him found by their signs and felled the map's own way): found by
         his sign, fought to LEAVE, his map changed ('FEED TANKS ARE YOURS' on his card), no page error
     V1  his verb: at his place the phone's band is CULTURE, a real tap on it takes the row's batteries and puts the row's FOOD in the wagon
     N1  no power: a day on, the purse emptied, CULTURE's own button at his place says NO POWER (the row's own word), and lights again
         when the purse is back (read through BohemiaBosses.verbBand, the band's own function: the band itself shows another verb that
         works there, if one does, the way it always has)
     R1  his ground: a stop on one of his feed tanks picks FOOD
     B1  his building: the home engine's own locks, read from the bosses beaten, open THE VAT (and it was shut before him: D1)
     H1  his own body: his row's look is his own model on the fight's sheet (kind boss, own kit), his face on the bosses' strip and in
         PORTRAIT's manifest, and the boss on the walked board wears it
     K1  his hand's person: THE TECH moves in at your place and his place's ONE CAMERA (HOME BASE 11/28) has her on the glass by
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
const HEARD = J('slices/vote/his_place_heard/manifest.json').things;
const LB = fs.readFileSync(path.join(ROOT, 'engine/bohemia_lotbuild.js'), 'utf8');
console.log('\nTHE VAT (the ladder\'s 22nd; rules 497, 510)\n');

const pics = ['vathall_before_0', 'vathall_after_0', 'feedtank_before_0', 'feedtank_after_0', 'starter_0'].map(k => 'slices/boss_places/' + k + '.png').concat(['slices/boss_places/hand_culture.png']);
const D1 = (mapRows, rows, hb) => {
  const mi = mapRows.findIndex(b => b.n === 'THE VAT'), m = mapRows[mi], r = rows.filter(b => b.n === 'THE VAT')[0], u = hb.unlocks && hb.unlocks.vat;
  const prize = r && W.filter(w => w.name === r.boss.weapon)[0];
  return !!m && mi > 0 && mapRows[mi - 1].n === 'THE SEED' && m.sign && m.sign.says && !('act' in m) && !!r && !('act' in r) && r.verb && r.verb.id === 'culture'
    && (r.verb.cost | 0) > 0 && (r.verb.food | 0) > 0 && r.verb.why && r.verb.why['no batteries'] === 'NO POWER'
    && r.vats && r.lair && (DATA.verbs_order || []).indexOf('culture') >= 0
    && !!prize && prize.named && prize.named.guarded_by === 'THE VAT'
    && !!u && !u.start && (u.by || []).length === 1 && u.by[0].kind === 'boss' && u.by[0].verb === 'culture' && !!hb.builds.vat && !!HW.vat && HW.vat.from === 'THE VAT'
    && /id: 'vat'/.test(LB) && !!HEARD.vat && pics.every(p => fs.existsSync(path.join(ROOT, p)));
};
ok('D1 his rows, THE VAT earned by CULTURE alone, his prize, his building\'s sound, and his pictures on disk', D1(MAP, ROWS, HB), pics.filter(p => !fs.existsSync(path.join(ROOT, p))).join(', ') || 'all there');
const hbOpen = JSON.parse(JSON.stringify(HB)); hbOpen.unlocks.vat = { start: true };
ok('P1 planted: THE VAT open from the start turns D1 red', !D1(MAP, ROWS, hbOpen), 'start: true');

const BJ = fs.readFileSync(path.join(ROOT, 'slices/bohemia_bosses.js'), 'utf8');
const C1 = src => { const b = (src.match(/function cultureBatch\(V\) \{[\s\S]*?\n  \}/) || [''])[0], a = (src.match(/if \(id === 'culture'\) \{[\s\S]*?\n    \}/) || [''])[0];
  return !!b && !!a && !/V\.cost \| 0 \|\|/.test(b + a) && !/V\.food \| 0 \|\|/.test(b); };
ok('C1 CULTURE\'s price and its food live in its row alone (no typed copy in the page for the battery table to take for the fade\'s)', C1(BJ), 'cultureBatch and its applies()');
ok('P2 planted: a typed fallback in the batch (the bug: the table rewrote it to the fade\'s 1) turns C1 red',
  !C1(BJ.replace('var cost = V.cost | 0, paid = 0;', 'var cost = V.cost | 0 || 3, paid = 0;')), '|| 3');

const out = fs.mkdtempSync(path.join(os.tmpdir(), 'thevat-'));
cp.spawnSync('node', [path.join(ROOT, 'tools/bohemia_bosses_the_whole_ladder_11_26_26.js'), 'phone_portrait', out],
  { env: Object.assign({}, process.env, { LADDER_ONLY: 'THE VAT', LADDER_QUICK: 'read', LADDER_AFTER: '1', LADDER_CAM: '1', LADDER_THROTTLE: '1', LADDER_SPEED: '4' }), encoding: 'utf8', timeout: 540000 });
let x = null; try { x = fs.readFileSync(path.join(out, 'ladder.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l)).filter(r => r.n === 'THE VAT' && r.ok)[0]; } catch (e) {}
const W1 = q => !!q && q.ok.S && q.ok.F && q.ok.M && q.ok.E && (Array.isArray(q.errs) ? q.errs.length === 0 : (q.errs | 0) === 0) && /FEED TANKS ARE YOURS/.test(String(q.cardText || '') + ' ' + JSON.stringify(q.cardLines || []));
ok('W1 played for real: found by his sign, fought to LEAVE, his map changed, his card says the feed tanks are yours', W1(x),
  x ? JSON.stringify({ ok: x.ok, errs: x.errs, card: (x.cardLines || []).join(' | ') }) : 'not walked');
ok('P3 planted: a walk with no map change turns W1 red', !W1(x && Object.assign({}, x, { ok: Object.assign({}, x.ok, { M: false }) })), 'M false');
const A = x && x.after, V = (ROWS.filter(b => b.n === 'THE VAT')[0] || {}).verb || {};
const V1 = a => !!a && a.verbHere && a.verbHere.id === 'culture' && /button/.test(String(a.tapped)) && !!a.used && a.used.id === 'culture'
  && !!a.batch && a.batch.paid === (V.cost | 0) && a.batch.food === (V.food | 0) && a.verbFood >= (V.food | 0);
ok('V1 his verb: the phone\'s band is CULTURE at his place, a real tap takes ' + V.cost + ' batteries and puts ' + V.food + ' FOOD in the wagon', V1(A),
  A ? JSON.stringify({ band: A.verbHere && A.verbHere.button, tapped: A.tapped, batch: A.batch, wagon: A.verbFood }) : 'not walked');
ok('P4 planted: a batch that made nothing turns V1 red', !V1(A && Object.assign({}, A, { batch: { paid: 0, food: 0 } })), 'no batch');
const N1 = a => !!a && a.why && typeof a.why === 'object' && a.why.had >= (V.cost | 0) && a.why.empty === 0 && !!a.why.off && a.why.off.id === 'culture' && a.why.off.off
  && a.why.off.button === 'NO POWER' && !!a.why.back && a.why.back.id === 'culture' && !a.why.back.off;
ok('N1 no power: a day on with the purse empty CULTURE\'s button says NO POWER, and lights again with the purse back', N1(A), A ? JSON.stringify(A.why) : 'not walked');
ok('P5 planted: a band that said the cooling word with no power (the old way) turns N1 red',
  !N1(A && A.why && Object.assign({}, A, { why: Object.assign({}, A.why, { off: Object.assign({}, A.why.off, { button: 'CULTURE TOMORROW' }) }) })), 'CULTURE TOMORROW');
const R1 = a => !!a && a.held && a.held.kind === 'vats' && a.held.marks > 0 && a.stop && a.stop.food > 0;
ok('R1 his ground: a stop on one of his feed tanks picks FOOD', R1(A), A ? JSON.stringify({ held: A.held, stop: A.stop && { food: A.stop.food } }) : 'not walked');
ok('P6 planted: a tank that gave nothing turns R1 red', !R1(A && Object.assign({}, A, { stop: { food: 0 } })), 'food 0');
const B1 = a => !!a && a.locks && a.locks.vat && a.locks.vat.open && a.locks.vat.by === 'boss';
ok('B1 his building: the home engine opens THE VAT from the bosses beaten', B1(A), A && A.locks ? JSON.stringify(A.locks.vat) : 'not walked');
ok('P7 planted: THE VAT still shut turns B1 red', !B1(A && Object.assign({}, A, { locks: { vat: { open: false } } })), 'shut');
const RIG = J('slices/fight_rig/fight_rig.json'), FACES = J('records/target/portrait/crew/BOHEMIA_CREW_FACES.json').faces;
const H1 = (rows, walked) => { const r = rows.filter(b => b.n === 'THE VAT')[0], lk = r && r.boss.look, L = lk && RIG.looks[lk];
  const strip = (RIG.faces.more || []).filter(m => m.file === 'faces_bosses.webp')[0];
  return !!L && L.kind === 'boss' && L.boss === 'THE VAT' && L.own_kit === true && fs.existsSync(path.join(ROOT, 'slices/fight_rig', L.file))
    && !!strip && strip.order.indexOf(lk) >= 0 && !!FACES[lk] && FACES[lk].boss === true && !!walked && walked.himLook === lk; };
ok('H1 his own body: his row\'s look is his own model (own kit), his face on the bosses\' strip and in the portraits, and the boss on the walked board wears it', H1(ROWS, x),
  x ? 'row ' + (ROWS.filter(b => b.n === 'THE VAT')[0] || {}).boss.look + ', board ' + x.himLook : 'not walked');
ok('P8 planted: a crowd stand-in on his row turns H1 red', !H1(ROWS.map(b => b.n === 'THE VAT' ? Object.assign({}, b, { boss: Object.assign({}, b.boss, { look: 'person_trades_2' }) }) : b), x && Object.assign({}, x, { himLook: 'person_trades_2' })), 'person_trades_2');
/* BOSSES THREE 12/5 (BOSSES TWO's NEXT 3: 'not walked by a gate'): the person his hand names moves in at your place and his place's
   ONE CAMERA (HOME BASE 11/28: its camera bar is gone) has her on the glass (tools/bohemia_bosses_his_camera.js, the next-three gate's own walk, one place) */
const CAM = require(path.join(ROOT, 'tools/bohemia_bosses_his_camera.js')), KC = A && A.cam;
ok('K1 THE TECH, his hand, lives at your place and his place\'s one camera has her on the glass', CAM.personOnCam(KC), KC ? JSON.stringify(KC) : 'not walked');
ok('P9 planted: somebody who does not live there is not on the camera (K1 reads her by name, not anybody)', !!KC && !KC.ghostOn && !CAM.personOnCam(Object.assign({}, KC, { on: KC.ghostOn })), JSON.stringify(KC && KC.ghost));
try { fs.rmSync(out, { recursive: true, force: true }); } catch (e) {}
console.log('\nTHE VAT: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
