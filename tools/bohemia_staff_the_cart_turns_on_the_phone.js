#!/usr/bin/env node
// STAFF 5 [the cart turns] 12/4 -- VAMILY rule 502(d), Paolo 11/30: 'My staff are not optimized to be scared of ranged weapons. You know the
// guys pushing the carts and combat'; STAFF 4's 12/1 NOT DONE: 'the cart still faces the nearest foe (turning it to the gun needs his body
// to turn too)'. The demo (or --alpha) on his phone, a real road fight played on AUTO (fourteen days on the map's clock first, a day a step):
//   K1 a camp person ends a turn with a gun of theirs in his sights that is NOT the nearest man of theirs: his cart faces the gun (the
//      rules' cartFace, read off the fight's own cartThreat)
//   K2 on the glass: the cart is DRAWN that way (UI.cartDrawn) and his standing body turns the same way (his _face), a beat later
//   K3 the frame: the camp's AI step costs no hitch (each staff step timed on the phone's own clock, worst under 50 ms)
//   P  nothing threw; the moment is shot zoomed on him
//   node tools/bohemia_staff_the_cart_turns_on_the_phone.js [--alpha] [--event id] [--seq n] [--out dir]  (the moment is the fight's: a road that never puts
//   a gun out of line with the nearest man says so (kt null); another crew or seq finds one)
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const A = process.argv.slice(2), ALPHA = A.includes('--alpha'), TAG = ALPHA ? 'alpha' : 'demo';
const OUTD = path.resolve(ROOT, (A.indexOf('--out') >= 0 ? A[A.indexOf('--out') + 1] : 'records/target/staff_cart'));
fs.mkdirSync(OUTD, { recursive: true });
setTimeout(() => { console.log('DEADLINE'); process.exit(3); }, 400000);
(async () => {
  const R = { tag: TAG }; const d = await drive.open({ profile: 'phone_portrait', alpha: ALPHA, beforeTap: async (p) => { await throughTheTitle(p); } });
  const p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    await p.waitForTimeout(3000);
    await d.fr.evaluate(() => { ['cook', 'surgeon', 'scout'].forEach(id => { try { BohemiaCamp.hire(id); } catch (e) {} }); });
    await p.evaluate(() => { window.__PLAY_BEGAN = true; });
    R.day = await d.fr.evaluate(() => { for (let i = 0; i < 14; i++) { try { advance(60 * 24); } catch (e) {} } try { return loopDay(); } catch (e) { return null; } });
    const c = await drive.roadFightOffTheTown(d, { id: (A.indexOf('--event') >= 0 ? A[A.indexOf('--event') + 1] : 'patrols_collide'), name: 'the road', seq: (A.indexOf('--seq') >= 0 ? +A[A.indexOf('--seq') + 1] : 3) });
    if (!c) throw new Error('no road fight stood');
    await p.waitForTimeout(1500);
    /* every camp turn's end: what the rules turned his cart to, and whether a gun that is not the nearest had him; each staff step timed.
       The first such turn stops AUTO there */
    await c.evaluate(() => { window.__KT = { hits: [], steps: [] }; const T = FIGHT._t, S = FIGHT.S, step0 = FIGHT.aiStep;
      FIGHT.aiStep = function (u) { const t0 = performance.now(), r = step0.apply(this, arguments);
        if (u.staff) { window.__KT.steps.push(performance.now() - t0);
          if (u.cart && FIGHT.current() !== u && FIGHT.onField(u) && u.morale !== 'Fleeing' && !window.__KT.at) {
            const th = S.units.filter(f => f.side !== u.side && FIGHT.onField(f) && !f.decoy).sort((a, b) => Math.abs(a.x - u.x) + Math.abs(a.y - u.y) - Math.abs(b.x - u.x) - Math.abs(b.y - u.y));
            const t = T.cartThreat(u), n = th[0];
            if (t && n && t !== n && T.staffGunOf(t) && T.dir8Of(t.x - u.x, t.y - u.y) !== T.dir8Of(n.x - u.x, n.y - u.y)) {
              window.__KT.at = { id: u.id, name: u.name, at: [u.x, u.y], face: u.cartFace, gunFace: T.dir8Of(t.x - u.x, t.y - u.y), nearFace: T.dir8Of(n.x - u.x, n.y - u.y),
                gun: { kind: t.kind, at: [t.x, t.y], w: (T.staffGunOf(t).of || T.staffGunOf(t)).id }, near: { kind: n.kind, at: [n.x, n.y] }, round: S.round };
              FIGHT_UI.auto = false; } } }
        return r; }; FIGHT_UI.auto = true; });
    const t1 = Date.now();
    while (Date.now() - t1 < 240000) { const st = await c.evaluate(() => ({ over: FIGHT.S.over, at: !!window.__KT.at })).catch(() => ({ over: true }));
      if (st.over || st.at) break; await p.waitForTimeout(500); }
    R.kt = await c.evaluate(() => window.__KT.at || null);
    if (R.kt) {
      await c.evaluate((m) => { camMine(); UI.zoom = UI.zoom * 1.35; UI.cx = (m.at[0] + 0.5) * UI.tw; UI.cy = (m.at[1] + 0.5) * UI.th; clampCam(); }, R.kt).catch(() => null);
      await p.waitForTimeout(1600);   /* a beat and more: his body turns a facing a twelfth of a beat */
      R.glass = await c.evaluate((id) => { const v = FIGHT.byId(id), dr = (UI.cartDrawn || {})[id] || null; return { drawn: dr ? dr.face : null, body: v ? v._face : null, face: v ? v.cartFace : null, dir8: typeof DIR8 !== 'undefined' ? DIR8 : null }; }, R.kt.id);
      const f = path.join(OUTD, TAG + '_upright_the_cart_turns_to_the_gun.png'); await p.screenshot({ path: f }); R.png = [path.relative(ROOT, f)];
    }
    R.steps = await c.evaluate(() => { const s = window.__KT.steps.slice().sort((a, b) => a - b); return { n: s.length, worstMs: Math.round(s[s.length - 1] || 0), medMs: +(s[Math.floor(s.length / 2)] || 0).toFixed(1) }; });
  } catch (e) { R.err = String(e && e.message || e).slice(0, 300); }
  const k = R.kt || {}, g = R.glass || {};
  R.K1 = !!R.kt && k.face === k.gunFace && k.gunFace !== k.nearFace;
  R.K2 = !!R.glass && Array.isArray(g.dir8) && g.drawn === g.dir8[k.gunFace] && g.body === k.gunFace;
  R.K3 = !!R.steps && R.steps.n > 0 && R.steps.worstMs < 50;
  R.P = !R.err && !errs.length; R.errs = errs.slice(0, 3);
  console.log(JSON.stringify({ K1: R.K1, K2: R.K2, K3: R.K3, P: R.P }));
  console.log('  ' + JSON.stringify({ day: R.day, kt: R.kt, glass: R.glass && { drawn: g.drawn, body: g.body, face: g.face }, steps: R.steps, err: R.err, errs: R.errs }).slice(0, 1600));
  fs.writeFileSync(path.join(OUTD, 'the_cart_turns_' + TAG + '.json'), JSON.stringify(R, null, 1));
  await d.close().catch(() => {});
  process.exit(R.K1 && R.K2 && R.K3 && R.P ? 0 : 1);
})();
