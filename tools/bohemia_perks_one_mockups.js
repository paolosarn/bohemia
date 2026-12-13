#!/usr/bin/env node
/* ============================================================================
   PERKS ONE: THE THREE LOOKS, RENDERED ON HIS REAL CREW SCREEN (12/13/26; ask row 1117; the design record
   records/BOHEMIA_PERKS_ONE_THE_PERK_TREE_12_13_26.md). The task: 'three different looks drawn as real phone-size mockups (rendered,
   not described)'. So they are drawn ON the game: one fresh game through the demo's door (the stranger's kit, never forked), the
   phone's CREW, the first hired man given three levels the recap's way and two perks the engine's way (as
   tools/bohemia_perks_one_the_tree_in_play.js); then, for each look, slices/bohemia_perk_tree.js is put into the crew screen's page
   and its drawTree pointed at it (SAID PLAINLY: the game's files are not changed by this tool; the screen is drawn by the renderer
   for the picture only), one perk a point can take is read, and its card is laid on the phone's crew page the way the build lays it.
   PERKS1_SIDE=1 for 844 x 390.   node tools/bohemia_perks_one_mockups.js <outdir>
   ========================================================================== */
'use strict';
const K = require('./bohemia_eyes_stranger_kit.js');
const fs = require('fs'), path = require('path');
const OUT = process.argv[2] || '/tmp/perks1_mockups';
const SIDE = !!process.env.PERKS1_SIDE, TAG = SIDE ? 'sideways' : 'upright';
(async () => {
  const k = await K.open({ out: OUT, page: 'demo', cpu: 1, dpr: 2, side: SIDE });
  const R = { size: SIDE ? '844x390' : '390x844', looks: {} };
  try {
    await k.door(); const S0 = await k.settle();
    const cb = await k.where(k.page.mainFrame(), '#bohphone .app[data-app=crew]') || (S0 && await k.where(S0.f, '#crew'));
    if (cb) await k.tap(cb);
    const RF = await k.until(async () => { const f = k.roster(); return f && await f.evaluate(() => !!(window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready && BohemiaRosterScreen.state.crew.length)).catch(() => false) ? f : null; }, 40000);
    if (!RF) throw new Error('the crew screen never opened');
    await k.wait(2500);
    R.man = await RF.evaluate(async () => {
      const S = BohemiaRosterScreen.state, C = BohemiaRoster;
      let i = S.crew.findIndex(m => !m.main && !m.dead && m.level < 9); if (i < 0) i = 0; const m = S.crew[i];
      for (let n = 0; n < 3; n++) { const need = C.xpFor(m.level + 1) - (m.xp || 0) + 1; BohemiaRosterScreen.afterFight([{ name: m.name, xpGained: need }]);
        const rl = (m.rolls || [])[0]; if (!rl) break; C.raise(m, Object.keys(rl.gains).sort((a, b) => ((m.stars[b] | 0) - (m.stars[a] | 0)) || (rl.gains[b] - rl.gains[a])).slice(0, rl.pick)); }
      for (let n = 0; n < 2 && m.points > 1; n++) { const ch = C.perkChoices(m); if (ch && ch.length) C.takePerk(m, ch[0].id); }
      S.view = 'man'; BohemiaRosterScreen.choose(i);
      await new Promise(r => { const s = document.createElement('script'); s.src = 'bohemia_perk_tree.js'; s.onload = r; s.onerror = r; document.head.appendChild(s); });
      return { i, name: m.name, level: m.level, points: m.points, perks: (m.perks || []).slice(), renderer: !!window.BohemiaPerkTree };
    });
    k.log('the man', JSON.stringify(R.man));
    for (const LOOK of ['A', 'B', 'C']) {
      const got = await RF.evaluate(async (LOOK) => {
        const short = {}; (BohemiaRoster.data.perkRows || []).forEach(r => { short[r.id] = r.short; });
        window.__MOCK_CARD = null;
        const S = BohemiaRosterScreen.state, m = S.crew[S.sel];
        S.view = 'man'; BohemiaRosterScreen.choose(S.sel);   /* the screen draws itself; then the tree box is drawn by the renderer */
        await new Promise(r => setTimeout(r, 300));
        const el = document.getElementById('tree'); el.hidden = false; el.className = ''; el.removeAttribute('style');
        const T = BohemiaRoster.perkTree(m); T.rows.forEach(r => r.perks.forEach(p => { p.short = short[p.id]; }));
        const teach = document.getElementById('perkgrow');
        BohemiaPerkTree.draw(el, { rows: T.rows, name: m.name, main: !!m.main, points: m.points, spent: T.spent, look: LOOK,
          teach: teach ? teach.cloneNode(true) : null, onRead: c => { window.__MOCK_CARD = c; }, onTake: () => {} });
        await new Promise(r => setTimeout(r, 600));
        const can = document.querySelector('#tree .pk.can'); if (can) can.click();
        await new Promise(r => setTimeout(r, 400));
        const t = document.getElementById('tree').getBoundingClientRect();
        return { card: window.__MOCK_CARD, pk: document.getElementById('tree').dataset.pk, tree: [Math.round(t.x), Math.round(t.y), Math.round(t.width), Math.round(t.height)],
          drawn: document.querySelectorAll('#tree canvas[data-drawn="1"]').length, squares: document.querySelectorAll('#tree .pk').length };
      }, LOOK);
      k.log('look', LOOK, JSON.stringify(got).slice(0, 400));
      /* the card on the phone's crew page, the way the build lays it (the renderer's own card element, made in the top page) */
      await k.page.evaluate(async ([card, LOOK]) => {
        const cp = document.querySelector('#bohphone .crewp'); if (!cp || !card) return;
        let box = cp.querySelector('.cperk'); if (box) box.remove();
        let fr = [...document.querySelectorAll('iframe')].map(f => { try { return f.contentWindow; } catch (e) { return null; } }).filter(Boolean);
        const deep = []; const walk = w => { deep.push(w); for (let i = 0; i < w.frames.length; i++) { try { walk(w.frames[i]); } catch (e) {} } }; walk(window);
        const RW = deep.find(w => { try { return !!w.BohemiaPerkTree; } catch (e) { return false; } }); if (!RW) return;
        box = document.createElement('div'); box.className = 'cperk';
        box.style.cssText = 'flex:0 0 auto;padding:5px 4px 4px;margin:0 0 2px;background:linear-gradient(rgba(18,19,24,.92),rgba(8,9,12,.92));box-shadow:inset 0 0 0 1px rgba(244,243,236,.18)';
        const el = RW.BohemiaPerkTree.cardEl(document, card, LOOK, 30); box.appendChild(el);
        el.style.fontSize = '8px'; el.style.lineHeight = '10px'; el.querySelector('p').style.cssText = 'font-size:8px;line-height:10px;margin:2px 0 0';
        el.querySelector('small').style.fontSize = '7px'; el.querySelector('u').style.fontSize = '7px';
        if (card.state === 'can') { const t = document.createElement('button'); t.type = 'button'; t.textContent = 'TAKE IT';
          t.style.cssText = 'display:block;width:100%;height:24px;margin-top:4px;border:0;font:9px "BohemiaCasing",monospace;letter-spacing:1.5px;color:#111114;background:linear-gradient(#f8cb5e,#dc9c2c);box-shadow:2px 0 0 rgba(255,52,64,.30),-1px 0 0 rgba(48,206,255,.24)';
          box.appendChild(t); }
        const cm = cp.querySelector('.cman'); if (cm) cm.style.display = 'none';
        const tabs = cp.querySelector('.ctabs'); if (tabs) { tabs.style.flex = '0 0 auto'; tabs.after(box); }
      }, [got.card, LOOK]);
      await k.wait(900);
      R.looks[LOOK] = Object.assign(got, { pic: await k.shot('mockup ' + LOOK + ' ' + TAG) });
    }
  } catch (e) { R.err = String(e && e.stack || e).slice(0, 600); k.log('THREW', R.err); }
  fs.writeFileSync(path.join(OUT, 'mockups.json'), JSON.stringify(R, null, 1));
  await k.finish();
})();
