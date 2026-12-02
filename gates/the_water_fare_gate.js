#!/usr/bin/env node
/* THE WATER FARE (ECONOMY SIX, 12/1/26; VAMILY rule 501(e): 'WORLD builds it, ECONOMY prices it'; rule 501(a): 'Battle Brothers'
   harbor: instant travel to other ports, priced by distance times men'). Record: records/BOHEMIA_ECONOMY_SIX_THE_WATER_FARE_AND_THE_SHOP_BY_SIZE_12_1_26.md.

   Battle Brothers first (reference/library/grok/wiki/PAGES_ALL.tar.gz bb_all/1763, the Harbor): 'There is a base price for each port
   (determined by distance), which is multiplied by the number of men in the party (and likely truncated to nearest 10) to give the
   final price. Prices of a few hundred crowns are typical.' Ours: records/target/BOHEMIA_RAIN_RAFT.json price (a man one battery for
   every 40 straight blocks on the boat, every 25 on the raft, at least one a head, times the men, a whole battery), worked ONLY by
   slices/bohemia_rain_raft.js fare(): this gate loads that very module (no copy of the rule here) and asks it.

     W1 THE FILE: the price block is ECONOMY's and set (no stand-in), the boat and the raft each a battery for so many blocks with a why,
        the least fare a head, Battle Brothers' harbor quoted as the source, and the one table holds the three numbers
     W2 ONE MAN AGAINST TWELVE: twelve men pay twelve times one man's fare (to the whole battery), never under a battery a head, and a
        bigger company never pays less
     W3 A SHORT HOP AGAINST ACROSS THE LAKE, on the region's real docks (engine/BOHEMIA_REGION_LAND.json): BOULDER BEACH to CALLVILLE
        BAY costs the least, across the whole lake to ECHO BAY the most; twelve men across the whole lake pay Battle Brothers' 'few
        hundred crowns' (20 to 50 batteries at the 10:1 ruling); a longer ride never costs less
     W4 NEVER CHEAPER THAN THE WALK: for every company of 1 to 14 and every ride of 1 to 300 blocks, the fare is at least the night's
        food the same men would eat walking it in a straight line (records/target/bb/nightly_bill.json, the map's 10.752 minutes a
        block): Battle Brothers' harbor sells the days, never the money
     W5 THE RAFT IS DEARER THAN THE BOAT: the same blocks and the same men never ride the flood for less than the lake, and the raft's
        fare a block is at least 1.5 times the boat's (its events 35 in 100 against 20)
     W6 ONE PLACE: the card's price (priceOf) is fare() on the file's block, nothing else (no nightly bill, no k), and the old stand-in
        is gone from the module
     W7 PLANTED: a stand-in block turns W1 red; a raft cheaper than the boat turns W5 red; a fare of one battery for 400 blocks turns
        W4 red; a fare by the head turned off (the men ignored) turns W2 red
   node gates/the_water_fare_gate.js        (no browser; under a second) */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null && w !== '' ? '  [' + String(w).slice(0, 400) + ']' : '')); };
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));

/* the real module, in a box with no page around it: only fare() is asked */
const SRC = fs.readFileSync(path.join(ROOT, 'slices/bohemia_rain_raft.js'), 'utf8');
const box = { fetch: () => Promise.resolve({ ok: false, json: () => null }), performance: { now: () => 0 }, console };
box.window = box; vm.createContext(box); vm.runInContext(SRC, box, { filename: 'bohemia_rain_raft.js' });
const fare = box.BohemiaRainRaft && box.BohemiaRainRaft.fare;
if (typeof fare !== 'function') { console.log('  FAIL the module exports no fare()'); process.exit(1); }

const RAFT = J('records/target/BOHEMIA_RAIN_RAFT.json');
const NIGHT = J('records/target/bb/nightly_bill.json').per_man_per_night.value;
const MIN_A_BLOCK = 0.084 * 128;   /* the map's own pace on open ground: MIN_PER_CELL x FN (slices/BOHEMIA_CITY_WORLD.html), read below */
const CW = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html'), 'utf8');
const pace = /var MIN_PER_CELL = 0\.084;/.test(CW);

/* the region's real docks (the module's own rule: the nearest water within the pier's reach of the place) */
function docks() {
  const L = J('engine/BOHEMIA_REGION_LAND.json'), K = L.K, D = L.D;
  const G = L.rows.map(r => { const o = []; r.replace(/(\d*)(\D)/g, (m, n, c) => { for (let i = 0; i < (n ? +n : 1); i++) o.push(c); return ''; }); return o; });
  const W = new Set(); for (let y = 0; y < D; y++) for (let x = 0; x < D; x++) if (G[y][x] === '~') W.add((x - K) + ',' + (y - K));
  const P = {}; L.places.forEach(p => { P[p.name] = p; });
  const out = {};
  (RAFT.lake.docks || []).forEach(d => { const p = P[d.place]; if (!p) return; let best = null, bd = 1e9;
    for (let r = 1; r <= (RAFT.lake.pier_max || 8) && !best; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r || !W.has((p.x + dx) + ',' + (p.y + dy))) continue; const dd = Math.hypot(dx, dy); if (dd < bd) { bd = dd; best = [p.x + dx, p.y + dy]; } }
    if (best) out[d.place] = best; });
  return out;
}
const DK = docks(), far = (a, b) => Math.hypot(DK[a][0] - DK[b][0], DK[a][1] - DK[b][1]);

function legs(P) {
  const L = {};
  const T = J('records/target/bb/battery_table.json'), held = (T.where || []).filter(w => w.file === 'records/target/BOHEMIA_RAIN_RAFT.json').map(w => w.paths.join(','));
  L.W1 = P && P.owner === 'ECONOMY' && P.stand_in === false && ['lake', 'raft'].every(k => P[k] && P[k].batteries >= 1 && P[k].blocks > 0 && String(P[k].why || '').length > 40) &&
         P.min_per_man && P.min_per_man.value >= 1 && /multiplied by the number of men/.test(P.source || '') && held.some(h => /lake\.batteries/.test(h) && /raft\.batteries/.test(h) && /min_per_man/.test(h));
  /* W2 */
  let w2 = true, w2s = '';
  ['lake', 'raft'].forEach(k => { for (let b = 5; b <= 240; b += 5) { const one = fare(P, k, b, 1), each = Math.max(P.min_per_man.value, P[k].batteries * b / P[k].blocks);
    let last = 0; for (let m = 1; m <= 14; m++) { const f = fare(P, k, b, m); if (f < last || f < m * P.min_per_man.value || Math.abs(f - m * each) > 0.5 + 1e-9) { w2 = false; w2s = k + ' ' + b + ' blocks ' + m + ' men ' + f; } last = f; }
    if (Math.abs(fare(P, k, b, 12) - 12 * each) > 0.5 + 1e-9 || one < 1) { w2 = false; w2s = k + ' ' + b; } } });
  L.W2 = w2; L.W2s = w2s;
  /* W3 */
  const hop = fare(P, 'lake', far('BOULDER BEACH', 'CALLVILLE BAY'), 3), mid = fare(P, 'lake', far('CALLVILLE BAY', 'ECHO BAY'), 3), across = fare(P, 'lake', far('BOULDER BEACH', 'ECHO BAY'), 3), twelve = fare(P, 'lake', far('BOULDER BEACH', 'ECHO BAY'), 12);
  let mono = true; ['lake', 'raft'].forEach(k => { let last = 0; for (let b = 1; b <= 300; b++) { const f = fare(P, k, b, 3); if (f < last) mono = false; last = f; } });
  L.W3 = hop < mid && mid < across && twelve >= 20 && twelve <= 50 && mono; L.W3s = { hop, mid, across, twelve, blocks: [far('BOULDER BEACH', 'CALLVILLE BAY'), far('CALLVILLE BAY', 'ECHO BAY'), far('BOULDER BEACH', 'ECHO BAY')].map(x => Math.round(x * 10) / 10) };
  /* W4 */
  let w4 = true, w4s = '', worst = 9;
  ['lake', 'raft'].forEach(k => { for (let m = 1; m <= 14; m++) for (let b = 1; b <= 300; b++) { const walk = m * NIGHT * b * MIN_A_BLOCK / 1440, f = fare(P, k, b, m);
    if (f < walk) { w4 = false; w4s = k + ' ' + m + ' men ' + b + ' blocks: ' + f + ' < ' + walk.toFixed(2); } else worst = Math.min(worst, f / Math.max(1e-9, walk)); } });
  L.W4 = w4 && pace; L.W4s = w4s || ('the least fare is ' + worst.toFixed(2) + ' x the walk\'s food');
  /* W5 */
  let w5 = true; for (let m = 1; m <= 14; m++) for (let b = 1; b <= 300; b++) if (fare(P, 'raft', b, m) < fare(P, 'lake', b, m)) w5 = false;
  const ratio = (P.raft.batteries / P.raft.blocks) / (P.lake.batteries / P.lake.blocks);
  L.W5 = w5 && ratio >= 1.5 && RAFT.raft.event_chance > RAFT.lake.event_chance; L.W5s = 'the raft x' + ratio.toFixed(2) + ' the boat a block';
  return L;
}

const P = RAFT.price, L = legs(P);
ok('W1 THE FILE: the price ECONOMY\'s and set, the boat one battery for ' + P.lake.blocks + ' blocks, the raft one for ' + P.raft.blocks + ', at least ' + P.min_per_man.value + ' a head, Battle Brothers\' harbor its source, the one table holds the three', L.W1);
ok('W2 ONE MAN AGAINST TWELVE: across the lake one man ' + fare(P, 'lake', far('BOULDER BEACH', 'ECHO BAY'), 1) + ', twelve ' + fare(P, 'lake', far('BOULDER BEACH', 'ECHO BAY'), 12) + '; twelve pay twelve times one man to the whole battery, never under a battery a head', L.W2, L.W2s);
ok('W3 A SHORT HOP AGAINST ACROSS THE LAKE (three men): BOULDER BEACH to CALLVILLE BAY ' + L.W3s.hop + ', CALLVILLE BAY to ECHO BAY ' + L.W3s.mid + ', across to ECHO BAY ' + L.W3s.across + ' (' + L.W3s.blocks.join(' / ') + ' blocks); twelve across ' + L.W3s.twelve + ' = ' + (L.W3s.twelve * 10) + ' crowns, Battle Brothers\' few hundred', L.W3, JSON.stringify(L.W3s));
ok('W4 NEVER CHEAPER THAN THE WALK: 1 to 14 men, 1 to 300 blocks, both rides at least the food the walk would eat (' + NIGHT + ' a man a night, ' + MIN_A_BLOCK.toFixed(3) + ' minutes a block, the map\'s own)', L.W4, L.W4s);
ok('W5 THE RAFT IS DEARER THAN THE BOAT: the same ride never costs less on the flood; ' + L.W5s + ' (its events ' + RAFT.raft.event_chance + ' against ' + RAFT.lake.event_chance + ')', L.W5);
/* W6 */
{
  const body = (SRC.match(/function priceOf\([^)]*\) \{[\s\S]*?\n  \}/) || [''])[0];
  ok('W6 ONE PLACE: the card\'s price is fare() on the file\'s block (priceOf calls it and nothing else prices a ride); the stand-in (the nightly bill, k) is gone',
     /return fare\(P, /.test(body) && !/NIGHT|\.k\b|nightly_bill/.test(SRC.replace(/\/\*[\s\S]*?\*\//g, '')) && /RR\.price = priceOf/.test(SRC) && (SRC.match(/function fare\(/g) || []).length === 1, body.slice(0, 200));
}
/* W7 planted */
{
  const clone = o => JSON.parse(JSON.stringify(o));
  const a = clone(P); a.stand_in = true; const b = clone(P); b.raft.blocks = 60; const c = clone(P); c.lake.blocks = 400; c.min_per_man.value = 0;
  const realFare = fare;
  const pa = legs(a), pb = legs(b), pc = legs(c);
  /* a fare that forgets the men: the module's fare with the men forced to one */
  const d = legs.call(null, P); let pdW2 = true;
  { const f1 = (Q, k, bl, m) => realFare(Q, k, bl, 1); for (let bl = 5; bl <= 240 && pdW2; bl += 5) { const each = Math.max(P.min_per_man.value, P.lake.batteries * bl / P.lake.blocks); if (Math.abs(f1(P, 'lake', bl, 12) - 12 * each) > 0.5) pdW2 = false; } }
  ok('W7 PLANTED: a stand-in block turns W1 red (' + !pa.W1 + '), a raft at one battery for 60 blocks (cheaper than the boat) turns W5 red (' + !pb.W5 + '), one battery for 400 blocks turns W4 red (' + !pc.W4 + '), a fare that forgets the men turns W2 red (' + !pdW2 + ')',
     !pa.W1 && !pb.W5 && !pc.W4 && !pdW2 && d.W2);
}
console.log('THE WATER FARE: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
