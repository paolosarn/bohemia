/* HOME BASE 7, 12/4/26: HIS PLACE'S DESK, THE WHOLE OF IT (plan G of records/BOHEMIA_HOME_BASE_YOUR_PLACE_WALKED_AS_A_STRANGER_11_27_26.md).
   Until his first build is booked the desk opened on a lot shows three (food, water, a wall) and MORE; a gate or a card that reads the
   whole desk does what a player does: a real tap on MORE, once the sheet has stopped sliding up. One place for every gate that needs it.
   const { more } = require('./bohemia_home_desk.js'); await tapPlot(n); await more(P, fr);   (fr: his place's settlement frame) */
'use strict';
/* HOME BASE THIRTEEN 12/13 (VAMILY rule 633(a), one plan): there is no MORE any more: the desk is three builds, SOMETHING ELSE (the next
   three), NEXT TO EARN and HOW IT WORKS on its first tap, so this finds no .hmore and answers false (the desk is already whole) */
/* a real tap on MORE where it stands still; true when tapped, false when the desk was already whole (or no desk) */
async function more(P, fr, settle) {
  const fb = await (await fr.frameElement()).boundingBox();
  let a = null;
  for (let i = 0; i < 20; i++) {
    const b = await fr.evaluate(() => { const e = document.querySelector('#sbody .act.hmore'); if (!e) return null; const r = e.getBoundingClientRect(); return r.width > 2 ? [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)] : null; }).catch(() => null);
    if (!b) return false;
    if (a && a[0] === b[0] && a[1] === b[1]) { await P.touchscreen.tap(fb.x + b[0], fb.y + b[1]); await P.waitForTimeout(settle == null ? 900 : settle); return true; }
    a = b; await P.waitForTimeout(150);
  }
  return false;
}
/* YOUR PLACE ONE 12/13 (VAMILY rule 645(b)): the desk is a strip of PICTURES; a picture tapped stands its ghost on the plot, the picked
   picture tapped again (or the ghost on the ground) puts it up. buy(P, fr, sel): a real tap on the picture; when that tap only picked it
   (no purchase yet), a second real tap on it builds it, as his thumb does. true when it was tapped. */
async function buy(P, fr, sel, wait) {
  const fb = await (await fr.frameElement()).boundingBox();
  const at = () => fr.evaluate(s => { const e = document.querySelector(s); if (!e || e.disabled) return null; const r = e.getBoundingClientRect(); return r.width > 2 ? [r.left + r.width / 2, r.top + r.height / 2] : null; }, sel).catch(() => null);
  let p = await at(); if (!p) return false;
  const was = await fr.evaluate(() => (window.__HOME_BOUGHT || {}).at || 0).catch(() => 0);
  await P.touchscreen.tap(fb.x + p[0], fb.y + p[1]); await P.waitForTimeout(500);
  const now = await fr.evaluate(() => (window.__HOME_BOUGHT || {}).at || 0).catch(() => 0);
  if (now === was) { p = await at(); if (p) await P.touchscreen.tap(fb.x + p[0], fb.y + p[1]); }
  await P.waitForTimeout(wait == null ? 1600 : wait); return true;
}
module.exports = { more, buy };
