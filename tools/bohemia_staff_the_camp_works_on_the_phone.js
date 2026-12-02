#!/usr/bin/env node
// STAFF 4 [three more work] 12/1 -- VAMILY rule 499(h) ('always think about how battle brothers did it and then we add to it'): three
// followers whose work was not in the game now do it, Battle Brothers' way. The demo (or --alpha) on his phone, the fog on:
//   C1 THE CARTOGRAPHER (bb_all/1950: 'Pays you between 100 and 400 crowns for every location you discover on your own'): he is with
//      the company (the camp book's hire, said); the map's own travel to the nearest town still under the fog; the moment the walk lifts
//      it he is paid (10 to 40 batteries, more the further from a town) into the purse, and his best man says it on the map
//   C2 THE BRIGAND (bb_all/1949: 'see the position of some caravans at all times and even if outside your sight radius'): every caravan
//      past his sight on ground he has seen is drawn with the Brigand and not without him (the map's one test, mapSeesParty)
//   C3 THE TRADER (bb_all/1975: 'Increases the amount of Trade Goods for sale by 1 for each location that produces them'): the town's
//      stall holds one more of each good it makes with him than without
//   P  nothing threw
//   node tools/bohemia_staff_the_camp_works_on_the_phone.js [--alpha] [--out dir]
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const A = process.argv.slice(2), ALPHA = A.includes('--alpha'), TAG = ALPHA ? 'alpha' : 'demo';
const OUTD = path.resolve(ROOT, (A.indexOf('--out') >= 0 ? A[A.indexOf('--out') + 1] : 'records/target/staff_cart'));
fs.mkdirSync(OUTD, { recursive: true });
(async () => {
  const R = { tag: TAG }; const d = await drive.open({ profile: 'phone_portrait', alpha: ALPHA, fog: true, beforeTap: async (p) => { await throughTheTitle(p); } });
  const p = d.page, fr = d.fr, errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const shot = async n => { const f = path.join(OUTD, TAG + '_upright_camp_works_' + n + '.png'); await p.screenshot({ path: f }); (R.png = R.png || []).push(path.relative(ROOT, f)); };
  try {
    await p.waitForTimeout(3000);
    await p.evaluate(() => { window.__PLAY_BEGAN = true; });
    /* C3 THE TRADER, in the town he starts beside: the stall's count of each good it makes, without him and with him */
    R.town = await fr.evaluate(() => { const t = startTownPick ? startTownPick() : loopTownAt(city.x, city.y, 30); if (t) { loopOpenTown({ name: t.name, x: t.x, y: t.y, tier: t.tier }); return t.name; } return null; });
    let sf = null; for (let k = 0; k < 60 && !sf; k++) { for (const x of p.frames().filter(x => /SETTLEMENT_SCREEN/.test(x.url()))) if (await x.evaluate(() => { try { return BohemiaSettlement.ready(); } catch (e) { return false; } }).catch(() => false)) sf = x; if (!sf) await p.waitForTimeout(300); }
    if (sf) { R.trade = await sf.evaluate(async () => { const F = await (await fetch('../records/target/bb/stall_prices.json')).json(), P = Object.assign({}, BohemiaSettlement.state.place), goods = F.trade.goods.value || F.trade.goods || [];
        const ids = (Array.isArray(goods) ? goods : Object.keys(goods)).map(g => typeof g === 'string' ? g : g.id).filter(Boolean); let made = ids.filter(id => BohemiaStallPrices.madeHere(F, id, P.name));
        if (!made.length) { const W = window.parent, bs = (W.ctBases && W.ctBases()) || {}, n2 = Object.keys(bs).find(n => n !== 'Custom' && ids.some(id => BohemiaStallPrices.madeHere(F, id, n)));   /* a town that makes nothing (Volunteers): the nearest maker's shelf */
          if (n2) { P.name = n2; P.tier = (W.mapTierOf && W.mapTierOf(n2)) || 'town'; made = ids.filter(id => BohemiaStallPrices.madeHere(F, id, n2)); } }
        const ctx = () => ({ place: P.name, tier: P.tier, more: BohemiaCamp.plus('tradeGoods') });   /* the screen's own tradeCtx hands the same 'more' (the gate reads it) */
        const without = made.map(id => BohemiaStallPrices.tradeStock(F, id, ctx())); BohemiaCamp.hire('trader'); const withHim = made.map(id => BohemiaStallPrices.tradeStock(F, id, ctx()));
        return { place: P.name, tier: P.tier, made, without, withHim }; });
      await sf.evaluate(() => { const c = document.getElementById('close'); if (c) c.click(); }); }
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
    /* C1 THE CARTOGRAPHER: with him, the map's own travel to a place he has not found: the boss's sign the map puts up in his sight
       (his place found by reading it on his walk), else the nearest town still under the fog (a new game with REVEAL THE TOWNS has none) */
    await fr.evaluate(() => { BohemiaCamp.hire('cartographer'); window.__CARTOGRAPHER_PAID = []; });
    for (let k = 0; k < 40; k++) { const up = await fr.evaluate(() => { const H = window.BohemiaHisMap && BohemiaHisMap.state(); if (H && H.boss && !H.boss.sign && BohemiaHisMap.placeSign) { try { BohemiaHisMap.placeSign(); } catch (e) {} } return !!(H && H.boss && H.boss.sign); }).catch(() => false); if (up) break; await p.waitForTimeout(500); }
    R.goal = await fr.evaluate(() => { const H = window.BohemiaHisMap && BohemiaHisMap.state(), sg = H && H.boss && H.boss.sign, bats = loopBats(); let best = null;
      if (sg) best = { n: 'sign:' + sg.n, x: sg.x | 0, y: sg.y | 0, d: Math.max(Math.abs(sg.x - city.x), Math.abs(sg.y - city.y)), kind: 'boss' };
      else { const bs = ctBases() || {}; Object.keys(bs).forEach(n => { const b = bs[n]; if (!b || n === 'Custom' || fogSeen(b.x, b.y)) return; const dd = Math.max(Math.abs(b.x - city.x), Math.abs(b.y - city.y)); if (!best || dd < best.d) best = { n, x: b.x | 0, y: b.y | 0, d: dd, kind: 'town' }; }); }
      if (!best) return null; try { travelSpeedSet(3); } catch (e) {} best.went = travelTo(null, null, [best.x, best.y]); return Object.assign(best, { bats, from: [city.x, city.y] }); });   /* the cell form: what a tap on that block does */
    let paid = null; for (let k = 0; k < 360 && !(paid && paid.length); k++) { await p.waitForTimeout(500); paid = await fr.evaluate(() => (window.__CARTOGRAPHER_PAID || []).slice()).catch(() => null); }
    R.paid = paid; R.bats = await fr.evaluate(() => loopBats());
    R.walk = await fr.evaluate(() => ({ at: [city.x, city.y], fog: { on: FOG.on, ready: FOG.ready, all: FOG.all }, speed: typeof TRAVEL_SPEED !== 'undefined' ? TRAVEL_SPEED : null, found: BohemiaCamp.facts().did.discovered | 0, keys: BohemiaCamp.doneKeys('discovered') }));
    await fr.evaluate(() => { try { travelSpeedSet(0); } catch (e) {} });
    let v = null; for (let k = 0; k < 120 && !(v && v.on && /paid us/.test(v.text || '')); k++) { await p.waitForTimeout(500);
      v = await fr.evaluate(() => { const e = document.getElementById('bmvoice'), is = e ? e.querySelectorAll('.line i') : []; return { on: !!(e && e.classList.contains('on') && e.offsetWidth > 0), text: e ? e.textContent : '', face: !!(e && e.querySelector('.face canvas')), done: !!(is.length && is[is.length - 1].classList.contains('on')), log: (window.__CAMP_MOMENTS || []).filter(l => l.kind === 'paid') }; }).catch(() => null); }
    for (let k = 0; k < 40 && v && v.on && !v.done; k++) { await p.waitForTimeout(250); v = await fr.evaluate(() => { const e = document.getElementById('bmvoice'), is = e ? e.querySelectorAll('.line i') : []; return { on: true, text: e ? e.textContent : '', face: !!(e && e.querySelector('.face canvas')), done: !!(is.length && is[is.length - 1].classList.contains('on')), log: (window.__CAMP_MOMENTS || []).filter(l => l.kind === 'paid') }; }).catch(() => v); }
    R.voice = v; await shot('the_cartographer_pays');
    /* C2 THE BRIGAND: the caravans past his sight on ground he has seen, drawn with him and not without */
    R.brigand = await fr.evaluate(() => { const cs = (partiesAll() || []).filter(q => q && q.at && q.agenda === 'caravan' && !fogHides(q.at.x | 0, q.at.y | 0) && !mapSees(q.at.x | 0, q.at.y | 0));
      const before = cs.filter(q => mapSeesParty(q)).length; BohemiaCamp.hire('brigand'); const after = cs.filter(q => mapSeesParty(q)).length;
      return { caravans: (partiesAll() || []).filter(q => q && q.agenda === 'caravan').length, past: cs.length, before, after }; });
  } catch (e) { R.err = String(e && e.message || e).slice(0, 300); }
  const t = R.trade || {}, g = R.goal || {}, pd = (R.paid || [])[0] || null, v = R.voice || {}, b = R.brigand || {};
  R.C3 = !!t.made && t.made.length > 0 && t.withHim.every((n, i) => n === t.without[i] + 1);
  R.C1 = !!pd && pd.pay >= 10 && pd.pay <= 40 && R.bats - g.bats >= pd.pay && !!v.on && v.face && /THE CARTOGRAPHER/.test(v.text || '') && /paid us \d+ batteries for/.test(v.text || '');
  R.C2 = b.past === 0 ? 'no caravan past his sight this game' : (b.before === 0 && b.after === b.past);
  R.P = !R.err && !errs.length; R.errs = errs.slice(0, 3);
  console.log(JSON.stringify({ C1: R.C1, C2: R.C2, C3: R.C3, P: R.P }));
  console.log('  ' + JSON.stringify({ walk: R.walk, trade: t, goal: g, paid: R.paid, bats: R.bats, voice: v, brigand: b, err: R.err, errs: R.errs }).slice(0, 2000));
  fs.writeFileSync(path.join(OUTD, 'camp_works_' + TAG + '.json'), JSON.stringify(R, null, 1));
  await d.close().catch(() => {});
  process.exit(R.C1 && R.C2 !== false && R.C3 && R.P ? 0 : 1);
})();
