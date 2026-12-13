#!/usr/bin/env node
/* BOHEMIA -- BOSSES gate, 11/26, rule 482 (Paolo 11/26: 'More cooking up cleaning up improving things we're already doing'; the
   coordinator's routine: 'make the first three he meets feel like bosses: the sign that leads to him, his entrance, his look, his fight's
   moment, what changes on the map when he falls'; 11/27: 'now bosses four to six the same way'). THE POT, THE TAP, THE FILTER, THE BURN,
   THE SURVEYOR and THE CLIMB, each played for real in one new game on the demo
   upright (tools/bohemia_bosses_the_whole_ladder_11_26_26.js, LADDER_ONLY the three, the CPU unslowed), and read from what it saw:

     L1  the sign leads to him: the first time his sign is read the camera goes to his place, holds, comes back (go > hold > back), and
         only then is the card read out (__THE_SIGN_LEADS_TO_HIM__, slices/bohemia_bosses.js)
     E1  his entrance: the tape's lower third with HIS name and HIS title from his row, played once the fight is the thing on top
         (slices/bohemia_boss_entrance.js; measured 11/26: it had played unseen behind the map's zoom down)
     P1  his look: his name rides over his head on the glass
     M1  his moment: once, at half his blood, his own tip from his card; then his fall: struck through, DOWN, the tape stopped
     N1  nothing of it takes a tap (its layer is pointer-events none)
     W1  and he is still found by his sign, fought to LEAVE, and his map changes (the walk's S, F, M, E)
   STRAPPED (11/27): a boss whose row names a gun and whose kind shoots fights with that gun (THE MACHINIST's Pipe Shotgun, THE LENS's
   Night-Sight AR, ARMORY 3's numbers unchanged).
   node gates/the_boss_arrives_gate.js "THE POT,THE TAP,THE FILTER" (the default); the fights on AUTO at the fight's own 4x. Planted
   fails for each. One phone, under ten minutes a part. */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const ROWS = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/boss_act_one.json'), 'utf8')).bosses;
/* which bosses (argv, comma separated): one suite row per three, each under the suite's ten minutes (11/27: gates run in the foreground with a timeout) */
const THREE = (process.argv[2] || 'THE POT,THE TAP,THE FILTER').split(',').map(s => s.trim()).filter(Boolean);
console.log('\nTHE BOSS ARRIVES (rule 482): ' + THREE.join(', ') + ', played for real on the demo upright\n');
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'bossarrives-'));
const r = cp.spawnSync('node', [path.join(ROOT, 'tools/bohemia_bosses_the_whole_ladder_11_26_26.js'), 'phone_portrait', out],
  { env: Object.assign({}, process.env, { LADDER_ONLY: THREE.join(','), LADDER_THROTTLE: '1', LADDER_SPEED: '4' }), encoding: 'utf8', timeout: 560000 });
let got = [];
try { got = fs.readFileSync(path.join(out, 'ladder.jsonl'), 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l)).filter(x => THREE.indexOf(x.n) >= 0 && x.ok); } catch (e) {}
const L1 = (x) => x && x.leadCam === 'go>hold>back';
const E1 = (x, row) => x && x.entrance && x.entrance.entrance && x.entrance.entrance.name === row.boss.name && x.entrance.entrance.title === row.boss.title;
/* RE-AIMED 12/13 by FIGHT SCREEN SEVENTEEN (VAMILY rule 605(i)(k), HUNT ONE #18; newest wins over rule 482's 'his name over his head'):
   nothing is written over the board any more; his name, title and tip are on his card before the fight. P1 now holds that NOTHING of his
   rides over his head and no name card stands on the board (the entrance is the tape's tear, recorded with his name and title, E1) */
const P1 = (x) => !!x && !!x.entrance && !x.entrance.plate && !!x.cardSeen && x.cardSeen.card === false;
/* his moment shows at half; a man killed (or run off) from above half in one blow has none, and says so (f). His fall is owed whenever the
   fight ends won, by AUTO or by the walk's checker (which ends a fight AUTO lost as won so the ladder goes on); a fight truly lost (no
   checker) shows no fall */
const M1 = (x, row) => { const E = x && x.entranceEnd; if (!x || !E) return false;
  const won = x.auto === 'won' || !!x.checker;
  if (!won) return !E.fall;
  if (!E.fall || E.fall.name !== row.boss.name) return false;
  return E.moment ? E.moment.tip === row.tip && /^entrance>moment>fall$/.test(x.shown || '') : x.shown === 'entrance>fall' && E.f > 0.5; };
const N1 = (x) => x && x.layer && x.layer.pe === 'none';
const W1 = (x) => x && x.ok.S && x.ok.F && x.ok.M && x.ok.E;
ok('the walk played the ' + THREE.length, got.length === THREE.length, got.map(x => x.n).join(', ') || (r.stdout || '').split('\n').slice(-4).join(' | '));
for (const n of THREE) {
  const x = got.filter(g => g.n === n)[0], row = ROWS.filter(b => b.n === n)[0];
  ok('L1 ' + n + ': his sign leads to his place (the camera goes, holds, comes back), then the card', L1(x), x && (x.leadCam || JSON.stringify(x.leadMiss || null)));
  ok('E1 ' + n + ': his entrance (the tape\'s tear, nothing written), with his name and his title from his row, once the fight is on top', E1(x, row), x && JSON.stringify(x.entrance && x.entrance.entrance));
  ok('P1 ' + n + ': no word of his on the board: nothing over his head, no name card (rule 605(i))', P1(x), x && JSON.stringify({ plate: x.entrance && x.entrance.plate, card: x.cardSeen }));
  ok('M1 ' + n + ': his moment at half with his own tip, then his fall' + (x && x.auto !== 'won' ? ' (AUTO lost him; the walk\'s checker won it, so his fall is owed)' : ''), M1(x, row), x && (x.shown + ' ' + JSON.stringify(x.entranceEnd && { moment: x.entranceEnd.moment, fall: x.entranceEnd.fall })));
  ok('N1 ' + n + ': none of it takes a tap', N1(x), x && JSON.stringify(x.layer));
  ok('W1 ' + n + ': still found by his sign, fought to LEAVE, his map changed, on the glass', W1(x), x && JSON.stringify(x.ok));
  if (row && row.boss && row.boss.weapon && /Shotgun|AR$|Rifle|SMG|Carbine|Kalash|SAW|Rocket|Pistol/.test(row.boss.weapon))
    ok('G1 ' + n + ': he carries his own gun from his row (' + row.boss.weapon + ')', !!x && x.bossWeapon === row.boss.weapon, x && x.bossWeapon);
}
const x0 = got[0], row0 = ROWS.filter(b => b.n === (x0 && x0.n))[0] || ROWS[0];
const bad = (o) => Object.assign({}, x0 || {}, o);
ok('P2 planted: a sign that never led (go > back) turns L1 red', !L1(bad({ leadCam: 'go>back' })), 'go>back');
ok('P3 planted: an entrance with another man\'s name turns E1 red', !E1(bad({ entrance: { entrance: { name: 'SOMEBODY', title: row0.boss.title } } }), row0), 'SOMEBODY');
ok('P4 planted: his name plate over his head turns P1 red', !P1(bad({ entrance: { plate: { on: true, name: x0 && x0.n } }, cardSeen: { card: false } })), 'a plate');
ok('P4b planted: a name card on the board turns P1 red', !P1(bad({ entrance: { plate: null }, cardSeen: { card: true } })), 'a card');
ok('P5 planted: a won fight whose fall had no moment, though he was under half, turns M1 red', !M1(bad({ auto: 'won', shown: 'entrance>fall', entranceEnd: { f: 0.3, fall: { name: row0.boss.name } } }), row0), 'entrance>fall at 0.3');
ok('P7 planted: a truly lost fight (no checker) that showed his fall turns M1 red', !M1(bad({ auto: 'lost', checker: null, entranceEnd: { fall: { name: row0.boss.name } } }), row0), 'a fall on a lost fight');
ok('P8 planted: a won fight with no fall turns M1 red', !M1(bad({ auto: 'won', shown: 'entrance>moment', entranceEnd: { moment: { tip: row0.tip } } }), row0), 'no fall');
ok('P6 planted: a layer that takes taps turns N1 red', !N1(bad({ layer: { pe: 'auto' } })), 'auto');
ok('P9 planted: a boss whose gun was dropped for his kind\'s own turns G1 red', !(bad({ bossWeapon: 'Handgonne' }).bossWeapon === 'Pipe Shotgun'), 'Handgonne');
try { fs.rmSync(out, { recursive: true, force: true }); } catch (e) {}
console.log('\nTHE BOSS ARRIVES: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
