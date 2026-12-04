#!/usr/bin/env node
/* FOLLOWERS ARE EARNED (STAFF 3 11/30, VAMILY rule 499, his note 3: 'in Battle Brothers, for people to join your retinue, you have to do
   certain things to unlock that type of retinue slot... the retinue guy that helps with more people that I can get at settlements,
   actually have to hire 12 people'; STAFF 4 11/30, rule 499(h): 'always think about how battle brothers did it and then we add to it').
   Every camp follower carries Battle Brothers' own way in where the game counts that thing (records/target/bb/retinue.json 'earn',
   'as_bb'), judged by HOME BASE's one evaluator (engine/bohemia_home.js wayMet: no second unlock system), counted by the camp book's deeds
   (engine/bohemia_camp.js did/most/facts), told once the moment it opens (opened: in the hall, and on the end screen of the fight that
   met it), shut in the hall until then (its how-line said).
     E1 THE DATA: every row's 'bb' is Battle Brothers' requirement word for word (bb_all/1940 to 1975, held below); a way of a kind the
        evaluator knows, a how-line with {have} and {need}; the Scavenger has none (Battle Brothers: 'Have a heart'); 'as_bb' true on
        every row whose way IS Battle Brothers' count, and their number never falls (AS_BB_FLOOR)
     E2 THE BOOK: a new company has only the Scavenger open, every other one saying '0 of N'; the deeds open exactly the ones they meet;
        a deed counted twice by its key counts once; opened() tells each once
     E3 THE HALL AND THE DEEDS: the hall refuses a follower not earned and says how; the card and the tile show it; a hire, a town, a job,
        a won fight, a smith's mend, a clinic's treatment, a man let go, the company's size and the valley's towns each counted
     E4 THE RECRUITER: earned, he makes a man a tenth cheaper and puts 2 to 4 more men at the post (the hall's recruiterCut and recruiterMore)
     E5 BATTLE BROTHERS' OWN COUNTS, each one short and then met: the Blacksmith (5 pieces mended), the Surgeon (5 men treated), the
        Paymaster (16 men at once, and still met when he has fewer later), the Drill Sergeant (a man with a mark for life let go), the
        Minstrel (every town; never met while the valley's count is unknown), the Bounty Hunter (3 named pieces in the stash and on his men),
        the Agent (a town's bar at 90), the Lookout (10 places found under the fog), the Brigand (4 caravans beaten), the Cartographer (a
        landmark seen), the Trader (25 trade goods sold)
     E6 THE END SCREEN: the fight that met a way hands the follower to the end screen (fight.campOpened), which draws his face and the
        hall's own line
     E9 THE BOUNTY HUNTER (STAFF 5 12/4): Battle Brothers' +3 on every man's champion chance, handed by the door to the real fight's roll
        (more champions over the same seeded bands, none lost, no other man moved), and 30 to 75 batteries a champion slain on the end
        screen; nothing without him
     E7 THE CAMP'S MOMENTS (rule 499(k)): on the map, his name's new rank, a new place by the fire (only while one stands empty, Battle
        Brothers' Retinue Slot event) and a follower earned are each said once by his best man's face and posted on the feed; a new game
        starts quiet
     P1 PLANTED: a way the evaluator does not know reads as shut, never open; a 'most' way with no count of all reads shut
   No browser. The phone proof: tools/bohemia_staff_followers_earned_on_the_phone.js */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w ? '  [' + w + ']' : '')); };
const store = {};
global.window = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } } };
const H = require(path.join(ROOT, 'engine/bohemia_home.js')); window.BohemiaHome = H;
const C = require(path.join(ROOT, 'engine/bohemia_camp.js'));
const RET = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/retinue.json'), 'utf8')), F = RET.followers.value;
const KINDS = ['boss', 'lives_there', 'clout', 'job', 'hired', 'found', 'recruited', 'won', 'towns', 'jobs', 'did', 'most'];
/* Battle Brothers' requirement, each follower's own page (reference/library/grok/wiki/PAGES_ALL.tar.gz bb_all/1940 to 1975) */
const BB = { agent: 'Have 90 Relations (allied) with a noble house or city state', alchemist: 'Craft 15 items at the Taxidermist', blacksmith: 'Repair 5 items at the smith in a settlement',
  bounty_hunter: 'Have 3 Named or Legendary items in your possession', brigand: 'Raid 4 caravans', cartographer: 'Discover 1 of the Legendary Locations', cook: 'Have 8 different provisions with you',
  drill_sergeant: 'Retired a brother with a Permanent Injury', lookout: 'Discovered 10 locations on your own', minstrel: 'Visit every settlement on the map', negotiator: 'Complete 15 Contracts',
  paymaster: 'Have a roster of 16 men', quartermaster: 'Complete 5 Escort Caravan Contracts', recruiter: 'Recruit 12 men', scavenger: 'Have a heart', scout: 'Win 5 battles against Beasts',
  surgeon: 'Treat 5 men with Injuries at a temple', trader: 'Sell 25 Trade Goods' };
const AS_BB_FLOOR = 16;   /* STAFF 4 11/30: 16 of 18 are Battle Brothers' own count (STAFF 3 11/30: 5); this may only go up */
const clear = () => Object.keys(store).forEach(k => delete store[k]);
console.log('\nFOLLOWERS ARE EARNED\n');
{ const bbBad = F.filter(f => !(f.earn && f.earn.bb === BB[f.id]));
  const bad = F.filter(f => f.id !== 'scavenger' && !(f.earn && Array.isArray(f.earn.by) && f.earn.by.length && f.earn.by.every(w => KINDS.includes(w.kind)) && /\{have\}/.test(f.earn.how) && /\{need\}/.test(f.earn.how)));
  const sc = F.find(f => f.id === 'scavenger'), rc = F.find(f => f.id === 'recruiter').earn.by[0];
  const asBB = F.filter(f => f.earn && f.earn.as_bb === true).map(f => f.id), noWhy = F.filter(f => f.earn && f.earn.as_bb !== true && !(f.earn.why || '').length).map(f => f.id);
  ok('E1 THE DATA: ' + (F.length - bbBad.length) + ' of ' + F.length + " carry Battle Brothers' requirement word for word; " + (F.length - bad.length) + ' with a way in (the Scavenger: none, open from the start); the Recruiter: ' + JSON.stringify(rc),
    F.length === 18 && !bbBad.length && !bad.length && sc && Array.isArray(sc.earn.by) && sc.earn.by.length === 0 && rc.kind === 'recruited' && rc.n === 12, bbBad.concat(bad).map(f => f.id).join(','));
  ok('E1 AS BATTLE BROTHERS: ' + asBB.length + ' of 18 are its own count (floor ' + AS_BB_FLOOR + '): ' + asBB.join(', ') + '; each other one says why', asBB.length >= AS_BB_FLOOR && !noWhy.length, 'no why: ' + noWhy.join(',')); }
{ clear();
  const o0 = C.offer(), open0 = o0.filter(o => !o.soon && !o.locked).map(o => o.id), lines0 = o0.filter(o => o.locked && /\(0 of \d+/.test(o.how)).length;
  for (let i = 0; i < 12; i++) C.did('recruit', 'man' + i); C.did('recruit', 'man3');
  C.did('town', 'A'); C.did('town', 'B'); C.did('town', 'A');
  for (let i = 0; i < 4; i++) C.did('won', null, null);
  const f = C.facts(), o1 = C.offer(), open1 = o1.filter(o => !o.soon && !o.locked).map(o => o.id).sort();
  const want = F.filter(r => !r.shut && (!r.earn.by.length || r.earn.by.some(w => (w.kind === 'recruited' && w.n <= 12) || (w.kind === 'towns' && !w.all && w.n <= 2) || (w.kind === 'won' && !w.family && w.n <= 4)))).map(r => r.id).sort();
  const told = C.opened(), again = C.opened();
  ok('E2 THE BOOK: a new company ' + open0.join(',') + ' open (' + lines0 + ' saying 0 of N); after 12 hires (one twice), 2 towns (one twice), 4 fights won: ' + JSON.stringify({ recruited: f.recruited, towns: f.towns, won: f.won }) + ', open ' + open1.join(','),
    JSON.stringify(open0) === '["scavenger"]' && lines0 > 0 && f.recruited === 12 && f.towns === 2 && f.won === 4 && JSON.stringify(open1) === JSON.stringify(want) && told.slice().sort().join() === want.filter(id => F.find(r => r.id === id).earn.by.length).join() && again.length === 0,
    'want ' + want.join(',') + '; told ' + told.join(',') + ' then ' + again.length);
  C.did('won', null, null); const scoutBefore = C.earned('scout'); for (let i = 0; i < 5; i++) C.did('won', null, 'beasts');
  ok('E2 THE SCOUT: five fights won against no beast leave him shut, five against beasts open him (Battle Brothers: Win 5 battles against Beasts)', !scoutBefore && C.earned('scout')); }
{ const ss = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8'), al = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_ALPHA_0_9.html'), 'utf8'), jk = fs.readFileSync(path.join(ROOT, 'slices/bohemia_job_kinds.js'), 'utf8');
  const ro = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_ROSTER_SCREEN.html'), 'utf8'), cw = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html'), 'utf8'), rg = fs.readFileSync(path.join(ROOT, 'slices/bohemia_region.js'), 'utf8');
  const take = /if\(C\.earned && !C\.earned\(f\.id\)\)\{ heard\(f\.how \|\| C\.earnLine\(f\.id\)\); return false; \}/.test(ss);
  const card = /if\(f\.locked && !f\.hired\) bt = act\('Not yet', String\(f\.price\), function\(\)\{ heard\(f\.how\); \}, true\);/.test(ss) && /d\.textContent = f\.locked && !f\.hired \? f\.how : f\.says;/.test(ss);
  const tile = /if\(f\.locked && !f\.hired\) bt = act\('Not yet', '', function\(\)\{ heard\(f\.how\); \}, true\);/.test(ss);
  const hooks = /campDeed\('recruit', def\.hid \|\| def\.name\);/.test(ss) && /campDeed\('town', S\.place\.name\);/.test(ss) && /root\.BohemiaCamp\.did\('job', job\.id, job\.plays \|\| null\)/.test(jk) &&
    /BCw\.did\('won', null, beastW \? 'beasts' : null\)/.test(al) && /NF\._campWon = 0;/.test(al);
  const hooks4 = /campDeed\('mend', null, null, done && done\.pieces\);/.test(ss) && (ss.match(/campDeed\('treat', null\);/g) || []).length === 2 &&
    /C\.most\('roster', companyNow\(\)\.fighters\)/.test(ss) && /C\.allOf\('valley_towns', names\.length\); C\.most\('valley_towns', /.test(ss) && (ss.match(/campCounts\(\); /g) || []).length >= 3 &&
    /BohemiaCamp\.did\('retire_hurt', m\.name\)/.test(ro) && /if\(!x\.back\) campDeed\('sell_trade', null\);/.test(ss) && /if\(it && it\.trade\) campDeed\('sell_trade', null\);/.test(ss) &&
    /var fr0 = fogRadius\(\), fp = fogFoundNear\(city\.x, city\.y, fr0\); fogReveal\(city\.x, city\.y, fr0\); fogFoundCount\(fp\);/.test(cw) && /BohemiaCamp\.did\('discovered', p\.n\)/.test(cw) &&
    /BohemiaCamp\.did\('raid', pid4\)/.test(cw) && /\(window\.__RAIDED_CARAVAN = window\.__RAIDED_CARAVAN \|\| \{\}\)\[id\] = 1;/.test(cw) && /BohemiaCamp\.did\('legendary', m\.id\)/.test(rg);
  ok('E3 THE HALL AND THE DEEDS: refused and said, the card and the tile shut with the line; a hire, a town, a job, a won fight, a mend, a treatment, a man let go marked, a trade good sold, a place found under the fog, a caravan beaten, a landmark seen, the company and the towns counted',
    take && card && tile && hooks && hooks4, ['take ' + take, 'card ' + card, 'tile ' + tile, 'hooks ' + hooks, 'hooks4 ' + hooks4].join(', ')); }
{ const ss = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8'), r = F.find(f => f.id === 'recruiter');
  clear(); const cut0 = C.mult('hire'); C.hire('recruiter');
  const okR = r.nums.hire === 0.9 && r.nums.postLo === 2 && r.nums.postHi === 4 && C.mult('hire') === 0.9 && cut0 === 1 && C.plus('postLo') === 2 && C.plus('postHi') === 4 &&
    /function recruiterCut\(\)\{ try\{ return window\.BohemiaCamp && BohemiaCamp\.mult \? BohemiaCamp\.mult\('hire'\) : 1;/.test(ss) && /n \+= recruiterMore\(/.test(ss);
  ok('E4 THE RECRUITER: hire x' + C.mult('hire') + ', ' + C.plus('postLo') + ' to ' + C.plus('postHi') + ' more men at the post, ' + r.price + ' batteries (Battle Brothers 3,000 crowns at ten to one)', okR); }
{ const rowBy = id => F.find(f => f.id === id), way = id => rowBy(id).earn.by[0];
  const step = (id, short, meet) => { clear(); short(); const a = C.earned(id), la = C.earnLine(id); meet(); const b = C.earned(id); return { a, b, la, line: C.earnLine(id) }; };
  const R = {};
  R.blacksmith = step('blacksmith', () => { C.did('mend', null, null, 3); C.did('mend', null, null, 1); C.did('mend', null, null, 0); }, () => C.did('mend', null, null, 1));
  R.surgeon = step('surgeon', () => { for (let i = 0; i < 4; i++) C.did('treat', null); }, () => C.did('treat', null));
  R.paymaster = step('paymaster', () => { C.most('roster', 15); }, () => { C.most('roster', 16); C.most('roster', 9); });
  R.drill_sergeant = step('drill_sergeant', () => { C.did('recruit', 'a'); }, () => C.did('retire_hurt', 'DESI'));
  R.minstrel = step('minstrel', () => { C.allOf('valley_towns', 13); C.most('valley_towns', 12); }, () => C.most('valley_towns', 13));
  const minstrelUnknown = (() => { clear(); C.most('valley_towns', 40); return C.earned('minstrel'); })();
  R.minstrelShort = (() => { clear(); C.allOf('valley_towns', 10); C.most('valley_towns', 9); return C.earned('minstrel'); })();
  R.lookout = step('lookout', () => { for (let i = 0; i < 9; i++) C.did('discovered', 'P' + i); C.did('discovered', 'P3'); }, () => C.did('discovered', 'P9'));
  R.brigand = step('brigand', () => { for (let i = 0; i < 3; i++) C.did('raid', 'c' + i); }, () => C.did('raid', 'c3'));
  R.cartographer = step('cartographer', () => {}, () => C.did('legendary', 'seven_magic_mountains'));
  R.trader = step('trader', () => { for (let i = 0; i < 24; i++) C.did('sell_trade', null); }, () => C.did('sell_trade', null));
  R.bounty_hunter = step('bounty_hunter', () => { store['bohemia.bag.v1'] = JSON.stringify([{ id: 'named_press_mallet' }, { id: 'kitchen_knife' }]); store['bohemia.climb.v1'] = JSON.stringify({ ROSA: { gear: { main: { id: 'named_seven_iron' }, body: null } } }); },
    () => { store['bohemia.bag.v1'] = JSON.stringify([{ id: 'named_press_mallet' }, { id: 'named_ward_knife' }]); });
  R.agent = step('agent', () => { store['bohemia.relations.v1'] = JSON.stringify({ bars: { church: 89.5, reds: 40 } }); }, () => { store['bohemia.relations.v1'] = JSON.stringify({ bars: { church: 90, reds: 40 } }); });
  const wants = { blacksmith: { kind: 'did', what: 'mend', n: 5 }, surgeon: { kind: 'did', what: 'treat', n: 5 }, paymaster: { kind: 'most', what: 'roster', n: 16 }, drill_sergeant: { kind: 'did', what: 'retire_hurt', n: 1 },
    minstrel: { kind: 'most', what: 'valley_towns', all: true }, lookout: { kind: 'did', what: 'discovered', n: 10 }, brigand: { kind: 'did', what: 'raid', n: 4 },
    cartographer: { kind: 'did', what: 'legendary', n: 1 }, trader: { kind: 'did', what: 'sell_trade', n: 25 }, bounty_hunter: { kind: 'most', what: 'named', n: 3 }, agent: { kind: 'most', what: 'bar', n: 90 } };
  const dataOk = Object.keys(wants).filter(id => { const w = way(id), x = wants[id]; return !Object.keys(x).every(k => w[k] === x[k]); });
  const each = Object.keys(R).filter(k => k !== 'minstrelShort').filter(id => !(R[id].a === false && R[id].b === true));
  ok("E5 BATTLE BROTHERS' OWN COUNTS: each one short then met (" + Object.keys(wants).map(id => id + ' ' + R[id].la.replace(/^.*\(/, '(')).join('; ') + '); every town before the count is known never opens the Minstrel, 9 of 10 does not',
    !dataOk.length && !each.length && minstrelUnknown === false && R.minstrelShort === false, 'data ' + dataOk.join(',') + '; not short-then-met ' + each.join(',')); }
{ const al = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_ALPHA_0_9.html'), 'utf8'), de = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_DEMO.html'), 'utf8'), sp = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SPOILS_SCREEN.html'), 'utf8');
  /* STAFF 5 12/4 (rule 495(b)): the line is the camp book's (openedRows), the four hand-built copies gone; the shells hand its rows */
  clear(); for (let i = 0; i < 5; i++) C.did('won', null, 'beasts'); const oR = C.openedRows(), sc = oR.filter(o => o.id === 'scout')[0], oR2 = C.openedRows();
  const rowsOk = !!sc && sc.name === 'Danny Nguyen' && sc.word === 'THE SCOUT' && sc.line === "THE SCOUT: Danny Nguyen will work for you now. Find him in a town's hall." && sc.says === "Danny Nguyen will work for you now. Find him in a town's hall." && sc.self === "I'll work for you now. Find me in a town's hall." && !oR2.length;
  const shell = rowsOk && [al, de].every(t => /if\(BCw\.openedRows && d\) d\.campOpened = BCw\.openedRows\(\);/.test(t) && !/W4\.opened/.test(t));
  const screen = /function drawCampOpened\(el\)\{/.test(sp) && /S\.fight\.campOpened/.test(sp) && /drawCampOpened\(el\);/.test(sp) && /faceCanvas\(r\.name\)/.test(sp.slice(sp.indexOf('function drawCampOpened')));
  ok('E6 THE END SCREEN: the fight that met a way hands the follower over (fight.campOpened) and the end screen draws his face and the hall\'s line', shell && screen, 'shell ' + shell + ', screen ' + screen); }
{ /* E7 THE CAMP'S MOMENTS (STAFF 4, rule 499(k)): the map's watcher (slices/bohemia_camp_moments.js) on the real camp book and renown */
  clear(); const said = [], feed = [];
  global.document = { hidden: false }; const si = global.setInterval; global.setInterval = () => 0;
  window.BohemiaCamp = C; require(path.join(ROOT, 'engine/bohemia_renown.js')); const RN = window.BohemiaRenown;
  window.BohemiaMaterials = { ten: { say: o => { said.push(o); return true; } } }; window.BOHEMIA_FEED = { push: p => feed.push(p) };
  window.BohemiaYourPlace = { who: () => ({ name: 'ROSA', look: 'person_town_7' }) };
  require(path.join(ROOT, 'engine/bohemia_money_words.js'));   /* ECONOMY SEVEN 12/4: the map loads the one line filler before the watcher (rule 495(b)) */
  require(path.join(ROOT, 'slices/bohemia_camp_moments.js')); global.setInterval = si; const M = window.BohemiaCampMoments;
  M.tick(); const quiet = said.length;                       /* a new game: the first look says nothing */
  RN.add(260, 'the gate'); M.tick(); const at250 = said.map(o => o.id);
  M.tick(); const again = said.length;
  RN.add(250, 'the gate'); M.tick(); const at510 = said.slice(at250.length).map(o => o.id);
  C.did('mend', null, null, 5); M.tick(); const op = said.find(o => o.id === 'opens:blacksmith');
  C.hire('scavenger'); RN.add(250, 'the gate'); M.tick(); const at760 = said.slice(at250.length + at510.length + 1).map(o => o.id);
  const rank = said.find(o => o.id === 'rank:500');
  const s1 = said.find(o => o.id === 'slot:1'), s2 = said.find(o => o.id === 'slot:2');   /* the new place names who he can take on now */
  const okM = quiet === 0 && JSON.stringify(at250) === '["rank:250","slot:1"]' && again === 2 && JSON.stringify(at510) === '["rank:500"]' && JSON.stringify(at760) === '["rank:750","slot:2"]' &&
    op && op.tag === 'THE BLACKSMITH' && /^Walt Hensley will work for you now\. Find him in a town's hall\.$/.test(op.line) && rank && rank.tag === 'OUR NAME' && /good for it\.$/.test(rank.line) &&
    s1 && /^We can feed one more by the fire now\. Dot, the scavenger, would come\. Find her in a town's hall\.$/.test(s1.line) && s2 && /Walt, the blacksmith, would come\. Find him in a town's hall\.$/.test(s2.line) &&
    said.every(o => o.who && o.who.name === 'ROSA' && o.who.look) && feed.length === said.length && feed.every(p => p.who === 'ROSA' && p.kind === 'company' && p.draft === true);
  ok("E7 THE CAMP'S MOMENTS: a new game quiet; 250 FOLLOWERS says the rank and the first place by the fire once, naming who would come (the Scavenger, open from the start); 500 the rank alone; five mends the Blacksmith; 760 the rank and the second place; each by his best man's face and on the feed",
    okM, JSON.stringify({ quiet, at250, again, at510, at760, op: op && [op.tag, op.line], rank: rank && [rank.tag, rank.line], slots: [s1 && s1.line, s2 && s2.line], feed: feed.length }));
  const cw = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html'), 'utf8'), yp = fs.readFileSync(path.join(ROOT, 'slices/bohemia_your_place.js'), 'utf8');
  ok("E7 ON THE MAP: the map loads the watcher after YOUR PLACE, whose best man it speaks with", /<script src="bohemia_your_place\.js"><\/script>[^\n]*\n<script src="bohemia_camp_moments\.js"><\/script>/.test(cw) && /who: who \};/.test(yp)); }
{ /* E8 THREE MORE DO THEIR WORK (STAFF 4 12/1, rule 499(h)): Battle Brothers' Cartographer, Trader and Brigand, their work real; four
     stay shut and say why (no crafting, no carry caps, no remote town card, no champion pay yet) */
  clear(); const pay0 = C.placePay(24, false); C.hire('cartographer');
  const pays = [C.placePay(0, false), C.placePay(12, false), C.placePay(24, false), C.placePay(60, false), C.placePay(24, true)];
  const SP = require(path.join(ROOT, 'engine/bohemia_stall_prices.js')), SPF = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/stall_prices.json'), 'utf8'));
  const g = SPF.trade.goods.value || SPF.trade.goods, gid = (Array.isArray(g) ? g : Object.keys(g)).map(x => typeof x === 'string' ? x : x.id).find(id => SP.madeHere(SPF, id, 'Colorful'));
  const st0 = SP.tradeStock(SPF, gid, { place: 'Colorful', tier: 'town' }); C.hire('trader'); const st1 = SP.tradeStock(SPF, gid, { place: 'Colorful', tier: 'town', more: C.plus('tradeGoods') });
  const cw = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html'), 'utf8'), hm = fs.readFileSync(path.join(ROOT, 'slices/bohemia_his_map.js'), 'utf8'), rg = fs.readFileSync(path.join(ROOT, 'slices/bohemia_region.js'), 'utf8'), ss = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8');
  const wired = (cw.match(/!mapSeesParty\((p|__q|q)\)/g) || []).length === 3 && !/!mapSees\((p|__q|q)\.at\.x \| 0, \1\.at\.y \| 0\)\) (continue|return|\{)/.test(cw) && /if \(fogSeen\(p\.x, p\.y\) && BohemiaCamp\.did\('discovered', p\.n\)\) cartographerPay\(p, false\);/.test(cw) &&
    /root\.BohemiaCamp\.did\('discovered', 'boss:' \+ sgn\) && root\.cartographerPay/.test(hm) && /BohemiaCamp\.did\('legendary', m\.id\) && window\.cartographerPay\) window\.cartographerPay\(\{[^}]*\}, true\)/.test(rg) && /more:\(window\.BohemiaCamp && BohemiaCamp\.plus \? BohemiaCamp\.plus\('tradeGoods'\) : 0\)/.test(ss);
  const shut = F.filter(r => r.shut).map(r => r.id).sort();
  ok('E8 THREE MORE DO THEIR WORK: the Cartographer pays ' + pays.slice(0, 4).join(', ') + ' batteries for a place 0, 12, 24, 60 blocks from a town, ' + pays[4] + ' for a landmark, 0 before he is with you; the Trader puts ' + st0 + ' -> ' + st1 + ' of ' + gid + ' on its maker\'s shelf; the Brigand\'s caravans, the boss place found, the landmark and the shelf wired; still shut: ' + shut.join(', '),
    pay0 === 0 && JSON.stringify(pays) === '[10,25,40,40,80]' && st1 === st0 + 1 && wired && JSON.stringify(shut) === '["agent","alchemist","quartermaster"]', 'wired ' + wired + ' ' + JSON.stringify(pays)); }
{ /* E9 THE BOUNTY HUNTER (STAFF 5 12/4, rule 499(h); Battle Brothers' own, bb_all/1948 and bb_all/0363: '+3%' on the champions' chance,
     added like the skulls' and the day's, and 300 to 750 crowns, ours 30 to 75 batteries, for every champion slain). The real fight's rules
     headless (tools/bohemia_fight_headless.js): the same 150 seeded bands of a two-star job on day 30 with the door's opts.campPlus and
     without; the die is the band's own, so with him a band that had a champion still has one and no other man of it changes */
  clear(); const fp0 = C.fightPlus(), b0 = C.bounty(2, () => 0.5).batteries; C.hire('bounty_hunter'); const fp1 = C.fightPlus();
  const lo = C.bounty(1, () => 0).batteries, hi = C.bounty(1, () => 0.999999).batteries;
  let x = 7; const rnd = () => { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; }; const b3 = C.bounty(3, rnd);
  const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js')), ctx = engine(), FF = ctx.FIGHT;
  const men = n => Array.from({ length: n }, () => ({ background: 'daytaler', level: 3 }));
  let without = 0, withHim = 0, kept = true, same = true;
  for (let i = 0; i < 150; i++) { const band = [];
    [null, fp1].forEach((cp, j) => { ctx.setSeed(9000 + i); FF.setup({ auto: true, formation: null, company: men(8), cap: 12, party: { count: 8, faction: 'brigands', days: 30, skulls: 2 }, campPlus: cp || undefined });
      const them = FF.S.units.filter(u => u.side === 'them'); band[j] = them; if (them.some(u => u.champion)) { if (j) withHim++; else without++; } });
    if (band[0].some(u => u.champion) && !band[1].some(u => u.champion)) kept = false;
    if (band[0].length !== band[1].length || band[0].some((u, k) => !u.champion && !band[1][k].champion && u.kind !== band[1][k].kind)) same = false; }
  const al = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_ALPHA_0_9.html'), 'utf8'), de = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_DEMO.html'), 'utf8'), sp = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SPOILS_SCREEN.html'), 'utf8');
  const door = /cp = BCp && BCp\.fightPlus \? BCp\.fightPlus\(\) : null; if\(cp\) o\.campPlus = cp;/;
  const wired = door.test(al) && door.test(de) && /BohemiaCamp\.bounty\(heads\.length, dice\(\(seed \^ 0xb0e7\) >>> 0\)\)/.test(sp) && /drawBountyPaid\(el\);/.test(sp) && !F.find(r => r.id === 'bounty_hunter').shut;
  ok('E9 THE BOUNTY HUNTER: the door hands ' + JSON.stringify(fp1) + ' (' + JSON.stringify(fp0) + ' without him); 150 two-star bands on day 30 meet a champion ' + without + ' times without him, ' + withHim + ' with; a head pays ' + lo + ' to ' + hi + ' (' + b0 + ' without him), three heads ' + b3.each.join(' + ') + ' = ' + b3.batteries + '; the doors, the roll and the end screen wired',
    fp0 === null && fp1 && fp1.champions === 0.03 && b0 === 0 && lo === 30 && hi === 75 && b3.heads === 3 && b3.each.every(n => n >= 30 && n <= 75) && b3.batteries === b3.each.reduce((a, n) => a + n, 0) &&
    withHim > without && withHim >= 10 && kept && same && wired, 'kept ' + kept + ' same ' + same + ' wired ' + wired); }
{ const f = C.facts(); clear();
  ok("P1 PLANTED: a way of an unknown kind reads shut; 'all' with no count of all reads shut", H.wayMet({ kind: 'dance', n: 1 }, f) === false && H.wayMet({ kind: 'recruited', n: 1 }, { recruited: 1 }) === true &&
    H.wayMet({ kind: 'did', what: 'town', all: true }, { did: { town: 99 }, all: {} }) === false && H.wayMet({ kind: 'did', what: 'town', all: true }, { did: { town: 10 }, all: { town: 10 } }) === true); }
console.log('\nFOLLOWERS ARE EARNED: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
