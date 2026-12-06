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
     Q4 THE NUMBERS: a sack's price is its full worth in WORLD TWENTY-SEVEN's data (records/target/bb/carcass.json people.stash.worth),
        where a stall gives half (stall_prices.json sell_share); triple is three times it
     Q5 ONE PILE OF THE SAME DEAD: the line buys the mystery meat's sacks through their owner (slices/bohemia_carcass.js meatHeld,
        handMeat); the grinder's carry asks no line any more and its buyer helpers are gone (BUILD 12/6k's stopgap, retired)
     Q6 THE FILES: the map loads the engine and the map's side after the road and the grinder; the jobs map rings the line's towns;
        a new game forgets the line (the alpha's and the demo's forget list)
     Q7 ON HIS PHONE (the demo upright): day 1 nothing; day 2 the line begins with no mystery meat in the stash; walking into the
        Mob's town Wendell's face comes up on the stew row with two choices; a real tap on 'We'll bring them' puts his answer on the
        phone's feed; the map rings the Mob's town; a won fight against people leaves its bundle and one tap bags the mystery meat;
        back on the stew row his card says what the sale gives on its chip; a real tap on 'Pay us' pays 8 a sack into the purse and
        the sacks are gone from the stash; saved under the campaign; nothing threw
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

/* Q2b */
{
  const MIX = (() => { const w = {}; const src = T('engine/bohemia_people_mix.js'); new Function('root', src.replace(/^\(function \(root\) \{/, 'return (function (root) {').replace(/\}\)\(typeof window[^;]*;?\s*$/, '})(root);'))(w); return w.BOHEMIA_PEOPLE_MIX; })();
  const looks = new Set((MIX && MIX.people || []).map(x => x.look)), gangs = new Set((MIX && MIX.people || []).map(x => x.gang));
  const TOWNS = ['Anarchists', 'Blues', 'Caravans', 'Cartel', 'Church', 'Colorful', 'Homeless', 'Mob', 'Network', 'Reds', 'Remnants', 'Trades', 'Volunteers'];
  const draws = l => looks.has(l) || (/^faction_([a-z]+)$/.test(l) && gangs.has(l.slice(8)));
  const bad2 = [];
  DOC.lines.forEach(L => Object.keys(L.people || {}).forEach(k => { const P = L.people[k]; if (P.look === '{best_look}') return;
    const roles = (L.cast && L.cast.roles) || [], tries = roles.length ? TOWNS.map(t => roles.reduce((o, r) => (o[r] = t, o), {})) : [{}];
    tries.forEach(c => { const l = String(P.look).replace(/\{([a-z]+)_low\}/g, (m, r) => String(c[r] || '').toLowerCase()); if (!draws(l)) bad2.push(L.id + '.' + k + ' ' + l); }); }));
  ok('Q2b EVERY FACE DRAWS: every person\'s look is a rolled person or a gang face in the valley\'s people mix, for every town a cast can name (' + looks.size + ' faces, ' + gangs.size + ' gangs); a blank face is the defect (Paolo 9/14)', looks.size > 50 && !bad2.length, [...new Set(bad2)].slice(0, 12).join(' | '));
}

/* Q3 */
const L0 = DOC.lines.find(L => L.id === 'the_sausage_maker');
const NUM = k => +L0.numbers[k].value;
/* the economy's one price for a sack (ECONOMY TEN, engine/bohemia_stall_prices.js meatPays over stall_prices.json meat): what the Mob's
   stew pot, a fortress, pays for a fresh 37 kg sack of mystery meat; the gate's roads sell 37 kg sacks */
const SPM = require(path.join(ROOT, 'engine/bohemia_stall_prices.js')), SPD = JSON.parse(T('records/target/bb/stall_prices.json'));
const POT = (kg, place, tier, turning) => SPM.meatPays(SPD, 'mystery', { kg, place, tier: tier || 'fortress', turning: !!turning });
const P37 = POT(37, 'Mob').pays;
function play(path0) {
  Q.setData(JSON.parse(JSON.stringify(DOC)));
  let st = Q.make('gate'), now = 1440 + 360, out = { pay: 0, food: 0, moods: [], posts: [], sold: 0, refused: [] };
  const f = (o) => Object.assign({ now, day: Math.floor(now / 1440), town: 'Mob', dead: [], bats: 500, best: { name: 'DESI', look: 'cast_1' } }, o || {});
  const take = r => { if (!r.ok) { out.refused.push(r.why); return r; } r.intents.forEach(x => { if (x.bats) out.pay += x.bats; if (x.food) out.food += x.food; if (x.mood) out.moods.push(x.mood.faction + ':' + x.mood.act); if (x.post) out.posts.push(x.post.id);
    if (x.sell_dead) { out.sold += x.sell_dead.n; if (x.sell_dead.pay === 'stew') { const v = x.sell_dead.n * P37 * (x.sell_dead.times || 1); if (x.sell_dead.links != null) out.food += Math.round(v * x.sell_dead.links); else out.pay += Math.round(v); } } }); return r; };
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
  out.view = Q.view(st, f()).find(v => v.id === 'the_sausage_maker'); out.st = st; out.early = early; return out;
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
  const pb = P37, pk = NUM('kind_times') * P37;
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
  const church = POT(37, 'Church', 'town'), turning = POT(37, 'Mob', 'fortress', true).pays, food = +SPD.goods.food.buy.value;
  const sells = [].concat(...['first_sale', 'more_sale', 'fresher_sale', 'partner_sale'].map(k => L0.beats[k].options.map(o => (o.do || []).find(e => e.sell_dead)).filter(Boolean).map(e => e.sell_dead)));
  ok('Q4 THE NUMBERS ARE THE ECONOMY\'S: every sale of Wendell\'s pays what his town\'s stew pot pays (meatPays: a fresh 37 kg sack at the Mob\'s fortress pot ' + P37 + ', turning ' + turning + ', the Church refuses it), triple ' + NUM('kind_times') + ' times that for a certain kind, links ' + NUM('links_a_battery') + ' a night a battery (the stall sells a night for ' + food + '): no price of his own',
    sells.length === 8 && sells.every(x => x.pay === 'stew' && !('bats_each' in x) && !('food_each' in x)) && P37 > 0 && turning < P37 && church.refused === true && NUM('kind_times') === 3 && NUM('links_a_battery') > 1 / food && Object.keys(L0.numbers).every(k => L0.numbers[k].why && L0.numbers[k].unit),
    JSON.stringify({ P37, turning, church, n: sells.length }));
}

/* Q5 */
{
  const MS = T('slices/bohemia_quest_lines_map.js'), CA = T('slices/bohemia_carcass.js'), CW5 = T('slices/BOHEMIA_CITY_WORLD.html');
  const why5 = [];
  if (!/C\.meatHeld\('mystery'\)/.test(MS) || !/BohemiaCarcass\.handMeat\('mystery'/.test(MS)) why5.push('the line does not read and hand the sacks through their owner');
  if (!/meatHeld: meatHeld, handMeat: handMeat/.test(CA)) why5.push('the carcass module does not hand them');
  if (G.freshDead || G.hand) why5.push('the grinder still carries buyer helpers');
  if (/BohemiaQuestLinesMap/.test(CW5) && /grindFightHome[\s\S]{0,200}BohemiaQuestLinesMap/.test(CW5)) why5.push('the grinder\'s carry still asks a line');
  if (!/if \(!grindReady\(\) \|\| !grindStands\(\)\) return null;/.test(CW5)) why5.push('the grinder\'s condition is not its own');
  if (/grindSt\(|BohemiaGrinder/.test(MS)) why5.push('the line still reads the grinder');
  ok('Q5 ONE PILE OF THE SAME DEAD: the line buys WORLD TWENTY-SEVEN\'s mystery meat through its owner (meatHeld, handMeat); the grinder asks no line and its buyer helpers are gone', !why5.length, why5.join(' | '));
}

/* Q6 */
{
  const CW = T('slices/BOHEMIA_CITY_WORLD.html'), JK = T('slices/bohemia_job_kinds.js'), AL = T('slices/BOHEMIA_ALPHA_0_9.html'), DM = T('slices/BOHEMIA_DEMO.html');
  const iE = CW.indexOf('src="../engine/bohemia_quest_lines.js"'), iM = CW.indexOf('src="bohemia_quest_lines_map.js"'), iR = CW.indexOf('src="bohemia_road_events.js"'), iG = CW.indexOf('src="../engine/bohemia_grinder.js"');
  const forget = s => /\[[^\]]*'bohemia\.questlines\.v1'[^\]]*\]\.forEach\(function\(k\)\{ try\{ localStorage\.removeItem\(k\)/.test(s);   /* anywhere in NEW GAME's list (other lanes append after it) */
  ok('Q6 THE FILES: the map loads the rules then the map\'s side, after the road and the grinder; the jobs map rings the lines\' towns; NEW GAME forgets the lines (alpha and demo)',
    iE > 0 && iM > iE && iR > 0 && iR < iE && iG > 0 && iG < iE && /BohemiaQuestLinesMap\.places\(\)\.forEach/.test(JK) && forget(AL) && forget(DM),
    [iE, iM, iR, iG, forget(AL), forget(DM)].join(' '));
}

/* P1 */
{
  const D2 = JSON.parse(JSON.stringify(DOC)); const B = D2.lines[0].beats.meet;
  B.options[0].next = 'nowhere'; B.options[1] = { t: 'Stand there.' };
  const b2 = Q.validate(D2);
  ok('P1 PLANTED: a choice to nowhere and a choice that never moves its thread: Q1 goes red (' + b2.length + ' found)', b2.some(x => /next to nowhere/.test(x)) && b2.some(x => /never moves/.test(x)));
}

/* Q8 */
{
  const L2 = DOC.lines.find(L => L.id === 'twelve_hands') || { beats: {}, numbers: {} };
  const TOWNS = ['Anarchists', 'Blues', 'Caravans', 'Cartel', 'Church', 'Colorful', 'Homeless', 'Mob', 'Network', 'Reds', 'Remnants', 'Trades', 'Volunteers'];
  const LEAD = { Trades: { name: 'KEN ORTIZ, THE FOREMAN', look: 'person_trades_2' } };
  const N2 = k => +((L2.numbers || {})[k] || {}).value;
  function play2(acts, steps, bats) {
    Q.setData(JSON.parse(JSON.stringify(DOC)));
    let st = Q.make('g3'), now = 0, day = 1;
    const f = o => Object.assign({ now, day, town: null, dead: [], bats: bats == null ? 400 : bats, towns: TOWNS, acts, leaders: LEAD, best: { name: 'DESI', look: 'cast_1' } }, o || {});
    const out = { pay: 0, moods: [], posts: [], refused: [], names: [] };
    for (day = 1; day <= 12 && !st.lines.twelve_hands; day++) { now = day * 1440 + 360; Q.tick(st, f()); }
    const ls = st.lines.twelve_hands; out.began = day - 1; if (!ls) return out; out.cast = ls.cast;
    steps.forEach(stp => {
      if (stp.wait) { now += stp.wait * 60; Q.tick(st, f()).forEach(x => { if (x.post) out.posts.push(x.post.id + ' ' + x.post.who + ' ' + x.post.txt); }); return; }
      const town = ls.cast[stp.role], h = Q.here(st, f({ town })).find(m => m.thread === stp.th);
      if (!h) { out.refused.push('nobody ' + stp.th + ' in ' + town); return; }
      out.names.push(h.who.name); if (stp.see) out.seen = h;
      const r = Q.choose(st, f({ town }), 'twelve_hands', stp.th, stp.i);
      if (!r.ok) { out.refused.push(stp.th + ' ' + r.why); return; }
      r.intents.forEach(x => { if (x.bats) out.pay += x.bats; if (x.mood) out.moods.push(x.mood.faction + ':' + x.mood.act); if (x.post) out.posts.push(x.post.id + ' ' + x.post.who + ' ' + x.post.txt); });
    });
    out.view = Q.view(st, f()).find(v => v.id === 'twelve_hands'); return out;
  }
  const WEB = [{ id: 'trade', a: 'Mob', b: 'Reds', day: 2 }, { id: 'debt_of_bodies', a: 'Trades', b: 'Homeless', day: 3 }];
  const C = 'creditor', D = 'debtor';
  const roads = {
    the_twelve_went: [WEB, [{ th: 'reds', role: C, i: 0, see: 1 }, { th: 'yard', role: C, i: 0 }, { th: 'blues', role: D, i: 0 }, { th: 'reds', role: C, i: 0 }, { wait: 241 }]],
    the_dead_on_the_list: [[], [{ th: 'reds', role: C, i: 1 }, { wait: 48 }, { th: 'blues', role: D, i: 2 }, { th: 'look', role: D, i: 0 }, { th: 'blues', role: D, i: 0 }, { th: 'reds', role: C, i: 1 }, { wait: 24 }, { th: 'reds', role: C, i: 0 }]],
    bought_them_out: [WEB, [{ th: 'reds', role: C, i: 0 }, { th: 'blues', role: D, i: 1 }, { th: 'reds', role: C, i: 1 }, { wait: 24 }, { th: 'reds', role: C, i: 0 }, { wait: 169 }]],
    they_took_fifteen: [WEB, [{ th: 'reds', role: C, i: 0 }, { wait: 169 }, { th: 'reds', role: C, i: 0 }]],
    kept_the_list: [WEB, [{ th: 'reds', role: C, i: 0 }, { th: 'blues', role: D, i: 0 }, { th: 'reds', role: C, i: 2 }, { wait: 13 }]]
  };
  const res = {}, why = [];
  Object.keys(roads).forEach(k => { const r = res[k] = play2(roads[k][0], roads[k][1]); if (r.refused.length) why.push(k + ': ' + r.refused.join(', ')); if (!r.view || r.view.outcome !== k) why.push(k + ': came to ' + (r.view && r.view.outcome)); });
  const W1 = res.the_twelve_went, DL = res.the_dead_on_the_list, BO = res.bought_them_out, TF = res.they_took_fifteen;
  const facts = [
    ['nothing before day 4; the web\'s debt of bodies casts it (Trades take the Homeless, day ' + W1.began + ')', W1.began === 4 && W1.cast.creditor === 'Trades' && W1.cast.debtor === 'Homeless'],
    ['no debt in the web: the Reds on the Blues from day 8 (day ' + DL.began + ')', DL.began === 8 && DL.cast.creditor === 'Reds' && DL.cast.debtor === 'Blues'],
    ['the creditor\'s own leader speaks (' + W1.names[0] + '), the fallback\'s collector has a name (' + DL.names[0] + ')', W1.names[0] === 'KEN ORTIZ, THE FOREMAN' && DL.names[0] === 'THE COLLECTOR'],
    ['the words name the cast ("' + (W1.seen ? W1.seen.says.slice(0, 40) : '') + '...")', !!W1.seen && /^The Homeless ran/.test(W1.seen.says) && W1.posts.some(x => /^twelve_walk @homeless_longhouse .*trades yard/.test(x))],
    ['the list paid ' + N2('courier') + ' and the twelve walked; one came home ten days later', W1.pay === N2('courier') && W1.posts.some(x => /^blue_gums/.test(x)) && W1.moods.join() === 'Trades:civilian_contract_done'],
    ['the dead on the list: twenty-four taken a day later', DL.posts.some(x => /^took_24/.test(x)) && DL.moods.indexOf('Reds:offensive_action') >= 0],
    ['the buy-out cost ' + N2('buyout') + ', not yet kept its clock, the debtor +30', BO.pay === -N2('buyout') && BO.moods.filter(x => x === 'Homeless:favor').length === 2 && BO.posts.some(x => /^spring @trades_ledger/.test(x))],
    ['a week with no list: they took fifteen', TF.posts.some(x => /^reds_at_gate/.test(x)) && TF.moods.join() === 'Trades:offensive_action']
  ];
  facts.forEach(([n, c]) => { if (!c) why.push(n); });
  const poor = play2(WEB, [{ th: 'reds', role: C, i: 0 }, { th: 'blues', role: D, i: 1 }, { th: 'reds', role: C, i: 0, see: 1 }], 100);
  if (!poor.seen || !poor.seen.options[0].off) why.push('the buy-out was not dim at 100 batteries');
  ok('Q8 TWELVE HANDS: five endings reached by his own choices (' + Object.keys(res).map(k => k + ' ' + res[k].pay).join(', ') + '); ' + facts.length + ' facts: it rides FACTIONS TWO\'s web (rule 527(f)) or falls back to the Reds on the Blues', !why.length, why.join(' | '));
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
    ok('Q7a DAY 1: nothing has begun (day ' + v1.day + ')', v1.day === 1 && v1.view.length >= 2 && v1.view.every(v => v.begun === false), JSON.stringify(v1));
    await fr.evaluate(() => { while ((DAY.day | 0) < 2) DAY.nextDay(); daySync(); });
    await fr.waitForFunction(() => (BohemiaQuestLinesMap.view().find(v => v.id === 'the_sausage_maker') || {}).begun === true, null, { timeout: 15000 });
    const none = await fr.evaluate(() => ({ sacks: BohemiaCarcass.meatHeld('mystery').length, ready: BohemiaCarcass.ready() }));
    ok('Q7b DAY 2: the line has begun; the stash holds no mystery meat yet (' + none.sacks + ')', none.sacks === 0 && none.ready, JSON.stringify(none));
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
    const v2 = await fr.evaluate(() => BohemiaQuestLinesMap.view().find(v => v.id === 'the_sausage_maker'));
    ok('Q7d A REAL TAP on "We\'ll bring them.": his answer is on the phone\'s feed (' + said[0] + '); the line waits for the dead at the stall', said.length === 1 && v2.threads.some(t => t.beat === 'first_sale'), JSON.stringify(v2).slice(0, 300));
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
    await page.waitForTimeout(1500);
    const mk = await fr.evaluate(() => (window.__JOB_MARKS || []).filter(m => /^line:/.test(m.id)).map(m => m.id + ' ' + m.name));
    ok('Q7e THE MAP rings the Mob\'s town where Wendell waits (' + mk.join(', ') + ')', mk.some(x => /^line:the_sausage_maker:wendell WENDELL/.test(x)), JSON.stringify(mk));
    /* a won fight against three of theirs (WORLD TWENTY-SEVEN's own fight end: the bundle under a tarp), and his one tap on it */
    const home = await fr.evaluate(() => { const C = BohemiaCarcass, n0 = C.state().list.length;
      C.fightHome({ outcome: { victory: true, bodies: [{}, {}, {}] }, at: { gx: city.x | 0, gy: city.y | 0 } });
      const k = C.state().list.slice(n0).filter(c => c.people)[0], took = k ? C.take(k.id) : false;
      return { kill: !!k, took: !!took, men: BohemiaCarcass.meatHeld('mystery').length, sacks: BohemiaCarcass.meatHeld('mystery').map(m => m.kg + ' kg, ' + m.age + ' min') }; });
    ok('Q7f A WON FIGHT AGAINST PEOPLE leaves its bundle and one tap bags the meat: ' + home.men + ' sack(s) of mystery meat in the stash (' + home.sacks.join('; ') + ')', home.kill && home.took && home.men >= 1, JSON.stringify(home));
    const bats0 = await fr.evaluate(() => loopBats());
    await openMob();
    await fr.waitForFunction(() => document.getElementById('roadcard') && BohemiaQuestLinesMap.up() && BohemiaQuestLinesMap.up().beat === 'first_sale', null, { timeout: 30000 });
    await page.waitForTimeout(1200);
    const c2 = await fr.evaluate(() => ({ text: document.querySelector('#roadcard .rctext').textContent, chips: Array.from(document.querySelectorAll('#roadcard button[data-road]')).map(b => b.textContent) }));
    const held = await fr.evaluate(() => ({ sacks: BohemiaCarcass.meatHeld('mystery'), tier: mapTierOf('Mob') }));
    const each = held.sacks.map(m => POT(m.kg, 'Mob', held.tier, false).pays), want = each.reduce((a, b) => a + b, 0), wantFood = Math.round(want * NUM('links_a_battery'));
    ok('Q7g BACK ON THE STEW ROW: "' + c2.text.slice(0, 40) + '..." and each choice says what it gives (' + c2.chips.join(' | ') + ')', c2.text === L0.beats.first_sale.says && c2.chips[0].indexOf('+' + want + ' BAT') >= 0 && c2.chips[1].indexOf('+' + wantFood + ' FOOD') >= 0, JSON.stringify(c2));
    if (SHOT) await page.screenshot({ path: path.join(SHOT, 'sale.png') });
    await fr.locator('#roadcard button[data-road="0"]').click();
    await fr.waitForFunction(() => !BohemiaQuestLinesMap.up(), null, { timeout: 10000 });
    await page.waitForTimeout(600);
    const after = await fr.evaluate(() => ({ bats: loopBats(), men: BohemiaCarcass.meatHeld('mystery').length, view: BohemiaQuestLinesMap.view().find(v => v.id === 'the_sausage_maker'), rec: JSON.parse(localStorage.getItem('bohemia.questlines.v1') || 'null'), camp: window.BohemiaTownClock ? BohemiaTownClock.campaign() : null }));
    ok('Q7h A REAL TAP on "Pay us.": ' + (after.bats - bats0) + ' batteries into the purse for ' + home.men + ' sack(s) (the Mob\'s stew pot\'s own price, ' + each.join(' + ') + '), none left in the stash, ' + after.view.sold + ' sold, saved under the campaign',
      after.bats - bats0 === want && after.men === 0 && after.view.sold === home.men && after.rec && after.rec.campaign === String(after.camp) && after.rec.lines.the_sausage_maker.n.sold === home.men, JSON.stringify({ d: after.bats - bats0, want, men: after.men, sold: after.view.sold, camp: after.camp, rc: after.rec && after.rec.campaign }));
    if (SHOT) {
      let host = null; for (const f of page.frames()) { try { if (await f.evaluate(() => !!(window.BohemiaPhone && BohemiaPhone.isHost))) { host = f; break; } } catch (e) {} }
      await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
      try { await host.evaluate(() => BohemiaPhone.open('feed')); } catch (e) {}
      await page.waitForTimeout(1500); await page.screenshot({ path: path.join(SHOT, 'feed.png') });
      try { await host.evaluate(() => BohemiaPhone.close && BohemiaPhone.close()); } catch (e) {}
    }
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} });   /* he leaves the stew row before the days go by */
    /* Q9: TWELVE HANDS on his phone, riding the leaders' web (rule 527(f)) */
    const th = await fr.evaluate(async () => {
      for (let i = 0; i < 10; i++) { const v0 = BohemiaQuestLinesMap.view().find(x => x.id === 'twelve_hands'); if (v0 && v0.begun) break;
        DAY.nextDay(); daySync(); try { BohemiaLeadersLive.tick(); } catch (e) {} try { BohemiaQuestLinesMap.tick(); } catch (e) {} await new Promise(r => setTimeout(r, 400)); }
      const v = BohemiaQuestLinesMap.view().find(x => x.id === 'twelve_hands') || {};
      let acts = [], lead = null;
      try { const W = BohemiaLeadersLive.web(); if (W) acts = BohemiaLeaders.acts(W, 1, DAY.day | 0).filter(h => h.act === 'debt_of_bodies').map(h => ({ a: h.a, b: h.b, day: h.day })); } catch (e) {}
      try { const vis = v.cast && BohemiaLeadersLive.visit(v.cast.creditor); lead = vis && vis.leader ? (vis.leader.said || vis.leader.name) : null; } catch (e) {}
      return { day: DAY.day | 0, v, acts, lead };
    });
    const cast = th.v.cast || {}, fromWeb = cast._act != null && th.acts.some(a => a.a === cast.creditor && a.b === cast.debtor && a.day === cast._act);
    const fallback = cast._act == null && cast.creditor === 'Reds' && cast.debtor === 'Blues' && !th.acts.some(a => th.day - a.day <= 10);
    ok('Q9a TWELVE HANDS BEGINS from day 4 on the web\'s own debt of bodies (' + (fromWeb ? cast.creditor + ' take ' + cast.debtor + "'s men, the web's day " + cast._act : 'none in the web: the Reds on the Blues, day ' + th.day) + '; the web rolled ' + th.acts.length + ')',
      th.v.begun === true && (fromWeb || fallback), JSON.stringify(th).slice(0, 600));
    if (th.v.begun) {
      await fr.evaluate(t => { try { loopClose(); } catch (e) {} const b = ctBases()[t]; city.x = b.x | 0; city.y = b.y | 0; loopOpenTown({ name: t, x: b.x | 0, y: b.y | 0, tier: mapTierOf(t) }); }, cast.creditor);
      try { await fr.waitForFunction(() => document.getElementById('roadcard') && BohemiaQuestLinesMap.up() && BohemiaQuestLinesMap.up().beat === 'ashby_offer', null, { timeout: 30000 }); }
      catch (e) { throw new Error('no card in ' + cast.creditor + ': ' + JSON.stringify(await fr.evaluate(() => ({ open: LOOP.open && LOOP.open.name, up: BohemiaQuestLinesMap.up(), roadUp: BohemiaRoadEvents.up(), card: window.__ROADEV_CARD, here: BohemiaQuestLinesMap.here().map(m => [m.beat, m.ready]), log: BohemiaQuestLinesMap.log().slice(-5), held: BohemiaRoadEvents.held(), camp: !!(window.CAMP && CAMP.on), meet: !!document.getElementById('meetcard') })))); }
      await page.waitForTimeout(1200);
      const c3 = await fr.evaluate(() => ({ card: window.__ROADEV_CARD, face: !!(window.BohemiaCrewFaces && BohemiaCrewFaces.has(window.__ROADEV_CARD.look)), text: document.querySelector('#roadcard .rctext').textContent }));
      const wantName = th.lead ? String(th.lead).toUpperCase() : 'THE COLLECTOR';
      ok('Q9b THE COUNTING HOUSE IN ' + cast.creditor.toUpperCase() + ': ' + c3.card.name + ' calls the debt with his own face (' + c3.card.look + '): "' + c3.text.slice(0, 50) + '..."',
        c3.card.name === wantName && c3.face && c3.text.indexOf('The ' + cast.debtor + ' ran their water pumps') === 0, JSON.stringify({ c3, wantName }));
      if (SHOT) await page.screenshot({ path: path.join(SHOT, 'debt.png') });
      await fr.locator('#roadcard button[data-road="0"]').click();
      await fr.waitForFunction(() => BohemiaQuestLinesMap.up() && BohemiaQuestLinesMap.up().beat === 'leon', null, { timeout: 15000 });
      await page.waitForTimeout(1200);
      const c4 = await fr.evaluate(() => ({ card: window.__ROADEV_CARD, face: !!(window.BohemiaCrewFaces && BohemiaCrewFaces.has(window.__ROADEV_CARD.look)), text: document.querySelector('#roadcard .rctext').textContent }));
      if (SHOT) await page.screenshot({ path: path.join(SHOT, 'yard.png') });
      await fr.locator('#roadcard button[data-road="0"]').click();
      await fr.waitForFunction(() => !BohemiaQuestLinesMap.up(), null, { timeout: 10000 });
      await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
      await page.waitForTimeout(1500);
      const mk2 = await fr.evaluate(() => (window.__JOB_MARKS || []).filter(m => /^line:twelve_hands/.test(m.id)).map(m => m.id + ' ' + m.name));
      const said2 = await fr.evaluate(() => (BohemiaFeed.read({ limit: 40 }) || []).filter(p => /Forty\. Ask me where the other thirty went/.test(p.text)).length);
      ok('Q9c A REAL TAP on "We\'ll get it.": the next man in the town comes up (' + c4.card.name + ', "' + c4.text.slice(0, 40) + '..."), his answer to a tap is on the feed, and the map rings ' + cast.debtor + ' where Nadia waits (' + mk2.join(', ') + ')',
        c4.card.name === 'LEON' && c4.face && said2 === 1 && mk2.some(x => /^line:twelve_hands:blues NADIA/.test(x)), JSON.stringify({ c4: c4.card, said2, mk2 }));
    }
    /* Q9d PLANTED: a person of a line is up in one town and the game moves him to another without his LEAVE: the card does not stand
       over the new town (the bug the first run of this leg found: Wendell's card over the Reds' counting house) */
    const drop = await fr.evaluate(async () => {
      const b = ctBases()['Mob']; try { loopClose(); } catch (e) {} city.x = b.x | 0; city.y = b.y | 0; loopOpenTown({ name: 'Mob', x: b.x | 0, y: b.y | 0, tier: mapTierOf('Mob') });
      for (let i = 0; i < 60 && !BohemiaQuestLinesMap.up(); i++) await new Promise(r => setTimeout(r, 250));
      const was = BohemiaQuestLinesMap.up();
      try { loopClose(); } catch (e) {} const c = ctBases()['Church']; loopOpenTown({ name: 'Church', x: c.x | 0, y: c.y | 0, tier: mapTierOf('Church') });
      BohemiaQuestLinesMap.tick(); await new Promise(r => setTimeout(r, 300));
      const after = { up: BohemiaQuestLinesMap.up(), road: BohemiaRoadEvents.up(), open: LOOP.open && LOOP.open.name };
      try { loopClose(); } catch (e) {}
      return { was, after };
    });
    ok('Q9d PLANTED: ' + (drop.was ? drop.was.who + "'s card was up on the stew row" : 'nobody was up on the stew row') + '; moved to the ' + drop.after.open + ' without a LEAVE, it is gone (no line card, no road card standing)',
      !!drop.was && drop.after.open === 'Church' && !drop.after.up && !drop.after.road, JSON.stringify(drop));
    const err = await fr.evaluate(() => window.__QUEST_LINES_ERR || null);
    ok('Q7i NOTHING THREW (the map\'s side and the page)', !err && !errs.length, String(err) + ' ' + errs.join(' | '));
  } catch (e) { ok('Q7 ON HIS PHONE ran to the end', false, e && e.stack || e); }
  try { if (d) await d.close(); } catch (e) {}
  done();
})();
