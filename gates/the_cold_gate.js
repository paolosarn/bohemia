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
         his sign, fought to LEAVE, his map changed ('HIS REEFERS ARE OPEN TO EVERYBODY' on his card), no page error
     V1  RE-AIMED 12/12 (BOSSES SEVEN, VAMILY rule 568(b): 'I don't want their little bullshit action trophy... on my phone'): his help
         is AT YOUR PLACE: THE ENGINEER lives there and says what he does; a day resting there puts the stash's cut back on ice (six
         hours left, it keeps the row's hours more, never past its cap), no price, no button
     N1  RE-AIMED 12/12 (568(b)): no CHILL button anywhere: the phone has no boss band and the bosses' API no verb (the old NO POWER
         band is gone with it)
     R1  RE-AIMED 12/12 (568(b)): a stop on one of his reefers picks nothing (what he held is everybody's; his help is at your place)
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
    && !!r.verb.home && !!r.verb.home.rest && !!r.verb.home.rest.chill && (r.verb.home.rest.chill.hours | 0) > 0 && (r.verb.home.rest.chill.cap | 0) >= (r.verb.home.rest.chill.hours | 0) && !('why' in r.verb) && !('cost' in r.verb)
    && r.reefers && r.lair
    && !!prize && prize.named && prize.named.guarded_by === 'THE COLD'
    && !!u && !u.start && (u.by || []).length === 1 && u.by[0].kind === 'boss' && u.by[0].verb === 'chill' && !!hb.builds.coldroom && !!HW.coldroom && HW.coldroom.from === 'THE COLD'
    && /id: 'coldroom'/.test(LB) && !!HEARD.coldroom && pics.every(p => fs.existsSync(path.join(ROOT, p))) && TIES.filter(t => t.boss === 'THE COLD').length === 1;
};
ok('D1 his rows, THE COLD ROOM earned by CHILL alone, his prize, his building\'s sound, his pictures on disk, his tie in the web', D1(MAP, ROWS, HB), pics.filter(p => !fs.existsSync(path.join(ROOT, p))).join(', ') || 'all there');
const hbOpen = JSON.parse(JSON.stringify(HB)); hbOpen.unlocks.coldroom = { start: true };
ok('P1 planted: THE COLD ROOM open from the start turns D1 red', !D1(MAP, ROWS, hbOpen), 'start: true');

const BJ = fs.readFileSync(path.join(ROOT, 'slices/bohemia_bosses.js'), 'utf8');
/* RE-AIMED 12/12 (BOSSES SEVEN, rule 568(b)): the compressor at your place takes no price, and its hours live in the row alone */
const C1 = src => { const b = (src.match(/function chillAll\(V\) \{[\s\S]*?\n  \}/) || [''])[0];
  return !!b && !/BohemiaPurse\.debit/.test(b) && !/V\.hours \| 0 \|\| \d/.test(b) && !/function applies\(/.test(src); };
ok('C1 THE ENGINEER\'s compressor at your place takes no price and its hours live in its row alone (no typed copy in the page)', C1(BJ), 'chillAll');
ok('P2 planted: a price back on the compressor turns C1 red',
  !C1(BJ.replace("var C = root.BohemiaCarcass; if (!V || !(V.hours > 0)", "BohemiaPurse.debit(purseGet(), 'electricity', 2, 'the compressor', 'x', 0); var C = root.BohemiaCarcass; if (!V || !(V.hours > 0)")), 'a debit');

const out = fs.mkdtempSync(path.join(os.tmpdir(), 'thecold-'));
cp.spawnSync('node', [path.join(ROOT, 'tools/bohemia_bosses_the_whole_ladder_11_26_26.js'), 'phone_portrait', out],
  { env: Object.assign({}, process.env, { LADDER_ONLY: 'THE COLD', LADDER_QUICK: 'read', LADDER_AFTER: '1', LADDER_CAM: '1', LADDER_THROTTLE: '1', LADDER_SPEED: '4' }), encoding: 'utf8', timeout: 540000 });
let x = null; try { x = fs.readFileSync(path.join(out, 'ladder.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l)).filter(r => r.n === 'THE COLD' && r.ok)[0]; } catch (e) {}
const W1 = q => !!q && q.ok.S && q.ok.F && q.ok.M && q.ok.E && (Array.isArray(q.errs) ? q.errs.length === 0 : (q.errs | 0) === 0) && /REEFERS ARE OPEN TO EVERYBODY/.test(String(q.cardText || '') + ' ' + JSON.stringify(q.cardLines || []));
ok('W1 played for real: found by his sign, fought to LEAVE, his map changed, his card says his reefers are open to everybody', W1(x),
  x ? JSON.stringify({ ok: x.ok, errs: x.errs, card: (x.cardLines || []).join(' | ') }) : 'not walked');
ok('P3 planted: a walk with no map change turns W1 red', !W1(x && Object.assign({}, x, { ok: Object.assign({}, x.ok, { M: false }) })), 'M false');
const A = x && x.after, ROW = ROWS.filter(b => b.n === 'THE COLD')[0] || {}, V = (ROW.verb && ROW.verb.home && ROW.verb.home.rest && ROW.verb.home.rest.chill) || {};
const AH = require(path.join(ROOT, 'tools/bohemia_bosses_at_home_legs.js'));
const V1 = a => !!a && AH.standsThere(a, ROW) && !!a.rest && !!a.rest.rest && (a.rest.rest.did || []).some(d => d.verb === 'chill' && d.cuts >= 1)
  && a.cut0 === 360 && a.cut1 === Math.min((V.cap | 0) * 60, 360 + (V.hours | 0) * 60);
ok('V1 at your place: THE ENGINEER lives there and says it; a day resting there puts the stash\'s cut (six hours left) back on ice, ' + V.hours + ' hours more, no price, no button', V1(A),
  A ? JSON.stringify({ does: A.home0 && A.home0.does, says: A.says, rest: A.rest && A.rest.rest, cut: [A.cut0, A.cut1] }) : 'not walked');
ok('P4 planted: a compressor that kept nothing turns V1 red', !V1(A && Object.assign({}, A, { cut1: A.cut0 })), 'nothing kept');
ok('N1 no CHILL button anywhere: no boss band on the phone, no verb on the bosses\' API', AH.noBand(A), A ? JSON.stringify({ band: A.band, api: A.api }) : 'not walked');
ok('P5 planted: the band back on the phone turns N1 red', !AH.noBand(A && Object.assign({}, A, { band: { vb: true, band: true } })), 'a .vb');
ok('R1 his ground: a stop on one of his reefers picks nothing (his help is at your place)', AH.stopNothing(A), A ? JSON.stringify({ held: A.held, stop: A.stop && { food: A.stop.food } }) : 'not walked');
ok('P6 planted: a reefer that gave food turns R1 red', !AH.stopNothing(A && Object.assign({}, A, { stop: { food: 2 } })), 'food 2');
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
