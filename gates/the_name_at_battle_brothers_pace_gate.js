#!/usr/bin/env node
/* ==========================================================================
   THE NAME AT BATTLE BROTHERS' PACE, AND THE BIG HOUSES WAIT FOR IT  (JOBS 4, 12/4/26, VAMILY rule 506(e) then 506(b))

   PAOLO 12/1: 'do we have a renown, clout, follower equivalent, are we scaling it the same way or is it fucked up' and 'in Battle
   Brothers the biggest, most important cities, the castle cities... you can't even get their quest until your renown, your clout, is at a
   certain level... You can still pull up to the city, do everything else, but you're not getting their quest because the important
   people don't think you're important enough to even talk to you'.

   MEASURED BEFORE: the ranks and the follower slots were Battle Brothers' own; the gains were not (a job done 100 against its 25, done in
   part +50 against its -25, five a man beaten against five a fight won, no retreat, no betrayal): a job was worth 121.8 against 30.5, so
   PROFESSIONALS came after 9 jobs where Battle Brothers takes 39, and every door a name opens opened early. A fortress's one-skull work
   was open to anybody and its two-skull work at 250; a fortress posted three jobs at once like a large town.
   NOW: Battle Brothers' table exactly (renown.json gains, bb_all/1679_Renown), each row paid when its own decompiled scripts pay it
   (tactical_state.nut, asset_manager.nut, the betrayals of return_item / escort_envoy / escort_caravan); a big house's bosses' work
   (every skull) waits for PROFESSIONALS (make_nobles_aware_ambition.nut), Break the ring and Root out for 1,500 (break_siege_action,
   root_out_undead_action), a hunt for its animal's Battle Brothers source (hunting_unholds_action 700, hunting_serpents_action 450),
   and a big house holds one job at a time (noble_faction.nut); its keeper says so from his face; the street's news is posted to anybody.

     R1  THE TABLE: renown.json's gains are the wiki's Renown table row for row (read out of the tarball), and the engine's first-frame
         copy is the file
     R2  THE ENGINE, run (engine/bohemia_renown.js on its own storage): a fight won +5, a place +10 in its place, a run for the edge -15,
         a fight lost -15, a walk out with their men up -15, a pull-back 0, a repeat 0; a job done +25, poorly -25, failed -75, dropped
         -100, sold out -200; an ambition +100; a debt kept (JOBS 5 12/4, ask row 832: Battle Brothers' renown goes under zero, asset_manager.nut;
         the leg read 'never under 0' until then, gates/the_name_goes_both_ways_gate.js holds the rest)
     R3  THE HOOKS, in the files: the map's fight end asks fightEnd with the place the hand-over stamped; a seat taken, a job's place leg
         and a camp cleared hand over a place; a place leg that fought is paid at the fight's end, never twice; a kept ambition pays
         gain('ambition'); the fade reads gains.day; a sold-out job settles the town's own act and the name's betrayal (the two choices
         say it in the data); a camp or a patrol paid by the head is done whole
     R4  A SETTLED JOB, run (slices/bohemia_job_kinds.js in a sandbox, the real engine): done +25, poorly -25, failed -75, dropped -100,
         sold out -200 to the name while the town's bar takes its own act
     R5  THE PACE (tools/bohemia_jobs_renown_pace.js): jobs to PROFESSIONALS within 15 percent of Battle Brothers' count, the old gains a
         third or less of it
     H1  THE DATA: a fortress's every skull 1050; siege and root-out 1500; every lab beast whose Battle Brothers source is an unhold 700,
         a serpent 450, and no other; the big house is the fortress; the keeper's words, draft; a fortress one job at a time (the shelf,
         the clock and the baker agree)
     H2  THE DEAL, run (the shelf, the job kinds and the engine in one sandbox, 14 places, days 1 to 30): a nobody: no fortress posts one
         job of its bosses (only the street's news), every fortress's waits() is shut at 1050, every camp and town posts its size; at 1100
         the fortresses post their own, one at a time, and say no shut; Break the ring and Root out posted nowhere at 1499 and somewhere
         at 1500; a bear hunt nowhere at 699, somewhere at 700
     H3  PLANTED: the shelf without the kind and beast floors posts a siege at 1499; without the big house's no-last-job rule a nobody's
         fortress posts its bosses' work (the gate bites both ways)
     H4  THE TOWN SCREEN, in the file: the keeper says it from speak() first, the line under the board says when the bosses talk
     P1  ON HIS PHONE (tools/bohemia_jobs_the_big_houses_on_the_phone.js), the demo and the alpha, upright: a new company at a big house:
         the board opened by a finger, the keeper's 'come back when people know your name' on the glass, the line THE BOSSES TALK AT 1050,
         none of the bosses' work; a town serves the same new company; at PROFESSIONALS the same big house is open, one job at a time
     P2  nothing threw
   RE-AIMED BY JOBS 7 12/6 (VAMILY rule 523, MORE FOLLOWERS, Paolo 12/6: 'I appreciate the thought of the thresholds... I feel like I
   could have more followers based on the stuff that I did'; newest date wins over 506(e)'s 'exactly'): THE THRESHOLDS STAY (H1, H2,
   P1 unchanged), THE GAINS GROW. R1 now holds the rows 523 kept at the wiki's number (the losses, the place, the ambition, the day) and
   the two it moved at its default (a job done 50, a won fight's least 10); R2 and R4 run the new numbers (a won fight that names no men
   pays its least, a place that and +10 on top, a job done 50); R5 plays 523(g)'s own case (a three-day job, an easy and a middling
   fight: +85 before the first rank, +76 after, 450 in 6 jobs, 1,500 in 20); the whole of 523 is gates/more_followers_gate.js.
   node gates/the_name_at_battle_brothers_pace_gate.js        NAME_PACE_FILES=1 the node legs only
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process'), os = require('os');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const T0 = Date.now();
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + String(x).slice(0, 400) + ']' : '') + '  (' + Math.round((Date.now() - T0) / 1000) + ' s)'); };
const done = () => { console.log('\nTHE NAME AT BATTLE BROTHERS\' PACE: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const T = f => fs.readFileSync(path.join(ROOT, f), 'utf8'), J = f => JSON.parse(T(f));
const RNJ = J('records/target/bb/renown.json'), G = RNJ.gains.value, ENG = T('engine/bohemia_renown.js'), JKS = T('slices/bohemia_job_kinds.js');
const CW = T('slices/BOHEMIA_CITY_WORLD.html'), SHS = T('slices/bohemia_board_shelf.js'), SS = T('slices/BOHEMIA_SETTLEMENT_SCREEN.html');
const JC = J('records/target/bb/job_clout.json'), KINDS = J('records/target/BOHEMIA_JOB_KINDS.json'), SHELF = J('records/target/BOHEMIA_BOARD_SHELF.json');
const ENEM = J('records/target/bb/bohemia_enemies.json'), CLK = J('records/target/bb/town_clock.json');

/* R1 */
{ let wiki = ''; try { wiki = cp.execSync('tar -xzOf ' + path.join(ROOT, 'reference/library/grok/wiki/PAGES_ALL.tar.gz') + ' bb_all/1679_Renown.txt', { encoding: 'utf8', maxBuffer: 1 << 24 }); } catch (e) {}
  const row = (re) => { const m = wiki.split('\n').filter(l => re.test(l))[0]; if (!m) return null; const v = m.split('||')[1] || ''; const n = v.replace(/<[^>]+>/g, '').trim(); return n ? +n.replace('+', '') : null; };
  const W = { day: row(/^\|Daily Renown Decay/), retreat: row(/^\|Retreat from Combat/), civilian_contract_poor: row(/Poorly Completed/), fail_civilian_contract: row(/^\|Failing a/), cancel_contract: row(/^\|Canceling a/),
    betray_contract: row(/^\|Betrayal on/), fight_won: row(/^\|Winning a Fight/), place_destroyed: row(/^\|Destroying a Location/), civilian_contract_done: row(/\]\] Completed\|\|/), ambition: row(/Ambition\]\] Completed/) };
  /* JOBS 7 12/6 (rule 523): the two rows 523 moved, at its default; every other row the wiki's own */
  const MOVED = { civilian_contract_done: 50, fight_won: 10 };
  const mism = Object.keys(W).filter(k => W[k] == null || G[k] !== (k in MOVED ? MOVED[k] : W[k])).map(k => k + ' ours ' + G[k] + ' wiki ' + W[k] + (k in MOVED ? ' (523: ' + MOVED[k] + ')' : ''));
  const first = (ENG.match(/gains: \{[^}]*\}/) || [''])[0], firstOk = Object.keys(W).every(k => new RegExp('\\b' + k + ': ' + String(G[k]).replace('-', '\\-') + '\\b').test(first)) && !/fight_won_per_enemy/.test(first);
  ok('R1 THE TABLE: renown.json\'s gains are the wiki\'s Renown table row for row (' + Object.keys(W).map(k => k + ' ' + G[k] + (k in MOVED ? ' (wiki ' + W[k] + ', rule 523)' : '')).join(', ') + '), read out of the tarball, but the two rule 523 grew; the engine\'s first-frame copy is the file',
    !!wiki && !mism.length && firstOk && /bb_all\/1679_Renown/.test(RNJ.gains.source) && /tactical_state\.nut/.test(RNJ.gains.source) && /rule 523/.test(RNJ.gains.source), mism.join(' | ') + (firstOk ? '' : ' | first-frame copy differs')); }

/* R2 */
function engine() { const store = {}, W = { localStorage: { getItem: k => (store[k] == null ? null : store[k]), setItem: (k, v) => { store[k] = String(v); } } };
  W.window = W; vm.createContext(W); vm.runInContext(ENG, W); return W; }
{ const W = engine(), R = W.BohemiaRenown, s = () => R.score(); R.add(1000, 'the gate', 'g');
  const d = (f) => { const b = s(); f(); return s() - b; };
  const got = {
    won: d(() => R.fightEnd({ result: 'win', victory: true, alive: 0 }, 'a')), again: d(() => R.fightEnd({ result: 'win', victory: true, alive: 0 }, 'a')),
    place: d(() => R.fightEnd({ result: 'win', victory: true, alive: 0 }, 'b', { place: true })), retreat: d(() => R.fightEnd({ result: 'retreat', retreated: true }, 'c')),
    lost: d(() => R.fightEnd({ result: 'loss' }, 'd')), walked: d(() => R.fightEnd({ result: 'win', victory: true, alive: 2 }, 'e')), pulled: d(() => R.fightEnd({ result: 'withdrew', withdrew: true }, 'f')),
    done: d(() => R.fromAct('civilian_contract_done', 'j1')), poor: d(() => R.fromAct('civilian_contract_poor', 'j2')), failed: d(() => R.fromAct('fail_civilian_contract', 'j3')),
    dropped: d(() => R.fromAct('cancel_contract', 'j4')), sold: d(() => R.fromAct('betray_contract', 'j5')), ambition: d(() => R.gain('ambition', 'amb:1')),
    card: R.fightGain({ result: 'win', victory: true }, { place: true }) };
  const W2 = engine(); W2.BohemiaRenown.add(50, 'x', 'x'); W2.BohemiaRenown.fromAct('betray_contract', 'z'); const floor = W2.BohemiaRenown.score();
  ok('R2 THE ENGINE, run (rule 523): ' + JSON.stringify(got) + '; a company of 50 sold out stands at ' + floor + ' (Battle Brothers keeps the debt)',
    JSON.stringify(got) === JSON.stringify({ won: 10, again: 0, place: 20, retreat: -15, lost: -15, walked: -15, pulled: 0, done: 50, poor: -25, failed: -75, dropped: -100, sold: -200, ambition: 100, card: 20 }) && floor === -150); }   /* JOBS 7 (rule 523): a won fight that names no men pays its least (10), a place that and +10 on top, a job done 50 */

/* R3 (JOBS 5 12/4: the head-paid lines read bats(n) since ECONOMY SEVEN 12/4 made one way to say batteries; the leg read the old wording) */
{ const hook = (CW.split('\n').filter(l => /BohemiaRenown\.fightEnd\(/.test(l))[0] || '');
  const r3 = [/BohemiaRenown\.fightEnd\(oc, FIGHT_STAMP \|\|[^;]*\{ place: FIGHT_AT_PLACE \}\)/.test(hook) && !/BohemiaRenown\.fightWon\(/.test(CW),
    /FIGHT_STAMP = String\(msg\.why \|\| 'fight'\) \+ '@' \+ Date\.now\(\); FIGHT_AT_PLACE = !!msg\.place;/.test(CW) && /why: 'take:' \+ name, place: true,/.test(CW),
    /place: !!\(extra && extra\.place\)/.test(JKS) && /\{ foe: L\.fight\.label \|\| null, place: L\.clout === 'place_destroyed'[,}]/.test(JKS) && /fight\(job, 'camp', job\.camp\.men, job\.foe, job\.what, \{ place: true \}\)/.test(JKS),
    /if \(!L\.fight\) BohemiaRenown\.add\(cg, String\(L\.clout\)/.test(JKS),
    /* JOBS 6 12/5 (rule 493(c)): an ambition kept pays in the rebuilt engine (the walk-era bark on the map is retired) */
    /R\.add\(amt, 'an ambition kept', 'ambition:' \+ g\.id\)/.test(fs.readFileSync(path.join(ROOT, 'engine/bohemia_ambitions.js'), 'utf8')) && /amt = \+g\.renown \|\| \(gains && \+gains\.ambition\)/.test(fs.readFileSync(path.join(ROOT, 'engine/bohemia_ambitions.js'), 'utf8')),
    /per = -\(\+G\.day \|\| 0\)/.test(JKS) && JC.fade === undefined,
    /function settle\(job, act, nameAct\)/.test(JKS) && /BohemiaRenown\.fromAct\(nameAct \|\| act, job\.id, \{ skulls: job\.skulls \| 0, town: job\.from, title: job\.title \|\| null \}\)/.test(JKS) && /lost\(job, [^;]*'betray_contract', o\.act \|\| null\)/.test(JKS) && /if \(o\.betray\) \{/.test(JKS),
    (() => { const st = (KINDS.kinds.stolen.turns || []).find(t => t.id === 'better_offer'), so = st && st.leg.talk.opts.find(o => /Sell it/.test(o.t)), tu = KINDS.kinds.turn.legs.find(L => L.talk), go = tu && tu.talk.opts.find(o => /Give it back/.test(o.t));
      return !!so && so.betray === true && !so.act && !!go && go.betray === true && go.act === 'betray_contract' && go.go === 'paid' && go.pay > 0 && go.pay < 1; })(),
    /'Camp cleared: ' \+ job\.what \+ '\. Paid ' \+ bats\(n\) \+ ' \(' \+ heads \+ ' put down\)\.', true\)/.test(JKS) && /' put down on the road\. Paid ' \+ bats\(n\) \+ '\.', true\)/.test(JKS) && /settle\(job, \(whole \|\| n >= job\.pay\)/.test(JKS)];
  ok('R3 THE HOOKS: the fight end asks fightEnd with the stamped place; a seat taken, a place leg and a camp hand over a place; a fought place leg is paid once; an ambition pays; the fade reads gains.day; a sold-out job settles the name\'s betrayal (both choices say it in the data); a head-paid job is whole',
    r3.every(Boolean), r3.map(b => b ? 1 : 0).join('')); }

/* R4 */
function jobKinds(W) { const store = W.__store || {}; const ctx = Object.assign(W, { console, Math, JSON, Date, Object, Array, String, Number, RegExp, isNaN, parseInt, parseFloat, setTimeout: () => 0, clearTimeout() {} });
  ctx.parent = ctx; vm.runInContext(JKS, ctx); ctx.BohemiaJobKinds.set(KINDS); return ctx.BohemiaJobKinds; }
{ const W = engine(), K = jobKinds(W); W.BohemiaRenown.add(1000, 'the gate', 'g'); const s = () => W.BohemiaRenown.score(), out = {};
  [['done', 'civilian_contract_done'], ['poor', 'civilian_contract_poor'], ['failed', 'fail_civilian_contract'], ['dropped', 'cancel_contract']].forEach(([k, a], i) => { const b = s(); K.settleJob({ id: 'gate-' + i, from: 'Church' }, a); out[k] = s() - b; });
  const b = s(); K.settleJob({ id: 'gate-sold', from: 'Church' }, 'fail_civilian_contract', 'betray_contract'); out.sold = s() - b;
  const acts = (W.__JOB_SETTLED_ACTS || []).map(a => a.act + '/' + a.name).slice(-1)[0];
  ok('R4 A SETTLED JOB, run in the job kinds\' own file: ' + JSON.stringify(out) + '; the sold-out job\'s town takes ' + acts,
    JSON.stringify(out) === JSON.stringify({ done: 50, poor: -25, failed: -75, dropped: -100, sold: -200 }) && acts === 'fail_civilian_contract/betray_contract'); }   /* JOBS 7 (rule 523(b)): a job done 50 */

/* R5 (JOBS 7 12/6, rule 523(g): the coordinator's own case, played by the pace tool on renown.json as it stands) */
{ let P = null; try { delete require.cache[require.resolve(path.join(ROOT, 'tools/bohemia_jobs_renown_pace.js'))]; const log = console.log; console.log = () => {}; try { P = require(path.join(ROOT, 'tools/bohemia_jobs_renown_pace.js')); } finally { console.log = log; } } catch (e) { P = null; }
  const g = P && P.case_g;
  ok('R5 THE PACE (rule 523(g)): a three-day job with an easy fight (' + (g && g.easy) + ') and a middling one (' + (g && g.middling) + '): +' + (g && g.before_rank) + ' before the first rank, +' + (g && g.after_rank) + ' after (Battle Brothers\' table +' + (g && g.bb_job) + ', x' + (g ? (g.before_rank / g.bb_job).toFixed(1) : '?') + '); 450 in ' + (g && g.now[450]) + ' jobs (was ' + (g && g.bb[450]) + '), 1,500 in ' + (g && g.now[1500]) + ' (was ' + (g && g.bb[1500]) + ')',
    !!g && g.easy === 10 && g.middling === 25 && g.before_rank === 85 && g.after_rank === 76 && g.now[450] === 6 && g.now[1500] === 20 && g.before_rank / g.bb_job >= 2.6 && g.before_rank / g.bb_job <= 3.6); }

/* H1 */
{ const N = JC.needs.value, want = {}; (ENEM.rows || []).forEach(r => { if (r && r.faction && /^(unhold|serpent)$/.test(r.from || '')) want[r.faction] = r.from === 'unhold' ? 700 : 450; });
  const B = (JC.beasts || {}).value || {}, bm = Object.keys(want).filter(k => B[k] !== want[k]).concat(Object.keys(B).filter(k => !(k in want)));
  const h1 = [N.fortress && N.fortress['1'] === 1050 && N.fortress['2'] === 1050 && N.fortress['3'] === 1050,
    JSON.stringify((JC.kinds || {}).value) === JSON.stringify({ siege: 1500, 'root-out': 1500 }) && /break_siege_action/.test(JC.kinds.source),
    !bm.length && Object.keys(want).length >= 10 && /hunting_unholds_action/.test(JC.beasts.source),
    (JC.big_houses || {}).value === 'fortress' && /make_nobles_aware/.test(JC.big_houses.why),
    !!JC.words && JC.words.draft === true && /know your name/.test(JC.words.keeper_shut) && /\{need\}/.test(JC.words.line_shut),
    SHELF.counts.fortress === 1 && CLK.jobs.most_at_once.fortress === 1 && CLK.jobs.days_before_a_new_one.fortress === 2.5 &&   /* JOBS NINE 12/6 (rule 561): one at a time, back a fifth sooner */ /'fortress': 1,/.test(T('tools/bohemia_run2_board_shelf.py'))];
  ok('H1 THE DATA: a fortress\'s every skull 1050, siege and root-out 1500, ' + Object.keys(want).length + ' lab beasts by their Battle Brothers source (unhold 700, serpent 450), the big house is the fortress, the keeper\'s words, one job at a time',
    h1.every(Boolean), h1.map(b => b ? 1 : 0).join('') + (bm.length ? ' beasts off: ' + bm.join(',') : '')); }

/* H2, H3: the deal, run */
const PLACES = [['Anarchists', 'town'], ['Blues', 'town'], ['Caravans', 'fortress'], ['Cartel', 'fortress'], ['Church', 'town'], ['Colorful', 'camp'],
  ['Custom', 'camp'], ['Homeless', 'camp'], ['Mob', 'fortress'], ['Network', 'fortress'], ['Reds', 'town'], ['Remnants', 'fortress'], ['Trades', 'camp'], ['Volunteers', 'camp']];
function shelfDoc() { const doc = JSON.parse(JSON.stringify(SHELF)), have = {}; doc.offers.forEach(o => { have[o.id] = 1; });
  ((KINDS.board_people && KINDS.board_people.rows) || []).forEach(o => { if (o && o.id && !have[o.id] && /\{pay\}/.test(o.says || '')) doc.offers.push(o); });
  doc.clout_needs = JC.needs.value; doc.clout_kinds = JC.kinds.value; doc.clout_beasts = JC.beasts.value; doc.clout_big = JC.big_houses.value; doc.clout_words = JC.words; return doc; }
const OWN = {}; shelfDoc().offers.forEach(o => { OWN[o.id] = !o.when; });
function world(src) {
  const store = {}, W = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } }, WORLD_SEED: 'K7QM9X' };
  W.window = W; W.parent = W; W.globalThis = W; W.T = { day: 1, min: 8 * 60 }; W.TOWN_CLOCK = { data: CLK }; W.console = console;
  vm.createContext(W);
  ['engine/bohemia_world_seed.js', 'engine/bohemia_stall_prices.js', 'engine/bohemia_town_clock.js'].forEach(f => vm.runInContext(T(f), W));
  vm.runInContext(ENG, W); jobKinds(W); vm.runInContext(src || SHS, W); W.BohemiaBoardShelf.set(shelfDoc()); return W;
}
function run(W, score, days, tr) {   /* every place's board, day by day (a fresh deal each day: nothing held, nothing done) */
  W.localStorage.setItem('bohemia.renown.v1', JSON.stringify({ score, keys: [], log: [] }));
  const seen = {}, perDay = [], places = PLACES.map(([name, tier]) => ({ name, tier, traits: tr ? tr(name) : [] }));
  for (let d = 1; d <= days; d++) { W.T.day = d; const day = {};
    places.forEach(p => { const ids = (W.BohemiaBoardShelf.pick({ name: p.name, tier: p.tier }, d, { traits: [], held: [], done: [], places }) || []).map(o => o.id); day[p.name] = ids; ids.forEach(id => { (seen[id] = seen[id] || []).push(p.name + '@' + d); }); });
    perDay.push(day); }
  return { seen, perDay };
}
const KIND = id => { const r = KINDS.offers && KINDS.offers[id]; return r && r.kind; };
{ const W = world();
  const n0 = run(W, 0, 30), forts = PLACES.filter(p => p[1] === 'fortress').map(p => p[0]);
  const bossAt0 = []; n0.perDay.forEach((day, i) => forts.forEach(f => day[f].forEach(id => { bossAt0.push(f + ' d' + (i + 1) + ' ' + id); })));   /* everything a big house posts is its bosses' */
  W.T.day = 1; const shut = forts.map(f => { const w = W.BohemiaBoardShelf.waits(f, 'fortress', 1); return f + ':' + (w ? w.need + (w.shut ? ' shut' : '') : 'none'); });
  const thin = []; n0.perDay.slice(0, 1).forEach(day => PLACES.forEach(([p, t]) => { if (t !== 'fortress' && day[p].length < W.BohemiaBoardShelf.countOf(t, p, 1)) thin.push(p + ' ' + day[p].length); }));   /* JOBS NINE 12/6 (rule 561): the turn's size (countOf) */
  ok('H2 a NOBODY, days 1 to 30: no big house posts one job, its news\'s and raid\'s work being its bosses\' too (' + bossAt0.length + '), each says shut at 1050 (' + shut.join(', ') + '), every camp and town posts its size on day 1',
    !bossAt0.length && shut.every(s => /:1050 shut$/.test(s)) && !thin.length, bossAt0.slice(0, 3).join(' | ') + ' ' + thin.join(','));
  const n1 = run(W, 1100, 30), many = [], bossAt1 = [];
  n1.perDay.forEach((day, i) => forts.forEach(f => { if (day[f].length > 1) many.push(f + ' d' + (i + 1) + ' ' + day[f].length); day[f].forEach(id => { if (OWN[id]) bossAt1.push(f); }); }));
  const shut1 = forts.filter(f => { const w = W.BohemiaBoardShelf.waits(f, 'fortress', 1); return w && w.shut; });
  ok('H2 at PROFESSIONALS (1100): the big houses post their bosses\' work (' + bossAt1.length + ' board-days, ' + new Set(bossAt1).size + ' of 5 houses), one job at a time (' + many.length + ' boards over one), none says shut',
    bossAt1.length >= 20 && new Set(bossAt1).size === 5 && !many.length && !shut1.length, many.slice(0, 3).join(' | ') + ' shut ' + shut1.join(','));
  const busy = (n) => { const i = PLACES.findIndex(p => p[0] === n); return i % 3 === 0 ? ['market_day'] : i % 3 === 1 ? ['sickness'] : ['raided']; };
  const nb = run(W, 0, 12, busy), newsAt0 = []; nb.perDay.forEach((day, i) => forts.forEach(f => day[f].forEach(id => newsAt0.push(f + ' d' + (i + 1) + ' ' + id))));
  const thinB = PLACES.filter(([p, t]) => t !== 'fortress' && !nb.perDay[0][p].length).map(p => p[0]);
  const ob = run(W, 1100, 12, busy), forts1 = new Set(); ob.perDay.forEach(day => forts.forEach(f => { if (day[f].length) forts1.add(f); }));
  ok('H2 a busy valley (market days, sick spells, raids): a nobody\'s big houses post nothing of their news or their raids (' + newsAt0.length + '), the towns and camps post theirs; at PROFESSIONALS the big houses post (' + forts1.size + ' of 5)',
    !newsAt0.length && !thinB.length && forts1.size === 5, newsAt0.slice(0, 3).join(' | ') + ' ' + thinB.join(','));
  const war = (r) => Object.keys(r.seen).filter(id => /^(siege|root-out)$/.test(KIND(id) || ''));
  const bear = (r) => Object.keys(r.seen).filter(id => /^jb-hunt-(bear|two-bears|sloth)$/.test(id));
  const w1499 = war(run(W, 1499, 30)), w1500 = war(run(W, 1500, 30)), b699 = bear(run(W, 699, 30)), b700 = bear(run(W, 700, 30));
  ok('H2 Break the ring and Root out: posted nowhere at 1499 (' + w1499.join(',') + '), at 1500 ' + w1500.length + ' of them; the bear and sloth hunts nowhere at 699 (' + b699.join(',') + '), at 700 ' + b700.length,
    !w1499.length && w1500.length >= 1 && !b699.length && b700.length >= 1);
  /* H3 planted */
  const P1 = SHS.replace("if (k && +KN[k] > n) n = +KN[k];", '').replace("KJ.beastsOf(o).forEach(function (b) { if (+BN[b] > n) n = +BN[b]; });", '');
  const P2 = SHS.replace('if (waiting.length && !bigHouse(tier)) {', 'if (waiting.length) {');
  let pw = [], pb = [];
  try { pw = war(run(world(P1), 1499, 30)); } catch (e) { pw = ['ERR ' + e.message]; }
  try { const r = run(world(P2), 0, 10); r.perDay.forEach(day => forts.forEach(f => day[f].forEach(id => { if (OWN[id]) pb.push(f); }))); } catch (e) { pb = []; }
  ok('H3 PLANTED: the shelf without the kind and beast floors posts ' + pw.length + ' sieges and root-outs at 1499; without the big house\'s rule a nobody\'s big houses post their bosses\' work on ' + pb.length + ' board-days (the gate bites)',
    P1 !== SHS && P2 !== SHS && pw.length >= 1 && pb.length >= 1); }

/* H4 */
/* JOBS 6 12/5 (rule 495(b)): the keeper's line and the line under the board are worked out in the board's own module (talk()); the
   town screen draws what it hands (was: both legs read the page's own copy) */
{ const h4 = [/if \(WS && WS\.shut && CW\.keeper_shut\) out\.shut = CW\.keeper_shut;/.test(SHS) && /body\.appendChild\(speak\(k, TK\.shut \|\| line \|\| (\w+ \|\| )*TK\.keeper\)\)/.test(SS) /* JOBS 7 12/6: other lanes' voices (FACTIONS TWO's wsay, then bsay) go before his plain line; the shut line still comes first */,
    /wn\.className = 'slots waits' \+ \(TK\.waits\.shut \? ' shut' : ''\)/.test(SS) && /\(WS\.shut && CW\.line_shut\) \? CW\.line_shut/.test(SHS),
    /d\.clout_big = c\.big_houses\.value/.test(SHS) && /shut: !open && bigHouse\(tier\)/.test(SHS)];
  ok('H4 THE TOWN SCREEN: the keeper says it from his face first, the line under the board says when the bosses talk; the shelf reads the file', h4.every(Boolean), h4.map(b => b ? 1 : 0).join('')); }

if (process.env.NAME_PACE_FILES) done();

/* P1, P2 */
function walk(args, tag) {
  const out = path.join(os.tmpdir(), 'bh_' + tag + '_' + process.pid);
  cp.execFileSync('node', [path.join(ROOT, 'tools/bohemia_jobs_the_big_houses_on_the_phone.js'), '--out', out, '--tag', tag].concat(args), { stdio: ['ignore', 'inherit', 'inherit'], timeout: 900000 });
  return JSON.parse(fs.readFileSync(path.join(out, 'big_houses_' + tag + '.json'), 'utf8'));
}
try {
  const runs = [walk([], 'gate_demo'), walk(['--alpha'], 'gate_alpha')], bad = [], errs = [];
  runs.forEach(R => R.walks.forEach(w => { (w.errs || []).forEach(e => errs.push(e)); if (w.err) bad.push((R.alpha ? 'alpha ' : 'demo ') + 'ERR ' + w.err);
    const [a, t, b] = w.rows || [];
    const okA = a && a.opened && a.tier === 'fortress' && a.score === 0 && a.shut && /know your name/i.test(a.say || '') && a.sayOnGlass && /BOSSES TALK AT 1050/.test(a.line || '');
    const okT = t && t.opened && t.tier === 'town' && t.people.length >= 1 && !t.shut;
    const okB = b && b.opened && b.tier === 'fortress' && b.score >= 1050 && !b.shut && b.people.length >= 1 && b.people.length <= 2;   /* one at a time, one more from a town that likes him (rule 453) */
    if (!okA || !okT || !okB) bad.push((R.alpha ? 'alpha' : 'demo') + ' ' + w.shape + ': ' + JSON.stringify([a, t, b].map(r => r ? { n: r.name, sc: r.score, o: r.opened, p: r.people.length, s: r.shut, say: (r.say || '').slice(0, 60), g: r.sayOnGlass, l: r.line } : null)).slice(0, 500)); }));
  ok('P1 ON HIS PHONE, the demo and the alpha, upright: a new company at a big house hears "come back when people know your name" from the keeper on the glass, THE BOSSES TALK AT 1050 under the board; a town serves him; at PROFESSIONALS the big house is open, one job at a time',
    runs.every(R => R.walks.length >= 1) && !bad.length, bad.join(' | '));
  ok('P2 nothing threw', !errs.length, errs.slice(0, 3).join(' | '));
} catch (e) { ok('the phone legs ran', false, String(e && e.message || e).slice(0, 300)); }
done();
