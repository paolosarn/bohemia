#!/usr/bin/env node
// STAFF 4 [fear guns] 11/30 -- VAMILY rule 502(d), Paolo 11/30: 'My staff are not optimized to be scared of ranged weapons. You know the
// guys pushing the carts and combat'. The demo (or --alpha) on his phone, a real road fight played on AUTO to its end:
//   G1 his camp (three followers hired in the camp book, said) stands on the board with their carts, and theirs carry guns (two weeks
//      on the map's clock first: day one's crews carry none)
//   G2 every camp turn ends with the shots of theirs that could reach him there read off the fight's own staffShotsAt: the mean
//      and how many turns ended in the open against a gun (a shot on him, no cover beside him)
//   G3 the frame: the camp's AI step costs no hitch (each staff step timed on the phone's own clock, worst under 50 ms)
//   P  nothing threw; the shot of the camp behind cover is taken off the glass
//   node tools/bohemia_staff_fear_guns_on_the_phone.js [--alpha] [--out dir]
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const A = process.argv.slice(2), ALPHA = A.includes('--alpha'), TAG = ALPHA ? 'alpha' : 'demo';
const OUTD = path.resolve(ROOT, (A.indexOf('--out') >= 0 ? A[A.indexOf('--out') + 1] : 'records/target/staff_cart'));
fs.mkdirSync(OUTD, { recursive: true });
(async () => {
  const R = { tag: TAG }; const d = await drive.open({ profile: 'phone_portrait', alpha: ALPHA, beforeTap: async (p) => { await throughTheTitle(p); } });
  const p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const shot = async n => { const f = path.join(OUTD, TAG + '_upright_fear_guns_' + n + '.png'); await p.screenshot({ path: f }); (R.png = R.png || []).push(path.relative(ROOT, f)); };
  try {
    await p.waitForTimeout(3000);
    /* three of the camp with him (the camp book's own hire, said: the hall would take a name, the batteries and three walks) */
    await d.fr.evaluate(() => { ['cook', 'surgeon', 'scout'].forEach(id => { try { BohemiaCamp.hire(id); } catch (e) {} }); });
    await p.evaluate(() => { window.__PLAY_BEGAN = true; });
    /* two weeks on the map's own clock (advance: what waiting on the map does), so the crews on the road carry what day 15 carries (rule 489: the guns grow up) */
    /* a day a step: advance() stops at the end of a day (STAFF 5 12/4 measured one call of fourteen days moving day 1 to day 2) */
    R.day = await d.fr.evaluate(() => { for (let i = 0; i < 14; i++) { try { advance(60 * 24); } catch (e) {} } try { return loopDay(); } catch (e) { return null; } });
    const c = await drive.roadFightOffTheTown(d, { id: (A.indexOf('--event') >= 0 ? A[A.indexOf('--event') + 1] : 'bounty_squad'), name: 'the road', seq: 2 });
    if (!c) throw new Error('no road fight stood');
    await p.waitForTimeout(1500);
    R.bell = await c.evaluate(() => { const S = FIGHT.S, T = FIGHT._t; return { camp: S.units.filter(u => u.staff && FIGHT.onField(u)).map(u => ({ id: u.staffId, cart: u.cart ? u.cart.id : null })),
      guns: S.units.filter(u => u.side === 'them' && T.staffGunOf(u)).map(u => (T.staffGunOf(u).of || T.staffGunOf(u)).id), them: S.units.filter(u => u.side === 'them').length }; });
    /* every camp turn: where he ended it, the shots on him there, cover beside him; each staff step timed */
    await c.evaluate(() => { window.__FG = { turns: [], steps: [] }; const T = FIGHT._t, S = FIGHT.S, step0 = FIGHT.aiStep;
      FIGHT.aiStep = function (u) { const t0 = performance.now(), was = u.x + ',' + u.y, r = step0.apply(this, arguments);
        if (u.staff) { window.__FG.steps.push(performance.now() - t0);
          if (FIGHT.current() !== u && FIGHT.onField(u) && u.morale !== 'Fleeing') { const t = was !== u.x + ',' + u.y ? u.staffWent : u.staffHere;
            if (t && t.shots != null) window.__FG.turns.push({ id: u.staffId, at: [u.x, u.y], shots: +t.shots.toFixed(3), cover: t.cover | 0, round: S.round }); } }
        return r; }; FIGHT_UI.auto = true; });
    let best = null; const t1 = Date.now();
    while (Date.now() - t1 < 240000 && !(await c.evaluate(() => FIGHT.S.over).catch(() => true))) { await p.waitForTimeout(600);
      if (!best) { const m = await c.evaluate(() => { const S = FIGHT.S, T = FIGHT._t, gunsUp = S.units.filter(u => u.side === 'them' && FIGHT.onField(u) && T.staffGunOf(u)).length;
          const tt = (window.__FG.turns || []).slice(-3).find(x => x.cover > 0); return gunsUp && tt ? tt : null; }).catch(() => null);
        if (m) { best = m; await c.evaluate((m) => { FIGHT_UI.auto = false; camMine(); UI.zoom = UI.zoom * 1.25; UI.cx = (m.at[0] + 2.5) * UI.tw; UI.cy = (m.at[1] + 0.7) * UI.th; clampCam(); }, m).catch(() => null);
          await p.waitForTimeout(900); await shot('the_camp_behind_cover'); await c.evaluate(() => { UI.pinched = false; fitNow(); FIGHT_UI.auto = true; }).catch(() => null); } } }
    R.cover = best;
    R.fg = await c.evaluate(() => { const F = window.__FG, s = F.steps.slice().sort((a, b) => a - b); return { turns: F.turns.length, exp: F.turns.length ? +(F.turns.reduce((a, t) => a + t.shots, 0) / F.turns.length).toFixed(3) : null,
      open: F.turns.filter(t => t.shots > 0 && !t.cover).length, covered: F.turns.filter(t => t.cover > 0).length, steps: s.length, worstMs: Math.round(s[s.length - 1] || 0), medMs: +(s[Math.floor(s.length / 2)] || 0).toFixed(1),
      over: FIGHT.S.over, result: FIGHT.S.result, rounds: FIGHT.S.round }; });
  } catch (e) { R.err = String(e && e.message || e).slice(0, 300); }
  const b = R.bell || {}, g = R.fg || {};
  R.G1 = (b.camp || []).length >= 1 && (b.camp || []).every(x => x.cart) && (b.guns || []).length >= 1;
  R.G2 = g.turns > 0 && g.exp != null;
  R.G3 = g.steps > 0 && g.worstMs < 50;
  R.P = !R.err && !errs.length; R.errs = errs.slice(0, 3);
  console.log(JSON.stringify({ G1: R.G1, G2: R.G2, G3: R.G3, P: R.P }));
  console.log('  ' + JSON.stringify({ bell: b, fg: g, cover: R.cover, err: R.err, errs: R.errs }).slice(0, 1600));
  fs.writeFileSync(path.join(OUTD, 'fear_guns_' + TAG + '.json'), JSON.stringify(R, null, 1));
  await d.close().catch(() => {});
  process.exit(R.G1 && R.G2 && R.G3 && R.P ? 0 : 1);
})();
