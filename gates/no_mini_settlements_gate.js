#!/usr/bin/env node
/* ============================================================================
   NO MINI SETTLEMENTS (WORLD THIRTY B, 12/6/26; VAMILY rule 559(d))
   Paolo 12/6: 'you have a bunch of like radiant locations like the animal shelter for some reason that I can enter and it's like a mini
   settlement. No, I don't fucking want that. The settlements are the settlements. My home, my base is a settlement that's custom and
   cool... It's either a full-on settlement or not, bro. Wasting my time. There's nothing that it offers. Everything sucks.'
   559(d): 'only a faction town or his home base opens the settlement screen; every other place answers its tap with its one thing.'
   Record (rule 556, before the build): records/BOHEMIA_WORLD_30_THE_PLACES_ARE_LOCATIONS_12_6_26.md. The line: engine/
   bohemia_locations.js; the door: slices/BOHEMIA_CITY_WORLD.html loopOpenTown; the one thing: slices/bohemia_place_visits.js;
   the data: records/target/bb/real_places.json 'visit', records/target/bb/locations.json 'region'.

   IN NODE (under a second):
     N1 THE LINE: his camp, each of the fourteen faction seats and his own planted place are settlements; every valley real place, every
        region real place and every region place on the land is not, whatever its name (a place record named like a seat stays a place)
     N2 NO 'Walk in.' ANYWHERE: no choice in either file opens a screen ('in') or says 'walk in'
     N3 EVERY PLACE HAS ITS ONE THING: every real place and every one of the region's places on the land has a visit (its own row, or its
        kind's frame), a face (a name, a look, where), its line, one to three choices, each doing something real (a fight, a search,
        a man, a deal, a place on his map, a boss's door) and each saying when it goes (once, won, every N days, per man)
     N4 WHAT YOU ARE TOLD IS WHAT YOU FIGHT (rule 554): every fight's foe is a known faction and its words name it: a beast's label names
        the animal, a crew's label names no animal
     N5 THE PAY IS WORTH THE TRIP: every place's fight, at its own distance from the nearest faction town, pays at least a killing job's
        floor (30 a skull) and more than the crew burns in its hours; every search pays more than the crew burns in its hours
     N6 THE DOOR IN THE SOURCE: the map's loopOpenTown asks the line before it sets anything; the place module never hands a place to
        the screen; the map loads the engine; the card draws from THE STANDARD (the .u- pieces, the standard linked, no typed font size)
     N7 PLANTED: a 'Walk in.' put back is counted (N2); a place record named 'Mob' stays a place (N1); a beast fight labelled 'the
        crew' is caught (N4); a line that lets real places through is caught (N1)
   ON THE DEMO (his link), a phone held upright (390 x 844) and the cheap laptop (1366 x 768), the one driver:
     R1 every valley real place and every region place answers its arrival with its own card (two or three choices, the last 'Walk on.')
        and the settlement screen never opens
     R2 two faction towns open the settlement screen as before
     R3 THE PAY IS WHAT THE CHIP SAID: the dome's arcade fight, won, pays exactly the batteries its chip showed, and its prize lands in the
        bag once; WALK ON closes the card and opens nothing
     R4 IT RESTS: a place whose choices are spent says one line (no card, no screen) and comes back after its rest
     R5 THE STANDARD (rule 565): the card's words in our three faces, what the face says on the scale (16.67 on the phone, 20 on the
        laptop), every press at least 44 tall, the whole card inside the glass
     R6 MUTATION: the line taken away, the dome opens the settlement screen and R1's own reader sees it; a checker that did not ask for
        the card meets nothing at the dome (no card, no screen)
     R7 nothing threw
   SHOT=<prefix> saves the card at both sizes (the VOTE picture is made from them).
   node gates/no_mini_settlements_gate.js [node|phone|laptop]
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 500) + ']' : '')); };
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const J = (p) => JSON.parse(read(p));
const LOC = require(path.join(ROOT, 'engine', 'bohemia_locations.js'));
const RP = J('records/target/bb/real_places.json'), LD = J('records/target/bb/locations.json'), LAND = J('engine/BOHEMIA_REGION_LAND.json');
const EN = J('records/target/bb/bohemia_enemies.json'), WE = J('records/target/bb/weapons.json');
const CITY = read('slices/BOHEMIA_CITY_WORLD.html');
const SEATS = JSON.parse((CITY.match(/var CT_BASES_BAKED = (\{[^;]+\});/) || [])[1] || '{}');
const BEAST = new Set(Object.keys(EN.factions).filter(k => EN.factions[k].beast));
const FOES = new Set(Object.keys(EN.factions).concat(['brigands']));
const ANIMAL = /\b(wolf|wolves|dog|dogs|hog|hogs|camel|camels|lion|lions|bear|bears|sloth|sloths|bison|hyena|hyenas|coyote|coyotes|goat|goats|teratorn|teratorns|horse|horses|mammoth|bull|jaguar|cheetah|llama|oxen)\b/i;

/* every place the game can arrive at that is not a faction town: { name, rec (the map's record), visit, x, y } */
function allPlaces(rp, ld) {
  const out = [], realRegion = new Set();
  (rp.places || []).forEach(p => { if (p.where === 'region') realRegion.add(p.name);
    out.push({ name: p.name, rec: { name: p.name, real: p.where === 'valley' ? p.id : undefined, region: p.where === 'region' || undefined }, visit: p.visit || null, id: p.id }); });
  LOC.set(ld);
  (LAND.places || []).forEach(q => { if (realRegion.has(q.name)) return;
    out.push({ name: q.name, rec: { name: q.name, region: true, role: q.role }, visit: LOC.visitOf(q.name, q.role, q.what), id: 'region:' + LOC.slug(q.name), x: q.x, y: q.y, blocksFromCity: true }); });
  return out;
}
const real = (x) => !!x && !!(x.bats || x.food || x.gear || (x.man && x.man.n) || x.mood || x.mins > 0 || x.fight || x.chance || x.goods || x.open || x.boss || x.home || x.know);
function visitBad(P) {
  const why = [], v = P.visit;
  if (!v) return ['no visit'];
  const who = v.who || {};
  if (!who.name || !who.look || !who.from) why.push('no face');
  const says = (v.line && v.line.length) ? v.line.map(m => m.says).join(' ') : v.says;   /* the line's man says his own */
  if (!says || String(says).length < 30) why.push('no line');
  const opts = v.opts || [];
  if (opts.length < 1 || opts.length > 3) why.push(opts.length + ' choices');
  opts.forEach(o => {
    if (!o.id || !o.t) why.push('a choice with no words');
    if (o['in'] || /walk in/i.test(o.t || '')) why.push(o.id + ' WALK IN');
    if (!real(o.fx)) why.push(o.id + ' does nothing');
    if (!(o.once === true || o.once === 'won' || o.every_days > 0 || o.per_man)) why.push(o.id + ' never goes');
  });
  return why;
}
function walkIns(rp, ld) { let n = 0; const seen = (o) => { if (o && (o['in'] || /walk in/i.test(o.t || ''))) n++; };
  (rp.places || []).forEach(p => ((p.visit || {}).opts || []).forEach(seen));
  Object.keys(ld.region || {}).forEach(k => (ld.region[k].opts || []).forEach(seen));
  Object.keys(ld.frames || {}).forEach(k => (ld.frames[k].opts || []).forEach(seen)); return n; }
function fightsBad(places) {
  const bad = [];
  places.forEach(P => ((P.visit || {}).opts || []).forEach(o => { const f = o.fx && o.fx.fight; if (!f) return;
    if (!FOES.has(f.foe)) bad.push(P.name + ':' + o.id + ' foe ' + f.foe);
    const lb = String(f.label || '');
    if (!lb) bad.push(P.name + ':' + o.id + ' no words');
    else if (BEAST.has(f.foe) && lb.toLowerCase().indexOf(String(f.foe).replace(/(ves|s)$/, '')) < 0) bad.push(P.name + ':' + o.id + ' a ' + f.foe + ' fight called ' + lb);
    else if (!BEAST.has(f.foe) && ANIMAL.test(lb)) bad.push(P.name + ':' + o.id + ' a crew called ' + lb); }));
  return bad;
}

function nodeChecks() {
  console.log('-- in node --');
  const places = allPlaces(RP, LD), mine = (n) => n === 'HIS PLACE';
  const L = { seats: SEATS, mine: mine };
  const seatsOk = Object.keys(SEATS).length >= 14 && Object.keys(SEATS).every(n => LOC.isSettlement({ name: n, x: SEATS[n].x, y: SEATS[n].y }, L));
  const others = places.filter(P => LOC.isSettlement(P.rec, L)).map(P => P.name);
  ok('N1 THE LINE: his camp, the ' + Object.keys(SEATS).length + ' faction seats and his own place are settlements; none of the ' + places.length + ' places is',
    seatsOk && LOC.isSettlement({ camp: true }, L) && LOC.isSettlement({ name: 'HIS PLACE' }, L) && !others.length && places.length >= 50, others.join(', ') || (places.length + ' places'));
  ok('N2 NO \'Walk in.\' ANYWHERE (real places, region rows, frames)', walkIns(RP, LD) === 0, walkIns(RP, LD) + ' found');
  const b3 = places.map(P => [P.name, visitBad(P)]).filter(x => x[1].length);
  ok('N3 EVERY PLACE HAS ITS ONE THING: ' + places.length + ' places, each a face, a line and one to three choices that do something and go', !b3.length, b3.map(x => x[0] + ': ' + x[1].join(', ')).join('; '));
  const W = new Set((WE.rows || WE.weapons || WE).map(w => w.id));
  const prizes = places.filter(P => P.visit && P.visit.prize), badPrize = prizes.filter(P => { const g = P.visit.prize.fx && P.visit.prize.fx.gear; return !P.visit.prize.name || (g && !W.has(g)); });
  const b4 = fightsBad(places);
  ok('N4 WHAT YOU ARE TOLD IS WHAT YOU FIGHT: every fight\'s foe known and named in its words; ' + prizes.length + ' prizes, each a real thing', !b4.length && !badPrize.length && prizes.length >= 20,
    b4.concat(badPrize.map(P => P.name + ' prize')).join('; '));
  /* N5: the pay at each place's own distance (the valley's places at the valley's middle, about 12 blocks from a town; the region's at their land spot) */
  const CR = 1.375, low = [];
  places.forEach(P => { const bl = P.x != null ? LOC.blocksFrom(P.x, P.y, SEATS) : 12;
    ((P.visit || {}).opts || []).forEach(o => { const fx = o.fx || {};
      if (fx.fight) { const r = LOC.fightPay(fx.fight, { blocks: bl, men: 4 }), s = Math.max(1, fx.fight.skulls | 0);
        if (!(r.pay >= 30 * s && r.pay > r.hours * CR)) low.push(P.name + ':' + o.id + ' pays ' + r.pay + ' for ' + r.hours + ' h'); }
      else if (fx.chance || (fx.mins > 0 && fx.bats > 0 && !(fx.food < 0) && !fx.man)) { const sp = LOC.searchPay(fx.mins || 60, {});
        if (!(sp.pay > (fx.mins || 60) / 60 * CR)) low.push(P.name + ':' + o.id + ' search pays ' + sp.pay); } }); });
  ok('N5 THE PAY IS WORTH THE TRIP: every fight at its own distance pays a killing job\'s floor and more than the crew burns; every search more than its hours cost', !low.length, low.join('; ') || 'e.g. a two-skull fight 150 blocks out pays ' + LOC.fightPay({ skulls: 2 }, { blocks: 150, men: 8 }).pay);
  const PVs = read('slices/bohemia_place_visits.js');
  const door = (CITY.match(/function loopOpenTown\(t\)\{\n([^\n]+)/) || [])[1] || '';
  const std = /class="pc u-panel"/.test(PVs) && /u-row u-pick/.test(PVs) && /u-btn u-quiet/.test(PVs) && /bohemia_ui_standard\.css/.test(PVs) && !/font-size\s*:\s*[0-9.]+px|font\s*:\s*[^;'"`{}]*?[0-9.]+px/.test(PVs);
  const n6 = { door: /!loopIsSettlement\(t\)/.test(door), engine: /<script src="\.\.\/engine\/bohemia_locations\.js"><\/script>/.test(CITY),
    module: /if \(isPlace\(t\)\) \{[^}]*arrive\(t\)/.test(PVs) && !/_open\(t \|\|/.test(PVs) && !/'in'\]\) \{ try \{ r\.close/.test(PVs), standard: std };
  ok('N6 THE DOOR IN THE SOURCE: the map\'s door asks the line first, the map loads the engine, the place module never hands a place to the screen, the card is THE STANDARD\'s', Object.values(n6).every(Boolean), JSON.stringify(n6));
  /* N7: planted */
  const rp2 = JSON.parse(JSON.stringify(RP)); rp2.places[0].visit.opts.push({ id: 'in', t: 'Walk in.', 'in': true });
  const fk = allPlaces(RP, LD).slice(0, 1).map(P => Object.assign({}, P, { visit: JSON.parse(JSON.stringify(P.visit)) }));
  ((fk[0].visit.opts || []).find(o => o.fx && o.fx.fight) || { fx: { fight: {} } }).fx.fight.label = 'the crew at the gate';
  const leaky = { isSettlement: (t, L2) => !!t.camp || Object.keys(L2.seats).some(n => n === t.name) || !!t.real };
  const plants = [['a Walk in put back', walkIns(rp2, LD) === 1], ['a place named Mob stays a place', !LOC.isSettlement({ name: 'Mob', real: 'the_bank' }, L)],
    ['a beast fight called the crew', fightsBad(fk).length > 0], ['a line that lets real places through', allPlaces(RP, LD).some(P => leaky.isSettlement(P.rec, L))]];
  LOC.set(LD);
  ok('N7 PLANTED: each is caught (' + plants.filter(p => p[1]).length + '/' + plants.length + ')', plants.every(p => p[1]), plants.filter(p => !p[1]).map(p => p[0]).join(', ') || 'all caught');
}

async function glass(profile) {
  const W = 'the demo, ' + (profile === 'laptop' ? 'the cheap laptop 1366 x 768' : 'a phone upright 390 x 844');
  console.log('\n-- ' + W + ' --');
  const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  const d = await open({ profile, fog: true, arm: 'window.__PLACE_VISITS_ON = true;' });   /* a scripted browser meets the card only when it asks (the road's rule) */
  const fr = d.fr, pg = d.page, errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    for (let i = 0; i < 240; i++) {
      if (await fr.evaluate(() => !!(window.BOH_REAL_PLACES && BOH_REAL_PLACES.loaded && window.BOH_REGION && BOH_REGION.ready && window.BohemiaPlaceVisits && window.BohemiaLocations && BohemiaLocations.ready()
        && typeof om !== 'undefined' && om.n && typeof MODE !== 'undefined' && MODE === 'city' && typeof ctBases === 'function' && ctBases()))) break;
      await pg.waitForTimeout(500);
    }
    try { await d.toMap(); } catch (e) {}
    await pg.waitForTimeout(1500);
    const r = await fr.evaluate(async () => {
      const PV = BohemiaPlaceVisits, out = { places: {}, seats: {}, errs: [] }, wait = (ms) => new Promise(z => setTimeout(z, ms));
      const screen = () => !!(LOOP.frame && LOOP.frame.style.display === 'block');
      const clear = () => { try { PV.close(false); } catch (e) {} try { BohemiaRoadEvents.close(false); } catch (e) {} try { loopClose(); } catch (e) {} };
      const at = (t) => { clear(); city.x = t.x; city.y = t.y; const ret = loopOpenTown(t); const pc = document.getElementById('placecard');
        return { ret: ret, card: pc ? pc.getAttribute('data-place') : null, btns: pc ? [...pc.querySelectorAll('button[data-place-opt]')].map(b => b.textContent.trim()) : []   /* DOGS THREE 12/12 (rule 630): a kennel's card carries its dogs on a shelf; the choices are still two at most and WALK ON */, screen: screen() }; };
      try { if (loopBats() < 300) BohemiaPurse.credit(purseGet(), 'electricity', 300, 'gate', null, loopDay()); } catch (e) {}
      { const w = wagonGet() || {}; w.food = Math.max(w.food | 0, 30); wagonPut(w); }
      PV.reset();
      BOH_REAL_PLACES.cellsNow().forEach(c => { out.places[c.name] = at({ name: c.name, x: c.x, y: c.y, tier: c.tier, real: c.id, kind: c.kind, role: 'place' }); });
      (BOH_REGION.places || []).forEach(q => { const t = BOH_REGION.placeAt(q.x, q.y, 0); if (t) out.places[q.name] = at(t); });
      clear();
      /* R2: two faction towns */
      const bs = ctBases(); for (const n of Object.keys(bs).slice(0, 2)) { clear(); city.x = bs[n].x; city.y = bs[n].y; loopOpenTown({ name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }); await wait(300); out.seats[n] = screen(); }
      clear();
      /* R5: the standard, read off the dome's card */
      PV.reset(); const dome = BOH_REAL_PLACES.cellsNow().find(c => c.id === 'the_dome'), dt = { name: dome.name, x: dome.x, y: dome.y, real: 'the_dome' }; at(dt); await wait(900);
      const pc = document.getElementById('placecard'), q = (s) => pc && pc.querySelector(s), fs = (e) => e ? [getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim(), Math.round(parseFloat(getComputedStyle(e).fontSize) * 2) / 2] : null;
      const box = pc && pc.querySelector('.pc').getBoundingClientRect();
      out.std = { say: fs(q('.u-say')), who: fs(q('.u-who')), name: fs(q('.u-name')), tag: fs(q('.u-tag')), walk: fs(q('.pcwalk')),
        presses: pc ? [...pc.querySelectorAll('button')].map(b => Math.round(b.getBoundingClientRect().height)) : [], box: box ? [Math.round(box.left), Math.round(box.top), Math.round(box.right), Math.round(box.bottom)] : null, vw: innerWidth, vh: innerHeight };
      out.err = PV.err;
      return out;
    });
    if (process.env.SHOT) { await pg.waitForTimeout(1500); await pg.screenshot({ path: process.env.SHOT + '_' + profile + '.png' }); }
    const r2 = await fr.evaluate(async () => {
      const PV = BohemiaPlaceVisits, out = { errs: [] }, wait = (ms) => new Promise(z => setTimeout(z, ms));
      const screen = () => !!(LOOP.frame && LOOP.frame.style.display === 'block');
      const clear = () => { try { PV.close(false); } catch (e) {} try { BohemiaRoadEvents.close(false); } catch (e) {} try { loopClose(); } catch (e) {} };
      const at = (t) => { clear(); city.x = t.x; city.y = t.y; const ret = loopOpenTown(t); const pc = document.getElementById('placecard');
        return { ret: ret, card: pc ? pc.getAttribute('data-place') : null, btns: pc ? [...pc.querySelectorAll('button[data-place-opt]')].map(b => b.textContent.trim()) : []   /* DOGS THREE 12/12 (rule 630): a kennel's card carries its dogs on a shelf; the choices are still two at most and WALK ON */, screen: screen() }; };
      /* R3: the dome's fight pays what its chip said; its prize once; walk on */
      PV.reset();
      const dome = BOH_REAL_PLACES.cellsNow().find(c => c.id === 'the_dome'), dt = { name: dome.name, x: dome.x, y: dome.y, real: 'the_dome' };
      at(dt); const chip = (PV.options('the_dome', dt).find(o => o.id === 'arcade') || {});
      const bag0 = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]').length, b0 = loopBats();
      PV.choose('the_dome', 'arcade', dt); const lf = PV.lastFight; await wait(2500);
      const b1 = loopBats();
      window.postMessage({ type: 'BOHEMIA_CITY_COMBAT_END', outcome: { victory: true, result: 'win', alive: 0 }, at: null }, '*'); await wait(2500);
      const bag1 = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]');
      out.pay = { chip: chip.price, tag: chip.tag, paid: loopBats() - b1, before: b1 - b0, fight: lf && { label: lf.label, faction: lf.faction }, bagGrew: bag1.length - bag0, last: (bag1.slice(-1)[0] || {}).id, prizes: PV.status().prizes.length };
      clear();
      const w0 = PV.walked; at({ name: 'THE BANK', x: BOH_REAL_PLACES.cellsNow().find(c => c.id === 'the_bank').x, y: BOH_REAL_PLACES.cellsNow().find(c => c.id === 'the_bank').y, real: 'the_bank' });
      PV.choose('the_bank', 'walk'); out.walk = { walked: PV.walked - w0, card: !!document.getElementById('placecard'), screen: screen() };
      /* R4: the home centre west's one search, then it rests, then it comes back */
      clear(); PV.reset();
      const hw = BOH_REAL_PLACES.cellsNow().find(c => c.id === 'the_home_center_west'), ht = { name: hw.name, x: hw.x, y: hw.y, real: hw.id };
      at(ht); PV.choose(hw.id, 'dock', ht); clear();
      const a1 = at(ht); const rest1 = PV.last;
      const d0 = loopDay(); for (let k = 0; k < 12 && loopDay() < d0 + BohemiaLocations.restDays(BOH_REAL_PLACES.byId[hw.id].visit) + 1; k++) { try { advance(24 * 60); } catch (e) { out.errs.push('advance ' + e.message); break; } }
      const a2 = at(ht);
      out.rest = { first: a1, line: rest1 && rest1.line, back: a2 };
      clear();
      out.err = PV.err;
      return out;
    });
    const P = r.places, names = Object.keys(P);
    const badP = names.filter(n => { const a = P[n]; return !(a.card && !a.screen && a.btns.length >= 2 && a.btns.length <= 3 && /^Walk on\./i.test(a.btns[a.btns.length - 1]) && !a.btns.some(b => /walk in/i.test(b))); });
    ok(W + ' R1 every place answers with its own card, never the town screen (' + names.length + ' places: the valley\'s and the region\'s)', names.length >= 50 && !badP.length,
      badP.slice(0, 6).map(n => n + ' ' + JSON.stringify(P[n])).join('; ') || names.length + ' cards');
    ok(W + ' R2 the faction towns open the settlement screen as before', Object.keys(r.seats).length === 2 && Object.values(r.seats).every(Boolean), JSON.stringify(r.seats));
    Object.assign(r, { pay: r2.pay, walk: r2.walk, rest: r2.rest }); r.errs = r.errs.concat(r2.errs || []); r.err = r.err || r2.err;
    const Y = r.pay;
    ok(W + ' R3 THE PAY IS WHAT THE CHIP SAID: the arcade fight, won, pays the ' + Y.chip + ' its chip showed (a job\'s worth, over 30), its prize in the bag once; WALK ON opens nothing',
      Y.chip > 30 && Y.paid === Y.chip && Y.bagGrew >= 1 && Y.prizes === 1 && Y.fight && /arcade crew/.test(Y.fight.label) && r.walk.walked === 1 && !r.walk.card && !r.walk.screen, JSON.stringify({ pay: Y, walk: r.walk }));
    const R = r.rest;
    ok(W + ' R4 IT RESTS: spent, the home centre says one line (no card, no screen), and its thing comes back after its rest', R.first.ret === 'rest' && !R.first.card && !R.first.screen && /days/.test(R.line || '') && R.back.card && !R.back.screen, JSON.stringify(R).slice(0, 400));
    const S = r.std, lap = profile === 'laptop', say = lap ? 20 : 16.5;
    const n5 = { faces: S.say && S.say[0] === 'BohemiaBody' && S.who && S.who[0] === 'BohemiaCasing' && S.name && S.name[0] === 'BohemiaCasing',
      sizes: S.say && Math.abs(S.say[1] - say) <= 0.5 && S.who && Math.abs(S.who[1] - (lap ? 16 : 13.5)) <= 0.5,
      presses: S.presses.length >= 2 && S.presses.every(h => h >= 44), inside: S.box && S.box[0] >= 0 && S.box[1] >= 0 && S.box[2] <= S.vw && S.box[3] <= S.vh };
    ok(W + ' R5 THE STANDARD: the faces, what he says at ' + say + ', every press 44 or more, the card inside the glass', Object.values(n5).every(Boolean), JSON.stringify({ n5, S }));
    /* R6: the mutation, read by R1's own reader */
    const m = await fr.evaluate(async () => {
      try { BohemiaPlaceVisits.close(false); } catch (e) {} try { loopClose(); } catch (e) {}
      const keep = window.loopIsSettlement, keepLoc = BohemiaLocations.isSettlement; BohemiaLocations.isSettlement = () => true; window.loopIsSettlement = () => true;
      const c = BOH_REAL_PLACES.cellsNow().find(q => q.id === 'the_dome'); city.x = c.x; city.y = c.y;
      let opened = false; try { loopOpenTown({ name: c.name, x: c.x, y: c.y, real: c.id }); opened = !!(LOOP.frame && LOOP.frame.style.display === 'block'); } catch (e) {}
      BohemiaLocations.isSettlement = keepLoc; window.loopIsSettlement = keep; try { loopClose(); } catch (e) {}
      window.__PLACE_VISITS_ON = false; BohemiaPlaceVisits.reset(); const q = loopOpenTown({ name: c.name, x: c.x, y: c.y, real: c.id });
      const quiet = { ret: q, card: !!document.getElementById('placecard'), screen: !!(LOOP.frame && LOOP.frame.style.display === 'block') }; window.__PLACE_VISITS_ON = true;
      return { opened, quiet }; });
    ok(W + ' R6 MUTATION: the line taken away, the dome opens the settlement screen and the reader sees it; a checker that did not ask meets nothing there', m.opened === true && m.quiet.ret === 'off' && !m.quiet.card && !m.quiet.screen, JSON.stringify(m));
    ok(W + ' R7 nothing threw', !errs.length && !r.err && !r.errs.length, errs.slice(0, 2).join(' | ') + (r.err || '') + r.errs.join(','));
  } finally { await d.close(); }
}

(async () => {
  const only = process.argv[2];
  try { nodeChecks(); } catch (e) { ok('the node checks ran', false, String(e.stack || e.message).slice(0, 300)); }
  if (only !== 'node') for (const prof of ['phone_portrait', 'laptop']) {
    if (only === 'phone' && prof !== 'phone_portrait') continue; if (only === 'laptop' && prof !== 'laptop') continue;
    try { await glass(prof); } catch (e) { ok(prof + ' ran', false, String(e.stack || e.message).slice(0, 300)); }
  }
  console.log('\nNO MINI SETTLEMENTS: ' + (fail ? 'RED' : 'GREEN') + '  ' + pass + '/' + fail);
  process.exit(fail ? 1 : 0);
})();
