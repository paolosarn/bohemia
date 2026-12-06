/* ==========================================================================
   THE QUEST LINES  (QUEST LINES ONE 12/6/26 built the machine; QUEST LINES TWO 12/6/26 made them MAIN QUESTS: VAMILY rules 555, 556,
   525, 526, 537(c), 552, 553, 51, 228, 388, 522(d), 495(b), 512)

   Rule 555 (Paolo 12/6): 'when it comes to quests that I need, it needs to get tracked... people can get one main quest and then 2
   Radiant quests... these are like main quests. These are not Radiant quests.' THE SAUSAGE MAKER is cooked whole in
   records/BOHEMIA_QUEST_LINES_TWO_THE_SAUSAGE_MAKER_COOKED_12_6_26.md (rule 556) and built to it; TWELVE HANDS and the thin first build
   left the live game (555(b)). This gate holds records/target/BOHEMIA_QUEST_LINES.json to the engine, to his voice and to the page.
     Q1 THE FILE: every line validates against engine/bohemia_quest_lines.js (a main quest: an opening, a quiet end, a step on every
        beat, a story sentence on every choice that moves on); every line is a main quest; TWELVE HANDS is not in it
     Q2 THE VOICE: draft, no dash, never 'it pays', nobody says Vegas, no Spanish (rule 355), none over 320, every spoken line ends;
        PLAIN TALK (537(c)): no sentence over 20 words, no line over 40 words, no clause said twice; THEY CURSE (553): the Mob's
        mouths curse in full somewhere, the mother and the gravedigger never
     Q2b EVERY FACE DRAWS: every person's look is a rolled person or a gang face in the valley's people mix
     Q3 THE ROADS: every ending reached in node by his own choices (partner, read_in_the_row, buried, hush, he_ran) and the last exit
        (Kid, run.); what each pays, which towns it moves, what it posts; the story so far grows one sentence a choice
     Q3b R14 (8/3, LOCKED, MAIN QUESTS CANNOT BE REFUSED): every choice walked from the start; no road ends because he said no
     Q4 THE NUMBERS: a sack is the economy's stew-pot price (meatPays); the boy is three times the pot's price for a 51 kg sack
     Q5 ONE PILE OF THE SAME DEAD: the line buys WORLD TWENTY-SEVEN's sacks through their owner; the grinder asks no line
     Q5b ONE MAIN QUEST AT A TIME (rule 51): a second main line in the file does not begin while the first runs, and begins after it ends
     Q6 THE FILES: the load order; the jobs map rings the line's town and a tap on it walks there; NEW GAME forgets the line; the phone
        carries the main quest's slot and page
     P1 PLANTED: a choice to nowhere, a choice that never moves, and a main-quest beat with no step: Q1 goes red
     Q7 ON HIS PHONE (the demo upright): day 1 no main quest; day 2 the phone's top slot says MAIN and the next step; a real tap on the
        slot opens the MAIN QUEST page with the story so far and Wendell's face; walking into the Mob's town Wendell comes up with his
        face and two choices; a real tap on 'We'll bring them.' grows the story and moves the step; the map rings the Mob's town; the
        page is the same after the game is opened again on the same phone; nothing threw
   node gates/the_quest_lines_gate.js      QL_FILES=1 the node legs only     QL_SHOT=dir the pictures (slot, page, meet)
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
ok('Q1 THE FILE: ' + DOC.lines.length + ' line(s), ' + DOC.lines.map(L => L.id + ' ' + Object.keys(L.beats).length + ' beats').join(', ') + ', every one valid against the engine, every one a main quest; TWELVE HANDS out of the live game',
  DOC.lines.length >= 1 && !bad.length && DOC.lines.every(L => L.main === true) && !DOC.lines.some(L => L.id === 'twelve_hands'), bad.join(' | '));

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

/* Q2c PLAIN TALK AND REAL CURSING (rules 537(c), 552, 553) */
{
  const why = [], CURSE = /\b(fuck\w*|shit\w*|damn\w*|hell|ass|asshole|bitch\w*|motherfuck\w*|cunt)\b/i;
  const byWho = {};
  DOC.lines.forEach(L => {
    const lines = [];
    Object.keys(L.beats).forEach(k => { const B = L.beats[k]; lines.push([L.id + '.' + k, B.who, B.says]); if (B.waits) lines.push([L.id + '.' + k + '.waits', B.who, B.waits]);
      (B.options || []).forEach((o, i) => { if (o.reply) lines.push([L.id + '.' + k + '[' + i + '].reply', B.who, o.reply]); }); });
    Object.keys(L.posts || {}).forEach(k => lines.push([L.id + '.post.' + k, null, L.posts[k].txt]));
    lines.forEach(([at, who, s]) => {
      const sents = String(s).split(/(?<=[.?!])\s+/).filter(Boolean);
      const words = String(s).split(/\s+/).filter(Boolean).length; if (words > 40) why.push(at + ': ' + words + ' words');
      sents.forEach(x => { const n = x.split(/\s+/).length; if (n > 20) why.push(at + ': a sentence of ' + n + ' words'); });
      const cl = sents.map(x => x.toLowerCase().replace(/[^a-z ]/g, '').trim()).filter(x => x.split(' ').length >= 4);
      if (new Set(cl).size !== cl.length) why.push(at + ': a clause said twice');
      if (/\b(numbers|counts?)\b.*\b(times|again)\b/i.test(s)) why.push(at + ': counting out loud');
      if (who) { byWho[who] = byWho[who] || { n: 0, c: 0 }; byWho[who].n++; if (CURSE.test(s)) byWho[who].c++; }
    });
  });
  const mob = ['sal', 'curtis', 'wendell'].filter(w => byWho[w]), clean = ['ines', 'amos'].filter(w => byWho[w] && byWho[w].c);
  if (!mob.every(w => byWho[w].c > 0)) why.push('a Mob mouth never curses: ' + mob.filter(w => !byWho[w].c).join(', '));
  if (clean.length) why.push('the mother or the gravedigger curses: ' + clean.join(', '));
  ok('Q2c PLAIN TALK AND REAL CURSING: no sentence over 20 words, no line over 40 words, nothing said twice, nobody counts out loud; the Mob\'s mouths curse ('
    + mob.map(w => w + ' ' + byWho[w].c + ' of ' + byWho[w].n).join(', ') + '), Ines and Brother Amos never', !why.length, why.slice(0, 8).join(' | '));
}

/* Q3 */
const L0 = DOC.lines.find(L => L.id === 'the_sausage_maker');
const NUM = k => +L0.numbers[k].value;
const SPM = require(path.join(ROOT, 'engine/bohemia_stall_prices.js')), SPD = JSON.parse(T('records/target/bb/stall_prices.json'));
const POT = (kg, place, tier, turning) => SPM.meatPays(SPD, 'mystery', { kg, place, tier: tier || 'fortress', turning: !!turning });
const P37 = POT(37, 'Mob').pays;
function play(steps, doc) {
  Q.setData(JSON.parse(JSON.stringify(doc || DOC)));
  let st = Q.make('gate'), now = 1440 + 360;
  const out = { pay: 0, food: 0, moods: [], posts: [], sold: 0, refused: [] };
  const f = o => Object.assign({ now, day: Math.floor(now / 1440), town: 'Mob', dead: [], bats: 500, best: { name: 'DESI', look: 'cast_1' } }, o || {});
  const take = r => { if (!r.ok) { out.refused.push(r.why); return; } r.intents.forEach(x => { if (x.bats) out.pay += x.bats; if (x.food) out.food += x.food; if (x.mood) out.moods.push(x.mood.faction + ':' + x.mood.act); if (x.post) out.posts.push(x.post.id);
    if (x.sell_dead) { out.sold += x.sell_dead.n; const v = x.sell_dead.n * P37 * (x.sell_dead.times || 1); if (x.sell_dead.links != null) out.food += Math.round(v * x.sell_dead.links); else out.pay += Math.round(v); } }); };
  Q.tick(st, f()); out.day1 = Object.keys(st.lines).length;
  now = 2 * 1440 + 360; Q.tick(st, f());
  steps.forEach(sp => {
    if (sp.wait) { now += sp.wait * 60; Q.tick(st, f()).forEach(x => { if (x.bats) out.pay += x.bats; if (x.post) out.posts.push(x.post.id); }); return; }
    const town = sp.town || 'Mob', dead = sp.dead ? Array.from({ length: sp.dead }, () => ({ min: now - (sp.age || 30) })) : [];
    const h = Q.here(st, f({ town, dead })).find(m => m.thread === sp.th);
    if (!h) { out.refused.push('nobody on ' + sp.th + ' in ' + town + ' (want ' + sp.beat + ')'); return; }
    if (sp.beat && h.beat !== sp.beat) out.refused.push('at ' + h.beat + ' not ' + sp.beat);
    take(Q.choose(st, f({ town, dead }), L0.id, sp.th, sp.i));
  });
  out.view = Q.view(st, f()).find(v => v.id === L0.id); out.track = Q.tracker(st, f()); out.st = st; return out;
}
const W = (i, beat, o) => Object.assign({ th: 'wendell', i, beat }, o || {});
const SALES = [W(0, 'offer'), W(0, 'first_sale', { dead: 1 }), { wait: 48 }, W(0, 'more', { dead: 3 }), { wait: 48 }, W(1, 'fresher', { dead: 1, age: 60 }), { wait: 48 }];
const TO_BOOK = SALES.concat([W(1, 'kind'), { th: 'ines', i: 0, beat: 'ines_asks' }, { th: 'ines', i: 0, beat: 'rack' }, { th: 'ines', i: 0, beat: 'back' }]);
const ROADS = {
  partner: SALES.concat([W(0, 'kind'), { wait: 12 }, W(0, 'bus'), W(0, 'partner_sale'), { wait: 24 * 15 }]),
  read_in_the_row: TO_BOOK.concat([{ th: 'sal', i: 0, beat: 'sal_book' }, { wait: 80 }]),
  buried: TO_BOOK.concat([{ th: 'amos', i: 1, beat: 'amos_book', town: 'Church' }, { th: 'amos', i: 0, beat: 'amos_book', town: 'Church' }, { wait: 30 }]),
  hush: TO_BOOK.concat([{ wait: 6 }, { th: 'wendell_book', i: 0, beat: 'wendell_book' }, { wait: 24 * 15 }]),
  he_ran: TO_BOOK.concat([{ wait: 6 }, { th: 'wendell_book', i: 1, beat: 'wendell_book' }, { wait: 73 }, { th: 'wendell_book', i: 1, beat: 'ran' }])
};
/* R14 (8/3, LOCKED): MAIN QUESTS CANNOT BE REFUSED. No at every door still comes to an ending */
const SAID_NO = [W(1, 'offer'), { wait: 72 }, W(1, 'ask_again'), { wait: 96 }, { th: 'ines', i: 1, beat: 'ines_asks_no' }, { th: 'ines', i: 1, beat: 'rack' }, { th: 'ines', i: 1, beat: 'back' }, { wait: 24 }, { th: 'wendell_book', i: 0, beat: 'ran' }];
{
  const res = {}, why = [];
  Object.keys(ROADS).forEach(k => { const r = res[k] = play(ROADS[k]); if (r.refused.length) why.push(k + ': ' + r.refused.join(', ')); if (!r.view || r.view.outcome !== k || !r.view.ended) why.push(k + ': came to ' + (r.view && r.view.outcome) + (r.view && r.view.ended ? '' : ' (not ended)')); });
  const kid = play(SALES.concat([W(0, 'kind'), { wait: 12 }, W(0, 'bus'), W(1, 'partner_sale')]));
  const P = res.partner, R = res.read_in_the_row, B = res.buried, H = res.hush, D = res.he_ran, N = play(SAID_NO);
  const sold = 5 * P37;
  const facts = [
    ['nothing on day 1 (' + P.day1 + ')', P.day1 === 0],
    ['five sacks sold on the way at the pot\'s price (' + P.sold + ' sacks, ' + (P.pay - NUM('boy_pay') - 2 * NUM('partner_week')) + ' bat and ' + P.food + ' food)', P.sold === 5 && P.pay - NUM('boy_pay') - 2 * NUM('partner_week') === 4 * P37 && P.food === Math.round(P37 * NUM('links_a_battery'))],
    ['the partner took ' + NUM('boy_pay') + ' for the boy and ' + NUM('partner_week') + ' a week (two weeks); the Church turned (' + P.moods.join(' ') + ')', P.moods.indexOf('Church:offensive_action') >= 0 && P.posts.indexOf('church_turns') >= 0 && P.posts.indexOf('bus_again') >= 0],
    ['the Mob paid ' + NUM('ledger_mob') + ' for the book and liked it; the row read it', R.pay - 4 * P37 + NUM('jacket') === NUM('ledger_mob') && R.moods.indexOf('Mob:favor') >= 0 && R.posts.indexOf('row_read') >= 0 && R.posts.indexOf('stew_still') >= 0],
    ['the Church buried them (' + B.moods.join(' ') + '); "Not yet." stayed on the step', B.moods.join() === 'Church:favor,Mob:minor_offensive_action' && B.posts.indexOf('rows_dug') >= 0],
    ['the hush pays ' + NUM('hush_week') + ' a week (' + (H.pay - 4 * P37 + NUM('jacket')) + ' in two weeks) and Ines is gone', H.pay - 4 * P37 + NUM('jacket') === 2 * NUM('hush_week') && H.posts.indexOf('ines_gone') >= 0],
    ['he waited too long: Wendell ran, and the story says so', D.view.outcome === 'he_ran' && D.track.story.some(s => /too long/.test(s)) && D.posts.indexOf('he_ran') >= 0],
    ['he said no at every door (twice to Wendell, then "Who would know?", "Who brings you the clothes?", "Put it back."): still an ending, Wendell ran (R14: a main quest cannot be refused)', !N.refused.length && N.view.outcome === 'he_ran' && N.view.ended && N.sold === 0],
    ['"Kid, run." at the counter: no pay for the boy, the Mob minds, the mother\'s thread goes on', kid.refused.length === 0 && kid.moods.join() === 'Mob:minor_offensive_action' && !!kid.st.lines.the_sausage_maker.threads.ines && kid.pay === 4 * P37],
    ['the story so far grows one sentence a choice (partner: ' + P.track.story.length + ' sentences, opening first)', P.track.story[0] === L0.opening && P.track.story.length === 1 + 7 && P.track.ended && P.track.said === L0.outcomes.partner.title]
  ];
  facts.forEach(([n, c]) => { if (!c) why.push(n); });
  ok('Q3 THE ROADS: all ' + Object.keys(ROADS).length + ' endings reached by his own choices (' + Object.keys(res).map(k => k + ' ' + res[k].pay + ' bat').join(', ') + ') and the last exit; ' + facts.length + ' facts', !why.length, why.join(' | '));
}

/* Q3b R14 (8/3, LOCKED): MAIN QUESTS CANNOT BE REFUSED. Every choice of every beat, walked from the start (each beat's needs met, a
   day between steps): no road ever leaves the line with nothing waiting and no ending, and no road ends on the quiet end */
{
  Q.setData(JSON.parse(JSON.stringify(DOC)));
  const seen = new Set(), stuck = [], quiet = [], ends = new Set(); let n = 0;
  const walk = (st, now, depth) => {
    if (n++ > 20000 || depth > 40) return;
    const ls = st.lines[L0.id]; if (!ls) return;
    if (ls.ended != null) { ends.add(ls.outcome); if (ls.outcome === L0.quiet_end && !(ls.log || []).some(x => x.t === 'EXPIRED' || /Burn|Church anyway/.test(x.t))) quiet.push(ls.log.map(x => x.t).join(' > ')); return; }
    const key = JSON.stringify([ls.threads && Object.keys(ls.threads).sort().map(k => k + ls.threads[k].at), Object.keys(ls.flags).sort(), Object.keys(ls.things).sort()]);
    if (seen.has(key)) return; seen.add(key);
    if (!Object.keys(ls.threads).length) { stuck.push(ls.log.map(x => x.t).join(' > ')); return; }
    const now2 = now + 200 * 60, f = town => ({ now: now2, day: Math.floor(now2 / 1440), town, dead: [{ min: now2 - 30 }, { min: now2 - 30 }, { min: now2 - 30 }], bats: 500, best: { name: 'DESI', look: 'cast_1' } });
    Object.keys(ls.threads).forEach(th => { const B = L0.beats[ls.threads[th].at], tw = L0.places[B.at].town;
      (B.options || []).forEach((o, i) => { if (o.next === ls.threads[th].at) return; const c = JSON.parse(JSON.stringify(st)); const r = Q.choose(c, f(tw), L0.id, th, i); if (r.ok) walk(c, now2, depth + 1); }); });
  };
  const st0 = Q.make('r14'); Q.tick(st0, { now: 2 * 1440 + 360, day: 2 }); walk(st0, 2 * 1440 + 360, 0);
  ok('Q3b R14, A MAIN QUEST CANNOT BE REFUSED: every choice walked (' + seen.size + ' states): every road comes to a real ending (' + Array.from(ends).sort().join(', ') + '); none is left with nothing waiting',
    !stuck.length && !quiet.length && ends.size >= 5, 'stuck: ' + stuck.slice(0, 2).join(' || ') + ' quiet: ' + quiet.slice(0, 2).join(' || '));
}

/* Q4 */
{
  const p51 = POT(51, 'Mob').pays, why = [];
  if (NUM('boy_pay') !== NUM('kind_times') * p51) why.push('the boy is ' + NUM('boy_pay') + ', not ' + NUM('kind_times') + ' x ' + p51);
  if (NUM('partner_week') !== p51) why.push('a week of partnership is ' + NUM('partner_week') + ', not the pot\'s ' + p51);
  if (NUM('hush_week') !== P37) why.push('a week of hush is ' + NUM('hush_week') + ', not a sack\'s ' + P37);
  const sells = [].concat(...Object.keys(L0.beats).map(k => (L0.beats[k].options || []).map(o => (o.do || []).find(e => e.sell_dead)).filter(Boolean).map(e => e.sell_dead)));
  if (!sells.length || !sells.every(x => x.pay === 'stew' && !('bats_each' in x))) why.push('a sale with a price of its own');
  if (Object.keys(L0.numbers).some(k => !L0.numbers[k].why)) why.push('a number with no why');
  ok('Q4 THE NUMBERS ARE THE ECONOMY\'S: ' + sells.length + ' sales at the stew pot\'s own price (a fresh 37 kg sack ' + P37 + ' at the Mob\'s fortress); the boy ' + NUM('boy_pay') + ' = 3 x a 51 kg sack (' + p51 + '); a week of hush is a sack, a week of partnership a 51 kg sack', !why.length, why.join(' | '));
}

/* Q5 */
{
  const MS = T('slices/bohemia_quest_lines_map.js'), CA = T('slices/bohemia_carcass.js'), CW5 = T('slices/BOHEMIA_CITY_WORLD.html');
  const why5 = [];
  if (!/C\.meatHeld\('mystery'\)/.test(MS) || !/BohemiaCarcass\.handMeat\('mystery'/.test(MS)) why5.push('the line does not read and hand the sacks through their owner');
  if (!/meatHeld: meatHeld, handMeat: handMeat/.test(CA)) why5.push('the carcass module does not hand them');
  if (G.freshDead || G.hand) why5.push('the grinder still carries buyer helpers');
  if (/grindFightHome[\s\S]{0,200}BohemiaQuestLinesMap/.test(CW5)) why5.push('the grinder\'s carry still asks a line');
  ok('Q5 ONE PILE OF THE SAME DEAD: the line buys WORLD TWENTY-SEVEN\'s mystery meat through its owner (meatHeld, handMeat); the grinder asks no line', !why5.length, why5.join(' | '));
}

/* Q5b */
{
  const D2 = JSON.parse(JSON.stringify(DOC)), L2 = JSON.parse(JSON.stringify(L0)); L2.id = 'second_main'; L2.title = 'Second'; D2.lines.push(L2);
  const r = play(SAID_NO.concat([{ wait: 1 }]), D2), a = r.st.lines.the_sausage_maker, b2 = r.st.lines.second_main;
  Q.setData(D2); const tr = Q.tracker(r.st, { now: 30 * 1440 });
  ok('Q5b ONE MAIN QUEST AT A TIME (rule 51): with two main lines in the file the second waited for the first (the first began day ' + Math.floor(a.began / 1440) + ' and ended day ' + Math.floor((a.ended || 0) / 1440)
    + ', the second began day ' + (b2 ? Math.floor(b2.began / 1440) : '-') + ') and the phone tracks the one running (' + (tr && tr.id) + ')',
    a.ended != null && !!b2 && b2.began >= a.ended && tr && tr.id === 'second_main', JSON.stringify({ a: [a.began, a.ended], b: b2 && b2.began }));
  Q.setData(JSON.parse(JSON.stringify(DOC)));
}

/* Q6 */
{
  const CW = T('slices/BOHEMIA_CITY_WORLD.html'), JK = T('slices/bohemia_job_kinds.js'), AL = T('slices/BOHEMIA_ALPHA_0_9.html'), DM = T('slices/BOHEMIA_DEMO.html'), PH = T('slices/bohemia_phone.js');
  const iE = CW.indexOf('src="../engine/bohemia_quest_lines.js"'), iM = CW.indexOf('src="bohemia_quest_lines_map.js"'), iR = CW.indexOf('src="bohemia_road_events.js"'), iG = CW.indexOf('src="../engine/bohemia_grinder.js"');
  const forget = s => /\[[^\]]*'bohemia\.questlines\.v1'[^\]]*\]\.forEach\(function\(k\)\{ try\{ localStorage\.removeItem\(k\)/.test(s);
  const tapWalks = /BohemiaQuestLinesMap\.places\(\)\.forEach\(function \(p\) \{ var m = markPlace\(p, ox, oy, bt, function \(box, cell\) \{ HITS\.push\(liveHit\(\{ job: null, town: \{ name: p\.townName/.test(JK);
  const phone = /__THE_MAIN_QUEST_SLOT__/.test(PH) && /BohemiaQuestLinesMap/.test(PH) && /main: 'MAIN QUEST'/.test(PH);
  ok('Q6 THE FILES: the map loads the rules then the map\'s side, after the road and the grinder; the ring of the line\'s town is a tap that walks there; NEW GAME forgets the line (alpha and demo); the phone carries the main quest\'s slot and page',
    iE > 0 && iM > iE && iR > 0 && iR < iE && iG > 0 && iG < iE && tapWalks && forget(AL) && forget(DM) && phone, [iE, iM, iR, iG, tapWalks, forget(AL), forget(DM), phone].join(' '));
}

/* P1 */
{
  const D2 = JSON.parse(JSON.stringify(DOC)); const B = D2.lines[0].beats.offer;
  B.options[0].next = 'nowhere'; B.options[1] = { t: 'Stand there.' }; delete D2.lines[0].beats.more.step;
  const b2 = Q.validate(D2);
  ok('P1 PLANTED: a choice to nowhere, a choice that never moves, a main-quest beat with no step: Q1 goes red (' + b2.length + ' found)', b2.some(x => /next to nowhere/.test(x)) && b2.some(x => /never moves/.test(x)) && b2.some(x => /no step line/.test(x)));
}

if (process.env.QL_FILES) done();

/* Q7 */
(async () => {
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const SHOT = process.env.QL_SHOT || null; if (SHOT) fs.mkdirSync(SHOT, { recursive: true });
  let d = null, d2 = null; const errs = [];
  const hostOf = async page => { for (const f of page.frames()) { try { if (await f.evaluate(() => !!(window.BohemiaPhone && BohemiaPhone.isHost))) return f; } catch (e) {} } return null; };
  try {
    d = await drive.open({ profile: 'phone_portrait', alpha: false, fog: false, keepCards: true, engage: true });
    const fr = d.fr, page = d.page;
    page.on('pageerror', e => { const m = String(e && e.message || e); if (/quest_lines|QuestLines|mqPaint|mainHtml|tracker/i.test(m + (e.stack || ''))) errs.push(m); });
    await fr.waitForFunction(() => window.BohemiaQuestLinesMap && BohemiaQuestLinesMap.ready() && window.LOOP && LOOP.start && window.BohemiaRoadEvents && BohemiaRoadEvents.ready(), null, { timeout: 240000 });
    const host = await hostOf(page);
    const v1 = await fr.evaluate(() => ({ day: DAY.day | 0, t: BohemiaQuestLinesMap.tracker() }));
    ok('Q7a DAY 1: no main quest yet (day ' + v1.day + ')', v1.day === 1 && !v1.t, JSON.stringify(v1).slice(0, 200));
    await fr.evaluate(() => { while ((DAY.day | 0) < 2) DAY.nextDay(); daySync(); BohemiaQuestLinesMap.tick(); });
    await fr.waitForFunction(() => { const t = BohemiaQuestLinesMap.tracker(); return t && t.id === 'the_sausage_maker'; }, null, { timeout: 15000 });
    await page.waitForTimeout(2600);
    const slot = await host.evaluate(() => { const m = document.querySelector('#bohphone .jobs .mq'); const r = m && m.getBoundingClientRect(); return m ? { on: m.classList.contains('on'), txt: m.textContent, w: Math.round(r.width), h: Math.round(r.height), x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; });
    ok('Q7b DAY 2: the phone\'s top slot holds the main quest: "' + (slot && slot.txt) + '"', !!slot && slot.on && /^MAIN/.test(slot.txt) && /THE SAUSAGE MAKER/.test(slot.txt) && slot.txt.indexOf(L0.beats.offer.step) >= 0, JSON.stringify(slot));
    if (SHOT) await page.screenshot({ path: path.join(SHOT, 'slot.png') });
    await page.mouse.click(slot.x, slot.y);
    await page.waitForTimeout(900);
    const pg = await host.evaluate(() => { const p = document.querySelector('#bohphone .page'); const imgs = Array.from(p.querySelectorAll('.mqp img')); return { page: p.dataset.page, head: p.querySelector('.ph span').textContent, txt: p.querySelector('.pb').textContent, faces: imgs.length, drawn: imgs.filter(i => i.naturalWidth > 0).length }; });
    ok('Q7c A REAL TAP ON THE SLOT opens the MAIN QUEST page: the story so far, the next step, Wendell\'s face (' + pg.drawn + ' of ' + pg.faces + ' faces drawn)', pg.page === 'main' && pg.head === 'MAIN QUEST' && pg.txt.indexOf(L0.opening) >= 0 && pg.txt.indexOf(L0.beats.offer.step) >= 0 && /WENDELL/.test(pg.txt) && pg.faces >= 1 && pg.drawn === pg.faces, JSON.stringify(pg).slice(0, 400));
    if (SHOT) await page.screenshot({ path: path.join(SHOT, 'page.png') });
    await host.evaluate(() => { const ph = document.querySelector('#bohphone .page .ph'); if (ph) ph.click(); });
    await page.waitForTimeout(400);
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
    await page.waitForTimeout(1500);
    const mk = await fr.evaluate(() => (window.__JOB_MARKS || []).filter(m => /^line:/.test(m.id)).map(m => m.id + ' ' + m.name));
    ok('Q7d THE MAP rings the Mob\'s town where Wendell waits (' + mk.join(', ') + ')', mk.some(x => /^line:the_sausage_maker:wendell WENDELL/.test(x)), JSON.stringify(mk));
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} const b = ctBases()['Mob']; city.x = b.x | 0; city.y = b.y | 0; loopOpenTown({ name: 'Mob', x: b.x | 0, y: b.y | 0, tier: mapTierOf('Mob') }); });
    await fr.waitForFunction(() => document.getElementById('roadcard') && BohemiaQuestLinesMap.up() && BohemiaQuestLinesMap.up().beat === 'offer', null, { timeout: 30000 });
    await page.waitForTimeout(1200);
    const c1 = await fr.evaluate(() => ({ card: window.__ROADEV_CARD, face: !!(window.BohemiaCrewFaces && BohemiaCrewFaces.has(window.__ROADEV_CARD.look)), text: document.querySelector('#roadcard .rctext').textContent, n: document.querySelectorAll('#roadcard button[data-road]').length }));
    ok('Q7e THE STEW ROW: ' + (c1.card || {}).name + ' comes up with his face, his line and ' + c1.n + ' choices', c1.card && c1.card.name === 'WENDELL' && c1.face && c1.n === 2 && c1.text === L0.beats.offer.says, JSON.stringify(c1).slice(0, 300));
    if (SHOT) await page.screenshot({ path: path.join(SHOT, 'meet.png') });
    await fr.locator('#roadcard button[data-road="0"]').click();
    await fr.waitForFunction(() => !BohemiaQuestLinesMap.up(), null, { timeout: 10000 });
    await page.waitForTimeout(1300);
    const t2 = await fr.evaluate(() => BohemiaQuestLinesMap.tracker());
    const slot2 = await host.evaluate(() => (document.querySelector('#bohphone .jobs .mq') || {}).textContent || '');
    ok('Q7f A REAL TAP on "We\'ll bring them.": the story grows ("' + (t2.story[1] || '') + '") and the next step moves, on the slot too ("' + slot2 + '")', t2.story.length === 2 && t2.story[1] === L0.beats.offer.options[0].story && t2.steps[0].text === L0.beats.first_sale.step && slot2.indexOf(L0.beats.first_sale.step) >= 0, JSON.stringify({ t2: t2 && t2.story, s: t2 && t2.steps.map(x => x.text) }));
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} try { saveNow('gate'); } catch (e) {} });
    await page.waitForTimeout(800);
    d2 = await drive.open({ again: d, profile: 'phone_portrait', alpha: false, fog: false, keepCards: true, engage: true });
    await d2.fr.waitForFunction(() => window.BohemiaQuestLinesMap && BohemiaQuestLinesMap.ready(), null, { timeout: 240000 });
    const t3 = await d2.fr.evaluate(() => BohemiaQuestLinesMap.tracker());
    ok('Q7g OPENED AGAIN ON THE SAME PHONE: the main quest is where he left it (' + (t3 && t3.story.length) + ' sentences, next: "' + (t3 && t3.steps[0] && t3.steps[0].text) + '")', !!t3 && JSON.stringify(t3.story) === JSON.stringify(t2.story) && t3.steps[0].text === t2.steps[0].text, JSON.stringify(t3).slice(0, 300));
    const err = await fr.evaluate(() => window.__QUEST_LINES_ERR || null).catch(() => null);
    ok('Q7h NOTHING THREW (the map\'s side, the phone, the page)', !err && !errs.length, String(err) + ' ' + errs.join(' | '));
  } catch (e) { ok('Q7 ON HIS PHONE ran to the end', false, e && e.stack || e); }
  try { if (d2 && d2 !== d) await d2.close(); } catch (e) {}
  try { if (d) await d.close(); } catch (e) {}
  done();
})();
