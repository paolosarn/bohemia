/* HOME BASE 6, 11/28/26: EARNED, THE WAY A PLAYER EARNS IT (VAMILY rule 497: his place's buildings are earned, not open at the start).
   For a gate or a card that sets up his place with his own buildings. install(F) puts one function in the map's frame,
   window.__HOME_EARN(o), that a setup calls AFTER planting and BEFORE building: it does what a player does to earn them, through the
   game's own records, choosing the ways that put nothing of their own on a plot (a boss's prize would stand on a back lot and change
   what those gates count): THE SMITH beaten (smelt) opens the forge, THE LENS beaten (look) the lookout, a hunt done (a deed of kind
   'hunt-kind', the way JOBS 2's settle hands it) the grinder (unless o.hunt is false: a gate that counts his deeds, where THE POT is beaten anyway); with o (true, or o.yard), a man he let go comes to live there (the training yard's veteran),
   unless one already does. Returns the map's locks after.
   const { install } = require('./bohemia_home_earned.js'); await install(F); ... F.evaluate(() => { plantAt(...); __HOME_EARN(true); placeBuild(...) }) */
'use strict';
function earn(o) {
  const yard = o === true || !!(o && o.yard), hunt = !(o && o.hunt === false);
  const S = window.BohemiaBosses && BohemiaBosses.state && BohemiaBosses.state();
  if (S && S.verbs) ['smelt', 'look'].forEach(v => { if (!S.verbs[v]) S.verbs[v] = { from: 'THE GATE', day: 1, last: null, uses: 0 }; });
  if (hunt) try { BohemiaHomeMap.give({ id: 'deed:earned-hunt', kind: 'deed', name: 'A hunt', from: 'THE GATE', plays: 'hunt-kind', day: 1 }); } catch (e) {}
  if (yard) try { const r = BohemiaHomeMap.rec(); if (r && r.planted && !r.residents.some(p => p.why === 'let go')) BohemiaHome.addResident(r, { name: 'RAY LOPEZ', why: 'let go', day: (window.DAY && DAY.day) | 0, act: 1 }); } catch (e) {}
  try { return BohemiaHomeMap.locks(); } catch (e) { return null; }
}
async function install(F) { return F.evaluate(src => { window.__HOME_EARN = (0, eval)('(' + src + ')'); return true; }, earn.toString()); }
module.exports = { install, earn };
