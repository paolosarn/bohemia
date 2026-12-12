#!/usr/bin/env node
/* THE TOWNS READ TRUE (WORLD 22, 12/4/26; EYES 3's two fixes routed by the coordinator, ask rows 837 and 838, records/
   BOHEMIA_EYES_THREE_THE_AFTER_AGAIN_THE_TOWNS_AND_THE_WASH_12_02_26.md s2 and s3; rules 503(c), 243, 501, 495(a)).
   Three things a stranger read wrong, each fixed where its cause lived:
     THE HOLD ASKS WHAT THE TAP ASKS (slices/bohemia_his_map.js townUnder): his map's held finger asked 'within 3 blocks of the town's
       own block' while a tap calls the town anywhere on its plate, its building (standing over the blocks in front) or its painted
       ground; EYES 3: a hold said the shops at 75 / 84 / 100 of the points a tap called the town.
     A SHOP THE TOWN LACKS IS JUST A PLAIN BUILDING (RE-AIMED by WORLD 33 12/12, VAMILY rule 620; Paolo 12/12: 'all those fucked up
       floating garages and signs with red X's over them to let me know that shops are not available in the settlement... remove all of
       them from the game'). WORLD 22's steel shutter with its dead sign and red X (drawShut) and WORLD 29's sprayed X (shutX) are deleted;
       a shop the town did not roll keeps its building with its front off (WORLD 26's dark patches) and nothing drawn over it.
     THE STREET FLOODS AT THE LANDING (slices/bohemia_rain_raft.js flood): the water was painted only where the channel is open to the sky,
       and under the raft and his men; EYES 3: 0 blocks of water at either landing of K7QM9X at any zoom. Now every road block within two
       of a landing stands in the flood in the rain, wider than the raft.
   And the raftman's fare in words (ask row 838's card line): 'one battery', 'just you', and no choice he does not offer.
     STATIC (node)
     S1 the hold: held() hands the town under the finger (mapTapWhich, then townAtDoor) to the menu, which asks shopsAt and visitedAt for
        that town first; a town named answers only for itself
     S2 NO SHUTTER, NO RED X, ANYWHERE: no file the game loads (slices/, engine/) carries the old look's code (drawShut, shutPicture,
        shutX, the planks, the spray's red, the shut shop's tap); the town screen's shut loop draws the dark front and nothing else; a
        finger on it opens nothing (no shut branch in the tap); the map hands no 'nearest shop' for it; PLANTED: the old code in a string
     S3 the flood: every landing on the glass floods (open or under a street), from the road blocks within two, cut row by row by what
        stands in front, stepped on the beat
     S4 the fare in words: the module's own priceLine says 'one battery' for one, '{n} batteries' for more, 'just you' for a man alone, never
        '1 batteries'; the raftman offers no choice his card does not carry
     ON THE PAGE (the demo, a phone upright, the stranger's game: fog on)
     P1 THE THUMB: three towns walked into; at every point a tap calls each town (its plate and building, every 4 px, and its painted
        ground), the hold names that town and his map says its shops: 100 in 100; the menu itself, at five of them each; PLANTED: the old
        block-distance asked at the same points reads less
     P2 A PLAIN DARK BUILDING: three towns with shops missing (the fewest open), day and night, people and signs held off: inside every
        shut shop's building the glass is the town's own picture with that shop's dark front laid on, pixel for pixel (nothing drawn over
        it: no shutter, no sign), no new red, its front dark; every open shop's front is lit (the picture's, not its dark patch).
        PLANTED: the old shutter and red X drawn over the same building are caught; window.__DEAD_SIGNS_LIT (the front left lit) is
        caught; an open shop drawn dark is caught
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
  /* RE-AIMED 12/12 (WORLD 33, VAMILY rule 620): the shutter, its dead sign, the red X and the planks are gone from the game, not hidden */
  const OLD = /\b(drawShut|shutPicture|shutScissors|shutUpstairs|shutX|SHUT_ICON|SHUT_PIC|SHUT_IM|drawPlanks|__SHUT_AS_PLANKS|shutTap|shutLine|SHUT_SAY|__SHUT_TAPPED|townMixNear|NEAR_SHOP)\b|Math\.round\(158\s*\*\s*dim\)/;
  const files = [];
  const walk = d => { for (const f of fs.readdirSync(path.join(ROOT, d), { withFileTypes: true })) { const q = d + '/' + f.name;
    if (f.isDirectory()) { if (d === 'slices' || d === 'engine') walk(q); } else if (/\.(html|js)$/.test(f.name)) files.push(q); } };
  walk('slices'); walk('engine');
  const hits = files.filter(f => { const t = strip(rd(f)); return OLD.test(t); });
  const loop = /var CB = VAR\.closedBoxes \|\| \{\}, DS = Object\.keys\(CB\)\.length \? deadSignsHere\(\) : null, DK = \{\};\n  for\(var ck in CB\)\{ if\(DS\) deadSignDraw\(DS, ck, s\); DK\[ck\] = !!\(DS && DS\.e\.shops\[ck\]\); \}\n/.test(scr);
  const tl = body.slice(body.indexOf('function drawTraitLooks(s){'), body.indexOf('function drawTraitLooks(s){') + 2400), cbUses = (tl.match(/\bCB\b/g) || []).length;
  /* the screen's own finger on a shut shop (shutAt) is gone; THE BOSSES' map keeps a shutAt of its own for blocks, a different thing */
  const tap = !/\bshutAt\b/.test(body) && /var k = hitAt\(e\.clientX - r\.left, e\.clientY - r\.top\);/.test(body) && /var pe = tapPerson\(e\.clientX - r\.left, e\.clientY - r\.top, !!k\);/.test(body);
  const map = rd('slices/BOHEMIA_CITY_WORLD.html'), handsNear = /near: townMixNear/.test(map);
  const planted = OLD.test("function drawShut(c, s, k){ var P = shutPicture(k, W, H, pw, ph, !!view.night); }") && OLD.test("x.strokeStyle = 'rgba(' + Math.round(158*dim) + ',' + Math.round(30*dim)");
  ok('S2 no shutter and no red X anywhere: ' + files.length + ' files the game loads, the old look\'s code in ' + hits.length + (hits.length ? ' (' + hits.slice(0, 4).join(', ') + ')' : '') + '; the shut loop draws the dark front only (' + loop + ', CB read ' + cbUses + ' times); the tap has no shut branch (' + tap + '); the map hands no nearest shop (' + !handsNear + ')',
     files.length > 50 && hits.length === 0 && loop && cbUses === 3 && tap && !handsNear);
  ok('S2 PLANTED: the old shutter and its red X, written back as a string, are caught by the same scan', planted);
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

    /* ---- P2 A PLAIN DARK BUILDING (RE-AIMED by WORLD 33 12/12, VAMILY rule 620) ----
       Three towns with shops missing (the fewest open), day and night, walked into through the map's own door. People, signs and the
       doors' glow are held off so the measure sees the buildings: inside each shut shop's building the glass must be the town's own
       picture with that shop's dark front laid on (WORLD 26's patches) under the screen's vignette, pixel for pixel; nothing else is on
       it. A shop whose building never had a painted front has no patches and is held to the same: nothing over it. */
    const plain = async (nm, night) => fr.evaluate(async (a) => { const nm = a[0], night = a[1], sl = ms => new Promise(r => setTimeout(r, ms));
      try { loopClose(); } catch (e) {} const b = ctBases()[nm]; loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); const W = LOOP.frame.contentWindow;
      for (let i = 0; i < 80; i++) { await sl(250); if (W.__TOWN_MIX_HERE && W.__TOWN_MIX_HERE.place === nm && W.BohemiaSettlement && W.BohemiaSettlement.picIn()) break; }
      const BS = W.BohemiaSettlement, H = W.__TOWN_MIX_HERE || {}, shut = (H.boarded || []).slice().sort();
      W.postMessage({ type: 'BOHEMIA_CAMP_TIME', town: nm, night: night, hours: 0, day: 1, min: night ? 23 * 60 : 12 * 60 }, '*');   /* the town's light, as a rest in it turns it */
      for (let i = 0; i < 80; i++) { await sl(250); if (BS.night() === night && BS.picIn() && shut.length && shut.every(k => BS._front(k))) break; }
      await sl(600);
      const RB = W.BohemiaRigBodies, C = W.document.getElementById('cv'), c = C.getContext('2d'), dpr = C.width / C.getBoundingClientRect().width || 1;
      const out = { nm, night: BS.night(), shut, mix: (H.mix || []).slice(), rows: [], open: [] };
      try {
        BS.still(true); BS.walkers(false); BS.glow(false); BS.signs(false); W.BohemiaRigBodies = undefined;
        const dd = (A, B, i) => Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2]);
        const red = (A, i) => A[i] > 110 && A[i + 1] < 70 && A[i + 2] < 70 && A[i] - A[i + 1] > 60;
        const pics = {};
        let v, F, opens, CW, CH, RD, RL, RO, G0, mask, agree = 1;
        const each = (r, f) => { const x0 = Math.max(0, Math.floor(r[0] * dpr)), y0 = Math.max(0, Math.floor(r[1] * dpr)), x1 = Math.min(CW, Math.ceil((r[0] + r[2]) * dpr)), y1 = Math.min(CH, Math.ceil((r[1] + r[3]) * dpr));
          for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) f((y * CW + x) * 4); };
        /* one frame of the screen's own draw, read in the same breath (nothing else paints in between) */
        const grab = (after) => { BS.drawMs(1); if (after) after(); return c.getImageData(0, 0, CW, CH).data; };
        for (let t = 0; t < 16; t++) {   /* the town settles (its turn's glide, its light, its picture unpacked) before it is measured */
          BS.drawMs(1); v = BS._view(); CW = C.width; CH = C.height; F = {};
          shut.forEach(k => { F[k] = BS._front(k); }); opens = out.mix.filter(k => { const f = BS._front(k); return f && f.at.length; }); opens.forEach(k => { F[k] = BS._front(k); });
          if (shut.some(k => !F[k] || !F[k].box)) { out.err = 'no building for ' + shut.filter(k => !F[k] || !F[k].box).join(','); await sl(500); continue; } out.err = null;
          const url = F[shut[0]].pic; if (!pics[url]) pics[url] = await new Promise(res => { const im = new W.Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = url; });
          const pic = pics[url]; if (!pic) { out.err = 'the picture did not load: ' + url; return out; } out.pic = url;
          const mk = (dark) => { const R = W.document.createElement('canvas'); R.width = CW; R.height = CH; const x = R.getContext('2d');
            x.setTransform(dpr, 0, 0, dpr, 0, 0); x.imageSmoothingEnabled = false; x.fillStyle = '#1a140f'; x.fillRect(0, 0, v.W, v.H); x.drawImage(pic, v.ox, v.oy, v.pw * v.s, v.ph * v.s);
            dark.forEach(k => F[k].at.forEach(r => x.drawImage(F[k].im, r[4], r[5], r[6], r[7], r[0], r[1], r[2], r[3])));
            const g = x.createRadialGradient(v.W / 2, v.H / 2, 40, v.W / 2, v.H / 2, Math.max(v.W, v.H) * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.45)'); x.fillStyle = g; x.fillRect(0, 0, v.W, v.H);
            return x.getImageData(0, 0, CW, CH).data; };
          RD = mk(shut); G0 = grab();
          let n = 0, bad = 0; for (let i = 0; i < G0.length; i += 64) { n++; if (dd(G0, RD, i) > 60) bad++; } agree = bad / n;
          if (agree < 0.03) { RL = mk([]); RO = mk(shut.concat(opens)); break; } await sl(700); }
        out.settled = +agree.toFixed(4); out.darkRec = BS.dark();
        if (out.err) return out;
        if (!RL) { out.err = 'the town never settled: ' + out.settled + ' of the glass off its picture'; return out; }
        mask = new Uint8Array(CW * CH); shut.forEach(k => F[k].at.forEach(r => each(r, i => { mask[i >> 2] = 1; })));
        const glassBox = k => { const bx = F[k].box; return [v.ox + bx[0] * v.s, v.oy + bx[1] * v.s, (bx[2] - bx[0]) * v.s, (bx[3] - bx[1]) * v.s]; };
        const measure = (G) => {
          const rows = shut.map(k => { let n = 0, over = 0, nred = 0; each(glassBox(k), i => { n++; if (dd(G, RD, i) > 60) over++; if (red(G, i) && !red(RD, i)) nred++; });
            let moves = 0, dark = 0, lit = 0; const seen = new Set();
            F[k].at.forEach(r => each(r, i => { if (seen.has(i)) return; seen.add(i); if (dd(RL, RD, i) > 60) { moves++; if (dd(G, RD, i) <= 60) dark++; if (dd(G, RL, i) <= 60) lit++; } }));
            return { k, px: n, over: n ? +(over / n).toFixed(4) : null, red: nred, patches: F[k].at.length, moves, dark: moves ? +(dark / moves).toFixed(3) : null, lit: moves ? +(lit / moves).toFixed(3) : null }; });
          const open = opens.map(k => { let moves = 0, lit = 0; const seen = new Set();
            F[k].at.forEach(r => each(r, i => { if (seen.has(i) || mask[i >> 2]) return; seen.add(i); if (dd(RL, RO, i) > 60) { moves++; if (dd(G, RL, i) <= 60) lit++; } }));
            return { k, moves, lit: moves ? +(lit / moves).toFixed(3) : null }; });
          return { rows, open }; };
        const m0 = measure(G0); out.rows = m0.rows; out.open = m0.open;
        /* PLANTED 1: the old look drawn back over the widest shut building (its steel shutter, a man tall; its sign with the red X) */
        const k0 = shut.slice().sort((p, q) => F[q].box[2] - F[q].box[0] - (F[p].box[2] - F[p].box[0]))[0], gb = glassBox(k0);
        out.plantOld = measure(grab(() => { c.save(); c.setTransform(dpr, 0, 0, dpr, 0, 0);
          const sw = gb[2] * .6, sh = Math.min(gb[3] * .45, 60), sx = gb[0] + gb[2] / 2 - sw / 2, sy = gb[1] + gb[3] - sh - 2;
          c.fillStyle = 'rgb(116,118,116)'; c.fillRect(sx, sy, sw, sh); c.fillStyle = 'rgb(64,64,62)'; c.fillRect(sx, sy, sw, 4);
          for (let y = sy + 4; y < sy + sh; y += 4) { c.fillStyle = 'rgba(58,60,58,.55)'; c.fillRect(sx, y + 3, sw, 1); }
          const pw = Math.min(sw, 44), ph = pw * .8, px = gb[0] + gb[2] / 2 - pw / 2, py = sy - ph - 4; c.fillStyle = 'rgb(150,140,116)'; c.fillRect(px, py, pw, ph);
          c.strokeStyle = 'rgba(158,30,22,.85)'; c.lineWidth = Math.max(2, pw * .07); c.lineCap = 'round'; c.beginPath(); c.moveTo(px + pw * .14, py + ph * .14); c.lineTo(px + pw * .86, py + ph * .86); c.moveTo(px + pw * .86, py + ph * .14); c.lineTo(px + pw * .14, py + ph * .86); c.stroke(); c.restore(); })).rows.filter(r => r.k === k0)[0];
        /* PLANTED 2: the shut fronts left lit (window.__DEAD_SIGNS_LIT, the way WORLD 26 found them) */
        W.__DEAD_SIGNS_LIT = true; out.plantLit = measure(grab()).rows.filter(r => r.moves > 0); W.__DEAD_SIGNS_LIT = false;
        /* PLANTED 3: an open shop drawn dark */
        if (opens.length) { const o0 = opens[0]; out.plantOpen = measure(grab(() => { c.save(); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.imageSmoothingEnabled = false;
          F[o0].at.forEach(r => c.drawImage(F[o0].im, r[4], r[5], r[6], r[7], r[0], r[1], r[2], r[3])); c.restore(); })).open.filter(r => r.k === o0)[0]; }
      } finally { W.BohemiaRigBodies = RB; W.__DEAD_SIGNS_LIT = false; BS.still(false); BS.walkers(true); BS.glow(true); BS.signs(true); try { loopClose(); } catch (e) {} }
      return out; }, [nm, night]);
    const P2T = await fr.evaluate(() => { const A = townMixAll(); return Object.keys(A).filter(n => A[n].tier !== 'camp').sort((a, b) => A[a].open.length - A[b].open.length || (a < b ? -1 : 1)).slice(0, 3); });
    const V = []; for (const nm of P2T) for (const night of [false, true]) { const q = await plain(nm, night); q.want = night; V.push(q); }
    const say = q => q.nm + (q.night ? ' night' : ' day') + (q.err ? ' ' + q.err : ': ' + q.rows.map(r => r.k + ' (over ' + r.over + ', new red ' + r.red + (r.patches ? ', front dark ' + r.dark + ' of ' + r.moves + ' px' : ', no painted front') + ')').join(' ') + '; open ' + q.open.map(r => r.k + ' lit ' + r.lit).join(' ') + '; settled ' + q.settled);
    ok('P2 A PLAIN DARK BUILDING, nothing over it: ' + V.map(say).join(' | '),
       V.length === 6 && V.every(q => !q.err && q.night === q.want && q.shut.length >= 2 && q.rows.length === q.shut.length &&
         q.rows.every(r => r.px > 400 && r.over <= 0.01 && r.red <= 3 && (!r.patches || (r.moves > 20 && r.dark >= 0.97 && r.lit <= 0.05))) && q.rows.some(r => r.patches) &&
         q.open.every(r => r.moves < 20 || r.lit >= 0.95)) && V.some(q => q.open.some(r => r.moves >= 20)));
    ok('P2 PLANTED (the old look): the steel shutter and the red X drawn back over one shut building are caught: ' + V.map(q => q.nm + (q.night ? ' night ' : ' day ') + (q.plantOld ? q.plantOld.k + ' over ' + q.plantOld.over + ', new red ' + q.plantOld.red : '?')).join(', '),
       V.every(q => q.plantOld && q.plantOld.over >= 0.05 && q.plantOld.red >= 30));
    ok('P2 PLANTED (the front left lit): window.__DEAD_SIGNS_LIT is caught, the shut fronts read lit: ' + V.map(q => q.nm + (q.night ? ' night ' : ' day ') + (q.plantLit || []).map(r => r.k + ' dark ' + r.dark).join(' ')).join(', '),
       V.every(q => q.plantLit && q.plantLit.length && q.plantLit.every(r => r.dark <= 0.5 && r.over > 0)));
    ok('P2 PLANTED (an open shop drawn dark): its front no longer reads lit: ' + V.map(q => q.nm + (q.night ? ' night ' : ' day ') + (q.plantOpen ? q.plantOpen.k + ' lit ' + q.plantOpen.lit + ' of ' + q.plantOpen.moves + ' px' : 'none')).join(', '),
       V.filter(q => q.plantOpen && q.plantOpen.moves >= 20).length >= 3 && V.every(q => !q.plantOpen || q.plantOpen.moves < 20 || q.plantOpen.lit <= 0.5));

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
