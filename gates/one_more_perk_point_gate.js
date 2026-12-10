#!/usr/bin/env node
/* ============================================================================================================================
   ONE MORE PERK POINT (PERKS TEN 12/10, VAMILY rule 601; Paolo 12/9: 'I think everyone should get one more perk point. And then maybe
   at some point, the first character you start off with, maybe the main character, they can get one perk point through a main quest
   or something'; research and design records/BOHEMIA_PERKS_TEN_ONE_MORE_PERK_POINT_RESEARCH_12_10_26.md).
   THE NUMBERS (node, about 2 s):
     M1 THE COUNT: rules.json veteran_level_rules.perk_points_at gives one point at 12; BohemiaRoster.pointsAt is 10 at 11 and 11 from 12
        to 33; the origin door's copy (engine/bohemia_origin_start.js) and the fight's (slices/BOHEMIA_FIGHT.html perkPointsAt) agree at
        every level 1 to 33; no reader still counts (min(lv, 11) - 1) or (lv - 1)
     M2 A MAN REACHING 12 gets his eleventh point through the level-up (grant()), and none more up to 33
     M3 THE MAIN QUEST'S POINT (grantPoint): the main character only, once a source, never past main_quest_perk_points (1); the point on
        his saved climb when the crew screen saved him, and from the book on his first build (manOf, the punch's first save) when not
     M4 THE LINE: the live quest file carries the point on one main-quest beat (never more beats than the cap), a choice with a reply (a
        face says it), and the engine hands it as an intent naming its line and beat
     M5 NEW GAME FORGETS the book (the alpha's list and the demo's)
     M6 NO DEV TEXT on the moment: no rule, number range, data key, 'draft' or seed in what is said or on the chip
   IN HIS GAME (the demo upright, tools/bohemia_drive_the_demo.js; ONE_PROFILE=laptop for 1366 x 768; ONE_SHOT=dir the pictures):
     G1 the road to the cold room by real taps on the cards: Wendell twice told no, four days, Ines, Doris, the stall
     G2 the cold room: the best man's face says it, two choices; a real tap; his answer under his face with +1 PERK POINT
     G3 the book holds the beat; the roster refuses it a second time and refuses a second source
     G4 CREW: YOU have one more point than your levels gave (and than a hire at the same level), and his tree lights what he can take
     G5 a man taken to 12 on the crew screen (the fight's recap path) gets his eleventh point: 1 POINT TO SPEND
     G6 the game opened again on the same phone: YOU still have it, and nothing gives it twice
     G7 nothing threw
   PLANT (--plant): the veteran point off (M1, M2 red), the cap raised to 2 so a second beat gives a second point (M3 red), a second beat
   in the file carrying the point past the file's cap (M4 red).
   node gates/one_more_perk_point_gate.js [--plant]      ONE_FILES=1 the numbers only
   ============================================================================================================================ */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), BB = path.join(ROOT, 'records/target/bb');
const PLANT = process.argv.includes('--plant');
let pass = 0, fail = 0;
function ok(name, cond, why) { if (cond) { pass++; console.log('  ok   ' + name); } else { fail++; console.log('  FAIL ' + name + (why ? '  [' + String(why).slice(0, 600) + ']' : '')); } }
function done() { console.log('\n=== ONE MORE PERK POINT: ' + pass + ' passed, ' + fail + ' failed ===' + (PLANT ? ' (planted: every planted leg above should be red)' : '')); process.exit(fail && !PLANT ? 1 : 0); }
const T = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

/* the roster in node, on a store of its own */
function store() { const S = {}; return { S, getItem: k => (k in S ? S[k] : null), setItem: (k, v) => { S[k] = String(v); }, removeItem: k => { delete S[k]; }, clear: () => { for (const k in S) delete S[k]; } }; }
function rosterWith(rulesEdit) {
  const LS = store();
  global.fetch = u => Promise.resolve({ json: () => { const f = /^fight_people/.test(u) ? path.join(ROOT, 'slices', u) : path.join(BB, path.basename(u)); const j = JSON.parse(fs.readFileSync(f, 'utf8')); if (rulesEdit && path.basename(u) === 'rules.json') rulesEdit(j); return j; } });
  delete require.cache[require.resolve(path.join(ROOT, 'engine/bohemia_roster.js'))];
  const X = require(path.join(ROOT, 'engine/bohemia_roster.js')); X.localStorage = LS;
  return { C: X.BohemiaRoster, LS };
}
const STATS0 = { hp: 50, fatigue: 90, resolve: 40, initiative: 100, melee_skill: 50, ranged_skill: 40, melee_defense: 5, ranged_defense: 5 };

(async () => {
  const RULES = JSON.parse(fs.readFileSync(path.join(BB, 'rules.json'), 'utf8')), XP = RULES.experience;
  const plantEdit = PLANT ? (j => { j.experience.veteran_level_rules.value.perk_points_at = {}; j.experience.main_quest_perk_points.value = 2; }) : null;
  const { C, LS } = rosterWith(plantEdit); await C.load('x/');

  /* M1 */
  {
    const at = (XP.veteran_level_rules.value || {}).perk_points_at || {};
    const ro = []; for (let l = 1; l <= 33; l++) ro.push(C.pointsAt(l));
    /* the origin door's copy, on the same rules */
    delete require.cache[require.resolve(path.join(ROOT, 'engine/bohemia_origin_start.js'))];
    const O = require(path.join(ROOT, 'engine/bohemia_origin_start.js')); const OS = O.BohemiaOriginStart || global.BohemiaOriginStart;
    OS.data.xp = C.data.xp;
    const od = []; for (let l = 1; l <= 33; l++) od.push(OS.pointsAt(l));
    /* the fight's copy, lifted out of the page and run on an R that reads the same rules */
    const FT = T('slices/BOHEMIA_FIGHT.html'), i0 = FT.indexOf('function perkPointsAt(lv) {'), i1 = FT.indexOf('\n  }\n', i0);
    let fd = null;
    if (i0 > 0 && i1 > i0) { const src = FT.slice(i0, i1 + 4); const R = p => { let n = { experience: C.data.xp }; p.split('.').forEach(k => { n = n && n[k]; }); return n.value; };
      fd = []; const f = new Function('R', src + '\nreturn perkPointsAt;')(R); for (let l = 1; l <= 33; l++) fd.push(f(l)); }
    const stale = [['engine/bohemia_roster.js', /\(Math\.min\(lv, 11\) - 1\)/], ['engine/bohemia_origin_start.js', /\(Math\.min\(lv, 11\) - 1\)/], ['slices/BOHEMIA_ROSTER_SCREEN.html', /m\.points = Math\.min\(lv, 11\) - 1/],
      ['slices/BOHEMIA_FIGHT.html', /\(lv - 1\) \* DB\.perks\.rules\.perk_point_per_level/], ['engine/bohemia_roster.js', /if \(!vet\) m\.points/]].filter(([f, re]) => re.test(T(f))).map(x => x[0]);
    ok('M1 THE COUNT: one point at 12 (rules.json perk_points_at ' + JSON.stringify(at) + '); the roster ' + ro[10] + ' at 11, ' + ro[11] + ' at 12, ' + ro[32] + ' at 33; the origin door and the fight agree at every level 1 to 33; no reader counts ten its own way',
      +at['12'] === 1 && ro[0] === 0 && ro[10] === 10 && ro[11] === 11 && ro[32] === 11 && JSON.stringify(od) === JSON.stringify(ro) && JSON.stringify(fd) === JSON.stringify(ro) && !stale.length,
      'roster ' + ro.join(',') + ' | door ' + od.join(',') + ' | fight ' + (fd ? fd.join(',') : 'no perkPointsAt') + ' | stale ' + stale.join(', '));
  }

  /* M2 */
  {
    const m = { name: 'VET', level: 11, xp: C.xpFor(11), points: 0, perks: [], stats: Object.assign({}, STATS0), stars: {} };
    C.grant(m, C.xpFor(12) - m.xp); const at12 = m.points;
    C.grant(m, C.xpFor(33) - m.xp); const at33 = m.points;
    const n = { name: 'NEW', level: 1, xp: 0, points: 0, perks: [], stats: Object.assign({}, STATS0), stars: {} }; C.grant(n, C.xpFor(12));
    ok('M2 A MAN REACHING 12 gets his eleventh point (one at 12, none more to 33; a man from 1 to 12 holds ' + n.points + ')', at12 === 1 && at33 === 1 && n.points === 11 && n.level === 12, at12 + ' ' + at33 + ' ' + n.points);
  }

  /* M3 */
  {
    LS.clear();
    const main = C.data.ours.crew.value.find(x => x.main), hireDef = C.data.ours.crew.value.find(x => !x.main);
    const a0 = C.manOf(main, 0).points, h0 = C.manOf(hireDef, 1).points;
    const g1 = C.grantPoint('line:the_sausage_maker:the_rows', 5), g2 = C.grantPoint('line:the_sausage_maker:the_rows', 6), g3 = C.grantPoint('line:the_cut_man:wait_ike', 7);
    const a1 = C.manOf(main, 0).points, h1 = C.manOf(hireDef, 1).points, ex = C.extraOf({ main: true }), exh = C.extraOf({ main: false });
    /* a saved climb: the point lands on it */
    LS.clear(); LS.setItem('bohemia.climb.v1', JSON.stringify({ YOU: { xp: C.xpFor(6), level: 6, points: 0, perks: ['colossus'], rolls: [] }, DESI: { xp: C.xpFor(6), level: 6, points: 0, perks: [], rolls: [] } }));
    const s1 = C.grantPoint('line:the_sausage_maker:the_rows', 9), cl = JSON.parse(LS.getItem('bohemia.climb.v1'));
    /* the man made in the chair is saved under his own name */
    LS.clear(); LS.setItem('bohemia.main.v1', JSON.stringify({ look: 'main', name: 'NICO' })); LS.setItem('bohemia.climb.v1', JSON.stringify({ NICO: { xp: C.xpFor(3), level: 3, points: 2, perks: [], rolls: [] } }));
    const s2 = C.grantPoint('line:the_sausage_maker:the_rows', 9), cl2 = JSON.parse(LS.getItem('bohemia.climb.v1'));
    /* a man the crew screen never saved: the punch's first save counts the book (his levels' points + the book's - what he spent) */
    LS.clear(); C.grantPoint('line:the_sausage_maker:the_rows', 3); const pu = C.punchOut({ name: 'YOU', main: true, level: 4, perks: ['colossus'] }, 'colossus', 4), cl3 = JSON.parse(LS.getItem('bohemia.climb.v1') || '{}');
    /* NEW GAME: the book gone, nothing given */
    LS.removeItem(C.EXTRA); const gone = C.extraOf({ main: true });
    ok('M3 THE MAIN QUEST\'S POINT: the main character only (YOU ' + a0 + ' -> ' + a1 + ', a hire ' + h0 + ' -> ' + h1 + '), once (' + g1.ok + ', again ' + g2.why + ', another beat ' + g3.why + '); on his saved climb (' + (cl.YOU && cl.YOU.points) + ', DESI ' + (cl.DESI && cl.DESI.points) + '; the chair\'s NICO ' + (cl2.NICO && cl2.NICO.points) + '); the punch\'s first save counts it (' + (cl3.YOU && cl3.YOU.points) + ' after the punch at level 4); NEW GAME forgets (' + gone + ')',
      g1.ok && !g2.ok && g2.why === 'given' && !g3.ok && g3.why === 'full' && a1 === a0 + 1 && h1 === h0 && ex === 1 && exh === 0 && s1.ok && s1.saved && cl.YOU.points === 1 && cl.DESI.points === 0 && s2.ok && cl2.NICO.points === 3 && pu.ok && cl3.YOU && cl3.YOU.points === C.pointsAt(4) + 1 && gone === 0,
      JSON.stringify({ g1, g2, g3, a0, a1, h0, h1, s1, cl, s2, cl2, pu, cl3 }));
  }

  /* M4 */
  const DOC = JSON.parse(T('records/target/BOHEMIA_QUEST_LINES.json'));
  {
    if (PLANT) { const L = DOC.lines[0]; L.beats.rack.options[1].do = (L.beats.rack.options[1].do || []).concat([{ perk_point: 'you' }]); L.beats.rack.options[1].reply = L.beats.rack.options[1].reply || 'Fine.'; }
    const Q = require(path.join(ROOT, 'engine/bohemia_quest_lines.js'));
    const beats = []; DOC.lines.forEach(L => Object.keys(L.beats).forEach(k => (L.beats[k].options || []).forEach((o, i) => { if ((o.do || []).some(e => e.perk_point != null)) beats.push({ line: L.id, beat: k, i, main: !!L.main, reply: o.reply || null, who: L.beats[k].who }); })));
    const keys = [...new Set(beats.map(b => b.line + ':' + b.beat))];
    const bad = Q.validate(DOC).filter(x => /perk point/.test(x));
    /* the engine's intent: the cold room chosen on a state that stands there */
    Q.setData(JSON.parse(JSON.stringify(DOC))); const L = Q.line('the_sausage_maker'); let intent = null;
    if (L && L.beats.the_rows) { const st = Q.make('gate'); Q.begin(st, 'the_sausage_maker', 2880); const ls = st.lines.the_sausage_maker; ls.threads.ines = { at: 'the_rows', since: 2880, ready: 2880 };
      const r = Q.choose(st, { now: 2900, day: 2, town: 'Mob', dead: [], bats: 0 }, 'the_sausage_maker', 'ines', 0); intent = r.ok ? (r.intents.find(x => x.perk_point) || null) : r.why; }
    ok('M4 THE LINE: ' + keys.length + ' beat(s) carry the point (' + keys.join(', ') + '; the cap ' + XP.main_quest_perk_points.value + '), each a main quest with a face saying it; the engine hands ' + JSON.stringify(intent),
      keys.length >= 1 && keys.length <= XP.main_quest_perk_points.value && beats.every(b => b.main && b.reply && b.who) && !bad.length && intent && intent.perk_point && intent.perk_point.line === 'the_sausage_maker' && intent.perk_point.beat === 'the_rows' && intent.perk_point.to === 'you',
      JSON.stringify({ beats, bad }));
  }

  /* M5 */
  {
    const forget = s => /\[[^\]]*'bohemia\.perks\.extra\.v1'[^\]]*\]\.forEach\(function\(k\)\{ try\{ localStorage\.removeItem\(k\)/.test(s);
    ok('M5 NEW GAME FORGETS the book (the alpha\'s list ' + forget(T('slices/BOHEMIA_ALPHA_0_9.html')) + ', the demo\'s ' + forget(T('slices/BOHEMIA_DEMO.html')) + ')', forget(T('slices/BOHEMIA_ALPHA_0_9.html')) && forget(T('slices/BOHEMIA_DEMO.html')));
  }

  /* M6 */
  const DEV = /\brule\b|\d+\s*(?:to|-|–)\s*\d+|_[a-z]|\bdraft\b|\bseed\b|perk_point|\bmain_quest\b|\{|\}/i;
  const said = [];
  DOC.lines.forEach(L => Object.keys(L.beats).forEach(k => { const B = L.beats[k]; if (!(B.options || []).some(o => (o.do || []).some(e => e.perk_point != null))) return;
    said.push(B.says, B.step); B.options.forEach(o => said.push(o.t, o.reply, o.story)); }));
  const CHIP = (T('slices/bohemia_quest_lines_map.js').match(/got\.push\('(\+1 [A-Z ]+)'\)/) || [])[1] || null;
  if (CHIP) said.push(CHIP);
  ok('M6 NO DEV TEXT on the moment (' + said.filter(Boolean).length + ' lines and the chip "' + CHIP + '")', !!CHIP && CHIP === '+1 PERK POINT' && said.filter(Boolean).every(s => !DEV.test(s)), said.filter(s => s && DEV.test(s)).join(' | '));

  if (process.env.ONE_FILES || PLANT) return done();

  /* ---------------- IN HIS GAME ---------------- */
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const PROF = process.env.ONE_PROFILE || 'phone_portrait', SHOT = process.env.ONE_SHOT || null; if (SHOT) fs.mkdirSync(SHOT, { recursive: true });
  const shot = async (page, n) => { if (SHOT) await page.screenshot({ path: path.join(SHOT, PROF + '_' + n + '.png') }); };
  const L0 = DOC.lines.find(l => l.id === 'the_sausage_maker');
  let d = null, d2 = null, FR = null; const errs = [];
  try {
    d = await drive.open({ profile: PROF, alpha: false, fog: false, keepCards: true, engage: true });
    let fr = d.fr, page = d.page; FR = fr;
    page.on('pageerror', e => errs.push(String(e && e.message || e).slice(0, 200)));
    await fr.waitForFunction(() => window.BohemiaQuestLinesMap && BohemiaQuestLinesMap.ready() && window.LOOP && LOOP.start && window.BohemiaRoadEvents && BohemiaRoadEvents.ready(), null, { timeout: 240000 });
    /* the quest side asks for the roster engine and its climbing numbers itself (a game opened by CONTINUE never loads it here) */
    await fr.waitForFunction(() => window.BohemiaRoster && BohemiaRoster.data && BohemiaRoster.data.xp, null, { timeout: 30000 });
    const days = async n => { await fr.evaluate(n => { try { loopClose(); } catch (e) {} for (let i = 0; i < n; i++) DAY.nextDay(); daySync(); BohemiaQuestLinesMap.tick(); }, n); await page.waitForTimeout(600); };
    const inMob = async () => { await fr.evaluate(() => { try { loopClose(); } catch (e) {} const b = ctBases()['Mob']; city.x = b.x | 0; city.y = b.y | 0; loopOpenTown({ name: 'Mob', x: b.x | 0, y: b.y | 0, tier: mapTierOf('Mob') }); }); };
    const cardFor = async (beat, ms) => { await fr.waitForFunction(b => document.getElementById('roadcard') && BohemiaQuestLinesMap.up() && BohemiaQuestLinesMap.up().beat === b, beat, { timeout: ms || 40000 }); await page.waitForTimeout(900); };
    const tapOpt = async i => { await fr.locator('#roadcard button[data-road="' + i + '"]').click(); await fr.waitForFunction(() => !BohemiaQuestLinesMap.up(), null, { timeout: 15000 }); await page.waitForTimeout(700); };
    const goOn = async () => { const b = fr.locator('#roadcard button', { hasText: 'GO ON' }); if (await b.count()) { await b.first().click(); await page.waitForTimeout(400); return true; } return false; };   /* an answer with nothing to decide is a feed post now (rule 398(b)): usually no card */
    /* G1: the road, every step a real tap on the card */
    await days(1); await fr.waitForFunction(() => { const t = BohemiaQuestLinesMap.tracker(); return t && t.id === 'the_sausage_maker'; }, null, { timeout: 20000 });
    const road = [];
    await inMob(); await cardFor('offer'); road.push('offer'); await tapOpt(1); await goOn();
    await days(4); await inMob(); await cardFor('ask_again'); road.push('ask_again'); await tapOpt(1); await goOn();
    await days(5); await inMob(); await cardFor('ines_asks_no'); road.push('ines_asks_no'); await tapOpt(1); await goOn();
    await cardFor('rack'); road.push('rack'); await tapOpt(1); await goOn();
    await cardFor('back'); road.push('back'); await shot(page, '1_behind_the_stall'); await tapOpt(1); await goOn();
    ok('G1 THE ROAD TO THE COLD ROOM by real taps on the cards: ' + road.join(' -> '), road.length === 5);
    /* G2: the cold room, in the same visit */
    await cardFor('the_rows', 20000);
    const c1 = await fr.evaluate(() => ({ card: window.__ROADEV_CARD, face: !!(window.BohemiaCrewFaces && BohemiaCrewFaces.has(window.__ROADEV_CARD.look)), text: document.querySelector('#roadcard .rctext').textContent, n: document.querySelectorAll('#roadcard button[data-road]').length }));
    await shot(page, '2_the_cold_room');
    await fr.locator('#roadcard button[data-road="0"]').click();
    /* his answer has nothing to decide, so it is a post on the phone's feed under his name (rule 398(b), WORLD 9), never a second card */
    await fr.waitForFunction(() => { const q = window.__ROADEV_QUIET; return q && /PERK POINT/.test(q.post || ''); }, null, { timeout: 15000 });
    await page.waitForTimeout(1500);
    const q2 = await fr.evaluate(() => window.__ROADEV_QUIET);
    let onPhone = null; for (const fx of page.frames()) { const t = await fx.evaluate(() => { const p = document.querySelector('#bohphone'); return p && p.getBoundingClientRect().width > 0 ? p.innerText.replace(/\s+/g, ' ') : null; }).catch(() => null); if (t) { onPhone = t; break; } }
    await shot(page, '3_his_answer_on_the_phone');
    const B = L0.beats.the_rows;
    ok('G2 THE COLD ROOM: ' + (c1.card && c1.card.name) + ' with his face says it (' + c1.n + ' choices); a real tap; his answer on the phone\'s feed: "' + (q2 && q2.post || '').slice(0, 120) + '"' + (onPhone && /PERK POINT/.test(onPhone) ? ', on the glass' : ', NOT on the glass'),
      c1.card && c1.face && c1.n === 2 && c1.text.indexOf(B.says.slice(0, 40)) >= 0 && q2 && q2.name === c1.card.name && (q2.post || '').indexOf(B.options[0].reply) >= 0 && /\(\+1 PERK POINT\)$/.test(q2.post || '') && !!onPhone && /PERK POINT/.test(onPhone), JSON.stringify({ c1, q2, onPhone: onPhone && onPhone.slice(0, 300) }));
    await goOn();
    /* G3: the book, once */
    const g3 = await fr.evaluate(() => ({ book: JSON.parse(localStorage.getItem('bohemia.perks.extra.v1') || '{}'), again: BohemiaRoster.grantPoint('line:the_sausage_maker:the_rows'), other: BohemiaRoster.grantPoint('line:the_cut_man:wait_ike'), log: (window.__QUEST_LINES || []).filter(x => x.perk_point) }));
    ok('G3 THE BOOK holds the beat (' + Object.keys((g3.book || {}).main || {}).join(', ') + '); again: ' + g3.again.why + ', another beat: ' + g3.other.why,
      Object.keys((g3.book || {}).main || {}).length === 1 && (g3.book.main || {})['line:the_sausage_maker:the_rows'] && g3.again.why === 'given' && g3.other.why === 'full' && g3.log.length === 1 && g3.log[0].ok, JSON.stringify(g3));
    /* G4: CREW */
    const crew = async (pg) => {
      for (const fx of pg.frames()) { const hit = await fx.evaluate(() => { const c = [...document.querySelectorAll('#bohphone .app[data-app=crew], .crew[role=button]')].find(e => e.getBoundingClientRect().width > 0); if (c) { c.click(); return true; } return false; }).catch(() => false); if (hit) break; }
      let R = null; for (let i = 0; i < 120 && !R; i++) { R = pg.frames().find(x => /ROSTER_SCREEN/.test(x.url())); if (R && !(await R.evaluate(() => window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready && BohemiaRosterScreen.state.crew.length).catch(() => false))) R = null; if (!R) await pg.waitForTimeout(250); }
      return R; };
    const read = R => R.evaluate(() => { const S = BohemiaRosterScreen.state, C = BohemiaRoster, i = S.crew.findIndex(m => m.main); BohemiaRosterScreen.choose(i); const m = S.crew[i];
      const earned = x => (x.points | 0) + C.spentOf(x);
      const same = S.crew.filter(x => !x.main && !x.dead && x.level === m.level && (x.perks || []).indexOf('student') < 0);
      return { name: m.name, level: m.level, points: m.points | 0, spent: C.spentOf(m), earned: earned(m), levels: C.pointsAt(m.level), hire: same[0] ? { name: same[0].name, earned: earned(same[0]) } : null,
        can: [].map.call(document.querySelectorAll('#ptree .pk.can'), e => e.dataset.perk).length, head: ((document.querySelector('#ptree em') || {}).textContent || '').trim() }; });
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
    let R = await crew(page);
    if (!R) ok('G4 CREW opens', false);
    else {
      await page.waitForTimeout(1200);
      const y = await read(R); await page.waitForTimeout(500);
      { const t = await R.$('#ptree'); if (t) await t.scrollIntoViewIfNeeded().catch(() => {}); } await page.waitForTimeout(600);
      await shot(page, '4_crew_you_one_more');
      ok('G4 CREW: ' + y.name + ' level ' + y.level + ' has ' + y.earned + ' points in all, his levels gave ' + y.levels + (y.hire ? ', ' + y.hire.name + ' at the same level ' + y.hire.earned : '') + '; "' + y.head + '", ' + y.can + ' perks lit',
        y.earned === y.levels + 1 && (!y.hire || y.hire.earned === y.levels) && y.points >= 1 && /POINTS? TO SPEND/.test(y.head) && y.can > 0, JSON.stringify(y));
      /* G5: a man taken to 12 the way a fight's recap hands XP; his ten points spent first, as a player would have */
      const v = await R.evaluate(async () => { const S = BohemiaRosterScreen.state, C = BohemiaRoster, i = S.crew.findIndex(m => !m.main && !m.dead), m = S.crew[i];
        BohemiaRosterScreen.afterFight([{ name: m.name, xpGained: C.xpFor(11) - (m.xp || 0) }]);
        while (m.rolls && m.rolls.length) C.raise(m, C.STATS.slice(0, C.data.xp.per_level.value.attributes_raised));
        for (let k = 0; k < 20 && m.points > 0; k++) { const can = C.perkChoices(m); if (!can.length || !C.takePerk(m, can[0].id, 1)) break; }
        const at11 = { level: m.level, points: m.points, perks: m.perks.length };
        BohemiaRosterScreen.afterFight([{ name: m.name, xpGained: C.xpFor(12) - m.xp }]);
        BohemiaRosterScreen.choose(i); await new Promise(r => setTimeout(r, 400));
        return { name: m.name, at11, level: m.level, points: m.points, perks: m.perks.length, head: ((document.querySelector('#ptree em') || {}).textContent || '').trim(), rolls: (m.rolls || []).length }; });
      { const t = await R.$('#ptree'); if (t) await t.scrollIntoViewIfNeeded().catch(() => {}); } await page.waitForTimeout(800);
      await shot(page, '5_a_man_at_twelve');
      ok('G5 A MAN AT 12: ' + v.name + ' spent his ten at 11 (' + v.at11.perks + ' perks, ' + v.at11.points + ' left), reached ' + v.level + ': ' + v.points + ' point, "' + v.head + '"',
        v.at11.level === 11 && v.at11.points === 0 && v.level === 12 && v.points === 1 && /1 POINT TO SPEND/.test(v.head), JSON.stringify(v));
    }
    /* G6: the same phone, again */
    const before = await page.evaluate(() => localStorage.getItem('bohemia.perks.extra.v1'));
    await fr.evaluate(() => { try { saveNow('gate'); } catch (e) {} }).catch(() => {}); await page.waitForTimeout(800);
    d2 = await drive.open({ again: d, profile: PROF, alpha: false, fog: false, keepCards: true, engage: true });
    fr = d2.fr; page = d2.page;
    await fr.waitForFunction(() => window.BohemiaQuestLinesMap && BohemiaQuestLinesMap.ready() && window.BohemiaRoster && BohemiaRoster.data && BohemiaRoster.data.xp, null, { timeout: 240000 });
    await page.waitForTimeout(2500);
    const R2 = await crew(page); let y2 = null;
    if (R2) { await page.waitForTimeout(1200); y2 = await read(R2); }
    const again = await fr.evaluate(() => { const r = BohemiaRoster.loadXp().then(() => BohemiaRoster.grantPoint('line:the_sausage_maker:the_rows')); return r; }).catch(e => ({ why: String(e) }));
    const t3 = await fr.evaluate(() => BohemiaQuestLinesMap.tracker());
    ok('G6 OPENED AGAIN ON THE SAME PHONE: ' + (y2 ? y2.name + ' level ' + y2.level + ' still ' + y2.earned + ' in all (his levels ' + y2.levels + ')' : 'no crew screen') + '; the beat behind him (' + (t3 && t3.story.slice(-1)[0] || '').slice(0, 60) + '); again: ' + again.why,
      !!y2 && y2.earned === y2.levels + 1 && again.why === 'given' && before === await page.evaluate(() => localStorage.getItem('bohemia.perks.extra.v1')) && t3 && t3.story.indexOf(L0.beats.the_rows.options[0].story) >= 0, JSON.stringify({ y2, again }));
    const err = await fr.evaluate(() => window.__QUEST_LINES_ERR || null).catch(() => null);
    ok('G7 NOTHING THREW (the page, the map\'s side)', !err && !errs.length, String(err) + ' ' + errs.join(' | '));
  } catch (e) {
    let tail = ''; try { tail = await FR.evaluate(() => JSON.stringify({ log: (window.__QUEST_LINES || []).slice(-6), err: window.__QUEST_LINES_ERR || null, card: window.__ROADEV_CARD ? { name: window.__ROADEV_CARD.name, text: String(window.__ROADEV_CARD.text || '').slice(0, 60) } : null, up: BohemiaQuestLinesMap.up(), roster: !!window.BohemiaRoster })); } catch (e2) {}
    console.log('  the map said: ' + tail); ok('IN HIS GAME ran to the end', false, (e && e.stack || e)); }
  try { if (d2 && d2 !== d) await d2.close(); } catch (e) {}
  try { if (d) await d.close(); } catch (e) {}
  done();
})();
