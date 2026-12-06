/* ==========================================================================
   THE POP-UP QUESTS GO  (QUEST LINES TWO, 12/6/26; VAMILY rules 537(b)(e), 495(a)(b), 512)

   Paolo 12/6, on his screenshot of S12 THE LAST GOOD DOCTOR (records/paolo_screens/BOHEMIA_PAOLO_THE_POPUP_QUESTS_GO_12_6_26.jpg):
   'There's a bunch of like pop-up quests like this that like have so awkward fucking human conversation talking about the counts and
   repeat it to me and bullshit that need to fucking go.' Rule 537(b): none of the 27 side quests S01 to S27 fires in the alpha or the
   demo again, cut at the root; the deed weights loadCorpus normalised from them keep their scale; the files stay in quests/bq as
   history, never as live content. (e): a gate, no live quest text from quests/bq.

   MEASURED BEFORE (main 8989e679e): the road's director met him with 15 of the old quests (records/target/BOHEMIA_SIDE_QUESTS.json,
   S01 S04 S07 S10 S11 S12 S14 S17 A01 A02 A03 A05 A06 A07 D013, played by slices/bohemia_road_events.js), the day loop rang one of
   five more on the city's phone every day (engine/bohemia_demoquests.js DAYS: S01 S09 S02 S22 S25) and opened it on every reload,
   and the city page carried all 37 as 356 KB of text (DEMO_BQ) to read 83 deed weights out of them (largest 20, rung step 2,
   divisor 10, the haggle's push cost -12).

     G1 THE ROAD: the road's events load no side quest file and play none (no questBegin, no places on the map); the file and its
        bake tool are gone; the jobs map asks the road for no quest place
     G2 THE DAY LOOP: the demo quests' schedule is empty, in the engine and in the city page's copy (byte for byte)
     G3 NO QUEST TEXT IN THE GAME: no line of the 37 old quests (any @SAY / @LOG / @OPT text of 30 characters or more) is in the city
        page, any slices/*.js, any engine/*.js or any records/target JSON the game reads (the VOTE tab's registry and WORDS' homework
        sheets quote old lines on purpose and are not the game); in the alpha and the demo the only copy is the DIRECT tab's
        bench (var BOHEMIA_QUESTS, the director's editor, never played by the game; its size is printed and routed)
     G4 THE SCALE KEEPS: the 83 deeds read from quests/bq (loadCorpus, the before) and baked as numbers (loadWeights, the after) give
        his table the same weight for every kind, the same divisor (10) and the same push cost (-12); the live rung step is the
        baked one; the city's CT_DEED_TABLE is the file; the table carries no words
     P1 PLANTED: a road file that loads a side quest file, and a table with one deed moved: G1 and G4 go red
     G5 ON HIS PHONE (the demo upright): no DEMO_BQ in the page; the scale is in his table (83 rows, push cost -12, a deed of the
        meter reader still 0.8); five days pass and no day job is offered or opened; asking the road for the doctor by name brings
        nothing; with the road told to stop him every chance, every card that comes up is a road event, never a quest; nothing threw
   node gates/the_popup_quests_go_gate.js        PQ_FILES=1 the file legs only
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null && !c ? '  [' + String(w).slice(0, 900) + ']' : '')); return c; };
const done = () => { console.log('\nTHE POP-UP QUESTS GO: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const T = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const ex = f => fs.existsSync(path.join(ROOT, f));

/* G1 */
function roadWhy(RE, JK) {
  const why = [];
  if (/BOHEMIA_SIDE_QUESTS/.test(RE.replace(/\/\*[\s\S]*?\*\//g, ''))) why.push('the road still loads a side quest file');
  if (/function questBegin|questBegin\(|SQ\.quests/.test(RE)) why.push('the road still plays side quests');
  if (/places\s*:\s*places|arrived\s*:\s*arrived/.test(RE)) why.push('the road still hands quest places to the map');
  if (/BohemiaRoadEvents\.(places|here|arrived)\(/.test(JK)) why.push('the jobs map still asks the road for a quest place');
  return why;
}
const RE = T('slices/bohemia_road_events.js'), JK = T('slices/bohemia_job_kinds.js');
{
  const why = roadWhy(RE, JK);
  if (ex('records/target/BOHEMIA_SIDE_QUESTS.json')) why.push('records/target/BOHEMIA_SIDE_QUESTS.json is still published');
  if (ex('tools/bohemia_side_quests_bake.js')) why.push('the side quest bake tool is still there');
  ok('G1 THE ROAD: no side quest file, none played, no quest place on the map (the 15 it met him with are gone)', !why.length, why.join(' | '));
}

/* G2 */
const CW = T('slices/BOHEMIA_CITY_WORLD.html');
{
  global.window = global;
  const M = require(path.join(ROOT, 'engine/bohemia_demoquests.js'));
  const DQsrc = T('engine/bohemia_demoquests.js');
  ok('G2 THE DAY LOOP: the demo quests\' schedule is empty (' + M.DAYS.length + ' rows), and the city page carries the engine byte for byte',
    Array.isArray(M.DAYS) && M.DAYS.length === 0 && CW.indexOf(DQsrc) >= 0, 'days ' + M.DAYS.length + ', inline ' + (CW.indexOf(DQsrc) >= 0));
}

/* G3 */
const OLD = fs.readdirSync(path.join(ROOT, 'quests/bq')).filter(f => /^(S\d\d|A\d\d|D\d{3})_.*\.bq$/.test(f));
const LINES = [];
OLD.forEach(f => T('quests/bq/' + f).split('\n').forEach(l => {
  const m = /^\s*@(SAY|LOG|OPT)\s+(.*)$/.exec(l); if (!m) return;
  let t = m[2].replace(/\s*\[gate:[^\]]*\]\s*->.*$/, '').replace(/\s*->\s*\S+\s*$/, '').replace(/^"|"$/g, '').trim();
  if (m[1] === 'SAY') t = t.replace(/^[A-Za-z_]+\s*:\s*/, '');
  if (t.length >= 30) LINES.push([f, t.slice(0, 30)]);
}));
{
  const files = ['slices/BOHEMIA_CITY_WORLD.html'];
  fs.readdirSync(path.join(ROOT, 'slices')).filter(f => /\.js$/.test(f)).forEach(f => files.push('slices/' + f));
  fs.readdirSync(path.join(ROOT, 'engine')).filter(f => /\.js$/.test(f)).forEach(f => files.push('engine/' + f));
  (function walk(d) { fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).forEach(e => { const p = d + '/' + e.name;
    if (e.isDirectory()) { if (p !== 'records/target/words_two') walk(p); } else if (/\.json$/.test(e.name) && p !== 'records/target/BOHEMIA_VOTE_REGISTRY.json') files.push(p); }); })('records/target');
  /* not the game: the VOTE tab's own papers quote old lines on purpose (the registry's history, WORDS' homework sheets that put the
     line the game said beside our try); the game reads neither */
  const hits = [];
  const esc = s => JSON.stringify(s).slice(1, -1);
  files.forEach(f => { let s; try { s = T(f); } catch (e) { return; }
    for (const [q, t] of LINES) if (s.indexOf(t) >= 0 || s.indexOf(esc(t)) >= 0) { hits.push(f + ' <- ' + q + ': "' + t + '"'); break; } });
  ok('G3 NO QUEST TEXT IN THE GAME: none of ' + LINES.length + ' lines of the ' + OLD.length + ' old quests is in the city page, '
    + (files.length - 1) + ' code and data files', !hits.length, hits.slice(0, 8).join(' | '));
  const bench = [];
  ['slices/BOHEMIA_ALPHA_0_9.html', 'slices/BOHEMIA_DEMO.html'].forEach(f => {
    const s = T(f), i = s.indexOf('var BOHEMIA_QUESTS = ['), j = i < 0 ? -1 : s.indexOf('\n', i);
    const rest = i < 0 ? s : s.slice(0, i) + s.slice(j);
    const other = LINES.filter(([q, t]) => rest.indexOf(t) >= 0 || rest.indexOf(esc(t)) >= 0).map(([q, t]) => q + ': ' + t);
    bench.push({ f, kb: i < 0 ? 0 : Math.round((j - i) / 1024), other });
  });
  ok('G3b THE ALPHA AND THE DEMO: the only copy is the DIRECT tab\'s bench (' + bench.map(b => b.f.replace('slices/', '') + ' ' + b.kb + ' KB').join(', ')
    + '; the director\'s editor, never played by the game; ROUTED: it can leave with the DIRECT tab\'s quests mode)', bench.every(b => !b.other.length),
    JSON.stringify(bench.map(b => [b.f, b.other.slice(0, 3)])));
}

/* G4 */
function scaleWhy(TB) {
  for (const k in global.BohemiaStanding.DEED_WEIGHT) delete global.BohemiaStanding.DEED_WEIGHT[k];
  const S = global.BohemiaStanding, D = require(path.join(ROOT, 'engine/bohemia_deeds.js')), H = require(path.join(ROOT, 'engine/bohemia_haggle.js'));
  const why = [];
  const before = D.loadCorpus(TB.from.map(k => ({ id: k, src: T('quests/bq/' + k + '.bq') })));
  const A = Object.assign({}, S.DEED_WEIGHT);
  for (const k in S.DEED_WEIGHT) delete S.DEED_WEIGHT[k];
  const after = D.loadWeights(TB);
  const B = Object.assign({}, S.DEED_WEIGHT);
  const ka = Object.keys(A).sort(), kb = Object.keys(B).sort();
  if (ka.join() !== kb.join()) why.push('the kinds differ (' + ka.length + ' before, ' + kb.length + ' after)');
  ka.forEach(k => { if (A[k] !== B[k]) why.push(k + ' ' + A[k] + ' -> ' + B[k]); });
  if (before.divisor !== after.divisor || after.divisor !== TB.divisor) why.push('divisor ' + before.divisor + ' -> ' + after.divisor + ' (file ' + TB.divisor + ')');
  if (H.pushCost(before.deeds) !== H.pushCost(after.deeds) || H.pushCost(after.deeds) !== TB.push_cost) why.push('push cost ' + H.pushCost(before.deeds) + ' -> ' + H.pushCost(after.deeds));
  if (D.RUNG_STEP !== TB.rung_step) why.push('the live rung step ' + D.RUNG_STEP + ' is not the baked ' + TB.rung_step);
  if (TB.max_abs / TB.rung_step !== TB.divisor) why.push('divisor is not max_abs / rung_step');
  if (TB.deeds.some(d => Object.keys(d).some(k => ['quest', 'stage', 'faction', 'delta', 'clout'].indexOf(k) < 0))) why.push('a deed carries more than numbers');
  return { why, n: ka.length, divisor: after.divisor, push: H.pushCost(after.deeds) };
}
global.window = global;
global.BohemiaStanding = require(path.join(ROOT, 'engine/bohemia_standing.js'));
const TB = JSON.parse(T('records/target/BOHEMIA_DEED_WEIGHTS.json'));
{
  const r = scaleWhy(TB);
  const line = CW.split('\n').find(l => l.startsWith('const CT_DEED_TABLE='));
  if (!line || line !== 'const CT_DEED_TABLE=' + JSON.stringify(TB) + ';') r.why.push('the city\'s CT_DEED_TABLE is not the file');
  ok('G4 THE SCALE KEEPS: ' + r.n + ' deeds, every weight the same before (read from quests/bq) and after (the numbers), divisor ' + r.divisor
    + ', push cost ' + r.push + ', rung step ' + TB.rung_step + '; the city carries the file', !r.why.length && r.n === 83 && r.divisor === 10 && r.push === -12, r.why.slice(0, 6).join(' | '));
}

/* P1 */
{
  const plantRoad = RE.replace("function load() {", "function load() {\n    get('../records/target/BOHEMIA_SIDE_QUESTS.json', function (j) { SQ = j; });");
  const tb2 = JSON.parse(JSON.stringify(TB)); tb2.deeds[0].delta += 1;
  const a = roadWhy(plantRoad, JK).length > 0, b = scaleWhy(tb2).why.length > 0;
  ok('P1 PLANTED: a road that loads a side quest file (' + (a ? 'red' : 'missed') + ') and one deed moved by one (' + (b ? 'red' : 'missed') + ')', a && b);
}

if (process.env.PQ_FILES) done();

/* G5 */
(async () => {
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  let d = null; const errs = [];
  try {
    d = await drive.open({ profile: 'phone_portrait', alpha: false, fog: false, keepCards: true, engage: true });
    const fr = d.fr, page = d.page;
    page.on('pageerror', e => errs.push(String(e && e.message || e)));
    await fr.waitForFunction(() => window.LOOP && LOOP.start && window.BohemiaRoadEvents && BohemiaRoadEvents.ready() && typeof DQ !== 'undefined', null, { timeout: 240000 });
    const s = await fr.evaluate(() => ({ demoBq: typeof DEMO_BQ, rows: CT_DEED_ROWS, push: ctPushCostReady(), w: BohemiaStanding.DEED_WEIGHT['pushed_the_price'],
      meter: BohemiaStanding.DEED_WEIGHT['q:bq_meter_reader:31@TRADES'], api: ['questBegin', 'places', 'arrived', 'here'].filter(k => k in BohemiaRoadEvents) }));
    ok('G5a ON HIS PHONE: the page carries no quest text (DEMO_BQ ' + s.demoBq + '); his table holds the scale (' + s.rows + ' rows, push cost ' + s.push + ', pushing the price '
      + s.w + ', the meter reader\'s deed for the Trades ' + s.meter + '); the road offers no quest door (' + (s.api.join(', ') || 'none') + ')',
      s.demoBq === 'undefined' && s.rows === 83 && s.push === -12 && Math.abs(s.w + 1.2) < 1e-12 && s.meter === 0.8 && !s.api.length, JSON.stringify(s));
    const days = await fr.evaluate(async () => { const out = [];
      for (let i = 0; i < 5; i++) { DAY.nextDay(); daySync(); try { showWake(); } catch (e) { out.push('wake threw ' + e.message); }
        await new Promise(r => setTimeout(r, 200));
        out.push({ day: DAY.day | 0, offer: OFFER ? OFFER.title : null, open: DQ.active, pending: !!DQ.pending, phone: (phoneState() || {}).offer ? 'an offer' : null }); }
      return out; });
    ok('G5b FIVE DAYS PASS (days ' + days.map(x => x.day).join(', ') + '): no day job offered, opened or waiting on his phone (it used to be The Meter Reader, The Back Door, '
      + 'The Same Crate Twice, The Cold Room, The Pressure Goes Backward)', days.every(x => x && x.offer === null && x.open === null && !x.pending && !x.phone), JSON.stringify(days));
    const doc = await fr.evaluate(() => { const r = BohemiaRoadEvents.fire('quest:bq_last_good_doctor'); return { r, card: !!document.getElementById('roadcard') }; });
    ok('G5c ASKED FOR BY NAME, THE DOCTOR DOES NOT COME (fire returns ' + doc.r + ', no card)', doc.r === false && !doc.card, JSON.stringify(doc));
    await fr.waitForFunction(() => BohemiaRoadEvents.status().firstMinuteLeftMs === 0, null, { timeout: 90000 });
    const road = await fr.evaluate(async () => {
      /* off the town's ground first: the road never talks on a settlement's ground (rule 381) and a new game starts in one */
      const x0 = city.x | 0, y0 = city.y | 0; let off = null;
      for (let r = 2; r < 30 && !off; r++) for (let dy = -r; dy <= r && !off; dy++) for (let dx = -r; dx <= r && !off; dx++) {
        const x = x0 + dx, y = y0 + dy; try { if (cityWalkable(x, y) && !townGround(x, y) && !loopTownAt(x, y, 1)) off = [x, y]; } catch (e) {} }
      if (off) { city.x = off[0]; city.y = off[1]; }
      window.__ROADEV_ON = true; window.__ROADEV_CHANCE = 1; const met0 = (window.__ROADEV_MET || []).length, heads = [];
      for (let i = 0; i < 400 && heads.length < 12; i++) {
        const fired = BohemiaRoadEvents.step();
        if (fired) { await new Promise(r => setTimeout(r, 80)); const c = window.__ROADEV_CARD || {}; heads.push((c.head || '') + ' / ' + (c.name || '')); try { BohemiaRoadEvents.close(); } catch (e) {} try { FIGHT = null; } catch (e) {} }
      }
      window.__ROADEV_CHANCE = null; window.__ROADEV_ON = false;
      return { off, met: (window.__ROADEV_MET || []).slice(met0), heads };
    });
    const quests = road.met.filter(x => /^quest:/.test(x));
    ok('G5d THE ROAD TOLD TO STOP HIM EVERY CHANCE: ' + road.met.length + ' cards came up, every one a road event (' + road.met.slice(0, 6).join(', ') + '...), none a quest',
      road.met.length >= 3 && !quests.length, JSON.stringify(road).slice(0, 700));
    const thrown = errs.filter(m => /road_events|demoquests|CT_DEED|loadWeights|DEMO_BQ|RoadEvents/i.test(m));
    ok('G5e NOTHING THREW (the road, the day loop, the scale)', !thrown.length, thrown.join(' | '));
  } catch (e) { ok('G5 ON HIS PHONE ran to the end', false, e && e.stack || e); }
  try { if (d) await d.close(); } catch (e) {}
  done();
})();
