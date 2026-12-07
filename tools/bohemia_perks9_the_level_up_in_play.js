#!/usr/bin/env node
/* ============================================================================
   PERKS NINE: A STAR DOUBLES THE ROLL, IN HIS GAME (12/7/26; VAMILY rule 577(b), rule 565(d): 'no lane says a thing is fixed, live
   or good without a real picture from the live build at both sizes'; rule 569: no ranges or math on screen).
   One fresh game through the demo's own door (rule 579, Paolo 12/7: 'If I want to play the game, I'll play the fucking demo'; PERKS9_PAGE=alpha for the workshop) on the stranger's kit (tools/bohemia_eyes_stranger_kit.js, never forked), the game's own
   seed and his front picks; the phone's CREW app; the man with the most stars; ONE level's XP handed the way a fight's recap hands it
   (the crew screen's own afterFight, the BOHEMIA_FIGHT_OVER path; SAID PLAINLY: no fight is played for it); his LEVEL UP opened and
   photographed; the glass read: each row's stars and its green amount, and every word on the sheet (no range, no 'stars:', no math).
   PERKS9_LAPTOP=1 (1366 x 768, a mouse) | default 390 x 844 | PERKS9_PAGE=alpha | PERKS9_ORIGIN=wolf (default: the Lone Wolf, his screenshot's three at three)
   node tools/bohemia_perks9_the_level_up_in_play.js <outdir>
   ========================================================================== */
'use strict';
const K = require('./bohemia_eyes_stranger_kit.js');
const fs = require('fs'), path = require('path');
const OUT = process.argv[2] || '/tmp/perks9_level_up', ORIGIN = process.env.PERKS9_ORIGIN || 'wolf';
(async () => {
  const LAP = !!process.env.PERKS9_LAPTOP;
  const PAGE = process.env.PERKS9_PAGE === 'alpha' ? 'alpha' : 'demo';   /* rule 579 (Paolo 12/7): the game is the demo's; the alpha is the workshop */
  const k = await K.open({ out: OUT, page: PAGE, cpu: 1, dpr: 2, laptop: LAP });
  const R = { size: LAP ? '1366x768' : '390x844', origin: ORIGIN, page: PAGE };
  /* the origin of his screenshot (three stats at three stars: the Lone Wolf), picked on the front the way he picks it: a click on its
     card in the front's strip as the front draws (SAID PLAINLY: the tool makes that one click; BEGIN and every GO are the kit's) */
  await k.ctx.addInitScript((id) => { if (window.__P9_PICKED) return; const go = () => { const b = document.querySelector('button.org[data-k="origin"][data-v="' + id + '"]');
    if (b && !window.__P9_PICKED) { window.__P9_PICKED = true; b.click(); return true; } return false; };
    const mo = new MutationObserver(() => { if (go()) mo.disconnect(); }); document.addEventListener('DOMContentLoaded', () => { if (!go()) mo.observe(document.body, { childList: true, subtree: true }); }); }, ORIGIN);
  try {
    const d = await k.door(); R.door = d.inGame;
    R.picked = await k.page.evaluate(() => { try { const j = JSON.parse(localStorage.getItem('bohemia.origin.roll.v1') || 'null'); return j && (j.origin || j.id); } catch (e) { return null; } });
    k.log('the origin played', R.picked);
    const S = await k.settle();
    const cb = await k.where(k.page.mainFrame(), '#bohphone .app[data-app=crew]') || (S && await k.where(S.f, '#crew'));
    k.log('the crew door', cb ? cb.t : 'none'); if (cb) await k.tap(cb);
    const RF = await k.until(async () => { const f = k.roster(); return f && await f.evaluate(() => !!(window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready && BohemiaRosterScreen.state.crew.length)).catch(() => false) ? f : null; }, 40000);
    if (!RF) throw new Error('the crew screen never opened');
    await k.wait(3000);
    /* the man with the most stars (three-star stats first), as a player would level the one he cares about */
    R.man = await RF.evaluate(() => { const S = BohemiaRosterScreen.state;
      const sc = m => Object.keys(m.stars || {}).reduce((a, k) => a + Math.pow(4, m.stars[k] | 0), 0);
      const men = S.crew.map((m, i) => ({ i, name: m.name, level: m.level, stars: Object.assign({}, m.stars || {}), score: sc(m), dead: !!m.dead })).filter(m => !m.dead && m.level < 11);
      men.sort((a, b) => b.score - a.score); return men[0] || null; });
    k.log('the man', JSON.stringify(R.man));
    await k.shot('0 the crew screen');
    /* one level's XP the way a fight's recap brings it, then his LEVEL UP opened */
    R.sheet = await RF.evaluate(async (i) => {
      const S = BohemiaRosterScreen.state, C = BohemiaRoster, m = S.crew[i];
      const need = C.xpFor(m.level + 1) - (m.xp || 0) + 1;
      BohemiaRosterScreen.afterFight([{ name: m.name, xpGained: need }]);
      BohemiaRosterScreen.choose(i);
      await new Promise(r => setTimeout(r, 300));
      const rl = (m.rolls || [])[0], lu = document.getElementById('levelup');
      const rows = [...document.querySelectorAll('#levelup [data-raise]')].map(b => { const row = b.classList.contains('bst-row') ? b : b.querySelector('.bst-row') || b, ch = b.querySelector('.bst-chg');
        return { k: b.dataset.raise, stars: row.dataset.stars != null ? +row.dataset.stars : null, delta: ch ? +ch.dataset.delta : null }; });
      return { level: rl && rl.level, gains: rl && rl.gains, rows, words: lu ? lu.innerText.replace(/\s+/g, ' ').trim() : null, shown: !!(lu && lu.getBoundingClientRect().height > 20) };
    }, R.man.i);
    k.log('his sheet', JSON.stringify(R.sheet).slice(0, 900));
    await k.wait(1500);
    { const lu = await RF.$('#levelup'); if (lu) await lu.scrollIntoViewIfNeeded().catch(() => {}); }
    await k.wait(800);
    R.pic = await k.shot('1 his level-up');
    /* the read: starred rows against unstarred rows on this one sheet, and no dev text (rule 569) */
    const st = R.sheet.rows.filter(r => r.stars > 0), un = R.sheet.rows.filter(r => !r.stars);
    R.starred = st.map(r => r.k + ' ' + r.stars + '* +' + r.delta); R.plain = un.map(r => r.k + ' +' + r.delta);
    R.lowestStarred = Math.min.apply(null, st.map(r => r.delta)); R.highestPlain = Math.max.apply(null, un.map(r => r.delta));
    R.devText = /\b\d+\s*(TO|-|–)\s*\d+\b|STARS?:|ALWAYS \d|\bRANGE\b|\bMEAN\b|\bROLL\b/i.test(R.sheet.words || '') ? (R.sheet.words.match(/\b\d+\s*(TO|-|–)\s*\d+\b|STARS?:|ALWAYS \d|\bRANGE\b|\bMEAN\b|\bROLL\b/i) || [])[0] : null;
    k.log('starred', R.starred.join(', '), '| plain', R.plain.join(', '), '| dev text', R.devText);
  } catch (e) { R.err = String(e && e.stack || e).slice(0, 600); k.log('THREW', R.err); }
  fs.writeFileSync(path.join(OUT, 'level_up.json'), JSON.stringify(R, null, 1));
  await k.finish();
})();
