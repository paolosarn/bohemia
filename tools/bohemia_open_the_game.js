/* OPEN THE GAME (RUN EIGHT 12/7, VAMILY rule 579, ask row 1005).
   Paolo 12/7: 'I'm trying to open the alpha so I can do some of the voting shit, and it keeps opening up the game... If I
   want to play the game, I'll play the fucking demo, bro.' The alpha (the workshop) now opens on its VOTE tab and boots no
   game; the game loads only when RUN is tapped (slices/BOHEMIA_ALPHA_0_9.html, __THE_ALPHA_IS_THE_WORKSHOP__, the one
   owner: window.BOH_WORKSHOP). A check that drives the game on the alpha has to do what he does first: tap RUN, with a real
   finger. This is that one step, shared, so no check grows its own copy of it.
     const { openTheGame } = require('../tools/bohemia_open_the_game.js');
     await openTheGame(page);              // right after page.goto, before the title or the door
   Then the game's own door comes as it always did (the title over a save, else the picks and BEGIN).
   Returns 'asked' when it tapped RUN, 'already' when the game was asked before (a NEW GAME reload), false on a page with
   no workshop (the demo, a frame opened alone, an older build). Never throws. */
'use strict';
async function openTheGame(page, ms) {
  const until = Date.now() + (ms || 120000);
  /* the owner is the first script in <body>; a slow phone can take a while to get there, so wait for the page to say
     which it is: the workshop (BOH_WORKSHOP.on), the demo (its flag in the head), or neither, once it is whole */
  let st = null;
  while (Date.now() < until) {
    st = await page.evaluate(() => {
      const W = window.BOH_WORKSHOP;
      if (W) return { on: !!W.on, resting: !!(W.resting && W.resting()), landed: !!W.landed };
      if (window.__BOHEMIA_DEMO_BUILD) return { on: false };
      return document.readyState === 'complete' ? { on: false } : null;
    }).catch(() => null);
    if (st && (!st.on || !st.resting || st.landed)) break;
    await page.waitForTimeout(150);
  }
  if (!st || !st.on) return false;
  if (!st.resting) return 'already';
  /* THE RUN TAB, ON THE GLASS: the tab bar scrolls sideways on a phone, so the finger scrolls it into reach first, then
     taps its middle, the way a thumb does; a mouse where the page has no touch */
  for (let tries = 0; tries < 8 && Date.now() < until; tries++) {
    const at = await page.evaluate(() => {
      const t = document.querySelector('#tabs .tab[data-p="run"]'); if (!t) return null;
      try { t.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (_e) {}
      const r = t.getBoundingClientRect(); if (r.width < 4 || r.height < 4) return null;
      const x = r.x + r.width / 2, y = r.y + r.height / 2, e = document.elementFromPoint(x, y);
      return (e && (e === t || t.contains(e))) ? { x, y } : null;
    }).catch(() => null);
    if (at) {
      await page.touchscreen.tap(at.x, at.y).catch(async () => { await page.mouse.click(at.x, at.y).catch(() => {}); });
      for (let i = 0; i < 20; i++) {
        if (await page.evaluate(() => !!(window.BOH_WORKSHOP && BOH_WORKSHOP.game)).catch(() => false)) return 'asked';
        await page.waitForTimeout(100);
      }
    }
    await page.waitForTimeout(300);
  }
  /* the belt: the tab's own click (the same listener his finger reaches), so a covered tab never strands a check */
  const got = await page.evaluate(() => { const t = document.querySelector('#tabs .tab[data-p="run"]'); if (t) t.click(); return !!(window.BOH_WORKSHOP && BOH_WORKSHOP.game); }).catch(() => false);
  return got ? 'asked' : false;
}
module.exports = { openTheGame };
