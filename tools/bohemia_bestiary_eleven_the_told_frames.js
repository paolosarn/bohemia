#!/usr/bin/env node
/* BESTIARY ELEVEN 12/6 -- WHAT YOU ARE TOLD IS WHAT YOU FIGHT, ON THE GLASS (VAMILY rule 554). The shipped fight page at phone size,
   handed exactly what the board's job hands it ('get the cold box back': five of them, a crew of people, told people) on day 20 in the
   open desert, his sixth fight, the same seed. Run it on a worktree of main for the BEFORE frame (the road roll dealt a short-faced
   bear for the crew) and on this tree for NOW. Writes the frame to the box's temp folder (off the site, rule 512) and prints who stood.
   Nothing in the game reads this.
   node tools/bohemia_bestiary_eleven_the_told_frames.js <tag> [seed] */
'use strict';
const path = require('path'), os = require('os'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const TAG = process.argv[2] || 'now', SEED = +(process.argv[3] || 4), OVER = process.argv[4] ? JSON.parse(process.argv[4]) : null;   /* OVER: another hand-over to shoot ({ party, days, district }), e.g. ONE BUDGET A JOB's three-skull job */
const OUT = path.join(os.tmpdir(), 'bestiary11_told'); fs.mkdirSync(OUT, { recursive: true });
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
(async () => {
  const opts = { seed: SEED, speed: 1, deploy: false, formation: null, days: 20, act: 1, met: 5, metKinds: [], district: 'desert', roadDistrict: 'desert',
    party: { count: 5, faction: 'brigands', days: 20, difficulty: 1, act: 1, told: 'people' } };
  if (OVER) Object.assign(opts, OVER);
  const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, arm: 'window.FIGHT_OPTS=' + JSON.stringify(opts) });
  const p = d.page;
  try {
    await p.waitForFunction(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board && FIGHT.S.round && performance.now() > FIGHT_UI.openUntil, null, { timeout: 60000 });
    await p.waitForTimeout(1200);
    const r = await p.evaluate(() => ({ faction: FIGHT.S.roadFaction || null, told: FIGHT.S.told || null,
      them: FIGHT.S.units.filter(u => u.side === 'them').map(u => u.name || u.kind), kinds: FIGHT.S.units.filter(u => u.side === 'them').map(u => u.kind) }));
    /* the camera on theirs: the middle of their side */
    await p.evaluate(() => { const t = FIGHT.S.units.filter(v => v.side === 'them'); if (!t.length) return; const x = t.reduce((a, u) => a + u.x, 0) / t.length, y = t.reduce((a, u) => a + u.y, 0) / t.length;
      FIGHT_UI.cx = (x + 0.5) * FIGHT_UI.tw; FIGHT_UI.cy = (y + 0.5) * FIGHT_UI.th; });
    await p.waitForTimeout(800);
    const shot = path.join(OUT, 'BESTIARY11_' + TAG.toUpperCase() + '.png');
    await p.screenshot({ path: shot });
    console.log(JSON.stringify(Object.assign(r, { shot }), null, 1));
  } finally { await d.close(); }
})().catch(e => { console.error(e); process.exit(1); });
