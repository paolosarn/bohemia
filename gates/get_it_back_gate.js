/* ==========================================================================
   GET IT BACK, AND EVERY PLAIN JOB CAN TURN  (JOBS 2, 11/30/26; Paolo's notes 6 and 7, records/BOHEMIA_PAOLO_PLAYS_BATTLE_BROTHERS_FROM_THE_TOP_11_30_26.md;
   VAMILY rules 494, 500)

   PAOLO 11/30: 'across all cities and settlements, it's just a bunch of quests where I'm chasing down thugs that stole something and I
   need to return it'. Battle Brothers' Return Item (bb_all/1693): follow the tracks near the town and bring the thing back; 70% the
   thieves, 15% a worse crowd with them, 15% a stranger offers more and taking it fails the contract.
     G1  THE DATA: the kind GET IT BACK (stolen): the tracks read where they start (the clock), the thieves where they end (a fight), back
         to the client; its two turns (a worse crowd 0.15, a stranger's offer 0.15: sell and the job is lost with the town, paid half
         again); five people, one and two skulls, no town of their own (every town's trouble); and every leg-told kind that fights and had
         no turn now carries a worse crowd one time in ten
     G2  THE ROLL, ON THE DEMO: the job planned at the valley's towns over sixty days: the worse crowd and the offer each about one time in
         seven, the plain job the rest; the worse crowd on the other kinds about one time in ten; THE TURN IS ON THE CARD (the plan's legs
         name it before he says yes, rule 500)
     G3  START TO END on the demo, the plain way: taken at a town, the tracks read (half an hour on the clock), the thieves fought, back,
         paid
     G4  THE STRANGER'S OFFER on the demo: a day the job turns, taken, the tracks, the thieves, the stranger; 'Sell it to him': the job is
         lost (the town's standing), and he pays half again what the town would have
     G6  THE TOWN SENDS HIM TO THE BEASTS (rule 499 (h)(i), Battle Brothers' Hunting Unholds, bb_all/1052): three hunts for the healers
         (the giant bear, the ground sloth, two lone bears), every town's, half the board windows; on the demo each plans as a hunt and
         its fights are those beasts (the danger reader's own fights for the job)
     G5  nothing threw
   node gates/get_it_back_gate.js        BACK_FILES=1 the files only (G1)   BACK_SHOT=file.png the stranger's card on a phone upright
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 500) + ']' : '')); };
const done = () => { console.log('\nGET IT BACK: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const K = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/BOHEMIA_JOB_KINDS.json'), 'utf8'));
const IDS = ['jb-stolen-handle', 'jb-stolen-radio', 'jb-stolen-seeds', 'jb-stolen-meds', 'jb-stolen-cashbox'];
{ const k = K.kinds.stolen || {}, T = k.turns || [], w = T.find(t => t.id === 'worse_crowd'), o = T.find(t => t.id === 'better_offer');
  const sell = o && o.leg && o.leg.talk && (o.leg.talk.opts || []).find(x => /sell/i.test(x.t));
  const rows = IDS.map(id => K.board_people.rows.find(r => r.id === id)).filter(Boolean);
  const turned = Object.keys(K.kinds).filter(n => (K.kinds[n].turns || []).some(t => t.id === 'worse_crowd' && t.rate === 0.1));
  const bare = Object.keys(K.kinds).filter(n => { const v = K.kinds[n]; return Array.isArray(v.legs) && v.legs.some(L => L.fight) && !v.twist && !(v.turns || []).length && ['turn', 'bid'].indexOf(n) < 0; });
  ok('G1 the data: GET IT BACK ' + (k.legs || []).map(L => L.go + (L.wait ? ' ' + L.wait + ' min' : '') + (L.fight ? ' fight' : '')).join(' > ') + '; turns ' + T.map(t => t.id + ' ' + t.rate).join(', ') + '; ' + rows.length + ' people (' + rows.map(r => r.skulls).join('/') + ' skulls); a worse crowd on ' + turned.length + ' more kinds; fighting kinds with no turn: ' + (bare.join(', ') || 'none'),
    (k.legs || []).map(L => L.go).join(',') === 'spot,spot,client' && k.legs[0].wait > 0 && !!k.legs[1].fight && !!w && w.rate === 0.15 && !!o && o.rate === 0.15 && !!sell && sell.go === 'lost' && sell.pay_x > 1
      && rows.length === 5 && rows.every(r => !r.towns && r.skulls <= 2 && r.client && r.client.look && /\{pay\}/.test(r.says)) && turned.length >= 10 && !bare.length);
}
if (process.env.BACK_FILES) done();
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
(async () => {
  let d; const errs = [];
  try { d = await drive.open(Object.assign(process.env.BACK_SHOT ? { profile: 'phone_portrait', alpha: false, fog: false } : {}, { keepCards: true, engage: true, arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'newcrew'; localStorage.setItem('bohemia.start', JSON.stringify(s)); localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); } catch (e) {}" })); }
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
      await waitFor(() => d.page.evaluate(() => !window.CITYFIGHT || !(window.SPOILS && SPOILS.frame)), 5000); } };
  const forceWin = async () => { const f = await fightFrame(); if (!f) return false;
    await f.evaluate(() => { FIGHT.S.units.forEach(u => { if (u.side === 'them') u.dead = true; }); FIGHT.S.over = true; FIGHT.S.result = 'won'; showOver('won'); });
    await spoilsLeave(); await waitFor(async () => !(await shell()).fight, 20000); await d.page.waitForTimeout(1200); await unpause(); return true; };
  const settleOpen = () => fr.evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block' && LOOP.ready));
  const leave = async () => { await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await d.page.waitForTimeout(500); };
  const job = (id) => fr.evaluate((id) => { const j = LOOP.held.filter(h => h.id === id)[0]; return j ? JSON.parse(JSON.stringify(j)) : null; }, id);
  const bats = () => fr.evaluate(() => loopBats());
  const toTown = async (name) => { const t = await fr.evaluate((name) => { const b = (ctBases() || {})[name]; if (!b) return null; const g = townDoor(b.x, b.y); return { n: name, g }; }, name); if (!t) return null;
    const here = async () => { const fh = await fr.$('#settleFrame'), sf = fh ? await fh.contentFrame() : null; return !!sf && await sf.evaluate((n) => !!(window.BohemiaSettlement && BohemiaSettlement.state.place && BohemiaSettlement.state.place.name === n), name).catch(() => false); };
    for (let k = 0; k < 2; k++) { await leave(); await goCell(t.g[0], t.g[1]); await waitFor(async () => (await settleOpen()) && (await here()), 90000); if ((await shell()).fight) await forceWin(); if (await here()) { await d.page.waitForTimeout(1200); return t; } }
    return null; };
  const take = async (id) => { const fh = await fr.$('#settleFrame'), sf = fh ? await fh.contentFrame() : null; if (!sf) return null;
    await sf.waitForFunction(() => window.BohemiaBoardShelf && BohemiaBoardShelf.ready(), null, { timeout: 15000 }).catch(() => {});
    const t = await sf.evaluate((id) => { const o = BohemiaBoardShelf.shelf().offers.filter(x => x.id === id)[0]; if (!o) return null;
      const c = Object.assign({}, o, { says: String(o.says).replace(/\{pay\}/g, o.pay) }), S = BohemiaSettlement.state; S.held.push(o.id);
      window.parent.postMessage({ type: 'BOHEMIA_SETTLEMENT', act: 'contract', place: S.place.name, batteries: null, contract: c }, '*'); return o.title + '" at "' + S.place.name; }, id);
    await d.page.waitForTimeout(900); return t; };
  /* to each leg, a fight won, a stranger answered with the asked choice */
  const play = async (id, choose) => { const out = { legs: [], fights: 0, talks: 0, minutes: [] };
    for (let k = 0; k < 8; k++) { const j = await job(id); if (!j) break; const L = j.legs[j.li | 0]; if (!L) break; const m0 = await fr.evaluate(() => (T.day | 0) * 1440 + (T.min | 0));
      await goCell(L.x, L.y); await waitFor(async () => (await shell()).fight || await fr.evaluate(() => !TRAVEL) || !(await job(id)), 120000);
      if (!(await shell()).fight && (await job(id)) && ((await job(id)).li | 0) === (j.li | 0)) { await fr.evaluate(([x, y]) => { try { BohemiaJobKinds.arrived(x, y); } catch (e) {} }, [L.x, L.y]); await d.page.waitForTimeout(700); }
      await waitFor(() => fr.evaluate(() => !(window.BohemiaGateStand && BohemiaGateStand.standing())), 60000);   /* WORLD 21 12/4: READ THE TRACKS is stood on the map a beat at a time now (slices/bohemia_gate_stand.js), never one jump */
      if ((await shell()).fight) { out.fights++; await forceWin(); }
      if (choose && await waitFor(() => fr.evaluate(() => !!document.getElementById('roadcard')).catch(() => false), 6000)) {
        await d.page.waitForTimeout(1200);   /* the card's choices answer only after its guard (half a second) */
        if (process.env.BACK_SHOT) await d.page.screenshot({ path: process.env.BACK_SHOT });   /* BACK_SHOT=file.png: the stranger's card as he sees it (the VOTE card's picture) */
        const xy = await fr.evaluate((t) => { const b = [...document.querySelectorAll('#roadcard button[data-road]')].filter(e => (e.textContent || '').indexOf(t) >= 0)[0]; if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, choose);
        if (xy) { const fb = await (await fr.frameElement()).boundingBox(); await d.page.mouse.click(fb.x + xy.x, fb.y + xy.y); out.talks++; await d.page.waitForTimeout(1000); } }
      if (await settleOpen()) await leave();
      const j2 = await job(id), m1 = await fr.evaluate(() => (T.day | 0) * 1440 + (T.min | 0));
      out.legs.push((L.go || '?') + ':' + (L.name || L.townName || '') + (j2 ? ' -> leg ' + (j2.li | 0) : ' -> done')); out.minutes.push(m1 - m0); }
    return out; };
  try {
    await fr.waitForFunction(() => window.BohemiaJobKinds && BohemiaJobKinds.ready() && window.BohemiaBoardShelf && BohemiaBoardShelf.ready(), null, { timeout: 300000 });
    await d.page.waitForTimeout(3000);
    /* G2 the roll over the valley's towns and sixty days */
    const g2 = await fr.evaluate((ids) => { const all = BohemiaBoardShelf.shelf().offers, bs = ctBases(), out = { stolen: {}, other: { worse: 0, n: 0 }, onCard: 0, turned: 0, firstOffer: null, plain: null };
      const others = all.filter(o => { const r = BohemiaJobKinds.data().offers[o.id]; const k = r && BohemiaJobKinds.data().kinds[r.kind]; return k && (k.turns || []).some(t => t.id === 'worse_crowd' && t.rate === 0.1); }).slice(0, 12);
      for (let day = 1; day <= 60; day++) Object.keys(bs).forEach(n => { const b = bs[n], town = { name: n, x: b.x, y: b.y };
        ids.forEach(id => { const o = all.find(x => x.id === id), j = BohemiaJobKinds.plan(o, town, day); if (!j) return; const t = j.twist || 'plain'; out.stolen[t] = (out.stolen[t] || 0) + 1;
          if (t !== 'plain') { out.turned++; if ((j.legs || []).some(L => /WORSE CROWD|STRANGER/.test(L.name || ''))) out.onCard++; }
          if (t === 'better_offer' && !out.firstOffer && id === 'jb-stolen-handle') out.firstOffer = { town: n, day }; if (t === 'plain' && !out.plain && id === 'jb-stolen-seeds') out.plain = { town: n, day }; });
        if (day % 4 === 0) others.forEach(o => { const j = BohemiaJobKinds.plan(o, town, day); if (!j) return; out.other.n++; if (j.twist === 'worse_crowd') out.other.worse++; }); });
      return out; }, IDS);
    const N = Object.values(g2.stolen).reduce((a, b) => a + b, 0), sh = t => (g2.stolen[t] || 0) / Math.max(1, N), ow = g2.other.worse / Math.max(1, g2.other.n);
    ok('G2 the roll on the demo: ' + N + ' plans of GET IT BACK, the worse crowd ' + Math.round(100 * sh('worse_crowd')) + ' in 100, the stranger ' + Math.round(100 * sh('better_offer')) + ', the plain job ' + Math.round(100 * sh('plain')) + '; a worse crowd on the other kinds ' + Math.round(100 * ow) + ' in 100 (' + g2.other.n + ' plans); the turn on the card ' + g2.onCard + ' of ' + g2.turned,
      N > 500 && sh('worse_crowd') > 0.09 && sh('worse_crowd') < 0.22 && sh('better_offer') > 0.09 && sh('better_offer') < 0.22 && ow > 0.05 && ow < 0.16 && g2.onCard === g2.turned, JSON.stringify(g2).slice(0, 400));
    /* G3 the plain way, start to end */
    const P = g2.plain; let r3 = null;
    if (P) { await fr.evaluate((dd) => { T.day = dd; try { if (typeof DAY !== 'undefined' && DAY) DAY.day = dd; } catch (e) {} }, P.day);
      const b0 = await bats(), t = await toTown(P.town), title = t ? await take('jb-stolen-seeds') : null; await leave();
      const j = await job('jb-stolen-seeds'), pl = j ? await play('jb-stolen-seeds') : null, paid = (await fr.evaluate(() => window.__JOB_PAID || [])).filter(p => p.id === 'jb-stolen-seeds')[0], b1 = await bats();
      r3 = { title, plays: j && j.plays, twist: j && j.twist, pl, paid: paid && paid.paid, b0, b1, from: j && j.from, gone: !(await job('jb-stolen-seeds')) }; }
    ok('G3 the plain way start to end: "' + (r3 && r3.title) + '"; ' + (r3 && r3.pl ? r3.pl.legs.join(' | ') + '; minutes a leg ' + r3.pl.minutes.join('/') + '; ' + r3.pl.fights + ' fight' : 'not played') + '; paid ' + (r3 && r3.paid) + ' (batteries ' + (r3 && r3.b0) + ' -> ' + (r3 && r3.b1) + ')',
      !!r3 && r3.plays === 'stolen' && !r3.twist && !!r3.pl && r3.pl.fights >= 1 && r3.pl.minutes[0] >= 30 && r3.paid > 0 && r3.gone, JSON.stringify(r3));
    /* G4 the stranger's offer: sell it to him */
    /* the roll is the job's own (its id, the town, the day, how many jobs he has done): the day it turns is looked for as he stands now */
    const O = await fr.evaluate(() => { const o = BohemiaBoardShelf.shelf().offers.find(x => x.id === 'jb-stolen-handle'), bs = ctBases();
      for (let day = 1; day <= 60; day++) for (const n of Object.keys(bs)) { const b = bs[n], j = BohemiaJobKinds.plan(o, { name: n, x: b.x, y: b.y }, day); if (j && j.twist === 'better_offer') return { town: n, day }; }
      return null; }); let r4 = null;
    if (O) { await fr.evaluate((dd) => { T.day = dd; try { if (typeof DAY !== 'undefined' && DAY) DAY.day = dd; } catch (e) {} }, O.day);
      const t = await toTown(O.town), title = t ? await take('jb-stolen-handle') : null; await leave();
      const j = await job('jb-stolen-handle'), b0 = await bats(), pl = j ? await play('jb-stolen-handle', 'Sell it to him') : null, b1 = await bats();
      const lostL = (await fr.evaluate(() => window.__JOB_LOST || [])).filter(x => x.id === 'jb-stolen-handle');
      r4 = { title, twist: j && j.twist, legs: j && j.legs.map(L => L.name || L.go), pl, b0, b1, pay: j && j.pay, lost: lostL.length, gone: !(await job('jb-stolen-handle')) }; }
    ok('G4 the stranger\'s offer: "' + (r4 && r4.title) + '" (turn ' + (r4 && r4.twist) + '; ' + (r4 && r4.legs ? r4.legs.join(' > ') : '') + '); sold to him: the job lost with the town ' + (r4 && r4.lost) + ', batteries ' + (r4 && r4.b0) + ' -> ' + (r4 && r4.b1) + ' (the town would have paid ' + (r4 && r4.pay) + ')',
      !!r4 && r4.twist === 'better_offer' && r4.lost >= 1 && r4.gone && r4.b1 - r4.b0 >= Math.round(r4.pay * 1.5) - 2 && r4.pl && r4.pl.talks >= 1, JSON.stringify(r4));
    const g6 = await fr.evaluate(() => { const all = BohemiaBoardShelf.shelf().offers, b = ctBases().Colorful, out = [];
      ['jb-hunt-bear', 'jb-hunt-sloth', 'jb-hunt-two-bears'].forEach(id => { const o = all.find(x => x.id === id); if (!o) { out.push({ id, missing: true }); return; }
        const j = BohemiaJobKinds.plan(o, { name: 'Colorful', x: b.x, y: b.y }); let ff = []; try { ff = BohemiaJobDanger.fightsFor(o, 'Colorful') || []; } catch (e) { ff = []; }
        out.push({ id, plays: j && j.plays, need: j && j.need, band: [].concat.apply([], ff.filter(f => !f.road).map(f => f.band || [])) }); });
      return out; });
    ok('G6 the town sends him to the beasts: ' + g6.map(x => x.id + ' ' + x.plays + ' ' + (x.band || []).join('+')).join('; '),
      g6.length === 3 && g6.every(x => x.plays === 'hunt-kind' && (x.band || []).length >= 1) && g6[0].band.every(k => /bear/.test(k)) && g6[1].band.every(k => /sloth/.test(k)), JSON.stringify(g6));
    ok('G5 nothing threw', !errs.length, errs.slice(0, 2).join(' | '));
  } catch (e) { ok('the drive ran [' + String(e && e.message || e).slice(0, 200) + ']', false); }
  finally { try { await d.close(); } catch (e) {} }
  done();
})();
