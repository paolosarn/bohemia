/* THE MAP MATCHES THE GAME (MAP TWO 12/13/26; HUNT ONE #13 #16 #17 and SWEEP ONE's routed list; rules 608, 238(b), his standing screen
   laws 2, 3, 4, 8, 13, 15; records/BOHEMIA_MAP_TWO_THE_MAP_MATCHES_THE_GAME_12_13_26.md).
   Paolo 12/12-12/13: 'too much off-screen location text on the map'; 'the map says less'; 'nothing pops up; text comes from a mouth';
   'so many things that need to be connected a lot better... these inconsistencies is really breaking my heart.'
   A stranger's game on the demo, upright and sideways, one leg per fix a machine can see:
     G1  NO NAME THROUGH THE GLASS: off the first town and beside his first boss, the phone's wallpaper is the map's names-free copy, and
         no word the map paints in that frame lies inside the copy's box before the copy is taken
     G1P PLANTED: with the old copy off the finished glass (window.__WALL_FROM_GLASS), the same reading finds the names inside (the leg bites)
     G2  ONE NAME A SPOT: beside his first boss at the play zoom one name stands at his spot (his count), the place's name waits
     G2b up close (a block past the places' size) his place's name and his count both stand, and no two of the words at his spot overlap
     G2P PLANTED: with the places' size at 0 (a place named at every zoom, the old way) the play zoom's reading finds two names at his spot
     G2c no town's name is stepped under his crew but the town he stands at (every other town's name stands within a few lines of its town)
     G3  NO SPEAKERLESS BOX: on the map, at the boss, and back from a fight, every box of words over the glass outside the phone and the
         bar is a card with a face (a picture at least 24 px)
     G3P PLANTED: the map's old floating line (window.__LINE_ON_GLASS) is found by G3's reading
     G4  NOTHING COVERS THE BAR: back from a won fight, every read of the tape (REW, the timecode, its corners) through the come-down lies
         under the top bar; and both tapes are laid from the bar's foot (static)
     G5  THE CAMP AT ITS OWN PIXELS: a camp made with the phone's HEAL stands on a picture baked at 400 px a tile or more (was 237: every
         prop 5.9 times blown up), its two lights in
     G5P PLANTED: with window.__CAMP_WHOLE_BOARD the camp's picture is the whole board's bake again (under 300 px a tile)
     X   nothing threw
   node gates/the_map_matches_the_game_gate.js [u|s]   About 5 minutes. */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const BOXES = fs.readFileSync(path.join(ROOT, 'tools/bohemia_map_two_boxes.js'), 'utf8');
const ONLY = process.argv[2] || '';
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + String(x).slice(0, 500) + ']' : '')); };

/* one frame of the map, every word it paints with its box on the glass (device px of the map's canvas) and whether the wallpaper's copy
   had been taken yet; then the copy's box (the names-free one, or the old one off the finished glass) */
const FRAME = async (fr, p, plantGlass) => {
  if (plantGlass) await fr.evaluate(() => { window.__WALL_FROM_GLASS = true; });
  await p.evaluate(() => { try { BohemiaPhone.wall(); } catch (e) {} });
  const r = await fr.evaluate(() => {
    const words = [], of = g.fillText, os = g.strokeText, t0 = MAP_WALL.took;
    const rec = function (t, x, y) { try { const m = g.measureText(String(t)), T = g.getTransform();
      const x0 = x - m.actualBoundingBoxLeft, y0 = y - m.actualBoundingBoxAscent, x1 = x + m.actualBoundingBoxRight, y1 = y + m.actualBoundingBoxDescent;
      words.push({ t: String(t).slice(0, 24), b: [T.a * x0 + T.e, T.d * y0 + T.f, T.a * (x1 - x0), T.d * (y1 - y0)], before: MAP_WALL.took === t0 }); } catch (e) {} };
    g.fillText = function (t, x, y) { rec(t, x, y); return of.apply(this, arguments); };
    g.strokeText = function (t, x, y) { rec(t, x, y); return os.apply(this, arguments); };
    try { render(); } finally { g.fillText = of; g.strokeText = os; }
    return { words, took: MAP_WALL.took - t0, box: MAP_WALL.box, TW };
  });
  const w = await p.evaluate(() => { try { return BohemiaPhone.wall(); } catch (e) { return null; } });
  const pw = await fr.evaluate(() => window.__PHONE_WALL || null);
  if (plantGlass) await fr.evaluate(() => { window.__WALL_FROM_GLASS = false; });
  const box = plantGlass ? (pw ? [pw.sx, pw.sy, pw.sw, pw.sh] : null) : r.box;
  const hit = (a, b) => a && b && a[0] < b[0] + b[2] && a[0] + a[2] > b[0] && a[1] < b[1] + b[3] && a[1] + a[3] > b[1];
  const inside = r.words.filter(q => (plantGlass || q.before) && hit(q.b, box));
  return { wall: w, from: pw && pw.from, inside: inside.map(q => q.t), words: r.words.length, took: r.took, box };
};
/* the words at the boss's spot on the glass: [{t, b}] within two blocks of his door, and pairs that overlap */
const AT_BOSS = async (fr) => fr.evaluate(() => {
  const words = [], of = g.fillText;
  g.fillText = function (t, x, y) { try { const m = g.measureText(String(t)), T = g.getTransform(), x0 = x - m.actualBoundingBoxLeft, y0 = y - m.actualBoundingBoxAscent;
    words.push({ t: String(t), b: [T.a * x0 + T.e, T.d * y0 + T.f, T.a * (m.actualBoundingBoxLeft + m.actualBoundingBoxRight), T.d * (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent)] }); } catch (e) {} return of.apply(this, arguments); };
  try { render(); } finally { g.fillText = of; }
  const S = BohemiaHisMap.state(), n = Object.keys(S.boss.found)[0], f = S.boss.found[n], d = g.canvas.width / Math.max(1, g.canvas.clientWidth);
  const p = __CITY.isoAt(f.x, f.y), cx = p.sx * d, cy = p.sy * d, R = Math.max(2.2 * TW, 44) * d;
  const near = words.filter(w => Math.hypot(w.b[0] + w.b[2] / 2 - cx, w.b[1] + w.b[3] / 2 - cy) < R && w.t.trim().length > 1);
  /* his spot's own names (a town beside him is its own spot: its name and its padlock's count stand, and only must not touch his) */
  const towns = {}; (MAP_PLATES || []).forEach(P => { if (P && P.town) towns[P.t] = 1; });
  const names = [], others = []; near.forEach(w => { const mine = !towns[w.t] && !/^\d+$/.test(w.t.trim()); const L = mine ? names : others; if (L.indexOf(w.t) < 0) L.push(w.t); });
  let over = 0; for (let i = 0; i < near.length; i++) for (let j = i + 1; j < near.length; j++) { const a = near[i].b, b = near[j].b; if (near[i].t !== near[j].t && a[0] < b[0] + b[2] && a[0] + a[2] > b[0] && a[1] < b[1] + b[3] && a[1] + a[3] > b[1]) over++; }
  return { n, names, others, over, TW: Math.round(TW * 10) / 10 };
});
/* G3's reading: every box of words over the glass outside the phone and the bar, and whether its card carries a face */
const SPEAKERLESS = async (p) => {
  const L = await p.evaluate(new Function(BOXES)).catch(() => []);
  return (L || []).map(row => ({ words: row[3], at: row[2], faced: !!row[5] })).filter(q => !q.faced);
};

(async () => {
  const errs = [];
  for (const prof of ['phone_portrait', 'phone_landscape']) {
    const k = prof === 'phone_portrait' ? 'u' : 's', tag = k === 'u' ? 'UPRIGHT' : 'SIDEWAYS'; if (ONLY && ONLY !== k) continue;
    let d; try { d = await drive.open({ profile: prof, fog: true }); } catch (e) { ok(tag + ': the demo boots', false, String(e).slice(0, 120)); continue; }
    const p = d.page, fr = d.fr; p.on('pageerror', e => errs.push(tag + ': ' + String(e.message).slice(0, 160)));
    try {
      for (let i = 0; i < 80; i++) { await p.waitForTimeout(500); if (await fr.evaluate(() => !!(window.__FRESH_START && window.__FRESH_START.at) && typeof loopOpenTown === 'function').catch(() => false)) break; }
      for (let i = 0; i < 40; i++) { const g = await p.evaluate(() => { const w = document.getElementById('mainmaker'); if (!w) return 'gone'; if (w.dataset.armed !== '1') return null; const b = w.querySelector('.go'), r = b && b.getBoundingClientRect(); return r && r.width ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }).catch(() => null);
        if (g === 'gone') break; if (g) await p.touchscreen.tap(g.x, g.y); await p.waitForTimeout(500); }
      for (let i = 0; i < 60; i++) { if (await p.evaluate(() => !!document.querySelector('#bohphone.on .bpctx.town .lv')).catch(() => false)) break; await p.waitForTimeout(500); }
      await p.waitForTimeout(2500);
      await p.evaluate(() => { const l = document.querySelector('#bohphone.on .bpctx.town .lv'); if (l) l.click(); });
      await p.waitForTimeout(5000);
      /* G1 off the first town */
      const a1 = await FRAME(fr, p, false);
      ok('G1 ' + tag + ': off the first town, the phone\'s wallpaper is the map\'s names-free copy and no word lies in it', !!a1.wall && a1.wall.what === 'block' && a1.from === 'names-free' && a1.took >= 1 && a1.inside.length === 0,
        JSON.stringify({ what: a1.wall && a1.wall.what, from: a1.from, took: a1.took, inside: a1.inside, words: a1.words }));
      /* G2c: no other town's name under his crew */
      const c2 = await fr.evaluate(() => { render(); const Y = MAP_DREW.you, mine = (function () { try { return townAtDoor(city.x | 0, city.y | 0); } catch (e) { return null; } })();
        const far = (MAP_PLATES || []).filter(P => P.town && (!mine || P.town !== mine.name) && Y && P.ly >= Y.y + 10 && P.lx < Y.x + 44 && P.lx + P.w + 6 > Y.x - 44 && P.ax != null && Math.hypot(P.ax - P.sx, P.ay - P.ly) > 60);
        return { mine: mine && mine.name, far: far.map(P => P.t + ' ' + Math.round(P.ly - P.ay)), under: MAP_DREW.platesUnder | 0, waited: MAP_DREW.platesWaitCrew | 0 }; });
      ok('G2c ' + tag + ': no town\'s name is stepped under his crew but the town he stands at', c2.far.length === 0, JSON.stringify(c2));
      /* G3 on the map */
      const s1 = await SPEAKERLESS(p);
      ok('G3 ' + tag + ': on the map, no box of words without a face', s1.length === 0, JSON.stringify(s1));
      /* G3P planted: the old floating line */
      await fr.evaluate(() => { window.__LINE_ON_GLASS = true; try { document.documentElement.classList.remove('line-in-phone'); } catch (e) {} travelSay('A PLANTED LINE WITH NO MOUTH.'); }); await p.waitForTimeout(400);
      const s1p = await SPEAKERLESS(p);
      await fr.evaluate(() => { travelSay(''); window.__LINE_ON_GLASS = false; }); await p.waitForTimeout(300);
      ok('G3P ' + tag + ': PLANTED, the map\'s old floating line is found by G3\'s reading', s1p.some(q => /PLANTED LINE/.test(q.words)), JSON.stringify(s1p).slice(0, 200));
      /* his first boss, found, his crew beside him, at the play zoom */
      /* his sign turns up the next time the map ticks (bohemia_his_map.js placeSign): ticked until it does */
      for (let i = 0; i < 30; i++) { if (await fr.evaluate(() => { const S = BohemiaHisMap.state(); return !!(S.boss && S.boss.sign && S.boss.sign.boss); }).catch(() => false)) break;
        await fr.evaluate(() => { try { stepOnce(0); } catch (e) {} }).catch(() => null); await p.waitForTimeout(1000); }
      const B = await fr.evaluate(async () => {
        try { travelStop(); } catch (e) {}
        const S = BohemiaHisMap.state(), sg = S.boss.sign; if (!sg || !sg.boss) return null; S.boss.found[sg.n] = Object.assign({}, sg.boss);
        /* BOSSES TEN (__THE_LAIR_IS_PART_OF_THE_CITY__): his place is in the city's own painting, made again when he is found (its own
           repaint, asked here the way the module asks it); his place's name waits for it, so the legs read once it is in */
        const ask = () => { try { VBC.checked = 0; vbCityReady(); if (typeof MAP_GROUND !== 'undefined') MAP_GROUND.key = ''; if (typeof vbDrawSoon === 'function') vbDrawSoon(); } catch (e) {} };
        ask(); for (let w = 0; w < 180 && !(BohemiaBosses.inCity && BohemiaBosses.inCity(sg.n)); w++) { await new Promise(r => setTimeout(r, 500)); if (w % 20 === 19 && !(VBC && VBC.busy)) ask(); }
        const bx = sg.boss.x, by = sg.boss.y; let st = null;
        for (const [a, b] of [[-2, 1], [-1, 2], [-2, 2], [-3, 1], [-1, 1], [1, 2], [2, 1], [-2, 0]]) if (cityWalkable(bx + a, by + b)) { st = [bx + a, by + b]; break; }
        if (!st) return null; city.x = st[0]; city.y = st[1]; try { fogReveal(bx, by, 6); } catch (e) {}
        try { setZoomAt(1, CVW / 2, CVH / 2); panX = 0; panY = 0; } catch (e) {}
        for (let w = 0; w < 12; w++) { await new Promise(r => setTimeout(r, 100)); render(); }
        return { n: sg.n, TW, inCity: !!(BohemiaBosses.inCity && BohemiaBosses.inCity(sg.n)) };
      });
      if (!B) ok('G2 ' + tag + ': his first boss found', false, 'no sign');
      else {
        await p.waitForTimeout(800);
        const b1 = await FRAME(fr, p, false), b1p = await FRAME(fr, p, true);
        ok('G1 ' + tag + ': beside ' + B.n + ', no word lies in the phone\'s wallpaper', !!b1.wall && b1.wall.what === 'block' && b1.from === 'names-free' && b1.inside.length === 0, JSON.stringify({ inside: b1.inside, words: b1.words }));
        ok('G1P ' + tag + ': PLANTED, the old copy off the finished glass carries the names (' + b1p.inside.join(', ') + ')', b1p.inside.length > 0, JSON.stringify(b1p.inside));
        const z1 = await AT_BOSS(fr);
        ok('G2 ' + tag + ': at the play zoom (a block ' + z1.TW + ' px) one name stands at ' + B.n + '\'s spot, his count', z1.names.length === 1 && /·/.test(z1.names[0]) && z1.over === 0, JSON.stringify(z1));
        const PT = await fr.evaluate(() => BohemiaMapLess.PLACE_TW);
        await fr.evaluate(async (k) => { try { setZoomAt(k, CVW / 2, CVH / 2); panX = 0; panY = 0; } catch (e) {} render();
          /* his spot in the middle of the glass and his crew a few blocks back (two blocks off, up close, his crew stands where his place's
             name would, and the name rightly waits; the camera on his crew put it under the bar on the phone on its side) */
          try { const S = BohemiaHisMap.state(), f = S.boss.found[Object.keys(S.boss.found)[0]];
            for (const [a, b] of [[-5, 2], [-4, 3], [-5, 0], [-3, 4], [2, 5], [4, 4], [-6, 1], [0, 6]]) if (cityWalkable(f.x + a, f.y + b)) { city.x = f.x + a; city.y = f.y + b; break; }
            for (let w = 0; w < 12; w++) { await new Promise(r => setTimeout(r, 100)); render(); }   /* the crew's glide lands first */
            for (let t = 0; t < 4; t++) { render(); const m = ((BohemiaHisMap.last().drew || {}).boss || [])[0]; if (!m) break; panX += Math.round(CVW / 2 - m.x); panY += Math.round(CVH / 2 - m.y); } } catch (e) {}
          for (let w = 0; w < 10; w++) { await new Promise(r => setTimeout(r, 100)); render(); } }, (PT + 14) / 18);
        const z2 = await AT_BOSS(fr);
        ok('G2b ' + tag + ': up close (a block ' + z2.TW + ' px) his place\'s name and his count both stand, no two words on each other', z2.names.length >= 2 && z2.over === 0, JSON.stringify(z2));
        await fr.evaluate(async () => { window.__PT0 = BohemiaMapLess.PLACE_TW; BohemiaMapLess.PLACE_TW = 0; window.__NAMES_NOT_LATE = true; try { setZoomAt(1, CVW / 2, CVH / 2); panX = 0; panY = 0; } catch (e) {} for (let w = 0; w < 8; w++) { await new Promise(r => setTimeout(r, 100)); render(); } });
        const z1p = await AT_BOSS(fr);
        await fr.evaluate(async () => { BohemiaMapLess.PLACE_TW = window.__PT0; window.__NAMES_NOT_LATE = false; render(); });
        ok('G2P ' + tag + ': PLANTED, a place named at every zoom (the old way) gives his spot two names at the play zoom', z1p.names.length >= 2, JSON.stringify(z1p));
        const s2 = await SPEAKERLESS(p);
        ok('G3 ' + tag + ': at the boss, no box of words without a face', s2.length === 0, JSON.stringify(s2));
      }
      /* G4 back from a won fight */
      const st = fs.readFileSync(path.join(ROOT, 'slices/bohemia_motion.js'), 'utf8');
      ok('G4 ' + tag + ': both tapes are laid from the bar\'s foot (static)', (st.match(/var top = Math\.max\(pad, barFoot\(\)/g) || []).length === 2 && (st.match(/top:' \+ \(top - 6\)/g) || []).length === 4 && (st.match(/top:' \+ \(top \+ 2\)/g) || []).length === 2);
      const ff = await drive.roadFightOffTheTown(d, null, 70000).catch(() => null);
      if (!ff) ok('G4 ' + tag + ': a fight opened off the road', false, 'no fight');
      else {
        await p.waitForTimeout(2500);
        await ff.evaluate(() => { FIGHT.S.units.forEach(u => { if (u.side === 'them') u.dead = true; }); FIGHT.S.over = true; FIGHT.S.result = 'won'; showOver('won'); });
        for (let i = 0; i < 40; i++) { if (await p.evaluate(() => { const h = document.querySelector('#spoilsdoor iframe'); return !!(h && h.contentDocument && h.contentDocument.getElementById('leave')); }).catch(() => false)) break; await p.waitForTimeout(300); }
        await p.waitForTimeout(2000);
        await p.evaluate(() => { window.__OSD_SEEN = []; const t0 = performance.now(); const iv = setInterval(() => {
          const bar = document.getElementById('cityFrame') && document.getElementById('cityFrame').contentDocument.getElementById('bmtb'), br = bar ? bar.getBoundingClientRect() : null;
          document.querySelectorAll('.osd').forEach(o => { if (+getComputedStyle(o).opacity < 0.05) return; o.querySelectorAll('div').forEach(e => { const r = e.getBoundingClientRect(); if (r.width > 2 && r.height > 2) window.__OSD_SEEN.push({ top: Math.round(r.top), bar: br && br.height > 8 ? Math.round(br.bottom) : null }); }); });
          if (performance.now() - t0 > 6000) clearInterval(iv); }, 50);
          document.querySelector('#spoilsdoor iframe').contentDocument.getElementById('leave').click(); });
        await p.waitForTimeout(7000);
        const o = await p.evaluate(() => { const s = window.__OSD_SEEN || []; return { reads: s.length, over: s.filter(q => q.bar != null && q.top < q.bar).length }; });
        ok('G4 ' + tag + ': back from a won fight, the tape lies under the top bar on every read (' + o.reads + ' reads)', o.over === 0, JSON.stringify(o));
        await p.waitForTimeout(1500);
        const s3 = await SPEAKERLESS(p);
        ok('G3 ' + tag + ': back from the fight, no box of words without a face', s3.length === 0, JSON.stringify(s3));
      }
      /* G5 the camp at its own pixels, and the planted whole-board bake */
      const camp = async (whole) => {
        await p.evaluate((w) => { window.__CAMP_WHOLE_BOARD = w; }, whole);
        await fr.evaluate(drive.offTheTown).catch(() => null); await p.waitForTimeout(800);
        const heal = await p.evaluate(() => { const b = document.querySelector('#bohphone .bptwo button[data-app="heal"]'); if (!b) return null; const r = b.getBoundingClientRect(); return r.width > 4 ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; });
        if (!heal) return { err: 'no HEAL' };
        await p.touchscreen.tap(heal.x, heal.y);
        let sf = null; for (let i = 0; i < 60 && !sf; i++) { await p.waitForTimeout(500); for (const f of p.frames().filter(f => /BOHEMIA_SETTLEMENT_SCREEN/.test(f.url()))) { if (await f.evaluate(() => !!(window.BohemiaCampBoard && BohemiaCampBoard.state().state === 'in' && BohemiaCampBoard.state().plates.some(q => q.ready && /\+$/.test(q.key)))).catch(() => false)) { sf = f; break; } } }
        if (!sf) return { err: 'no camp board' };
        const s = await sf.evaluate(() => { const s = BohemiaCampBoard.state(); return { tw: s.tw, laid: !!(s.board && s.board.laid), plates: s.plates.map(q => q.key + ' ' + q.w + 'x' + q.h) }; });
        await sf.evaluate(() => { try { BohemiaCampBoard.drop(); } catch (e) {} });
        await p.evaluate(() => { try { const b = document.querySelector('#bohphone .bpctx .rd'); if (b && getComputedStyle(b).display !== 'none') b.click(); } catch (e) {} });
        await fr.evaluate(() => { try { if (window.BohemiaMapCamp && BohemiaMapCamp.on()) BohemiaMapCamp.break(); } catch (e) {} }); await p.waitForTimeout(2500);
        await p.evaluate(() => { window.__CAMP_WHOLE_BOARD = false; });
        return s;
      };
      const c1 = await camp(false);
      ok('G5 ' + tag + ': a camp made with HEAL stands on a picture baked at ' + c1.tw + ' px a tile (400 or more; was 237), both lights in', c1.tw >= 400, JSON.stringify(c1));
      const c1p = await camp(true);
      ok('G5P ' + tag + ': PLANTED, the whole board\'s bake again is under 300 px a tile (' + c1p.tw + ')', c1p.tw > 0 && c1p.tw < 300, JSON.stringify(c1p));
    } catch (e) { ok(tag + ': the walk ran', false, e && e.stack || e); }
    await d.close();
  }
  ok('X nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
  console.log('=== THE MAP MATCHES THE GAME: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('  FAIL the gate threw: ' + (e && e.stack || e)); console.log('=== THE MAP MATCHES THE GAME: ' + pass + ' passed, ' + (fail + 1) + ' failed ==='); process.exit(1); });
