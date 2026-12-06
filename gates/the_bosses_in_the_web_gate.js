#!/usr/bin/env node
/* BOHEMIA -- BOSSES FOUR gate, 12/6 (VAMILY rule 527(d), with 388, 499(h), 512, 525, 526, 533(c)). THE BOSSES ARE IN THE WEB.
   PAOLO 12/6: 'this could be something to do with one of the mini bosses, the pot, the kitchen... I want the world to feel like it's
   interacting with each other too.' Record: records/BOHEMIA_BOSSES_FOUR_THE_BOSSES_IN_THE_WEB_12_6_26.md.

   STATIC (seconds, headless, the engine itself over records/target/bb/leaders.json):
     T1  EVERY BOSS A TIE: every boss on the ladder (boss_map.json) has exactly one tie; it names a patron among the thirteen seats, at
         least one town it feeds or arms, and only seats; every card it leaves is a situation of the file with a Battle Brothers page
         in the wiki dump and its quote; every good it swings is a trade good of stall_prices.json
     T2  A FALL MOVES THE WEB, for every boss on 12 campaigns: on the day he falls the towns he fed or armed carry his card at the
         card's numbers, the towns that owed him the debt card, his patron his own card; the feud over the leftovers where the tie says
         so; the fall is a feed trigger with his name and what he sold; the towns round him stood closer while he stood
     T3  THE KITCHEN (rule 527(d), 388): THE POT's circle feasts more while he stands and the whole valley feasts less once he falls
         (40 campaigns); THE VAT supplies THE POT: the vats going dark while THE POT stands puts WHATEVER CAME IN on THE POT's tables,
         and once THE POT is gone the Mob, THE VAT's patron, carries it
     T4  THE MOUTHS: every leader's boss line, standing and fallen, fills (no brace), no gore word, no em dash, no Spanish word (rule
         355); every town has a boss to speak of while the bosses stand; ECONOMY TEN's swings read the fall (swings())
     T5  A THUMB APART (rule 533(c)): the map's boss placer refuses a block nearer than boss_map.json's apart to a town, a real place
         or another boss's place (the source), and apart is a thumb (44 px) at the zoom the game opens on
   ON THE DEMO UPRIGHT (fog on, the game K7QM9X, about 4 min):
     W1  four bosses found by their signs and felled the map's own way (BohemiaHisMap.fell): each boss's place stands apart from every
         town, real place and other boss's place on that valley
     W2  THE POT's fall reaches the web on the map's day (BohemiaBosses' webSync -> BohemiaLeadersLive.bossFell), and the phone was handed
         leaders.boss_fell with his name
     W3  a town he fed: a real finger on its board, the leader says THE POT's fall (or the feud it started) from his own mouth, and the
         town carries THE TABLE IS COLD at the card's numbers (food double)
     W4  the Mob, his patron: THE STREET EATS on its cards, and its leader says the kitchen line on the board
     W5  a fall the web had not heard (the web's saved falls wiped): the map's next sync puts it back on the day the map kept
     W6  nothing threw
   Planted fails for each. node gates/the_bosses_in_the_web_gate.js [static] [--shoot] */
'use strict';
const path = require('path'), fs = require('fs'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 700) + ']' : '')); };
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const D = J('records/target/bb/leaders.json'), REL = J('records/target/bb/relations.json'), GRAPH = J('engine/BOHEMIA_faction_graph.json');
const MAPD = J('records/target/bb/boss_map.json'), LADDER = MAPD.bosses.map(b => b.n);
const GOODS = J('records/target/bb/stall_prices.json').trade.goods.map(g => g.id).concat(['food']);
const L = require(path.join(ROOT, 'engine/bohemia_leaders.js'));
const SEATS = Object.keys(D.seats).filter(k => k[0] !== '_');
const TOWNS = SEATS.map((n, i) => ({ name: n, tier: 'town', x: 8 + (i * 23) % 80, y: 8 + (i * 37) % 80 }));
const web = (seed) => L.web({ seed, towns: TOWNS });
const roles = T => ({ fed: (T.feeds || []).concat(T.arms || []), owed: T.owed_by || [], pat: T.answers_to });

function statics() {
  console.log('\n-- static --');
  /* T1 */
  let wiki = []; try { wiki = cp.execFileSync('tar', ['-tzf', path.join(ROOT, 'reference/library/grok/wiki/PAGES_ALL.tar.gz')], { maxBuffer: 1 << 24 }).toString().split('\n'); } catch (e) {}
  const pageOk = s => { const m = String(s || '').match(/bb_all\/(\d{4})/g); return !!m && m.every(x => wiki.some(w => w.indexOf(x + '_') >= 0)); };
  const T1 = (doc) => {
    const ties = doc.bosses.ties, DF = doc.bosses.falls_default || {}, bad = [];
    LADDER.forEach(n => { const k = ties.filter(t => t.boss === n).length; if (k !== 1) bad.push(n + ' ties ' + k); });
    ties.forEach(t => {
      const r = roles(t), all = r.fed.concat(r.owed, [r.pat]);
      if (LADDER.indexOf(t.boss) < 0) bad.push(t.boss + ' not on the ladder');
      if (SEATS.indexOf(r.pat) < 0) bad.push(t.boss + ' patron ' + r.pat);
      if (!r.fed.length && !r.owed.length) bad.push(t.boss + ' touches no town');
      all.forEach(x => { if (SEATS.indexOf(x) < 0) bad.push(t.boss + ' names ' + x); });
      if (r.fed.indexOf(r.pat) >= 0) bad.push(t.boss + ' feeds his own patron');
      const F = t.falls || {}, cards = [F.situation, F.owed === undefined ? DF.owed : F.owed, F.patron === undefined ? DF.patron : F.patron, F.supplied].filter(Boolean);
      if (r.fed.length && !F.situation) bad.push(t.boss + ' fed towns get no card');
      cards.forEach(c => { const C = doc.situations[c]; if (!C) bad.push(t.boss + ' card ' + c); else if (!pageOk(C.bb) || !C.quote) bad.push(c + ' not a wiki page'); });
      Object.keys(F.swing || {}).forEach(g => { if (GOODS.indexOf(g) < 0) bad.push(t.boss + ' swings ' + g); });
      if (t.supplies && !ties.some(x => x.boss === t.supplies)) bad.push(t.boss + ' supplies ' + t.supplies);
    });
    return bad;
  };
  const b1 = T1(D);
  ok('T1 every boss a tie: ' + D.bosses.ties.length + ' ties for ' + LADDER.length + ' bosses; patrons ' + JSON.stringify(SEATS.reduce((o, s) => { const k = D.bosses.ties.filter(t => t.answers_to === s).length; if (k) o[s] = k; return o; }, {})) + '; every card a Battle Brothers page; every swing a trade good',
     b1.length === 0, b1.slice(0, 6).join('; ') || 'all held');
  const Dp = JSON.parse(JSON.stringify(D)); Dp.bosses.ties = Dp.bosses.ties.filter(t => t.boss !== 'THE TAP'); Dp.bosses.ties[0].falls.swing = { gasoline: 3 };
  ok('P1 planted: a boss with no tie and a swing of a good nobody sells turn T1 red', T1(Dp).length >= 2, T1(Dp).slice(0, 2).join('; '));

  /* T2 */
  const T2 = (doc, exp) => {
    L.set(doc, REL, GRAPH); exp = exp || doc; const bad = []; let feuds = 0, closer = 0, bonds = 0;
    exp.bosses.ties.forEach((T, bi) => {
      for (let k = 0; k < 12; k++) {
        const W = web('B4-' + bi + '-' + k), r = roles(T), F = T.falls || {}, DF = exp.bosses.falls_default || {};
        L.run(W, 19);
        const C = [r.pat].concat(r.fed).filter(Boolean); let before = 0, n = 0;
        for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) { before += L.standing(W, C[i], C[j]).value; n++; }
        L.bossFell(W, T.boss, 20); L.run(W, 20);
        let after = 0; for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) after += L.standing(W, C[i], C[j]).value;
        if (T.standing && n) { bonds++; if (before > after) closer++; }
        const has = (t, id) => L.at(W, t, 20).traits.some(x => x.id === 'web_' + id && (exp.situations[id].food_buy_mult == null || x.food_buy_mult === exp.situations[id].food_buy_mult) && (exp.situations[id].buy_mult == null || x.buy_mult === exp.situations[id].buy_mult));
        r.fed.forEach(t => { if (F.situation && !has(t, F.situation)) bad.push(T.boss + ' ' + t + ' no ' + F.situation); });
        const ow = F.owed === undefined ? DF.owed : F.owed, pa = F.patron === undefined ? DF.patron : F.patron;
        r.owed.forEach(t => { if (ow && !has(t, ow)) bad.push(T.boss + ' ' + t + ' no ' + ow); });
        if (pa && !has(r.pat, pa)) bad.push(T.boss + ' patron ' + r.pat + ' no ' + pa);
        const ev = L.events(W, 20, 20).filter(e => e.trigger === 'leaders.boss_fell' && e.data.boss === T.boss && e.data.gives === T.gives && e.data.town);
        if (ev.length !== 1) bad.push(T.boss + ' feed ' + ev.length);
        const fd = W.hist.filter(h => h.day === 20 && h.act === 'feud' && r.fed.indexOf(h.a) >= 0 && r.fed.indexOf(h.b) >= 0).length;
        if (F.feud_over_leftovers && r.fed.length >= 2) { if (!fd) bad.push(T.boss + ' no feud'); else feuds++; }
      }
    });
    L.set(D, REL, GRAPH);
    return { bad, feuds, closer, bonds };
  };
  const t2 = T2(D);
  ok('T2 a fall moves the web: every boss felled on day 20 of 12 campaigns: his card on every town he fed or armed, the debt card on every town that owed him, his patron\'s card, one feed trigger with his name and what he sold; ' + t2.feuds + ' feuds over the leftovers; his circle stood closer while he stood in ' + t2.closer + ' of ' + t2.bonds,
     t2.bad.length === 0 && t2.closer === t2.bonds && t2.bonds > 0, t2.bad.slice(0, 6).join('; ') || 'all held');
  const Dq = JSON.parse(JSON.stringify(D)); Dq.bosses.falls_default.owed = null; Dq.bosses.ties.forEach(t => { if (t.falls) delete t.falls.feud_over_leftovers; });
  const t2p = T2(Dq, D);
  ok('P2 planted: no debt card and no feud over the leftovers turn T2 red', t2p.bad.length > 0, t2p.bad.slice(0, 2).join('; '));

  /* T3 the kitchen */
  const T3 = (doc) => {
    L.set(doc, REL, GRAPH); const POT = doc.bosses.ties.filter(t => t.boss === 'THE POT')[0], circle = [POT.answers_to].concat(POT.feeds);
    let inStand = 0, outStand = 0, after = 0, base = 0;
    for (let k = 0; k < 40; k++) {
      const W = web('K-' + k); L.run(W, 30); L.bossFell(W, 'THE POT', 30); L.run(W, 60);
      W.hist.filter(h => h.act === 'feast').forEach(h => { if (h.day <= 30) { if (circle.indexOf(h.a) >= 0) inStand++; else outStand++; } else after++; });
      const D0 = JSON.parse(JSON.stringify(doc)); D0.bosses.ties = []; L.set(D0, REL, GRAPH); const V = web('K-' + k); L.run(V, 60); base += V.hist.filter(h => h.act === 'feast').length; L.set(doc, REL, GRAPH);
    }
    /* the vats dark while THE POT stands: his tables get whatever came in; THE POT gone first: the Mob carries it */
    const W1 = web('V-1'); L.bossFell(W1, 'THE VAT', 12); L.run(W1, 12);
    const onPot = POT.feeds.every(t => L.at(W1, t, 12).traits.some(x => x.id === 'web_boss_whatever_came_in'));
    const W2 = web('V-2'); L.bossFell(W2, 'THE POT', 5); L.bossFell(W2, 'THE VAT', 12); L.run(W2, 12);
    const onMob = L.at(W2, 'Mob', 12).traits.some(x => x.id === 'web_boss_whatever_came_in') && !POT.feeds.some(t => L.at(W2, t, 12).traits.some(x => x.id === 'web_boss_whatever_came_in'));
    L.set(D, REL, GRAPH);
    const circleShare = inStand / Math.max(1, inStand + outStand), fair = circle.length / SEATS.length;
    return { circleShare, fair, before: inStand + outStand, after, base, onPot, onMob };
  };
  const t3 = T3(D);
  ok('T3 the kitchen: while THE POT stands his circle hosts ' + Math.round(t3.circleShare * 100) + '% of the feasts (' + Math.round(t3.fair * 100) + '% of the seats); feasts days 1-30 ' + t3.before + ', days 31-60 after he fell ' + t3.after + ' (with no bosses at all: ' + t3.base + ' in 60 days); the vats dark under a standing POT put WHATEVER CAME IN on his tables (' + t3.onPot + '); with THE POT gone the Mob carries it (' + t3.onMob + ')',
     t3.circleShare > t3.fair * 1.15 && t3.after < t3.before * 0.6 && t3.onPot && t3.onMob);
  const Dk = JSON.parse(JSON.stringify(D)); Dk.bosses.ties.forEach(t => { delete t.acts_while; if (t.falls) delete t.falls.acts; if (t.falls) delete t.falls.supplied; });
  const t3p = T3(Dk);
  ok('P3 planted: a kitchen that sets no feast and supplies nobody turns T3 red', !(t3p.circleShare > t3p.fair * 1.15 && t3p.after < t3p.before * 0.6 && t3p.onPot), JSON.stringify({ share: Math.round(t3p.circleShare * 100), before: t3p.before, after: t3p.after, onPot: t3p.onPot }));

  /* T4 the mouths */
  const T4 = (doc) => {
    L.set(doc, REL, GRAPH); const bad = [], lines = [];
    doc.bosses.ties.forEach((T, bi) => { const W = web('M-' + bi); L.run(W, 4);
      [T.answers_to].concat(T.feeds || [], T.arms || [], T.owed_by || []).forEach(t => { const s = L.bossSays(W, t, 4); if (s) lines.push(s); });
      L.bossFell(W, T.boss, 5); L.run(W, 5);
      [T.answers_to].concat(T.feeds || [], T.arms || [], T.owed_by || []).forEach(t => { const A = L.at(W, t, 5); if (A.says) lines.push(A.says); A.traits.forEach(c => Object.keys(c.says || {}).forEach(k => lines.push(c.says[k]))); A.gossip.forEach(g => lines.push(g.says)); }); });
    const W = web('M-all'); L.run(W, 3); const silent = SEATS.filter(t => !L.bossSays(W, t, 3));
    const said = lines.join('\n') + JSON.stringify(doc.bosses.words) + JSON.stringify(doc.bosses.ties.map(t => t.words || null));
    const braces = lines.filter(l => /[{}]/.test(l)), gore = said.match(/\b(gore|guts|entrails|dismember\w*|sever(ed)?|flay\w*|decapitat\w*|disembowel\w*|torture\w*|blood-soaked)\b/gi) || [];
    const spanish = said.match(/\b(mijo|mija|gracias|todo|bueno|vamos|carnal|pendejo|ese|hermano|comida|carne|ay)\b/gi) || [];
    if (braces.length) bad.push('braces: ' + braces[0]); if (gore.length) bad.push('gore ' + gore.join()); if (/—/.test(said)) bad.push('em dash'); if (spanish.length) bad.push('spanish ' + spanish.join());
    if (silent.length) bad.push('no boss to speak of: ' + silent.join());
    const V = web('S-1'); L.bossFell(V, 'THE BURN', 6); L.run(V, 6); const sw = L.swings(V, 'Trades', 6), A6 = L.at(V, 'Trades', 6);
    if (!sw.some(s => s.good === 'charcoal' && s.mult === 2) || !A6.swings.length) bad.push('swings ' + JSON.stringify(sw));
    L.set(D, REL, GRAPH);
    return { bad, n: lines.length, sample: lines.filter(l => /THE POT|THE VAT/.test(l)).slice(0, 3) };
  };
  const t4 = T4(D);
  ok('T4 the mouths: ' + t4.n + ' lines said (' + t4.sample.join(' | ') + '); every seat has a boss to speak of; ECONOMY TEN\'s swings read the fall (THE BURN: charcoal x2 at the Trades)', t4.bad.length === 0, t4.bad.join('; ') || 'all held');
  const Dm = JSON.parse(JSON.stringify(D)); Dm.bosses.words.stands.feeds = ['{boss} sells us {gives} from {nowhere}. Mijo.'];
  ok('P4 planted: a line with a brace left and a Spanish word turns T4 red', T4(Dm).bad.length >= 2, T4(Dm).bad.slice(0, 2).join('; '));

  /* T5 a thumb apart */
  const HM = rd('slices/bohemia_his_map.js');
  const T5 = (src, mapd) => { const body = (src.match(/function bossPlace\(r, from, R, far\) \{[\s\S]*?\n  \}/) || [''])[0], cr = (src.match(/function crowded\(x, y\) \{[\s\S]*?\n  \}/) || [''])[0];
    return !!body && (body.match(/crowded\(/g) || []).length >= 3 && !/nearTown\(x, y, 3\)|nearTown\(a, b, 3\)/.test(body) && /nearTown\(x, y, k\)/.test(cr) && /BOH_REAL_PLACES/.test(cr) && /S\.boss\.found/.test(cr)
      && mapd.apart && mapd.apart.value === 5 && Math.ceil(44 / 9) === mapd.apart.value; };
  ok('T5 a thumb apart: the boss placer asks crowded() of every block it tries (towns, the real places, the other bosses\' places) at boss_map.json\'s apart ' + (MAPD.apart && MAPD.apart.value) + ' blocks (44 px at the opening zoom, a block 9 px down the glass)', T5(HM, MAPD));
  ok('P5 planted: the old three-block town ring and nothing else turns T5 red', !T5(HM.replace(/crowded\(x, y\)\) continue;/, 'nearTown(x, y, 3)) continue;'), MAPD));
}

async function demo(shoot) {
  console.log('\n-- the demo upright, fog on, K7QM9X --');
  const Dr = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const d = await Dr.open({ profile: 'phone_portrait', fog: true, keepCards: true, engage: true,
    arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'newcrew'; localStorage.setItem('bohemia.start', JSON.stringify(s)); localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); } catch (e) {}" });
  const fr = d.fr, P = d.page, errs = []; P.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const shots = [];
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && typeof ctBases === 'function' && !!ctBases() && window.BohemiaHisMap && BohemiaHisMap.data() && window.BohemiaBosses, null, { timeout: 300000 });
    for (let i = 0; i < 90; i++) { if (await fr.evaluate(() => !!(window.BohemiaLeadersLive && BohemiaLeadersLive.ready() && window.BohemiaFeed && BohemiaFeed.ready()))) break; await P.waitForTimeout(500); }
    await fr.evaluate(() => { window.__BOSSES_TALK = true; try { loopClose(); } catch (e) {} });
    /* four signs, read the map's own way, four falls the map's own way: THE POT alone first (W2 to W4 read his fall), the three after
       him once those are read (W1 reads where all four stood) */
    const order = await fr.evaluate(() => BohemiaHisMap.data().bosses.map(b => b.n).slice(0, 4));
    const got = [];
    const fellOne = async (n) => {
      let found = false;
      for (let i = 0; i < 80 && !found; i++) {
        found = await fr.evaluate((n) => { const S = BohemiaHisMap.state(); if (S.boss.found[n]) return true; if (!S.boss.sign) { try { BohemiaHisMap.placeSign(); } catch (e) {} }
          if (S.boss.sign && S.boss.sign.n === n) { BohemiaHisMap.readSign(); } return !!BohemiaHisMap.state().boss.found[n]; }, n);
        if (!found) { await fr.evaluate(() => { advance(30); }); await P.waitForTimeout(300); }
      }
      if (!found) { got.push({ n, found: false }); return false; }
      await fr.evaluate((n) => { BohemiaHisMap.fell(n); }, n);
      await P.waitForTimeout(900);
      await fr.evaluate(() => { const b = document.querySelector('#roadcard button[data-road="0"]'); if (b) b.click(); });
      got.push({ n, found: true }); await P.waitForTimeout(1500); return true;
    };
    await fellOne(order[0]);
    /* W2: THE POT's fall reached the web on the map's day, and the phone was handed it */
    const W2 = await fr.evaluate(() => { const H = BohemiaHisMap.state().boss.fallen['THE POT'], W = BohemiaLeadersLive.web(), h = W && W.hist.filter(x => x.act === 'boss_fell' && x.boss === 'THE POT')[0];
      const log = BohemiaLeadersLive.log().filter(l => l.trigger === 'leaders.boss_fell'); return { mapDay: H && H.day, webDay: h && h.day, towns: h && h.towns, log, store: JSON.parse(localStorage.getItem('bohemia.leaders.v1') || '{}').extra }; });
    ok('W2 THE POT\'s fall reached the web on the map\'s day ' + W2.mapDay + ' (the web: day ' + W2.webDay + ', ' + (W2.towns || []).join(', ') + '); the phone was handed leaders.boss_fell ' + W2.log.length + ' times; kept with the game (' + JSON.stringify(W2.store) + ')',
       W2.mapDay != null && W2.webDay === W2.mapDay && W2.log.length >= 1 && (W2.store || []).some(x => x.boss === 'THE POT'));
    ok('P7 planted: a fall on another day turns W2 red', !((W2.webDay + 1) === W2.mapDay && W2.log.length >= 1), 'day +1');

    const town = async (n) => {
      await fr.evaluate((n) => { try { loopClose(); } catch (e) {} const bb = ctBases()[n]; travelStop(); city.x = bb.x; city.y = bb.y; loopOpenTown({ name: n, x: bb.x | 0, y: bb.y | 0, tier: mapTierOf(n) }); }, n);
      const sf = await (await fr.$('#settleFrame')).contentFrame();
      for (let i = 0; i < 80; i++) { if (await sf.evaluate((n) => !!(window.BohemiaSettlement && BohemiaSettlement.state.place && BohemiaSettlement.state.place.name === n && BohemiaSettlement.state.leaders), n).catch(() => false)) break; await P.waitForTimeout(500); }
      await P.waitForTimeout(2500); return sf; };
    const tapBoard = async (sf) => { const w = await sf.evaluate(() => BohemiaSettlement._where('board')); if (!w) return false; const box = await (await fr.$('#settleFrame')).boundingBox(); await P.touchscreen.tap(box.x + w.x, box.y + w.y); await P.waitForTimeout(1600); return true; };
    const closeBox = async (sf) => { await sf.evaluate(() => { const c = document.getElementById('close'); if (c) c.click(); }); await P.waitForTimeout(500); };
    const said = (sf) => sf.evaluate(() => ({ nm: (document.querySelector('#sbody .say .nm') || {}).textContent || '', say: (document.querySelector('#sbody .say p') || {}).textContent || '', open: BohemiaSettlement.state.open }));
    const core = s => String(s || '').slice(-28);

    /* W3: the fed town whose newest act is THE POT's fall (the feud's pair say the feud first) */
    /* a fortress's board will not talk to a crew nobody knows (JOBS 4, rule 506(b)): the open town THE POT fed */
    const fed = await fr.evaluate(() => { const W = BohemiaLeadersLive.web(), d0 = DAY.day, T = BohemiaLeaders.ties().filter(t => t.boss === 'THE POT')[0];
      const at = T.feeds.filter(t => mapTierOf(t) !== 'fortress').map(t => ({ t, A: BohemiaLeaders.at(W, t, d0) }));
      const pick = at[0]; return pick ? { town: pick.t, says: pick.A.says, tier: mapTierOf(pick.t) } : { town: T.feeds[0], says: null }; });
    let sf = await town(fed.town); let tapped = await tapBoard(sf); let s1 = await said(sf), tries = 0;
    while (tapped && s1.say.indexOf(core(fed.says)) < 0 && tries++ < 2) { await closeBox(sf); tapped = await tapBoard(sf); s1 = await said(sf); }
    const W3 = await sf.evaluate(() => { const S = BohemiaSettlement.state, c = (S.traits || []).filter(t => t.id === 'web_boss_table_cold')[0]; let tm = null; try { tm = window.__TOWN_CLOCK_HERE().menMult; } catch (e) {}
      return { card: c ? { name: c.name, food: c.food_buy_mult, stock: c.food_stock_mult, stall: c.says && c.says.stall } : null, food: tm && tm.food, foodStock: tm && tm.foodStock }; });
    const w3 = (c, s) => !!c.card && c.card.food === 2 && c.food >= 2 && /THE POT/.test(c.card.stall || '') && s.open === 'board' && !!fed.says && s.say.indexOf(core(fed.says)) >= 0;
    ok('W3 ' + fed.town + ', a town THE POT fed: a real finger on its board (' + tapped + '): "' + s1.nm + ': ' + s1.say + '" (the web: "' + fed.says + '"); its card ' + JSON.stringify(W3.card) + '; the screen\'s food price x' + W3.food,
       tapped && w3(W3, s1));
    ok('P8 planted: the town without its card, and a leader saying something else, turn W3 red', !w3(Object.assign({}, W3, { card: null }), s1) && !w3(W3, Object.assign({}, s1, { say: 'Work is on the board.' })), 'no card / another line');
    /* W3b: the next tap on the same board, the boss he bought from (BOSSES FOUR's one line in the screen: bossSays after his newest act) */
    const bs = await fr.evaluate((t) => BohemiaLeaders.at(BohemiaLeadersLive.web(), t, DAY.day).bossSays, fed.town);
    const w3b = (b, s) => !!b && /THE POT/.test(b) && s.say.indexOf(core(b)) >= 0;
    let s1b = null, taps = 1; for (; taps < 4; taps++) { await closeBox(sf); await tapBoard(sf); s1b = await said(sf); if (w3b(bs, s1b)) break; }   /* his news, the town's own, then the boss */
    ok('W3b a later tap on ' + fed.town + '\'s board (tap ' + (taps + 1) + '; his news first, the town\'s own next), the boss he bought from: "' + s1b.nm + ': ' + s1b.say + '" (the web: "' + bs + '")', w3b(bs, s1b) && taps <= 2);
    ok('P11 planted: the keeper\'s plain word on the second tap turns W3b red', !w3b(bs, { say: 'Work is on the board.' }), 'plain word');
    if (shoot) { const f = path.join(ROOT, 'records/target/bosses_four/fed.png'); await P.screenshot({ path: f }); shots.push(f); }
    /* W4: the Mob, his patron (a fortress: its board stays shut to a nobody, so the stall's keeper says it, the card's own line) */
    sf = await town('Mob');
    const tapStall = async (sf) => { const w = await sf.evaluate(() => BohemiaSettlement._where('stall')); if (!w) return false; const box = await (await fr.$('#settleFrame')).boundingBox(); await P.touchscreen.tap(box.x + w.x, box.y + w.y); await P.waitForTimeout(1600); return true; };
    tapped = await tapStall(sf); let s2 = await said(sf);
    const want = await fr.evaluate(() => { const A = BohemiaLeaders.at(BohemiaLeadersLive.web(), 'Mob', DAY.day); return { says: A.says, boss: A.bossSays }; });
    const W4 = await sf.evaluate(() => { const c = (BohemiaSettlement.state.traits || []).filter(t => t.id === 'web_boss_street_eats')[0]; let tm = null; try { tm = window.__TOWN_CLOCK_HERE().menMult; } catch (e) {}
      return c ? { name: c.name, food: c.food_buy_mult, stock: c.food_stock_mult, stall: c.says.stall, mult: tm && tm.food } : null; });
    const w4 = (c, s, w) => !!c && c.food === 0.9 && c.stock === 1.5 && s.say.indexOf(String(c.stall).slice(0, 30)) >= 0 && /kitchen/i.test(String(w.says) + ' ' + String(w.boss));
    ok('W4 the Mob, his patron: THE STREET EATS on its cards ' + JSON.stringify(W4) + '; a real finger on its stall (' + tapped + '): "' + s2.nm + ': ' + s2.say + '"; its leader\'s own words, the kitchen first: "' + want.says + '" / "' + want.boss + '"',
       tapped && w4(W4, s2, want));
    ok('P10 planted: a leader who says nothing of his kitchen turns W4 red', !w4(W4, s2, { says: 'We trade.', boss: null }), 'no kitchen');
    if (shoot) { const f = path.join(ROOT, 'records/target/bosses_four/mob.png'); await P.screenshot({ path: f }); shots.push(f); }
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
    for (const n of order.slice(1)) if (!await fellOne(n)) break;
    await P.waitForTimeout(1500);
    const W1 = await fr.evaluate((k) => { const S = BohemiaHisMap.state(), bs = ctBases(), rp = (window.BOH_REAL_PLACES && BOH_REAL_PLACES.cellsNow()) || [], out = [];
      const ch = (a, b, x, y) => Math.max(Math.abs(a - x), Math.abs(b - y));
      Object.keys(S.boss.found).forEach(n => { const f = S.boss.found[n], x = f.bx != null ? f.bx : f.x, y = f.by != null ? f.by : f.y; let near = 1e9, what = '';
        Object.keys(bs).forEach(t => { const dd = ch(bs[t].x | 0, bs[t].y | 0, x, y); if (dd < near) { near = dd; what = t; } });
        rp.forEach(c => { const dd = ch(c.x, c.y, x, y); if (dd < near) { near = dd; what = c.name; } });
        Object.keys(S.boss.found).forEach(m => { if (m === n) return; const g = S.boss.found[m]; const dd = Math.min(ch(g.x, g.y, x, y), g.bx != null ? ch(g.bx, g.by, x, y) : 1e9); if (dd < near) { near = dd; what = m; } });
        out.push({ n, at: [x, y], near, what, fallback: !!f.fallback }); });
      return out; }, MAPD.apart.value);
    const apartOk = W1.length >= 4 && W1.every(p => p.near >= MAPD.apart.value);
    ok('W1 four bosses found by their signs and felled the map\'s own way; each place a thumb (' + MAPD.apart.value + ' blocks) from every town, real place and other boss: ' + W1.map(p => p.n + ' ' + p.near + ' from ' + p.what).join(', '), apartOk, JSON.stringify(got));
    ok('P6 planted: a place two blocks from the Mob Museum turns W1 red', !(W1.concat([{ n: 'PLANT', near: 2 }]).every(p => p.near >= MAPD.apart.value)), 'near 2');

    /* W5: a save from before this build (the web's saved falls wiped), opened again on the same phone: the map's sync hands every
       fall back to the web on the day the map kept */
    const days = await fr.evaluate(() => { const H = BohemiaHisMap.state().boss.fallen, o = {}; Object.keys(H).forEach(n => { o[n] = H[n].day; });
      const s = JSON.parse(localStorage.getItem('bohemia.leaders.v1') || '{}'); s.extra = []; localStorage.setItem('bohemia.leaders.v1', JSON.stringify(s));
      try { if (typeof saveNow === 'function') saveNow('gate'); } catch (e) {} return o; });
    const d2 = await Dr.open({ again: d, profile: 'phone_portrait', fog: true });
    d2.page.on('pageerror', e => errs.push('again: ' + String(e).slice(0, 200)));
    try { await d.page.close(); } catch (e) {}
    const f2 = d2.fr; let back = [];
    await f2.waitForFunction(() => window.LOOP && LOOP.start && typeof ctBases === 'function' && !!ctBases() && window.BohemiaHisMap && window.BohemiaBosses, null, { timeout: 300000 });
    for (let i = 0; i < 60; i++) { back = await f2.evaluate(() => { const W = window.BohemiaLeadersLive && BohemiaLeadersLive.web(); return W ? W.hist.filter(h => h.act === 'boss_fell').map(h => h.boss + '@' + h.day) : []; }).catch(() => []);
      if (back.length >= Object.keys(days).length) break; await d2.page.waitForTimeout(1000); }
    const w5 = (bk) => bk.length === Object.keys(days).length && bk.every(x => { const p = x.split('@'); return days[p[0]] === +p[1]; });
    ok('W5 a save from before this build, opened again: the map\'s sync handed every fall back on the day the map kept (' + back.join(', ') + '; the map: ' + JSON.stringify(days) + ')', w5(back));
    ok('P9 planted: a fall handed back on the wrong day turns W5 red', !w5(back.map(x => x.replace(/@(\d+)$/, (m, n) => '@' + (+n + 3)))), 'day +3');
    try { await d2.page.close(); } catch (e) {}
  } finally { try { await d.close(); } catch (e) {} }
  ok('W6 nothing threw (' + errs.length + ')', errs.length === 0, errs.slice(0, 3).join(' | '));
  return shots;
}

(async () => {
  const onlyStatic = process.argv.indexOf('static') >= 0, shoot = process.argv.indexOf('--shoot') >= 0;
  statics();
  if (!onlyStatic) { try { const s = await demo(shoot); if (shoot) console.log('  shots: ' + s.join(', ')); } catch (e) { ok('the demo ran', false, String(e && e.stack || e).slice(0, 400)); } }
  console.log('=== THE BOSSES IN THE WEB: ' + pass + ' ok, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})();
