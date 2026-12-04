#!/usr/bin/env node
/* __BOHEMIA_SOLO__ -- THIS GATE READS THE BROWSER'S MEMORY, SO IT RUNS WITH THE BOX TO ITSELF (gates/bohemia_gates.py reads the marker).
   ============================================================================
   TWO FIGHTS AND TEN TOWNS (PLUMBER 11, 12/1/26; VAMILY rule 507(c), Paolo 12/1: 'I can't do two successful battles in a row without a
   crash, and that includes leaving in and out of cities too'; rule 484(a) as amended: on his iPhone a crash is Safari ending the tab
   for memory). records/BOHEMIA_PLUMBER_ELEVEN_TWO_FIGHTS_AND_TEN_TOWNS_12_1_26.md.
   WHAT BROKE (measured with tools/bohemia_his_path.js, bisected over the 44 builds since 11/28 to 26f150ab0, BUILD 11/30g): the fight
   wrote an array made on its own page into the shell's orders object (o.metKinds), the shell keeps that object, and an object keeps
   the page that made it alive: every fight's whole page stayed behind it, one more document and about 11 MB more heap a fight, the
   iPhone's count over its 768 MB by the sixth fight. Fixed at the source (BOHEMIA_FIGHT.html start(): the orders are read, never
   written back). This gate walks HIS PATH on the demo upright (the shared walker, tools/bohemia_his_path.js): two fights in a row, five
   towns in and out, two fights in a row, five towns (4 fights, 10 town visits; the way into each fight on the CPU slowed 4x), counting
   after every step:
     W1 the whole path walked: every fight came and came home, every town opened and closed
     C1 NO CRASH, NO RELOAD: the page never died and never loaded again
     L1 NOTHING CLIMBS, THE PAGES (the documents until 12/4): the second fight of the second pair leaves no more alive than the first of it, and five towns in
        a row leave no more than the fight before them (the leak added one at EVERY fight; measured with the fix, the way in slowed 4x:
        15 17 | 17 x5 | 19 19 | 19 x5, two added at the second fight and at the first after the towns, none at the fourth or in any
        town; at 1x 16 18 then 18 flat over six more fights and four towns. Whether that step recurs over a longer slowed walk is
        unmeasured: the next PLUMBER's)
     L2 NOTHING CLIMBS, THE HEAP: the same two spans, at most 8 MB each (measured 1 and 5; the leak added about 11 MB a fight)
     L3 NOTHING CLIMBS, THE CANVASES LEFT BEHIND: at most 12 megapixels more from the second fight to the last step (measured 8.4 to 8.9
        over twelve steps: the painter's tile cache filling to its own 28 MB budget; a ratchet, it may only come down)
     B1 THE IPHONE BUDGET (printed, judged by TWENTY FIGHTS C4 and C5): every step's most, every live picture and the canvases
     P1 PLANT the class of the leak (an object made on the fight's page kept by the shell, __PLANT_A_PAGE_KEPT): L1 reads red
   AND A PHONE COLLECTS WHEN IT LIKES (PLUMBER 12, 12/2/26, rule 507): this walk collects twice after every step to read what is
   LEFT, and that hid a pile-up: the town screen let go of its sheets by forgetting them, so with nothing collected the same people
   were fetched again beside their uncollected copies (walked fight, fight, five towns, fight, fight, five towns, nothing collected:
   the town screen's sheets at a visit's most 21 34 20 23 40 | 13 32 51 72 85, ~290 MB at the tenth town). engine/bohemia_idles.js
   release() now closes them (__A_SHEET_LET_GO_IS_CLOSED__; the same walk 17 19 19 21 17 | 19 19 21 17 19). Each step is now read
   BEFORE the collection too (what a phone carries):
     U1 THE TOWN SCREEN LETS GO AT ONCE: on the map after every one of the ten towns, before anything is collected, the town
        screen's sheets alive <= 1 MB (the old way read 62 to 83)
     P2 PLANT the old release (window.__SHEETS_LET_GO_UNCLOSED: forgotten, not closed), on the plant's walk: U1 reads red
   AND A PICTURE IS COUNTED ONCE, AND A TOWN FREES ITS PICTURES (PLUMBER 13, 12/4/26, rule 507): the iPhone's count read every <img>
   as its own decoded copy, where a browser decodes an address once (five Image()s of his fight sheet read 88 MB for one 17.6 MB
   picture); tools/bohemia_iphone_count.js now counts a picture once per address (pk.each keeps the old count). Honest, his path with
   nothing collected still climbed: the town screen let go of its pictures (its day and night pictures, its tall pieces, his sheet,
   the hire figures, his place's footage) only by forgetting them, so they stayed decoded behind the next town (the pictures alive
   181 -> 510 MB over ten towns, the count at a town's most 1,007 MB); and the town door's whole-glass stand-ins (slices/bohemia_motion.js,
   10 MB each) piled up on the shell. NOW the town frees them (engine/bohemia_let_go.js, townLetGo) and a morph empties its stand-in
   as it drops it: the same walk 570 to 647 MB at a town's most, left on the map 376 -> 417 MB (was 557 -> 952).
     U2 THE TOWN FREES ITS PICTURES: on the map after every one of the ten towns, before anything is collected, the town screen's
        pictures alive <= 8 MB (the old way read 94 to 185; now 3 to 4)
     L4 NOTHING CLIMBS, AS A PHONE CARRIES IT: across each run of five towns, everything alive on the map before any collection (the
        iPhone's count) grows at most 16 MB
     B1 THE IPHONE BUDGET, JUDGED (rule 507(c): 'on the iPhone budget'): every step's most, every live picture at most 768 MB and the
        canvases at most 270 MB (TWENTY FIGHTS C5's line, the canvas budget 256 printed beside; only down)
     P3 PLANT the old let go (window.__TOWN_LETS_GO_UNFREED: forgotten, not freed), on the plant's walk: U2 reads red
     U3 THE MAP UNDER A TOWN HOLDS NO IDLE SHEET: each of the ten towns made the map let its idle sheets go (MAP_HOLD.letGo, the land
        past the city with them) and, back on the map, nothing is held (the worst town read 817 MB with the map's 164 MB of idles under it)
     P4 PLANT the old way (window.__MAP_IDLES_KEEP_UNDER_A_PLACE), on the plant's walk: U3 reads red
   About 8 minutes. node gates/two_fights_and_ten_towns_gate.js [--no-plant]
   ============================================================================ */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const HP = require(path.join(ROOT, 'tools', 'bohemia_his_path.js'));
const IC = require(path.join(ROOT, 'tools', 'bohemia_iphone_count.js'));
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const DOCS_UP = 1, HEAP_MB = 8, CANVAS_MPX = 12, TOWN_LEFT_MB = 1, TOWN_PICS_MB = 8, TOWNS_FLAT_MB = 16, LINE_CANVAS_MB = 270;
const PLAN = ['fight', 'fight', 'town', 'town', 'town', 'town', 'town', 'fight', 'fight', 'town', 'town', 'town', 'town', 'town'];
/* the plant: every fight page, as it opens, hands the shell an object made on its own page and the shell keeps it (the leak's class) */
/* the second plant: the town screen's release as it was before 12/2 (its sheets forgotten, not closed) */
const PLANT_UNCLOSED = " window.__SHEETS_LET_GO_UNCLOSED = true;";
/* the third plant: the town screen's let go as it was before 12/4 (its pictures forgotten, not freed) */
const PLANT_UNFREED = " window.__TOWN_LETS_GO_UNFREED = true;";
/* the fourth plant: the map keeps its idle sheets under a town, as before 12/4 */
const PLANT_KEEP = " window.__MAP_IDLES_KEEP_UNDER_A_PLACE = true;";
/* U3: the map let its idles go during this town step (its count against the step before) and holds nothing back on the map */
const underTown = (prev, r) => !!(prev && prev.mapHold && r.mapHold) && r.mapHold.letGo - prev.mapHold.letGo >= 1 && !r.mapHold.place && !r.mapHold.fight;
const PLANT = "if (/BOHEMIA_FIGHT/.test(location.pathname)) addEventListener('load', function () { try { var T = window.top; (T.__PLANT_A_PAGE_KEPT = T.__PLANT_A_PAGE_KEPT || []).push({ from: location.pathname }); } catch (e) {} });";

const judge = (R) => { const g = R.filter(r => !r.err), f2 = g.filter(r => r.kind === 'fight')[1], last = g[g.length - 1]; return { g, f2, last }; };

(async () => {
  const a = process.argv.slice(2);
  const R = await HP.walk({ steps: PLAN, throttle: 4, label: 'demo' });
  const { g, f2, last } = judge(R);
  const walked = g.length === PLAN.length && !R.some(r => r.err);
  ok('W1 the whole path walked: ' + PLAN.filter(s => s === 'fight').length + ' fights (two in a row, twice) and ' + PLAN.filter(s => s === 'town').length + ' town visits, in his order', walked, (R.filter(r => r.err)[0] || {}).err || g.length + ' steps');
  ok('C1 NO CRASH, NO RELOAD over the path', R.crash() === 0 && g.every(r => r.loads === (g[0] || {}).loads), 'crashes ' + R.crash() + ', page loads ' + R.loads());
  /* the spans: the second fight of a pair against the first; five towns against the fight before them */
  const F = g.filter(r => r.kind === 'fight'), Tn = g.filter(r => r.kind === 'town'), f3 = F[2], f4 = F[3], t5 = Tn[4], t10 = Tn[9];
  /* PLUMBER 15 (12/4, ask row 866 (a), EYES 4: 'a one-time screen or a leak, confirm and fix the root or teach the check the first
     visit'): CONFIRMED a one-time screen. The town screen is ONE page, made at the first town and kept for every town after (the map's
     LOOP.frame); with the five holders that kept finished fights' pages fixed (records/BOHEMIA_PLUMBER_FIFTEEN_A_WHOLE_SESSION_ON_A_CHEAP_
     LAPTOP_12_4_26.md: pages after a fight 2, not 6), its arrival is no longer hidden by a fight's page going the same step, and reads
     +1 page and its heap. The first run of towns is read from its first town (the screen made), the second from the fight before it */
  const spans = walked ? [['the second fight of the second pair', f3, f4], ['five towns after the first pair (from the first, the town screen made)', Tn[0], t5], ['five towns after the second pair', f4, t10]] : [];
  /* L1 counts PAGES ALIVE (PLUMBER 13, 12/4: each page's own tag, tools/bohemia_iphone_count.js PAGES), no longer the browser's document
     count: since 12/2r the phone's round marks are SVG pictures (slices/bohemia_phone.js roundPaint), and an SVG picture is a document
     of its own while the memory cache keeps it (one more for each new mark and colour, up to a dozen, then none: measured 21 22 22 22 in
     towns), so the documents climbed in towns with no page kept. A page kept alive (the leak's class) keeps its tag */
  ok('L1 NOTHING CLIMBS, THE PAGES: a second fight in a row and five towns in a row keep no page more alive (+' + (DOCS_UP - 1) + ')', walked && spans.every(x => x[1].pages != null && x[2].pages != null && x[2].pages <= x[1].pages + DOCS_UP - 1),
    spans.map(x => x[0] + ' ' + x[1].pages + ' -> ' + x[2].pages).join('; ') + ' (pages ' + g.map(r => r.pages).join(' ') + '; the browser\'s documents ' + g.map(r => r.docs).join(' ') + ')');
  ok('L2 NOTHING CLIMBS, THE HEAP: the same spans grow it at most ' + HEAP_MB + ' MB each', walked && spans.every(x => x[2].heap - x[1].heap <= HEAP_MB), spans.map(x => x[1].heap + ' -> ' + x[2].heap).join('; ') + ' MB');
  ok('L3 NOTHING CLIMBS, THE CANVASES LEFT BEHIND: at most ' + CANVAS_MPX + ' megapixels more from the second fight to the last step', !!f2 && !!last && last.mp - f2.mp <= CANVAS_MPX, f2 && last ? f2.mp + ' -> ' + last.mp + ' Mpx (' + f2.n + ' -> ' + last.n + ' canvases)' : 'not walked');
  const pkAll = g.reduce((q, r) => Math.max(q, (r.pk || {}).all || 0), 0), pkCv = g.reduce((q, r) => Math.max(q, (r.pk || {}).cv || 0), 0), pkEach = g.reduce((q, r) => Math.max(q, (r.pk || {}).each || 0), 0);
  ok('B1 THE IPHONE BUDGET over the path: every live picture at most ' + IC.BUDGET_ALL_MB + ' MB and the canvases at most ' + LINE_CANVAS_MB + ' MB at every step\'s most (the canvas budget ' + IC.BUDGET_CANVAS_MB + ')',
    walked && pkAll > 0 && pkAll <= IC.BUDGET_ALL_MB && pkCv <= LINE_CANVAS_MB,
    'the most ' + Math.round(pkAll) + ' MB (every element its own copy, the old count: ' + Math.round(pkEach) + '), the canvases ' + Math.round(pkCv) + ' MB' + (pkCv > IC.BUDGET_CANVAS_MB ? ' (over the canvas budget by ' + Math.round(pkCv - IC.BUDGET_CANVAS_MB) + ')' : '')
    + '; by step: ' + g.map(r => r.kind[0] + Math.round((r.pk || {}).all || 0) + '/' + Math.round((r.pk || {}).cv || 0)).join(' '));
  /* L4: what a phone carries over five towns in a row (read before the walk's own collection) */
  const spansT = walked ? [['towns 1 to 5', f2, t5], ['towns 6 to 10', f4, t10]] : [];
  ok('L4 NOTHING CLIMBS, AS A PHONE CARRIES IT: five towns in a row grow what is alive on the map before any collection at most ' + TOWNS_FLAT_MB + ' MB', walked && spansT.every(x => x[1].rawAll != null && x[2].rawAll != null && x[2].rawAll - x[1].rawAll <= TOWNS_FLAT_MB),
    spansT.map(x => x[0] + ' ' + x[1].rawAll + ' -> ' + x[2].rawAll).join('; ') + ' MB (' + g.map(r => r.kind[0] + r.rawAll).join(' ') + ')');
  const top = g.filter(r => r.pk && r.pk.whoAll).sort((x, y) => y.pk.whoAll.sum - x.pk.whoAll.sum)[0];
  if (top) console.log('  WHO at the biggest step\'s most (' + top.kind + ' ' + top.k + ', ' + Math.round(top.pk.whoAll.sum) + ' MB):\n' + IC.whoLines(top.pk.whoAll, 4));
  /* U1: what the town screen still holds on the map after each town, read before the walk's own collection */
  const TS = 'BOHEMIA_SETTLEMENT_SCREEN.html', held = (r) => ((r.bmPageRaw || {})[TS] || [0, 0]), most = (r) => (((r.pk || {}).pg || {})[TS] || [0, 0]);
  ok('U1 THE TOWN SCREEN LETS GO AT ONCE: on the map after each of the ten towns, before anything is collected, the town screen\'s sheets alive <= ' + TOWN_LEFT_MB + ' MB', walked && Tn.every(r => !!r.bmPageRaw && held(r)[0] <= TOWN_LEFT_MB),
    walked ? 'left on the map ' + Tn.map(r => held(r)[0]).join(' ') + ' MB; at a visit\'s most ' + Tn.map(r => most(r)[0] + '/' + most(r)[1]).join(' ') + ' (MB/sheets)' : 'not walked');
  ok('U3 THE MAP UNDER A TOWN HOLDS NO IDLE SHEET: each of the ten towns let the map\'s idle sheets go, and back on the map nothing is held', walked && Tn.every(r => underTown(g[g.indexOf(r) - 1], r)),
    walked ? 'let go at each town ' + Tn.map(r => { const q = g[g.indexOf(r) - 1]; return q && q.mapHold && r.mapHold ? r.mapHold.letGo - q.mapHold.letGo : '?'; }).join(' ') + '; after the last ' + JSON.stringify(last.mapHold) : 'not walked');
  /* U2: the town screen's pictures (decoded <img>, once per address) still alive on the map after each town, before any collection */
  const pics = (r) => ((r.imPageRaw || {})[TS] || [0, 0]);
  ok('U2 THE TOWN FREES ITS PICTURES: on the map after each of the ten towns, before anything is collected, the town screen\'s pictures alive <= ' + TOWN_PICS_MB + ' MB', walked && Tn.every(r => !!r.imPageRaw && pics(r)[0] <= TOWN_PICS_MB),
    walked ? 'left on the map ' + Tn.map(r => pics(r)[0]).join(' ') + ' MB (' + Tn.map(r => pics(r)[1]).join(' ') + ' addresses)' + Tn.filter(r => r.townPicsRaw).map(r => '; town ' + r.k + ' (' + r.town + ') holds ' + JSON.stringify(r.townPicsRaw)).join('') : 'not walked');
  if (!a.includes('--no-plant')) {
    const Q = await HP.walk({ steps: ['fight', 'fight', 'fight', 'fight', 'fight', 'town', 'town'], throttle: 1, arm: PLANT + PLANT_UNCLOSED + PLANT_UNFREED + PLANT_KEEP, label: 'the plant', log: false });
    const q = judge(Q);
    const QF = q.g.filter(r => r.kind === 'fight'), a4 = QF[3], a5 = QF[4];
    ok('P1 PLANT an object made on the fight\'s page kept by the shell (the leak\'s class): L1\'s test reads red (a fight after a fight keeps a page more)', !!a4 && !!a5 && a5.pages > a4.pages + DOCS_UP - 1, a4 && a5 ? 'fights 4 -> 5: ' + a4.pages + ' -> ' + a5.pages + ' pages (' + q.g.map(r => r.pages).join(' ') + '; kept: ' + JSON.stringify(a5.pagesBy) + ')' : 'the plant\'s path never walked');
    const QT = q.g.filter(r => r.kind === 'town');
    ok('P2 PLANT the old release (the town\'s sheets forgotten, not closed): U1\'s test reads red (the town screen still holds its sheets on the map)', QT.length === 2 && QT.some(r => held(r)[0] > TOWN_LEFT_MB), QT.length ? 'left on the map ' + QT.map(r => held(r)[0] + ' MB/' + held(r)[1]).join(' ') : 'the plant\'s towns never walked');
    ok('P4 PLANT the old way under a town (the map keeps its idle sheets): U3\'s test reads red', QT.length === 2 && QT.every(r => !underTown(q.g[q.g.indexOf(r) - 1], r)),
      QT.length ? 'let go at each town ' + QT.map(r => { const p0 = q.g[q.g.indexOf(r) - 1]; return p0 && p0.mapHold && r.mapHold ? r.mapHold.letGo - p0.mapHold.letGo : '?'; }).join(' ') : 'the plant\'s towns never walked');
    ok('P3 PLANT the old let go (the town\'s pictures forgotten, not freed): U2\'s test reads red (the town screen still holds its pictures on the map)', QT.length === 2 && QT.some(r => pics(r)[0] > TOWN_PICS_MB), QT.length ? 'left on the map ' + QT.map(r => pics(r)[0] + ' MB/' + pics(r)[1]).join(' ') : 'the plant\'s towns never walked');
  }
  console.log('\nTWO FIGHTS AND TEN TOWNS: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); console.log('\nTWO FIGHTS AND TEN TOWNS: ' + pass + ' passed, ' + (fail + 1) + ' failed'); process.exit(1); });
