#!/usr/bin/env node
/* ============================================================================
   THE BIG FIGHT, BY ENEMY COUNT, THE IPHONE'S WAY (PLUMBER 18, 12/6/26; VAMILY rule 529(a), Paolo 12/6: 'the number of enemies I've
   been fighting... impact the game crashing too, I do want to see it crash less'; FIXES TEN's ask row 951: the 33-man fight peaked at
   836 MB of live pictures against the iPhone's 768 and 322 MB of canvases against its 256; rules 507, 512(c), 484(a) as amended: on his
   iPhone a crash is Safari ending the tab for memory).
   One boot of the demo upright (his phone: 390 x 844 at 3x, touch), the CPU slowed 4x, THE IPHONE'S COUNT every 400 ms with nothing
   collected (tools/bohemia_iphone_count.js: every canvas, bitmap and drawn picture of every page, WHO at each phase's most), and three
   fights in a row through the one door every encounter uses (cityHandOver): his company swapped for twelve killers of level 10 in late
   kit (BESTIARY 6's recipe), against 12, 20 and 33 of theirs, each on AUTO at 4x for AUTO_S seconds or to its end, the spoils, home.
   In the 33 fight, after AUTO, THE CAMERA GOES IN AND COMES BACK: pinched in past what the ground's half shows (the wholes asked for the
   blocks the glass shows, the rest kept at half), then let go to frame the fight again, and the ground read GROUND_BACK_MS later (the
   wholes gone back to their halves).
   USE: node tools/bohemia_the_big_fight_walk.js [--counts 12,20,33] [--auto 45] [--arm 'js'] [--json out.json]
   It is the measuring half of gates/the_big_fight_never_crashes_gate.js.
   ============================================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const os = require('os');
const cp = require('child_process');
const ROOT = path.dirname(__dirname);
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const IC = require(path.join(ROOT, 'tools/bohemia_iphone_count.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

function killers() {
  const keep = path.join(os.tmpdir(), 'bohemia_big_fight_killers_L10_late.json');
  try { const j = JSON.parse(fs.readFileSync(keep, 'utf8')); if (j) return j; } catch (e) {}
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'p18big-'));
  cp.execFileSync('node', [path.join(ROOT, 'tools/bohemia_eyes_five_killers.js'), '--men', '12', '--levels', '10', '--kit', 'late', '--n', '1', '--company-only', '1', '--company-out', path.join(tmp, 'co')], { stdio: 'ignore', timeout: 180000 });
  fs.copyFileSync(path.join(tmp, 'co_L10_late.json'), keep);
  return JSON.parse(fs.readFileSync(keep, 'utf8'));
}

/* the face module's scratch glasses alive (MB), off a SAMPLE's makers */
const faceMB = (by) => Object.keys(by || {}).filter(k => /bohemia_fight_face\.js/.test(k)).reduce((a, k) => a + by[k], 0);

async function walk(opts) {
  opts = opts || {};
  const counts = opts.counts || [12, 20, 33], AUTO_S = opts.auto || 45, co = killers();
  /* one valley every walk (the phone's own 'next world' key, set once before the first page opens: EYES' kit's way) */
  const seed = "try { if (!sessionStorage.getItem('bf.seeded')) { localStorage.setItem('bohemia.world.next.v1', " + JSON.stringify(opts.world || 'K7QM9X') + "); sessionStorage.setItem('bf.seeded', '1'); } } catch (e) {}";
  const d = await D.open({ profile: 'phone_portrait', door: 180000, engage: true, pages: true, throttle: opts.throttle || 4, gpu: true, fog: false, arm: seed + IC.REG + (opts.arm || '') });
  const p = d.page, fr = d.fr, out = { throttle: opts.throttle || 4, auto: AUTO_S, fights: [], errs: [], face: {} };
  p.on('pageerror', e => out.errs.push(String(e && e.message || e).slice(0, 160)));
  const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await sleep(250); } return null; };
  const townOpen = () => fr.evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false);
  const fightFrame = async () => { const h = await p.$('#fightFrame'); const c = h && await h.contentFrame(); return c && await c.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false) ? c : null; };
  const S = IC.sampler(p, 400, { who: true });
  /* the face module's glasses at each phase's most, read beside the sampler (a second read of SAMPLE every 2 s is cheap) */
  let faceRun = true; const faceLoop = (async () => { while (faceRun) { try { const s = await p.evaluate(IC.SAMPLE); if (s) { const m = faceMB(s.by); out.face[S.phase] = Math.max(out.face[S.phase] || 0, m); } } catch (e) {} await sleep(2000); } })();
  try {
    await waitFor(() => fr.evaluate(() => !!document.getElementById('bmtb')), 20000);
    await sleep(1500);
    if (await townOpen()) { await fr.evaluate(() => { try { loopClose(); } catch (e) {} }).catch(() => {}); await waitFor(async () => !(await townOpen()), 15000); }
    await fr.evaluate(() => { try { HUNT = null; } catch (_e) {} try { contactClear(); } catch (_e) {} });
    S.phase = 'the map, standing'; await sleep(3000);
    for (const n of counts) {
      await p.evaluate((co) => { localStorage.setItem('bohemia.company.v1', JSON.stringify(co)); localStorage.removeItem('bohemia.company.line.v1'); localStorage.setItem('bohemia.hired.v1', '[]'); localStorage.setItem('bohemia.fight.met.v1', '40'); }, co);
      const F = { asked: n };
      F.band = await fr.evaluate((n) => { T.day = 50; if (typeof DAY !== 'undefined' && DAY) DAY.day = 50; window.__COMPANY_STRENGTH = null; HUNT = null; try { contactClear(); } catch (_e) {}
        const pm = partyMath('job', { skulls: 3 }); pm.count = n; delete pm.cal;   /* no calendar handed: the band is not thinned for a dress ahead of it (BESTIARY ELEVEN): the count asked stands */ const roster = []; for (let i = 0; i < n; i++) roster.push({ arch: 'human' });
        const msg = { type: 'BOHEMIA_CITY_ENCOUNTER', label: 'A crew of ' + n, faction: 'brigands',   /* one faction every walk: a tougher one fields fewer for the same count (count_scale): 12 asked stood as 7 */
         draft: true, roster, party: pm, street: true, why: 'party:big-fight', at: { gx: city.x + 2, gy: city.y + 1 } };
        return { handed: !!cityHandOver(msg) }; }, n);
      S.phase = n + ' of theirs: the way in';
      const f = await waitFor(fightFrame, 150000);
      F.came = !!f;
      if (f) {
        F.men = await f.evaluate(() => ({ mine: FIGHT.S.units.filter(u => u.side !== 'them').length, theirs: FIGHT.S.units.filter(u => u.side === 'them').length })).catch(() => null);
        await sleep(2500);
        S.phase = n + ' of theirs: the fight on AUTO';
        await f.evaluate(() => { try { handSpeed(4); } catch (e) {} const b = document.getElementById('bauto'); if (b && !/ON|STOP/i.test(b.textContent)) b.click(); }).catch(() => {});
        const t0 = Date.now();
        await waitFor(async () => { const c = await fightFrame(); if (!c) return true; return c.evaluate(() => !!FIGHT.S.over).catch(() => true); }, AUTO_S * 1000);
        F.autoMs = Date.now() - t0;
        let still = await fightFrame();
        F.endedByItself = still ? await still.evaluate(() => !!FIGHT.S.over).catch(() => null) : null;
        if (still && n === counts[counts.length - 1] && !F.endedByItself) {
          /* THE CAMERA GOES IN AND COMES BACK: AUTO off, his touch takes the camera in past the half's tile, the wholes asked and in; let go,
             the fight's own camera frames the fight again, and GROUND_BACK_MS after it the ground is read */
          S.phase = n + ' of theirs: the camera in and back';
          F.ground = await still.evaluate(async () => {
            const sl = (ms) => new Promise(r => setTimeout(r, ms));
            const b = document.getElementById('bauto'); if (b && /ON|STOP/i.test(b.textContent)) b.click();
            const G = DB.ground, read = () => { const ks = Object.keys(UI.imgs || {}).filter(k => /fight_ground\/block_/.test(k) && UI.imgs[k]);
              const on = typeof groundOnGlass === 'function' ? Object.keys(groundOnGlass()).filter(k => ks.indexOf(k) >= 0) : ks;
              return { blocks: ks.length, whole: ks.filter(k => !UI.imgs[k].half).length, halves: ks.filter(k => UI.imgs[k].half).length, onGlass: on.length, wholeOnGlass: on.filter(k => !UI.imgs[k].half).length,
                devTile: Math.round(UI.zoom * UI.tw * DPR), back: UI.groundBackN | 0, backLanded: UI.groundBackLanded | 0 }; };
            const before = read();
            UI.pinched = true; UI.glide = null; UI.zoom = G.tile_px[0] * 0.8 / (UI.tw * DPR); UI.gkey = null;
            let t = performance.now(); while (performance.now() - t < 45000) { const r = read(); if (r.onGlass > 0 && r.wholeOnGlass === r.onGlass) break; await sl(250); }
            await sl(1500);   /* a whole asked late (a pan's margin) lands too */
            const inn = read(); inn.ms = Math.round(performance.now() - t);
            UI.pinched = false; t = performance.now();
            const backMs = (typeof GROUND_BACK_MS === 'number' ? GROUND_BACK_MS : 6000);
            while (performance.now() - t < backMs + 40000 && (read().whole > 0 || performance.now() - t < backMs + 1000)) await sl(250);
            const out = read(); out.ms = Math.round(performance.now() - t);
            return { before, in: inn, out };
          }).catch(e => ({ err: String(e && e.message || e).slice(0, 160) }));
          still = await fightFrame();
        }
        if (still) await still.evaluate(() => { if (FIGHT.S.over) return; FIGHT.S.units.forEach(u => { if (u.side === 'them') u.dead = true; }); FIGHT.S.over = true; FIGHT.S.result = 'won'; try { showOver('won'); } catch (e) {} }).catch(() => {});
        S.phase = n + ' of theirs: the spoils and the way home';
        await waitFor(() => p.evaluate(() => !!(window.SPOILS && SPOILS.frame) || !document.getElementById('fightFrame')), 60000); await sleep(1500);
        await p.evaluate(() => { try { if (window.SPOILS && SPOILS.frame && typeof spoilsLeave === 'function') spoilsLeave(); else if (typeof nfHome === 'function') nfHome(); } catch (e) {} });
        F.home = !!(await waitFor(() => p.evaluate(() => !document.getElementById('fightFrame') && !document.body.classList.contains('nf-on')), 90000));
      }
      S.phase = 'back on the map after ' + n; await sleep(3500);
      out.fights.push(F);
    }
  } finally {
    faceRun = false; try { await faceLoop; } catch (e) {}
    out.peak = await S.stop(); out.who = S.who;
    out.budget = { cv: IC.BUDGET_CANVAS_MB, sum: IC.BUDGET_ALL_MB };
    try { await d.close(); } catch (e) {}
  }
  return out;
}

function report(o) {
  const L = ['THE BIG FIGHT, BY ENEMY COUNT, THE IPHONE\'S WAY: the demo upright, CPU ' + o.throttle + 'x, AUTO ' + o.auto + ' s a fight; the budget: canvases ' + o.budget.cv + ' MB, every live picture ' + o.budget.sum + ' MB'];
  Object.keys(o.peak || {}).forEach(ph => { const P = o.peak[ph]; L.push('  ' + (P.cv > o.budget.cv || P.sum > o.budget.sum ? 'OVER ' : '     ') + ph.padEnd(48) + ' canvases ' + String(Math.round(P.cv)).padStart(4) + ', bitmaps ' + String(Math.round(P.bm)).padStart(4) + ', pictures ' + String(Math.round(P.im)).padStart(3) + ', all ' + String(Math.round(P.sum)).padStart(4) + ' MB' + (o.face && o.face[ph] ? '  (the face module\'s glasses ' + Math.round(o.face[ph]) + ' MB)' : '')); });
  (o.fights || []).forEach(F => L.push('  fight ' + F.asked + ': ' + JSON.stringify(F)));
  Object.keys(o.who || {}).forEach(ph => { const w = o.who[ph]; if (/AUTO|camera/.test(ph)) L.push('  WHO at the most of "' + ph + '":\n' + IC.whoLines(w, 5)); });
  if (o.errs.length) L.push('  page errors: ' + o.errs.slice(0, 4).join(' | '));
  return L.join('\n');
}

module.exports = { walk, report, faceMB };

if (require.main === module) {
  const a = process.argv.slice(2), arg = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
  walk({ counts: arg('--counts') ? arg('--counts').split(',').map(Number) : null, auto: +(arg('--auto') || 45), arm: arg('--arm') || '' }).then(o => {
    const j = arg('--json'); if (j) fs.writeFileSync(j, JSON.stringify(o, null, 1)); console.log(report(o)); process.exit(0);
  }).catch(e => { console.error(e); process.exit(1); });
}
