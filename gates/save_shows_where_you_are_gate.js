/* SAVE SHOWS WHERE YOU ARE (HUNT ONE 12/12/26, VAMILY rule 626, ask row 1100; records/BOHEMIA_HUNT_ONE_EVERYTHING_ANNOYING_12_12_26.md #11).
   Paolo 12/12: 'now I gotta wrestle with the game because the UI is fucked up.' MEASURED on the demo (BUILD 12/12r), upright, real
   touches: SETTINGS > SAVE inside a town opened the city's save panel UNDER the town: nothing showed, and the panel was waiting on the
   map when he left the town.
     S1 per screen (upright, sideways): the demo is in a town with the phone standing
     S2 a real tap on the phone's SETTINGS, then on SAVE: the save panel is the thing a finger meets at its own middle (over the town,
        not under it), and the settings card is closed
     S3 a real tap on the panel's CLOSE puts it away: leaving the town, no save panel waits on the map
     S4 in a fight (upright): SETTINGS > SAVE says SAVED on the button (the game saved there and then) and no hidden panel is opened
     S5 nothing threw
   node gates/save_shows_where_you_are_gate.js */
'use strict';
const path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (x !== undefined ? '  [' + x + ']' : '')); };

const gearAt = () => { const b = [].filter.call(document.querySelectorAll('button.app'), x => /settings/i.test((x.getAttribute('aria-label') || '') + ' ' + (x.title || '') + ' ' + (x.textContent || '')) && x.offsetWidth > 4)[0];
  if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
const idAt = (id) => { const e = document.getElementById(id); if (!e || e.offsetWidth < 4) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, txt: e.textContent }; };

(async () => {
  const errs = [];
  for (const prof of ['phone_portrait', 'phone_landscape']) {
    const name = prof === 'phone_portrait' ? 'UPRIGHT' : 'SIDEWAYS';
    let d;
    try { d = await drive.open({ profile: prof, fog: true }); } catch (e) { ok('S1 ' + name + ': the demo boots [' + String(e.message).slice(0, 160) + ']', false); continue; }
    const p = d.page; p.on('pageerror', e => errs.push(name + ': ' + String(e.message).slice(0, 160)));
    try {
      let inTown = false;
      for (let i = 0; i < 120 && !inTown; i++) { inTown = await d.fr.evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false); if (!inTown) await p.waitForTimeout(500); }
      const g = await p.evaluate(gearAt);
      ok('S1 ' + name + ': the demo is in a town with the phone\'s SETTINGS on the glass', inTown && !!g, (inTown ? 'in a town' : 'no town') + (g ? ', settings at ' + Math.round(g.x) + ',' + Math.round(g.y) : ', no settings button'));
      if (inTown && g) {
        await p.waitForTimeout(1500);
        await p.touchscreen.tap(g.x, g.y); await p.waitForTimeout(700);
        const sv = await p.evaluate(idAt, 'setsave');
        if (sv) { await p.touchscreen.tap(sv.x, sv.y); await p.waitForTimeout(900); }
        const fb = await (await d.fr.frameElement()).boundingBox();
        const seen = await d.fr.evaluate((o) => { const n = document.getElementById('savepanel'); if (!n || getComputedStyle(n).display === 'none') return { shown: false };
          const r = n.getBoundingClientRect(), hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          return { shown: true, onTop: !!(hit && (hit === n || n.contains(hit))), hit: hit ? hit.tagName + '#' + hit.id : null, cx: r.left + r.width / 2 + o.x, cy: r.top + r.height / 2 + o.y }; }, { x: fb.x, y: fb.y });
        const topHit = seen.shown ? await p.evaluate((q) => { const h = document.elementFromPoint(q.x, q.y); return h ? h.tagName + '#' + h.id : null; }, { x: seen.cx, y: seen.cy }) : null;
        const cardShut = await p.evaluate(() => { const w = document.getElementById('setwrap'); if (!w) return true; const cs = getComputedStyle(w); return cs.display === 'none' || cs.visibility === 'hidden' || !w.classList.contains('on'); });
        ok('S2 ' + name + ': SETTINGS > SAVE in a town: the save panel is what a finger meets at its middle, over the town, and the card closed',
          !!sv && seen.shown && seen.onTop && topHit === 'IFRAME#cityFrame' && cardShut, (sv ? '' : 'no SAVE; ') + JSON.stringify({ shown: seen.shown, hit: seen.hit, top: topHit, cardShut }));
        /* S3 close it; leave; nothing waits on the map */
        const cl = await d.fr.evaluate(() => { const c = document.getElementById('sv-close'); if (!c || c.offsetWidth < 4) return null; const r = c.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
        if (cl) { await p.touchscreen.tap(fb.x + cl.x, fb.y + cl.y); await p.waitForTimeout(500); }
        const lv = await p.evaluate(() => { const b = [].filter.call(document.querySelectorAll('button.lv'), x => x.offsetWidth > 4)[0]; if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
        if (lv) { await p.touchscreen.tap(lv.x, lv.y); await p.waitForTimeout(3000); }
        const after = await d.fr.evaluate(() => { const n = document.getElementById('savepanel'); return { town: !!(LOOP.frame && LOOP.frame.style.display === 'block'), panel: !!n && getComputedStyle(n).display !== 'none' }; });
        ok('S3 ' + name + ': CLOSE put it away, and on the map after LEAVE no save panel is waiting', !!cl && !after.town && !after.panel, JSON.stringify(after) + (cl ? '' : ', no CLOSE'));
        /* S4 a fight, upright only */
        if (prof === 'phone_portrait') {
          const ff = await drive.roadFightOffTheTown(d, null, 90000);
          if (!ff) ok('S4 a fight to save in', false, 'no road fight handed over');
          else {
            await p.waitForTimeout(2500);
            const g2 = await p.evaluate(gearAt);
            if (g2) { await p.touchscreen.tap(g2.x, g2.y); await p.waitForTimeout(700); }
            const sv2 = await p.evaluate(idAt, 'setsave');
            const beats0 = await d.fr.evaluate(() => window.__SAVE_BEATS | 0);
            if (sv2) { await p.touchscreen.tap(sv2.x, sv2.y); await p.waitForTimeout(250); }
            const said = await p.evaluate(idAt, 'setsave');
            const r4 = await d.fr.evaluate(() => { const n = document.getElementById('savepanel'); return { panel: !!n && getComputedStyle(n).display !== 'none', beats: window.__SAVE_BEATS | 0, why: (window.__SAVE_LAST || {}).why || null }; });
            ok('S4 in a fight: SETTINGS > SAVE says SAVED and saved there and then; no hidden panel opened under the fight',
              !!g2 && !!sv2 && !!said && /SAVED|SAVES ITSELF/.test(said.txt) && !r4.panel && (r4.why === 'settings' || /SAVES ITSELF/.test(said.txt)),
              (said ? '"' + said.txt + '"' : 'no SAVE') + ', ' + JSON.stringify(r4) + ', saves ' + beats0 + '->' + r4.beats);
          }
        }
      }
    } catch (e) { ok(name + ': it ran', false, e && e.message); }
    await d.close();
  }
  ok('S5 nothing threw', errs.length === 0, errs.slice(0, 2).join(' | '));
  console.log('=== SAVE SHOWS WHERE YOU ARE: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('  FAIL the gate threw: ' + (e && e.stack || e)); console.log('=== SAVE SHOWS WHERE YOU ARE: ' + pass + ' passed, ' + (fail + 1) + ' failed ==='); process.exit(1); });
