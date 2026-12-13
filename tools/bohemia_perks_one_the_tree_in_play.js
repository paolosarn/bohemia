#!/usr/bin/env node
/* ============================================================================
   PERKS ONE: THE PERK TREE, IN HIS GAME (12/13/26; ask row 1117, Paolo 12/13: 'The perk tree is still ugly as fuck').
   One fresh game through the demo's own door on the stranger's kit (tools/bohemia_eyes_stranger_kit.js, never forked), the phone's
   CREW app, the first hired man; three levels' XP handed the way a fight's recap hands it (the crew screen's own afterFight; SAID
   PLAINLY: no fight is played for it), his numbers raised the way RAISE THEM does (BohemiaRoster.raise), two perks taken through the
   engine's own takePerk so the tree shows TAKEN, ONE POINT TO SPEND and the shut rows at once; then his STATS screen photographed,
   one perk tapped once (its card), and the glass read: every perk square's box, state and icon.
   PERKS1_SIDE=1 (844 x 390) | PERKS1_LAPTOP=1 (1366 x 768) | default 390 x 844 | PERKS1_PAGE=alpha | PERKS1_TAG=before|after
   node tools/bohemia_perks_one_the_tree_in_play.js <outdir>
   ========================================================================== */
'use strict';
const K = require('./bohemia_eyes_stranger_kit.js');
const fs = require('fs'), path = require('path');
const OUT = process.argv[2] || '/tmp/perks1_tree';
(async () => {
  const LAP = !!process.env.PERKS1_LAPTOP, SIDE = !!process.env.PERKS1_SIDE, TAG = process.env.PERKS1_TAG || 'now';
  const PAGE = process.env.PERKS1_PAGE === 'alpha' ? 'alpha' : 'demo';
  const k = await K.open({ out: OUT, page: PAGE, cpu: 1, dpr: 2, laptop: LAP, side: SIDE });
  const R = { size: LAP ? '1366x768' : SIDE ? '844x390' : '390x844', page: PAGE, tag: TAG };
  try {
    const d = await k.door(); R.door = d.inGame;
    const S = await k.settle();
    const cb = await k.where(k.page.mainFrame(), '#bohphone .app[data-app=crew]') || (S && await k.where(S.f, '#crew'));
    k.log('the crew door', cb ? cb.t : 'none'); if (cb) await k.tap(cb);
    const RF = await k.until(async () => { const f = k.roster(); return f && await f.evaluate(() => !!(window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready && BohemiaRosterScreen.state.crew.length)).catch(() => false) ? f : null; }, 40000);
    if (!RF) throw new Error('the crew screen never opened');
    await k.wait(2500);
    R.man = await RF.evaluate(async () => {
      const S = BohemiaRosterScreen.state, C = BohemiaRoster;
      let i = S.crew.findIndex(m => !m.main && !m.dead && m.level < 9); if (i < 0) i = 0;
      const m = S.crew[i];
      /* three levels the way a recap hands them, each raised with RAISE THEM's own call (his four best by stars) */
      for (let n = 0; n < 3; n++) {
        const need = C.xpFor(m.level + 1) - (m.xp || 0) + 1;
        BohemiaRosterScreen.afterFight([{ name: m.name, xpGained: need }]);
        const rl = (m.rolls || [])[0]; if (!rl) break;
        const keys = Object.keys(rl.gains).sort((a, b) => ((m.stars[b] | 0) - (m.stars[a] | 0)) || (rl.gains[b] - rl.gains[a])).slice(0, rl.pick);
        C.raise(m, keys);
      }
      /* two perks taken through the engine's own door, the cheapest open ones, so a row opens and a point is still free */
      for (let n = 0; n < 2 && m.points > 1; n++) { const ch = C.perkChoices(m); if (ch && ch.length) C.takePerk(m, ch[0].id); }
      S.view = 'man'; BohemiaRosterScreen.choose(i);
      await new Promise(r => setTimeout(r, 400));
      return { i, name: m.name, level: m.level, points: m.points, perks: (m.perks || []).slice() };
    });
    k.log('the man', JSON.stringify(R.man));
    await k.wait(1500);
    R.pics = [];
    R.pics.push(await k.shot(TAG + ' the stats screen'));
    /* the tree read off the glass */
    R.glass = await RF.evaluate(() => {
      const t = document.getElementById('tree') || document.querySelector('[data-perktree]');
      const box = t ? t.getBoundingClientRect() : null;
      const sq = [...document.querySelectorAll('[data-perk]')].map(x => { const r = x.getBoundingClientRect(); const im = x.querySelector('img,canvas');
        return { id: x.dataset.perk, cls: x.className, w: Math.round(r.width), h: Math.round(r.height), icon: !!(im && (im.naturalWidth || im.width)) }; });
      return { tree: box ? { x: Math.round(box.x), y: Math.round(box.y), w: Math.round(box.width), h: Math.round(box.height) } : null, squares: sq.length,
        states: sq.reduce((a, s) => { const k = (s.cls.match(/\b(had|can|open|shut)\b/) || [])[1] || 'none'; a[k] = (a[k] | 0) + 1; return a; }, {}),
        noIcon: sq.filter(s => !s.icon).map(s => s.id), sizes: [...new Set(sq.map(s => s.w + 'x' + s.h))].slice(0, 6),
        words: t ? t.innerText.replace(/\s+/g, ' ').trim().slice(0, 600) : null, inner: innerWidth + 'x' + innerHeight };
    });
    k.log('the glass', JSON.stringify(R.glass).slice(0, 900));
    /* one perk read: the first square a point can take */
    const p = await k.where(RF, '[data-perk].can') || await k.where(RF, '[data-perk]');
    if (p) { await k.tap(p); await k.wait(900); R.pics.push(await k.shot(TAG + ' one perk read')); R.said = await RF.evaluate(() => { const s = document.getElementById('said') || document.querySelector('[data-perkcard]'); return s ? s.innerText.replace(/\s+/g, ' ').trim().slice(0, 300) : null; }); k.log('said', R.said); }
  } catch (e) { R.err = String(e && e.stack || e).slice(0, 600); k.log('THREW', R.err); }
  fs.writeFileSync(path.join(OUT, 'tree.json'), JSON.stringify(R, null, 1));
  await k.finish();
})();
