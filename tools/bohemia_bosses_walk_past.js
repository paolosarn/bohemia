/* BOHEMIA -- BOSSES FIVE, 12/6 (VAMILY rule 560(a); records/BOHEMIA_BOSSES_FIVE_NOTHING_DRAGS_HIM_THE_FIGHT_WAITS_12_6_26.md).
   HIS OWN WALK PAST THE ONE WHO ASKS. Since 560(a) the one who lost something to a boss (TIA CARMEN, EL CHINO, DOC REYES...) is a person
   in a place: she calls out only while his own walk is under way within sight of her boss's sign (slices/bohemia_bosses.js
   walkingNear), never in the first minute (BohemiaBosses.last().askFrom) nor the minute's hush after a boss falls (hushTo), never while
   he stands still. A gate that wants her ask walks
   him past her, the way a stranger would: to a block in sight of the sign that is no town, by a route that never passes within one
   block of the sign (so the sign stays unread), the farthest such block from where he stands; when every way round passes the sign
   (it stands on the only road), toward it, stopping two blocks short. Returns her card, or null.

   const { walkPast } = require('./tools/bohemia_bosses_walk_past.js');
   const ak = await walkPast(fr, page, 'THE POT');   // fr: the map's frame, page: the top page */
'use strict';
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function walkPast(fr, page, n, ms) {
  ms = ms || 20000;
  /* never in the first minute (askFrom), never in the minute's hush after a boss falls (hushTo, the after card's TAKE IT) */
  for (let i = 0; i < 300; i++) { if (await fr.evaluate(() => { const L = window.BohemiaBosses ? BohemiaBosses.last() : {}; return Date.now() > Math.max(L.askFrom || 0, L.hushTo || 0); }).catch(() => true)) break; await sleep(500); }
  const card = () => fr.evaluate((n) => { const c = window.__BOSS_CARD, el = document.getElementById('roadcard'); return c && el && c.kind === 'asker' && c.n === n ? JSON.parse(JSON.stringify(c)) : null; }, n).catch(() => null);
  for (let k = 0; k < 3; k++) {
    const c0 = await card(); if (c0) return c0;
    const t = await fr.evaluate(([n, k]) => {
      const H = BohemiaHisMap.state(), s = H.boss.sign; if (!s || s.n !== n || H.boss.found[n]) return null;
      const sight = (typeof fogRadius === 'function' ? fogRadius() : 6), N = om.n, out = [];
      for (let y = 2; y < N - 2; y++) for (let x = 2; x < N - 2; x++) {
        const df = Math.max(Math.abs(x - s.x), Math.abs(y - s.y)); if (df < 3 || df > sight) continue;
        if (!cityWalkable(x, y) || loopTownAt(x, y, 1)) continue;
        const p = cityRoute(city.x, city.y, x, y); if (!p || p.length < 3) continue;
        if (p.some(q => Math.max(Math.abs(q[0] - s.x), Math.abs(q[1] - s.y)) <= 1)) continue;
        out.push([Math.max(Math.abs(x - city.x), Math.abs(y - city.y)), x, y]);
      }
      out.sort((a, b) => b[0] - a[0]);
      const pick = out[Math.min(k * 3, out.length - 1)];
      if (pick) return [pick[1], pick[2]];
      /* the sign on the only road (every way round passes it): walk toward it and stop two blocks short, still in her sight */
      const p = cityRoute(city.x, city.y, s.x, s.y); if (!p || p.length < 2) return null;
      for (let i = p.length - 1; i >= 1; i--) { const q = p[i], d = Math.max(Math.abs(q[0] - s.x), Math.abs(q[1] - s.y)); if (d >= 2 && d <= sight && !loopTownAt(q[0], q[1], 1) && (q[0] !== city.x || q[1] !== city.y)) return [q[0], q[1]]; }
      return null;
    }, [n, k]).catch(() => null);
    if (!t) return null;
    await fr.evaluate((c) => { if (TRAVEL_SPEED === 0) travelSpeedSet(TRAVEL_SPEED_LAST || 1); try { travelSpeedSet(4); } catch (e) {} const r = travelTo(0, 0, c); try { travelGoes(); } catch (e) {} return !!r; }, t).catch(() => false);
    for (let i = 0; i < ms / 300; i++) { const c = await card(); if (c) return c; await sleep(300);
      if (i > 6 && await fr.evaluate(() => !TRAVEL || TRAVEL.i >= TRAVEL.path.length).catch(() => false)) break; }
  }
  return card();
}

module.exports = { walkPast };
