#!/usr/bin/env node
/* THE SCRAP MILL (WORLD 14, 11/17; the coordinator's round under rule 453: 'the next building kinds the map lacks from the checklist,
   each with its settlement screen and what it DOES for him, the fewest words'; the checklist's item 13, 'the scrap mill (their steel
   mill; our junkyard has no mill)'; rule 441: on the real page, alpha and demo, a phone both ways; rule 454(a): no person talks).
   What it DOES needs no words: Battle Brothers' attached location (a workshop puts its goods on the market). Its stall holds twice the
   tape and sells copper wire at the maker's price, a batch a week, to carry where it is not made (rule 266(a)).
     S1 the row: a valley place of kind industrial, its real spot, its finds, and its ONE THING (RE-AIMED WORLD THIRTY B 12/6, VAMILY
        rule 559: no mini settlements, no stall screen): a visit whose deal is the week's copper wire and whose fight is the yard
     S2 the stall's own file: THE SCRAP MILL makes copper wire; the wire costs less at the mill than at any faction town that does not
        make it, and sells back for little there (Battle Brothers' 15 in 100); the tape shelf is twice a camp's elsewhere
     S3 MUTATION: the mill taken out of the made_by lists, S2 goes red
     On the page (demo and alpha, upright and sideways):
     S4 on the map: the mill's block is seated, of its own kind, with its name
     S5 arriving shows the mill's own card (the deal, the yard, Walk on.), never the settlement screen (rule 559)
     S6 the deal: the week's copper wire at the maker's price puts two coils in the bag (ECONOMY's trade item, from the mill) for 42 (the maker's price, 21 a coil)
     S7 nothing threw
   Run: node gates/the_scrap_mill_gate.js [node|demo|alpha|demo-up|demo-side|alpha-up|alpha-side] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 400) + ']' : '')); };
const J = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const NAME = 'THE SCRAP MILL', ID = 'the_scrap_mill';
const SP = require(path.join(ROOT, 'engine', 'bohemia_stall_prices.js'));
const FACTIONS = ['Anarchists', 'Blues', 'Caravans', 'Cartel', 'Church', 'Colorful', 'Homeless', 'Mob', 'Network', 'Reds', 'Remnants', 'Volunteers'];

function stallBad(file) {
  const why = [];
  if ((SP.makes(file, NAME) || []).indexOf('copper_wire') < 0) why.push('the mill makes no copper wire');
  const at = SP.tradeBuy(file, 'copper_wire', { place: NAME, tier: 'camp' });
  const away = FACTIONS.filter(f => !SP.madeHere(file, 'copper_wire', f)).map(f => SP.tradeBuy(file, 'copper_wire', { place: f, tier: 'camp' }));
  if (!(at < Math.min.apply(null, away))) why.push('the wire is not cheaper at the mill (' + at + ' against ' + Math.min.apply(null, away) + ')');
  const sell = SP.tradeSell(file, 'copper_wire', { place: NAME, tier: 'camp' });
  if (!(sell <= Math.ceil(0.2 * at))) why.push('the mill buys its own wire back dear (' + sell + ')');
  const tm = SP.tapeShelf(file, { place: NAME, tier: 'camp' }), tv = SP.tapeShelf(file, { place: 'Volunteers', tier: 'camp' });
  if (!(tm >= 2 * tv)) why.push('the tape shelf ' + tm + ' is not twice a camp\'s ' + tv);
  return why;
}

function nodeChecks() {
  const RP = J('records/target/bb/real_places.json').places, p = RP.find(q => q.id === ID);
  const w1 = [];
  if (!p) w1.push('no row');
  else {
    if (p.kind !== 'industrial' || p.where !== 'valley' || p.name !== NAME) w1.push('kind/where/name');
    if (!(p.lat > 36.1 && p.lat < 36.3 && p.lon > -115.25 && p.lon < -115.05)) w1.push('no real spot');
    if (!(p.finds || []).length) w1.push('no finds');
    const vo = ((p.visit || {}).opts || []);
    if (!vo.some(o => o.fx && o.fx.goods && o.fx.goods.id === 'copper_wire') || !vo.some(o => o.fx && o.fx.fight)) w1.push('no one thing (the wire deal and the yard fight)');
    if (vo.some(o => o['in'])) w1.push('a Walk in (rule 559)');
  }
  ok('S1 the row: ' + NAME + ', a valley place of kind industrial at its real spot, its finds, its one thing (the wire deal, the yard)', !w1.length, w1.join(', ') || (p.latlon_from));
  const file = J('records/target/bb/stall_prices.json'), b = stallBad(file);
  ok('S2 its stall: copper wire made at the mill (cheaper there than anywhere it is not made, bought back for little), twice the tape', !b.length,
     b.join('; ') || ('wire ' + SP.tradeBuy(file, 'copper_wire', { place: NAME, tier: 'camp' }) + ' at the mill, tape ' + SP.tapeShelf(file, { place: NAME, tier: 'camp' })));
  const m = JSON.parse(JSON.stringify(file));
  m.trade.goods.forEach(g => { g.made_by = (g.made_by || []).filter(x => x !== NAME); }); m.tape_shelf.made_by.value = m.tape_shelf.made_by.value.filter(x => x !== NAME);
  ok('S3 MUTATION: the mill out of the made_by lists, S2 is red', stallBad(m).length >= 2, stallBad(m).length + ' faults');
}

async function page(alpha, profile) {
  const W = (alpha ? 'the alpha' : 'the demo') + ', ' + (profile === 'phone_landscape' ? 'sideways' : 'upright');
  console.log('\n-- ' + W + ' --');
  const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  const d = await open(Object.assign({ profile, fog: true }, alpha ? { alpha: true } : {}));
  const fr = d.fr, pg = d.page, errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    for (let i = 0; i < 180; i++) {
      if (await fr.evaluate(() => !!(window.BOH_REAL_PLACES && BOH_REAL_PLACES.loaded && typeof om !== 'undefined' && om.n && typeof MODE !== 'undefined' && MODE === 'city'))) break;
      await pg.waitForTimeout(500);
    }
    try { await d.toMap(); } catch (e) {}
    const r = await fr.evaluate(async (NAME) => {
      const o = {}; const wait = (ms) => new Promise(z => setTimeout(z, ms));
      try { if (window.BohemiaRoadEvents) BohemiaRoadEvents.close(false); } catch (e) {} try { loopClose(); } catch (e) {}
      const c = (BOH_REAL_PLACES.cellsNow() || []).find(q => q.name === NAME || q.id === 'the_scrap_mill');
      if (!c) return o;
      o.cell = { x: c.x, y: c.y, kind: (om.at(c.x, c.y) || {}).district };
      city.x = c.x; city.y = c.y;
      const t = loopTownAt(c.x, c.y, 1); o.town = t && t.name;
      try { BohemiaPlaceVisits.reset(); } catch (e) {} window.__PLACE_VISITS_ON = true;   /* the card, asked for (a scripted browser meets it only then) */
      try { if (loopBats() < 60) BohemiaPurse.credit(purseGet(), 'electricity', 60, 'gate', null, loopDay()); } catch (e) {}
      loopOpenTown(t); await wait(700);
      const pc = document.getElementById('placecard');
      o.card = pc ? pc.getAttribute('data-place') : null; o.btns = pc ? [...pc.querySelectorAll('button')].map(b => b.textContent.trim().slice(0, 60)) : [];
      o.shown = !!(LOOP.frame && LOOP.frame.style.display === 'block'); o.open = LOOP.open && LOOP.open.name;
      /* S6: the deal, as a tap on it would make it */
      const bag0 = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]').length, b0 = loopBats();
      const res = BohemiaPlaceVisits.choose('the_scrap_mill', 'wire', t);
      const bag = JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]');
      o.deal = { got: res && res.got, paid: b0 - loopBats(), coils: bag.length - bag0, item: bag.slice(-1)[0] ? { trade: bag.slice(-1)[0].trade, from: bag.slice(-1)[0].from, kind: bag.slice(-1)[0].kind, paid: bag.slice(-1)[0].paid } : null };
      o.shownAfter = !!(LOOP.frame && LOOP.frame.style.display === 'block');
      return o; }, NAME);
    ok(W + ' S4 on the map: the mill is seated, its own kind', !!r.cell && r.cell.kind === 'industrial', JSON.stringify(r.cell));
    ok(W + ' S5 arriving shows the mill\'s own card (the deal, the yard, Walk on.), never the settlement screen (rule 559)', r.card === ID && !r.shown && r.btns.length === 3 && /^Walk on/i.test(r.btns[2] || '') && /copper wire/i.test(r.btns[0] || ''),
      JSON.stringify({ town: r.town, card: r.card, btns: r.btns, shown: r.shown, open: r.open }));
    const D = r.deal || {};
    ok(W + ' S6 the deal: two coils of copper wire in the bag, ECONOMY\'s trade good from the mill, at the maker\'s price (21 a coil, 42); nothing opened', D.coils === 2 && D.paid === 42 && D.item && D.item.trade === 'copper_wire' && D.item.from === NAME && D.item.paid === 21 && !r.shownAfter, JSON.stringify(D));
    if (process.env.MILL_SHOT) { try { await pg.waitForTimeout(800); await pg.screenshot({ path: process.env.MILL_SHOT + '_' + (alpha ? 'alpha' : 'demo') + '_' + profile + '.png' }); } catch (e) {} }
    ok(W + ' S7 nothing threw', !errs.length, errs.slice(0, 2).join(' | '));
  } finally { await d.close(); }
}

(async () => {
  try { nodeChecks(); } catch (e) { ok('the node checks ran', false, String(e.stack || e.message).slice(0, 300)); }
  const only = process.argv[2];
  if (only !== 'node') for (const [alpha, prof] of [[false, 'phone_portrait'], [false, 'phone_landscape'], [true, 'phone_portrait'], [true, 'phone_landscape']]) {
    if ((only === 'demo' && alpha) || (only === 'alpha' && !alpha)) continue;
    const tag = (alpha ? 'alpha' : 'demo') + '-' + (prof === 'phone_landscape' ? 'side' : 'up');
    if (only && /-(up|side)$/.test(only) && only !== tag) continue;
    try { await page(alpha, prof); } catch (e) { ok((alpha ? 'the alpha ' : 'the demo ') + prof + ' ran', false, String(e.stack || e.message).slice(0, 300)); }
  }
  console.log('\nTHE SCRAP MILL: ' + (fail ? 'RED' : 'GREEN') + '  ' + pass + '/' + fail);
  process.exit(fail ? 1 : 0);
})();
