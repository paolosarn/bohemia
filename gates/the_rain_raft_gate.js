#!/usr/bin/env node
/* THE RAIN RAFT (WORLD 18, 11/30/26; VAMILY rule 501, Paolo 11/30: 'if it's raining in the city, maybe that allows people to fast
   travel between the settlements... this creepy sewage boat thing... in Battle Brothers... only 3 through 4 are on the coast... we
   could play with Lake Mead a little bit, maybe make it a little bigger'). Record: records/BOHEMIA_WORLD_EIGHTEEN_THE_RAIN_RAFT_11_30_26.md.

   THE DATA (no browser):
     D1 the file (records/target/BOHEMIA_RAIN_RAFT.json): three docks, the raft's reach and both speeds with their sources, the price
        block ECONOMY's (owner, set, the boat's and the raft's fare each with its why), every event with a mouth (who, look, a line, choices), every word draft; no event
        types a number of batteries (the battery table is ECONOMY's, rule 459)
     D2 THE LAKE A LITTLE BIGGER: on the region's land the three docks' water is ONE lake (BOULDER BEACH, CALLVILLE BAY, ECHO BAY),
        each dock within its pier's reach of it, and the lake bigger than the 7/28 file's 2,527 blocks by under a fifth
     D3 the pictures: the raft and the boat in one sheet, each with its waterline anchor, its bulb and the ruler
   THE REAL PAGE (the demo, a phone upright; the alpha on its side for the dry and wet reads):
     L1 THE REAL LAKE IS PAINTED: the painting's lake is the land's lake, block for block (the painter's KIND against the pass grid)
     L2 DRY: no raft, no water drawn, no rain layer; the three boats at their piers on the glass when the camera is there
     L3 THE FIRST RAIN (the weather's own clock, not a switch): the washes run, at least 4 landings serve at least 7 towns, the water
        and the rafts drawn, the rain's own layer on, the feed told
     L4 A REAL TAP on a raft at his landing opens the raftman's card: every other landing, its price the file's fare (ECONOMY SIX 12/1:
        a man one battery for every 25 straight blocks, at least one, times the men, a whole battery)
     L5 A REAL TAP on a destination: the purse down by the price, the clock up by the blocks x 1.6 minutes, the crew off the glass
        while the raft is under the street, landed on the landing he paid for, the town opened
     L6 AN EVENT (the chance forced): the ride stops on the road's own mouth card; 'get off here' puts him on a block he can stand on
     L7 THE BOAT: BOULDER BEACH to ECHO BAY on water only (the piers aside), the crew standing on it out on the region (no rim lift)
     L8 PLANTED: a dry sky planted on a wet day takes every raft off the glass; a dock planted off the land is not drawn
     L9 nothing threw
   node gates/the_rain_raft_gate.js [data]
   About 3 minutes. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null && w !== '' ? '  [' + String(w).slice(0, 400) + ']' : '')); };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const ONLY_DATA = process.argv.includes('data');

/* ---------------- THE DATA ---------------- */
const J = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/BOHEMIA_RAIN_RAFT.json'), 'utf8'));
{
  const docks = (J.lake && J.lake.docks) || [];
  const evs = [].concat((J.events || {}).raft || [], (J.events || {}).boat || []);
  const noBats = JSON.stringify(J.events || {}).indexOf('"bats"') < 0;
  ok('D1 THE FILE: ' + docks.length + ' docks (' + docks.map(d => d.place).join(', ') + '), the raft reach ' + J.raft.reach_blocks + ' and both speeds sourced, the price ECONOMY\'s, ' +
     evs.length + ' events each with a mouth, every word draft, no typed batteries in an event',
     docks.length === 3 && docks.every(d => d.who && d.who.look && d.who.name) && J.raft.reach_why && J.raft.mins_why && J.lake.mins_why &&
     J.price && J.price.owner === 'ECONOMY' && J.price.stand_in === false && ['lake', 'raft'].every(k => J.price[k] && J.price[k].blocks > 0 && J.price[k].why) &&   /* ECONOMY SIX 12/1: set (gate THE WATER FARE) */
     evs.length >= 6 && evs.every(e => e.who && e.who.look && e.says && (e.opts || []).length && e.draft === true) && J.words.draft === true && J.draft === true && noBats);
  /* the land */
  const L = JSON.parse(fs.readFileSync(path.join(ROOT, 'engine/BOHEMIA_REGION_LAND.json'), 'utf8')), K = L.K, D = L.D;
  const G = L.rows.map(r => { const o = []; r.replace(/(\d*)(\D)/g, (m, n, c) => { for (let i = 0; i < (n ? +n : 1); i++) o.push(c); return ''; }); return o; });
  const W = new Set(); for (let y = 0; y < D; y++) for (let x = 0; x < D; x++) if (G[y][x] === '~') W.add((x - K) + ',' + (y - K));
  const P = {}; L.places.forEach(p => { P[p.name] = p; });
  const near = (p) => { let best = null; for (let r = 1; r <= (J.lake.pier_max || 8) && !best; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (Math.max(Math.abs(dx), Math.abs(dy)) === r && W.has((p.x + dx) + ',' + (p.y + dy))) best = [p.x + dx, p.y + dy]; return best; };
  const seeds = docks.map(d => P[d.place] ? near(P[d.place]) : null);
  let comp = null; if (seeds[0]) { comp = new Set([seeds[0].join(',')]); const q = [seeds[0]]; while (q.length) { const c = q.pop(); for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const k = (c[0] + dx) + ',' + (c[1] + dy); if (W.has(k) && !comp.has(k)) { comp.add(k); q.push([c[0] + dx, c[1] + dy]); } } } }
  const one = !!comp && seeds.every(s => s && comp.has(s.join(',')));
  ok('D2 THE LAKE A LITTLE BIGGER: the three docks\' water is one lake (' + (comp ? comp.size : 0) + ' blocks joined), each dock within its pier of it, the lake ' + W.size + ' blocks (7/28: 2,527)',
     one && W.size > 2527 && W.size < 2527 * 1.2);
  const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'slices/map_markers/rain_raft.json'), 'utf8'));
  ok('D3 THE PICTURES: the raft and the boat in one sheet, each with its waterline and its bulb, the ruler ' + S.px_per_m + ' px a metre',
     fs.existsSync(path.join(ROOT, 'slices/map_markers/rain_raft.webp')) && ['raft', 'boat'].every(k => S.cells[k] && S.cells[k].anchor && S.cells[k].marks && S.cells[k].marks.bulb) && S.px_per_m > 0);
}

/* ---------------- THE REAL PAGE ---------------- */
async function live(file, profile, full) {
  const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const d = await D.open({ keepCards: true, profile, fog: false, file });
  const fr = d.fr, page = d.page, errs = [], tag = (file || 'demo') + ' ' + profile;
  page.on('pageerror', e => errs.push(String(e).slice(0, 240)));
  for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => !!(window.BohemiaRainRaft && BohemiaRainRaft.data && window.BOH_REGION && BOH_REGION.lakePainted === om.seed && VB.realLake && window.BohemiaRoadEvents)).catch(() => false)) break; await sleep(500); }
  for (let i = 0; i < 20; i++) { const t = await fr.evaluate(() => !!(window.LOOP && LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false); if (!t && i > 6) break; if (t) await fr.evaluate(() => loopClose()).catch(() => {}); await sleep(300); }
  const cvRect = async () => fr.evaluate(() => { const r = document.getElementById('cv').getBoundingClientRect(); return { x: r.left, y: r.top }; });
  /* L1 */
  /* the painter's own answer (its pass grid: 3 where it painted water, or a peak too high to cross) against the land's lake */
  const l1 = await fr.evaluate(() => { const R = BOH_REGION, Lp = R.lastLand && R.lastLand.pass; if (!Lp) return { none: true };
    let both = 0, landOnly = 0; for (let k = 0; k < R.pass.length; k++) { const gx = (k % R.D) - R.K, gy = Math.floor(k / R.D) - R.K; if (gx >= 0 && gy >= 0 && gx < om.n && gy < om.n) continue;
      if (R.pass[k] !== 3) continue; if (Lp[k] === 3) both++; else landOnly++; }
    return { both, landOnly, water: R.waterCells, real: VB.realLake, lastReal: !!R.lastLand.realLake }; });
  ok('L1 ' + tag + ': THE REAL LAKE IS PAINTED, block for block (' + l1.both + ' of the land\'s ' + l1.water + ' lake blocks painted as water, ' + l1.landOnly + ' missed)', l1.real && l1.lastReal && l1.both > 2500 && l1.both === l1.water && l1.landOnly === 0, JSON.stringify(l1));
  /* L2 dry: the camera at Boulder Beach in the morning of day 1 */
  const l2 = await fr.evaluate(() => { DAY.day = 1; DAY.min = 7 * 60; daySync(); const RR = BohemiaRainRaft, b = RR.stops().find(s => s.name === 'BOULDER BEACH');
    city.x = b.land[0]; city.y = b.land[1]; CITY_GLIDE.tx = null; setZoomAt(1.6); camHold(); render();
    return { flow: RR.flow(), stops: RR.stops().map(s => s.kind) }; });
  await sleep(2500); await fr.evaluate(() => render());
  const l2b = await fr.evaluate(() => ({ drew: Object.assign({}, BohemiaRainRaft.drew), rain: BohemiaRainRaft.rainLayer() }));
  ok('L2 ' + tag + ': DRY: no raft, no water, no rain layer; the boats at their piers (' + JSON.stringify(l2b.drew) + ')',
     l2.flow === 0 && l2.stops.filter(k => k === 'raft').length === 0 && l2.stops.filter(k => k === 'boat').length === 3 && l2b.drew.rafts === 0 && l2b.drew.water === 0 && !l2b.rain.on && l2b.drew.boats >= 1 && l2b.drew.piers >= 1);
  /* L3 the first rain, by the weather's own clock */
  const l3 = await fr.evaluate(() => { const W = BohemiaWeather, sd = BOH_ONE_SEED() >>> 0, nf = W.nextFlow(sd, 1, 0, 60);
    DAY.day = nf.day; DAY.min = Math.round((nf.t + 0.01) * 1440); daySync();
    const RR = BohemiaRainRaft, st = RR.stops().filter(s => s.kind === 'raft'); const towns = st.reduce((a, s) => a + s.towns.length, 0);
    const s0 = st.slice().sort((a, b) => b.towns.length - a.towns.length || a.at[1] - b.at[1])[0];
    city.x = st[0].land[0]; city.y = st[0].land[1]; CITY_GLIDE.tx = null; setZoomAt(2.4); camHold(); render();
    return { day: nf.day, first: W.FIRST_RAIN, flow: RR.flow(), n: st.length, towns, names: st.map(s => s.name), from: st[0].id }; });
  await sleep(2600); await fr.evaluate(() => render()); await sleep(400);
  const l3b = await fr.evaluate(() => ({ drew: Object.assign({}, BohemiaRainRaft.drew), rain: BohemiaRainRaft.rainLayer(), fed: BohemiaRainRaft.feedSaid | 0, hits: BohemiaRainRaft.hits.map(h => ({ id: h.s.id, box: h.box })) }));
  ok('L3 ' + tag + ': THE FIRST RAIN on day ' + l3.day + ': the washes run, ' + l3.n + ' landings serve ' + l3.towns + ' towns (' + l3.names.join(' / ') + '), water and rafts drawn, the rain on its layer (' + l3b.rain.frames + ' frames), the feed told',
     l3.day <= l3.first.to && l3.flow === 1 && l3.n >= 4 && l3.towns >= 7 && l3b.drew.water > 0 && l3b.drew.rafts >= 1 && l3b.rain.on && l3b.rain.frames > 3 && l3b.fed >= 1, JSON.stringify(l3b.drew));
  if (!full) { ok('L9 ' + tag + ': nothing threw', !errs.length, errs.join(' | ')); await d.close(); return; }
  /* L4 a real tap on the raft at his landing */
  const hit = l3b.hits.find(h => h.id === l3.from) || l3b.hits[0];
  const cr = await cvRect();
  if (hit) await d.tapAt(cr.x + hit.box.x + hit.box.w / 2, cr.y + hit.box.y + hit.box.h * 0.6);
  await sleep(900);
  const l4 = await fr.evaluate(() => { const o = BohemiaRainRaft.offered, el = document.getElementById('roadcard'); if (!o || !el) return { none: true, card: !!el };
    const bs = Array.from(el.querySelectorAll('button')).map(b => { const r = b.getBoundingClientRect(); return { t: b.textContent, x: r.left + r.width / 2, y: r.top + r.height / 2, off: b.disabled }; });
    const st = BohemiaRainRaft.stops().filter(s => s.kind === 'raft'), me = st.find(s => s.id === o.stop);
    const P = BohemiaRainRaft.data.price, R = P.raft;   /* ECONOMY SIX 12/1: the file's fare, worked here from the file (a man: batteries for every `blocks` straight blocks, at least min_per_man; times the men; a whole battery) */
    const all = BohemiaRainRaft.stops(), want = o.dests.map(dd => { const t = all.find(s => s.id === dd.id) || st.find(s => s.name === dd.to); const b = Math.hypot(t.at[0] - me.at[0], t.at[1] - me.at[1]); return Math.max(1, Math.round(o.men * Math.max(P.min_per_man.value, R.batteries * b / R.blocks))); });   /* WORLD 21 12/4: a raft's card lists the lake's marinas too (down the wash, gates/the_wash_to_the_lake_gate.js), priced by the raft's own fare */
    return { o, bs, want, n: st.length }; });
  ok('L4 ' + tag + ': A REAL TAP on the raft opens the raftman\'s card: ' + (l4.o ? l4.o.dests.map(x => x.to + ' ' + x.price + ' BAT ' + x.mins + ' MIN').join(', ') : 'nothing') + '; the prices the file\'s formula (' + (l4.want || []).join(', ') + ')',
     !l4.none && l4.o.dests.filter(x => x.kind !== 'boat').length === Math.min(l4.n - 1, 5 - l4.o.dests.filter(x => x.kind === 'boat').length) && l4.o.dests.every((x, i) => x.price === l4.want[i]) && l4.bs.length === l4.o.dests.length + 1, JSON.stringify(l4).slice(0, 300));
  /* L5 a real tap on the farthest destination */
  let l5 = { none: true };
  if (!l4.none) {
    const far = l4.o.dests.length - 1, b = l4.bs[far];
    const before = await fr.evaluate(() => { BohemiaRainRaft.__ev = BohemiaRainRaft.data.raft.event_chance; BohemiaRainRaft.data.raft.event_chance = 0; return { bats: loopBats(), abs: T.day * 1440 + T.min }; });   /* L6 meets the events */
    await sleep(300); await d.tapAt(b.x, b.y);
    let away = 0, i = 0; for (; i < 120; i++) { const s = await fr.evaluate(() => ({ ride: !!BohemiaRainRaft.ride, away: !!window.__MAP_YOU_AWAY, card: !!document.getElementById('roadcard') })); if (s.away) away++; if (!s.ride && i > 2) break; await sleep(120); }
    await sleep(1500);
    l5 = await fr.evaluate(([b0, far2]) => { const L = BohemiaRainRaft.last || {}, to = BohemiaRainRaft.stops().find(s => s.name === L.to);
      BohemiaRainRaft.data.raft.event_chance = BohemiaRainRaft.__ev;
      return { L, bats: loopBats(), dBats: b0.bats - loopBats(), dMin: T.day * 1440 + T.min - b0.abs, at: [city.x, city.y], land: to ? to.land : null, town: !!(LOOP.frame && LOOP.frame.style.display === 'block') }; }, [before, far]);
    l5.away = away;
    const wantMin = Math.round((l5.L.cells || 0) * J.raft.mins_per_block);
    ok('L5 ' + tag + ': A REAL TAP on ' + (l5.L.to || '?') + ': the purse down ' + l5.dBats + ' (the price ' + l5.L.price + '), the clock up ' + l5.dMin + ' min (' + l5.L.cells + ' blocks x 1.6 = ' + wantMin + '), the crew off the glass under the street ' + away + ' frames, landed on the landing he paid for, the town open',
       l5.dBats === l5.L.price && Math.abs(l5.dMin - wantMin) <= 2 && l5.land && l5.at[0] === l5.land[0] && l5.at[1] === l5.land[1] && l5.town && (away > 0 || !l5.L.cells), JSON.stringify(l5).slice(0, 300));
  } else ok('L5 ' + tag + ': no card to tap', false);
  await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
  await sleep(600);
  /* L6 an event, forced, and 'get off here' */
  const l6a = await fr.evaluate(() => { const RR = BohemiaRainRaft; RR.data.raft.event_chance = 1; RR.data.events.raft.forEach(e => { e.__q = e.quiet; e.quiet = false; });
    const keep = RR.data.events.raft; RR.data.events.raft = keep.filter(e => e.id === 'rr_the_wall'); RR.__keep = keep;
    const st = RR.stops().filter(s => s.kind === 'raft'); const a = st[0], b = st[st.length - 1]; city.x = a.land[0]; city.y = a.land[1]; CITY_GLIDE.tx = null;
    return { ok: RR.go(a.id, b.id), a: a.id, b: b.id }; });
  let card = null; for (let i = 0; i < 80 && !card; i++) { card = await fr.evaluate(() => { const el = document.getElementById('roadcard'); if (!el) return null; return Array.from(el.querySelectorAll('button')).map(b => { const r = b.getBoundingClientRect(); return { t: b.textContent, x: r.left + r.width / 2, y: r.top + r.height / 2 }; }); }); if (!card) await sleep(100); }
  let l6 = { card: !!card };
  if (card) { await sleep(900);   /* the card slides clear of the phone after it opens: where its choice is NOW */
    card = await fr.evaluate(() => Array.from(document.querySelectorAll('#roadcard button')).map(b => { const r = b.getBoundingClientRect(); return { t: b.textContent, x: r.left + r.width / 2, y: r.top + r.height / 2 }; }));
    const up = card.find(c => /bank/i.test(c.t)) || card[card.length - 1]; await d.tapAt(up.x, up.y); await sleep(1200);
    l6 = await fr.evaluate(() => { const RR = BohemiaRainRaft; RR.data.events.raft = RR.__keep; RR.data.events.raft.forEach(e => { e.quiet = e.__q; }); RR.data.raft.event_chance = 0.35;
      return { card: true, ride: !!RR.ride, last: RR.last, ev: RR.lastEvent, chosen: RR.chosen, at: [city.x, city.y], walk: cityWalkable(city.x, city.y) }; }); }
  ok('L6 ' + tag + ': AN EVENT stops the ride on the road\'s own card (' + (l6.ev ? l6.ev.id + ' at block ' + l6.ev.at + ' of ' + l6.ev.of : 'none') + '); \'up the bank\' puts him on a block he can stand on, off the raft',
     l6.card && !l6.ride && l6.last && l6.last.early && l6.chosen && l6.chosen.ashore && l6.walk, JSON.stringify(l6).slice(0, 300));
  /* L7 the boat */
  const l7a = await fr.evaluate(() => { const RR = BohemiaRainRaft; RR.data.lake.event_chance = 0; try { loopClose(); } catch (e) {} const b = RR.stops().find(s => s.name === 'BOULDER BEACH'), e = RR.stops().find(s => s.name === 'ECHO BAY');
    city.x = b.land[0]; city.y = b.land[1]; CITY_GLIDE.tx = null; const r = RR.route(b, e), R = BOH_REGION;
    const wet = r.filter(c => R.passAt(c[0], c[1]) === 3).length, piers = b.pier.length + e.pier.length - 2;
    return { ok: RR.go(b.id, e.id), cells: r.length, wet, piers }; });
  let lifts = [], seen = 0; for (let i = 0; i < 120; i++) { const s = await fr.evaluate(() => { const R = BohemiaRainRaft.ride; if (!R) return null; return { lift: mapStandLift(city.x, city.y), drew: BohemiaRainRaft.drew.ride }; }); if (!s) break; lifts.push(s.lift); if (s.drew) seen++; await sleep(100); }
  await sleep(1200);
  const l7 = await fr.evaluate(() => ({ last: BohemiaRainRaft.last, at: [city.x, city.y], town: !!(LOOP.frame && LOOP.frame.style.display === 'block') }));
  ok('L7 ' + tag + ': THE BOAT, Boulder Beach to Echo Bay: ' + l7a.wet + ' of ' + l7a.cells + ' blocks on water (the rest the two piers), drawn under the crew ' + seen + ' frames, the crew standing on it (no rim lift out there: max ' + Math.max(0, ...lifts) + '), landed and the town open',
     l7a.ok && l7a.wet >= l7a.cells - l7a.piers - 1 && seen > 3 && Math.max(0, ...lifts) === 0 && l7.last && l7.last.to === 'ECHO BAY' && !l7.last.early && l7.town, JSON.stringify(l7).slice(0, 200));
  await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
  /* L8 planted */
  const l8 = await fr.evaluate(() => { const RR = BohemiaRainRaft, W = BohemiaWeather, sd = BOH_ONE_SEED() >>> 0, nf = W.nextFlow(sd, 1, 0, 60);
    DAY.day = nf.day; DAY.min = Math.round((nf.t + 0.01) * 1440); daySync(); const st = RR.stops().filter(s => s.kind === 'raft'); city.x = st[0].land[0]; city.y = st[0].land[1]; CITY_GLIDE.tx = null; render();
    const wet = RR.drew.rafts; const f0 = W.flow; W.flow = function () { return 0; }; render(); const dry = RR.drew.rafts, dryStops = RR.stops().filter(s => s.kind === 'raft').length; W.flow = f0;
    const dk = RR.data.lake.docks; RR.data.lake.docks = dk.concat([{ place: 'NOWHERE ON THE LAND', who: dk[0].who }]); RR.docks = null; const n = RR.stops().filter(s => s.kind === 'boat').length; RR.data.lake.docks = dk; RR.docks = null;
    return { wet, dry, dryStops, n }; });
  ok('L8 ' + tag + ': PLANTED: a dry sky on a wet day takes the rafts off (' + l8.wet + ' -> ' + l8.dry + ', ' + l8.dryStops + ' landings); a dock off the land is not drawn (' + l8.n + ' boats)',
     l8.dry === 0 && l8.dryStops === 0 && l8.n === 3);
  ok('L9 ' + tag + ': nothing threw', !errs.length, errs.join(' | '));
  await d.close();
}

(async () => {
  if (!ONLY_DATA) {
    try { await live(null, 'phone_portrait', true); } catch (e) { ok('the demo upright ran', false, String(e && e.stack || e).slice(0, 400)); }
    try { await live('BOHEMIA_ALPHA_0_9.html', 'phone_landscape', false); } catch (e) { ok('the alpha on its side ran', false, String(e && e.stack || e).slice(0, 400)); }
  }
  console.log('\nTHE RAIN RAFT: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
