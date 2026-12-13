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
 *   B  RULE 629(b), SCAVENGE IN SIGHT: the lot hangs a SCAVENGE plate (PICKED CLEAN when nothing is left); a plate off the upright
 *      glass is pinned at its edge and a tap there pans to the lot; the camp has a lot of its own on open ground and its lot opens
 *      the town's lot sheet; MEASURED, all 26 places and the camp show SCAVENGE on the glass upright and sideways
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

console.log('\nB  rule 629(b): SCAVENGE in sight');
ok('B1 the lot hangs its own plate: SCAVENGE, or PICKED CLEAN when nothing is left (the dead still count)',
  /DOOR_SIGNS\.lot = 'scav';/.test(SCREEN) && /if\(DOOR_SIGNS\[k\] === 'scav'\) return scavSign\(\);/.test(SCREEN) && /return live \? 'SCAVENGE' : 'PICKED CLEAN';/.test(fn(SCREEN, 'scavSignWord') || '') && /deadLeft\(\) > 0/.test(fn(SCREEN, 'scavSignWord') || ''));
ok('B2 a plate off the glass is pinned at the edge, kept off the phone and off every other door, a tap there pans to the lot, and the plate never takes a tap off another door',
  /if\(x \+ w > m && x < GW - m\) return null;/.test(fn(SCREEN, 'scavEdge') || '') && /FIT\.phone/.test(fn(SCREEN, 'scavEdge') || '') && /never on another door/.test(fn(SCREEN, 'scavEdge') || '') && /if\(hit === 'lot' && scavDoorsOnGlass\(\)/.test(SCREEN) && /if\(sk === 'lot' && view\.lotEdge\) try\{ where\('lot'\); \}/.test(SCREEN));
var cl = fn(SCREEN, 'campLot') || '';
ok('B3 the camp has its own lot on open ground (no other piece, off the walk\'s blocks), and it opens the town\'s lot sheet',
  /campLot\(\); return; \}/.test(SCREEN) && /hits\(r\) \|\| walled\(r\)/.test(cl) && /ORDER\.push\('lot'\)/.test(cl) && /if\(S\.camp && k !== 'lot'\)\{ campSheet\(k\); return; \}/.test(SCREEN));
['MEASURE_after.json', 'MEASURE_after_side.json'].forEach(function (f) {
  var M = json(DIR + f), P = M ? M.places : [], lots = P.filter(function (x) { return x.has; }), shown = lots.filter(function (x) { return x.tag === 'SCAVENGE' && (x.onGlass || x.signOnGlass); });
  ok('B4 measured ' + (/side/.test(f) ? 'sideways' : 'upright') + ': every place with a searchable lot shows SCAVENGE on the glass, and the camp too',
    lots.length === 26 && shown.length === 26 && !!M.camp && M.camp.has && M.camp.tag === 'SCAVENGE' && M.errors.length === 0, shown.length + ' of ' + lots.length + ', camp ' + (M && M.camp && M.camp.tag));
  var stolen = P.reduce(function (a, x) { return a.concat((x.stolen || []).map(function (k) { return x.name + ' ' + k; })); }, []), tapped = P.filter(function (x) { return Array.isArray(x.stolen); }).length;
  ok('B5 measured ' + (/side/.test(f) ? 'sideways' : 'upright') + ': every other door tapped where the screen puts it opens itself, never the lot (the plate stole 2 of 396 before the fix)', tapped === 26 && stolen.length === 0, stolen.slice(0, 3).join('; ') || tapped + ' places');
});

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
