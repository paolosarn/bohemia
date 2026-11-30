#!/usr/bin/env node
/* THE TIME OF NIGHT (WORLD 19, 11/30/26; WORLD 17's NEXT: 'lit at dusk, most houses dark past one in the morning, the gangs' blocks and
   the Strip on all night, the fires last longest'; VAMILY rules 485(a), 482(b), 480(c) never choppy, 495 one owning module).
   The map's one lights picture keeps the hour: engine/bohemia_district_look.js rolls a home's hours (vbDistrictHours), the painter
   lists its light texels (vbDistrictHomes), and the page edits the one picture in place a few hundred runs a frame (nightApply). No
   repaint, no second lights layer (23 MB at 2,400 texels a side).
     STATIC (node)
     T1 a lamp home: on through the first hour of dark, half in bed by about half past ten, at least eight in ten dark by one, a few up
        all night, a few early risers before six
     T2 a gang's own block (a faction's own wire) keeps late hours: most still lit at one, a third to two thirds at three
     T3 a fire: lit by 18:40, banked low by one (none at full flame), the coals glowing till dawn in most, some stoked from 04:30
     T4 one roll a home, the same in every picture; every packed time in order (on < bank < off < wake); the seed changes the rolls
     T5 the store: runs clipped to a crop; a jump of hours applied a budget at a time ends exactly where the bytes laid at once end
        (PLANTED: an apply that skips the budget's leftovers is red); no call does more runs than its budget
     T6 the page: the hours and the homes go to the painter's worker as source, the painter calls each once, no copy of the hours on the
        page, both lights draws (the whole painting and the close tiles) keep the hour, nothing new the size of the painting
     T7 a gang's block (PLANTED grids): a house on a faction's own circuit is the gang's; one on a neighbourhood's wire under a faction's
        ground carries the mark and keeps ordinary hours
     ON THE PAGE (the demo, a phone upright)
     P1 the real valley: the homes, their runs and the store's bytes; the hours on the real homes at 19:30, 01:00, 03:00
     P2 the Strip, the lamps and the towers on all night: every lit texel that is not a home's is the same at 19:30 and 03:00, and
        every home's texel is lit, low or clear as its hour says
     P3 a close tile made at three in the morning is made with the hour already in it
     P4 a jump from 19:30 to 03:00 is carried a budget a frame, each frame's share cheap, and nothing threw
     P5 (11/30, measured) one roll a house at every zoom: a close tile painted at the far painting's scale matches the far painting texel for
        texel (its lights and its day), so a fire, a tarp or a dark window stays on the same house when he pinches in; PLANTED: the tile
        rolling on its own corner (the old way) is red
   Run: node gates/the_time_of_night_gate.js [static] */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 400) + ']' : '')); };
global.vbHash = function (x, y, s) { let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 2246822519)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const D = require(path.join(ROOT, 'engine', 'bohemia_district_look.js'));
const at = (h) => D.nightStep(h * 60);

function share(kind, mk, h, sd) { const c = [0, 0, 0]; for (let i = 0; i < 12000; i++) c[D.want(D.hours(kind, mk, i % 240, (i / 240) | 0, sd || 1234), at(h))]++; return c.map(x => x / 12000); }
function statics() {
  console.log('\n-- static --');
  const L = h => share(1, 0, h), lamp = { e: L(18.3), on: L(19.4), half: L(22.5), one: L(25), all: L(29.9), wake: L(29.6), pre: L(28.5) };
  ok('T1 a lamp home: ' + Math.round(lamp.e[1] * 100) + '% lit at 18:20, ' + Math.round(lamp.on[1] * 100) + '% by 19:24; ' + Math.round(lamp.half[0] * 100) + '% in bed at 22:30, ' + Math.round(lamp.one[0] * 100) + '% at one; ' +
     Math.round(lamp.pre[1] * 100) + '% up at 04:30, ' + Math.round(lamp.wake[1] * 100) + '% at 05:36 (the early risers)',
     lamp.e[1] > 0.1 && lamp.e[1] < 0.6 && lamp.on[1] === 1 && lamp.half[0] > 0.3 && lamp.half[0] < 0.65 && lamp.one[0] >= 0.8 && lamp.pre[1] > 0.02 && lamp.pre[1] < 0.12 && lamp.wake[1] > lamp.pre[1]);
  const G = h => share(1, 3, h), gang = { one: G(25), three: G(27) };
  ok('T2 a gang\'s own block keeps late hours: ' + Math.round(gang.one[1] * 100) + '% lit at one (an ordinary street ' + Math.round(lamp.one[1] * 100) + '%), ' + Math.round(gang.three[1] * 100) + '% at three',
     gang.one[1] >= 0.7 && gang.three[1] >= 0.3 && gang.three[1] <= 0.7 && gang.one[1] > lamp.one[1] * 3);
  const F = h => share(2, 0, h), fire = { lit: F(18.7), one: F(25), five: F(29), dawn: F(29.9) };
  ok('T3 a fire: ' + Math.round(fire.lit[1] * 100) + '% lit by 18:42; at one ' + Math.round(fire.one[1] * 100) + '% at full flame, ' + Math.round(fire.one[2] * 100) + '% banked; at five ' + Math.round((fire.five[1] + fire.five[2]) * 100) + '% still glowing; at 05:54 ' +
     Math.round(fire.dawn[1] * 100) + '% stoked up (the lamps at five: ' + Math.round(L(29)[1] * 100) + '% lit)',
     fire.lit[1] === 1 && fire.one[1] <= 0.03 && fire.one[2] >= 0.9 && fire.five[1] + fire.five[2] >= 0.5 && fire.dawn[1] >= 0.15 && fire.five[1] + fire.five[2] > L(29)[1] * 3);
  let order = true, same = true, diff = 0;
  for (let i = 0; i < 6000; i++) { for (const k of [1, 2]) for (const mk of [0, 2]) { const s = D.hours(k, mk, i % 90, (i / 90) | 0, 77), on = s & 255, bank = (s >>> 8) & 255, off = (s >>> 16) & 255, wake = (s >>> 24) & 255;
      if ((bank !== 255 && bank <= on) || (off !== 255 && (off <= on || (bank !== 255 && off <= bank))) || (wake !== 255 && (off === 255 ? (bank === 255 || wake <= bank) : wake <= off))) order = false;
      if (D.hours(k, mk, i % 90, (i / 90) | 0, 77) !== s) same = false; if (D.hours(k, mk, i % 90, (i / 90) | 0, 78) !== s) diff++; } }
  ok('T4 one roll a home, the same every time; on < bank < off < wake in every packed time; another seed rolls ' + Math.round(diff / 240) + '% of homes differently', order && same && diff > 24000 * 0.8);
  /* T5: a planted picture: 3 homes, a lights byte picture 10 x 6 */
  const P = 10, Lb = new Uint8ClampedArray(P * 6 * 4); const put = (x, y, c) => { const o = (y * P + x) * 4; Lb[o] = c[0]; Lb[o + 1] = c[1]; Lb[o + 2] = c[2]; Lb[o + 3] = c[3]; };
  const A = [200, 180, 90, 255], B = [210, 120, 50, 225];
  const ti = [], tk = [], ts = [];
  const home = (key, s, cells) => { for (const [x, y, c] of cells) { put(x, y, c); ti.push(y * P + x); tk.push(key); ts.push(s); } };
  const sLamp = D.hours(1, 0, 3, 3, 9), sFire = D.hours(2, 0, 4, 9, 9), sGang = D.hours(1, 5, 1, 1, 9);
  home(1, sLamp, [[1, 1, A], [2, 1, A], [3, 1, A], [3, 2, A]]); home(2, sFire, [[6, 2, B], [7, 2, B], [8, 2, A], [0, 4, B]]); home(3, sGang, [[5, 5, A], [6, 5, A], [9, 5, A]]);
  const H = D.homes(ti, tk, ts, P, Lb);
  ok('T5 the painter\'s list: 3 homes, ' + H.ri.length + ' runs (a run is one row, one colour, side by side)', H.n === 3 && H.ri.length === 7 && H.rl.reduce((a, b) => a + b, 0) === 11);
  const crop = D.nightStore(Lb, P, H, [2, 1, 6, 4]);
  let inC = true; for (let r = 0; r < crop.runs; r++) if (crop.rx[r] + crop.rw[r] > 6 || crop.ry[r] >= 4) inC = false;
  ok('T5 a crop keeps only its own texels (' + crop.runs + ' runs, every one inside; a run across its edge cut at it)', inC && crop.runs === 3 && crop.rw[0] === 2 && crop.rx[0] === 0);
  /* a fake picture the apply writes into */
  const fake = (bytes, w) => { let fs2 = ''; return { set fillStyle(v) { fs2 = v; }, get fillStyle() { return fs2; },
    clearRect(x, y, ww) { for (let i = 0; i < ww; i++) bytes[(y * w + x + i) * 4 + 3] = 0; },
    fillRect(x, y, ww) { const m = /rgba\((\d+),(\d+),(\d+),([\d.]+)\)/.exec(fs2); for (let i = 0; i < ww; i++) { const o = (y * w + x + i) * 4; bytes[o] = +m[1]; bytes[o + 1] = +m[2]; bytes[o + 2] = +m[3]; bytes[o + 3] = Math.round(+m[4] * 255); } } }; };
  const B1 = new Uint8ClampedArray(Lb), S1 = D.nightStore(Lb, P, H, null), cx = fake(B1, P);
  let over = false;
  for (const h of [18.4, 27, 22, 26.5, 19, 27.3]) { const nm = at(h); for (let f = 0; f < 50; f++) { const n = D.nightApply(S1, cx, nm, 2); if (n > 2 + 3) over = true; } }   /* a home's runs finish together: at most the budget plus one home */
  const B2 = new Uint8ClampedArray(Lb), S2 = D.nightStore(Lb, P, H, null); D.nightBytes(S2, B2, at(27.3));
  let eq = true; for (let i = 3; i < B1.length; i += 4) if (Math.abs(B1[i] - B2[i]) > 1) eq = false;
  for (let h = 0; h < 3; h++) if (S1.st[h] !== S2.st[h]) eq = false;
  /* PLANTED: an apply that drops the homes it had no budget for this frame */
  const B3 = new Uint8ClampedArray(Lb), S3 = D.nightStore(Lb, P, H, null), c3 = fake(B3, P);
  D.nightApply(S3, c3, at(27.3), 1); S3.pend.length = S3.pi; D.nightApply(S3, c3, at(27.3), 1);
  let eq3 = true; for (let i = 3; i < B3.length; i += 4) if (Math.abs(B3[i] - B2[i]) > 1) eq3 = false;
  ok('T5 a jump of hours carried two runs a frame ends where the bytes laid at once end (' + S1.st.join('') + ' = ' + S2.st.join('') + '); no frame over its budget; PLANTED: dropping the leftovers is red',
     eq && !over && !eq3);
  /* T7 PLANTED grids: row 1 a street, its west half the Reds' own lit circuit, its east half a neighbourhood's lit wire under the Church */
  const pal = D.palette(['Church', 'Reds'], n => n === 'Reds' ? '#b03a2e' : '#d9cfa0'), N7 = 4;
  const cell7 = (x, y) => y === 1 ? (x < 2 ? { id: 1, live: true, faction: 'Reds' } : { id: 2, live: true, faction: null, ground: 'Church' }) : { id: -1, live: false };
  const G7 = D.grids(pal, N7, cell7, (x, y) => y === 1), k7 = (x, y) => y * N7 + x;
  ok('T7 a gang\'s own block: a house on the Reds\' own circuit is theirs (own ' + G7.own[k7(0, 0)] + '), one on a neighbourhood\'s wire under the Church carries the Church\'s mark (' + G7.turf[k7(3, 2)] + ') but is not a gang\'s block (own ' + G7.own[k7(3, 2)] + ')',
     G7.own[k7(0, 0)] === 1 && G7.own[k7(1, 2)] === 1 && G7.turf[k7(3, 2)] === 1 && G7.own[k7(3, 2)] === 0 && G7.own[k7(3, 0)] === 0);
  const page = fs.readFileSync(path.join(ROOT, 'slices', 'BOHEMIA_CITY_WORLD.html'), 'utf8');
  const worker =D.WORKER.indexOf(D.hours) >= 0 && D.WORKER.indexOf(D.homes) >= 0 && /BohemiaDistrictLook\.WORKER/.test(page);
  const calls = (page.match(/DLH\(hk, hmk/g) || []).length === 1 && (page.match(/DLHM\(HTI, HTK, HTS, P, lights\)/g) || []).length === 1;
  const noCopy = !/function vbDistrictHours|function hoursWant|function nightApply/.test(page);
  const draws = /if \(VBC\.homes\) vbNightApply\(VBC\.homes, VBC\.lights\)/.test(page) && /if \(lights && T\.lights && T\.night\) vbNightApply\(T\.night, T\.lights\)/.test(page) && /nightBytes\(T\.night, T\.lraw/.test(page) && /nightBytes\(VBC\.homes, r\.lights/.test(page);
  const noLayer = !/VBC\.(homeLights|lights2|nightLights)\s*=/.test(page);
  ok('T6 the page: the hours and the homes handed to the worker (' + worker + '), called once each (' + calls + '), no copy (' + noCopy + '), both lights draws keep the hour (' + draws + '), no second lights layer (' + noLayer + ')',
     worker && calls && noCopy && draws && noLayer);
}

async function pageRun() {
  const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  console.log('\n-- the demo upright --');
  const d = await open({ profile: 'phone_portrait', fog: false });
  const fr = d.fr, pg = d.page, errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!window.VBC && !!VBC.day && !!VBC.homes)) break; await pg.waitForTimeout(500); }
    const r = await fr.evaluate(() => {
      const L = BohemiaDistrictLook, S = VBC.homes, P = VBC.P; if (!S) return { none: true };
      const ctx = VBC.lights.getContext('2d'), out = { n: S.n, runs: S.runs, bytes: S.bytes, P };
      const mask = new Uint8Array(P * P); let homeTex = 0; for (let r = 0; r < S.runs; r++) for (let i = 0; i < S.rw[r]; i++) { mask[S.ry[r] * P + S.rx[r] + i] = 1; homeTex++; }
      out.homeTex = homeTex; out.counts = {}; for (const h of [19.5, 25, 27]) out.counts[h] = L.nightCount(S, L.nightStep(h * 60));
      const read = () => ctx.getImageData(0, 0, P, P).data;
      L.nightApply(S, ctx, L.nightStep(19.5 * 60), 1e9); const a = read();
      L.nightApply(S, ctx, L.nightStep(27 * 60), 1e9); const b = read();
      let other = 0, otherSame = 0, wrong = 0, lit = 0, low = 0, dark = 0;
      for (let k = 0; k < P * P; k++) { const o = k * 4 + 3; if (!mask[k]) { if (a[o] || b[o]) { other++; if (a[o] === b[o] && a[o - 1] === b[o - 1]) otherSame++; } } }
      for (let h = 0; h < S.n; h++) { const w = L.want(S.sch[h], L.nightStep(27 * 60)); for (let r = S.rs[h]; r < S.rs[h + 1]; r++) { const k = S.ry[r] * P + S.rx[r], o = k * 4 + 3, al = b[o], a0 = S.rc[r] & 255;
        if (w === 0) { dark++; if (al) wrong++; } else if (w === 1) { lit++; if (Math.abs(al - a0) > 2) wrong++; } else { low++; if (Math.abs(al - Math.round(a0 * L.LOW)) > 3) wrong++; } } }
      Object.assign(out, { other, otherSame, wrong, runsBy: [dark, lit, low] });
      return out; });
    if (r.none) { ok('P1 the painting carries its homes', false, 'VBC.homes is null'); return; }
    const c1 = r.counts[25], d1 = (c1[0] + c1[2]) / r.n;
    ok('P1 the real valley: ' + r.n + ' homes, ' + r.runs + ' runs, ' + r.homeTex + ' texels, the store ' + Math.round(r.bytes / 1024) + ' KB (the painting ' + r.P + ' a side); at 19:30 ' + r.counts[19.5].join('/') +
       ', at one ' + c1.join('/') + ' (' + Math.round(d1 * 100) + '% dark or banked), at three ' + r.counts[27].join('/') + ' (dark / lit / banked)',
       r.n > 300 && r.bytes < 1024 * 1024 && r.counts[19.5][1] === r.n && d1 >= 0.8 && r.counts[27][1] > 0);
    ok('P2 the Strip, the lamps and the towers on all night: ' + r.otherSame + ' of ' + r.other + ' lights that are not a home\'s the same at 19:30 and 03:00; every home\'s run as its hour says (' + r.wrong + ' wrong of ' + r.runsBy.join('/') + ' dark/lit/low runs)',
       r.other > 1000 && r.otherSame === r.other && r.wrong === 0);
    const t = await fr.evaluate(async () => {
      const L = BohemiaDistrictLook; try { loopClose(); } catch (e) {} try { travelStop(); } catch (e) {}
      T.min = 3 * 60; DAY.min = 3 * 60; setZoomAt(6, CVW / 2, CVH / 2); VBT.tiles.clear();
      for (let i = 0; i < 60; i++) { render(); await new Promise(r => setTimeout(r, 200)); if (!(VBT.fly | 0) && !VBT.queue.length && VBT.tiles.size > 2 && i > 5) break; }
      for (let i = 0; i < 4; i++) { render(); await new Promise(r => setTimeout(r, 100)); }
      let tiles = 0, withHomes = 0, made = 0, wrong = 0; const nm = L.nightStep(T.min);
      for (const T0 of VBT.tiles.values()) { tiles++; if (!T0.night) continue; withHomes++; if (!T0.lights) continue; made++;
        for (let h = 0; h < T0.night.n; h++) if (T0.night.st[h] !== L.want(T0.night.sch[h], nm)) wrong++; }
      return { tiles, withHomes, made, wrong, TW: Math.round(TW) }; });
    ok('P3 a close tile made at three in the morning has the hour in it: ' + t.made + ' tiles made (of ' + t.withHomes + ' with homes, ' + t.tiles + ' kept, a block ' + t.TW + ' px), ' + t.wrong + ' homes not at their hour',
       t.made > 0 && t.wrong === 0);
    const j = await fr.evaluate(async () => {
      const L = BohemiaDistrictLook; setZoomAt(1, CVW / 2, CVH / 2); T.min = 19.5 * 60; DAY.min = T.min;
      for (let i = 0; i < 8; i++) { render(); await new Promise(r => setTimeout(r, 60)); }
      L.nightApply(VBC.homes, VBC.lights.getContext('2d'), L.nightStep(T.min), 1e9);
      T.min = 3 * 60; DAY.min = T.min; const per = [], ms = []; let frames = 0;
      const apply0 = L.nightApply; L.nightApply = function (S, c, nm, b) { const a = performance.now(), n = apply0(S, c, nm, b); ms.push(performance.now() - a); per.push(n); return n; };
      try { for (; frames < 120; frames++) { render(); await new Promise(r => setTimeout(r, 16)); if (VBC.homes.pi >= VBC.homes.pend.length && VBC.homes.nm === L.nightStep(T.min)) break; } } finally { L.nightApply = apply0; }
      ms.sort((a, b) => a - b);
      return { frames, max: Math.max.apply(null, per.concat([0])), budget: VB_NIGHT.budget, worst: Math.round(ms[ms.length - 1] * 10) / 10, med: Math.round(ms[ms.length >> 1] * 10) / 10, left: VBC.homes.pend.length - VBC.homes.pi, TW: Math.round(TW) }; });
    const g = await fr.evaluate(() => {
      const G = vbDistrictGrids(), n = om.n, S = VB_CS; let best = null;
      for (let y = 4; y < n - 12; y += 2) for (let x = 4; x < n - 12; x += 2) { let c = 0; for (let dy = 2; dy < 10; dy++) for (let dx = 2; dx < 10; dx++) if (G.occ[(y + dy) * n + x + dx]) c++; if (!best || c > best.c) best = { x, y, c }; }
      const W = vbCityCore(vbCityInput()), cmp = (B) => { let lw = 0, both = 0, day = 0;
        for (let by = 2; by < 10; by++) for (let bx = 2; bx < 10; bx++) for (let fy = 0; fy < S; fy++) for (let fx = 0; fx < S; fx++) {
          const ob = ((by * S + fy) * B.P + bx * S + fx) * 4, ow = (((best.y + by + VB_CPAD) * S + fy) * W.P + (best.x + bx + VB_CPAD) * S + fx) * 4;
          const a = B.lights[ob + 3] > 0, b = W.lights[ow + 3] > 0; if (b) lw++; if (a && b) both++;
          if (Math.abs(B.day[ob] - W.day[ow]) + Math.abs(B.day[ob + 1] - W.day[ow + 1]) + Math.abs(B.day[ob + 2] - W.day[ow + 2]) > 12) day++; }
        return { lw, both, day }; };
      const t = cmp(vbCityCore(vbBoxInput(best.x, best.y, 12, S))), i0 = vbBoxInput(best.x, best.y, 12, S); i0.hashPad = 0;
      const p = cmp(vbCityCore(i0));   /* PLANTED: the tile rolling on its own corner, as it did before 11/30 */
      return { box: best, t, p }; });
    ok('P5 one roll a house at every zoom: the close tile painted at the far painting\'s scale over ' + g.box.c + ' lived-in blocks at ' + g.box.x + ',' + g.box.y + ' lights ' + g.t.both + ' of ' + g.t.lw +
       ' of the far painting\'s lit texels where it does, ' + g.t.day + ' day texels different; PLANTED (rolled on its own corner, the old way): ' + g.p.both + ' of ' + g.p.lw + ', ' + g.p.day + ' different',
       g.t.lw > 50 && g.t.both === g.t.lw && g.t.day === 0 && g.p.both < g.p.lw * 0.8 && g.p.day > 1000);
    ok('P4 a jump from 19:30 to 03:00 carried in ' + j.frames + ' frames at a block ' + j.TW + ' px, at most ' + j.max + ' runs a frame (budget ' + j.budget + '), ' + j.med + ' ms a frame typically, ' + j.worst + ' ms at worst; ' + j.left + ' left; nothing threw',
       j.left === 0 && j.max <= j.budget + 60 && j.worst < 12 && !errs.length, errs.slice(0, 2).join(' | '));
  } finally { await d.close(); }
}

(async () => {
  statics();
  if (process.argv[2] !== 'static') { try { await pageRun(); } catch (e) { ok('the page ran', false, String(e.stack || e.message).slice(0, 300)); } }
  console.log('\nTHE TIME OF NIGHT: ' + (fail ? 'RED' : 'GREEN') + '  ' + pass + '/' + fail);
  process.exit(fail ? 1 : 0);
})();
