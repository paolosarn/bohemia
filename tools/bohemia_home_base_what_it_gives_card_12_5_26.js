#!/usr/bin/env node
/* HOME BASE 8, 12/5/26: WHAT A SPOT GIVES, AND WHERE IT IS EARNED: its VOTE card, a clip that PLAYS IT by real taps (plan A2's rest and ask
   row 804; VAMILY rules 492(a), 497(c), 343). A new game on the demo, once upright and once sideways:
   (1) day 2 on the map, LOOK FOR GROUND on ground that cannot be planted: the panel's SIX marks (water, power, road, safe, and now SCRAP and
       FOOD, counted off the blocks round it) and the nearest town; he has been in that town: its chip says its board's jobs;
   (2) his place planted beside him, THE SMITH found by his sign three blocks off, GO IN, a lot, MORE, a real tap on the greyed FORGE: his
       man says how, then WHERE ('THE SMITH is 3 blocks east. On your map.'); LEAVE, and the map carries a FORGE pin there.
   Writes records/target/home_base/your_place_what_it_gives.mp4 and records/target/vote_first/home-base-what-it-gives-12-5.webp, through
   the clip maker of tools/bohemia_home_base_your_place_is_easy_card_11_27_26.py (the same square, rings where the finger went).
   Run: node tools/bohemia_home_base_what_it_gives_card_12_5_26.js --only phone_portrait, then --only phone_landscape; --clip remakes it. */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process');
const ROOT = path.dirname(__dirname), OUT = path.join(ROOT, 'records/target/home_base');
fs.mkdirSync(OUT, { recursive: true });
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const PROFS = ['phone_portrait', 'phone_landscape'].filter(p => !arg('--only') || p === arg('--only'));
const CLIP = { mp4: 'your_place_what_it_gives.mp4', first: 'home-base-what-it-gives-12-5.webp', tmp: 'hb8-gives-frames', title: 'WHAT A SPOT GIVES, AND WHERE' };
const FR = path.join(require('os').tmpdir(), CLIP.tmp); fs.mkdirSync(FR, { recursive: true });

async function film(prof) {
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
  const GL = require(path.join(ROOT, 'tools/bohemia_your_place_glass.js'));
  const DESK = require(path.join(ROOT, 'tools/bohemia_home_desk.js'));
  const dir = path.join(FR, prof); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const d = await drive.open({ profile: prof, keepCards: true, beforeTap: async (pg) => {
    for (let i = 0; i < 120; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
    await pg.waitForTimeout(1500); await throughTheTitle(pg); await pg.waitForTimeout(1800); } });
  const P = d.page, F = d.fr;
  for (let i = 0; i < 60; i++) { if (await F.evaluate(() => !!(window.BohemiaHome && BohemiaHome.data() && window.__YOUR_PLACE)).catch(() => false)) break; await P.waitForTimeout(250); }
  await F.evaluate(() => { try { loopClose(); } catch (e) {} }); await P.waitForTimeout(1500);
  /* the gate's start: ground that cannot be planted, better ground nearest */
  await F.evaluate(() => { const x0 = city.x, y0 = city.y, c = [];
    for (let r = 0; r < 16 && c.length < 30; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
      const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && !ch.g.ok) c.push([x, y]); }
    let best = null; c.forEach(p => { city.x = p[0]; city.y = p[1]; const b = BohemiaHomeMap.state().better; if (b && (!best || b.d < best.d)) best = { at: p, d: b.d }; });
    if (best) { city.x = best.at[0]; city.y = best.at[1]; } else { city.x = x0; city.y = y0; } window.HUNT_T0 = performance.now() - 120000; DAY.day = 2; try { render(); } catch (e) {} });
  /* the shell's first-play hints switched off by the game's own setting (they take the face slot: one face at a time) */
  await P.evaluate(() => { try { if (window.BohemiaCrashbox && BohemiaCrashbox.setHints) BohemiaCrashbox.setHints(false); } catch (e) {} });
  const frames = [], taps = [], t0 = Date.now(); let on = true, n = 0, cap = null;
  const rec = (async () => { while (on) { const t = Date.now() - t0, f = path.join(dir, String(n++).padStart(4, '0') + '.jpg');
    try { await P.screenshot({ path: f, type: 'jpeg', quality: 80, scale: 'css' }); frames.push({ f, t, cap }); } catch (e) {} await P.waitForTimeout(120); } })();
  const tap = async (id, settle) => { await GL.until(F, [], 20000); const b = await GL.button(P, F, id); if (!b) return null; taps.push({ t: Date.now() - t0, x: b.x, y: b.y }); await P.touchscreen.tap(b.x, b.y); await P.waitForTimeout(settle || 900); return b; };
  const hold = ms => P.waitForTimeout(ms);
  /* (1) the six marks, then the jobs once he has been in the nearest town */
  await GL.until(F, 'offer', 40000); await hold(2500); await tap('look');
  await F.evaluate(() => { const ft = document.querySelector('#yourplace .facts .ft'), t = ft && ft.dataset.town, b = t && ctBases()[t]; if (b && !BohemiaHisMap.visitedAt(0, 0, t)) BohemiaHisMap.visitedSeen(t, DAY.day, [b.x | 0, b.y | 0]); });
  await GL.until(F, ['bad', 'good'], 20000); cap = 'SIX MARKS: SCRAP AND FOOD COUNTED NEAR'; await hold(4500);
  cap = 'A TOWN HE HAS BEEN IN: ITS BOARD\'S JOBS'; await hold(4000); cap = null;
  /* (2) his place, THE SMITH found three blocks off, the greyed FORGE */
  const at = await F.evaluate(() => { let at = null; const x0 = city.x, y0 = city.y;
    for (let r = 0; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const c = BohemiaHomeMap.choose(x, y); if (c && c.g && c.g.ok) { at = [c.x, c.y]; break; } }
    BohemiaHomeMap.plantAt(at[0], at[1]); city.x = at[0]; city.y = at[1]; BohemiaHisMap.state().boss.found['THE SMITH'] = { x: at[0] + 3, y: at[1] }; try { render(); } catch (e) {} return at; });
  await GL.until(F, 'planted', 30000); cap = 'PLANTED; THE SMITH FOUND BY HIS SIGN'; await hold(2500); cap = null; await tap('in', 1200);
  let fr = null; for (let i = 0; i < 80 && !fr; i++) { await P.waitForTimeout(400); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!(window.__HOME_FEED && window.__HOME_FEED.on) && !!window.__HOME_PLOTS_DRAWN(); } catch (e) { return false; } }).catch(() => false)) { fr = x; break; } }
  if (fr) { const sfb = await (await fr.frameElement()).boundingBox();
    for (let i = 0; i < 40; i++) { if (await fr.evaluate(() => { const a = document.getElementById('arrive'); return !(a && a.classList.contains('on')); }).catch(() => false)) break; await P.waitForTimeout(250); }
    await hold(2000);
    const w = await fr.evaluate(() => { const w = BohemiaSettlement.where('build'); return w ? [w.x, w.y] : null; });
    if (w) { taps.push({ t: Date.now() - t0, x: sfb.x + w[0], y: sfb.y + w[1] }); await P.touchscreen.tap(sfb.x + w[0], sfb.y + w[1]); await hold(1600); }
    await DESK.more(P, fr, 1200);
    const fg = await fr.evaluate(() => { const e = document.querySelector('#sbody .act[data-place="forge"]'); if (!e) return null; e.scrollIntoView({ block: 'center' }); return true; }); await hold(600);
    const b = fg && await fr.evaluate(() => { const e = document.querySelector('#sbody .act[data-place="forge"]'); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    if (b) { taps.push({ t: Date.now() - t0, x: sfb.x + b[0], y: sfb.y + b[1] }); await P.touchscreen.tap(sfb.x + b[0], sfb.y + b[1]); }
    cap = 'A LOCKED BUILDING SAYS WHERE'; await hold(6500); cap = null;
    await fr.evaluate(() => { const c = document.getElementById('close'); if (c && BohemiaSettlement.state.open) c.click(); }); await hold(700);
    await F.evaluate(() => { try { loopClose(); } catch (e) {} }); await hold(1500);
    await F.evaluate(() => { const w = window.__HOME_EARN_WHERE; if (w && w.at) { city.x = w.at[0]; city.y = w.at[1] + 1; } try { render(); } catch (e) {} });
    try { await d.pinchIn(); } catch (e) {}
    cap = 'ON HIS MAP: A FORGE PIN'; await hold(4500); cap = null; }
  on = false; await rec;
  const said = await GL.state(F), where = await F.evaluate(() => window.__HOME_EARN_WHERE || null);
  await d.close();
  fs.writeFileSync(path.join(dir, 'film.json'), JSON.stringify({ prof, frames, taps, said: said && said.said, where }, null, 1));
  console.log(prof, frames.length, 'frames', taps.length, 'taps', ((Date.now() - t0) / 1000).toFixed(0) + ' s', JSON.stringify(where));
}
(async () => {
  if (!process.argv.includes('--clip')) for (const p of PROFS) await film(p);
  const have = ['phone_portrait', 'phone_landscape'].filter(p => fs.existsSync(path.join(FR, p, 'film.json')));
  if (have.length < 2) { console.log('frames for', have.join(','), '- run the other way, then the clip is made'); process.exit(0); }
  const py = fs.readFileSync(path.join(ROOT, 'tools/bohemia_home_base_your_place_is_easy_card_11_27_26.py'), 'utf8');
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ films: have.map(p => path.join(FR, p, 'film.json')), out: path.join(OUT, CLIP.mp4),
    first: path.join(ROOT, 'records/target/vote_first/' + CLIP.first), tmp: FR, title: CLIP.title, poster_at: 19000, crf: 35 })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(-800));
  process.exit(r.status || 0);
})().catch(e => { console.error(e); process.exit(1); });
