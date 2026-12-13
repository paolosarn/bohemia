#!/usr/bin/env node
/* BOHEMIA -- TOWN THREE PLAY (TOWN THREE 12/13/26, VAMILY rule 634 (a)(b)(c)).
 * Plays the real settlement screen at phone size, upright (390 x 844) and sideways (844 x 390), at all 26 places of the county
 * list, a raided town and his own camp, with a real finger (mouse clicks on the glass):
 *   - THE TIER: is the scavenge ground there exactly where the rule says (camp yes, his camp yes, a town only while raided,
 *     a fortress never);
 *   - THE THINGS: every spot the place has is drawn as its own thing (spots(): the art it names), no plate (signs() empty);
 *   - THE TAP: panned to each thing, a tap on the thing itself opens its own building;
 *   - NOTHING STOLEN: every other door, tapped where the screen says it is, opens itself, never the hall, the bar or the lot;
 *   - PICKED CLEAN: the scavenge ground goes dark when the lot is empty, and still opens the lot.
 * Writes records/target/town_three/PLAY.json and a few shots (after_play_*.png; run tools/bohemia_town_three_webp.py after).
 *   node tools/bohemia_town_three_play.js
 */
'use strict';
const path = require('path'), fs = require('fs'), cp = require('child_process');
const { chromium } = require('playwright');
const REPO = path.dirname(__dirname);
const OUT = path.join(REPO, 'records/target/town_three');
fs.mkdirSync(OUT, { recursive: true });
const PLACES = JSON.parse(fs.readFileSync(path.join(REPO, 'banks/BOHEMIA_WHO_LIVES_WHERE_10_17_26.json'), 'utf8')).places;
const PORT = 8700 + Math.floor(Math.random() * 90);
const slug = s => s.replace(/[^A-Z0-9]+/gi, '_').replace(/^_|_$/g, '');
const RULE = (tier, raided, camp) => camp || tier === 'camp' ? true : tier === 'town' ? !!raided : false;
(async () => {
  const srv = cp.spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: REPO, stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 900));
  const b = await chromium.launch();
  const out = { at: new Date().toISOString(), runs: [], errors: [] };
  for (const side of [false, true]) {
    const o = side ? 'side' : 'up';
    const ctx = await b.newContext({ viewport: side ? { width: 844, height: 390 } : { width: 390, height: 844 }, deviceScaleFactor: 1 });
    const p = await ctx.newPage();
    p.on('pageerror', e => out.errors.push(o + ' ' + String(e).slice(0, 200)));
    await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html?place=HENDERSON&tier=town');
    await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && BohemiaSettlement.folk().length, { timeout: 60000 });
    const close = async () => { await p.evaluate(() => { const s = document.getElementById('sheet'); if (s.classList.contains('on')) document.getElementById('close').click(); }); await p.waitForTimeout(150); };
    const tapThing = async (k) => {
      /* pan the picture so the thing's middle is on the glass, then put a finger on its drawn middle */
      const at = await p.evaluate(k => { const S = BohemiaSettlement, sp = S.spots()[k]; if (!sp) return null; const r = sp.pic, ax = (r[0] + r[2]) / 2, ay = k === 'hall' ? r[3] - (r[3] - r[1]) * .35 : (r[1] + r[3]) / 2 + (r[3] - r[1]) * .15; S.lookAt(ax, ay); return { ax, ay }; }, k);
      if (!at) return { k, drawn: false };
      await p.waitForTimeout(450);
      const g = await p.evaluate(a => { const S = BohemiaSettlement, v = S._view(), sc = document.getElementById('cv').getBoundingClientRect(); return { x: sc.left + v.ox + a.ax * v.s, y: sc.top + v.oy + a.ay * v.s, drawn: S.spots() }; }, at);
      const sp = g.drawn[k];
      await p.mouse.click(g.x, g.y); await p.waitForTimeout(350);
      const opened = await p.evaluate(() => BohemiaSettlement.state.open);
      await close();
      return { k, drawn: !!(sp && sp.drawn), art: sp ? sp.art : null, variant: sp ? sp.variant : null, at: [Math.round(g.x), Math.round(g.y)], opened, ok: opened === k };
    };
    const runPlace = async (pl, opts) => {
      await p.evaluate(a => BohemiaSettlement.open({ place: { name: a.pl.name, tier: a.pl.tier }, traits: a.t, arrival: false, night: false }), { pl, t: (opts && opts.forceTraits) || [] });
      await p.waitForTimeout(1500);
      await p.waitForFunction(() => BohemiaSettlement.ready(), { timeout: 20000 }).catch(() => {});
      await p.waitForTimeout(500);
      const st = await p.evaluate(() => { const S = BohemiaSettlement; return { order: S.order(), signs: S.signs().length, spots: S.spots(), traits: (S.state.traits || []).map(t => t.id), scav: S.scavHere ? S.scavHere() : null }; });
      const r = { name: pl.name, tier: pl.tier, side, camp: !!(opts && opts.camp), raided: st.traits.indexOf('raided') >= 0, order: st.order, plates: st.signs, hasLot: st.order.indexOf('lot') >= 0 };
      r.ruleWants = RULE(pl.tier, r.raided, r.camp); r.tierOk = r.hasLot === r.ruleWants;
      r.taps = [];
      for (const k of ['hall', 'bar', 'lot']) if (st.order.indexOf(k) >= 0) r.taps.push(await tapThing(k));
      /* every other door, tapped where the screen says it is (the camp's pieces are CAMP TWO's doors and are skipped) */
      r.stolen = [];
      if (!r.camp) for (const k of st.order.filter(k => ['hall', 'bar', 'lot', 'build'].indexOf(k) < 0)) {
        await close(); const xy = await p.evaluate(k => BohemiaSettlement.where(k), k); if (!xy) continue; await p.waitForTimeout(250);
        await p.mouse.click(xy.x, xy.y); await p.waitForTimeout(260);
        const op = await p.evaluate(() => BohemiaSettlement.state.open); if (['hall', 'bar', 'lot'].indexOf(op) >= 0 && op !== k) r.stolen.push(k + '->' + op);
      }
      await close();
      return r;
    };
    for (const pl of PLACES) {
      const r = await runPlace(pl);
      out.runs.push(r);
      if (['THE TUNNELS (Homeless)', 'HENDERSON', 'THE STRIP (Mob)'].indexOf(pl.name) >= 0) await p.screenshot({ path: path.join(OUT, 'after_play_' + slug(pl.name) + '_' + o + '.png') });
    }
    /* a raided town: its wrecked ground opens */
    const rr = await runPlace({ name: 'HENDERSON', tier: 'town' }, { forceTraits: ['raided'] }); rr.label = 'HENDERSON raided'; out.runs.push(rr);
    await p.screenshot({ path: path.join(OUT, 'after_play_HENDERSON_raided_' + o + '.png') });
    /* picked clean, in a camp-tier place */
    const cpl = { name: 'JEAN', tier: 'camp' };
    await p.evaluate(a => BohemiaSettlement.open({ place: a, traits: [], arrival: false, night: false }), cpl); await p.waitForTimeout(1800);
    await p.evaluate(() => { const S = BohemiaSettlement, L = S.lot(); S.state.scav = S.state.scav || { id: 'scav', taken: {} }; S.state.scav.taken = S.state.scav.taken || {}; S.state.scav.taken[L.key] = 999; S.state.fights = []; });
    await p.waitForTimeout(500);
    const cleanTap = await tapThing('lot');
    const cleanLot = await p.evaluate(() => BohemiaSettlement.lot());
    out.runs.push({ label: 'JEAN picked clean', side, clean: cleanTap.variant === 'clean' && cleanLot.sign.word === 'PICKED CLEAN', tap: cleanTap });
    await p.evaluate(() => { const S = BohemiaSettlement; S.lookAt(S.spots().lot.pic[0] + 200, S.spots().lot.pic[1] + 120); }); await p.waitForTimeout(500);
    await p.screenshot({ path: path.join(OUT, 'after_play_JEAN_picked_clean_' + o + '.png') });
    /* his own camp */
    await p.evaluate(() => BohemiaSettlement.open({ place: { name: 'YOUR CAMP', tier: 'camp', district: 'suburb', block: [40, 40] }, camp: true, arrival: false, day: 3, min: 600, night: false, traits: [] }));
    await p.waitForTimeout(5000);
    const cst = await p.evaluate(() => { const S = BohemiaSettlement; return { order: S.order(), signs: S.signs().length }; });
    const crun = { name: 'YOUR CAMP', tier: 'camp', camp: true, side, order: cst.order, plates: cst.signs, hasLot: cst.order.indexOf('lot') >= 0, ruleWants: true, taps: [] };
    crun.tierOk = crun.hasLot; if (crun.hasLot) crun.taps.push(await tapThing('lot'));
    out.runs.push(crun);
    await ctx.close();
  }
  const placeRuns = out.runs.filter(r => r.taps);
  out.summary = {
    runs: placeRuns.length,
    tierOk: placeRuns.filter(r => r.tierOk).length,
    plates: placeRuns.reduce((a, r) => a + (r.plates || 0), 0),
    taps: placeRuns.reduce((a, r) => a + r.taps.length, 0),
    tapsOk: placeRuns.reduce((a, r) => a + r.taps.filter(t => t.ok && t.drawn).length, 0),
    stolen: placeRuns.reduce((a, r) => a.concat((r.stolen || []).map(s => r.name + (r.side ? ' side ' : ' up ') + s)), []),
    lotsAt: placeRuns.filter(r => r.hasLot).map(r => (r.label || r.name) + (r.side ? ' side' : ' up')),
    clean: out.runs.filter(r => r.label === 'JEAN picked clean').map(r => r.clean),
    errors: out.errors.length
  };
  fs.writeFileSync(path.join(OUT, 'PLAY.json'), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out.summary, null, 1).slice(0, 3000));
  const bad = placeRuns.filter(r => !r.tierOk || r.taps.some(t => !t.ok || !t.drawn)).map(r => (r.label || r.name) + (r.side ? ' side' : ' up') + ' ' + JSON.stringify(r.taps.filter(t => !t.ok || !t.drawn)) + (r.tierOk ? '' : ' TIER'));
  console.log('BAD', bad.length, bad.slice(0, 12).join('\n'));
  await b.close(); srv.kill();
})().catch(e => { console.error(e); process.exit(1); });
