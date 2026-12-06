#!/usr/bin/env node
/* BOHEMIA -- BOSSES FOUR gate, 12/6 (BOSSES THREE's NEXT 1; rules 482, 493(c), 495, 497, 499(h), 510, 512, 527(d)). THE COLD, the ladder's
   23rd (records/BOHEMIA_THE_BOSS_LADDER_v7_8_7_26.md row 23: the last compressor; besting him: chill meat, medicine and culture, which no
   granary can hold). Record: records/BOHEMIA_BOSSES_THE_COLD_12_6_26.md.

     D1  his rows: WORLD TWO's map row (his sign) after THE VAT's; his boss row (his ice house, his verb CHILL with its price, its hours
         and its cap in the row, his reefers, a lair a named prize guards: The Ice Pick); THE COLD ROOM in his place's table, earned by
         CHILL alone, ECONOMY's worth, the lot catalogue's row, its sound; his pictures on disk; his tie in the leaders' web (527(d))
     C1  CHILL's price lives in its row alone: the page carries no typed copy of it (ECONOMY's battery table finds a price by the first
         'cost = V.cost | 0 || n' in the page)
     W1  played for real on the demo upright (the twenty-two before him found by their signs and felled the map's own way): found by
         his sign, fought to LEAVE, his map changed ('REEFERS ARE YOURS' on his card), no page error
     V1  his verb: at his place the phone's band is CHILL; a real tap takes the row's batteries and puts the stash's cut back on ice
         (the cut, six hours left, keeps the row's hours more, never past its cap)
     N1  no power: a day on, the purse emptied, CHILL's own button at his place says NO POWER (the row's own word), and lights again
         when the purse is back
     R1  his ground: a stop on one of his reefers picks FOOD
     B1  his building: the home engine's own locks, read from the bosses beaten, open THE COLD ROOM (and it was shut before him: D1)
     H1  his own body: his row's look is his own model on the fight's sheet (kind boss, own kit), his face on the bosses' strip and in
         PORTRAIT's manifest, and the boss on the walked board wears it
     K1  his hand's person: THE ENGINEER moves in at your place and his place's ONE CAMERA has him on the glass by name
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
console.log('\nTHE COLD (the ladder\'s 23rd; rules 497, 510, 527(d))\n');

const pics = ['icehouse_before_0', 'icehouse_after_0', 'reefer_before_0', 'reefer_after_0', 'coldbox_0'].map(k => 'slices/boss_places/' + k + '.png').concat(['slices/boss_places/hand_chill.png']);
const TIES = J('records/target/bb/leaders.json').bosses.ties;
const D1 = (mapRows, rows, hb) => {
  const mi = mapRows.findIndex(b => b.n === 'THE COLD'), m = mapRows[mi], r = rows.filter(b => b.n === 'THE COLD')[0], u = hb.unlocks && hb.unlocks.coldroom;
  const prize = r && W.filter(w => w.name === r.boss.weapon)[0];
  return !!m && mi > 0 && mapRows[mi - 1].n === 'THE VAT' && m.sign && m.sign.says && !('act' in m) && !!r && !('act' in r) && r.verb && r.verb.id === 'chill'
    && (r.verb.cost | 0) > 0 && (r.verb.hours | 0) > 0 && (r.verb.keep_max_h | 0) >= (r.verb.hours | 0) && r.verb.why && r.verb.why['no batteries'] === 'NO POWER' && r.verb.why['no meat']
    && r.reefers && r.lair && (DATA.verbs_order || []).indexOf('chill') >= 0
    && !!prize && prize.named && prize.named.guarded_by === 'THE COLD'
    && !!u && !u.start && (u.by || []).length === 1 && u.by[0].kind === 'boss' && u.by[0].verb === 'chill' && !!hb.builds.coldroom && !!HW.coldroom && HW.coldroom.from === 'THE COLD'
    && /id: 'coldroom'/.test(LB) && !!HEARD.coldroom && pics.every(p => fs.existsSync(path.join(ROOT, p))) && TIES.filter(t => t.boss === 'THE COLD').length === 1;
};
ok('D1 his rows, THE COLD ROOM earned by CHILL alone, his prize, his building\'s sound, his pictures on disk, his tie in the web', D1(MAP, ROWS, HB), pics.filter(p => !fs.existsSync(path.join(ROOT, p))).join(', ') || 'all there');
const hbOpen = JSON.parse(JSON.stringify(HB)); hbOpen.unlocks.coldroom = { start: true };
ok('P1 planted: THE COLD ROOM open from the start turns D1 red', !D1(MAP, ROWS, hbOpen), 'start: true');

const BJ = fs.readFileSync(path.join(ROOT, 'slices/bohemia_bosses.js'), 'utf8');
const C1 = src => { const b = (src.match(/function chillAll\(V\) \{[\s\S]*?\n  \}/) || [''])[0], a = (src.match(/if \(id === 'chill'\) \{[\s\S]*?\n    \}/) || [''])[0];
  return !!b && !!a && !/V\.cost \| 0 \|\|/.test(b + a) && !/V\.hours \| 0 \|\|/.test(b); };
ok('C1 CHILL\'s price and its hours live in its row alone (no typed copy in the page for the battery table to take)', C1(BJ), 'chillAll and its applies()');
ok('P2 planted: a typed fallback in the compressor turns C1 red',
  !C1(BJ.replace('var cost = V.cost | 0, paid = 0, C = root.BohemiaCarcass;', 'var cost = V.cost | 0 || 2, paid = 0, C = root.BohemiaCarcass;')), '|| 2');

const out = fs.mkdtempSync(path.join(os.tmpdir(), 'thecold-'));
cp.spawnSync('node', [path.join(ROOT, 'tools/bohemia_bosses_the_whole_ladder_11_26_26.js'), 'phone_portrait', out],
  { env: Object.assign({}, process.env, { LADDER_ONLY: 'THE COLD', LADDER_QUICK: 'read', LADDER_AFTER: '1', LADDER_CAM: '1', LADDER_THROTTLE: '1', LADDER_SPEED: '4' }), encoding: 'utf8', timeout: 540000 });
let x = null; try { x = fs.readFileSync(path.join(out, 'ladder.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l)).filter(r => r.n === 'THE COLD' && r.ok)[0]; } catch (e) {}
const W1 = q => !!q && q.ok.S && q.ok.F && q.ok.M && q.ok.E && (Array.isArray(q.errs) ? q.errs.length === 0 : (q.errs | 0) === 0) && /REEFERS ARE YOURS/.test(String(q.cardText || '') + ' ' + JSON.stringify(q.cardLines || []));
ok('W1 played for real: found by his sign, fought to LEAVE, his map changed, his card says the reefers are yours', W1(x),
  x ? JSON.stringify({ ok: x.ok, errs: x.errs, card: (x.cardLines || []).join(' | ') }) : 'not walked');
ok('P3 planted: a walk with no map change turns W1 red', !W1(x && Object.assign({}, x, { ok: Object.assign({}, x.ok, { M: false }) })), 'M false');
const A = x && x.after, V = (ROWS.filter(b => b.n === 'THE COLD')[0] || {}).verb || {};
const V1 = a => !!a && a.verbHere && a.verbHere.id === 'chill' && /button/.test(String(a.tapped)) && !!a.used && a.used.id === 'chill'
  && !!a.chill && a.chill.paid === (V.cost | 0) && a.chill.cuts >= 1 && a.cut0 === 360 && a.cut1 === Math.min((V.keep_max_h | 0) * 60, 360 + (V.hours | 0) * 60);
ok('V1 his verb: the phone\'s band is CHILL at his place, a real tap takes ' + V.cost + ' batteries and the stash\'s cut (six hours left) keeps ' + V.hours + ' hours more', V1(A),
  A ? JSON.stringify({ band: A.verbHere && A.verbHere.button, tapped: A.tapped, chill: A.chill, cut: [A.cut0, A.cut1] }) : 'not walked');
ok('P4 planted: a compressor that kept nothing turns V1 red', !V1(A && Object.assign({}, A, { chill: { paid: 0, cuts: 0 }, cut1: A.cut0 })), 'nothing kept');
const N1 = a => !!a && a.why && typeof a.why === 'object' && a.why.had >= (V.cost | 0) && a.why.empty === 0 && !!a.why.off && a.why.off.id === 'chill' && a.why.off.off
  && a.why.off.button === 'NO POWER' && !!a.why.back && a.why.back.id === 'chill' && !a.why.back.off;
ok('N1 no power: a day on with the purse empty CHILL\'s button says NO POWER, and lights again with the purse back', N1(A), A ? JSON.stringify(A.why) : 'not walked');
ok('P5 planted: a band that said the cooling word with no power (the old way) turns N1 red',
  !N1(A && A.why && Object.assign({}, A, { why: Object.assign({}, A.why, { off: Object.assign({}, A.why.off, { button: 'CHILL TOMORROW' }) }) })), 'CHILL TOMORROW');
const R1 = a => !!a && a.held && a.held.kind === 'reefers' && a.held.marks > 0 && a.stop && a.stop.food > 0;
ok('R1 his ground: a stop on one of his reefers picks FOOD', R1(A), A ? JSON.stringify({ held: A.held, stop: A.stop && { food: A.stop.food } }) : 'not walked');
ok('P6 planted: a tank that gave nothing turns R1 red', !R1(A && Object.assign({}, A, { stop: { food: 0 } })), 'food 0');
const B1 = a => !!a && a.locks && a.locks.coldroom && a.locks.coldroom.open && a.locks.coldroom.by === 'boss';
ok('B1 his building: the home engine opens THE COLD ROOM from the bosses beaten', B1(A), A && A.locks ? JSON.stringify(A.locks.coldroom) : 'not walked');
ok('P7 planted: THE COLD ROOM still shut turns B1 red', !B1(A && Object.assign({}, A, { locks: { coldroom: { open: false } } })), 'shut');
const RIG = J('slices/fight_rig/fight_rig.json'), FACES = J('records/target/portrait/crew/BOHEMIA_CREW_FACES.json').faces;
const H1 = (rows, walked) => { const r = rows.filter(b => b.n === 'THE COLD')[0], lk = r && r.boss.look, L = lk && RIG.looks[lk];
  const strip = (RIG.faces.more || []).filter(m => m.file === 'faces_bosses.webp')[0];
  return !!L && L.kind === 'boss' && L.boss === 'THE COLD' && L.own_kit === true && fs.existsSync(path.join(ROOT, 'slices/fight_rig', L.file))
    && !!strip && strip.order.indexOf(lk) >= 0 && !!FACES[lk] && FACES[lk].boss === true && !!walked && walked.himLook === lk; };
ok('H1 his own body: his row\'s look is his own model (own kit), his face on the bosses\' strip and in the portraits, and the boss on the walked board wears it', H1(ROWS, x),
  x ? 'row ' + (ROWS.filter(b => b.n === 'THE COLD')[0] || {}).boss.look + ', board ' + x.himLook : 'not walked');
ok('P8 planted: a crowd stand-in on his row turns H1 red', !H1(ROWS.map(b => b.n === 'THE COLD' ? Object.assign({}, b, { boss: Object.assign({}, b.boss, { look: 'person_trades_2' }) }) : b), x && Object.assign({}, x, { himLook: 'person_trades_2' })), 'person_trades_2');
/* BOSSES THREE 12/5 (BOSSES TWO's NEXT 3: 'not walked by a gate'): the person his hand names moves in at your place and his place's
   ONE CAMERA (HOME BASE 11/28: its camera bar is gone) has her on the glass (tools/bohemia_bosses_his_camera.js, the next-three gate's own walk, one place) */
const CAM = require(path.join(ROOT, 'tools/bohemia_bosses_his_camera.js')), KC = A && A.cam;
ok('K1 THE ENGINEER, his hand, lives at your place and his place\'s one camera has him on the glass', CAM.personOnCam(KC), KC ? JSON.stringify(KC) : 'not walked');
ok('P9 planted: somebody who does not live there is not on the camera (K1 reads her by name, not anybody)', !!KC && !KC.ghostOn && !CAM.personOnCam(Object.assign({}, KC, { on: KC.ghostOn })), JSON.stringify(KC && KC.ghost));
try { fs.rmSync(out, { recursive: true, force: true }); } catch (e) {}
console.log('\nTHE COLD: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
