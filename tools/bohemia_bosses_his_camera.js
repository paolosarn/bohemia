/* BOHEMIA -- BOSSES: what a boss hands over, seen on HIS PLACE's ONE CAMERA (12/5/26, BOSSES THREE; rules 445, 451(c), 466(a), 495(a)(b);
   Paolo 11/28, ask row 788: 'one camera angle from that angle from now on').

   WHERE IT CAME FROM. gates/the_next_three_change_the_map_gate.js walked it inline (camSees and camSeesPerson, BOSSES 11/10 and 11/18):
   a thing of his on a lot seen by CAM 2 THE LOTS, a person who moved in seen by CAM 3 THE PEOPLE, each pressed by a real tap on the
   camera bar (#hcamb). HOME BASE's ONE CAMERA (11/28: CAM 1, never cut, never moved; slices/BOHEMIA_SETTLEMENT_SCREEN.html
   __HIS_CAMERAS_AS_PROMISED__ and ONE CAMERA, AND THE PLOTS ON THE LAND) took the bar away, so both walks waited twenty seconds for a bar
   that is not there and said 'his place did not open on its cameras': a stale check, red for every boss that walks it (measured 12/5 on
   THE SOIL's greenkeeper: she lives there, his place opened on CAM 1, no bar). Back to the truth (rule 495(a)): the one camera, read the
   way HOME BASE's own gates read it (gates/home_base_gate.js, gates/his_place_his_way_gate.js: window.__HOME_FEED_PEOPLE() for the
   people, BohemiaSettlement.where('h' + lot) and window.__HOME_DOORS for a lot's door on the feed). One place for the walk (rule
   495(b)): the next-three gate and the whole-ladder walk (tools/bohemia_bosses_the_whole_ladder_11_26_26.js, LADDER_CAM=1: THE SOIL's
   greenkeeper, THE SEED's librarian, THE VAT's tech, BOSSES TWO's NEXT 3) both call it.

   seesPerson(c, P) and seesThing(c, id): c = { page, fr, leaveTown, shot?, clear? } (the walk's page, the map's frame, its own way out of
   a town, a screenshot, its own way to answer a road card); P = the hand's person row ({ name, look }); id = the verb whose thing it is.
   His place is planted through HOME BASE's own door (plantAt on its raw seat, the way its gates plant) and opened through the map's own
   door to a town (loopOpenTown). A road card up over the town (the NEXT boss's sign turns up the moment he falls: THE ENVELOPE sat over
   THE SOIL's CAM 1, 12/5) is answered first by c.clear, the way the walk answers every card. Nothing in the game reads this. */
'use strict';

const NOBODY = 'NOBODY OF HIS';

async function plant(fr) {
  return fr.evaluate(() => { let r = BohemiaHomeMap.rec(); if (!(r && r.planted)) { const rs = BohemiaHomeMap.rawSeat && BohemiaHomeMap.rawSeat(); if (rs) BohemiaHomeMap.plantAt(rs.x, rs.y); else BohemiaHomeMap.plantAt(city.x, city.y); }
    r = BohemiaHomeMap.rec(); return { planted: !!(r && r.planted) }; }).catch(e => ({ err: String(e) }));
}

/* his place, open on its one camera: the settlement screen up, no arrival over it, the feed on (its people reader and its lot doors) */
async function openHisPlace(c) {
  const page = c.page, fr = c.fr, clear = c.clear || (async () => {});
  await c.leaveTown(); await clear();
  await fr.evaluate(() => { const bs = ctBases(), n = BohemiaBetween.mine(), t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; loopOpenTown(t); });
  let sf = null; for (let i = 0; i < 40 && !sf; i++) { await page.waitForTimeout(500); await clear(); const f = page.frames().find(x => /SETTLEMENT_SCREEN/.test(x.url()));
    if (f && await f.evaluate(() => !!window.BohemiaSettlement && !document.getElementById('arrive') && typeof window.__HOME_FEED_PEOPLE === 'function' && (window.__HOME_DOORS || []).length > 0).catch(() => false)) sf = f; }
  if (!sf) return null;
  await sf.evaluate(() => { const cl = document.getElementById('close'); if (cl && BohemiaSettlement.state.open) cl.click(); }).catch(() => {});
  await page.waitForTimeout(1400);
  return sf;
}

async function seesPerson(c, P) {
  const page = c.page, fr = c.fr, shot = c.shot || (async () => {});
  const pl = await plant(fr);
  let lives = null; for (let i = 0; i < 20 && !(lives && lives.at >= 0); i++) { await page.waitForTimeout(500);
    lives = await fr.evaluate((nm) => { const r = BohemiaHomeMap.rec(); const L = (r && r.residents) || []; return { at: L.map(x => x.name).indexOf(nm), of: L.length }; }, P.name).catch(() => null); }
  if (!lives || lives.at < 0) return { planted: pl.planted, person: P.name, lives, why: 'she does not live there' };
  const sf = await openHisPlace(c);
  if (!sf) { await shot('7_his_place_did_not_open'); await c.leaveTown(); return { planted: pl.planted, person: P.name, lives, why: 'his place did not open on its one camera' }; }
  const q = await sf.evaluate(([nm, nobody]) => { const L = window.__HOME_FEED_PEOPLE().filter(p => p.resident).map(p => ({ name: p.name, on: p.x >= 0 && p.x <= innerWidth && p.y >= 0 && p.y <= innerHeight, at: [Math.round(p.x), Math.round(p.y)] }));
    const her = L.filter(x => x.name === nm)[0] || null; return { cam: 1, feed: true, drawn: L.length, her, ghost: L.filter(x => x.name === nobody)[0] || null }; }, [P.name, NOBODY]).catch(e => ({ err: String(e) }));
  q.planted = pl.planted; q.person = P.name; q.lives = lives; q.on = !!(q.her && q.her.on); q.ghostOn = !!(q.ghost && q.ghost.on);
  await shot('7_on_his_camera');
  await c.leaveTown();
  return q;
}

async function seesThing(c, id) {
  const page = c.page, fr = c.fr, shot = c.shot || (async () => {});
  const pl = await plant(fr);
  let th = null; for (let i = 0; i < 20 && !(th && th.lot != null && th.lot >= 0); i++) { await page.waitForTimeout(500);
    th = await fr.evaluate((id) => { const r = BohemiaHomeMap.rec(), k = 'prize:' + id; const t = ((r && r.things) || []).filter(x => x.id === k)[0]; return t ? { lot: t.lot, name: t.name } : null; }, id).catch(() => null); }
  if (!th || th.lot == null || th.lot < 0) {   /* HOME BASE's own rule: no lot left, it is his, kept in the hall (named on the desk) */
    const full = await fr.evaluate(() => { const r = BohemiaHomeMap.rec(), P = BohemiaHome.plan(), used = {}; ((r && r.things) || []).forEach(t => { if (t.lot != null && t.lot >= 0) used[t.lot] = 1; }); return { lots: P.lots.length, used: Object.keys(used).length }; }).catch(() => ({}));
    return { planted: pl.planted, thing: th, hall: !!th && th.lot === -1, lots: full.lots, used: full.used, why: 'not on a lot' };
  }
  const sf = await openHisPlace(c);
  if (!sf) { await shot('7_his_place_did_not_open'); await c.leaveTown(); return { planted: pl.planted, thing: th, why: 'his place did not open on its one camera' }; }
  const look = (k) => sf.evaluate((k) => { const w = BohemiaSettlement.where(k); return { cam: 1, feed: true, at: w ? [Math.round(w.x), Math.round(w.y)] : null, W: innerWidth, H: innerHeight, door: (window.__HOME_DOORS || []).indexOf(k) >= 0 }; }, k).catch(e => ({ err: String(e) }));
  const q = await look('h' + th.lot), off = await look('h' + (th.lot + 40));
  const on = (v) => !!v && !!v.at && v.door && v.at[0] >= 0 && v.at[0] <= v.W && v.at[1] >= 0 && v.at[1] <= v.H;
  q.on = on(q); q.offOn = on(off); q.off = off; q.thing = th.name; q.lot = th.lot;
  await shot('7_on_his_camera');
  await c.leaveTown();
  return q;
}

/* the legs every boss gate reads them by: on his one camera's glass, by name (a person) or by its lot's own door (a thing) */
const personOnCam = (q) => !!q && q.planted !== false && q.feed === true && q.on;
const thingOnCam = (q) => !!q && q.planted !== false && ((q.feed === true && q.on) || (q.hall && q.lots > 0 && q.used >= q.lots));

module.exports = { seesPerson, seesThing, personOnCam, thingOnCam, NOBODY };
