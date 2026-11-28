/* ==========================================================================
   THE ROAD AND THE LINE  (JOBS 2, 11/28/26, VAMILY rule 494(c)(d)(e); records/BOHEMIA_JOBS_TWO_BATTLE_BROTHERS_WHOLE_CONTRACT_LIST_11_27_26.md)

   PAOLO 11/27: 'in Battle Brothers there's so many different quest types... I feel like we're not doing enough in a lot of that
   universe.' The coordinator 11/28: 'raiders driven off a road... each playing differently on the map'. Two kinds Battle Brothers
   has and we did not, built on the job kinds' legs (data a modder edits, records/target/BOHEMIA_JOB_KINDS.json):
     THE ROAD (road-crews; Intercept Raiding Parties, Marauding): two toll crews ON THE PAVED ROAD out of the client's town, the second
       farther along; each a fight; back to be paid
     THE LINE (the-line; Patrol: 'Patrol two settlements, then come back'): the client's colours walked to two other towns, an hour at
       each gate on the clock, a crew that hates the colours may wait on the road; back to be paid
     and a hunt a new crew can take (the coyotes at the chicken pens: every other hunt read under the day's floor for three men).
     R1  THE DATA: both kinds told as legs (the road: road, road, client; the line: town with an hour, town with an hour, client); three
         people each at their own town, one, two and three skulls, a face each; the coyote hunt; paid by ECONOMY's bake (the line, a walk,
         pays under the road, killing work)
     R2  ON THE DEMO, PLANNED AT THEIR OWN TOWNS: every road job's two tolls stand on a paved road, apart; every line job's two stops are
         two other towns, never the same one twice; each is posted at its own town in its first four board windows (a town's own people
         take turns asking first, rule 425), but the two three-skull jobs at a fortress, which wait for a name (rule 453)
     R3  THE ROAD START TO END on the demo: taken at the board, each toll a fight on the road, back to the client, paid
     R4  THE LINE START TO END on the demo: taken at the board, each gate an hour on the clock, back to the client, paid
     R5  THE COYOTES READ OVER THE DAY'S FLOOR for a new crew of three on day 1 (the reader's own read), and nothing threw
   node gates/the_road_and_the_line_gate.js        ROAD_FILES=1 the files only (R1)
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 500) + ']' : '')); };
const done = () => { console.log('\nTHE ROAD AND THE LINE: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const K = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/BOHEMIA_JOB_KINDS.json'), 'utf8'));
const ROAD = ['jb-road-scrap', 'jb-road-clinic', 'jb-road-freeway'], LINE = ['jb-line-volunteers', 'jb-line-church', 'jb-line-network'];
const BIG = ['jb-road-freeway', 'jb-line-network'];   /* three skulls at a fortress: they wait for a name, 1,050 FOLLOWERS (rule 453, job_clout.json) */
{ const kr = K.kinds['road-crews'], kl = K.kinds['the-line'], rows = K.board_people.rows, row = id => rows.find(r => r.id === id) || {};
  const shape = (k, want) => !!k && Array.isArray(k.legs) && k.legs.map(L => L.go).join(',') === want;
  const people = ids => ids.every((id, i) => { const r = row(id); return (K.offers[id] || {}).kind && (r.skulls === i + 1) && r.towns && r.towns.length === 1 && r.client && r.client.look && /\{pay\}/.test(r.says || '') && r.draft; });
  const coy = K.offers['jb-hunt-coyotes'] || {}, pr = ids => ids.map(id => row(id).pay);
  ok('R1 the data: THE ROAD ' + (kr && kr.legs.map(L => L.go).join(' > ')) + ', THE LINE ' + (kl && kl.legs.map(L => L.go + (L.wait ? ' ' + L.wait + ' min' : '')).join(' > ')) + '; three people each; the coyotes ' + coy.need + ' in packs of ' + JSON.stringify(coy.pack_size) + '; pays road ' + pr(ROAD).join('/') + ', line ' + pr(LINE).join('/'),
    shape(kr, 'road,road,client') && shape(kl, 'town,town,client') && kl.legs[0].wait === 60 && kl.legs[1].wait === 60 && people(ROAD) && people(LINE) && coy.kind === 'hunt-kind' && coy.need <= 3
      && pr(LINE).every((p, i) => p > 0 && p < pr(ROAD)[i]));
}
if (process.env.ROAD_FILES) done();
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
(async () => {
  let d; const errs = [];
  try { d = await drive.open({ keepCards: true, engage: true, arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'newcrew'; localStorage.setItem('bohemia.start', JSON.stringify(s)); localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); } catch (e) {}" }); }
  catch (e) { ok('the demo boots [' + String(e.message).slice(0, 120) + ']', false); return done(); }
  const fr = d.fr; d.page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const shell = () => d.page.evaluate(() => ({ fight: !!CITYFIGHT }));
  const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await fn()) return true; await d.page.waitForTimeout(300); } return false; };
  const goCell = async (x, y) => { await fr.evaluate(([x, y]) => { travelStop(); travelTo(0, 0, [x, y]); }, [x, y]); };
  const unpause = async () => { await fr.evaluate(() => { if (typeof TRAVEL_SPEED !== 'undefined' && TRAVEL_SPEED === 0) travelSpeedSet(TRAVEL_SPEED_LAST || 1); }); };
  const fightFrame = async () => { for (let i = 0; i < 120; i++) { const h = await d.page.$('#fightFrame');
      if (h) { const f = await h.contentFrame(); if (f && await f.evaluate(() => typeof FIGHT_UI !== 'undefined' && !!FIGHT_UI.board && typeof FIGHT !== 'undefined' && !!FIGHT.S.board).catch(() => false)) return f; }
      await d.page.waitForTimeout(200); } return null; };
  const spoilsLeave = async () => {
    await waitFor(() => d.page.evaluate(() => !!(window.SPOILS && SPOILS.frame) || !CITYFIGHT), 15000);
    const h = await d.page.$('#spoilsdoor iframe'); const sf = h ? await h.contentFrame() : null;
    if (sf) await sf.waitForFunction(() => !!(window.BohemiaSpoilsScreen && (BohemiaSpoilsScreen.state.seq || BohemiaSpoilsScreen.state.failed)), null, { timeout: 20000 }).catch(() => null);
    for (let k = 0; k < 4 && sf; k++) { if (!(await d.page.evaluate(() => !!window.CITYFIGHT && !!(window.SPOILS && SPOILS.frame)).catch(() => false))) break;
      await sf.evaluate(() => { const e = document.getElementById('leave'); if (e) e.click(); }).catch(() => null);
      await waitFor(() => d.page.evaluate(() => !window.CITYFIGHT || !(window.SPOILS && SPOILS.frame)), 5000); }
  };
  const forceWin = async () => { const f = await fightFrame(); if (!f) return false;
    await f.evaluate(() => { FIGHT.S.units.forEach(u => { if (u.side === 'them') u.dead = true; }); FIGHT.S.over = true; FIGHT.S.result = 'won'; showOver('won'); });
    await spoilsLeave(); await waitFor(async () => !(await shell()).fight, 20000); await d.page.waitForTimeout(1200); await unpause(); return true; };
  const settleOpen = () => fr.evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block' && LOOP.ready));
  const leave = async () => { await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await d.page.waitForTimeout(500); };
  const job = (id) => fr.evaluate((id) => { const j = LOOP.held.filter(h => h.id === id)[0]; return j ? JSON.parse(JSON.stringify(j)) : null; }, id);
  const bats = () => fr.evaluate(() => loopBats());
  const toTown = async (name) => { const t = await fr.evaluate((name) => { const b = (ctBases() || {})[name]; if (!b) return null; const g = townDoor(b.x, b.y); return { n: name, x: b.x, y: b.y, g }; }, name);
    if (!t) return null;
    const here = async () => { const fh = await fr.$('#settleFrame'), sf = fh ? await fh.contentFrame() : null; return !!sf && await sf.evaluate((n) => !!(window.BohemiaSettlement && BohemiaSettlement.state.place && BohemiaSettlement.state.place.name === n), name).catch(() => false); };
    for (let k = 0; k < 2; k++) { await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await d.page.waitForTimeout(400);
      await goCell(t.g[0], t.g[1]); await waitFor(async () => (await settleOpen()) && (await here()), 90000);
      if ((await shell()).fight) await forceWin();
      if (await here()) { await d.page.waitForTimeout(1200); return t; } }
    return null; };
  const take = async (id) => { const fh = await fr.$('#settleFrame'), sf = fh ? await fh.contentFrame() : null; if (!sf) return null;
    await sf.waitForFunction(() => window.BohemiaBoardShelf && BohemiaBoardShelf.ready(), null, { timeout: 15000 }).catch(() => {});
    const t = await sf.evaluate((id) => { const o = BohemiaBoardShelf.shelf().offers.filter(x => x.id === id)[0]; if (!o) return null;
      const c = Object.assign({}, o, { says: String(o.says).replace(/\{pay\}/g, o.pay) }), S = BohemiaSettlement.state; S.held.push(o.id);
      window.parent.postMessage({ type: 'BOHEMIA_SETTLEMENT', act: 'contract', place: S.place.name, batteries: null, contract: c }, '*'); return o.title + '" at "' + S.place.name; }, id);
    await d.page.waitForTimeout(900); return t; };
  /* play a legs job: to each leg in turn, a fight there won, a town there left, until it is paid or gone */
  const play = async (id) => { const out = { legs: [], fights: 0, minutes: [] };
    for (let k = 0; k < 8; k++) { const j = await job(id); if (!j) break; const L = j.legs[j.li | 0]; if (!L) break;
      const m0 = await fr.evaluate(() => (T.day | 0) * 1440 + (T.min | 0));
      await goCell(L.x, L.y);
      await waitFor(async () => (await shell()).fight || await fr.evaluate(() => !TRAVEL) || !(await job(id)), 120000);
      if ((await shell()).fight) { out.fights++; await forceWin(); }
      if (await settleOpen()) await leave();
      const j2 = await job(id), m1 = await fr.evaluate(() => (T.day | 0) * 1440 + (T.min | 0));
      out.legs.push((L.go || '?') + ':' + (L.name || L.townName || '') + (j2 ? ' -> leg ' + (j2.li | 0) : ' -> done')); out.minutes.push(m1 - m0);
      if (j2 && (j2.li | 0) === (j.li | 0) && !(await shell()).fight) { await fr.evaluate(([x, y]) => { try { BohemiaJobKinds.arrived(x, y); } catch (e) {} }, [L.x, L.y]); await d.page.waitForTimeout(600); if ((await shell()).fight) { out.fights++; await forceWin(); } } }
    return out; };
  try {
    await fr.waitForFunction(() => window.BohemiaJobKinds && BohemiaJobKinds.ready() && window.BohemiaBoardShelf && BohemiaBoardShelf.ready() && BohemiaBoardShelf.mapPlaces(1) && window.BohemiaJobDanger && BohemiaJobDanger.ready(), null, { timeout: 300000 });
    await d.page.waitForTimeout(3000);
    /* R2 planned at their own towns, and posted there on day 1 */
    const r2 = await fr.evaluate((ids) => { const all = BohemiaBoardShelf.shelf().offers, bs = ctBases(), places = BohemiaBoardShelf.mapPlaces(1), out = [];
      ids.forEach(id => { const o = all.find(x => x.id === id); if (!o) { out.push({ id, missing: true }); return; } const from = o.towns[0], b = bs[from];
        const j = BohemiaJobKinds.plan(o, { name: from, x: b.x, y: b.y }), legs = (j && j.legs) || [];
        const paved = legs.filter(L => L.go === 'road').map(L => { let c = null; try { c = om.at(L.x, L.y); } catch (e) {} return !!(c && CITY_PAVED[c.district]); });
        let firstDay = null; [1, 4, 7, 10].forEach(D => { if (firstDay != null) return; const pl = BohemiaBoardShelf.mapPlaces(D) || [], p = pl.find(q => q.name === from);
          if (p && (BohemiaBoardShelf.pick(p, D, { places: pl, traits: p.traits, held: [], done: [] }) || []).some(x => x.id === id)) firstDay = D; });
        const board = firstDay != null ? [id] : [];
        out.push({ id, from, plays: j && j.plays, legs: legs.map(L => L.go + ':' + (L.townName || L.name || '') + '@' + L.x + ',' + L.y), paved, apart: legs.length >= 2 ? Math.max(Math.abs(legs[0].x - legs[1].x), Math.abs(legs[0].y - legs[1].y)) : 0,
          towns: legs.filter(L => L.go === 'town').map(L => L.townName), posted: board.indexOf(id) >= 0, firstDay }); });
      return out; }, ROAD.concat(LINE));
    const roadOk = r2.filter(x => ROAD.indexOf(x.id) >= 0).every(x => x.plays === 'road-crews' && x.paved.length === 2 && x.paved.every(Boolean) && x.apart >= 2);
    const lineOk = r2.filter(x => LINE.indexOf(x.id) >= 0).every(x => x.plays === 'the-line' && x.towns.length === 2 && x.towns[0] !== x.towns[1] && x.towns.indexOf(x.from) < 0);
    ok('R2 planned at their own towns: the road\'s tolls on paved road, apart (' + r2.filter(x => ROAD.indexOf(x.id) >= 0).map(x => x.from + ' ' + x.apart + ' blocks').join(', ') + '); the line through two other towns (' +
      r2.filter(x => LINE.indexOf(x.id) >= 0).map(x => x.from + ': ' + x.towns.join(' and ')).join('; ') + '); posted at its own town in its first four board windows: ' + r2.filter(x => x.posted).length + ' of 6 (days ' + r2.map(x => x.firstDay).join(', ') + ')',
      roadOk && lineOk && r2.filter(x => BIG.indexOf(x.id) < 0).every(x => x.posted), JSON.stringify(r2));
    /* R3 THE ROAD start to end */
    const b0 = await bats(); let tR = await toTown('Trades'), titleR = tR ? await take('jb-road-scrap') : null; await leave();
    const jR = await job('jb-road-scrap'), pr = jR ? await play('jb-road-scrap') : null, paidR = (await fr.evaluate(() => window.__JOB_PAID || [])).filter(p => p.id === 'jb-road-scrap')[0], b1 = await bats();
    ok('R3 THE ROAD start to end: "' + titleR + '" taken at Trades; ' + (pr ? pr.legs.join(' | ') + '; ' + pr.fights + ' fights' : 'not played') + '; paid ' + (paidR ? paidR.paid : 'nothing') + ' (batteries ' + b0 + ' -> ' + b1 + ')',
      !!jR && jR.plays === 'road-crews' && jR.from === 'Trades' && !!pr && pr.fights >= 2 && !!paidR && paidR.paid > 0 && !(await job('jb-road-scrap')), JSON.stringify(pr));
    /* R4 THE LINE start to end */
    const c0 = await bats(); const tL = await toTown('Volunteers'), titleL = tL ? await take('jb-line-volunteers') : null; await leave();
    const jL = await job('jb-line-volunteers'), pl = jL ? await play('jb-line-volunteers') : null, paidL = (await fr.evaluate(() => window.__JOB_PAID || [])).filter(p => p.id === 'jb-line-volunteers')[0], c1 = await bats();
    const gates = jL ? jL.legs.filter(L => L.go === 'town').length : 0, waited = pl ? pl.minutes.filter((m, i) => /^town:/.test(pl.legs[i])).every(m => m >= 60) : false;
    ok('R4 THE LINE start to end: "' + titleL + '" taken at the Volunteers; ' + (pl ? pl.legs.join(' | ') + '; minutes a leg ' + pl.minutes.join('/') + (pl.fights ? '; ' + pl.fights + ' fight on the road' : '') : 'not played') + '; paid ' + (paidL ? paidL.paid : 'nothing') + ' (batteries ' + c0 + ' -> ' + c1 + ')',
      !!jL && jL.plays === 'the-line' && jL.from === 'Volunteers' && gates === 2 && jL.legs[0].townName !== jL.legs[1].townName && waited && !!paidL && paidL.paid > 0 && !(await job('jb-line-volunteers')), JSON.stringify({ pl, legs: jL && jL.legs.map(L => L.go) }));
    /* R5 the coyotes read for this crew */
    const t5 = Date.now(); let q = null;
    while (Date.now() - t5 < 240000) { q = await fr.evaluate(() => { const o = BohemiaBoardShelf.shelf().offers.find(x => x.id === 'jb-hunt-coyotes'); const pl = BohemiaBoardShelf.mapPlaces(1).find(p => p.tier === 'camp');
        try { BohemiaJobDanger.read(o, pl.name); } catch (e) {}   /* asked as the card asks it (a board's ask plans in the gaps, behind every other job) */
        const Q = BohemiaJobDanger.peek(o, pl.name), f = Q && Q.state === 'read' ? BohemiaJobDanger.fits(o, pl.name, 1, [], 2) : null; return { f, state: Q && Q.state, clean: Q && Q.clean, floor: 0.5, place: pl.name }; });
      if (q && q.state === 'read') break; await d.page.waitForTimeout(3000); }
    ok('R5 the coyotes read over the day\'s floor for a new crew of three on day 1 (' + (q ? q.place + ': ' + q.state + ', clean ' + q.clean + ', fits ' + q.f : '?') + '); nothing threw',
      !!q && q.state === 'read' && +q.clean >= q.floor && q.f !== false && !errs.length, errs.slice(0, 2).join(' | '));
  } catch (e) { ok('the drive ran [' + String(e && e.message || e).slice(0, 200) + ']', false); }
  finally { try { await d.close(); } catch (e) {} }
  done();
})();
