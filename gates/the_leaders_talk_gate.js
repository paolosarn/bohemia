#!/usr/bin/env node
/* ============================================================================
   THE LEADERS TALK (FACTIONS TWO, 12/6/26; VAMILY rule 527, with 526 morbid realistic, 499(h) Battle Brothers first,
   495 one owner, 512 nothing past the budgets).
   Paolo 12/6: 'I wanna see the characters really interact with each other more, like the leaders of settlements interacting
   with each other... I want the world to feel like it's interacting with each other too'.
   THE WEB: engine/bohemia_leaders.js over records/target/bb/leaders.json (the relation bands are relations.json's); the map's
   side slices/bohemia_leaders_live.js; the town's side in slices/BOHEMIA_SETTLEMENT_SCREEN.html (__THE_LEADERS_TALK__); the
   feed's rows (tools/feed/BOHEMIA_FEED_ROWS.json leaders_*); the board's job (slices/bohemia_board_shelf.js).
     STATIC (node)
     S1 THE FILE: thirteen seats, each a title, temper and a gang the people mix deals faces from; every act's situation is a
        card; every card a Battle Brothers page that is in the wiki dump (or marked ours) with its quote; mouth and gossip
        only for real acts; no em dash; the engine reads the bands from relations.json, never its own copy
     S2 PURE: the same campaign walks the same sixty days twice, and walked a day at a time with visits between is the same
        as walked at once (whether he looks or not); another campaign is another history; the leaders have no name twice
     S3 THE WEB MOVES (40 games, 60 days): every act happens; meetings a day in [0.6, 2]; feuds, betrayals, feasts and
        marriages in most games; the Remnants and the Cartel never make peace (the graph's permanent war); the Volunteers are
        under 5% of the hostile acts' targets (the graph: nobody wants to be seen attacking them)
     S4 IT HAS CONSEQUENCES: every act leaves its card on its town the day it happens, at the file's numbers; a deal opens
        a road and a feud cuts one with patrols both ways; a feast leaves the third town SHORT ON FOOD; a betrayal leaves
        BETRAYED and a job against the betrayer; a peace ends the war's cut road
     S5 HE HEARS IT: every act's feed trigger is a kind in the feed's one file; every mouth, card and gossip line of 40
        games fills (no brace left); a town hears gossip later the farther it is; mix(): a deal opens a drawn shut shop, a
        feud shuts a gear shop and never the last
     S6 MORBID REALISTIC: the marriage, the feast, the debt of bodies and the betrayal are morbid; no gore word anywhere
     S7 THE BOSSES' HOOKS: every boss on the ladder has a tie (BOSSES FOUR 12/6); a tie given in the gate puts its card on the
        towns he fed and starts the feud over the leftovers
     S8 THE BOARD: the board's shelf deals a betrayed place the web's job first, naming who betrayed it, of a kind the map plays
     S9 SMALL: the engine, the file and the live module under their budgets; the map loads only the live module, and the live
        module loads the engine after the game starts (never before NEW GAME)
     ON THE DEMO (a phone upright, fog on, the campaign K7QM9X; --shoot makes the VOTE picture)
     L1 after NEW GAME the web is up: thirteen leaders, each a rolled person's face and a name, no two alike
     L2 days pass an hour at a time: the phone's feed posts the leaders' acts
     L3 a town the web touched: a real finger on its board: the leader's name and his line from the web on the glass, the
        web's cards in the town's situations and in its prices
     L4 a deal's shop: its door is open in the town's order
     L5 a betrayed town's board (walked on to the first betrayal): the web's job, naming the betrayer
     L6 nothing threw
   node gates/the_leaders_talk_gate.js [static] [--shoot]   (the VOTE picture: --shoot, then the two shots side by side into records/target/FACTIONS_TWO_THE_LEADERS_TALK_12_6.webp)
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
const { proofShot } = require(path.join(__dirname, '..', 'tools', 'bohemia_proof_shot.js'));   /* the pictures go to scratch unless --shoot or BOHEMIA_SHOOT=1 (PROOF SHOTS STAY PUT) */
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 600) + ']' : '')); };
const J = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8')), rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
const L = require(path.join(ROOT, 'engine', 'bohemia_leaders.js'));
const D = J('records/target/bb/leaders.json'), REL = J('records/target/bb/relations.json'), FEED = J('records/target/bb/feed_kinds.json');
const BASES = { Anarchists: [24, 82], Blues: [71, 48], Caravans: [56, 88], Cartel: [64, 78], Church: [47, 50], Colorful: [35, 56], Custom: [61, 73], Homeless: [24, 75], Mob: [41, 29], Network: [37, 26], Reds: [42, 24], Remnants: [86, 49], Trades: [79, 62], Volunteers: [37, 23] };
const TOWNS = Object.keys(BASES).map(n => ({ name: n, x: BASES[n][0], y: BASES[n][1] }));
const SEEDS = Array.from({ length: 40 }, (_, i) => 'G' + i);
const web = (seed, o) => L.web(Object.assign({ seed, towns: TOWNS }, o || {}));

function statics() {
  console.log('\n-- static --');
  /* S1 */
  global.window = global; global.localStorage = { getItem() { return null; }, setItem() {} };
  require(path.join(ROOT, 'engine/bohemia_people_mix.js'));
  const gangs = Object.keys(global.BOHEMIA_PEOPLE_MIX.by_gang), seats = Object.keys(D.seats).filter(k => k[0] !== '_');
  const actIds = D.acts.map(a => a.id), cards = Object.keys(D.situations).filter(k => k[0] !== '_');
  let wiki = []; try { wiki = cp.execFileSync('tar', ['-tzf', path.join(ROOT, 'reference/library/grok/wiki/PAGES_ALL.tar.gz')], { maxBuffer: 1 << 24 }).toString().split('\n'); } catch (e) {}
  const pageOk = s => { const m = String(s || '').match(/bb_all\/(\d{4})/g); if (/^ours/.test(String(s))) return true; return !!m && m.every(x => wiki.some(w => w.indexOf(x + '_') >= 0)); };
  const badCards = cards.filter(k => !pageOk(D.situations[k].bb) || !D.situations[k].quote);
  const actsCards = D.acts.every(a => (a.situations || []).every(s => cards.indexOf(s.id) >= 0));
  const mouthKeys = Object.keys(D.mouth).filter(k => k[0] !== '_'), gossipKeys = Object.keys(D.gossip).filter(k => k[0] !== '_');
  const realKey = k => actIds.indexOf(k) >= 0 || actIds.some(a => k.indexOf(a + '_') === 0);
  const raw = rd('records/target/bb/leaders.json'), engine = rd('engine/bohemia_leaders.js');
  const noCopy = !/hostile.{0,20}lo:\s*0/.test(engine) && /REL\.bands/.test(engine) && /REL\.drift/.test(engine);
  ok('S1 the file: ' + seats.length + ' seats (' + seats.map(s => D.seats[s].title).join(', ') + '); every gang in the people mix (' + seats.every(s => gangs.indexOf(D.seats[s].gang) >= 0) +
     '); ' + cards.length + ' cards, each a wiki page in the dump or ours (' + (badCards.join(',') || 'all') + '); acts name real cards (' + actsCards + '); mouth and gossip for real acts (' + mouthKeys.every(realKey) + ', ' + gossipKeys.every(realKey) +
     '); no em dash (' + !/—/.test(raw) + '); the bands are relations.json\'s (' + noCopy + ')',
     seats.length === 13 && seats.every(s => D.seats[s].title && D.seats[s].temper && gangs.indexOf(D.seats[s].gang) >= 0) && !badCards.length && wiki.length > 1000 && actsCards &&
     mouthKeys.every(realKey) && gossipKeys.every(realKey) && !/—/.test(raw) && noCopy && D.draft === true && L.bandOf(5) === REL.bands.value[0].id);
  /* S2 */
  const a = web('K7QM9X'); L.run(a, 60); const b = web('K7QM9X'); for (let d = 1; d <= 60; d++) { L.run(b, d); L.at(b, 'Mob', d); L.parties(b, d); }
  const c = web('OTHER1'); L.run(c, 60);
  const sig = W => JSON.stringify(W.hist.map(h => [h.day, h.act, h.a, h.b, h.c, h.after]));
  require(path.join(ROOT, 'engine/bohemia_rig_bodies.js')); require(path.join(ROOT, 'engine/bohemia_names.js'));
  const named = SEEDS.slice(0, 12).map(s => { const W = web(s, { names: global.BohemiaNames, bodies: global.BohemiaRigBodies }); return W.towns.map(t => L.leader(W, t)); });
  const uniq = named.every(ls => { const sn = ls.filter(x => x.name && x.name !== x.title).map(x => x.name.split(' ').slice(-1)[0]); return new Set(sn).size === sn.length && ls.every(x => x.look && /^person_/.test(x.look)); });
  ok('S2 pure: the same campaign twice ' + (sig(a) === sig(b)) + ' (' + a.hist.length + ' acts in 60 days, walked at once and a day at a time with visits); another campaign another history ' + (sig(a) !== sig(c)) +
     '; every leader a rolled face and no surname twice in 12 campaigns ' + uniq + ' (K7QM9X: ' + named[0].slice(0, 3).map(x => x.said).join(' | ') + ')',
     sig(a) === sig(b) && sig(a) !== sig(c) && a.hist.length > 30 && uniq);
  /* S3, S4, S5, S6 over 40 games */
  const count = {}; let total = 0, games = [], hostileTo = 0, hostileVol = 0, rcPeace = 0, cons = [], fills = [], gossipOrder = 0, gossipPairs = 0;
  const brace = s => s == null || /[{}]/.test(s);
  SEEDS.forEach(s => {
    const W = web(s); L.run(W, 60); total += W.hist.length; const g = {};
    W.hist.forEach(h => {
      count[h.act] = (count[h.act] || 0) + 1; g[h.act] = 1;
      const A = D.acts.filter(x => x.id === h.act)[0];
      if (A && A.hostile) { hostileTo++; if (h.b === 'Volunteers') hostileVol++; }
      if (h.act === 'make_peace' && [h.a, h.b].sort().join() === 'Cartel,Remnants') rcPeace++;
      /* S4: the card on its town the day it happens */
      (A.situations || []).forEach(si => { const t = { a: h.a, b: h.b, c: h.c }[si.at] || null; if (!t) return;
        const v = L.at(W, t, h.day), card = v.traits.filter(x => x.id === 'web_' + si.id)[0], want = D.situations[si.id];
        if (!card || ['buy_mult', 'sell_mult', 'stock_mult', 'recruits_mult', 'food_buy_mult', 'food_stock_mult'].some(k => want[k] != null && card[k] !== want[k])) cons.push(s + ' d' + h.day + ' ' + h.act + ' ' + si.id + '@' + t); });
      if (A.road) { const r = L.roads(W, h.day).filter(x => ((x.a === h.a && x.b === h.b) || (x.a === h.b && x.b === h.a)) && x.state === A.road); if (!r.length) cons.push(s + ' road ' + h.act); }
      if (h.act === 'feud') { const P = L.parties(W, h.day).filter(p => p.act === 'feud' && p.kind === 'patrol' && ((p.from === h.a && p.to === h.b) || (p.from === h.b && p.to === h.a))); if (P.length < 2) cons.push(s + ' patrols ' + P.length); }
      if (h.act === 'betray') { const jb = L.jobs(W, h.day).filter(j => j.town === h.b && j.against === h.a); if (!jb.length) cons.push(s + ' job'); }
      if (h.act === 'make_peace') { const cut = L.roads(W, h.day).filter(x => ((x.a === h.a && x.b === h.b) || (x.a === h.b && x.b === h.a)) && x.state === 'cut'); if (cut.length) cons.push(s + ' peace keeps the cut'); }
      /* S5: every line fills */
      [h.a, h.b].forEach(t => { const v = L.at(W, t, h.day); if (brace(v.says) && v.act && v.act.n === h.n) fills.push('mouth ' + h.act + ' ' + h.tie + ' ' + v.says); v.traits.forEach(cd => Object.values(cd.says).forEach(x => { if (brace(x)) fills.push('card ' + x); })); });
    });
    /* gossip by distance: a near town hears a meeting no later than a far one */
    W.hist.slice(0, 20).forEach(h => { const near = W.towns.filter(t => t !== h.a && t !== h.b).sort((p, q) => Math.max(Math.abs(BASES[p][0] - BASES[h.a][0]), Math.abs(BASES[p][1] - BASES[h.a][1])) - Math.max(Math.abs(BASES[q][0] - BASES[h.a][0]), Math.abs(BASES[q][1] - BASES[h.a][1])));
      const heard = t => { for (let d = h.day; d <= h.day + 8; d++) if (L.at(W, t, d).gossip.some(x => x.id === 'web' + h.n)) return d; return 99; };
      gossipPairs++; if (heard(near[0]) <= heard(near[near.length - 1])) gossipOrder++;
      L.at(W, near[0], h.day + 3).gossip.forEach(x => { if (brace(x.says)) fills.push('gossip ' + x.says); }); });
    games.push(g);
  });
  const perDay = total / SEEDS.length / 60, inMost = k => games.filter(g => g[k]).length;
  ok('S3 the web moves: ' + JSON.stringify(count) + ' in ' + SEEDS.length + ' games; ' + perDay.toFixed(2) + ' meetings a day; games with a feud ' + inMost('feud') + ', a betrayal ' + inMost('betray') + ', a feast ' + inMost('feast') + ', a marriage ' + inMost('marry') +
     '; the Remnants and the Cartel made peace ' + rcPeace + ' times; the Volunteers ' + hostileVol + ' of ' + hostileTo + ' hostile targets',
     actIdsAll(count) && perDay >= 0.6 && perDay <= 2 && inMost('feud') >= 30 && inMost('betray') >= 24 && inMost('feast') >= 30 && inMost('marry') >= 30 && rcPeace === 0 && hostileVol / hostileTo < 0.05);
  function actIdsAll(c) { return actIds.every(k => c[k] > 0); }
  ok('S4 it has consequences: every act\'s card on its town the day it happens at the file\'s numbers, roads opened and cut, two patrols a feud, a job a betrayal, a peace ends the cut road (' + (cons.slice(0, 6).join(' | ') || 'all held') + ')', cons.length === 0);
  const kinds = FEED.kinds.map(k => [].concat(k.trigger)).reduce((x, y) => x.concat(y), []), triggers = D.acts.map(a => a.feed).concat(['leaders.boss_fell']);
  const W1 = web('K7QM9X'); L.run(W1, 40);
  const t1 = W1.hist.filter(h => h.act === 'trade')[0], fed = t1 && L.mix(W1, t1.b, t1.day, ['bar'], ['bar', 'smith', 'armourer']);
  const f1 = W1.hist.filter(h => h.act === 'feud')[0], weak = f1 && (L.at(W1, f1.a, f1.day).shop.shuts.length ? f1.a : f1.b);
  const shut2 = f1 && L.mix(W1, weak, f1.day, ['bar', 'armourer'], null), shut1 = f1 && L.mix(W1, weak, f1.day, ['armourer'], null);
  ok('S5 he hears it: every act\'s trigger a kind in the feed\'s file (' + triggers.filter(t => kinds.indexOf(t) < 0).join(',') + ' missing); every mouth, card and gossip line of ' + SEEDS.length + ' games fills (' + (fills.slice(0, 3).join(' | ') || 'all') +
     '); a near town hears first ' + gossipOrder + '/' + gossipPairs + '; a deal opens ' + (fed && fed.opened) + ' at ' + (t1 && t1.b) + '; a feud shuts ' + (shut2 && shut2.shut) + ' at ' + weak + ', never the last (' + (shut1 && shut1.join()) + ')',
     triggers.every(t => kinds.indexOf(t) >= 0) && fills.length === 0 && gossipOrder === gossipPairs && fed && fed.opened === 'smith' && shut2 && shut2.shut === 'armourer' && shut1 && shut1.join() === 'armourer');
  /* S6 */
  /* what a player reads: the mouths, the gossip, the cards' lines, the shops' lines, the jobs and the feed's rows (the file's own notes say 'never gore' and quote Battle Brothers, and are not read by him) */
  const said = JSON.stringify([D.mouth, D.gossip, cards.map(k => D.situations[k].says), D.shop_says, D.jobs.rows.map(r => [r.title, r.says])]);
  const morbid = D.acts.filter(a => a.morbid).map(a => a.id).sort().join(), all = said + JSON.stringify(FEED.kinds.filter(k => /^leaders_/.test(k.id)).map(k => k.words));
  const gore = (all.match(/\b(gore|guts|entrails|dismember\w*|sever(ed)?|flay\w*|decapitat\w*|disembowel\w*|torture\w*)\b/gi) || []);
  ok('S6 morbid realistic: the morbid acts ' + morbid + '; gore words ' + (gore.join(',') || 'none'), morbid === 'betray,debt_of_bodies,feast,marry' && !gore.length);
  /* S7 */
  const tie = { boss: 'the_vat_fixture', feeds: ['Mob', 'Reds', 'Network'], falls: { situation: 'short_on_food', days: 7, feud_over_leftovers: true } };
  const D2 = JSON.parse(JSON.stringify(D)); D2.bosses.ties = [tie]; L.set(D2, REL, J('engine/BOHEMIA_faction_graph.json'));
  const Wb = web('K7QM9X'); L.run(Wb, 20); const fell = L.bossFell(Wb, 'the_vat_fixture', 12);
  const onFed = tie.feeds.every(t => L.at(Wb, t, 12).traits.some(x => x.id === 'web_short_on_food')), feudLeft = Wb.hist.some(h => h.day === 12 && h.act === 'feud' && tie.feeds.indexOf(h.a) >= 0 && tie.feeds.indexOf(h.b) >= 0);
  const fedBy = L.at(Wb, 'Mob', 12).fedBy.join();
  L.set(D, REL, J('engine/BOHEMIA_faction_graph.json'));
  /* BOSSES FOUR 12/6 wrote the ties (gates/the_bosses_in_the_web_gate.js holds them): every boss on the ladder has one */
  const ladder = J('records/target/bb/boss_map.json').bosses.map(b => b.n), tied = D.bosses.ties.map(t => t.boss), untied = ladder.filter(n => tied.indexOf(n) < 0);
  ok('S7 the bosses\' hooks: every boss on the ladder a tie (' + tied.length + ' of ' + ladder.length + (untied.length ? ', missing ' + untied.join(',') : '') + '); a tie given: the fall is in the history (' + !!fell + '), its card on the towns he fed (' + onFed + '), the feud over the leftovers (' + feudLeft + '), Mob fedBy ' + fedBy,
     !untied.length && !!fell && onFed && feudLeft && fedBy === 'the_vat_fixture');
  /* S8 */
  require(path.join(ROOT, 'slices/bohemia_board_shelf.js')); const BS = global.BohemiaBoardShelf, SH = J('records/target/BOHEMIA_BOARD_SHELF.json'), JK = J('records/target/BOHEMIA_JOB_KINDS.json');
  const shelf = JSON.parse(JSON.stringify(SH)); shelf.offers = shelf.offers.concat(D.jobs.rows); BS.set(shelf);
  const places = [{ name: 'Reds', tier: 'town', traits: ['betrayed'], crew: 'Network' }, { name: 'Mob', tier: 'fortress', traits: [] }, { name: 'Church', tier: 'town', traits: [] }];
  const offers = BS.pick({ name: 'Reds', tier: 'town' }, 12, { places, held: [], done: [] }) || [];
  const web1 = offers.filter(o => /^web-betrayed/.test(o.id))[0], kindsOk = D.jobs.rows.every(r => JK.kinds && JK.kinds[r.kind]);
  const src = rd('slices/bohemia_board_shelf.js');
  ok('S8 the board: a betrayed Reds deals ' + offers.map(o => o.id).join(',') + '; the web\'s job says "' + (web1 && web1.says) + '"; every row a kind the map plays (' + kindsOk + '); the map\'s places carry the betrayal (' + /BohemiaLeadersLive, jb = LV && LV.jobsAt/.test(src) + ')',
     !!web1 && offers[0] === web1 && /Network/.test(web1.says) && !/\{crew\}/.test(web1.says) && kindsOk && /\['betrayed', 'sickness', 'market_day'\]/.test(src) && /BohemiaLeadersLive, jb = LV && LV.jobsAt/.test(src));
  /* S9 */
  const sz = p => fs.statSync(path.join(ROOT, p)).size, map = rd('slices/BOHEMIA_CITY_WORLD.html'), live = rd('slices/bohemia_leaders_live.js');
  const tags = (map.match(/<script src="[^"]*leaders[^"]*"/g) || []);
  ok('S9 small: engine ' + sz('engine/bohemia_leaders.js') + ' B, file ' + sz('records/target/bb/leaders.json') + ' B, live ' + sz('slices/bohemia_leaders_live.js') + ' B; the map loads ' + tags.join(' ') + '; the live module loads the engine only once the game has started (' + /if \(LOADING \|\| !started\(\)\) return;/.test(live) + ')',
     sz('engine/bohemia_leaders.js') < 36000 && sz('records/target/bb/leaders.json') < 42000 && sz('slices/bohemia_leaders_live.js') < 12000 && tags.length === 1 && /bohemia_leaders_live\.js/.test(tags[0]) && /if \(LOADING \|\| !started\(\)\) return;/.test(live));
}

async function demo(shoot) {
  console.log('\n-- the demo upright, fog on, K7QM9X --');
  const Dr = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const d = await Dr.open({ profile: 'phone_portrait', fog: true, keepCards: true, engage: true,
    arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'newcrew'; localStorage.setItem('bohemia.start', JSON.stringify(s)); localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); } catch (e) {}" });
  const fr = d.fr, P = d.page, errs = []; P.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const shots = [];
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && typeof ctBases === 'function' && !!ctBases(), null, { timeout: 300000 });
    for (let i = 0; i < 90; i++) { if (await fr.evaluate(() => !!(window.BohemiaLeadersLive && BohemiaLeadersLive.ready() && window.BohemiaFeed && BohemiaFeed.ready()))) break; await P.waitForTimeout(500); }
    const L1 = await fr.evaluate(() => { const W = BohemiaLeadersLive.web(); if (!W) return null; return W.towns.map(t => BohemiaLeaders.leader(W, t)); });
    const sn = (L1 || []).filter(x => x.name !== x.title).map(x => x.name.split(' ').slice(-1)[0]);
    ok('L1 after NEW GAME the web is up: ' + (L1 ? L1.length : 0) + ' leaders (' + (L1 || []).slice(0, 4).map(x => x.said + ' ' + x.look).join(' | ') + '), no surname twice (' + (new Set(sn).size === sn.length) + ')',
       L1 && L1.length === 13 && L1.every(x => x.look && /^person_/.test(x.look) && x.name) && new Set(sn).size === sn.length);
    for (let step = 0; step < 60; step++) { await fr.evaluate(() => { for (let i = 0; i < 4; i++) advance(60); BohemiaLeadersLive.tick(); }); await P.waitForTimeout(550); }
    const L2 = await fr.evaluate(() => ({ day: DAY.day, log: BohemiaLeadersLive.log(), posts: BohemiaFeed.read({ limit: 80 }).filter(p => /^leaders_/.test(p.kindId || p.kind_id || p.type || '')).map(p => p.handle + ': ' + p.text) }));
    ok('L2 ten days an hour at a time (day ' + L2.day + '): ' + L2.log.length + ' meetings handed to the feed, ' + L2.posts.length + ' posted: ' + L2.posts.slice(0, 3).join(' | '),
       L2.log.length >= 4 && L2.log.every(l => l.fired >= 0) && L2.posts.length >= 2);
    /* L3/L4: the town the newest deal reached */
    const T = await fr.evaluate(() => { const W = BohemiaLeadersLive.web(), d0 = DAY.day; for (let i = W.hist.length - 1; i >= 0; i--) { const h = W.hist[i]; if (h.act === 'trade' && d0 - h.day <= 5) return h.b; } return W.hist[W.hist.length - 1].b; });
    const town = async (n) => {
      await fr.evaluate((n) => { try { loopClose(); } catch (e) {} const bb = ctBases()[n]; travelStop(); city.x = bb.x; city.y = bb.y; loopOpenTown({ name: n, x: bb.x | 0, y: bb.y | 0, tier: mapTierOf(n) }); }, n);
      const sf = await (await fr.$('#settleFrame')).contentFrame();
      for (let i = 0; i < 80; i++) { if (await sf.evaluate((n) => !!(window.BohemiaSettlement && BohemiaSettlement.state.place && BohemiaSettlement.state.place.name === n && BohemiaSettlement.state.leaders && window.__TOWN_MIX_HERE && __TOWN_MIX_HERE.place === n), n).catch(() => false)) break; await P.waitForTimeout(500); }
      await P.waitForTimeout(2500); return sf; };
    const tapBoard = async (sf) => { const w = await sf.evaluate(() => BohemiaSettlement._where('board')); if (!w) return false; const box = await (await fr.$('#settleFrame')).boundingBox(); await P.touchscreen.tap(box.x + w.x, box.y + w.y); await P.waitForTimeout(1600); return true; };
    let sf = await town(T); let tapped = await tapBoard(sf);
    /* a web card with its own board line (tribute, betrayed) is said first, in the leader's mouth; his act comes on the next tap */
    const first = await sf.evaluate(() => (document.querySelector('#sbody .say p') || {}).textContent || '');
    const want0 = await sf.evaluate(() => (BohemiaSettlement.state.leaders || {}).says || '');
    if (want0 && first.indexOf(want0.slice(-24)) < 0) { await sf.evaluate(() => { const c = document.getElementById('close'); if (c) c.click(); }); await P.waitForTimeout(500); tapped = await tapBoard(sf); }
    const L3 = await sf.evaluate(() => { const S = BohemiaSettlement.state; return { open: S.open, nm: (document.querySelector('#sbody .say .nm') || {}).textContent || '', say: (document.querySelector('#sbody .say p') || {}).textContent || '', want: S.leaders && S.leaders.says, leader: S.leaders && S.leaders.leader,
      cards: (S.traits || []).filter(t => /^web_/.test(t.id)).map(t => t.id + ' ' + (t.buy_mult || 1)), mix: window.__TOWN_MIX_HERE, opened: S.webOpened, cardsWant: (S.leaders && S.leaders.traits || []).map(t => t.id) }; });
    const core = s => String(s || '').replace(/^[^A-Za-z]*\b(\w+[\.,!]\s)?/, '').slice(-30);
    ok('L3 ' + T + ': a real finger on its board (' + tapped + ', ' + L3.open + '): "' + L3.nm + ': ' + L3.say + '" (the web: "' + L3.want + '"); its cards ' + L3.cards.join(', '),
       tapped && L3.open === 'board' && L3.leader && L3.nm === String(L3.leader.said).toUpperCase() && L3.want && L3.say.indexOf(core(L3.want)) >= 0 && L3.cardsWant.length > 0 && L3.cardsWant.every(id => L3.cards.some(c => c.indexOf(id) === 0)));
    if (shoot) { const f = proofShot(path.join(ROOT, 'records/target/factions_two_board.png')); await P.screenshot({ path: proofShot(path.join(ROOT, 'records/target/factions_two_board.png')) }); shots.push(f); }
    ok('L4 a deal\'s shop at ' + T + ': opened ' + L3.opened + ', in the town\'s order (' + (L3.mix && L3.mix.order.join(',')) + ')', L3.opened ? (L3.mix && L3.mix.order.indexOf(L3.opened) >= 0) : true);
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
    /* L5: on to the first betrayal */
    let bt = null;
    for (let k = 0; k < 40 && !bt; k++) { bt = await fr.evaluate(() => { for (let i = 0; i < 24; i++) advance(60); BohemiaLeadersLive.tick(); const W = BohemiaLeadersLive.web(); const j = BohemiaLeaders.jobs(W, DAY.day); return j.length ? j[j.length - 1] : null; }); await P.waitForTimeout(150); }
    if (!bt) ok('L5 a betrayal in the first fifty days', false);
    else {
      sf = await town(bt.town); await tapBoard(sf);
      const L5 = await sf.evaluate(() => ({ open: BohemiaSettlement.state.open, offers: [...document.querySelectorAll('#sbody button')].map(b => b.textContent) }));
      /* a real finger on the web's job: its client (the betrayed town's leader) says it, naming the betrayer */
      const pick = await sf.evaluate(() => { const b = [...document.querySelectorAll('#sbody button')].filter(x => /betray|kept|pens/i.test(x.textContent))[0]; if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
      let said = '';
      if (pick) { const box = await (await fr.$('#settleFrame')).boundingBox(); await P.touchscreen.tap(box.x + pick.x, box.y + pick.y); await P.waitForTimeout(1200); said = await sf.evaluate(() => [...document.querySelectorAll('#sbody .say')].map(e => e.textContent).join(' | ')); }
      if (shoot) { const f = proofShot(path.join(ROOT, 'records/target/factions_two_betrayed.png')); await P.screenshot({ path: proofShot(path.join(ROOT, 'records/target/factions_two_betrayed.png')) }); shots.push(f); }
      const lead = await fr.evaluate((t) => BohemiaLeaders.leader(BohemiaLeadersLive.web(), t), bt.town);
      const clean = L5.offers.every(t => !/[{}]/.test(t)), web = L5.offers.filter(t => /betray|kept|pens/i.test(t));
      ok('L5 ' + bt.against + ' betrayed ' + bt.town + ' (day ' + bt.from + '): its board offers ' + JSON.stringify(L5.offers.slice(0, 3)) + '; a finger on it: "' + said.slice(0, 260) + '"',
         L5.open === 'board' && web.length >= 1 && clean && web.every(t => t.toUpperCase().indexOf(String(lead.name).toUpperCase()) >= 0) && said.indexOf(bt.against) >= 0);
      await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
    }
  } finally { try { await d.close(); } catch (e) {} }
  ok('L6 nothing threw (' + errs.length + ')', errs.length === 0, errs.slice(0, 3).join(' | '));
  return shots;
}

(async () => {
  const onlyStatic = process.argv.indexOf('static') >= 0, shoot = process.argv.indexOf('--shoot') >= 0;
  statics();
  if (!onlyStatic) { try { const s = await demo(shoot); if (shoot && s.length === 2) console.log('  shots: ' + s.join(', ')); } catch (e) { ok('the demo ran', false, String(e && e.stack || e).slice(0, 400)); } }
  console.log('=== THE LEADERS TALK: ' + pass + ' ok, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})();
