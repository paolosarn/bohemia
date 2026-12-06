#!/usr/bin/env node
/* BESTIARY TEN 12/6 -- THE TRUCK'S ROWS, ON THE GLASS (VAMILY rule 517): the shipped fight page at phone size, his man with a
   two-handed hammer (the late two-hander, his line's weapon) on day 70, a real finger on the target, and the aim's own words: one
   blow's armour and health and how many blows drop him (the fight's preview, rule 120(b)). Two targets: a Harrington's goat (a
   60 to 80 kg animal) and a keeper feral (a man). Run it on a worktree of main for the BEFORE frames (the days gave the goat 500
   health and the feral an orc's 250) and on this tree for NOW. Writes two frames to the box's temp folder (off the site, rule 512)
   and prints what the aim said. Nothing in the game reads this.
   node tools/bohemia_bestiary_ten_the_truck_frames.js <tag> */
'use strict';
const path = require('path'), os = require('os'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const TAG = process.argv[2] || 'now';
const OUT = path.join(os.tmpdir(), 'bestiary10_truck'); fs.mkdirSync(OUT, { recursive: true });
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
(async () => {
  const out = {};
  for (const kind of ['harringtons_goat', 'keeper_feral']) {
    const opts = { seed: 5, speed: 1, kind: 'suburb', flat: true, deploy: false, formation: null, days: 70, band: [kind] };
    const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, arm: 'window.FIGHT_OPTS=' + JSON.stringify(opts) });
    const p = d.page;
    try {
      await p.waitForFunction(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board && FIGHT.S.round && performance.now() > FIGHT_UI.openUntil, null, { timeout: 40000 });
      for (let i = 0; i < 80; i++) { const st = await p.evaluate(() => { const u = FIGHT.current(); return !u ? 'none' : u.side === 'you' && !FIGHT_UI.anim.length ? 'mine' : u.side === 'you' ? 'busy' : 'theirs'; });
        if (st === 'mine') break; if (st === 'theirs') await p.touchscreen.tap(200, 420); await p.waitForTimeout(150); }
      await p.evaluate(() => { const S = FIGHT.S, u = FIGHT.current(), t = S.units.filter(v => v.side === 'them')[0];
        const ham = DB.weapons.rows.filter(w => w.id === 'two_handed_hammer')[0]; u.weapon = ham; u.shield = null; u.job = ham.class;
        S.units.forEach(v => { if (v.side === 'them' && v !== t) v.fled = true; });
        u.x = 14; u.y = 6; t.x = 15; t.y = 6; S.order = [u.id, t.id]; S.idx = 0; u.ap = u.apTurn; u.fat = 0; u.begun = true;
        FIGHT_UI.anim = []; FIGHT_UI.glide = null; FIGHT_UI.pend = null; FIGHT_UI.cx = (u.x + 1) * FIGHT_UI.tw; FIGHT_UI.cy = (u.y + .5) * FIGHT_UI.th; });
      await p.waitForTimeout(400);
      const s = await p.evaluate(() => { const t = FIGHT.S.units.filter(v => v.side === 'them')[0]; return { x: sx((t.x + .5) * FIGHT_UI.tw), y: sy((t.y + .5) * FIGHT_UI.th) }; });
      await p.touchscreen.tap(s.x, s.y); await p.waitForTimeout(500);
      const r = await p.evaluate(() => { const e = document.getElementById('say'), u = FIGHT.current(), t = FIGHT.S.units.filter(v => v.side === 'them')[0], pv = FIGHT.preview(u, t);
        return { say: e ? e.innerText : '', hp: t.hpMax, armB: t.armBMax, armH: t.armHMax, name: t.name, weapon: u.weapon.name, blows: pv.blows, one: { hp: pv.hp, armour: pv.armour } }; });
      const shot = path.join(OUT, 'BESTIARY10_' + TAG.toUpperCase() + '_' + kind.toUpperCase() + '.png');
      await p.screenshot({ path: shot });
      out[kind] = Object.assign(r, { shot });
    } finally { await d.close(); }
  }
  console.log(JSON.stringify(out, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
