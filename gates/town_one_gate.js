#!/usr/bin/env node
/* BOHEMIA TOWN ONE GATE (TOWN ONE 12/12/26, VAMILY rules 627 and 629).
 * Paolo 12/12: 'we can get rid of the mechanic of asking people who they are... I don't know how much data that's taking up playing
 * it live, trying to track who you said hi to and who you asked their name... And also we had a mini game where it was the Deadshot
 * dial, and you can go scavenging for supplies and shit. What's up with that?'
 *
 * PROVES:
 *   A  RULE 627, NOBODY ASKS: no 'Who are you?' in the town screen, the alpha or the demo; no askCrowd; a stranger's bubble is what
 *      he is (crowdIs: THE COOK, A SCRAPPER, A MAN ON THE STREET); his name comes out in his own line and lives on the person
 *      (p.told); no list of who you met or asked is written or handed back (bohemia.met.v1 swept, no S.met, no met post); the
 *      measured tap (records/target/town_one/MEASURE_after_side.json) opened a stranger who talked at once with no button under
 *      him and nothing in the phone's storage
 *   B  RULE 629(b), SCAVENGE IN SIGHT, RE-AIMED 12/13 to rule 634 (TOWN THREE): the plate is dead; the scavenge ground is its own
 *      thing (a dumpster and a gutted car), PICKED CLEAN when empty; the camp has a lot of its own on open ground and its lot opens
 *      the town's lot sheet; MEASURED by TOWN THREE's play, every place with a scavenge ground draws it and a tap opens the lot
 *   C  RULE 629(c), PLAYED END TO END at phone size (records/target/town_one/PLAY.json): from the plate to the game and back, in a
 *      town and in the camp, the finds paid and the lot's count down by exactly what was paid, no page error
 *   D  the record, the VOTE item, the build stamp
 *
 *   node gates/town_one_gate.js
 */
'use strict';
var fs = require('fs'), path = require('path');
var ROOT = path.dirname(__dirname); process.chdir(ROOT);
var pass = 0, fail = 0;
function ok(name, cond, detail) { if (cond) { pass++; console.log('  ok   ' + name + (detail ? '   ' + detail : '')); } else { fail++; console.log('  FAIL ' + name + (detail ? '   ' + detail : '')); } }
function read(f) { try { return fs.readFileSync(f, 'utf8'); } catch (e) { return ''; } }
function json(f) { try { return JSON.parse(read(f)); } catch (e) { return null; } }
function fn(src, name) { var i = src.indexOf('function ' + name + '('); if (i < 0) return null; var d = 0, j = src.indexOf('{', i); for (var k = j; k < src.length; k++) { if (src[k] === '{') d++; else if (src[k] === '}') { d--; if (!d) return src.slice(i, k + 1); } } return null; }
var SCREEN = read('slices/BOHEMIA_SETTLEMENT_SCREEN.html'), ALPHA = read('slices/BOHEMIA_ALPHA_0_9.html'), DEMO = read('slices/BOHEMIA_DEMO.html');
var DIR = 'records/target/town_one/';

console.log('\nA  rule 627: nobody asks who you are');
var ASK = /['"]Who are you\?['"]/;
ok('A1 no \'Who are you?\' button in the town screen, the alpha or the demo', !ASK.test(SCREEN) && !ASK.test(ALPHA) && !ASK.test(DEMO) && !/askCrowd/.test(SCREEN + DEMO));
var op = fn(SCREEN, 'openPerson') || '';
ok('A2 a stranger reads as what he is until he says his name', /n\.textContent = name \? name\.toUpperCase\(\) : crowdIs\(p\)/.test(op) && /'THE COOK'/.test(SCREEN) && /'A SCRAPPER'/.test(SCREEN) && /'A MAN ON THE STREET'/.test(fn(SCREEN, 'crowdIs') || ''));
ok('A3 his name comes out in his own line and lives on him', /p\.told = tn\.full; line = saysName\(p, tn\)/.test(op) && /return \(p && p\.told\) \|\| null;/.test(fn(SCREEN, 'crowdName') || ''));
ok('A4 no greeted list kept or saved: nothing written about who you met, no S.met, no met post, the game\'s save hands nothing back, the old key swept',
  !/setItem\([^)]*\bmet\b/i.test(SCREEN) && !/METKEY|metRec|metSave|S\.met\b|post\('met'|o\.met\b/.test(SCREEN) && /localStorage\.removeItem\('bohemia\.met\.v1'\)/.test(SCREEN));
var MS = json(DIR + 'MEASURE_after_side.json'), cr = MS && MS.crowd, sh = cr && cr.sheet;
ok('A5 measured: a tap on a stranger opened him talking at once, named by what he is, no button under him, nothing stored',
  !!sh && sh.open === 'person' && !!sh.line && /^(THE |A |ONE OF THE )/.test(sh.nm || '') && sh.buttons.every(function (b) { return !/who are you/i.test(b); }) && cr.storage.length === 0,
  sh ? sh.nm + ': ' + String(sh.line).slice(0, 40) : 'no record');

console.log('\nB  rule 629(b): SCAVENGE in sight, RE-AIMED 12/13 to rule 634 (TOWN THREE): the plate is dead, the heap is the door');
/* RE-AIMED (TOWN THREE 12/13, VAMILY rule 634, Paolo 12/13: 'You can't just fucking put like a black sign with a black stick underneath
   and call it a day for our game... not all settlements get the scavenging option... Probably only low tier vibes'). The 12/12 legs here
   held the SCAVENGE plate on a pole, pinned to the glass's edge, in all 26 places; rule 634 is newer and replaced it with the scavenge
   ground itself (an open dumpster and a gutted car), on camp ground only. 629(b)'s point (scavenging is easy to find where you can do
   it, and the camp has its own) is held here against the new thing; TOWN THREE's gate holds the rest. */
var T3 = (function(){ try { return JSON.parse(fs.readFileSync('records/target/town_three/PLAY.json', 'utf8')); } catch (e) { return null; } })();
ok('B1 the lot is a thing you can see, not a plate: the plate drawer is gone and the scavenge ground draws its own art (PICKED CLEAN when nothing is left, the dead still count)',
  !/DOOR_SIGNS|function scavSign\(|function scavEdge\(/.test(SCREEN) && /function scavLive\(\)\{ var l = left\(\); return deadLeft\(\) > 0/.test(SCREEN) && /if\(k === 'lot'\) return scavLive\(\) \? '' : 'clean';/.test(SCREEN));
var cl = fn(SCREEN, 'campLot') || '';
ok('B3 the camp has its own lot on open ground (no other piece, off the walk\'s blocks), and it opens the town\'s lot sheet',
  /campLot\(\); return; \}/.test(SCREEN) && /hits\(r\) \|\| walled\(r\)/.test(cl) && /ORDER\.push\('lot'\)/.test(cl) && /if\(S\.camp && k !== 'lot'\)\{ campSheet\(k\); return; \}/.test(SCREEN));
['up', 'side'].forEach(function (o) {
  var R = T3 ? T3.runs.filter(function (r) { return r.taps && (o === 'side') === !!r.side && r.hasLot; }) : [], seen = R.filter(function (r) { return r.taps.some(function (t) { return t.k === 'lot' && t.drawn && t.ok; }); });
  ok('B4 measured ' + (o === 'side' ? 'sideways' : 'upright') + ' (TOWN THREE\'s play): every place with a scavenge ground draws it and a tap on it opens the lot, his camp too',
    R.length >= 12 && seen.length === R.length && R.some(function (r) { return r.camp; }), seen.length + ' of ' + R.length);
});
ok('B5 measured (TOWN THREE\'s play): every other door tapped where the screen puts it opens itself, never the lot', !!T3 && T3.summary.stolen.length === 0);

console.log('\nC  rule 629(c): played end to end at phone size');
var PL = json(DIR + 'PLAY.json'), runs = PL ? PL.runs : [];
['HENDERSON', 'CAMP'].forEach(function (t) {
  var r = runs.filter(function (x) { return x.tag === t; })[0];
  ok('C ' + t + ': the plate opened the lot, the game played its spots, YOU said what came back, the count dropped by what was paid',
    !!r && !r.fail && r.plate.word === 'SCAVENGE' && r.sheet.open === 'lot' && r.sheet.lotOnGlass && r.spots >= 3 && r.game.phase === 'over' && r.after.open === 'lot' && !!r.after.says && r.paidRight === true,
    r ? r.before.left + ' -> ' + r.after.lot.left + (r.plate.edge ? ', from the edge plate' : '') : 'no run');
});
ok('C no page error in the play', !!PL && PL.errors.length === 0);
ok('C the shots are on disk', ['play_HENDERSON_1_open.webp', 'play_HENDERSON_5_back.webp', 'play_CAMP_1_open.webp', 'before_HENDERSON.webp'].every(function (f) { return fs.existsSync(DIR + f); }));

console.log('\nD  the record and the VOTE item');
var REC = 'records/BOHEMIA_TOWN_ONE_NO_WHO_ARE_YOU_SCAVENGE_IN_SIGHT_12_12_26.md', rec = read(REC);
ok('D1 the record exists with rules 627 and 629, a [bb line, an [ah line and the standing screen laws checked', rec.length > 800 && /627/.test(rec) && /629/.test(rec) && /\[bb /.test(rec) && /\[ah /.test(rec) && /STANDING SCREEN LAWS/.test(rec));
var reg = json('records/target/BOHEMIA_VOTE_REGISTRY.json'), it = reg && (reg.items || []).filter(function (x) { return x.id === 'town-one-no-who-are-you-scavenge-in-sight-12-12'; })[0];
ok('D2 the VOTE item is registered, showing the sheet', !!it && it.lane === 'town' && it.show && fs.existsSync(path.join('slices', it.show.src)));
ok('D3 the build stamp names it', /NO WHO ARE YOU, SCAVENGE IN SIGHT/.test(ALPHA));

console.log('\nTOWN ONE GATE: ' + pass + ' ok, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
