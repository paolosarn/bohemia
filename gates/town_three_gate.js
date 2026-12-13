#!/usr/bin/env node
/* BOHEMIA TOWN THREE GATE (TOWN THREE 12/13/26, VAMILY rule 634 (a), (b), (c) tier; his standing screen laws 13 and 14).
 * Paolo 12/13, a screenshot of a camp with three dark square signs on black sticks: 'You can't just fucking put like a black sign
 * with a black stick underneath and call it a day for our game... It can never happen like this ever again, bro. Ever.' And:
 * 'not all settlements get the scavenging option... Probably only low tier vibes.'
 *
 * PROVES:
 *   A  NO PLATE: the plate drawer is gone from the settlement screen (drawSigns, signRect, menSign, scavSign, scavEdge, DOOR_SIGNS,
 *      the SCAVENGE word canvas); signs() is always empty; the spots' own drawer (slices/bohemia_place_spots.js) has no strokeRect,
 *      no fillText, no plate colour, no word but the marker on the men's cardboard; every spot names its own art and every file it
 *      names is on disk; the drawer is wired (in depth with the people, the tap, the lit pass)
 *   B  THE TIER: scavHere is the rule (a camp and his camp always, a town only while raided, a fortress never; his home HOME BASE's),
 *      run after the traits land; MEASURED (records/target/town_three/PLAY.json) at all 26 places, a raided town and his camp,
 *      upright and sideways: the scavenge ground stands exactly where the rule says
 *   C  PLAYED: every thing tapped with a real finger at phone size opened its own building, both ways; every other door opened
 *      itself; no plate anywhere; the picked-clean heap still opens the lot; no page error
 *   D  LIVE, on this tree: a camp draws all three things and no plate; a fortress draws the barrel and the bar and no scavenge
 *      ground; a raided town draws its heap
 *   E  the design record (written before the build), the shots, the VOTE item, the build stamp, this gate in the suite
 *
 *   node gates/town_three_gate.js        (TOWN_THREE_NO_LIVE=1 skips D)
 */
'use strict';
var fs = require('fs'), path = require('path'), cp = require('child_process');
var ROOT = path.dirname(__dirname); process.chdir(ROOT);
var pass = 0, fail = 0;
function ok(name, cond, detail) { if (cond) { pass++; console.log('  ok   ' + name + (detail ? '   ' + detail : '')); } else { fail++; console.log('  FAIL ' + name + (detail ? '   ' + detail : '')); } }
function read(f) { try { return fs.readFileSync(f, 'utf8'); } catch (e) { return ''; } }
function json(f) { try { return JSON.parse(read(f)); } catch (e) { return null; } }
function fn(src, name) { var i = src.indexOf('function ' + name + '('); if (i < 0) return null; var d = 0, j = src.indexOf('{', i); for (var k = j; k < src.length; k++) { if (src[k] === '{') d++; else if (src[k] === '}') { d--; if (!d) return src.slice(i, k + 1); } } return null; }
var SCREEN = read('slices/BOHEMIA_SETTLEMENT_SCREEN.html'), SPOTS = read('slices/bohemia_place_spots.js'), ALPHA = read('slices/BOHEMIA_ALPHA_0_9.html');
var CODE = SPOTS.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');   /* the drawer's code without its comments */
var DIR = 'records/target/town_three/';

console.log('\nA  no plate, every spot its own thing');
ok('A1 the plate drawer is gone from the settlement screen (no drawSigns, signRect, menSign, scavSign, scavEdge, DOOR_SIGNS, SIGN_IM)',
  ['drawSigns', 'signRect', 'menSign', 'scavSign', 'scavEdge', 'scavDoorsOnGlass', 'signAt'].every(function (n) { return !fn(SCREEN, n); }) && !/var DOOR_SIGNS|DOOR_SIGNS\.|SIGN_IM\b|MEN_SIGN|SCAV_SIGN/.test(SCREEN));
ok('A2 no word is painted on the picture for a spot: the SCAVENGE / PICKED CLEAN canvas is gone, and signs() hands back nothing',
  !/fillText\(\s*['"](SCAVENGE|PICKED|CLEAN)/.test(SCREEN) && !/x\.fillText\('PICKED'/.test(SCREEN) && /signs:function\(on\)\{ view\.noSigns = on === false; return \[\]; \}/.test(SCREEN));
ok('A3 the spots\' drawer draws no plate: no strokeRect, no fillText, no plate colour, no word on it but the men\'s marker',
  CODE.length > 3000 && !/strokeRect/.test(CODE) && !/fillText/.test(CODE) && !/rgba\((10|14),\s*(8|10),\s*(6|7),\s*\.8/.test(CODE) && !/SCAVENGE|PICKED CLEAN/.test(CODE) && /function marker\(/.test(CODE) && /function cardboard\(/.test(CODE));
var ART = null; try { var sb = {}; new Function('window', SPOTS)(sb); ART = sb.BohemiaPlaceSpots; } catch (e) { ART = null; }
var files = ART ? [].concat(ART.ART.hall, ART.ART.bar, ART.ART.lot) : [];
ok('A4 every spot names its own art (hall, bar, lot each its own files) and every file is on disk',
  !!ART && ['hall', 'bar', 'lot'].every(function (k) { return (ART.ART[k] || []).length > 0 && (ART.USES[k] || []).every(function (p) { return ART.ART[k].indexOf(ART.PIECE[p].src) >= 0; }); }) && files.every(function (f) { return fs.existsSync(path.join('slices', f)); }),
  files.join(', '));
ok('A5 the things stand in depth with the people, the tap goes to the thing, the thing itself catches the light (never a rectangle of picture)',
  /<script src="bohemia_place_spots\.js"><\/script>/.test(SCREEN) && /try\{ spotItems\(items, s, now\); \}/.test(fn(SCREEN, 'drawPeople') || '') && /var sg = spotAt\(x, y\); if\(sg\) return sg;/.test(fn(SCREEN, 'hitAt') || '') &&
  /sk = spotAt\(e\.clientX - r\.left, e\.clientY - r\.top\);/.test(SCREEN) && /if\(!spotLit\(k, s, a\)\)/.test(SCREEN) && /spotBoardWrap\(p,/.test(fn(SCREEN, 'drawPeople') || ''));
ok('A6 a piece not loaded is not drawn (screen law 15): the things bake only when every piece of theirs is in',
  /if \(!ready\(kind\)\) return null;/.test(fn(SPOTS, 'bake') || '') && /function inIm\(s\) \{ var im = IM\[s\]; return !!\(im && im\.complete && im\.naturalWidth\); \}/.test(SPOTS));

console.log('\nB  scavenging only on low ground');
var sh = fn(SCREEN, 'scavHere') || '';
ok('B1 the rule: a camp and his camp always; a town only while raided (its burnt house); a fortress never; his home is HOME BASE\'s',
  /if\(S\.camp\) return true;/.test(sh) && /if\(t === 'camp' \|\| t === 'home'\) return true;/.test(sh) && /if\(t === 'town'\) return \(S\.traits \|\| \[\]\)\.some\(function\(x\)\{ return x && \(x\.id === 'raided' \|\| x\.look === 'burnt'\); \}\);/.test(sh) && /return false;\s*\}$/.test(sh));
ok('B2 the rule runs after the traits land (in the picture\'s pick and when a raid arrives late), and a shut lot holds its box to open again',
  /if\(!onlyPic\)\{ placeTraits\(\); restock\(\); \}\n  try\{ lotByTier\(\); \}catch\(e\)\{\}/.test(SCREEN) && /try\{ lotByTier\(\); \}catch\(e\)\{\}/.test(fn(SCREEN, 'placeTraits') || '') && /VAR\.lotHeld = VAR\.boxes\.lot/.test(fn(SCREEN, 'lotByTier') || ''));
var PL = json(DIR + 'PLAY.json'), runs = PL ? PL.runs.filter(function (r) { return r.taps; }) : [];
var TIERS = {}; (json('banks/BOHEMIA_WHO_LIVES_WHERE_10_17_26.json') || { places: [] }).places.forEach(function (p) { TIERS[p.name] = p.tier; });
['up', 'side'].forEach(function (o) {
  var R = runs.filter(function (r) { return (o === 'side') === !!r.side; });
  var plain = R.filter(function (r) { return !r.label && !r.camp; });
  var fort = plain.filter(function (r) { return TIERS[r.name] === 'fortress'; }), town = plain.filter(function (r) { return TIERS[r.name] === 'town'; }), campT = plain.filter(function (r) { return TIERS[r.name] === 'camp'; });
  var raided = R.filter(function (r) { return r.label === 'HENDERSON raided'; })[0], his = R.filter(function (r) { return r.camp; })[0];
  ok('B3 measured ' + (o === 'up' ? 'upright' : 'sideways') + ': all 26 places: every camp has its scavenge ground, no town that stands, no fortress; a raided town has it; his camp has it',
    plain.length === 26 && fort.length === 7 && town.length === 9 && campT.length === 10 && fort.every(function (r) { return !r.hasLot; }) && town.every(function (r) { return !r.hasLot; }) && campT.every(function (r) { return r.hasLot; }) && !!raided && raided.hasLot && !!his && his.hasLot && R.every(function (r) { return r.tierOk; }),
    'camps ' + campT.filter(function (r) { return r.hasLot; }).length + '/10, towns ' + town.filter(function (r) { return r.hasLot; }).length + '/9, forts ' + fort.filter(function (r) { return r.hasLot; }).length + '/7');
});

console.log('\nC  played at phone size, a real finger');
var S = PL && PL.summary;
ok('C1 every thing tapped opened its own building, upright and sideways (hall, bar, scavenge ground)', !!S && S.taps >= 120 && S.tapsOk === S.taps, S ? S.tapsOk + ' of ' + S.taps : 'no record');
ok('C2 every other door tapped where the screen puts it opened itself, never the hall, the bar or the heap', !!S && S.stolen.length === 0, S ? S.stolen.slice(0, 3).join('; ') : '');
ok('C3 no plate anywhere (signs() empty at every place, both ways)', !!S && S.plates === 0 && runs.length >= 56);
ok('C4 picked clean: the heap goes dark (the trash pulled out, no glint, no light) and still opens the lot, both ways', !!S && S.clean.length === 2 && S.clean.every(Boolean));
ok('C5 no page error in the play', !!S && S.errors === 0);

console.log('\nD  live, on this tree');
if (process.env.TOWN_THREE_NO_LIVE) ok('D skipped (TOWN_THREE_NO_LIVE)', true);
else {
  var live = null;
  try {
    var src = [
      "const { chromium } = require('playwright'); const cp = require('child_process');",
      "(async () => { const PORT = 8600 + Math.floor(Math.random() * 90); const srv = cp.spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: process.cwd(), stdio: 'ignore' });",
      " await new Promise(r => setTimeout(r, 900)); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 844 } }); const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 160)));",
      " try { await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html?place=JEAN&tier=camp');",
      "  await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && BohemiaSettlement.folk().length, { timeout: 60000 }); const out = {};",
      "  for (const c of [['camp', 'THE TUNNELS (Homeless)', 'camp', []], ['fort', 'THE STRIP (Mob)', 'fortress', []], ['town', 'HENDERSON', 'town', []], ['raided', 'HENDERSON', 'town', ['raided']]]) {",
      "   await p.evaluate(a => BohemiaSettlement.open({ place: { name: a[1], tier: a[2] }, traits: a[3], arrival: false, night: false }), c); await p.waitForTimeout(2200);",
      "   for (const k of ['hall', 'bar', 'lot']) { await p.evaluate(k => { const sp = BohemiaSettlement.spots()[k]; if (sp) BohemiaSettlement.lookAt((sp.pic[0] + sp.pic[2]) / 2, (sp.pic[1] + sp.pic[3]) / 2); }, k); await p.waitForTimeout(250); }",
      "   out[c[0]] = await p.evaluate(() => { const S = BohemiaSettlement, sp = S.spots(); return { order: S.order(), signs: S.signs().length, drawn: Object.keys(sp).filter(k => sp[k].drawn), kinds: Object.keys(sp), board: sp.hall ? sp.hall.board : null }; }); }",
      "  out.errors = errs; console.log(JSON.stringify(out)); } finally { await b.close(); srv.kill(); } })().catch(e => { console.log(JSON.stringify({ fail: String(e) })); });"].join('\n');
    var tmp = path.join(require('os').tmpdir(), 'town_three_live_' + process.pid + '.js'); fs.writeFileSync(tmp, src);
    var outp = cp.execFileSync('node', [tmp], { cwd: ROOT, timeout: 150000, env: Object.assign({}, process.env, { NODE_PATH: (process.env.NODE_PATH || '') }) }).toString().trim().split('\n').pop();
    try { fs.unlinkSync(tmp); } catch (e) {}
    live = JSON.parse(outp);
  } catch (e) { live = { fail: String(e).slice(0, 200) }; }
  var L = live || {};
  ok('D1 a camp (THE TUNNELS) draws the men round the barrel, the bar and the scavenge ground, and no plate', !L.fail && !!L.camp && L.camp.signs === 0 && ['hall', 'bar', 'lot'].every(function (k) { return L.camp.drawn.indexOf(k) >= 0; }) && !!L.camp.board, L.fail || (L.camp && L.camp.drawn.join(',') + ' board ' + L.camp.board));
  ok('D2 a fortress (THE STRIP) draws the barrel and the bar, no scavenge ground, no plate', !!L.fort && L.fort.signs === 0 && L.fort.order.indexOf('lot') < 0 && ['hall', 'bar'].every(function (k) { return L.fort.drawn.indexOf(k) >= 0; }), L.fort && L.fort.drawn.join(','));
  ok('D3 a town that stands (HENDERSON) has no scavenge ground; raided, its heap stands', !!L.town && L.town.order.indexOf('lot') < 0 && !!L.raided && L.raided.drawn.indexOf('lot') >= 0, L.raided && L.raided.drawn.join(','));
  ok('D4 no page error live', !!L.errors && L.errors.length === 0, (L.errors || []).slice(0, 2).join('; '));
}

console.log('\nE  the record, the shots, the VOTE item, the stamp, the suite');
var REC = 'records/BOHEMIA_TOWN_THREE_REAL_THINGS_NOT_SIGNS_12_13_26.md', rec = read(REC);
ok('E1 the design record: every spot, its real object, why it reads, how it shows it can be tapped, the tier table, a [bb line, an [analog horror line',
  rec.length > 4000 && /634/.test(rec) && /BURN BARREL/.test(rec) && /PLANK ON TWO DRUMS/.test(rec) && /OPEN DUMPSTER/.test(rec) && /HOW HE KNOWS HE CAN TAP IT/.test(rec) && /FORTRESS tier: NEVER/.test(rec) && /\[bb /.test(rec) && /\[analog horror/.test(rec));
var shots = fs.existsSync(DIR) ? fs.readdirSync(DIR) : [];
ok('E2 the before and after shots are on disk (phone size, upright and sideways)', ['before_THE_TUNNELS_Homeless_up.webp', 'before_HENDERSON_side.webp', 'after_THE_TUNNELS_Homeless_up.webp', 'after_THE_TUNNELS_Homeless_side.webp', 'after_THE_TUNNELS_Homeless_side_night.webp', 'after_play_JEAN_picked_clean_up.webp', 'after_play_HENDERSON_raided_side.webp', 'after_CAMP_lot_up.webp'].every(function (f) { return shots.indexOf(f) >= 0; }), shots.length + ' files');
var reg = json('records/target/BOHEMIA_VOTE_REGISTRY.json'), it = reg && (reg.items || []).filter(function (x) { return x.id === 'town-three-real-things-not-signs-12-13'; })[0];
ok('E3 the VOTE item is registered and shows the thing', !!it && it.lane === 'town' && it.show && fs.existsSync(path.join('slices', it.show.src)));
ok('E4 the build stamp names it', /REAL THINGS, NOT SIGNS/.test(ALPHA));
ok('E5 this gate is in the suite', /\('TOWN THREE', \['node', 'gates\/town_three_gate\.js'\]/.test(read('gates/bohemia_gates.py')));

console.log('\nTOWN THREE GATE: ' + pass + ' ok, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
