#!/usr/bin/env node
/* THE MEN FROM CAMP ARE DRAWN (MEMORY ONE 12/14, ask rows 1170 and 1176; Paolo 12/14 on his iPhone: 'when i use the formation that
   people like showed up invisible bro was mad strange', and on his laptop: 'look at this invisible guy after the formation template man
   cmon!!!'). Record: records/BOHEMIA_MEMORY_ONE_THE_MEN_FROM_CAMP_12_14_26.md. The fix: slices/BOHEMIA_FIGHT.html
   __THE_MEN_FROM_CAMP_ARE_DRAWN__ (a man drawn with no sheet asks for it; a line that stands men asks every one; a failed sheet asked again).

   THE BUG, MEASURED: a fight that opens on a saved line (the last line he used) stands only that line's men and loads only their sheets;
   EVERYONE, a face dragged in from CAMP or another line stood men whose body sheets were never asked for: a face chip on the board and
   nothing under it, the whole fight (a line of one, then EVERYONE: 11 of 12 missing).

   Played on the demo from his late save (day 52, twelve men, the coordinator's seeding), a road fight off the town, the real fight page:
     M1 a saved line of the main man alone, picked: the fight opens on it, one man stands, eleven at camp
     M2 EVERYONE: inside 5 s every standing man of his has his body's sheet AND is drawn with it (the fight's own sheetOf answered for him
        on a drawn frame), none drawn as nothing
     M3 a man sent to camp and brought back, and another line of two: every standing man drawn with his sheet
     M4 the real picture: the glass with his men against the same glass drawn without them, at least 1,200 device pixels a man
     P1 PLANTED: window.__CAMP_SHEETS_OLD = true (the fight as it was): M2's check goes RED (men stand with no sheet) and M4's pixels
        fall under 40% of the fixed run's
     A1 the fight page threw nothing
   node gates/the_men_from_camp_are_drawn_gate.js [--profile phone_portrait|phone_landscape|widescreen] [--shoot <dir>]   (about 5 minutes) */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const PROFILE = arg('profile', 'phone_portrait'), SHOOT = arg('shoot', '');
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];

/* the men of his standing now, each: has his sheet, and was drawn with it on a frame since the probe was reset */
const READ = () => {
  const P = window.__CAMP_PROBE || {}, S = FIGHT.S, mine = S.units.filter((v) => (S.squad || []).indexOf(v) >= 0 && v.x >= 0 && !v.dead);
  return { line: S.lineId, standing: mine.length, camp: (S.camp || []).length,
    noSheet: mine.filter((v) => !UI.imgs['fight_rig/' + lookOf(v).file]).map((v) => v.name),
    notDrawn: mine.filter((v) => !P[v.id]).map((v) => v.name) };
};
/* every frame from now: which men the fight's sheetOf answered with a sheet (a man with none is drawn as nothing) */
const PROBE = () => {
  window.__CAMP_PROBE = {};
  if (!window.__CAMP_PROBE_ON) { window.__CAMP_PROBE_ON = 1; const so = sheetOf;
    sheetOf = function (v) { const r = so.apply(this, arguments); if (r && v) window.__CAMP_PROBE[v.id] = 1; return r; }; }
  return true;
};
async function run(plant) {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}"
    + (plant ? '\nwindow.__CAMP_SHEETS_OLD = true;' : '');
  const d = await drive.open({ profile: PROFILE, fog: false, engage: true, arm });
  const fr = d.fr, page = d.page, errs = [], R = {};
  page.on('pageerror', (e) => { if (/BOHEMIA_FIGHT/.test(String(e.stack || ''))) errs.push(String(e).slice(0, 160)); });
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map((h) => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach((m) => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
      localStorage.setItem('bohemia.lines.v1', JSON.stringify({ pick: 'l1', lines: [{ id: 'l1', name: 'LINE 1', placed: [] }], next: 2 }));   /* the main man alone, picked */
    }, [HIRES]);
    await page.waitForTimeout(3000);
    const ff = await drive.roadFightOffTheTown(d, null, 120000);
    if (!ff) throw new Error('no road fight came up');
    await page.waitForTimeout(5000);
    if (plant) await ff.evaluate(() => { window.__CAMP_SHEETS_OLD = true; });
    R.open = await ff.evaluate(READ);
    await ff.evaluate(PROBE);
    R.everyoneUsed = await ff.evaluate(() => FIGHT.lineUse('everyone'));
    await page.waitForTimeout(5000);
    await ff.evaluate(PROBE); await page.waitForTimeout(1500);
    R.everyone = await ff.evaluate(READ);
    if (SHOOT) await page.screenshot({ path: path.join(SHOOT, 'men_from_camp_' + PROFILE + (plant ? '_planted' : '') + '.png') });
    /* the real picture: the glass now against the same glass with his men taken off it for one frame */
    R.pixels = await ff.evaluate(() => {
      const S = FIGHT.S, mine = S.units.filter((v) => (S.squad || []).indexOf(v) >= 0 && v.x >= 0 && !v.dead);
      draw(performance.now());
      const g = cv.getContext('2d'), a = g.getImageData(0, 0, cv.width, cv.height).data;
      const keep = mine.map((v) => [v, v.x]); mine.forEach((v) => { v.__gx = v.x; });
      const so = sheetOf; sheetOf = function (v) { return mine.indexOf(v) >= 0 ? null : so.apply(this, arguments); };
      const ra = window.__CAMP_SHEETS_OLD; window.__CAMP_SHEETS_OLD = true;
      try { draw(performance.now()); } finally { sheetOf = so; window.__CAMP_SHEETS_OLD = ra; }
      const b = g.getImageData(0, 0, cv.width, cv.height).data;
      let changed = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 24) changed++;
      draw(performance.now());
      return { men: mine.length, changedPx: changed, perMan: Math.round(changed / Math.max(1, mine.length)) };
    });
    if (!plant) {
      /* a man to camp and back, then a line of two */
      R.campBack = await ff.evaluate(() => { const S = FIGHT.S, u = S.squad.filter((v) => !v.main && v.x >= 0)[0]; if (!u) return 'none';
        const a = FIGHT.toCamp(u), b = FIGHT.fromCamp(u); return a + ',' + b; });
      await page.waitForTimeout(2000); await ff.evaluate(PROBE); await page.waitForTimeout(1500);
      R.afterCampBack = await ff.evaluate(READ);
      R.lineTwo = await ff.evaluate(() => { const l = FIGHT.lineNew(); const S = FIGHT.S, u = S.camp[0]; return (l ? l.id : 'none') + ',' + (u ? FIGHT.fromCamp(u) : 'nobody'); });
      await page.waitForTimeout(2000); await ff.evaluate(PROBE); await page.waitForTimeout(1500);
      R.lineTwoRead = await ff.evaluate(READ);
    }
  } catch (e) { R.err = String(e).slice(0, 300); }
  R.errs = errs;
  await d.close();
  return R;
}

(async () => {
  console.log('THE MEN FROM CAMP ARE DRAWN (' + PROFILE + ')');
  const A = await run(false);
  if (A.err) console.log('  run: ' + A.err);
  const o = A.open || {}, e = A.everyone || {}, c = A.afterCampBack || {}, t = A.lineTwoRead || {};
  ok('M1 the fight opens on his saved line of one: one stands, the rest at camp', o.line === 'l1' && o.standing === 1 && o.camp >= 8, JSON.stringify(o));
  ok('M2 EVERYONE: every standing man has his sheet and is drawn with it', e.line === 'everyone' && e.standing >= 9 && !e.noSheet.length && !e.notDrawn.length,
    'standing ' + e.standing + ', no sheet ' + JSON.stringify(e.noSheet) + ', not drawn ' + JSON.stringify(e.notDrawn));
  ok('M3 a man to camp and back, then a new line of two: every standing man drawn', A.campBack === 'true,true' && c.standing === e.standing && !c.noSheet.length && !c.notDrawn.length
    && t.standing === 2 && !t.noSheet.length && !t.notDrawn.length, A.campBack + ' ' + JSON.stringify(c) + ' / ' + A.lineTwo + ' ' + JSON.stringify(t));
  const px = A.pixels || {};
  ok('M4 the real picture: his men are on the glass (the glass with them against it without them)', px.men >= 9 && px.perMan >= 1200, JSON.stringify(px));
  ok('A1 the fight page threw nothing', !(A.errs || []).length, JSON.stringify((A.errs || []).slice(0, 3)));
  const P = await run(true), pe = P.everyone || {}, pp = P.pixels || {};
  ok('P1 PLANTED (the fight as it was): M2 goes red, men stand with no sheet, and the glass holds under 40% of the fixed run\'s men', pe.standing >= 9 && pe.noSheet.length >= 5 && pp.perMan < 0.4 * (px.perMan || 0),
    'no sheet ' + (pe.noSheet || []).length + ' of ' + pe.standing + ', pixels a man ' + pp.perMan + ' against ' + px.perMan);
  console.log((fail ? 'FAIL' : 'PASS') + ' ' + pass + '/' + fail);
  process.exit(fail ? 1 : 0);
})();
