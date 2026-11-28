#!/usr/bin/env node
/* HOME BASE 6, 11/28/26: HIS PLACE, SHARP AND WALKING: its VOTE card (VAMILY rule 496(d), ask row 789: 'as good looking as loading
   screens... no one was walking around... more pixels'). His place planted with his four buildings, opened by the map's own door, and
   the one camera filmed as it is for ten seconds, then close on the plots and the walks for twelve, upright then sideways: his buildings made at the loading screen's size, his people
   walking the yard walk and the gate walk. The clip is made by the same composer as the flow's cards
   (tools/bohemia_home_base_your_place_is_easy_card_11_27_26.py).
   Writes records/target/home_base/his_place_sharp_and_walking.mp4 and records/target/vote_first/home-base-sharp-and-walking-11-28.webp.
   Run: node tools/bohemia_home_base_sharp_and_walking_card_11_28_26.js --only phone_portrait, then --only phone_landscape. */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process');
const ROOT = path.dirname(__dirname), OUT = path.join(ROOT, 'records/target/home_base'), FR = path.join(require('os').tmpdir(), 'hb6-sharp-frames');
fs.mkdirSync(FR, { recursive: true });
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const PROFS = ['phone_portrait', 'phone_landscape'].filter(p => !arg('--only') || p === arg('--only'));
(async () => {
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
  for (const prof of PROFS) {
    const dir = path.join(FR, prof); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    const d = await drive.open({ profile: prof, keepCards: true, beforeTap: async (pg) => {
      for (let i = 0; i < 120; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
      await pg.waitForTimeout(1500); await throughTheTitle(pg); await pg.waitForTimeout(1800); } });
    const P = d.page, F = d.fr;
    for (let i = 0; i < 60; i++) { if (await F.evaluate(() => !!(window.BohemiaHome && BohemiaHome.data())).catch(() => false)) break; await P.waitForTimeout(250); }
    await require(path.join(ROOT, 'tools/bohemia_home_earned.js')).install(F);   /* rule 497: earned first */
    await F.evaluate(() => { try { loopClose(); } catch (e) {} DAY.day = 2; let at = null; const x0 = city.x, y0 = city.y;
      for (let r = 0; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const c = BohemiaHomeMap.choose(x, y); if (c && c.g && c.g.ok) { at = [c.x, c.y]; break; } }
      BohemiaHomeMap.plantAt(at[0], at[1]); const w = wagonGet() || {}; w.tape = 60; w.food = 12; wagonPut(w); window.__HOME_EARN(true); ['grinder', 'forge', 'yard', 'lookout'].forEach(b => BohemiaHomeMap.placeBuild(b)); DAY.day = 3;
      BohemiaHomeMap.goIn(); });
    for (let i = 0; i < 100; i++) { await P.waitForTimeout(400); if (await F.evaluate(() => BohemiaHomeMap.flowFacts().inside)) break; }
    await P.waitForTimeout(6000);
    const frames = [], t0 = Date.now(); let n = 0;
    while (Date.now() - t0 < 10000) { const f = path.join(dir, String(n++).padStart(4, '0') + '.jpg'); await P.screenshot({ path: f, type: 'jpeg', quality: 85, scale: 'css' }); frames.push({ f, t: Date.now() - t0 }); await P.waitForTimeout(90); }
    /* then close: the plots and the walks only, at the phone's own pixels (the same footage, nothing added), so the walkers and the
       buildings read on the card */
    const vw = P.viewportSize(), clip = vw.width < vw.height ? { x: 0, y: Math.round(vw.height * .44), width: vw.width, height: Math.round(vw.height * .3) } : { x: 0, y: Math.round(vw.height * .3), width: Math.round(vw.width * .66), height: Math.round(vw.height * .62) };
    const t1 = Date.now();
    while (Date.now() - t1 < 12000) { const f = path.join(dir, String(n++).padStart(4, '0') + '.jpg'); await P.screenshot({ path: f, type: 'jpeg', quality: 88, scale: 'device', clip }); frames.push({ f, t: Date.now() - t0 }); await P.waitForTimeout(60); }
    fs.writeFileSync(path.join(dir, 'film.json'), JSON.stringify({ prof, frames, taps: [] }, null, 1)); console.log(prof, frames.length, 'frames');
    await d.close();
  }
  const have = ['phone_portrait', 'phone_landscape'].filter(p => fs.existsSync(path.join(FR, p, 'film.json')));
  if (have.length < 2) { console.log('frames for', have.join(','), '- run the other way, then the clip is made'); process.exit(0); }
  const py = fs.readFileSync(path.join(ROOT, 'tools/bohemia_home_base_your_place_is_easy_card_11_27_26.py'), 'utf8');
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ films: have.map(p => path.join(FR, p, 'film.json')), out: path.join(OUT, 'his_place_sharp_and_walking.mp4'),
    first: path.join(ROOT, 'records/target/vote_first/home-base-sharp-and-walking-11-28.webp'), tmp: FR, title: 'HIS PLACE, SHARP, HIS PEOPLE WALKING', speed: 1 })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(-800));
  process.exit(r.status || 0);
})().catch(e => { console.error(e); process.exit(1); });
