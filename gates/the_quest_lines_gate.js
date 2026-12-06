/* ==========================================================================
   THE QUEST LINES  (QUEST LINES ONE, 12/6/26; VAMILY rules 525, 526, 527, 388, 469, 522(d), 355, 455, 495(b), 512)

   Rule 525 (Paolo 12/6): 'quest line idea, the ability to make human sausages or whatever, some crazy shit like that'. Rule 526
   (LOCKED): the quest lines are MORBID REALISTIC, the radiant stays light. 9/20: A QUEST IS PEOPLE, PLACES AND THINGS; every word from
   a mouth with a face. This gate holds every line in records/target/BOHEMIA_QUEST_LINES.json to the engine and to his voice, and plays
   the first line, THE SAUSAGE MAKER, on his phone.
     Q1 THE FILE: every line validates against the engine (engine/bohemia_quest_lines.js validate: a start, people and places that
        exist, two or three choices a beat, every thread moves, every open/post/outcome/number named exists, every number has a why)
     Q2 THE VOICE (laws/BOHEMIA_LAW_THE_VOICE_11_17_26.md, rules 355, 455): every line a player reads is draft; no em dash; never
        'it pays'; nobody says Las Vegas; no new Spanish (rule 355, LOCKED 11/3: no new Spanglish line is written); no line over 320
        characters; every spoken line ends on a stop, a question or a shout
     Q3 THE ROADS: THE SAUSAGE MAKER played in node on its own engine, every ending reached by its own choices (refused, walked away,
        partner, turned in, the row saw it, the Church buried them, family); the partner is paid triple; the book needs the ledger;
        the weekly payment falls due on the clock; nothing shows before day 2
     Q4 THE NUMBERS: a body's price is the grinder's own meat at the stall's own price (home_base.json grinder x stall_prices.json),
        halved for his work; triple is three times it
     Q5 THE GRINDER HANDS THEM OVER (engine/bohemia_grinder.js freshDead, hand): the freshest people inside the hours, out of the pile
     Q6 THE FILES: the map loads the engine and the map's side after the road and the grinder; the jobs map rings the line's towns;
        the dead come home when a line wants them (the grinder's one condition); a new game forgets the line (the alpha's and the
        demo's forget list)
     Q7 ON HIS PHONE (the demo upright): day 1 nothing; day 2 the line begins; with no grinder and no buyer a won fight leaves its dead;
        walking into the Mob's town Wendell's face comes up on the stew row with two choices; a real tap on 'We'll bring them' puts his
        answer on the phone's feed; the map rings the Mob's town; a won fight now brings its dead home; back on the stew row his card
        says what the sale gives on its chip; a real tap on 'Pay us' pays 13 a body into the purse and the pile is empty; saved under
        the campaign; nothing threw
     P1 PLANTED: a line whose choice goes nowhere and never moves its thread: Q1 red
   node gates/the_quest_lines_gate.js      QL_FILES=1 the node legs only     QL_SHOT=dir the pictures (meet, sale, feed)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null && !c ? '  [' + String(w).slice(0, 900) + ']' : '')); return c; };
const done = () => { console.log('\nTHE QUEST LINES: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const T = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const DOC = JSON.parse(T('records/target/BOHEMIA_QUEST_LINES.json'));
const Q = require(path.join(ROOT, 'engine/bohemia_quest_lines.js'));
const G = require(path.join(ROOT, 'engine/bohemia_grinder.js'));

/* Q1 */
Q.setData(JSON.parse(JSON.stringify(DOC)));
const bad = Q.validate(DOC);
ok('Q1 THE FILE: ' + DOC.lines.length + ' line(s), ' + DOC.lines.map(L => L.id + ' ' + Object.keys(L.beats).length + ' beats').join(', ') + ', every one valid against the engine', DOC.lines.length >= 1 && !bad.length, bad.join(' | '));

/* Q2 */
{
  const said = [];
  DOC.lines.forEach(L => {
    Object.keys(L.beats).forEach(k => { const B = L.beats[k]; ['says', 'waits'].forEach(f => { if (B[f]) said.push([L.id + '.' + k + '.' + f, B[f], true]); });
      (B.options || []).forEach((o, i) => { said.push([L.id + '.' + k + '[' + i + ']', o.t, false]); if (o.reply) said.push([L.id + '.' + k + '[' + i + '].reply', o.reply, true]); }); });
    Object.keys(L.posts || {}).forEach(k => said.push([L.id + '.post.' + k, L.posts[k].txt, false]));
    Object.keys(L.people || {}).forEach(k => said.push([L.id + '.people.' + k, L.people[k].from, false]));
  });
  const SPANISH = /\b(hijo|mijo|mija|pues|vato|carnal|chingad\w*|pendej\w*|[oó]rale|oye|mira|dinero|comida|gracias|por favor|se[nñ]or|amigo|hermano|jefe|cabr[oó]n|qu[eé] pas[oa]|ay dios|dios m[ií]o|ese)\b/i;
  const why = [];
  said.forEach(([at, s, spoken]) => {
    if (/—|–/.test(s)) why.push(at + ': a dash');
    if (/\bit pays\b/i.test(s)) why.push(at + ": 'it pays'");
    if (/\bvegas\b/i.test(s)) why.push(at + ': says Vegas');
    if (SPANISH.test(s)) why.push(at + ': Spanish (' + s.match(SPANISH)[0] + ')');
    if (s.length > 320) why.push(at + ': ' + s.length + ' characters');
    if (spoken && !/[.?!]$/.test(s.trim())) why.push(at + ': ends on nothing');
  });
  const drafts = DOC.draft === true && DOC.lines.every(L => L.draft === true);
  const curse = said.filter(([, s, sp]) => sp && /\b(fuck\w*|shit|motherfucker|bitch)\b/i.test(s)).length;
  ok('Q2 THE VOICE: ' + said.length + ' lines read, every one draft, no dash, never "it pays", nobody says Vegas, no new Spanish, none over 320, every spoken line ends; ' + curse + ' of them curse in full (rule 467)', !why.length && drafts && curse >= 3, why.concat(drafts ? [] : ['not draft']).join(' | '));
}

/* Q3 */
const L0 = DOC.lines.find(L => L.id === 'the_sausage_maker');
const NUM = k => +L0.numbers[k].value;
function play(path0) {
  Q.setData(JSON.parse(JSON.stringify(DOC)));
  let st = Q.make('gate'), now = 1440 + 360, out = { pay: 0, food: 0, moods: [], posts: [], sold: 0, refused: [] };
  const f = (o) => Object.assign({ now, day: Math.floor(now / 1440), town: 'Mob', dead: [], bats: 500, best: { name: 'DESI', look: 'cast_1' } }, o || {});
  const take = r => { if (!r.ok) { out.refused.push(r.why); return r; } r.intents.forEach(x => { if (x.bats) out.pay += x.bats; if (x.food) out.food += x.food; if (x.mood) out.moods.push(x.mood.faction + ':' + x.mood.act); if (x.post) out.posts.push(x.post.id); if (x.sell_dead) out.sold += x.sell_dead.n; }); return r; };
  const early = Q.tick(st, f()); out.day1 = Object.keys(st.lines).length;
  now = 2 * 1440 + 360; Q.tick(st, f());
  path0.forEach(stp => {
    if (stp.wait) { now += stp.wait * 60; Q.tick(st, f()).forEach(x => { if (x.bats) out.pay += x.bats; if (x.post) out.posts.push(x.post.id); }); return; }
    const town = stp.town || 'Mob', dead = stp.dead ? Array.from({ length: stp.dead }, () => ({ min: now - (stp.age || 30) })) : [];
    const here = Q.here(st, f({ town, dead })).find(m => m.thread === stp.th);
    if (!here) { out.refused.push('nobody ' + stp.th + ' in ' + town); return; }
    if (stp.beat && here.beat !== stp.beat) out.refused.push('at ' + here.beat + ' not ' + stp.beat);
    take(Q.choose(st, f({ town, dead }), 'the_sausage_maker', stp.th, stp.i));
  });
  out.view = Q.view(st, f())[0]; out.st = st; out.early = early; return out;
}
const W = (i, beat, o) => Object.assign({ th: 'wendell', i, beat }, o || {});
const sell = (beat, age) => W(0, beat, { dead: 1, age: age || 30 });
const ROADS = {
  refused: [W(1, 'meet'), { wait: 72 }, W(1, 'ask_again')],
  walked_away: [W(0, 'meet'), sell('first_sale'), { wait: 48 }, W(1, 'more')],
  partner: [W(0, 'meet'), sell('first_sale'), { wait: 48 }, W(0, 'more'), sell('more_sale'), sell('more_sale'), { wait: 48 }, W(0, 'fresher'), sell('fresher_sale', 60), { wait: 48 }, W(0, 'certain_kind'), sell('partner_sale', 60), { wait: 48 }, { th: 'church', i: 0, beat: 'church_turns' }],
  turned_in: [W(0, 'meet'), sell('first_sale'), { wait: 48 }, W(0, 'more'), sell('more_sale'), sell('more_sale'), { wait: 48 }, W(0, 'fresher'), sell('fresher_sale', 60), { wait: 48 }, W(1, 'certain_kind'), { th: 'sal', i: 0, beat: 'sal_hears' }, { wait: 24 }, { th: 'sal', i: 0, beat: 'sal_done' }],
  the_row_saw_it: [W(0, 'meet'), sell('first_sale'), { wait: 48 }, W(1, 'more'), { wait: 72 }, { th: 'ines', i: 0, beat: 'ines_asks' }, { th: 'look', i: 1, beat: 'rack' }, { th: 'look', i: 0, beat: 'back' }, { th: 'ines', i: 0, beat: 'ines_reads' }, { th: 'sal', i: 0, beat: 'sal_book' }],
  the_church_buried_them: [W(0, 'meet'), sell('first_sale'), { wait: 48 }, W(1, 'more'), { wait: 72 }, { th: 'ines', i: 0, beat: 'ines_asks' }, { th: 'look', i: 0, beat: 'rack' }, { th: 'look', i: 0, beat: 'back' }, { th: 'ines', i: 1, beat: 'ines_reads' }, { th: 'church', i: 0, beat: 'amos_book', town: 'Church' }],
  family: [W(0, 'meet'), sell('first_sale'), { wait: 48 }, W(1, 'more'), { wait: 72 }, { th: 'ines', i: 0, beat: 'ines_asks' }, { th: 'look', i: 1, beat: 'rack' }, { th: 'look', i: 0, beat: 'back' }, { th: 'ines', i: 2, beat: 'ines_reads' }, W(1, 'blackmail'), { wait: 168 * 2 + 1 }]
};
{
  const res = {}, why = [];
  Object.keys(ROADS).forEach(k => { const r = res[k] = play(ROADS[k]); if (r.refused.length) why.push(k + ': ' + r.refused.join(', ')); if (r.view.outcome !== k) why.push(k + ': came to ' + r.view.outcome); });
  const pb = NUM('pay_body'), pk = NUM('pay_kind');
  const P = res.partner, C = res.the_church_buried_them, F = res.family, I = res.turned_in, B = res.the_row_saw_it;
  const facts = [
    ['nothing on day 1', P.day1 === 0],
    ['the partner sold 5 and was paid 4 x ' + pb + ' + ' + pk + ' = ' + P.pay, P.sold === 5 && P.pay === 4 * pb + pk],
    ['the Church turned on the partner (' + P.moods.join(' ') + ')', P.moods.join() === 'Church:attack_them,Church:offensive_action' && P.posts.indexOf('church_says') >= 0],
    ['the Mob paid ' + NUM('sal_bounty') + ' for his name and liked it', I.pay - 4 * pb === NUM('sal_bounty') && I.moods.indexOf('Mob:favor') >= 0 && I.posts.indexOf('no_links') >= 0],
    ['the book went to the Mob for ' + NUM('sal_book_bounty'), B.pay === pb + NUM('sal_book_bounty') && B.view.things.indexOf('ledger') < 0],
    ['the Church buried them for nothing but its word (' + C.moods.join(' ') + '), the jacket cost ' + NUM('jacket'), C.pay === pb - NUM('jacket') && C.moods.join() === 'Church:favor,Mob:minor_offensive_action' && C.view.things.indexOf('jacket') >= 0],
    ['family (he asked for twelve) pays ' + NUM('tithe_high') + ' a week on the clock (two weeks: ' + (F.pay - pb) + ')', F.pay - pb === 2 * NUM('tithe_high') && F.view.things.indexOf('ledger') >= 0 && F.posts.indexOf('ines_gone') >= 0],
    ['a refused line still loses a son (the tunnels thread opened)', !!res.refused.st.lines.the_sausage_maker.threads.ines]
  ];
  facts.forEach(([n, c]) => { if (!c) why.push(n); });
  /* the mother waits on the book: no choice without it */
  Q.setData(JSON.parse(JSON.stringify(DOC)));
  let st = Q.make('g2'), now = 2 * 1440; Q.tick(st, { now, day: 2 });
  const f = o => Object.assign({ now, day: 2, town: 'Mob', dead: [], bats: 0 }, o || {});
  Q.choose(st, f(), 'the_sausage_maker', 'wendell', 1); now += 73 * 60; Q.choose(st, f(), 'the_sausage_maker', 'wendell', 1); now += 97 * 60;
  Q.choose(st, f(), 'the_sausage_maker', 'ines', 0);
  const ir = Q.here(st, f()).find(m => m.thread === 'ines'), rk = Q.here(st, f()).find(m => m.thread === 'look');
  if (!ir || ir.ready || ir.options.length || ir.waits !== L0.beats.ines_reads.waits) why.push('the mother asked before the book');
  if (!rk || !rk.options[0].off) why.push('the jacket was not dim with no batteries');
  ok('Q3 THE ROADS: all seven endings reached by his own choices (' + Object.keys(res).map(k => k + ' ' + res[k].pay + ' bat').join(', ') + '); ' + facts.length + ' facts on the way; the mother waits on the book; what he cannot afford stands dim', !why.length, why.join(' | '));
}

/* Q4 */
{
  const HB = JSON.parse(T('records/target/bb/home_base.json')).grinder, SP = JSON.parse(T('records/target/bb/stall_prices.json'));
  const nights = +HB.body_kg.value * +HB.meat_share.value * +HB.cure_keep.value / 0.5;
  const want = Math.round(nights * +SP.goods.food.buy.value * +SP.sell_share.value * 0.5);
  ok('Q4 THE NUMBERS: a body is ' + nights.toFixed(1) + ' nights of food, the stall pays ' + Math.round(nights * 2 * 0.5) + ' for that, he gives half: ' + want + ' (the file ' + NUM('pay_body') + '); triple ' + NUM('pay_kind') + ', links ' + NUM('links_body') + ' and ' + NUM('links_kind'),
    NUM('pay_body') === want && NUM('pay_kind') === 3 * NUM('pay_body') && NUM('links_kind') === 3 * NUM('links_body') && Object.keys(L0.numbers).every(k => L0.numbers[k].why && L0.numbers[k].unit));
}

/* Q5 */
{
  G.setData({ grinder: { keep_h: { value: 24 }, body_kg: { value: 62 } } });
  const s = G.make(); s.pile = [{ kind: 'man', kg: 62, min: 1000 }, { kind: 'man', kg: 62, min: 1400 }, { kind: 'beast', kg: 40, min: 1400 }, { kind: 'man', kg: 62, min: -200 }];
  const fr6 = G.freshDead(s, 1440, 6).length, h = G.hand(s, { n: 5, fresh_h: 24, min: 1440 });
  ok('Q5 THE GRINDER HANDS THEM OVER: inside six hours ' + fr6 + ' of the people, inside a day ' + h.n + ' handed (' + h.kg + ' kg), the one past a day thrown out, the beast left', fr6 === 1 && h.n === 2 && h.kg === 124 && s.pile.length === 1 && s.pile[0].kind === 'beast');
}

/* Q6 */
{
  const CW = T('slices/BOHEMIA_CITY_WORLD.html'), JK = T('slices/bohemia_job_kinds.js'), AL = T('slices/BOHEMIA_ALPHA_0_9.html'), DM = T('slices/BOHEMIA_DEMO.html');
  const iE = CW.indexOf('src="../engine/bohemia_quest_lines.js"'), iM = CW.indexOf('src="bohemia_quest_lines_map.js"'), iR = CW.indexOf('src="bohemia_road_events.js"'), iG = CW.indexOf('src="../engine/bohemia_grinder.js"');
  const forget = s => /'bohemia\.questlines\.v1'\]\.forEach\(function\(k\)\{ try\{ localStorage\.removeItem\(k\)/.test(s);
  ok('Q6 THE FILES: the map loads the rules then the map\'s side, after the road and the grinder; the jobs map rings the lines\' towns; the dead come home when a line wants them; NEW GAME forgets the lines (alpha and demo)',
    iE > 0 && iM > iE && iR > 0 && iR < iE && iG > 0 && iG < iE && /BohemiaQuestLinesMap\.places\(\)\.forEach/.test(JK) && /grindStands\(\) \|\| \(window\.BohemiaQuestLinesMap && BohemiaQuestLinesMap\.wants\('dead'\)\)/.test(CW) && forget(AL) && forget(DM),
    [iE, iM, iR, iG, forget(AL), forget(DM)].join(' '));
}

/* P1 */
{
  const D2 = JSON.parse(JSON.stringify(DOC)); const B = D2.lines[0].beats.meet;
  B.options[0].next = 'nowhere'; B.options[1] = { t: 'Stand there.' };
  const b2 = Q.validate(D2);
  ok('P1 PLANTED: a choice to nowhere and a choice that never moves its thread: Q1 goes red (' + b2.length + ' found)', b2.some(x => /next to nowhere/.test(x)) && b2.some(x => /never moves/.test(x)));
}

if (process.env.QL_FILES) done();

/* Q7 */
(async () => {
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const SHOT = process.env.QL_SHOT || null; if (SHOT) fs.mkdirSync(SHOT, { recursive: true });
  let d = null, errs = [];
  try {
    d = await drive.open({ profile: 'phone_portrait', alpha: false, fog: false, keepCards: true, engage: true });
    const fr = d.fr, page = d.page;
    page.on('pageerror', e => { const m = String(e && e.message || e); if (/quest_lines|QuestLines/i.test(m + (e.stack || ''))) errs.push(m); });
    await fr.waitForFunction(() => window.BohemiaQuestLinesMap && BohemiaQuestLinesMap.ready() && window.LOOP && LOOP.start && window.BohemiaRoadEvents && BohemiaRoadEvents.ready() && grindReady(), null, { timeout: 240000 });
    const v1 = await fr.evaluate(() => ({ day: DAY.day | 0, view: BohemiaQuestLinesMap.view() }));
    ok('Q7a DAY 1: nothing has begun (day ' + v1.day + ')', v1.day === 1 && v1.view.length === 1 && v1.view[0].begun === false, JSON.stringify(v1));
    await fr.evaluate(() => { while ((DAY.day | 0) < 2) DAY.nextDay(); daySync(); });
    await fr.waitForFunction(() => (BohemiaQuestLinesMap.view()[0] || {}).begun === true, null, { timeout: 15000 });
    const noBuyer = await fr.evaluate(() => ({ stands: grindStands(), wants: BohemiaQuestLinesMap.wants('dead'), r: grindFightHome({ outcome: { victory: true, bodies: [{}, {}, {}] } }) }));
    ok('Q7b DAY 2: the line has begun; no grinder of his own and nobody buying: a won fight leaves its dead where they fell', noBuyer.stands === false && noBuyer.wants === false && noBuyer.r === null, JSON.stringify(noBuyer));
    const openMob = () => fr.evaluate(() => { try { loopClose(); } catch (e) {} const b = ctBases()['Mob']; city.x = b.x | 0; city.y = b.y | 0; loopOpenTown({ name: 'Mob', x: b.x | 0, y: b.y | 0, tier: mapTierOf('Mob') }); });
    await openMob();
    await fr.waitForFunction(() => document.getElementById('roadcard') && BohemiaQuestLinesMap.up() && BohemiaQuestLinesMap.up().beat === 'meet', null, { timeout: 30000 });
    await page.waitForTimeout(1200);
    const c1 = await fr.evaluate(() => ({ card: window.__ROADEV_CARD, face: !!(window.BohemiaCrewFaces && BohemiaCrewFaces.has(window.__ROADEV_CARD.look)), text: document.querySelector('#roadcard .rctext').textContent, n: document.querySelectorAll('#roadcard button[data-road]').length }));
    ok('Q7c THE STEW ROW: walking into the Mob\'s town, ' + (c1.card || {}).name + ' comes up with his face (' + (c1.card || {}).look + '), his line and ' + c1.n + ' choices', c1.card && c1.card.name === 'WENDELL' && c1.face && c1.n === 2 && c1.text === L0.beats.meet.says, JSON.stringify(c1).slice(0, 400));
    if (SHOT) await page.screenshot({ path: path.join(SHOT, 'meet.png') });
    await fr.locator('#roadcard button[data-road="0"]').click();
    await fr.waitForFunction(() => !BohemiaQuestLinesMap.up(), null, { timeout: 10000 });
    const said = await fr.evaluate(() => (BohemiaFeed.read({ limit: 30 }) || []).filter(p => /Inside a day, bro/.test(p.text)).map(p => p.handle + ' ' + p.text));
    const v2 = await fr.evaluate(() => BohemiaQuestLinesMap.view()[0]);
    ok('Q7d A REAL TAP on "We\'ll bring them.": his answer is on the phone\'s feed (' + said[0] + '); the line waits for the dead at the stall', said.length === 1 && v2.threads.some(t => t.beat === 'first_sale'), JSON.stringify(v2).slice(0, 300));
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
    await page.waitForTimeout(1500);
    const mk = await fr.evaluate(() => (window.__JOB_MARKS || []).filter(m => /^line:/.test(m.id)).map(m => m.id + ' ' + m.name));
    ok('Q7e THE MAP rings the Mob\'s town where Wendell waits (' + mk.join(', ') + ')', mk.some(x => /^line:the_sausage_maker:wendell WENDELL/.test(x)), JSON.stringify(mk));
    const home = await fr.evaluate(() => ({ stands: grindStands(), r: grindFightHome({ outcome: { victory: true, bodies: [{}, {}, {}] } }), men: grindSt().pile.filter(p => p.kind === 'man').length, crew: crewCount() }));
    ok('Q7f A WON FIGHT NOW BRINGS ITS DEAD HOME (no grinder of his own; a buyer waits): ' + home.men + ' carried by a crew of ' + home.crew, home.stands === false && home.r && home.r.took >= 1 && home.men === home.r.took, JSON.stringify(home));
    const bats0 = await fr.evaluate(() => loopBats());
    await openMob();
    await fr.waitForFunction(() => document.getElementById('roadcard') && BohemiaQuestLinesMap.up() && BohemiaQuestLinesMap.up().beat === 'first_sale', null, { timeout: 30000 });
    await page.waitForTimeout(1200);
    const c2 = await fr.evaluate(() => ({ text: document.querySelector('#roadcard .rctext').textContent, chips: Array.from(document.querySelectorAll('#roadcard button[data-road]')).map(b => b.textContent) }));
    const want = home.men * NUM('pay_body');
    ok('Q7g BACK ON THE STEW ROW: "' + c2.text.slice(0, 40) + '..." and each choice says what it gives (' + c2.chips.join(' | ') + ')', c2.text === L0.beats.first_sale.says && c2.chips[0].indexOf('+' + want + ' BAT') >= 0 && c2.chips[1].indexOf('+' + home.men * NUM('links_body') + ' FOOD') >= 0, JSON.stringify(c2));
    if (SHOT) await page.screenshot({ path: path.join(SHOT, 'sale.png') });
    await fr.locator('#roadcard button[data-road="0"]').click();
    await fr.waitForFunction(() => !BohemiaQuestLinesMap.up(), null, { timeout: 10000 });
    await page.waitForTimeout(600);
    const after = await fr.evaluate(() => ({ bats: loopBats(), men: grindSt().pile.filter(p => p.kind === 'man').length, view: BohemiaQuestLinesMap.view()[0], rec: JSON.parse(localStorage.getItem('bohemia.questlines.v1') || 'null'), camp: window.BohemiaTownClock ? BohemiaTownClock.campaign() : null }));
    ok('Q7h A REAL TAP on "Pay us.": ' + (after.bats - bats0) + ' batteries into the purse for ' + home.men + ' (13 a body), the pile empty, ' + after.view.sold + ' sold, saved under the campaign',
      after.bats - bats0 === want && after.men === 0 && after.view.sold === home.men && after.rec && after.rec.campaign === String(after.camp) && after.rec.lines.the_sausage_maker.n.sold === home.men, JSON.stringify({ d: after.bats - bats0, want, men: after.men, sold: after.view.sold, camp: after.camp, rc: after.rec && after.rec.campaign }));
    if (SHOT) {
      let host = null; for (const f of page.frames()) { try { if (await f.evaluate(() => !!(window.BohemiaPhone && BohemiaPhone.isHost))) { host = f; break; } } catch (e) {} }
      await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
      try { await host.evaluate(() => BohemiaPhone.open('feed')); } catch (e) {}
      await page.waitForTimeout(1500); await page.screenshot({ path: path.join(SHOT, 'feed.png') });
    }
    const err = await fr.evaluate(() => window.__QUEST_LINES_ERR || null);
    ok('Q7i NOTHING THREW (the map\'s side and the page)', !err && !errs.length, String(err) + ' ' + errs.join(' | '));
  } catch (e) { ok('Q7 ON HIS PHONE ran to the end', false, e && e.stack || e); }
  try { if (d) await d.close(); } catch (e) {}
  done();
})();
