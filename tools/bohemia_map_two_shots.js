/* MAP TWO's shots (12/13/26; records/BOHEMIA_MAP_TWO_THE_MAP_MATCHES_THE_GAME_12_13_26.md): the same walk, upright and sideways, before
   and after, written to records/target/map_two/<tag>_<u|s>_<shot>.jpg. A stranger's game on the demo:
     1 the map off the first town, and the phone's glass up close (a name through the glass, item 1)
     2 his first boss found and his crew beside him, at the play zoom and up close (the names at his spot, item 2)
     3 every box with words over the map outside the phone and the bar, in each state (item 3), as a list
     4 back from a won fight: the come-down's tape and the bar (item 4)
     5 a camp made with the phone's HEAL (the board's props at the camp's size, item 5)
   node tools/bohemia_map_two_shots.js <tag> [u|s] */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const TAG = process.argv[2] || 'before', ONLY = process.argv[3] || '';
const OUT = path.join(ROOT, 'records/target/map_two'); fs.mkdirSync(OUT, { recursive: true });
const BOXES = fs.readFileSync(path.join(__dirname, 'bohemia_map_two_boxes.js'), 'utf8');
const log = {};
(async () => {
  for (const prof of ['phone_portrait', 'phone_landscape']) {
    const k = prof === 'phone_portrait' ? 'u' : 's'; if (ONLY && ONLY !== k) continue;
    const L = log[k] = { boxes: {} };
    const d = await drive.open({ profile: prof, fog: true }); const p = d.page, fr = d.fr;
    const shot = async (n, clip) => { const f = path.join(OUT, TAG + '_' + k + '_' + n + '.jpg'); await p.screenshot({ path: f, type: 'jpeg', quality: 80, clip }); return f; };
    const boxes = async (n) => { L.boxes[n] = await p.evaluate(new Function(BOXES)).catch(e => 'threw ' + e.message); };
    const phoneClip = async () => p.evaluate(() => { const r = document.getElementById('bohphone').getBoundingClientRect(); return { x: Math.max(0, r.x - 4), y: Math.max(0, r.y - 4), width: Math.min(innerWidth - Math.max(0, r.x - 4), r.width + 8), height: Math.min(innerHeight - Math.max(0, r.y - 4), r.height + 8) }; });
    try {
      for (let i = 0; i < 80; i++) { await p.waitForTimeout(500); if (await fr.evaluate(() => !!(window.__FRESH_START && window.__FRESH_START.at) && typeof loopOpenTown === 'function').catch(() => false)) break; }
      for (let i = 0; i < 40; i++) { const g = await p.evaluate(() => { const w = document.getElementById('mainmaker'); if (!w) return 'gone'; if (w.dataset.armed !== '1') return null; const b = w.querySelector('.go'), r = b && b.getBoundingClientRect(); return r && r.width ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }).catch(() => null);
        if (g === 'gone') break; if (g) await p.touchscreen.tap(g.x, g.y); await p.waitForTimeout(500); }
      for (let i = 0; i < 60; i++) { if (await p.evaluate(() => !!document.querySelector('#bohphone.on .bpctx.town .lv')).catch(() => false)) break; await p.waitForTimeout(500); }
      await p.waitForTimeout(2500);
      await p.evaluate(() => { const l = document.querySelector('#bohphone.on .bpctx.town .lv'); if (l) l.click(); });
      await p.waitForTimeout(5000);
      /* 1 the map, and the glass up close (a fresh wallpaper first) */
      await p.evaluate(() => { try { BohemiaPhone.wall(); } catch (e) {} }); await p.waitForTimeout(600);
      L.m1 = await shot('1_map'); L.m1g = await shot('1_glass', await phoneClip()); await boxes('map');
      L.wall1 = await fr.evaluate(() => (window.MAP_WALL ? { took: MAP_WALL.took, textIn: MAP_WALL.textIn } : null)).catch(() => null);
      /* 2 his first boss found, his crew beside him */
      for (let i = 0; i < 30; i++) { if (await fr.evaluate(() => { const S = BohemiaHisMap.state(); return !!(S.boss && S.boss.sign && S.boss.sign.boss); }).catch(() => false)) break;
        await fr.evaluate(() => { try { stepOnce(0); } catch (e) {} }).catch(() => null); await p.waitForTimeout(1000); }   /* his sign turns up on a tick */
      const B = await fr.evaluate(async () => {
        try { travelStop(); } catch (e) {}
        const S = BohemiaHisMap.state(), sg = S.boss.sign; if (!sg || !sg.boss) return null; S.boss.found[sg.n] = Object.assign({}, sg.boss);
        const ask = () => { try { VBC.checked = 0; vbCityReady(); if (typeof MAP_GROUND !== 'undefined') MAP_GROUND.key = ''; if (typeof vbDrawSoon === 'function') vbDrawSoon(); } catch (e) {} };
        ask(); for (let w = 0; w < 180 && !(BohemiaBosses.inCity && BohemiaBosses.inCity(sg.n)); w++) { await new Promise(r => setTimeout(r, 500)); if (w % 20 === 19 && !(VBC && VBC.busy)) ask(); }   /* BOSSES TEN: his place in the city's painting */
        const bx = sg.boss.x, by = sg.boss.y; let st = null;
        for (const [a, b] of [[-2, 1], [-1, 2], [-2, 2], [-3, 1], [-1, 1], [1, 2], [2, 1], [-2, 0]]) if (cityWalkable(bx + a, by + b)) { st = [bx + a, by + b]; break; }
        if (!st) return null; city.x = st[0]; city.y = st[1]; try { fogReveal(bx, by, 6); } catch (e) {}
        try { setZoomAt(1, CVW / 2, CVH / 2); panX = 0; panY = 0; } catch (e) {}
        for (let w = 0; w < 15; w++) { await new Promise(r => setTimeout(r, 100)); render(); }
        return { n: sg.n, at: [bx, by], st, TW };
      });
      L.boss = B; await p.waitForTimeout(1200);
      await p.evaluate(() => { try { BohemiaPhone.wall(); } catch (e) {} }); await p.waitForTimeout(600);
      L.m2 = await shot('2_boss'); L.m2g = await shot('2_boss_glass', await phoneClip()); await boxes('boss');
      for (const z of [2, 2.7]) {
        await fr.evaluate(async (z) => { try { setZoomAt(z, CVW / 2, CVH / 2); panX = 0; panY = 0; } catch (e) {} for (let w = 0; w < 10; w++) { await new Promise(r => setTimeout(r, 100)); render(); } }, z);
        await p.waitForTimeout(800); L['m2z' + z] = await shot('2_boss_close_' + String(z).replace('.', '')); }
      await fr.evaluate(async () => { try { setZoomAt(1, CVW / 2, CVH / 2); panX = 0; panY = 0; } catch (e) {} for (let w = 0; w < 6; w++) { await new Promise(r => setTimeout(r, 100)); render(); } });
      /* 4 back from a won fight: shots through the come-down */
      const ff = await drive.roadFightOffTheTown(d, null, 70000).catch(() => null);
      if (ff) {
        await p.waitForTimeout(2500);
        await ff.evaluate(() => { FIGHT.S.units.forEach(u => { if (u.side === 'them') u.dead = true; }); FIGHT.S.over = true; FIGHT.S.result = 'won'; showOver('won'); });
        for (let i = 0; i < 40; i++) { if (await p.evaluate(() => { const h = document.querySelector('#spoilsdoor iframe'); return !!(h && h.contentDocument && h.contentDocument.getElementById('leave')); }).catch(() => false)) break; await p.waitForTimeout(300); }
        await p.waitForTimeout(2000);
        await p.evaluate(() => { window.__OSD_SEEN = []; const t0 = performance.now(); const iv = setInterval(() => {
          const bar = document.getElementById('cityFrame') && document.getElementById('cityFrame').contentDocument.getElementById('bmtb'), br = bar ? bar.getBoundingClientRect() : null;
          document.querySelectorAll('.osd').forEach(o => { const op = +getComputedStyle(o).opacity; if (op < 0.05) return; o.querySelectorAll('div').forEach(e => { const r = e.getBoundingClientRect(); if (r.width > 2 && r.height > 2) window.__OSD_SEEN.push({ t: Math.round(performance.now() - t0), r: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)], bar: br ? Math.round(br.bottom) : null, txt: (e.textContent || '').slice(0, 20) }); }); });
          if (performance.now() - t0 > 6000) clearInterval(iv); }, 50);
          const h = document.querySelector('#spoilsdoor iframe'); h.contentDocument.getElementById('leave').click(); });
        for (let i = 1; i <= 4; i++) { L['m4_' + i] = await shot('4_back_' + i); await p.waitForTimeout(150); }
        await p.waitForTimeout(4500); L.m4_end = await shot('4_back_end'); await boxes('back');
        L.osd = await p.evaluate(() => { const s = window.__OSD_SEEN || []; const bad = s.filter(q => q.bar != null && q.r[1] < q.bar); return { seen: s.length, overBar: bad.length, first: bad.slice(0, 3) }; });
      } else L.fight = 'no fight';
      /* 5 a camp made with the phone's HEAL */
      await fr.evaluate(drive.offTheTown).catch(() => null); await p.waitForTimeout(800);
      const heal = await p.evaluate(() => { const b = document.querySelector('#bohphone .bptwo button[data-app="heal"]'); if (!b) return null; const r = b.getBoundingClientRect(); return r.width > 4 ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; });
      if (heal) { await p.touchscreen.tap(heal.x, heal.y);
        /* the camp landed: its board in, both lights' picture made, and the set-up's held frame gone */
        for (let i = 0; i < 80; i++) { await p.waitForTimeout(500); let inb = false; for (const f of p.frames().filter(f => /BOHEMIA_SETTLEMENT_SCREEN/.test(f.url()))) { if (await f.evaluate(() => !!(window.BohemiaCampBoard && BohemiaCampBoard.state().state === 'in' && BohemiaCampBoard.state().plates.some(q => q.ready && /\+$/.test(q.key)))).catch(() => false)) inb = true; }
          if (inb && !(await p.evaluate(() => [...document.querySelectorAll('.osd')].some(o => +getComputedStyle(o).opacity > 0.05)).catch(() => false))) break; }
        await p.waitForTimeout(2500); L.m5 = await shot('5_camp'); await boxes('camp');
        for (const f of p.frames().filter(f => /BOHEMIA_SETTLEMENT_SCREEN/.test(f.url()))) { const c = await f.evaluate(() => { if (!window.BohemiaCampBoard) return null; const s = BohemiaCampBoard.state(); return { state: s.state, tw: s.tw, laid: !!(s.board && s.board.laid), plates: s.plates }; }).catch(() => null); if (c) L.camp = c; } }
    } catch (e) { L.err = String(e && e.stack || e).slice(0, 400); }
    await d.close();
  }
  fs.writeFileSync(path.join(OUT, TAG + '_log.json'), JSON.stringify(log, null, 1));
  console.log(JSON.stringify(log, null, 1).slice(0, 4000));
})().catch(e => { console.log('THREW ' + (e && e.stack || e)); process.exit(1); });
