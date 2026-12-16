#!/usr/bin/env node
/* THE SHIELD'S SAVE ON HIS GLASS (GUNS ONE 12/15, VAMILY rule 663(a)(e), ask row 1230; standing screen law 17). His late save (the
   coordinator's day-52 company, tools/bohemia_coordinator_late_save_eyes.js), a real road fight off the town, the lineup pressed through,
   then one round the shield turns, played by the fight's own strike and its own animation (the roll set inside the points the shield adds,
   nothing else touched): his rifleman's round into a raider's riot shield, and their bowman's arrow into his own man's car door. Every
   frame around the landing is kept, and the shield close up after, with its mark.
     node tools/bohemia_guns_one_the_save_on_his_glass.js <phone_portrait|phone_landscape|widescreen> <outdir> */
'use strict';
const path = require('path'), fs = require('fs');
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const press = require(path.join(__dirname, 'bohemia_fight_press.js'));
const PROFILE = process.argv[2] || 'phone_portrait', OUT = process.argv[3] || '/tmp/guns_one_save';
fs.mkdirSync(OUT, { recursive: true });
const HIRES = [['THE ROAD KNIGHT', 'hedge_knight', 9], ['THE BLADE', 'swordmaster', 8], ['THE GUN FOR HIRE', 'sellsword', 9], ['OLD SARGE', 'retired_soldier', 8], ['WILD ONE', 'wildman', 8], ['THE PIT', 'gladiator', 8], ['THE HUNTER', 'hunter', 8], ['THE BUTCHER', 'butcher', 7], ['THE MASON', 'mason', 7]];
const log = (...a) => console.log(...a);
(async () => {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: false, engage: false, arm: arm + (process.env.ZOOM ? ';window.__GUNS_ZOOM=1;' : '') });
  const page = d.page, fr = d.fr, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    await page.waitForTimeout(2500);
    const c = await drive.roadFightOffTheTown(d, null, 90000);
    if (!c) { log('NO FIGHT'); throw new Error('no fight'); }
    log('fight up');
    await page.waitForTimeout(3000);
    if (await c.evaluate(() => !!FIGHT.S.deploy).catch(() => false)) { const who = await press.fightPress(page, c, 'bend', { mouse: PROFILE === 'widescreen', ms: 8000 }); log('lineup pressed', who); }
    /* his turn, the board still */
    for (let i = 0; i < 120; i++) { const ok = await c.evaluate(() => { const u = FIGHT.current(); return !!u && u.side === 'you' && !UI.anim.length; }).catch(() => false); if (ok) break; await page.waitForTimeout(500); }
    await page.screenshot({ path: path.join(OUT, PROFILE + '_00_his_turn.jpg'), type: 'jpeg', quality: 82 });
    const stage = async (which) => c.evaluate((which) => {
      const S = FIGHT.S, isR = (u) => FIGHT.isRanged(u.weapon);
      const pairs = which === 'his_round' ? { sh: S.units.find(u => u.side === 'you' && FIGHT.onField(u) && isR(u) && FIGHT.isGun(u.weapon)), t: S.units.find(u => u.side === 'them' && FIGHT.onField(u) && u.shield) }
        : { sh: S.units.find(u => u.side === 'them' && FIGHT.onField(u) && isR(u)), t: S.units.find(u => u.side === 'you' && FIGHT.onField(u) && u.shield) };
      const sh = pairs.sh, t = pairs.t; if (!sh || !t) return { err: 'no pair', sh: !!sh, t: !!t };
      const free = (x, y) => x >= 0 && y >= 0 && x < S.w && y < S.h && FIGHT._t.passable(x, y) && !S.units.some(o => o !== sh && FIGHT.onField(o) && o.x === x && o.y === y);
      let spot = null;
      for (const d of [3, 2, 4]) { for (const dir of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = t.x + dir[0] * d, y = t.y + dir[1] * d; if (!free(x, y)) continue;
        let clear = true; for (let k = 1; k < d; k++) { const xx = t.x + dir[0] * k, yy = t.y + dir[1] * k; if (!FIGHT._t.passable(xx, yy) || S.units.some(o => FIGHT.onField(o) && o.x === xx && o.y === yy)) clear = false; }
        if (clear && FIGHT.level(x, y) === FIGHT.level(t.x, t.y)) { spot = { x, y }; break; } } if (spot) break; }
      if (!spot) return { err: 'no spot' };
      sh.x = spot.x; sh.y = spot.y;
      S.order.splice(S.idx, 0, sh.id); sh.ap = sh.apTurn; sh.loaded = true; sh.fat = 0; if (sh.rounds != null) sh.rounds = Math.max(sh.rounds, 3);
      const ch = FIGHT.hitChance(sh, t).chance, keep = t.shield; t.shield = null; const c0 = FIGHT.hitChance(sh, t).chance; t.shield = keep;
      if (!(c0 > ch)) return { err: 'no shield points', ch, c0 };
      UI.saveN0 = UI.saveDrawn | 0;
      /* the fight's own camera, at its nearest stop, on the man (as a pinch would put it): held there while the round lands */
      if (window.__GUNS_ZOOM) { const q0 = aimAt(t.x, t.y); UI.cx = q0[0]; UI.cy = q0[1]; UI.zoom = UI.max || UI.near; UI.pinched = true; }
      /* the fight's own glass, copied on every frame the strike is drawn (its spark lives a third of a beat: a screenshot is too slow) */
      window.__shots = []; window.__seq = []; window.__until = performance.now() + 2500; let last = UI.saveDrawn | 0;
      const seqTill = performance.now() + 1100, tile = t;
      (function grab() { if ((UI.saveDrawn | 0) > last && window.__shots.length < 5) { last = UI.saveDrawn | 0; try { window.__shots.push(cx.canvas.toDataURL('image/png')); } catch (e) {} }
        /* every frame of the round's beat, cut to the man (the VOTE card's loop) */
        if (performance.now() < seqTill && window.__seq.length < 90) { try { const X = sx((tile.x + .5 + stagger(tile.y)) * UI.tw) * DPR, Y = sy((tile.y + .9) * UI.th) * DPR, H = manH() * DPR, w = Math.round(H * 1.5), h = Math.round(H * 1.3);
          const k = document.createElement('canvas'); k.width = w; k.height = h; k.getContext('2d').drawImage(cx.canvas, Math.round(X - w / 2), Math.round(Y - H * 1.15), w, h, 0, 0, w, h);
          window.__seq.push({ t: performance.now(), d: (UI.saveDrawn | 0) - last, u: k.toDataURL('image/png') }); } catch (e) {} }
        if (performance.now() < window.__until) requestAnimationFrame(grab); })();
      const q = FIGHT.strike(sh, t, { roll: ch + 1 }); take();
      return { sh: sh.name, w: sh.weapon.id, t: t.name, shield: (t.shield || t.shieldSplit).id, ch, c0, save: !!(q && q.save), at: [t.x, t.y] };
    }, which);
    for (const which of ['his_round', 'their_arrow']) {
      const r = await stage(which); log(which, JSON.stringify(r));
      if (!r || r.err) continue;
      const t0 = Date.now(); let n = 0, best = -1;
      if (process.env.SEQ) await page.waitForTimeout(1600);   /* SEQ=1: no screenshot while the strike plays (a screenshot stalls the page's frames) */
      while (!process.env.SEQ && Date.now() - t0 < 1600) {
        const drawn = await c.evaluate(() => (UI.saveDrawn | 0) - (UI.saveN0 | 0)).catch(() => 0);
        const f = path.join(OUT, PROFILE + '_' + which + '_' + String(n).padStart(2, '0') + '_drawn' + drawn + '.jpg');
        await page.screenshot({ path: f, type: 'jpeg', quality: 82 }); n++;
        if (drawn > 0 && best < 0) best = n - 1;
      }
      log(which, 'frames', n, 'first with the strike drawn', best);
      await page.waitForTimeout(1000);
      const shots = await c.evaluate(() => window.__shots || []).catch(() => []);
      const tpx = await c.evaluate((at) => ({ X: sx((at[0] + .5 + stagger(at[1])) * UI.tw) * DPR, Y: sy((at[1] + .9) * UI.th) * DPR, H: manH() * DPR }), r.at).catch(() => null);
      shots.forEach((u, i) => { fs.writeFileSync(path.join(OUT, PROFILE + '_' + which + '_strike_' + i + '.png'), Buffer.from(u.split(',')[1], 'base64')); });
      const seq = await c.evaluate(() => window.__seq || []).catch(() => []), sd = path.join(OUT, PROFILE + '_' + which + '_seq'); fs.mkdirSync(sd, { recursive: true });
      seq.forEach((q, i) => fs.writeFileSync(path.join(sd, String(i).padStart(3, '0') + '.png'), Buffer.from(q.u.split(',')[1], 'base64')));
      fs.writeFileSync(path.join(sd, 'times.json'), JSON.stringify(seq.map(q => Math.round(q.t - seq[0].t))));
      log(which, 'sequence frames', seq.length);
      if (tpx) fs.writeFileSync(path.join(OUT, PROFILE + '_' + which + '_strike_at.json'), JSON.stringify(tpx));
      log(which, 'strike frames copied', shots.length);
      await page.waitForTimeout(1200);
      /* the shield close up after: his tile, from the fight's own camera */
      const box = await c.evaluate((at) => { const X = sx((at[0] + .5 + stagger(at[1])) * UI.tw), Y = sy((at[1] + .9) * UI.th), h = manH(); return { x: X - h * .8, y: Y - h * 1.3, w: h * 1.6, h: h * 1.6 }; }, r.at).catch(() => null);
      const fe = await c.frameElement(), fb = await fe.boundingBox();
      if (box && fb) await page.screenshot({ path: path.join(OUT, PROFILE + '_' + which + '_after_close.png'), clip: { x: Math.max(0, fb.x + box.x), y: Math.max(0, fb.y + box.y), width: Math.max(20, box.w), height: Math.max(20, box.h) } }).catch(e => log('clip', e.message));
      await page.screenshot({ path: path.join(OUT, PROFILE + '_' + which + '_after.jpg'), type: 'jpeg', quality: 82 });
      const after = await c.evaluate(() => ({ saves: (UI.saves || []).length, drawn: UI.saveDrawn | 0, bullets: (UI.bullets || []).slice(-4) })).catch(() => null);
      log(which, 'after', JSON.stringify(after));
      await c.evaluate(() => { UI.pinched = false; }).catch(() => null);
    }
  } catch (e) { log('ERR', String(e).slice(0, 300)); }
  log('errs', JSON.stringify(errs.slice(0, 5)));
  await d.close();
})();
