#!/usr/bin/env node
/* AUTO ONE (VAMILY rule 640(c), ask row 1144): his day-52 save on the live demo, a road fight off the town, his main man made the one
   who can take anything (a greataxe, 130 health, plate 300 and 260, the skills of a man who started with hella stats), AUTO from the
   first turn; the picture the moment the first man of his stands beside one of theirs, and who it was.
   node tools/bohemia_auto_one_lead_shot.js <profile> <outdir> [json] */
'use strict';
const path = require('path'), fs = require('fs');
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const PROFILE = process.argv[2] || 'phone_portrait', OUT = process.argv[3] || '.', JOUT = process.argv[4] || null;
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const R = { profile: PROFILE }, errs = [];
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: false, engage: false, arm });
  const page = d.page, fr = d.fr;
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => { localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {} DAY.day = 52; loopSettleBats(44000, 'late save'); }, [HIRES]);
    await sleep(2000);
    const ff = await drive.roadFightOffTheTown(d, null, 90000);
    if (!ff) throw new Error('no road fight handed over');
    await sleep(2500);
    R.set = await ff.evaluate(() => {
      const S = FIGHT.S, W = DB.weapons.rows, w = id => Object.assign({}, W.filter(r => r.id === id)[0]);
      const mine = S.units.filter(u => u.side === 'you' && FIGHT.onField(u)), main = mine.filter(u => u.main)[0];
      main.weapon = w('greataxe'); main.bag = []; main.hpMax = main.hp = 130; main.armB = main.armBMax = 300; main.armH = main.armHMax = 260; main.mskill = 95; main.mdef = 30; main.rdef = 30; main.shield = null;
      const K = ['military_cleaver', 'boar_spear', 'handaxe', 'morning_star', 'falchion', 'military_pick', 'scramasax', 'hatchet', 'boar_spear']; let k = 0;
      mine.forEach(u => { if (u === main) return; if (!u.weapon || /Fists/.test(u.weapon.name || '')) u.weapon = w(K[k++ % K.length]); if (!(u.armB > 0)) { u.armB = u.armBMax = 95; u.armH = u.armHMax = 70; } });
      try { wearFacesAgain(); } catch (e) {}
      return { main: main.name, at: [main.x, main.y] };
    });
    await ff.evaluate(() => { document.getElementById('bauto').click(); });
    let hit = null; const t0 = Date.now();
    while (Date.now() - t0 < 90000) {
      hit = await ff.evaluate(() => { const S = FIGHT.S, near = u => S.units.filter(t => t.side !== 'you' && FIGHT.onField(t) && t.morale !== 'Fleeing').reduce((m, t) => Math.min(m, Math.max(Math.abs(t.x - u.x), Math.abs(t.y - u.y))), 99);
        const mine = S.units.filter(u => u.side === 'you' && FIGHT.onField(u)), m = mine.filter(u => near(u) === 1);
        if (!m.length) return null;
        const main = mine.filter(u => u.main)[0], others = mine.filter(u => !u.main && u.weapon && !FIGHT._t.isRanged(u.weapon)).map(near);
        return { first: m.map(u => u.main ? 'MAIN' : u.name), round: S.round, mainNear: near(main), othersNearest: Math.min.apply(null, others), best: (FIGHT._t.bestMan ? (FIGHT._t.bestMan('you') || {}).name : null) || null }; });
      if (hit) break; await sleep(120);
    }
    R.hit = hit;
    await ff.evaluate(() => { try { document.getElementById('bauto').click(); } catch (e) {} });
    await sleep(300);
    await page.screenshot({ path: path.join(OUT, PROFILE + '_lead.png') });
  } catch (e) { R.err = String(e).slice(0, 300); }
  R.errs = errs.slice(0, 5);
  console.log(JSON.stringify(R));
  if (JOUT) fs.writeFileSync(JOUT, JSON.stringify(R, null, 1));
  await d.close();
})();
