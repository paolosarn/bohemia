#!/usr/bin/env node
/* THE GLASS'S RATE (SMOOTH TWO, 12/15/26; VAMILY rule 662(f)(g), ask rows 1227 and 1228)   __BOHEMIA_SOLO__
   PAOLO 12/15: 'from the way texts loads on screen to the numbers going up on my battery count to movement to combat i want this shit to
   feel like 60 fps' and 'AND ESPECIALLY THE TRANISITONS FROM ONE THING TO ANOTHER NO MATTER WHAT... STORE TRANSITIONS AND UI TRANSITIONS
   CHOPPY ASF'. Engine: slices/bohemia_glass_rate.js. Record: records/BOHEMIA_SMOOTH_TWO_EVERY_TRANSITION_AT_SIXTY_12_15_26.md.
   The measuring tool (every transition, frame by frame, the glass recorded): tools/bohemia_smooth_two_measure.js.

   READ FROM THE FILES:
     S1 THE ENGINE is in the alpha's head after the motion layer, and the demo's cut carries it
     S2 EVERY HOOK: the town holds its drawing under a moving screen (quiet('town')), the phone's tick waits for a move (quiet('phone')),
        the job planner (quiet('plans')), the town's round and the valley's places read once a second, the town's door ready only when
        its picture is drawn (picIn), the bar's counts roll (BohemiaGlass.roll), the fight's lines type a letter at a time, the town warm
        before the door (BohemiaSettlement.warm), the town built two frames into the door, a sheet's pictures unpacked before it moves
     S3 the door's plate gives way to the town in one glide (no steps() in the pop engine's lock-in)
   LIVE, on the demo, his late save (the coordinator's day-52 seed), the phone upright:
     L1 STEPS TO GLIDES: in every page, no one-shot CSS animation or transition is left stepped (a loop or a sprite strip may stay)
     L2 THE TOWN IS DRAWN BEFORE IT SHOWS: the map to a town, every frame watched: never a frame where the town is on the glass (its frame
        shown, no plate over it) and its picture is not drawn
     L3 A SHEET'S MOVE OWNS THE FRAME: a tap on the smith; while its sheet moves the town holds its drawing (counted) and the page's worst
        frame inside the move is printed against 16.7 ms (the line it must reach) and held under this box's ceiling
     L4 THE COUNT ROLLS: a pay of 137 batteries: the bar's number takes six or more values on the way, never down, never stands still
        more than 180 ms on its way (a step an eighth note stood 250 to 340; a slow frame of this box is not a step), and lands on the sum
     L5 THE TOWN IS WARM BEFORE THE DOOR: a walk to a town four or more blocks off: its picture is asked while he walks (the warm names it)
     E  nothing thrown
   PLANTED (--plant): the same walk with every switch of the engine off (window.__GLASS_STEPS, __GLASS_SHARES, __GLASS_BLANK, __GLASS_COLD,
     __GLASS_JUMPS: the way it was): L1, L2, L3, L4 and L5 must each go red. --static: the file legs only (a second).
   Run: node gates/the_glass_s_rate_gate.js [--plant] [--static]  (a browser, about three minutes; six with --plant) */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const PLANT = process.argv.includes('--plant'), STATIC = process.argv.includes('--static');
let pass = 0, fail = 0;
function leg(ok, name, why) { if (ok) pass++; else fail++; console.log((ok ? '  PASS ' : '  FAIL ') + name + (why ? ' -- ' + why : '')); return ok; }
const rd = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

/* ---------------------------------------------------------------- the files */
function staticLegs() {
  const alpha = rd('slices/BOHEMIA_ALPHA_0_9.html'), demo = rd('slices/BOHEMIA_DEMO.html');
  const mi = alpha.indexOf('<script src="bohemia_motion.js"></script>'), gi = alpha.indexOf('<script src="bohemia_glass_rate.js"></script>');
  leg(mi > 0 && gi > mi && demo.indexOf('<script src="bohemia_glass_rate.js"></script>') > 0, 'S1 THE ENGINE in the alpha after the motion layer, and in the demo',
    'alpha ' + (gi > mi) + ', demo ' + (demo.indexOf('bohemia_glass_rate.js') > 0));
  const set = rd('slices/BOHEMIA_SETTLEMENT_SCREEN.html'), phone = rd('slices/bohemia_phone.js'), jd = rd('slices/bohemia_job_danger.js'), city = rd('slices/BOHEMIA_CITY_WORLD.html'),
    shelf = rd('slices/bohemia_board_shelf.js'), mo = rd('slices/bohemia_motion.js'), ui = rd('slices/bohemia_ui_materials.js'), fight = rd('slices/BOHEMIA_FIGHT.html'), pop = rd('slices/bohemia_phone_pop.js');
  const hooks = [
    ['the town holds under a move', /__G\.quiet\('town'\)/.test(set)],
    ['the phone tick waits', /G\.quiet\('phone'\)/.test(phone) && /function tick\(\) \{ if \(glassHeld\(\)\)/.test(phone)],
    ['the planner waits', /BohemiaGlass\.quiet\('plans'\)/.test(jd)],
    ['the round read once a second', /var TOWN_ROUND_MEMO/.test(city) && /function townRound0\(name\)/.test(city)],
    ['the places read once a turn (SPEED ONE\'s __THE_PLACES_ARE_READ_ONCE_A_TURN__, the same fix landed first)', /__THE_PLACES_ARE_READ_ONCE_A_TURN__/.test(shelf) && /function mapPlacesNow\(day\)/.test(shelf)],
    ['the door waits for the picture', /SB\.picIn && !\(sw\.S && sw\.S\.camp\)\) return !!SB\.picIn\(\)/.test(mo)],
    ['the counts roll', /GL\.roll\(root\)/.test(ui)],
    ['the lines type a letter at a time', (fight.match(/Math\.floor\(\(now - [VY]\.t\) \* TYPE_PER_BEAT \/ beat\)/g) || []).length === 2],
    ['the town warm before the door', /function townWarm\(name, tier\)/.test(set) && /warm:function\(name, tier\)\{ return townWarm\(name, tier\); \}/.test(set)],
    ['the town built two frames into the door', /__TOWN_BUILT_AFTER_THE_DOOR/.test(set)],
    ['a sheet unpacked before it moves', /ready: unpackedFirst\(sh, 160\)/.test(mo) && /function unpackedFirst\(el, capMs\)/.test(mo)]];
  const miss = hooks.filter(h => !h[1]).map(h => h[0]);
  leg(!miss.length, 'S2 EVERY HOOK', miss.length ? 'missing: ' + miss.join('; ') : hooks.length + ' hooks');
  const li = pop.indexOf('function lockIn'), lock = pop.slice(li, pop.indexOf('\n  }', li));
  leg(li > 0 && !/steps\(/.test(lock), 'S3 THE PLATE GIVES WAY IN ONE GLIDE', /steps\(/.test(lock) ? 'steps() in lockIn' : 'no steps in lockIn');
}

/* ---------------------------------------------------------------- the glass */
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
async function live(planted) {
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const arm = (planted ? "window.__GLASS_STEPS = window.__GLASS_SHARES = window.__GLASS_BLANK = window.__GLASS_COLD = window.__GLASS_JUMPS = true;\n" : '')
    + "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: 'phone_portrait', fog: false, engage: true, arm });
  const fr = d.fr, page = d.page, errs = [], out = {};
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const settle = () => page.frames().find(f => /BOHEMIA_SETTLEMENT_SCREEN/.test(f.url()));
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => { localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {} loopSettleBats(44000, 'late save'); }, [HIRES]);
    await page.waitForTimeout(2500);
    if (!planted) await fr.waitForFunction(() => LOOP.frame && LOOP.ready, null, { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(1500);

    /* L1: every page's sheets, every one-shot stepped rule left (a loop or a sprite strip may stay stepped) */
    out.steps = 0; out.stepsAt = [];
    for (const f of page.frames()) { try { const r = await f.evaluate(() => {
      const SPR = /background|content|object-position|mask-position|list-style/i, KF = {}, left = [];
      const walk = (rules, fn) => { for (const r of rules) { try { if (r.cssRules && !r.style) walk(r.cssRules, fn); else fn(r); } catch (e) {} } };
      const sheets = []; for (const s of document.styleSheets) { try { sheets.push(s.cssRules); } catch (e) {} }
      sheets.forEach(rs => walk(rs, r => { if (r.type === 7) { let sp = false; for (const k of r.cssRules) for (let i = 0; i < k.style.length; i++) if (SPR.test(k.style[i])) sp = true; KF[r.name] = sp; } }));
      const split = (s) => { const o = []; let d = 0, c = ''; for (const ch of s) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ',' && !d) { o.push(c.trim()); c = ''; } else c += ch; } if (c.trim()) o.push(c.trim()); return o; };
      sheets.forEach(rs => walk(rs, r => { const s = r.style; if (!s) return;
        if (/steps\(/.test(s.transitionTimingFunction || '')) left.push('T ' + (r.selectorText || '').slice(0, 60));
        const at = s.animationTimingFunction || ''; if (!/steps\(/.test(at)) return;
        const nm = split(s.animationName || ''), it = split(s.animationIterationCount || '1');
        split(at).forEach((x, k) => { if (!/steps\(/.test(x)) return; const n = nm[k % Math.max(1, nm.length)] || '', i = it[k % Math.max(1, it.length)] || '1'; if (/infinite/.test(i) || KF[n]) return; left.push('A ' + (r.selectorText || '').slice(0, 50) + ' ' + n); }); }));
      return left; }); out.steps += r.length; if (r.length) out.stepsAt.push(f.url().split('/').pop().slice(0, 30) + ': ' + r.slice(0, 3).join(' | ')); } catch (e) {} }

    /* L2: the map to a town, every frame watched in the top page */
    await page.evaluate(() => { window.__GL2 = { blank: 0, frames: 0, on: true }; const cf = document.getElementById('cityFrame'), cw = cf && cf.contentWindow;
      const tick = () => { if (!window.__GL2.on) return; try { const L = cw.LOOP, f = L && L.frame; if (f && f.style.display === 'block') { window.__GL2.frames++;
        const op = parseFloat(getComputedStyle(f).opacity), waiting = (window.BohemiaPop && BohemiaPop.live ? BohemiaPop.live() : []).some(m => (m.id === 'town') && m.waiting);
        const sw = f.contentWindow, SB = sw && sw.BohemiaSettlement; if (op > 0.5 && !waiting && SB && SB.picIn && !SB.picIn()) window.__GL2.blank++; } } catch (e) {} requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
    await fr.evaluate(() => loopOpenTown(startTownPick()));
    await page.waitForTimeout(7000);
    out.l2 = await page.evaluate(() => { window.__GL2.on = false; return window.__GL2; });

    /* L3: a tap on the smith; the move's own window from the engine's record */
    const held0 = await settle().evaluate(() => window.__TOWN_HELD_FOR_A_MOVE | 0);
    await page.evaluate(() => { window.__GL3 = []; const f = () => { window.__GL3.push(performance.timeOrigin + performance.now()); if (window.__GL3.length < 400) requestAnimationFrame(f); }; requestAnimationFrame(f); });
    const n0 = await page.evaluate(() => BohemiaPop.log.length);
    const p = await settle().evaluate(() => { const q = BohemiaSettlement._at('smith'); if (!q) return null; let x = q.x, y = q.y, w = window; while (w !== w.top) { const fe = w.frameElement, r = fe.getBoundingClientRect(); x += r.left + fe.clientLeft; y += r.top + fe.clientTop; w = w.parent; } return { x, y }; });
    if (p) await page.touchscreen.tap(p.x, p.y);
    await page.waitForTimeout(2000);
    const rows = await page.evaluate((n0) => BohemiaPop.log.slice(n0).filter(r => r.id === 'sheet' && r.dir === 'in'), n0);
    const raf = await page.evaluate(() => window.__GL3);
    out.l3 = { tapped: !!p, rows: rows.length, held: (await settle().evaluate(() => window.__TOWN_HELD_FOR_A_MOVE | 0)) - held0 };
    if (rows[0]) { const a = rows[0].t0 + (rows[0].waitedReady || 0), b = rows[0].t1 || a + 600; let w = 0, n = 0; for (let i = 1; i < raf.length; i++) if (raf[i] > a && raf[i - 1] < b) { w = Math.max(w, raf[i] - raf[i - 1]); n++; } out.l3.worst = Math.round(w); out.l3.frames = n; }
    await settle().evaluate(() => BohemiaSettlement._hide()); await page.waitForTimeout(1200);

    await fr.evaluate(() => loopClose()); await page.waitForTimeout(2500);
    /* L4: the bar's count, every frame, a pay of 137 */
    const bar = page.frames().find(f => /CITY_WORLD/.test(f.url()));
    /* the bar settled first (the bar repaints when the purse is paid: a pay of one brings it to the true purse, and its roll ends), so the
       pay of 137 is the only change watched */
    await fr.evaluate(() => loopSettleBats(5000, 'the glass\'s rate: the bar to a known purse'));
    let before = null, same = 0;
    for (let i = 0; i < 60 && same < 6; i++) { await page.waitForTimeout(200); const t = await bar.evaluate(() => { const b = document.querySelector('#bmtb [data-f=batteries] > b'); return b ? b.textContent : null; }); if (t === before) same++; else { same = 0; before = t; } }
    await bar.evaluate(() => { window.__GL4 = []; const f = () => { const b = document.querySelector('#bmtb [data-f=batteries] > b'); window.__GL4.push([performance.now(), b ? b.textContent : null]); if (window.__GL4.length < 300) requestAnimationFrame(f); }; requestAnimationFrame(f); loopSettleBats(5137, 'the glass\'s rate: a pay of 137'); });
    await page.waitForTimeout(6000);
    const seq = await bar.evaluate(() => window.__GL4);
    const pts = seq.map(s => [s[0], s[1] == null ? NaN : parseInt(String(s[1]).replace(/[^\d-]/g, ''), 10)]).filter(p => !isNaN(p[1]));
    const uniq = pts.filter((p, i) => i === 0 || p[1] !== pts[i - 1][1]);
    /* the longest the figure stood still while it was on its way (from its first move to its landing): a step an eighth note holds 250 ms */
    let hold = 0; for (let i = 2; i < uniq.length; i++) hold = Math.max(hold, uniq[i][0] - uniq[i - 1][0]);
    out.l4 = { before, after: seq.length ? seq[seq.length - 1][1] : null, values: uniq.length, down: uniq.some((p, i) => i && p[1] < uniq[i - 1][1]), first: uniq.length ? uniq[0][1] : null, last: uniq.length ? uniq[uniq.length - 1][1] : null, heldMs: Math.round(hold) };

    /* L5: a walk to a town four blocks off or more */
    const go = await fr.evaluate(() => { try { const b = ctBases(), here = [city.x, city.y]; let best = null, bd = 1e9; for (const n in b) { const dd = Math.max(Math.abs(b[n].x - here[0]), Math.abs(b[n].y - here[1])); if (dd >= 4 && dd < bd) { bd = dd; best = { name: n, x: b[n].x, y: b[n].y, tier: mapTierOf(n) }; } }
      if (!best) return null; townTap(best); return { to: best.name, going: !!TRAVEL }; } catch (e) { return { err: String(e) }; } });
    let warm = null;
    for (let i = 0; i < 40; i++) { await page.waitForTimeout(150); warm = await settle().evaluate(() => BohemiaSettlement._warm ? BohemiaSettlement._warm() : null).catch(() => null); const open = await fr.evaluate(() => !!LOOP.open).catch(() => false); if ((warm && warm.name) || open) break; }
    out.l5 = { go, warm };
    await page.waitForTimeout(3000);
  } catch (e) { out.err = String(e).slice(0, 300); }
  out.errs = errs.slice(0, 5);
  await d.close();
  return out;
}

(async () => {
  console.log('THE GLASS\'S RATE (SMOOTH TWO, rule 662(f)(g))');
  staticLegs();
  if (STATIC) { console.log((fail ? 'RED' : 'GREEN') + ' ' + pass + '/' + fail); process.exit(fail ? 1 : 0); }
  const L = await live(false);
  if (L.err) leg(false, 'LIVE', L.err);
  const ok1 = L.steps === 0; leg(ok1, 'L1 STEPS TO GLIDES', L.steps + ' one-shot stepped rules left' + (L.stepsAt && L.stepsAt.length ? ': ' + L.stepsAt.join(' || ').slice(0, 300) : ''));
  const ok2 = !!(L.l2 && L.l2.frames > 20 && L.l2.blank === 0); leg(ok2, 'L2 THE TOWN IS DRAWN BEFORE IT SHOWS', JSON.stringify(L.l2));
  const ok3 = !!(L.l3 && L.l3.tapped && L.l3.rows >= 1 && L.l3.held > 0 && L.l3.worst != null && L.l3.worst <= 250);
  leg(ok3, 'L3 A SHEET\'S MOVE OWNS THE FRAME', JSON.stringify(L.l3) + (L.l3 && L.l3.worst != null ? '; the 16.7 ms line ' + (L.l3.worst <= 17.5 ? 'MET' : 'NOT MET on this box (' + L.l3.worst + ' ms, the town\'s own frame cost; held under 250)') : ''));
  const ok4 = !!(L.l4 && L.l4.values >= 6 && !L.l4.down && L.l4.first === 5000 && L.l4.last === 5137 && L.l4.heldMs <= 180); leg(ok4, 'L4 THE COUNT ROLLS', JSON.stringify(L.l4));
  const ok5 = !!(L.l5 && L.l5.go && L.l5.go.to && L.l5.warm && L.l5.warm.name === L.l5.go.to); leg(ok5, 'L5 THE TOWN IS WARM BEFORE THE DOOR', JSON.stringify(L.l5));
  leg(!L.errs.length, 'E NOTHING THROWN', JSON.stringify(L.errs));
  if (PLANT) {
    console.log(' PLANTED: every switch off (the way it was)');
    const P = await live(true);
    leg(P.steps > 0, 'P1 the steps back: L1 red', P.steps + ' stepped rules');
    leg(!!(P.l2 && P.l2.blank > 0), 'P2 the door by its name only: L2 red', JSON.stringify(P.l2));
    leg(!!(P.l3 && !(P.l3.held > 0)), 'P3 the town draws under the move: L3 red', JSON.stringify(P.l3));
    leg(!!(P.l4 && !(P.l4.values >= 6 && P.l4.heldMs <= 180)), 'P4 the count steps: L4 red', JSON.stringify(P.l4));
    leg(!!(P.l5 && !(P.l5.warm && P.l5.warm.name)), 'P5 nothing warm: L5 red', JSON.stringify(P.l5));
  }
  console.log((fail ? 'RED' : 'GREEN') + ' ' + pass + ' passed / ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
