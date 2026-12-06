#!/usr/bin/env node
/* THE TOWNS READ TRUE (WORLD 22, 12/4/26; EYES 3's two fixes routed by the coordinator, ask rows 837 and 838, records/
   BOHEMIA_EYES_THREE_THE_AFTER_AGAIN_THE_TOWNS_AND_THE_WASH_12_02_26.md s2 and s3; rules 503(c), 243, 501, 495(a)).
   Three things a stranger read wrong, each fixed where its cause lived:
     THE HOLD ASKS WHAT THE TAP ASKS (slices/bohemia_his_map.js townUnder): his map's held finger asked 'within 3 blocks of the town's
       own block' while a tap calls the town anywhere on its plate, its building (standing over the blocks in front) or its painted
       ground; EYES 3: a hold said the shops at 75 / 84 / 100 of the points a tap called the town.
     SHUT, NOT A RUIN (slices/BOHEMIA_SETTLEMENT_SCREEN.html drawShut): a shop the town did not roll wore the ruin's planks; now its steel
       shutter is down and padlocked and its own sign hangs dead off one hook, a red X across the picture of what it sold.
     THE STREET FLOODS AT THE LANDING (slices/bohemia_rain_raft.js flood): the water was painted only where the channel is open to the sky,
       and under the raft and his men; EYES 3: 0 blocks of water at either landing of K7QM9X at any zoom. Now every road block within two
       of a landing stands in the flood in the rain, wider than the raft.
   And the raftman's fare in words (ask row 838's card line): 'one battery', 'just you', and no choice he does not offer.
     STATIC (node)
     S1 the hold: held() hands the town under the finger (mapTapWhich, then townAtDoor) to the menu, which asks shopsAt and visitedAt for
        that town first; a town named answers only for itself
     S2 the shut shop: a closed shop is drawn by drawShut with its own sign picture (a rifle, the armour bench, the meds kit, a bottle, a
        shotgun, scissors), never by drawPlanks (the planks stay the sick town's clinic only); made once a size
     S3 the flood: every landing on the glass floods (open or under a street), from the road blocks within two, cut row by row by what
        stands in front, stepped on the beat
     S4 the fare in words: the module's own priceLine says 'one battery' for one, '{n} batteries' for more, 'just you' for a man alone, never
        '1 batteries'; the raftman offers no choice his card does not carry
     ON THE PAGE (the demo, a phone upright, the stranger's game: fog on)
     P1 THE THUMB: three towns walked into; at every point a tap calls each town (its plate and building, every 4 px, and its painted
        ground), the hold names that town and his map says its shops: 100 in 100; the menu itself, at five of them each; PLANTED: the old
        block-distance asked at the same points reads less
     P2 SHUT: a town with shops it did not roll: every one drawn shut with its sign (the screen's own record), its shutter steel (grey, not
        the planks' brown), its sign carries the red X; PLANTED: the planks drawn on the same box read as planks to the same counter
     P3 THE WATER: the valley's first rain by its own clock; at every raft landing, stood there at the map's own zoom and at 2.6, the
        landing's water is painted (landWater) and the street floods round it (3+ blocks), and the glass round the raft turns flood-brown;
        PLANTED: the flood off (RR.flood = false, the way it was) and the same counter finds no new water
     P4 nothing threw
   Run: node gates/the_towns_read_true_gate.js [static]   About 3 minutes. */
'use strict';
const path = require('path'), fs = require('fs'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null && w !== '' ? '  [' + String(w).slice(0, 500) + ']' : '')); };
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const strip = s => s.replace(/\/\*[\s\S]*?\*\//g, '');

function statics() {
  console.log('\n-- static --');
  const hm = rd('slices/bohemia_his_map.js'), scr = rd('slices/BOHEMIA_SETTLEMENT_SCREEN.html'), rr = rd('slices/bohemia_rain_raft.js');
  const h = [/menu\(b, h\.x, h\.y, townUnder\(h\.c\)\)/.test(hm), /function townUnder\(c\)[\s\S]{0,200}mapTapWhich\(c\.x, c\.y\)[\s\S]{0,300}townAtDoor\(/.test(hm),
    /var tw = shopsAt\(b\[0\], b\[1\], town\)/.test(hm), /var vn = visitedAt\(b\[0\], b\[1\], town\)/.test(hm),
    /function shopsAt\(x, y, town\) \{[\s\S]{0,120}if \(town\) \{ var e0 = S\.shops\[town\]; return e0 && e0\.at \?/.test(hm), /function visitedAt\(x, y, town\) \{[\s\S]{0,120}if \(town\) return S\.visited\[town\]/.test(hm)];
  ok('S1 the hold asks the tap\'s town first (held -> townUnder: mapTapWhich, then townAtDoor; the menu hands it to shopsAt and visitedAt, a town named answers for itself) (' + h.join(',') + ')', h.every(Boolean));
  const body = strip(scr);
  /* RE-AIMED 12/5 (WORLD 26, ask rows 871 and 873): the kennel and the yard have their shut pictures too, and the sick town's planks came off
     the OPEN clinic (EYES FIVE 3(d): it read boarded beside its keeper's 'yours still come first'): no planks anywhere in play now */
  const s2 = [/var SHUT_ICON = \{smith:'w_rifle', armourer:'b_armourer', clinic:'s_meds', bar:'w_bottles', arms:'w_shotgun', barber:null, dogs:'a_guard_dog', train:'w_pipe'\}/.test(scr),
    /var d = drawShut\(box\(CB\[ck\]\), s, ck\); if\(d\) SH\[ck\] = d; \}/.test(scr), !/for\(var ck in CB\) drawPlanks/.test(body),
    (body.match(/drawPlanks\(/g) || []).length === 3 && !/drawPlanks\(box\(VAR\.boxes\.clinic\), s\)/.test(body) && /planks:function\(r\)\{ drawPlanks\(r, view\.s\); \}/.test(body),   /* its definition, the gate's own hook (P2 PLANTED), the card's BEFORE (window.__SHUT_AS_PLANKS); never the open clinic */ /SHUT_PIC\[key\] = \{ cv: cv2/.test(scr), /function shutScissors\(/.test(scr)];
  ok('S2 a shop not rolled is drawn SHUT by drawShut with its own sign picture, never the planks (no planks in play: not even the sick town\'s open clinic), made once a size (' + s2.join(',') + ')', s2.every(Boolean));
  const s3 = [/if \(RR\.flood !== false\) flood\(st, ox, oy, f, nt0, a, col, hi\);/.test(rr), /var FLOOD_R = 2, FLOOD_MAX = 6;/.test(rr), /function floodReach\(\) \{[\s\S]{0,80}manPx\(\) \* 1\.6 \/ TW/.test(rr), /function floodCells\(st, R\)[\s\S]{0,600}if \(!walk\(x, y\)\) continue;/.test(rr),
    /function floodPic\(/.test(rr) && /mapDepthRef\(P\.far\.x, P\.far\.y\)/.test(rr) && /FLOOD_PIC\.n >= 24/.test(rr), /mapArtBeat\(\)/.test(rr.slice(rr.indexOf('function flood('))), /RR\.drew\.landWater\+\+/.test(rr), !/if \(!st\.open\) diamond\(/.test(rr)];
  ok('S3 every landing floods its street (open or under a street), the road blocks within two or more (past the raft, a man\'s size at every zoom), painted once a size and kept (24 at most), cut by what stands in front, on the beat; the dark diamond gone (' + s3.join(',') + ')', s3.every(Boolean));
  const box = { fetch: () => Promise.resolve({ ok: false, json: () => null }), performance: { now: () => 0 }, console };
  box.window = box; vm.createContext(box);
  vm.runInContext(rd('engine/bohemia_money_words.js'), box, { filename: 'bohemia_money_words.js' });   /* ECONOMY SEVEN 12/4: the map loads the one money-words module before the raft; the fare's count is said there */
  vm.runInContext(rr, box, { filename: 'bohemia_rain_raft.js' });
  const RR = box.BohemiaRainRaft, J = JSON.parse(rd('records/target/BOHEMIA_RAIN_RAFT.json')); RR.data = J;
  const lines = [[1, 1], [3, 3], [1, 2], [4, 1], [2, 6]].map(([m, p]) => RR.priceLine(m, p));
  const says = J.words.raft_says.join(' | ');
  ok('S4 the fare in his words (the module\'s own priceLine): ' + lines.map(l => '"' + l + '"').join(' '),
     lines[0] === "Just you, so it's one battery a trip." && lines[1] === "3 of you, so it's 3 batteries a trip." && /^Just you, so it's 2 batteries/.test(lines[2]) &&
     /^4 of you, so it's one battery/.test(lines[3]) && !lines.some(l => /\b1 batteries|\{/.test(l)) && !/your call/.test(says) && J.words.draft === true);
}

async function pageRun() {
  const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  console.log('\n-- the demo upright, the stranger\'s game --');
  const d = await open({ profile: 'phone_portrait', fog: true });
  const fr = d.fr, pg = d.page, errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    for (let i = 0; i < 240; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!window.TOWN_MIX && !!TOWN_MIX.data && typeof ctBases === 'function' && !!ctBases() && !!window.BohemiaRainRaft && !!BohemiaRainRaft.data && !!window.BohemiaHisMap)) break; await pg.waitForTimeout(500); }
    /* ---- P1 THE THUMB ---- */
    const towns = await fr.evaluate(() => { const A = townMixAll(), S = BohemiaHisMap.state().shops || {}; return Object.keys(A).filter(n => !S[n]).slice(0, 3); });
    for (const nm of towns) await fr.evaluate(async (nm) => { try { loopClose(); } catch (e) {} const b = ctBases()[nm]; loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) });
      for (let i = 0; i < 60; i++) { await new Promise(r => setTimeout(r, 250)); if (BohemiaHisMap.state().shops[nm]) break; } loopClose(); }, nm);
    await pg.waitForTimeout(800);
    const thumb = await fr.evaluate(async (names) => { const out = {}, sl = ms => new Promise(r => setTimeout(r, ms));
      for (const nm of names) { const b = ctBases()[nm]; city.x = b.x | 0; city.y = (b.y | 0) + 2; CITY_GLIDE.tx = null; camHold(); render(); await sl(400); render();
        const o = out[nm] = { tap: 0, hold: 0, old: 0, ground: 0, menu: [], other: {} }, menuAt = [];
        const ask = (x, y) => { let c = null; try { c = CBcellAt(x, y); } catch (e) {} if (!c) return;
          const t = BohemiaHisMap.townUnder({ x, y }), s = t ? BohemiaHisMap.shopsAt(c[0], c[1], t) : BohemiaHisMap.shopsAt(c[0], c[1]);
          if (t === nm && s && s.name === nm) o.hold++; else { const k = t || 'nothing'; o.other[k] = (o.other[k] || 0) + 1; }
          const s0 = BohemiaHisMap.shopsAt(c[0], c[1]); if (s0 && s0.name === nm) o.old++;   /* PLANTED: the old block-distance */
          if (menuAt.length < 5 && (menuAt.length === 0 || Math.abs(menuAt[menuAt.length - 1][0] - x) + Math.abs(menuAt[menuAt.length - 1][1] - y) > 20)) menuAt.push([x, y, c]); };
        for (const h of MAP_TOWN_HIT) { if (h.name !== nm) continue;
          for (const R of [h.plate, h.bld]) { if (!R) continue; for (let y = R.y + 2; y < R.y + R.h - 1; y += 4) for (let x = R.x + 2; x < R.x + R.w - 1; x += 4) {
            let w = null; try { w = mapTapWhich(x, y); } catch (e) {} if (!w || w.what !== 'town' || w.name !== nm) continue; o.tap++; ask(x, y); } } }
        /* its painted ground: where the tap's second answer (townAtDoor on the block) calls it */
        const p0 = iso(b.x, b.y, Math.round(CVW / 2 - (city.x - city.y) * TW / 2 + panX), Math.round(CVH / 2 - (city.x + city.y) * TH / 2 + panY));   /* CBcellAt's own camera */
        for (let y = p0.sy - 80; y < p0.sy + 80; y += 6) for (let x = p0.sx - 120; x < p0.sx + 120; x += 6) { let w = null; try { w = mapTapWhich(x, y); } catch (e) {} if (w) continue;
          let c = null; try { c = CBcellAt(x, y); } catch (e) {} if (!c) continue; const t = townAtDoor(c[0], c[1], true); if (!t || t.name !== nm) continue; o.tap++; o.ground++; ask(x, y); }
        for (const m of menuAt) { BohemiaHisMap.menu(m[2], 200, 300, BohemiaHisMap.townUnder({ x: m[0], y: m[1] })); const el = document.querySelector('#hismapmenu [data-k="shops"]'); o.menu.push(el ? el.textContent : null); BohemiaHisMap.close(); }
        o.pct = o.tap ? Math.round(100 * o.hold / o.tap) : null; o.oldPct = o.tap ? Math.round(100 * o.old / o.tap) : null; }
      return out; }, towns);
    const T = Object.keys(thumb).map(n => thumb[n]);
    ok('P1 THE THUMB: at every point a tap calls the town, a held finger says its shops: ' + Object.keys(thumb).map(n => n + ' ' + thumb[n].hold + '/' + thumb[n].tap + ' (' + thumb[n].ground + ' on its ground; the menu: ' + JSON.stringify(thumb[n].menu.slice(0, 2)) + ')').join(', '),
       towns.length === 3 && T.every(o => o.tap >= 10 && o.hold === o.tap && o.menu.length >= 3 && o.menu.every(l => l && l.indexOf(Object.keys(thumb).find(k => thumb[k] === o).toUpperCase()) === 0)), JSON.stringify(T.map(o => o.other)));
    const oldSum = T.reduce((a, o) => a + o.old, 0), tapSum = T.reduce((a, o) => a + o.tap, 0);
    ok('P1 PLANTED: the old block-distance asked at the same points says the shops ' + oldSum + ' of ' + tapSum + ' (' + Object.keys(thumb).map(n => n + ' ' + thumb[n].oldPct + '%').join(', ') + '; EYES 3 measured 75 / 84 / 100)', oldSum < tapSum);

    /* ---- P2 SHUT ---- */
    const shut = await fr.evaluate(async () => { const A = townMixAll(), RL = ['smith', 'armourer', 'bar', 'barber', 'clinic'];
      const nm = Object.keys(A).filter(n => A[n].tier !== 'camp').sort((a, b) => A[a].open.length - A[b].open.length)[0], b = ctBases()[nm];
      try { loopClose(); } catch (e) {} loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); const W = LOOP.frame.contentWindow;
      for (let i = 0; i < 80; i++) { await new Promise(r => setTimeout(r, 250)); if (W.__TOWN_MIX_HERE && W.__TOWN_MIX_HERE.place === nm && W.BohemiaSettlement && Object.keys(W.BohemiaSettlement.shut()).length) break; }
      await new Promise(r => setTimeout(r, 1200));
      const BS = W.BohemiaSettlement, C = W.document.getElementById('cv'), c = C.getContext('2d');
      BS.still(true); BS.drawMs(1); const H = W.__TOWN_MIX_HERE || {}, SH = BS.shut();
      const dpr = C.width / C.getBoundingClientRect().width || 1;   /* the screen draws in CSS pixels at the glass's ratio */
      const count = (r, f) => { const x = Math.max(0, Math.round(r[0] * dpr)), y = Math.max(0, Math.round(r[1] * dpr)), w = Math.min(C.width - x, Math.round(r[2] * dpr)), h = Math.min(C.height - y, Math.round(r[3] * dpr)); if (w < 2 || h < 2) return { n: 0, of: 0 };
        const D = c.getImageData(x, y, w, h).data; let n = 0; for (let i = 0; i < D.length; i += 4) if (f(D[i], D[i + 1], D[i + 2])) n++; return { n, of: w * h }; };
      const plank = (r, g, b) => Math.abs(r - 107) < 22 && Math.abs(g - 82) < 22 && Math.abs(b - 54) < 22 && r - b > 35;
      const steel = (r, g, b) => Math.max(r, g, b) - Math.min(r, g, b) < 18 && r > 35;
      const red = (r, g, b) => r > 110 && g < 70 && b < 70 && r - g > 60;
      /* RE-AIMED by WORLD 29 12/6 (VAMILY rule 545, 'every shop is where it looks like it is'): a shut shop over an OPEN one's door (a
         fortress's barber over its gun shop) has no shutter of its own; its board upstairs wears the red X (s.sign, when COOK's signs
         record has it) and the open shop's door stays open */
      const rows = Object.keys(SH).map(k => { const s = SH[k];
        if (s.upstairs) { const rd3 = s.sign ? count(s.sign, red) : { n: 0, of: 1 }; return { k, upstairs: s.upstairs, sign: !!s.sign, red: +(rd3.n / rd3.of).toFixed(3) }; }
        const st = count(s.at, steel), pk = count(s.at, plank), rd2 = count(s.sign, red);
        return { k, icon: s.icon, steel: +(st.n / st.of).toFixed(2), plank: +(pk.n / pk.of).toFixed(3), red: +(rd2.n / rd2.of).toFixed(3) }; });
      /* PLANTED: the planks drawn on the first shut box, read by the same counter */
      let planted = null; const k0 = Object.keys(SH).filter(k => !SH[k].upstairs)[0];
      if (k0) { const a = SH[k0].at; c.save(); BS.planks({ x: a[0] - a[2] * .1, y: a[1] - a[3], w: a[2] * 1.2, h: a[3] * 2 }); c.restore(); const pk = count(a, plank); planted = +(pk.n / pk.of).toFixed(3); BS.drawMs(1); }
      BS.still(false); try { loopClose(); } catch (e) {}
      return { nm, boarded: (H.boarded || []).slice().sort(), shut: Object.keys(SH).sort(), rows, planted, rolled: A[nm].open }; });
    const want = { smith: 'w_rifle', armourer: 'b_armourer', clinic: 's_meds', bar: 'w_bottles', barber: 'scissors', arms: 'w_shotgun' };
    ok('P2 SHUT: ' + shut.nm + ' (rolled ' + shut.rolled.join('+') + ') stands ' + shut.shut.join(', ') + ' shut: ' + shut.rows.map(r => r.upstairs ? r.k + ' (over the open ' + r.upstairs + ', no shutter; its board ' + (r.sign ? 'red X ' + r.red : 'not in the signs record') + ')' : r.k + ' (' + r.icon + ', steel ' + r.steel + ', planks ' + r.plank + ', red X ' + r.red + ')').join('; '),
       shut.shut.length >= 2 && shut.shut.join() === shut.boarded.join() && shut.rows.every(r => r.upstairs ? (!r.sign || r.red > 0.03) : (r.icon === want[r.k] && r.steel > 0.45 && r.plank < 0.02 && r.red > 0.03)));
    ok('P2 PLANTED: the planks drawn over the same shutter read as planks to the same counter (' + shut.planted + ' of its pixels)', shut.planted != null && shut.planted > 0.05);

    /* ---- P3 THE WATER ---- */
    const wet = await fr.evaluate(async () => { const sl = ms => new Promise(r => setTimeout(r, ms)); try { loopClose(); } catch (e) {}
      const Wt = BohemiaWeather, nf = Wt.nextFlow(BOH_ONE_SEED() >>> 0, 1, 0, 60); DAY.day = nf.day; DAY.min = Math.round((nf.t + 0.01) * 1440); daySync(); await sl(600);
      const cv = document.getElementById('cv'), x2 = cv.getContext('2d'), sc = cv.width / cv.getBoundingClientRect().width;
      /* the flood's own pixels: the same frame with the flood drawn and not (the raft, his men and the rest the same), counted round the raft */
      const grab = (hb) => { const pad = TW * 1.6, x = Math.max(0, Math.round((hb.x - pad) * sc)), y = Math.max(0, Math.round((hb.y - pad * 0.3) * sc)), w = Math.min(cv.width - x, Math.round((hb.w + pad * 2) * sc)), h = Math.min(cv.height - y, Math.round((hb.h + pad * 1.3) * sc));
        return x2.getImageData(x, y, w, h).data; };
      /* changed AND brown in the first: the fog's static changes every frame but it is grey, the flood is brown (its edge, its water) */
      /* and STILL without it: a pixel that moves between two frames without the flood (a walker, the beat) is not counted */
      const dd = (A, B, i) => Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2]);
      const diff = (A, B, C) => { let n = 0; for (let i = 0; i < A.length; i += 4) if (dd(A, B, i) > 36 && dd(B, C, i) <= 12 && A[i] - A[i + 2] > 14 && A[i] >= A[i + 1]) n++; return n; };
      const out = [], stops = BohemiaRainRaft.stops().filter(s => s.kind === 'raft');
      for (const st of stops) for (const z of [1, 2.6]) {
        city.x = st.land[0]; city.y = st.land[1]; CITY_GLIDE.tx = null; setZoomAt(z); camHold(); render(); await sl(700);
        BohemiaRainRaft.on = true; BohemiaRainRaft.flood = true; render(); const drew = Object.assign({}, BohemiaRainRaft.drew), hb = (BohemiaRainRaft.hits.find(q => q.s === st) || {}).box || null;
        if (!hb) { out.push({ stop: st.name, open: st.open, z, landWater: drew.landWater, flood: drew.flood, water: drew.water, wet: null, noise: null, plantedFlood: null }); continue; }
        const pn = performance.now, t0 = pn.call(performance); performance.now = () => t0;   /* the page's clock held for the four frames: the beat, the walkers and the rain stand still, only the flood changes */
        let A, B, C, D, plDrew; try { render(); A = grab(hb); BohemiaRainRaft.flood = false; render(); B = grab(hb); plDrew = Object.assign({}, BohemiaRainRaft.drew); render(); C = grab(hb); render(); D = grab(hb); } finally { performance.now = pn; BohemiaRainRaft.flood = true; } render();
        out.push({ stop: st.name, open: st.open, z, landWater: drew.landWater, flood: drew.flood, water: drew.water, wet: diff(A, B, C), noise: diff(D, B, C), plantedFlood: plDrew.flood, px: A.length / 4 }); }
      setZoomAt(1); return { flow: BohemiaRainRaft.flow(), out }; });
    const L = wet.out, seen = L.filter(r => r.wet != null);
    ok('P3 THE WATER: the first rain (flow ' + wet.flow + '), ' + L.length / 2 + ' landings, each at the map\'s own zoom and at 2.6: ' + L.map(r => r.stop + (r.open ? ' (open)' : ' (under a street)') + ' z' + r.z + ' water ' + r.landWater + ', flood ' + r.flood + ' blocks, ' + r.wet + ' pixels round the raft turned to water').join('; '),
       wet.flow > 0 && L.length >= 4 && seen.length === L.length && L.every(r => r.landWater >= 1 && r.flood >= 3 && r.wet >= (r.z > 1 ? 1500 : 100)) && L.filter(r => r.z === 1).reduce((a, r) => a + r.wet, 0) >= 1500);   /* at the map's own zoom a raft and his men stand over most of it, and a fortress's towers over some: something at every landing, a block's worth over all */
    ok('P3 PLANTED: the flood off (the way it was), the same count between two frames without it: ' + L.map(r => r.noise).join(', ') + ' pixels round the raft, no flood drawn (' + L.map(r => r.plantedFlood).join(',') + '); the old open-channel count at these landings: ' + L.map(r => r.water).join(','),
       L.every(r => r.plantedFlood === 0 && r.noise < r.wet / 3 + 50));
    ok('P4 nothing threw', !errs.length, errs.slice(0, 2).join(' | '));
  } finally { await d.close(); }
}

(async () => {
  statics();
  if (process.argv[2] !== 'static') { try { await pageRun(); } catch (e) { ok('the page ran', false, String(e.stack || e.message).slice(0, 400)); } }
  console.log('\nTHE TOWNS READ TRUE: ' + (fail ? 'RED' : 'GREEN') + '  ' + pass + '/' + fail);
  process.exit(fail ? 1 : 0);
})();
