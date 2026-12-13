#!/usr/bin/env node
/* BOSSES TEN 12/13 (VAMILY rule 638 (a)(d)): EVERY BOSS'S BOARD AS IT OPENS, DRESSED OR PLAIN, on the fight's own page at phone size.
   For each boss: his fight's own orders (his board kind, the man and his band from records/target/bb/boss_act_one.json, the way
   slices/bohemia_bosses.js dress() hands them), the page's own start() (the board baked as the fight bakes it), then the camera the
   way his fingers move it (closer, on his line), one picture. PLAIN=1 deals the same board with the dressing file held back (the before).
   node tools/bohemia_bosses_ten_boards.js <tag> [boss names, comma separated] [profile]
   Pictures: records/target/bosses_ten/<tag>_board_<boss>.png; what each board stood: <tag>_boards.json */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const TAG = process.argv[2] || 'boards', WANT = process.argv[3] ? process.argv[3].split(',') : null, PROF = process.argv[4] || 'phone_portrait';
const OUT = path.join(ROOT, 'records/target/bosses_ten'); fs.mkdirSync(OUT, { recursive: true });
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const D = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/boss_act_one.json'), 'utf8')).bosses;
const menOf = b => { const band = [b.boss.kind].concat(b.crew || []); ((b.lair && b.lair.guards) || []).forEach(g => { for (let i = 0; i < (g.count | 0); i++) band.push(g.kind); }); return band; };
const optsOf = b => { const band = menOf(b); return { seed: 11, kind: b.board, night: !!process.env.NIGHT, formation: null, deploy: false, auto: false, speed: 1,
  boss: { n: b.n, kind: b.boss.kind, name: b.boss.name || b.n, title: b.boss.title || null, hp_x: +b.boss.hp_x || 1, weapon: b.boss.weapon || null, shield: b.boss.shield || null, look: b.boss.look || null, board: b.board, fixed: true },
  party: { band: band.slice(), count: band.length, days: (b.fixed && b.fixed.days) || 10, rolled: true, boss: true, faction: 'brigands', over: 1 } }; };

(async () => {
  const d = await open({ profile: PROF, file: 'BOHEMIA_FIGHT.html', bare: true, arm: 'window.FIGHT_OPTS={seed:3,speed:6,kind:"suburb",night:false}' });
  const p = d.page, errs = [], out = [];
  p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  for (let i = 0; i < 300; i++) { if (await p.evaluate(() => typeof FIGHT_UI !== 'undefined' && !!FIGHT_UI.board && 'bossBoards' in DB).catch(() => false)) break; await p.waitForTimeout(100); }
  const keep = await p.evaluate(() => { window.__BB_KEEP = DB.bossBoards; return !!DB.bossBoards; });
  for (const b of D) {
    if (!b.boss || !b.boss.kind || (WANT && WANT.indexOf(b.n) < 0)) continue;
    const r = await p.evaluate(async ([o, plain]) => {
      DB.bossBoards = plain ? null : window.__BB_KEEP;
      window.FIGHT_OPTS = o; await start();
      const S = FIGHT.S, B = S.boardDef, him = S.units.filter(u => u.boss)[0];
      /* the camera his fingers give it: closer, centred between his line and his place behind it */
      camMine(); UI.zoom = Math.min(UI.max || 9, UI.zoom * 2.4);
      const cx = (S.cols[1] + 1.4) * UI.tw, cy = ((him ? him.y : (S.h - 1) / 2) + 0.5) * UI.th; UI.cx = cx; UI.cy = cy; clampCam();
      const cnt = {}; (B.cover || []).forEach(c => { if (c.boss) cnt[c.piece] = (cnt[c.piece] | 0) + 1; });
      return { board: B.name, size: [S.w, S.h], cols: S.cols, dress: B.dress || null, his: cnt, him: him ? [him.x, him.y] : null };
    }, [optsOf(b), process.env.PLAIN === '1']);
    await p.waitForTimeout(1800);
    const slug = b.n.replace(/^THE /, '').toLowerCase().replace(/[^a-z]+/g, '_'), file = TAG + '_board_' + slug + '.png';
    await p.screenshot({ path: path.join(OUT, file), scale: 'css' });
    r.n = b.n; r.file = file; out.push(r);
    console.log(b.n, '|', r.board, '|', r.dress ? r.dress.placed + ' placed, ' + r.dress.high + ' high, ' + r.dress.fires + ' fires' : 'PLAIN');
  }
  await p.evaluate(() => { DB.bossBoards = window.__BB_KEEP; });
  fs.writeFileSync(path.join(OUT, TAG + '_boards.json'), JSON.stringify({ tag: TAG, profile: PROF, kept: keep, boards: out, errs }, null, 1));
  if (errs.length) console.log('errs', errs);
  await d.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
