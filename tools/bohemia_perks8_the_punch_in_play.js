#!/usr/bin/env node
/* ============================================================================
   PERKS EIGHT: THE MAN WHO PUNCHES IT OUT, IN HIS GAME (12/6/26; VAMILY rule 531(c)-(e), rule 565(d): 'no lane says a thing is fixed,
   live or good without a real picture from the live build at both sizes').
   One fresh game through the alpha's own door on the stranger's kit (tools/bohemia_eyes_stranger_kit.js, never forked), the game's own
   seed: the map's door into the Mob's town (loopOpenTown, how the map opens a town), a real finger on the bar, his panel; one tap on a
   perk and a second; then the CREW button in the town and the man's tree (UI TEN's screen, only photographed).
   SAID PLAINLY: a fresh game's men have taken no perk yet, so the tool gives two of them perks the way the crew screen keeps them
   (their saved record and the day each was taken); everything after that is the game's own path.
   PUNCH_LAPTOP=1 (1366 x 768, a mouse) | PUNCH_VP=390x664 (his iPhone in Safari) | default 390 x 844
   node tools/bohemia_perks8_the_punch_in_play.js <outdir>
   ========================================================================== */
'use strict';
const K = require('./bohemia_eyes_stranger_kit.js');
const fs = require('fs'), path = require('path');
const OUT = process.argv[2] || '/tmp/perks8_punch';
(async () => {
  const LAP = !!process.env.PUNCH_LAPTOP, VP = process.env.PUNCH_VP ? { width: +process.env.PUNCH_VP.split('x')[0], height: +process.env.PUNCH_VP.split('x')[1] } : null;
  const k = await K.open({ out: OUT, page: 'alpha', cpu: 1, dpr: 2, laptop: LAP, vp: VP || undefined });
  const R = { size: LAP ? '1366x768' : VP ? process.env.PUNCH_VP : '390x844' };
  try {
    const d = await k.door(); R.door = d.inGame;
    const C = () => k.city();
    const inTown = async () => C().evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block' && LOOP.open)).catch(() => false);
    if (await inTown()) { await C().evaluate(() => { try { loopClose(); } catch (e) {} }); await k.until(async () => !(await inTown()), 20000); await k.wait(2000); }
    R.mix = await C().evaluate(() => { try { return townMixOpen('Mob'); } catch (e) { return null; } });
    R.day = await C().evaluate(() => { try { return mapState().day; } catch (e) { return null; } });
    k.log('the Mob\'s mix', JSON.stringify(R.mix), 'day', R.day);
    await C().evaluate(() => { const b = ctBases().Mob; loopOpenTown({ name: 'Mob', x: b.x | 0, y: b.y | 0, tier: mapTierOf('Mob') }); });
    await k.until(inTown, 30000); await k.wait(5000);
    const S = await k.settle(); if (!S) throw new Error('no town frame');
    /* the crew screen keeps a man's record the first time CREW is opened (measured: nothing is kept before); open it once as he does */
    const cb0 = await k.where(k.page.mainFrame(), '#bohphone .app[data-app=crew]') || await k.where(S.f, '#crew'); if (cb0) { await k.tap(cb0); await k.until(async () => k.roster(), 20000); await k.wait(5000); }
    { const rf = k.roster(), done = (rf && await k.where(rf, 'button,.act,div', '^DONE$')) || await k.findText('button,.act', '^DONE$'); if (done) await k.tap(done); }   /* DONE, as he closes it */
    await k.wait(2500);
    /* the two men's perks, kept the way the crew screen keeps them */
    R.men = await k.page.evaluate((day) => { const c = JSON.parse(localStorage.getItem('bohemia.climb.v1') || '{}'), names = Object.keys(c);
      const co = JSON.parse(localStorage.getItem('bohemia.company.v1') || '[]'), book = {};
      const give = (n, perks, lv) => { if (!c[n]) return; c[n].perks = perks.slice(); c[n].level = Math.max(c[n].level | 0, lv); c[n].points = 0; book[String(n).toUpperCase()] = {};
        perks.forEach((p, i) => { book[String(n).toUpperCase()][p] = { day: Math.max(1, (day | 0) - [30, 6][i % 2]), lv: 2 + i }; });
        co.forEach(m => { if (m && m.name === n) m.perks = perks.slice(); }); };
      const order = co.map(m => m && m.name).filter(n => c[n]); const a = order[0] || names[0], b = order[1] || names[1];
      give(a, ['colossus', 'fast_adaptation'], 3); give(b, ['pathfinder', 'dodge'], 3);
      localStorage.setItem('bohemia.climb.v1', JSON.stringify(c)); localStorage.setItem('bohemia.company.v1', JSON.stringify(co)); localStorage.setItem('bohemia.perks.taken.v1', JSON.stringify(book));
      return [a, b]; }, R.day);
    k.log('the men given perks', JSON.stringify(R.men));
    R.building = await S.f.evaluate(() => BohemiaThePunch.building());
    const press = async (x, y) => { if (LAP) await k.page.mouse.click(x, y); else await k.page.touchscreen.tap(x, y); };
    /* a real finger on his building's drawn box: its middle, then across it (a man of the crowd can stand at its middle) */
    let opened = null;
    for (const [fx, fy] of [[.5, .5], [.5, .25], [.3, .3], [.7, .3], [.5, .75], [.25, .6], [.75, .6]]) {
      const r = await S.f.evaluate(([k, fx, fy]) => { if (!BohemiaSettlement.where(k)) return null; const b = BohemiaSettlement._box(k), V = BohemiaSettlement._view(), sc = document.getElementById('scene').getBoundingClientRect();
        return { x: sc.left + V.ox + (b[0] + (b[2] - b[0]) * fx) * V.s, y: sc.top + V.oy + (b[1] + (b[3] - b[1]) * fy) * V.s }; }, [R.building, fx, fy]);
      if (!r) break; await k.wait(300); await press(S.b.x + r.x, S.b.y + r.y); await k.wait(1500);
      if (await S.f.evaluate(() => BohemiaSettlement.state.open) === R.building) { opened = [fx, fy]; break; }
      await k.page.keyboard.press('Escape'); await k.wait(600); }
    R.finger = opened; k.log('his building', R.building, 'opened by a finger at', JSON.stringify(opened));
    await k.until(() => S.f.evaluate(() => !!document.getElementById('punchman')), 20000);
    R.row = await S.f.evaluate(() => { const e = document.getElementById('punchman'); return e ? e.innerText.replace(/\s+/g, ' ') : null; });
    await k.shot('0 his row in the building');
    { const h = await S.f.$('#punchman'); const bb = h && await h.boundingBox(); if (bb) await press(bb.x + bb.width / 2, bb.y + bb.height / 2); await k.wait(1500); }
    await k.until(() => S.f.evaluate(() => !!document.getElementById('punch')), 20000);
    const look = (tag) => S.f.evaluate((tag) => { const e = document.getElementById('punch'); if (!e) return null; const sh = document.getElementById('sheet');
      return { tag, said: (document.getElementById('punchsay') || {}).textContent, who: (e.querySelector('.u-who') || {}).textContent, card: ((document.getElementById('punchcard') || {}).innerText || '').replace(/\s+/g, ' '),
        cells: [...e.querySelectorAll('button.pmk')].map(c => c.dataset.man + ':' + c.dataset.perk + ':' + (c.dataset.why || c.dataset.price)), whole: sh.scrollHeight <= sh.clientHeight + 1, sheet: [sh.clientHeight, sh.scrollHeight], glass: innerHeight }; }, tag);
    R.geo = await S.f.evaluate(() => { const sh = document.getElementById('sheet'), pn = document.getElementById('punch'), r = pn ? pn.getBoundingClientRect() : null;
      const rules = []; for (const ss of document.styleSheets) { let rs; try { rs = ss.cssRules; } catch (e) { continue; } const walk = (r) => { if (r.cssRules) { for (const x of r.cssRules) walk(x); return; }
        if (r.selectorText && r.style && (r.style.overflow || r.style.overflowY)) { try { if (sh.matches(r.selectorText)) rules.push(r.selectorText.slice(0, 160) + ' => ' + (r.style.overflow || r.style.overflowY) + ' @' + (ss.href || 'inline').split('/').pop()); } catch (e) {} } }; for (const r of rs) walk(r); }
      return { rules, inline: sh && sh.getAttribute('style'), htmlCls: document.documentElement.className, inner: [innerWidth, innerHeight], sheet: sh ? { top: sh.getBoundingClientRect().top, h: sh.clientHeight, sh: sh.scrollHeight, st: sh.scrollTop, ov: getComputedStyle(sh).overflowY } : null, punch: r ? [Math.round(r.top), Math.round(r.bottom)] : null }; });
    R.geo.frame = S.b; R.geo.vp = k.page.viewportSize(); k.log('the glass', JSON.stringify(R.geo).slice(0, 400));
    R.him = await look('him'); await k.wait(400); await k.shot('1 the man at the end of the bar');
    const cell = async (man, perk) => { const h = await S.f.$('#punch button.pmk[data-man="' + man + '"][data-perk="' + perk + '"]'); if (!h) return false; const bb = await h.boundingBox(); await press(bb.x + bb.width / 2, bb.y + bb.height / 2); await k.wait(1100); return true; };
    const b0 = await S.f.evaluate(() => BohemiaSettlement._bats());
    await cell(R.men[1], 'pathfinder'); R.trade = await look('trade'); await k.wait(400); await k.shot('2 one tap says the trade');
    await cell(R.men[1], 'pathfinder'); R.done = await look('done'); await k.wait(400); await k.shot('3 the second tap punches it out');
    const b1 = await S.f.evaluate(() => BohemiaSettlement._bats());
    R.paid = b0 - b1;
    R.saved = await k.page.evaluate((n) => ({ climb: (JSON.parse(localStorage.getItem('bohemia.climb.v1') || '{}')[n] || {}), cond: (JSON.parse(localStorage.getItem('bohemia.condition.v1') || 'null') || {}) }), R.men[1]);
    R.saved = { perks: R.saved.climb.perks, points: R.saved.climb.points };
    R.daze = await S.f.evaluate((n) => BohemiaCondition.wounded().filter(w => w.name === n).map(w => ({ left: w.left, row: w.injury && w.injury.fresh && w.injury.fresh.name }))[0] || null, R.men[1]);
    k.log('paid', R.paid, 'saved', JSON.stringify(R.saved), 'daze', JSON.stringify(R.daze));
    /* the CREW button in the town: his man's tree */
    { const x = await k.where(S.f, '#sheet #close'); if (x) await k.tap(x); else await k.page.keyboard.press('Escape'); await k.wait(1500); }   /* his sheet closed, as he closes it */
    const cb = await k.where(k.page.mainFrame(), '#bohphone .app[data-app=crew]') || await k.where(S.f, '#crew'); k.log('the crew door', cb ? cb.t : 'none'); if (cb) { await k.tap(cb); await k.wait(6000); }
    const RF = await k.until(async () => k.roster(), 20000);
    if (RF) { await RF.evaluate((n) => { try { BohemiaRosterScreen.open({ view: 'man', select: n }); } catch (e) {} }, R.men[1]).catch(() => {}); await k.wait(2500);
      R.tree = await RF.evaluate((n) => { const S = BohemiaRosterScreen.state, m = S.crew.filter(x => x.name === n)[0], pk = document.querySelector('#ptree .pk[data-perk="pathfinder"]'), hd = document.querySelector('#ptree .phd em');
        return { perks: m && m.perks, points: m && m.points, pathfinder: pk ? pk.className : null, head: hd ? hd.textContent : null }; }, R.men[1]).catch(e => ({ err: String(e) }));
      await k.shot('4 the crew screen, the point back'); }
    k.log('the tree', JSON.stringify(R.tree));
  } catch (e) { R.err = String(e && e.stack || e).slice(0, 600); k.log('THREW', R.err); }
  fs.writeFileSync(path.join(OUT, 'punch.json'), JSON.stringify(R, null, 1));
  await k.finish();
})();
