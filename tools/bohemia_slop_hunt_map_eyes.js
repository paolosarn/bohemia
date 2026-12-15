/* SLOP HUNT MAP (12/15, ask row 1226): the coordinator's late-save eyes (tools/bohemia_coordinator_late_save_eyes.js) with the FOG ON,
   the way he plays (that tool opens with fog: false, the bench's fog-off valley where every band on the map is in sight, so its far
   zoom shows a heap no player meets), and a FRESH START beside his late save.
   node tools/bohemia_slop_hunt_map_eyes.js <profile> <outdir> <steps.json> [late|fresh] [explored|fog|nofog]
   explored (the default): the fog on and the whole valley already seen (FOG.all, the state a game from before the fog keeps), so the
   places show as on a day-52 map he has crossed, and the living still show only in his sight (mapSees' ring, rule 536); fog: a new
   game's dark; nofog: the bench's valley where everything is in sight (what the coordinator's tool shows).
   profiles: phone_portrait, phone_landscape, widescreen. Steps as the coordinator's tool, plus
     z:<0..1>  the map's zoom between its farthest (0) and closest (1) stop, on a log scale, about the middle of the glass
     S:<name>  the whole screen, top bar and phone included (the same as s:)
     A:<app>   press the phone's app key (heal, play, crew, relations, settings)
     L:        LEAVE the town he starts in (the phone's own LEAVE key)
     T:<ms>    travel: tap the map a third of the glass up-left of him and let the clock run that long */
'use strict';
const path = require('path'), fs = require('fs');
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const PROFILE = process.argv[2] || 'widescreen', OUT = process.argv[3], STEPS = process.argv[4] ? JSON.parse(fs.readFileSync(process.argv[4], 'utf8')) : [];
const MODE = process.argv[5] || 'late', FOGM = process.argv[6] || 'explored', FOG = FOGM !== 'nofog';
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: !FOG ? false : true, engage: false, arm });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const tag = PROFILE + '_' + MODE + (FOGM === 'explored' ? '' : '_' + FOGM);
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    if (MODE === 'late') await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    /* after the start is paid (BEGIN can land after the company is in, and its fresh start lays a new game's fog over FOG.all) */
    if (FOGM === 'explored') { try { await fr.waitForFunction(() => window.LOOP && LOOP.startPaid, null, { timeout: 30000 }); } catch (e) {} await page.waitForTimeout(1500); await fr.evaluate(() => { try { FOG.all = true; FOG.ready = true; } catch (e) {} }); }
    await page.waitForTimeout(2500);
    let n = 0;
    await page.screenshot({ path: path.join(OUT, tag + '_' + (n++) + '_open.png') });
    for (const st of STEPS) {
      const [k, v] = [st[0], st.slice(2)];
      if (k === 't') { let ok = false; for (const f of page.frames()) { const loc = f.getByText(v, { exact: true }); let c = 0; try { c = await loc.count(); } catch (e) {} for (let i = 0; i < c && !ok; i++) { const L = loc.nth(i); try { if (await L.isVisible()) { await L.click({ timeout: 3000 }); ok = true; console.log('tapped', v); } } catch (e) {} } if (ok) break; } if (!ok) console.log('NO', v); }
      if (k === 'o') { try { console.log('o', JSON.stringify(await fr.evaluate(v)).slice(0, 1500)); } catch (e) { console.log('OERR', String(e).slice(0, 200)); } }
      if (k === 'z') { try { console.log('z', JSON.stringify(await fr.evaluate((f) => { const b = zoomBounds(); const z = Math.exp(Math.log(b[0]) + f * (Math.log(b[1]) - Math.log(b[0]))); setZoomAt(z, innerWidth / 2, innerHeight / 2); return { want: z, cz: CZOOM, tw: TW, b: b }; }, +v))); } catch (e) { console.log('ZERR', String(e).slice(0, 200)); } await page.waitForTimeout(600); }
      if (k === 'C') { for (const f of page.frames()) { try { const r = await f.evaluate(() => { const out = []; const seen = {}; for (const el of document.querySelectorAll('div,button,span,a')) { if (el.children.length > 2) continue; const t = (el.textContent || '').trim(); if (!t || t.length > 40 || seen[t]) continue; const r = el.getBoundingClientRect(); if (r.width < 8 || r.height < 8 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue; const st = getComputedStyle(el); if (st.display === 'none' || st.visibility === 'hidden' || +st.opacity === 0) continue; seen[t] = 1; out.push(t); } return out; }); if (r.length) console.log(f.url().split('/').pop().slice(0, 30), JSON.stringify(r).slice(0, 900)); } catch (e) {} } }
      if (k === 'w') await page.waitForTimeout(+v);
      if (k === 'L') { let ok = false; for (let tr = 0; tr < 6 && !ok; tr++) { for (const f of page.frames()) { try { const L = f.locator('button.lv'); if (await L.count() && await L.first().isVisible()) { await L.first().click({ timeout: 4000, force: true }); break; } } catch (e) {} } await page.waitForTimeout(2500);
          let still = false; for (const f of page.frames()) { try { const L = f.locator('button.lv'); if (await L.count() && await L.first().isVisible()) still = true; } catch (e) {} } ok = !still; } console.log(ok ? 'left the town' : 'NO: still in the town'); }
      if (k === 'A') { let ok = false; for (const f of page.frames()) { try { const L = f.locator('#bohphone .app[data-app=' + v + ']'); if (await L.count() && await L.first().isVisible()) { await L.first().click({ timeout: 4000, force: true }); ok = true; break; } } catch (e) {} } console.log(ok ? 'pressed ' + v : 'NO app ' + v); await page.waitForTimeout(1500); }
      if (k === 'T') { const vp = page.viewportSize(); await page.mouse.click(Math.round(vp.width * 0.3), Math.round(vp.height * 0.35)); console.log('travel tap'); await page.waitForTimeout(+v || 4000); }
      if (k === 'F') { const ff = await drive.roadFightOffTheTown(d, null, 60000).catch(e => null); console.log('fight', ff ? 'up' : 'none'); await page.waitForTimeout(4000); }
      if (k === 'x') { const [a, b] = v.split(',').map(Number); await page.mouse.click(a, b); console.log('clicked', a, b); }
      if (k === 's' || k === 'S') await page.screenshot({ path: path.join(OUT, tag + '_' + (n++) + '_' + v + '.png') });
      if (k === 'e') { for (const f of page.frames()) { try { const r = await f.evaluate(v); console.log(f.url().split('/').pop().slice(0, 40), JSON.stringify(r).slice(0, 4000)); } catch (e) { console.log('FERR', String(e).split('\n')[0].slice(0, 200)); } } }
    }
  } catch (e) { console.log('ERR', String(e).slice(0, 400)); }
  console.log('errs', JSON.stringify(errs.slice(0, 5)));
  await d.close();
})();
