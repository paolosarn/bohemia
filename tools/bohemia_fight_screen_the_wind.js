#!/usr/bin/env node
/* ============================================================================
   FIGHT SCREEN 9: THE WIND OVER HIS MEN'S HEADS (12/6/26; VAMILY rule 529(d); Paolo 12/6: 'in combat I want to see people's stamina,
   like the bars on top of their head, because stamina is super important too, for your team only').
   MEASURED BEFORE (BUILD 12/6zv): a man's wind showed only on the card (the FATIGUE bar, the man acting or picked); over the board every
   man carried armour and health and nothing of his wind, so a man about to gas out looked like a fresh one.
   node tools/bohemia_fight_screen_the_wind.js <staged|auto> <laptop|phone> <out>
     staged  the fight page, six of his (one a rifleman) against six, his turn: his men's fatigue set to fresh, half, winded (what is left
             will not pay his blow), spent (none left) and two between; a frame drawn: every man's bars (his with a wind bar, theirs
             without), the wind's width against his wind left, its colour read off the glass; then the first tap on a man of theirs:
             the part his blow takes, lit; the rounds' plate over his bars; stills of the board and a close crop of the bars
     auto    the same board on AUTO for 40 s at 2x: every frame, every man drawn with his bars: his men wear their wind as it is (never a
             stale one), theirs never; and the cost: windOf timed per call, cached and fresh, and its calls a frame
   WIND_PLANT=1: the fight served with the wind never drawn (windOf answers nothing), so the gate can see itself fail.
   Writes <out>/wind.json and <out>/*.png.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.join(__dirname, '..');
const PART = process.argv[2] || 'staged', WAY = process.argv[3] === 'phone' ? 'phone_portrait' : 'laptop', OUT = process.argv[4] || '/tmp/fight_wind';
fs.mkdirSync(OUT, { recursive: true });
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), a.join(' '));
const serve = {};
if (process.env.WIND_PLANT) { const src = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8'), a = 'function windOf(v) {';
  if (src.indexOf(a) < 0) throw new Error('WIND_PLANT: the fight no longer carries windOf'); const o = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'windplant-')), 'BOHEMIA_FIGHT.html');
  fs.writeFileSync(o, src.replace(a, a + ' return null;')); serve['/slices/BOHEMIA_FIGHT.html'] = o; }
const g = (main, off, body, head) => ({ main, off, body: body || null, head: head || null, bag: [] });
const SIX = ['YOU', 'DESI', 'RAUL', 'LUPE', 'CHUY', 'TEO'].map((n, i) => ({ background: 'sellsword', name: n, main: i === 0,
  gear: g(['longsword', 'lever_rifle', 'hatchet', 'winged_mace', 'militia_spear', 'boar_spear'][i], i % 2 && i !== 1 ? 'buckler' : null, 'riot_gear_jacket', 'football_helmet') }));
(async () => {
  const W = { part: PART, way: WAY, plant: !!process.env.WIND_PLANT };
  const o = { seed: 13, kind: 'desert', company: SIX, cap: 12, formation: null, party: { count: 6, days: 3, difficulty: 1, faction: 'brigands' }, teach: false, deploy: false, auto: PART === 'auto', speed: 2 };
  const pre = "try{localStorage.clear();localStorage.setItem('bohemia.supplies.v1',JSON.stringify({food:10,tape:0,meds:0,rounds:60}))}catch(e){}";
  const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: WAY, serve, arm: pre + 'window.FIGHT_OPTS=' + JSON.stringify(o) + ';' });
  const errs = []; d.page.on('pageerror', e => errs.push(String(e && e.message || e))); W.errs = errs;
  await d.page.waitForFunction(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board && FIGHT.S && FIGHT.S.round, null, { timeout: 90000 });
  await d.page.waitForTimeout(800);
  /* every man drawn this frame: his bars, his wind as drawn, and what the glass carries at the wind bar's middle row */
  const read = () => d.page.evaluate(() => { const now = performance.now(), px = cx.getImageData(0, 0, cv.width, cv.height).data, wd = cv.width;
    const at = (x, y) => { const X = Math.round(x * DPR), Y = Math.round(y * DPR); if (X < 0 || Y < 0 || X >= wd || Y >= cv.height) return null; const i = (Y * wd + X) * 4; return [px[i], px[i + 1], px[i + 2]]; };   /* off the glass: nothing read */
    return FIGHT.S.units.filter(v => FIGHT.onField(v)).map(v => { const b = v._bar && now - v._bar.at < 400, w = v._wind && now - v._wind.at < 400 ? v._wind : null, fm = FIGHT.fatMax(v);
      return { id: v.id, name: v.name, side: v.side, staff: !!v.staff, fat: Math.round(v.fat), fatMax: fm, wantLeft: Math.max(0, fm - v.fat), wantWinded: FIGHT.winded(v), bars: !!b,
        wind: w ? { left: w.left, of: w.of, winded: w.winded, w: w.w, cost: w.cost, x: w.x, y: w.y, wD: w.wD, bwD: w.bwD, costD: w.costD } : null,
        ink: w ? (w.w > 0 ? (() => { const x = w.x + Math.max(0, Math.min(w.w - 1, w.w - w.cost - 1)) / 2; if (w.inkYD === undefined) return at(x, w.y);
          for (let yy = w.inkYD; yy < w.yD + w.hD - 1; yy++) { const p = at(x, (yy + .01) / DPR); if (p && p[0] + p[1] + p[2] > 60) return p; } return at(x, (w.inkYD + .01) / DPR); })() : at(w.x + w.bw / 2, (w.yD + Math.floor(w.hD / 2) + .01) / DPR)) : null,   /* FIGHT SCREEN 15: the row's top line is its light, the mouth may cross it: the first plain line the mouth leaves; FIGHT SCREEN 16: a spent band read at its middle, where it is dark */
        dead: w ? w.dead : null,
        bw: w ? w.bwD : null, rimTop: b && v._faceBox ? v._faceBox.top : null }; }); });   /* FIGHT SCREEN 14 (rule 605(h)): the stamina row of the face's screen, in device pixels, read on its first row (the dead part's scan lines start under it); the face's top */
  if (PART === 'staged') {
    for (let i = 0; i < 160; i++) { if (await d.page.evaluate(() => { const u = FIGHT.current(); return !!u && crewControlled(u) && !UI.anim.length && !FIGHT.S.over; })) break; await d.page.waitForTimeout(250); }
    W.set = await d.page.evaluate(() => { const men = FIGHT.S.units.filter(v => v.side === 'you' && FIGHT.onField(v) && FIGHT.fighter(v)), out = [];
      men.forEach((v, i) => { const m = FIGHT.fatMax(v), sc = FIGHT.strikeCost(v).fat;
        const want = ['fresh', 'half', 'winded', 'spent', 'quarter', 'most'][i % 6];
        v.fat = want === 'fresh' ? 0 : want === 'half' ? Math.round(m / 2) : want === 'winded' ? Math.max(0, Math.round(m - sc + 1)) : want === 'spent' ? m : want === 'quarter' ? Math.round(m / 4) : Math.round(m * .8);
        out.push({ id: v.id, name: v.name, want, fat: v.fat, fatMax: m, blow: sc }); });
      return out; });   /* the fight's own camera, as it opened: the board he sees */
    await d.page.waitForTimeout(700);
    W.marks = await read();
    await d.page.screenshot({ path: path.join(OUT, WAY + '_staged.png') });
    /* a close crop of every man of his: his bars at the glass's own pixels */
    const crops = await d.page.evaluate(() => FIGHT.S.units.filter(v => v.side === 'you' && v._wind && FIGHT.onField(v)).slice(0, 6).map(v => ({ name: v.name, x: v._wind.x - 14, y: v._wind.y - 34, width: Math.round(v._wind.bw) + 40, height: 52 })));
    W.crops = [];
    for (const c of crops) { const f = WAY + '_bars_' + c.name.toLowerCase() + '.png'; try { await d.page.screenshot({ path: path.join(OUT, f), clip: { x: Math.max(0, c.x), y: Math.max(0, c.y), width: c.width, height: c.height } }); W.crops.push(f); } catch (e) {} }
    /* the first tap on a man of theirs: the part of his wind his blow takes, lit; the current man's fatigue set so it shows */
    W.pend = await d.page.evaluate(() => { const u = FIGHT.current(); if (!u || !crewControlled(u)) return { none: 'not his turn' };
      u.fat = Math.round(FIGHT.fatMax(u) * .3); const t = FIGHT.S.units.filter(v => v.side === 'them' && FIGHT.onField(v) && FIGHT.sideSees('you', v)).sort((a, b) => Math.hypot(a.x - u.x, a.y - u.y) - Math.hypot(b.x - u.x, b.y - u.y))[0];
      if (!t) return { none: 'no man of theirs in sight' };
      UI.pend = { target: t, pv: FIGHT.preview(u, t) }; return { who: u.name, at: t.name, blow: FIGHT.strikeCost(u).fat, of: FIGHT.fatMax(u), left: FIGHT.fatMax(u) - u.fat }; });
    await d.page.waitForTimeout(500);
    W.pendRead = await d.page.evaluate(() => { const u = FIGHT.current(), w = u && u._wind; return w ? { cost: w.cost, w: w.w, of: w.of, left: w.left, costD: w.costD, wD: w.wD, bwD: w.bwD } : null; });   /* FIGHT SCREEN 14: in device pixels, as drawn */
    await d.page.screenshot({ path: path.join(OUT, WAY + '_first_tap.png') });
    /* the rounds' plate over a rifleman's bars, never over his wind: the rifleman's turn staged */
    W.plate = await d.page.evaluate(() => { const r = FIGHT.S.units.filter(v => v.side === 'you' && v.weapon && FIGHT.isRanged(v.weapon) && FIGHT.onField(v))[0]; if (!r) return { none: 'no rifleman' };
      UI.pend = null; const S = FIGHT.S, i = S.order ? S.order.indexOf(r.id) : -1; if (i >= 0) S.idx = i; return { who: r.name, current: FIGHT.current() === r }; });
    await d.page.waitForTimeout(500);
    W.plateRead = await d.page.evaluate(() => { const u = FIGHT.current(), m = UI.mark, now = performance.now(); if (!u || !m || !u._bar || now - m.t > 400) return { who: u && u.name, mark: !!m };
      const t = document.getElementById('turntag'), r = t && t.style.display !== 'none' ? t.getBoundingClientRect() : null;   /* his name tag over him: over the plate and the bars, never on them */
      return { who: u.name, plateTop: Math.round(m.y * 10) / 10, plateBottom: Math.round((m.y + m.h) * 10) / 10, rimTop: u._faceBox ? u._faceBox.top : u._bar.y - 3, wind: !!u._wind, tag: r ? { text: t.textContent, top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right) } : null,
        barsX: u._faceBox ? [u._faceBox.x, u._faceBox.x + u._faceBox.w] : [u._bar.x, u._bar.x + 22] }; });   /* FIGHT SCREEN 14: the face's sides */
    await d.page.screenshot({ path: path.join(OUT, WAY + '_plate.png') });
    log('staged', WAY, JSON.stringify(W.marks.map(m => m.side[0] + ':' + m.name + ' ' + m.fat + '/' + m.fatMax + ' -> ' + (m.wind ? m.wind.w + 'px' + (m.wind.winded ? ' winded' : '') + ' ink ' + m.ink : 'none'))), JSON.stringify(W.pendRead), JSON.stringify(W.plateRead));
  } else {
    /* the cost first, on the board as it opens: windOf over his men, cached (nothing moved) and fresh (his fatigue moved each call) */
    W.cost = await d.page.evaluate(() => { const men = FIGHT.S.units.filter(v => v.side === 'you' && FIGHT.onField(v)), N = 4000;
      men.forEach(v => windOf(v)); let t0 = performance.now(); for (let i = 0; i < N; i++) men.forEach(v => windOf(v)); const cached = (performance.now() - t0) / (N * men.length);
      const f0 = men.map(v => v.fat); t0 = performance.now(); for (let i = 0; i < N / 10; i++) men.forEach(v => { v.fat = f0[men.indexOf(v)] + (i % 2) * .5; windOf(v); }); const fresh = (performance.now() - t0) / (N / 10 * men.length);
      men.forEach((v, i) => { v.fat = f0[i]; v._windC = null; }); return { men: men.length, cachedUs: Math.round(cached * 1e5) / 100, freshUs: Math.round(fresh * 1e5) / 100 }; });
    await d.page.evaluate(() => { const real = window.windOf; window.__WIND = { calls: 0, fresh: 0 }; window.windOf = function (v) { window.__WIND.calls++; const c = v && v._windC; const r = real(v); if (v && v._windC !== c) window.__WIND.fresh++; return r; }; });
    W.frames = await d.page.evaluate(() => new Promise(res => { const t0 = performance.now(), bad = [], n = { frames: 0, his: 0, theirs: 0, winded: 0, spent: 0 }; let last = t0;
      const f = (now) => { n.frames++;
        FIGHT.S.units.forEach(v => { if (!FIGHT.onField(v) || !v._bar || now - v._bar.at > 60) return;   /* drawn this frame with its bars */
          const w = v._wind && now - v._wind.at <= 60 ? v._wind : null, tires = !(v.immune && v.immune.indexOf('Fatigue') >= 0) && !v.decoy;
          if (v.side !== 'you') { n.theirs++; if (w) bad.push([Math.round(now - t0), v.id, 'theirs wears a wind']); return; }
          if (!tires) return;
          n.his++; if (!w) { bad.push([Math.round(now - t0), v.id, 'his drawn without a wind']); return; }
          if (w.winded) n.winded++; if (w.left <= 0) n.spent++;
          const C = v._windC; if (C && C.k && C.k.split('|')[0] === String(v.fat)) {   /* drawn with the fatigue he has now: it must be the truth now */
            const fm = FIGHT.fatMax(v), left = Math.max(0, fm - v.fat);
            if (Math.abs(w.left - left) > 1e-6 || w.of !== fm || w.winded !== FIGHT.winded(v)) bad.push([Math.round(now - t0), v.id, 'stale', w.left, left, w.of, fm, w.winded, FIGHT.winded(v)]); } });
        if (now - t0 < 40000 && !FIGHT.S.over) requestAnimationFrame(f); else res({ n, bad: bad.slice(0, 40), badN: bad.length, over: FIGHT.S.over, ms: Math.round(now - t0) }); };
      requestAnimationFrame(f); }));
    W.calls = await d.page.evaluate(() => window.__WIND);
    W.calls.perFrame = Math.round(W.calls.calls / Math.max(1, W.frames.n.frames) * 10) / 10; W.calls.freshShare = Math.round(1000 * W.calls.fresh / Math.max(1, W.calls.calls)) / 10;
    await d.page.screenshot({ path: path.join(OUT, WAY + '_auto_end.png') });
    log('auto', JSON.stringify(W.frames), JSON.stringify(W.cost), JSON.stringify(W.calls));
  }
  fs.writeFileSync(path.join(OUT, 'wind.json'), JSON.stringify(W, null, 1));
  log('errors', errs.length, errs.slice(0, 2).join(' | '));
  await d.close();
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
