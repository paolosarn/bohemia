#!/usr/bin/env node
/* ============================================================================
   THE CRISIS COMES GATE (CRISIS ONE, 12/12/26; VAMILY rule 612, 556, 499(h), 526).
   PAOLO 12/12: 'I'm on day 250. I did two endgame crises and it was just so much fun... I know we don't have endgame crisis.'
   Record: records/BOHEMIA_CRISIS_ONE_THE_RESEARCH_FIRST_12_12_26.md. Rules: engine/bohemia_crisis.js. Kinds and words:
   records/target/bb/crises.json. Numbers: records/target/bb/party_math.json crisis. The map's half: slices/bohemia_crisis.js.

   THE FILES (no browser):
     F1 PURE: the engine has no clock, no dice of the page's, no page; the same code gives the same game, another code another
     F2 THE LONG GAME REACHES IT AND IT ENDS: forty seeded campaigns of 320 days, a company that grows the way ours does (the jobs
        fit tool's curve), working the war: every one is warned on Battle Brothers' day (50 to 60, +5 on NEW HERE), never before;
        starts 20 or more days after (80 or so); the first is the war; the last fight is posted, then it ends; the next comes 50 to
        100 days after the end, never the same kind twice running; two crises are over by day 250 in most of them (his day 250)
     F3 NOT FOR A WEAK COMPANY, AND NOT FOREVER: a company under the strength floor, or that never had more than 6 men, is never
        warned (Battle Brothers' roster floor); a war nobody works ends on its own inside Battle Brothers' 100 days (+ the climax's
        wait), a worked one in about 30
     F4 THE WAR: two lines of houses, no neutral house and never his own place in either, every other house on one; the world never
        besieges a leader's own seat; an unbroken siege turns its town; a relieve job breaks a siege; a siege job turns its town;
        the last fight won ends it at his hand with his side the winner; his side's pick is once
     F5 THE DATA: every kind has Battle Brothers' name and page, a shape, our name, four status words, rumours, its lines; every
        job of a kind has a board row whose offer asks with that kind's trait and pays {pay}, and whose row is a kind the map plays
        with the crisis's enemy on every fight; every number the engine reads is in the one table, and none is typed in the engine
     F6 THE WORDS: draft, no em dash, never Battle Brothers' names on his screen (no orc, goblin, undead, greenskin, noble, wiederganger)
     F7 THE HOOKS: the map loads both files after the leaders, draws the crisis in the map's pass, hands the crisis's card to the
        town's screen, tells it a job was taken; the board's loader appends the crisis's offers and the map's places carry its
        traits, which ask first
   THE REAL PAGE (the demo, a phone):
     P1 NO TEST DOOR IN THE PLAYER'S SETTINGS (UI SEVENTEEN 12/13: the demo has none, the alpha keeps it); the hook starts the war on a new game: it is live, his best man said it
        started and who stands with who, a town is under siege at once and the map draws its camp and its plate
     P2 THE TOWN AND THE BOARD: the besieged town's screen gets UNDER SIEGE with Battle Brothers' prices; its board's places carry
        the crisis's trait and the board deals a crisis job there
     P3 IT TURNS AND IT ENDS: four days on, an unbroken siege has turned its town (said, flagged); the last fight paid ends the war
        at his hand: said, the phase is peace, one crisis ended
   node gates/the_crisis_comes_gate.js        CRISIS_FILES=1 the files only. About 2 minutes.
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 700) + ']' : '')); };
const done = () => { console.log('\nTHE CRISIS COMES: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const rd = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const E = require(path.join(ROOT, 'engine/bohemia_crisis.js'));
const D = JSON.parse(rd('records/target/bb/crises.json'));
const PM = JSON.parse(rd('records/target/bb/party_math.json')), N = PM.crisis, V = N && N.value;
const JK = JSON.parse(rd('records/target/BOHEMIA_JOB_KINDS.json'));
const G = JSON.parse(rd('engine/BOHEMIA_faction_graph.json')).factions;
const B = require(path.join(ROOT, 'engine/bohemia_between.js'));
const BASES = (() => { const m = rd('slices/BOHEMIA_CITY_WORLD.html').match(/var CT_BASES_BAKED = (\{[^\n]*\});/); return m ? JSON.parse(m[1]) : {}; })();
delete BASES.Custom;
const IDS = Object.keys(BASES);
const relOf = (a, b) => { try { const r = B.between(a, b); return r && typeof r.score === 'number' ? r.score : ((r && r.init) || 0); } catch (e) { return 0; } };
const HOUSES = IDS.map(id => { const f = G[id] || {}, rel = {}; IDS.forEach(o => { if (o !== id) rel[o] = relOf(id, o); });
  return { id, power: +f.act1_power || 0, seats: [id], x: BASES[id].x, y: BASES[id].y, neutral: !!(f.protected_neutral || f.universally_respected || f.politically_neutral), rel }; });
const NEUTRAL = HOUSES.filter(h => h.neutral).map(h => h.id);
const say = (k, id) => id == null ? '' : (k === 'town' ? 'the ' + id + ' town' : 'the ' + id);
/* the company as ours grows. RE-AIMED 12/13 (ENDGAME ONE, ask row 1128: 'It's day 52... I've run out of things to do'): the careful company
   read off the live board (tools/bohemia_endgame_one_the_money_curve.js CAREFUL: men 3, 6 at day 12, 9 at 20, 11 at 30, 12 at 52, 13 at 100;
   a level every nine days; its strength measured on the demo 129 at day 20, 179 at 30, 243 at 52), not the older jobs-fit guess (day 50
   nine men at level 5, 162), which reached the strength floors a month after his company had nothing left to do */
const curve = (d) => { const pts = [[1, 3], [8, 5], [12, 6], [20, 9], [30, 11], [52, 12], [100, 13], [400, 13]]; let a = pts[0], b = pts[pts.length - 1];
  for (let i = 0; i < pts.length - 1; i++) if (d >= pts[i][0] && d <= pts[i + 1][0]) { a = pts[i]; b = pts[i + 1]; break; }
  const u = (d - a[0]) / Math.max(1, b[0] - a[0]), men = Math.round(a[1] + (b[1] - a[1]) * u), lv = Math.min(11, 1 + Math.floor(d / 9));
  return { men, strength: Math.min(12, men) * (10 + 2 * (lv - 1)) }; };
function play(code, o) {
  o = o || {}; const rec = E.make(code), ev = []; let last = 0;
  for (let d = 1; d <= (o.days || 320); d++) {
    const c = o.company ? o.company(d) : curve(d), f = { day: d, strength: c.strength, men: c.men, difficulty: o.difficulty || 'seen', houses: HOUSES, towns: IDS, say };
    E.step(rec, f, D, N).forEach(e => ev.push(e));
    if (o.work && rec.phase === 'live') {
      const J = E.jobs(rec, f, D, N);
      if (d - last >= (o.every || 3) && J.length) {
        const j = J.find(x => x.climax) || J.find(x => x.kind === 'relieve') || J[0];
        if (rec.sides && !rec.side) E.side(rec, E.holder(rec, j.town) || j.town);
        E.credit(rec, j.climax ? 'climax' : 'job', { job: j.kind, town: j.kind === 'siege' ? j.target : j.town, f }, D, N).forEach(e => ev.push(e)); last = d;
      }
    }
  }
  return { rec, ev, st: E.status(rec, D, N) };
}
const CODES = Array.from({ length: 40 }, (_, i) => 'C' + (i * 7919 + 1013).toString(36).toUpperCase());

/* ---------------- F: the files ---------------- */
{
  /* F1 */
  const src = rd('engine/bohemia_crisis.js'), body = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
  const bad = ['Math.random', 'Date.now', 'new Date', 'performance.now', 'document.', 'localStorage', 'setTimeout', 'setInterval'].filter(w => body.indexOf(w) >= 0);
  const a = play('K7QM9X', { work: true }), b = play('K7QM9X', { work: true }), c = play('Q2ZZ41', { work: true });
  ok('F1 PURE: no clock, no page, no dice of its own world; the same code is the same game, another code another', !bad.length && JSON.stringify(a.st) === JSON.stringify(b.st) && JSON.stringify(a.st.history) !== JSON.stringify(c.st.history) || (!bad.length && JSON.stringify(a.st) === JSON.stringify(b.st) && a.rec.warnDay !== c.rec.warnDay),
    bad.join(',') + ' / ' + a.st.history.map(h => h.kind + ':' + h.start + '-' + h.end).join(' ') + ' vs ' + c.st.history.map(h => h.kind + ':' + h.start + '-' + h.end).join(' '));

  /* F2 */
  const runs = CODES.map(cd => play(cd, { work: true, every: 4 }));
  const firstWarn = runs.map(r => (r.ev.find(e => e.kind === 'warning') || {}).day), firstStart = runs.map(r => (r.ev.find(e => e.kind === 'intro') || {}).day);
  ok('F2 WARNED ON BATTLE BROTHERS\' DAY AT OUR PACE (ENDGAME ONE 12/13: x0.6): the first warning on day ' + V.warn_day.join(' to ') + ' in every campaign (' + Math.min(...firstWarn) + ' to ' + Math.max(...firstWarn) + ')',
    firstWarn.every(d => d >= V.warn_day[0] && d <= V.warn_day[1]), firstWarn.join(','));
  ok('F2 STARTED ' + V.warn_to_start_days + '+ DAYS AFTER (' + Math.min(...firstStart) + ' to ' + Math.max(...firstStart) + ', Battle Brothers\' 80 to 100 at our pace: the war live in the stretch he ran dry, by day 55)',
    firstStart.every((d, i) => d - firstWarn[i] >= V.warn_to_start_days && d <= 55), firstStart.join(','));
  ok('F2 THE FIRST IS THE WAR (Battle Brothers\' suggested first: it burns no town)', runs.every(r => r.st.history[0] && r.st.history[0].kind === 'war'), runs.map(r => (r.st.history[0] || {}).kind).join(','));
  const climaxFirst = runs.every(r => { const o = r.ev.find(e => e.kind === 'outro'), c = r.ev.find(e => e.kind === 'climax'); return o && c && c.day <= o.day; });
  ok('F2 IT RUNS TO ITS END: the last fight is posted, then the outro, in every campaign', climaxFirst && runs.every(r => r.st.ended >= 1));
  const gaps = [], twice = [];
  runs.forEach(r => { const H = r.st.history; for (let i = 1; i < H.length; i++) { gaps.push(H[i].start - H[i - 1].end); if (H[i].kind === H[i - 1].kind) twice.push(H[i].kind); } });
  ok('F2 THE NEXT ONE: 50 to 100 days of peace (' + Math.min(...gaps) + ' to ' + Math.max(...gaps) + ' over ' + gaps.length + '), never the same kind twice running', gaps.length && gaps.every(g => g >= 50 && g <= 100) && !twice.length, twice.join(','));
  const by250 = runs.filter(r => r.st.history.filter(h => h.end <= 250).length >= 2).length;
  ok('F2 HIS DAY 250: two crises over by day 250 in most campaigns worked like his (' + by250 + ' of ' + runs.length + ')', by250 >= runs.length * 0.6);
  const newHere = play('K7QM9X', { difficulty: 'new' }), seen = play('K7QM9X', { difficulty: 'seen' });
  ok('F2 NEW HERE WAITS ' + ((V.warn_day_add || {}).new) + ' MORE DAYS (Battle Brothers\' +5 on beginner)', newHere.rec && (newHere.ev.find(e => e.kind === 'warning') || {}).day - (seen.ev.find(e => e.kind === 'warning') || {}).day === (V.warn_day_add || {}).new);

  /* F3 */
  const weak = play('K7QM9X', { company: d => ({ men: 9, strength: 150 }) }), few = play('K7QM9X', { company: d => ({ men: 6, strength: 400 }) });
  ok('F3 NOT FOR A WEAK COMPANY: under ' + V.warn_strength + ' strength, or never more than ' + V.men_more_than + ' men, no warning in 320 days', !weak.ev.some(e => e.kind === 'warning') && !few.ev.some(e => e.kind === 'warning'));
  const lazy = CODES.slice(0, 12).map(cd => play(cd, {})), worked = CODES.slice(0, 12).map(cd => play(cd, { work: true, every: 3 }));
  const lz = lazy.map(r => r.st.history[0] && r.st.history[0].days), wk = worked.map(r => r.st.history[0] && r.st.history[0].days);
  ok('F3 THE WAR ENDS WITH OR WITHOUT HIM: untouched it ends by itself in ' + Math.min(...lz) + ' to ' + Math.max(...lz) + ' days (Battle Brothers: up to 100), the world\'s doing', lz.every(d => d >= 60 && d <= 100) && lazy.every(r => r.st.history[0].by === 'world'), lz.join(','));
  ok('F3 WORKED, IT ENDS AT HIS HAND in ' + Math.min(...wk) + ' to ' + Math.max(...wk) + ' days (Battle Brothers: 30 at the shortest)', wk.every(d => d >= 20 && d <= 45) && worked.every(r => r.st.history[0].by === 'him'), wk.join(','));

  /* F4 */
  const r0 = E.make('K7QM9X'), f0 = { day: 70, strength: 300, men: 12, difficulty: 'seen', houses: HOUSES, towns: IDS, say };
  E.startNow(r0, 70, 'war', f0, D, N);
  const S = r0.sides || [], inSides = S.reduce((a, s) => a.concat(s.members), []);
  ok('F4 TWO LINES OF HOUSES: ' + S.map(s => s.members.join('+')).join(' VS ') + '; the neutrals out (' + NEUTRAL.join(', ') + '), every other house on one',
    S.length === 2 && S.every(s => s.members.length >= 2) && !inSides.some(m => NEUTRAL.indexOf(m) >= 0) && inSides.indexOf('Custom') < 0 && IDS.filter(i => NEUTRAL.indexOf(i) < 0).every(i => inSides.indexOf(i) >= 0));
  let sieges = [], leadHit = false, turned = 0;
  for (let d = 71; d <= 140 && r0.phase === 'live'; d++) { E.step(r0, Object.assign({}, f0, { day: d }), D, N).forEach(e => { if (e.kind === 'siege') { sieges.push(e.town); if (S.some(s => s.lead === e.town)) leadHit = true; } if (e.kind === 'turn') turned++; }); }
  ok('F4 THE WORLD\'S SIEGES NEVER HIT A LEADER\'S OWN SEAT, AND AN UNBROKEN ONE TURNS ITS TOWN (' + sieges.length + ' sieges, ' + turned + ' turned)', sieges.length >= 3 && !leadHit && turned >= 1, sieges.join(','));
  const r1 = E.make('Q2ZZ41'); E.startNow(r1, 70, 'war', f0, D, N);
  let sg = null; for (let d = 71; d <= 90 && !sg; d++) E.step(r1, Object.assign({}, f0, { day: d }), D, N).forEach(e => { if (e.kind === 'siege' && !sg) sg = e; });
  const pick = E.side(r1, sg ? sg.from : null), again = E.side(r1, sg ? sg.by : null);
  const rel = sg ? E.credit(r1, 'job', { job: 'relieve', town: sg.town, f: f0 }, D, N) : [];
  ok('F4 HIS SIDE IS PICKED ONCE; A RELIEVE JOB BREAKS THE SIEGE', !!pick && !again && rel.some(e => e.kind === 'relieved') && !r1.towns[sg.town], sg && sg.town);
  const J = E.jobs(r1, Object.assign({}, f0, { day: r1.day }), D, N).filter(j => j.kind === 'siege')[0];
  const tk = J ? E.credit(r1, 'job', { job: 'siege', town: J.target, f: f0 }, D, N) : [];
  ok('F4 A SIEGE JOB TURNS ITS TOWN TO HIS SIDE', !!J && tk.some(e => e.kind === 'turn' && e.by === r1.side) && E.holder(r1, J.target) === r1.side, J && J.target);
  const end = E.credit(r1, 'climax', { f: f0 }, D, N), out = end.find(e => e.kind === 'outro');
  ok('F4 THE LAST FIGHT WON ENDS IT AT HIS HAND, HIS SIDE THE WINNER', !!out && out.by === 'him' && out.winner === r1.history[0].side && r1.phase === 'peace' && r1.ended === 1, out && out.line);

  /* F5 */
  const kinds = Object.keys(D.kinds || {}), rows = (D.board && D.board.rows) || [];
  const kBad = kinds.filter(k => { const x = D.kinds[k]; return !x.bb || !x.source || !/war|invasion/.test(x.shape) || !x.name || (x.status_words || []).length !== 4 || (x.rumours || []).length < 3 || !x.intro_line || !x.climax_line || !x.outro_line_him || !x.outro_line_world || !(x.jobs || []).length; });
  ok('F5 THE KINDS: Battle Brothers\' three, each its name and page, a shape, ours, four words, rumours, its lines (' + kinds.join(', ') + ')', kinds.length >= 3 && !kBad.length && D.first === 'war', kBad.join(','));
  const legsKinds = Object.keys(JK.kinds).filter(k => Array.isArray(JK.kinds[k].legs) && JK.kinds[k].legs.length);
  const jBad = [];
  kinds.forEach(k => (D.kinds[k].jobs || []).forEach(j => { const rs = rows.filter(r => r.crisis === k && r.job === j.id);
    if (!rs.length) jBad.push(k + ':' + j.id + ' no row');
    rs.forEach(r => { const o = r.offer || {}, w = r.row || {};
      if (o.when !== 'crisis:' + k + ':' + j.id) jBad.push(r.id + ' when');
      if (!/\{pay\}/.test(o.says || '') || !o.title || !(o.pay > 0) || !(o.skulls >= 1)) jBad.push(r.id + ' offer');
      if (legsKinds.indexOf(w.kind) < 0 || o.kind !== w.kind) jBad.push(r.id + ' kind ' + w.kind);
      const foes = [D.kinds[k].foe].concat(D.kinds[k].invaders || []);
      if (!(w.legs || []).length || (w.legs || []).some(L => L.fight && foes.indexOf(L.fight.foe) < 0)) jBad.push(r.id + ' foe');
      if (!!j.climax !== !!r.climax) jBad.push(r.id + ' climax'); }); }));
  ok('F5 EVERY JOB OF A KIND IS ON THE BOARD: ' + rows.length + ' offers asking with their kind\'s trait, paying {pay}, each a kind the map plays with the crisis\'s enemy on every fight', !jBad.length, jBad.join(' | '));
  const used = (rd('engine/bohemia_crisis.js').match(/\bn\.(\w+)/g) || []).map(x => x.slice(2)).concat((rd('engine/bohemia_crisis.js').match(/V\(N\)\.(\w+)/g) || []).map(x => x.slice(5)));
  const missing = Array.from(new Set(used)).filter(k => !(k in V));
  const typed = (rd('engine/bohemia_crisis.js').replace(/\/\*[\s\S]*?\*\//g, '').match(/\|\|\s*[1-9]\d*(\.\d+)?\b|\[\s*\d+\s*,\s*\d+\s*\]/g) || []);
  ok('F5 EVERY NUMBER IN THE ONE TABLE (party_math.json crisis, ' + Object.keys(V).length + ' rows, sourced): none missing, none typed in the engine', !missing.length && !typed.length && !!N.source && N.draft === true, missing.join(',') + ' / ' + typed.join(','));

  const RE = (D.kinds.war.road_events || []), FXOK = ['bats', 'boss', 'chance', 'fight', 'flag', 'food', 'gear', 'home', 'leaves', 'man', 'mins', 'mood', 'moods', 'open', 'say', 'scatter', 'unflag', 'wound'];
  const reBad = RE.filter(e => !e.id || !e.who || !e.who.name || !e.who.look || !e.says || !(e.opts || []).length || e.opts.length > 3 || !(e.needs && e.needs.crisis === 'war') || e.opts.some(o => !o.t || Object.keys(o.fx || {}).some(k => FXOK.indexOf(k) < 0) || (o.fx.fight && o.fx.fight.foe !== D.kinds.war.foe))).map(e => e.id);
  ok('F5 THE WAR\'S ROAD: Battle Brothers\' five war events (' + RE.map(e => e.bb).join(', ') + ') in the road\'s own shape, met only while the war is live, every fight the other house', RE.length === 5 && !reBad.length && /needs\.crisis|n\.crisis/.test(rd('slices/bohemia_road_events.js')) && /crises\.json/.test(rd('slices/bohemia_road_events.js')), reBad.join(','));

  /* F6 */
  const words = [];
  const collect = (x) => { if (typeof x === 'string') words.push(x); else if (Array.isArray(x)) x.forEach(collect); else if (x && typeof x === 'object') Object.keys(x).forEach(k => { if (['bb', 'source', 'quote', '_about', '_why', 'why_real', 'sides_rule', 'first_why', 'side_acts_why', 'foe_why', 'school', 'shape', 'foe', 'invaders', 'when', 'kind', 'job', 'crisis', 'id', 'look', 'go', 'act'].indexOf(k) < 0) collect(x[k]); }); };
  kinds.forEach(k => collect(D.kinds[k])); collect(D.words); collect(D.tags); collect(D.situations); rows.forEach(r => { collect(r.offer && r.offer.title); collect(r.offer && r.offer.says); collect(r.offer && r.offer.client); collect((r.row && r.row.legs) || []); });
  const dash = words.filter(w => /\u2014/.test(w)), bbn = words.filter(w => /\b(orcs?|goblins?|undead|greenskins?|noble|wiedergangers?|necromancers?|crowns)\b/i.test(w));
  ok('F6 THE WORDS: ' + words.length + ' lines, draft, no em dash, never Battle Brothers\' names on his screen', D.draft === true && !dash.length && !bbn.length, dash.concat(bbn).slice(0, 4).join(' | '));

  /* F7 */
  const CW = rd('slices/BOHEMIA_CITY_WORLD.html'), BS = rd('slices/bohemia_board_shelf.js'), SL = rd('slices/bohemia_crisis.js');
  const iL = CW.indexOf('<script src="bohemia_leaders_live.js">'), iE = CW.indexOf('<script src="../engine/bohemia_crisis.js">'), iS = CW.indexOf('<script src="bohemia_crisis.js">');
  ok('F7 THE MAP LOADS THE ENGINE THEN THE MAP\'S HALF, AFTER THE LEADERS', iL > 0 && iE > iL && iS > iE);
  ok('F7 THE HOOKS: drawn in the map\'s pass, the card to the town\'s screen, a job taken is told', /BohemiaCrisis\.draw\(ox, oy\)/.test(CW) && /BohemiaCrisis\.visit\(t\.name, __lv\)/.test(CW) && /BohemiaCrisis\.took\(job\)/.test(CW));
  ok('F7 THE BOARD: its loader appends the crisis\'s offers, the map\'s places carry its traits, which ask first', /records\/target\/bb\/crises\.json/.test(BS) && /BohemiaCrisis, ct = CR && CR\.traitsAt/.test(BS) && BS.indexOf('traits.filter(function (t) { return /^crisis:/.test(String(t)); }).forEach') >= 0 && BS.indexOf('traits.filter(function (t) { return /^crisis:/') < BS.indexOf('var oneOwnTurn'));
  ok('F7 THE MAP\'S HALF READS ITS NUMBERS FROM THE TABLE AND ITS WORDS FROM THE DATA (no rule of its own)', /partyV\('crisis'\)/.test(SL) && /crises\.json/.test(SL) && !/warn_day|start_strength|drift_per_day/.test(SL));
}
if (process.env.CRISIS_FILES) done();

/* ---------------- P: the real page ---------------- */
(async () => {
  let d = null;
  try {
    const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
    d = await open({ profile: 'phone_portrait', fog: true });
    const fr = d.fr, page = d.page, errs = [];
    page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    for (let i = 0; i < 90; i++) { await page.waitForTimeout(500); if (await fr.evaluate(() => !!(window.__FRESH_START && window.__FRESH_START.at) && !!window.BohemiaCrisis && BohemiaCrisis.ready() && !!(window.BohemiaBoardShelf && BohemiaBoardShelf.ready())).catch(() => false)) break; }
    /* RE-AIMED 12/13 by UI SEVENTEEN (HUNT ONE #12, SWEEP ONE #10, rule 607): the test door is the workshop's (the alpha), never the
       player's: the demo's settings carry NO 'START THE WAR NOW (TEST)'. Open the card the way he does and read that it is not there
       (the door's own poll is 2.5 s: three of them waited), then start the late game the way the door did, through its one hook */
    await page.evaluate(() => { const g = document.getElementById('gearbtn'); if (g) g.click(); try { if (window.BohemiaSettings) BohemiaSettings.open(); } catch (e) {} });
    await page.waitForTimeout(7600);
    const btn = await page.$('#setcrisisgo');
    const label = btn ? await btn.textContent() : null;
    const after = await fr.evaluate(() => { const s = BohemiaCrisis.startNow(); return s && s.phase === 'live' ? 'STARTED (the hook)' : 'not started'; }).catch((e) => 'threw ' + String(e).slice(0, 60));
    await page.waitForTimeout(400);
    await page.evaluate(() => { const c = document.getElementById('setclose'); if (c) c.click(); try { if (window.BOHEMIA_SETTINGS) BOHEMIA_SETTINGS.close(); } catch (e) {} });
    /* he steps out of the town (a new game starts him in one, and the map does not paint under a town's screen) */
    const tapEl = async (h) => { const b = h && await h.boundingBox(); if (!b) return false; await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); return true; };
    const inTown = () => fr.evaluate(() => { const sf = document.getElementById('settleFrame'); return !!sf && sf.style.display === 'block'; }).catch(() => false);
    for (let k = 0; k < 4 && await inTown(); k++) { await page.waitForTimeout(900);
      if (!await tapEl(await page.$('#bohphone .bpctx.town .lv'))) { const sfr = page.frames().find(f => /SETTLEMENT/.test(f.url())); if (sfr) await tapEl(await sfr.$('#leave')); } await page.waitForTimeout(1300); }
    /* the map draws on its next frame (it asks for one, it never paints inside the call): read it a frame later */
    const frame = async () => { await fr.evaluate(() => { try { render(); } catch (e) {} }); await page.waitForTimeout(400); };
    await frame();
    const first = await fr.evaluate(() => { const M = (window.MAP_DREW && MAP_DREW.crisis) || null; if (M && M.drew) return { drew: true, fogged: false }; try { const f = !!(FOG.on && !FOG.all); FOG.all = true; return { drew: false, fogged: f }; } catch (e) { return { drew: false, fogged: false }; } });
    const fogged = first.fogged;
    if (!first.drew) await frame();   /* a town still in his fog draws once the fog has lifted there (rule 536) */
    const st = await fr.evaluate((fogged) => { let M = (window.MAP_DREW && MAP_DREW.crisis) || null; try { FOG.all = false; } catch (e) {}
      const S = BohemiaCrisis.status(), L = BohemiaCrisis.log();
      const R = JSON.parse(localStorage.getItem('bohemia.crisis.v1')).rec, nl = (function () { const b = ctBases(), x = city.x, y = city.y; return Object.keys(b).filter(n => n !== 'Custom').sort((p, q) => ((mapTierOf(p) === 'fortress') - (mapTierOf(q) === 'fortress')) || (Math.max(Math.abs(b[p].x - x), Math.abs(b[p].y - y)) - Math.max(Math.abs(b[q].x - x), Math.abs(b[q].y - y)))); })();
      const fit = nl.filter(t => { const s = (R.sides || []).filter(s => s.seats.indexOf(t) >= 0)[0]; return s && s.lead !== t; })[0];
      return { fogged, nearOk: Object.keys(R.towns)[0] === fit, nearList: nl.slice(0, 4).join(','), S: JSON.parse(JSON.stringify(S)), L: L.map(x => x.tag + ': ' + x.line), said: L.filter(x => x.said).length, M, towns: Object.keys((S && S.history) ? (function () { try { return JSON.parse(localStorage.getItem('bohemia.crisis.v1')).rec.towns; } catch (e) { return {}; } })() : {}) }; }, fogged);
    ok('P1 NO TEST DOOR IN THE PLAYER\'S SETTINGS (the demo; the alpha keeps it), and the hook starts it: ' + (label ? '"' + label + '" is there' : 'none') + ' -> "' + after + '"', !btn && /STARTED/.test(after || ''));
    ok('P1 THE WAR IS LIVE AND HIS BEST MAN SAID IT: ' + (st.L[0] || '') + ' / ' + (st.L[1] || ''), st.S && st.S.phase === 'live' && st.S.kind === 'war' && st.said >= 2 && st.L.some(l => /at war for the dam/.test(l)) && st.L.some(l => /On one side/.test(l)), JSON.stringify(st.S).slice(0, 300));
    ok('P1 A TOWN IS UNDER SIEGE AT ONCE, THE ONE NEAREST HIM, AND THE MAP DRAWS ITS CAMP AND PLATE' + (st.fogged ? ' (it was in his fog: drawn once the fog lifts there)' : ''), st.towns.length >= 1 && st.M && st.M.drew >= 1 && st.nearOk, JSON.stringify(st.M) + ' ' + st.towns.join(',') + ' near ' + st.nearList);
    const town = st.towns[0];
    const tb = await fr.evaluate((t) => { const v = BohemiaCrisis.visit(t, null), P = BohemiaBoardShelf.mapPlaces(DAY.day) || [], p = P.filter(x => x.name === t)[0];
      let dealt = []; try { dealt = (BohemiaBoardShelf.pick({ name: p.name, tier: p.tier }, DAY.day, { traits: p.traits, held: [], done: [], places: P }) || []).map(o => o.id); } catch (e) { dealt = ['ERR ' + e.message]; }   /* the phone's own call (slices/bohemia_phone_board.js) */
      return { card: v && v.traits && v.traits[0], traits: p ? p.traits : null, dealt }; }, town);
    ok('P2 THE TOWN\'S SCREEN GETS ' + (tb.card && tb.card.name) + ' WITH BATTLE BROTHERS\' PRICES (buy x' + (tb.card && tb.card.buy_mult) + ', food x' + (tb.card && tb.card.food_buy_mult) + ', men x' + (tb.card && tb.card.recruits_mult) + ')',
      !!tb.card && tb.card.name === 'UNDER SIEGE' && tb.card.buy_mult === 1.25 && tb.card.recruits_mult === 0.5 && tb.card.caused_by === 'crisis');
    ok('P2 ITS BOARD ASKS FOR THE WAR FIRST: ' + (tb.traits || []).filter(x => /^crisis:/.test(x)).join(',') + ' -> ' + (tb.dealt || []).join(','), (tb.traits || []).some(x => x === 'crisis:war:relieve') && (tb.dealt || []).some(x => /^crisis-war-relieve/.test(x)));
    ok('P2 ONE OF EACH KIND OF THE WAR\'S WORK ON A BOARD', (tb.dealt || []).filter(x => /^crisis-war-relieve/.test(x)).length === 1, (tb.dealt || []).join(','));
    /* he takes it: a war job is a real job the map plays, its fights the other side's soldiers, and it picks his side */
    const tk = await fr.evaluate((t) => { const b = ctBases()[t], o = BohemiaBoardShelf.shelf().offers.filter(x => /^crisis-war-relieve/.test(x.id))[0];
      const was = LOOP.open; LOOP.open = { name: t, x: b.x, y: b.y }; let okT = false; try { okT = loopTakeContract(o); } catch (e) { okT = 'ERR ' + e.message; } LOOP.open = was;
      const j = LOOP.held.filter(x => x.id === o.id)[0] || {}, S = BohemiaCrisis.status();
      return { okT, plays: j.plays, foes: (j.legs || []).filter(L => L.fight).map(L => L.fight.foe), crisis: j.crisis || null, side: S.side, holder: BohemiaCrisisEngine.holder(JSON.parse(localStorage.getItem('bohemia.crisis.v1')).rec, t) }; }, town);
    ok('P2 HE TAKES IT: a real ' + tk.plays + ' job, its fights ' + (tk.foes || []).join('/') + ', and his side is now ' + tk.side, tk.okT === true && tk.plays === 'siege' && (tk.foes || []).length >= 2 && tk.foes.every(f => f === 'noble_houses') && tk.side && tk.side === tk.holder, JSON.stringify(tk));
    /* the war's road: Battle Brothers' war events, met only while it is live, a face and two or three choices */
    const road = await fr.evaluate(() => { const R = window.BohemiaRoadEvents; if (!R || !R.fire) return { none: true };
      let fired = false; try { fired = R.fire('ev_war_hungry_block'); } catch (e) { fired = 'ERR ' + e.message; }
      const c = window.__ROADEV_CARD || null; try { R.close && R.close(); } catch (e) {} return { fired, card: c }; });
    ok('P2 THE WAR\'S ROAD: its events stop him with a face and choices (' + (road.card && road.card.name) + ': ' + ((road.card && road.card.opts) || []).join(' / ') + ')', !!road.card && road.card.name === 'THE BLOCK BOSS' && (road.card.opts || []).length >= 2, JSON.stringify(road).slice(0, 300));
    /* four days on: the unbroken siege turns its town */
    await fr.evaluate(() => { DAY.day += 4; try { daySync(); } catch (e) {} BohemiaCrisis.tick(); try { FOG.all = true; } catch (e) {} });
    await frame();
    const turn = await fr.evaluate(() => { try { FOG.all = false; } catch (e) {} return { L: BohemiaCrisis.log().map(x => x.tag + ': ' + x.line), M: MAP_DREW.crisis }; });
    ok('P3 AN UNBROKEN SIEGE TURNS ITS TOWN, SAID AND FLAGGED: ' + (turn.L.filter(l => /belongs to/.test(l))[0] || ''), turn.L.some(l => /belongs to .* now\. The board has changed\./.test(l)) && turn.M && turn.M.towns >= 1);
    const end = await fr.evaluate(() => { const S0 = BohemiaCrisis.status(); window.dispatchEvent(new CustomEvent('bohemia-job-paid', { detail: { job: { id: 'crisis-war-great-battle', crisis: { kind: 'great_battle', town: S0.sides[0] } }, paid: 620, of: 620 } }));
      const S = BohemiaCrisis.status(); return { S: JSON.parse(JSON.stringify(S)), L: BohemiaCrisis.log().map(x => x.tag + ': ' + x.line) }; });
    ok('P3 THE LAST FIGHT PAID ENDS IT AT HIS HAND: ' + (end.L.filter(l => /It's over/.test(l))[0] || ''), end.S.phase === 'peace' && end.S.ended === 1 && end.S.history[0].by === 'him' && end.L.some(l => /It's over/.test(l)));
    ok('P THE PAGE THREW NOTHING', !errs.length, errs.slice(0, 3).join(' | '));
  } catch (e) { ok('the demo ran', false, String(e && e.stack || e).slice(0, 400)); }
  try { if (d) await d.close(); } catch (e) {}
  done();
})();
