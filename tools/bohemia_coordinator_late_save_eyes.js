/* COORDINATOR 12/13 (ask rows 1139, 1140; standing screen law 17): load his day-52 company (44,000 batteries, ten killers) on any
   screen size and walk a list of steps, no new game first. node tools/bohemia_coordinator_late_save_eyes.js <profile> <outdir> <steps.json>
   profiles: phone_portrait, phone_landscape, widescreen (1920x1080), laptop (1366x768). Steps: o:<js in the game frame>, t:<tap exact text>,
   x:<x,y click>, w:<ms>, s:<shot name>, C:x (list every frame's visible words). Open a town: o:loopOpenTown(startTownPick()). */
'use strict';
const path = require('path'), ROOT = '/home/user/bohemia';
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const PROFILE = process.argv[2] || 'widescreen', OUT = process.argv[3], STEPS = process.argv[4] ? JSON.parse(require('fs').readFileSync(process.argv[4], 'utf8')) : [];
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
(async () => {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: false, engage: false, arm, alpha: process.argv[5] === 'alpha' });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    await page.waitForTimeout(2500);
    let n = 0;
    await d.shot(path.join(OUT, PROFILE + '_' + (n++) + '_map.png'));
    for (const st of STEPS) {
      const [k, v] = [st[0], st.slice(2)];
      if (k === 't') { let ok = false; for (const f of page.frames()) { const loc = f.getByText(v, { exact: true }); let n = 0; try { n = await loc.count(); } catch (e) {} for (let i = 0; i < n && !ok; i++) { const L = loc.nth(i); try { if (await L.isVisible()) { await L.click({ timeout: 3000 }); ok = true; console.log('tapped', v, 'in', f.url().split('/').pop().slice(0, 30)); } } catch (e) {} } if (ok) break; } if (!ok) console.log('NO', v); }
      if (k === 'o') { try { console.log('o', JSON.stringify(await fr.evaluate(v)).slice(0, 600)); } catch (e) { console.log('OERR', String(e).slice(0, 200)); } }
      if (k === 'C') { for (const f of page.frames()) { try { const r = await f.evaluate(() => { const out = []; const seen = {}; for (const el of document.querySelectorAll('div,button,span,a')) { if (el.children.length > 2) continue; const t = (el.textContent || '').trim(); if (!t || t.length > 24 || seen[t]) continue; const r = el.getBoundingClientRect(); if (r.width < 8 || r.height < 8 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue; const st = getComputedStyle(el); if (st.display === 'none' || st.visibility === 'hidden' || +st.opacity === 0) continue; seen[t] = 1; out.push(t); } return out; }); if (r.length) console.log(f.url().split('/').pop().slice(0, 30), JSON.stringify(r).slice(0, 700)); } catch (e) {} } }
      if (k === 'w') await page.waitForTimeout(+v);
      if (k === 'F') { const ff = await drive.roadFightOffTheTown(d, null, 60000).catch(e => null); console.log('fight', ff ? 'up' : 'none'); await page.waitForTimeout(4000); }
      if (k === 'V') { const [a, b] = v.split(',').map(Number); await page.setViewportSize({ width: a, height: b }); await page.waitForTimeout(2500); console.log('window', a, b); }
      if (k === 'x') { const [a, b] = v.split(',').map(Number); await page.mouse.click(a, b); console.log('clicked', a, b); }
      if (k === 's') await page.screenshot({ path: path.join(OUT, PROFILE + '_' + (n++) + '_' + v + '.png') });   /* the WHOLE screen, top bar included (d.shot clips to the game frame and hid the top bar from me, 12/13) */
      if (k === 'c') console.log(JSON.stringify((await d.controls()).map(c => c.text)).slice(0, 1500));
      if (k === 'e') { for (const f of page.frames()) { try { const r = await f.evaluate(v); console.log(f.url().split('/').pop().slice(0,40), JSON.stringify(r).slice(0, 6000)); } catch (e) { console.log('FERR', String(e).split('\n')[0].slice(0,200)); } } }
    }
  } catch (e) { console.log('ERR', String(e).slice(0, 400)); }
  console.log('errs', JSON.stringify(errs.slice(0, 5)));
  await d.close();
})();
