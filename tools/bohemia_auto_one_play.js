#!/usr/bin/env node
/* AUTO ONE (VAMILY rule 640(a)(b), ask rows 1142 and 1143): his day-52 save on the live demo (the coordinator's late save: 44,000
   batteries, his company at level 9), a road fight off the town, played with REAL TAPS on the phone and the board, pictures at each
   step. node tools/bohemia_auto_one_play.js <profile> <outdir> [json]
     profile  phone_portrait | phone_landscape | widescreen (standing screen law 17)
   Steps: the line-up (FIGHT | AUTO), FIGHT, his first turn (END TURN | AUTO), a tap on AUTO's half (it runs: STOP lit, END TURN dim),
   a tap on one of his men who acts later (the ring on his face), AUTO plays on and stops at that man's turn (his hand), AUTO again and
   a tap on the END TURN half (it stops at once). On the build before (no AUTO half) the old AUTO icon is pressed and the same man is
   tapped: the tool reports what happened. Prints one JSON line (and writes it to [json] when given). */
'use strict';
const path = require('path'), fs = require('fs');
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const PROFILE = process.argv[2] || 'phone_portrait', OUT = process.argv[3] || '.', JOUT = process.argv[4] || null;
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const R = { profile: PROFILE, steps: [] }, errs = [];
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: false, engage: false, arm });
  const page = d.page, fr = d.fr, touch = PROFILE !== 'widescreen';
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const shot = async n => { const f = path.join(OUT, PROFILE + '_' + n + '.png'); await page.screenshot({ path: f }); R.steps.push(n); };
  const tap = async (x, y) => { if (touch) await page.touchscreen.tap(x, y); else await page.mouse.click(x, y); };
  const rectOf = sel => page.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
    return r.width && cs.display !== 'none' && cs.visibility !== 'hidden' ? { x: r.x, y: r.y, w: r.width, h: r.height, cx: r.x + r.width / 2, cy: r.y + r.height / 2, text: (e.textContent || '').trim(), cls: e.className, dis: !!e.disabled } : null; }, sel);
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    await sleep(2500);
    const ff = await drive.roadFightOffTheTown(d, null, 90000);
    if (!ff) throw new Error('no road fight handed over');
    await sleep(3500);
    const frameAt = async () => page.evaluate(() => { const e = document.getElementById('fightFrame'); const r = e.getBoundingClientRect(); return { x: r.x, y: r.y }; });
    const half = !!(await rectOf('#bohphone .fight .fau'));
    R.build = half ? 'after' : 'before';
    const autoSel = half ? '#bohphone .fight .fau' : '#bohphone .fight .fc[data-c=auto]';
    /* 1. the line-up (the phone's big row says FIGHT once the line-up is its screen) */
    for (let i = 0; i < 80; i++) { const g = await rectOf('#bohphone .fight .fgo'); if (g && /FIGHT/.test(g.text)) break; await sleep(250); }
    R.lineup = { go: await rectOf('#bohphone .fight .fgo'), auto: await rectOf(autoSel) };
    await shot('1_lineup');
    /* 2. FIGHT */
    { const g = R.lineup.go; if (g) await tap(g.cx, g.cy); }
    /* 3. his first turn by hand */
    let mine = false; for (let i = 0; i < 160 && !mine; i++) { mine = await ff.evaluate(() => { const u = FIGHT.current(); return !FIGHT.S.deploy && !!u && u.side === 'you' && !FIGHT_UI.auto && !FIGHT_UI.anim.length; }).catch(() => false); if (!mine) await sleep(250); }
    await sleep(700);
    R.turn = { go: await rectOf('#bohphone .fight .fgo'), auto: await rectOf(autoSel), round: await rectOf('#bohphone .fight .fcm'), mine };
    await shot('2_his_turn');
    /* 4. AUTO's half */
    { const a = R.turn.auto; if (a) await tap(a.cx, a.cy); }
    await sleep(900);
    R.running = { ui: await ff.evaluate(() => ({ auto: FIGHT_UI.auto, round: FIGHT.S.round })), go: await rectOf('#bohphone .fight .fgo'), auto: await rectOf(autoSel) };
    await shot('3_auto_runs');
    /* 5. a man of his whose turn comes later: his face (or body) tapped on the board */
    const pick = await ff.evaluate(() => {
      const S = FIGHT.S, cur = FIGHT.current(), order = S.order || [], at = order.indexOf(cur ? cur.id : null);
      const later = order.slice(at + 1).concat(order.slice(0, Math.max(0, at)));
      const his = later.map(i => FIGHT.byId(i)).filter(v => v && v.side === 'you' && FIGHT.onField(v) && FIGHT.fighter(v) && !v.decoy && v !== cur && v.morale !== 'Fleeing' && v._faceBox && v._faceBox.x !== undefined);
      const id = his[Math.min(2, his.length - 1)];   /* the third of his men still to come: AUTO has turns to play before his */
      if (!id) return null; const v = id, B = v._faceBox;
      return { id: v.id, name: v.name, x: B ? B.x + B.w / 2 : null, y: B ? B.y + B.h / 2 : null, roundNow: S.round };
    });
    R.pick = pick;
    if (pick && pick.x !== null) { const o = await frameAt(); await tap(o.x + pick.x, o.y + pick.y); }
    await sleep(500);
    R.marked = await ff.evaluate((id) => { const v = FIGHT.byId(id); return { mark: !!(FIGHT_UI.takeBack && FIGHT_UI.takeBack[id]), ring: !!(v && v._faceBox && v._faceBox.taken), auto: FIGHT_UI.auto }; }, pick ? pick.id : null).catch(e => String(e));
    await shot('4_marked');
    /* 6. AUTO plays on until his turn, then it is his */
    let back = null; const t0 = Date.now();
    while (Date.now() - t0 < 60000) {
      back = await ff.evaluate((id) => { const u = FIGHT.current(); return { auto: FIGHT_UI.auto, cur: u ? u.id : null, curName: u ? u.name : null, round: FIGHT.S.round, over: FIGHT.S.over, took: (FIGHT_UI.tookBack || []).slice(-1)[0] || null,
        passed: (FIGHT.S.log || []).filter(e => e.id === id && (e.t === 'attack' || e.t === 'step') && !e.free).length }; }, pick ? pick.id : null).catch(() => null);
      if (!back || back.over || !back.auto) break;
      await sleep(200);
    }
    R.back = back;
    await sleep(800);
    await shot('5_his_man_back');
    /* 7. AUTO again, then the END TURN half stops it at once */
    { const a = await rectOf(autoSel); if (a) await tap(a.cx, a.cy); }
    await sleep(400);
    const on2 = await ff.evaluate(() => FIGHT_UI.auto);
    const g2 = await rectOf('#bohphone .fight .fgo'); const tT = Date.now(); if (g2) await tap(g2.cx, g2.cy);
    let off2 = null; for (let i = 0; i < 20; i++) { off2 = await ff.evaluate(() => FIGHT_UI.auto); if (!off2) break; await sleep(50); }
    R.stopByEndTurnHalf = { autoWasOn: on2, autoNow: off2, ms: Date.now() - tT };
    await shot('6_stopped');
  } catch (e) { R.err = String(e).slice(0, 300); }
  R.errs = errs.slice(0, 5);
  console.log(JSON.stringify(R));
  if (JOUT) fs.writeFileSync(JOUT, JSON.stringify(R, null, 1));
  await d.close();
})();
