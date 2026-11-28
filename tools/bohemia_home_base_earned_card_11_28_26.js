#!/usr/bin/env node
/* HOME BASE 6, 11/28/26: HIS PLACE IS EARNED: its VOTE card (VAMILY rule 497: 'I definitely don't want it [where] you just have all
   buildings unlocked at the very start of the game'). A NEW GAME, his place planted, every finger a real tap at its real place:
   a middle plot opens BUILD (the four basics open, the eight not earned greyed, each saying how, 4 OF 12 BUILDINGS OPEN); a tap on the
   greyed FORGE has the desk's face say how to get it; then THE SMITH beaten out in the world (his verb, the way a boss hands it,
   captioned on the clip) and home again: the forge open, 5 OF 12, a tap puts it up. Upright, then sideways, in real time.
   The clip is made by the same composer as the flow's cards (tools/bohemia_home_base_your_place_is_easy_card_11_27_26.py).
   Writes records/target/home_base/his_place_is_earned.mp4 and records/target/vote_first/home-base-his-place-is-earned-11-28.webp.
   Run: node tools/bohemia_home_base_earned_card_11_28_26.js --only phone_portrait, then --only phone_landscape. */
'use strict';
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process');
const ROOT = path.dirname(__dirname), OUT = path.join(ROOT, 'records/target/home_base'), FR = path.join(require('os').tmpdir(), 'hb6-earned-frames');
fs.mkdirSync(FR, { recursive: true });
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const PROFS = ['phone_portrait', 'phone_landscape'].filter(p => !arg('--only') || p === arg('--only'));
const wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
  for (const prof of PROFS) {
    const dir = path.join(FR, prof); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    const d = await drive.open({ profile: prof, keepCards: true, beforeTap: async (pg) => {
      for (let i = 0; i < 120; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
      await pg.waitForTimeout(1500); await throughTheTitle(pg); await pg.waitForTimeout(1800); } });
    const P = d.page, F = d.fr;
    for (let i = 0; i < 60; i++) { if (await F.evaluate(() => !!(window.BohemiaHome && BohemiaHome.data() && window.BohemiaHomeMap)).catch(() => false)) break; await P.waitForTimeout(250); }
    const openHis = async () => {
      await F.evaluate(() => { try { loopClose(); } catch (e) {} const bs = ctBases(), n = BohemiaBetween.mine(), t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); });
      let fr = null; for (let i = 0; i < 80 && !fr; i++) { await P.waitForTimeout(400); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!(window.__HOME_FEED && window.__HOME_FEED.on) && !!window.__HOME_PLOTS_DRAWN(); } catch (e) { return false; } }).catch(() => false)) { fr = x; break; } }
      if (fr) { for (let i = 0; i < 40; i++) { if (await fr.evaluate(() => { const a = document.getElementById('arrive'); return !(a && a.classList.contains('on')); }).catch(() => false)) break; await P.waitForTimeout(250); } await P.waitForTimeout(2000); }
      return fr; };
    await F.evaluate(() => { try { loopClose(); } catch (e) {} DAY.day = 2; const x0 = city.x, y0 = city.y; let at = null;
      for (let r = 2; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && ch.g.ok) { at = [ch.x, ch.y]; break; } }
      BohemiaHomeMap.plantAt(at[0], at[1]); const w = wagonGet() || {}; w.tape = 30; wagonPut(w); });
    let fr = await openHis(); if (!fr) { console.log(prof, 'his place did not open'); await d.close(); continue; }
    /* the film: a frame as fast as the phone gives one, while the fingers go down */
    const frames = [], taps = [], t0 = Date.now(); let n = 0, on = true, cap = null;
    const film = (async () => { while (on) { const f = path.join(dir, String(n++).padStart(4, '0') + '.jpg'); try { await P.screenshot({ path: f, type: 'jpeg', quality: 85, scale: 'css' }); frames.push({ f, t: Date.now() - t0, cap }); } catch (e) {} await wait(40); } })();
    let fb = await (await fr.frameElement()).boundingBox();
    const tapAt = async (x, y) => { taps.push({ t: Date.now() - t0, x, y }); await P.touchscreen.tap(x, y); };
    const plot = async () => { for (const k of [6, 7, 5, 8]) { const p = await fr.evaluate(k => window.__HOME_PLOT_AT(k), k); if (!p) continue; if (await fr.evaluate(p => { const e = document.elementFromPoint(p.x, p.y); return !!e && e.id === 'hfeed'; }, p)) return p; } return null; };
    const tapRow = async q => { await fr.evaluate(q => { const e = document.querySelector(q); if (e) e.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, q); await wait(1100);
      const r = await fr.evaluate(q => { const e = document.querySelector(q); if (!e) return null; const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }, q); if (r) await tapAt(fb.x + r[0], fb.y + r[1]); return !!r; };
    const closeS = async () => { const c = await fr.evaluate(() => { const x = document.getElementById('close'); if (!x) return null; const r = x.getBoundingClientRect(); return r.width > 1 ? [r.left + r.width / 2, r.top + r.height / 2] : null; }); if (c) await tapAt(fb.x + c[0], fb.y + c[1]); };
    await wait(1800);
    let p = await plot(); if (p) await tapAt(fb.x + p.x, fb.y + p.y); await wait(3200);
    await tapRow('#sbody .act[data-place="forge"]'); await wait(5200);
    const said = await fr.evaluate(() => { const e = document.querySelector('#sbody .who .say p'); return e ? e.textContent : null; });
    await closeS(); await wait(900);
    cap = 'LATER: THE SMITH BEATEN';
    await F.evaluate(() => { const S = BohemiaBosses.state(); const r = (BohemiaBosses.data().bosses || []).filter(b => b.verb && b.verb.id === 'smelt')[0]; S.verbs.smelt = { from: r ? r.n : 'THE SMITH', day: DAY.day, last: null, uses: 0 }; });
    fr = await openHis(); cap = null; if (!fr) { on = false; await film; console.log(prof, 'his place did not open again'); await d.close(); continue; }
    fb = await (await fr.frameElement()).boundingBox();
    p = await plot(); if (p) await tapAt(fb.x + p.x, fb.y + p.y); await wait(2600);
    await tapRow('#sbody .act[data-place="forge"]'); await wait(3400);
    const up = await F.evaluate(() => (BohemiaHomeMap.rec().places || []).map(x => x.id));
    on = false; await film;
    fs.writeFileSync(path.join(dir, 'film.json'), JSON.stringify({ prof, frames, taps, said, up }, null, 1)); console.log(prof, frames.length, 'frames', JSON.stringify({ said, up }));
    await d.close();
  }
  const have = ['phone_portrait', 'phone_landscape'].filter(p => fs.existsSync(path.join(FR, p, 'film.json')));
  if (have.length < 2) { console.log('frames for', have.join(','), '- run the other way, then the clip is made'); process.exit(0); }
  const py = fs.readFileSync(path.join(ROOT, 'tools/bohemia_home_base_your_place_is_easy_card_11_27_26.py'), 'utf8');
  const r = spawnSync('python3', ['-c', py, JSON.stringify({ films: have.map(p => path.join(FR, p, 'film.json')), out: path.join(OUT, 'his_place_is_earned.mp4'),
    first: path.join(ROOT, 'records/target/vote_first/home-base-his-place-is-earned-11-28.webp'), tmp: FR, title: 'A NEW GAME: WHAT HE HAS EARNED', speed: 1, poster_at: 9500 })], { encoding: 'utf8' });
  console.log(r.stdout.trim(), r.stderr.trim().slice(-800));
  process.exit(r.status || 0);
})().catch(e => { console.error(e); process.exit(1); });
