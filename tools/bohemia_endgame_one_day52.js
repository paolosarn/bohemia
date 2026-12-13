#!/usr/bin/env node
/* ============================================================================================================================
   DAY 52 BY PLAY (ENDGAME ONE, 12/13/26; VAMILY ask row 1128, rules 612, 614, 493, 499(h), 526, 459, 568).
   PAOLO 12/13: 'It's day 52, and I have 10 certified killers, and I have 40K batteries. I've run out of things to do. The only
   fun thing to attempt to do is to try to go through the settlements and find more killers.'

   WHAT IT DOES. Boots the DEMO on a phone (the driver, the phone held upright), puts the company in HIS state (day 52, ten men at
   killer levels, 40,000 batteries, the followers a day-52 company has), and READS what the live game offers that company, through
   the game's own functions, nothing re-typed:
     THE COMPANY     crewCount(), billFood(), billWages(), billPerNight(), partyRosterStrength(), BohemiaRenown (score, band, payMult)
     THE WORK        every place on the map (BohemiaBoardShelf.mapPlaces + pick, the board he meets) and what each job PAYS him today
                     (loopJobPay, the number the purse credits), by skulls; the jobs a name still has to open (job_clout.json)
     THE CRISIS      BohemiaCrisis.status() at day 52 and walked on to day 120 by the map's own tick (when it warns, when it starts)
     THE GOALS       BohemiaAmbitions: what is offered at day 52, and the goals left once the fourteen are kept
     THE BOSSES      BohemiaBosses: how many, how many stand, their hauls
     THE SHELVES     what the batteries buy: the dearest weapon, armour, helmet and the retinue, the implants, his place's builds
   Prints one JSON (--json) or a plain table. The record: records/BOHEMIA_ENDGAME_ONE_DAY_52_12_13_26.md.
     node tools/bohemia_endgame_one_day52.js [--json] [--shot <dir>] [--profile phone_portrait|phone_landscape]
   ============================================================================================================================ */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const JSON_OUT = process.argv.includes('--json'), SHOT = arg('--shot', null), PROFILE = arg('--profile', 'phone_portrait');
const DAY = +arg('--day', 52), BATS = +arg('--bats', 40000), FOLLOWERS = +arg('--followers', 2700);

/* HIS COMPANY: him and nine hired killers (Battle Brothers' rare backgrounds where we have them; the levels a day-52 killer squad
   carries in his own Battle Brothers notes: 'certified killers only') */
const HIRES = [
  ['THE ROAD KNIGHT', 'hedge_knight', 9], ['THE BLADE', 'swordmaster', 8], ['THE GUN FOR HIRE', 'sellsword', 9], ['OLD SARGE', 'retired_soldier', 8],
  ['WILD ONE', 'wildman', 8], ['THE PIT', 'gladiator', 8], ['THE HUNTER', 'hunter', 8], ['THE BUTCHER', 'butcher', 7], ['THE MASON', 'mason', 7]];

(async () => {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: false, engage: false, keepCards: true, arm });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const out = { day: DAY, profile: PROFILE, errs };
  try {
    await fr.waitForFunction(() => window.BohemiaJobKinds && BohemiaJobKinds.ready() && window.BohemiaBoardShelf && BohemiaBoardShelf.ready()
      && window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown, null, { timeout: 180000 });
    /* ---- HIS STATE ---- */
    await fr.evaluate(([H, day, bats, fol]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = day;
      try { const s = BohemiaRenown.score(); if (fol - s) BohemiaRenown.add(fol - s, 'ENDGAME ONE: a day-52 company', 'endgame-one-seed'); } catch (e) {}
      loopSettleBats(bats, 'ENDGAME ONE: his day 52');
    }, [HIRES, DAY, BATS, FOLLOWERS]);
    await page.waitForTimeout(2500);
    /* the danger reads first (a job's pay waits on the map's read; an unread job is the old sum) */
    for (let t = 0; t < 24; t++) {
      const r = await fr.evaluate((day) => { const P = BohemiaBoardShelf.mapPlaces(day) || []; let n = 0, ok = 0;
        P.forEach(p => { (BohemiaBoardShelf.pick({ name: p.name, tier: p.tier }, day, { traits: p.traits || [], held: [], places: P }) || []).forEach(o => { n++; if (window.BohemiaJobDanger && BohemiaJobDanger.pay(o, p.name)) ok++; }); });
        return { n, ok }; }, DAY);
      if (r.ok >= r.n) break; await page.waitForTimeout(2500);
    }
    out.company = await fr.evaluate(() => {
      const R = window.BohemiaRenown;
      return { men: crewCount(), levels: (window.BohemiaJobKinds && BohemiaJobKinds.rosterLevels()) || [], strength: partyRosterStrength(),
        batteries: loopBats(), followers: R.score(), band: R.band(), payMult: +R.payMult().toFixed(2), slots: R.slots(),
        bill: { food: billFood(), wages: billWages(), night: billPerNight() } };
    });
    /* ---- THE WORK: every place's board, and what each job pays him today ---- */
    out.work = await fr.evaluate((day) => {
      const P = BohemiaBoardShelf.mapPlaces(day) || [], rows = [];
      P.forEach(p => { let L = []; try { L = BohemiaBoardShelf.pick({ name: p.name, tier: p.tier }, day, { traits: p.traits || [], held: [], places: P }) || []; } catch (e) {}
        L.forEach(o => { let paid = null; try { paid = loopJobPay(o.pay | 0, p.name, null, o); } catch (e) {}
          let z = null; try { z = BohemiaJobDanger.pay(o, p.name); } catch (e) {}
          rows.push({ place: p.name, tier: p.tier, id: o.id, title: o.title || o.name || o.id, skulls: o.skulls | 0, board: o.pay | 0, paid: paid | 0, read: !!z, worth: z ? z.worth : null }); }); });
      return { places: P.length, jobs: rows };
    }, DAY);
    const J = out.work.jobs, by = {};
    J.forEach(j => { const k = j.skulls; by[k] = by[k] || []; by[k].push(j.paid); });
    out.work.by_skulls = Object.keys(by).map(k => { const a = by[k].sort((x, y) => x - y); return { skulls: +k, n: a.length, min: a[0], median: a[a.length >> 1], max: a[a.length - 1] }; });
    /* ---- THE CRISIS: now, and walked on by the map's own tick ---- */
    out.crisis = await fr.evaluate(async (day) => {
      const C = window.BohemiaCrisis; if (!C) return { missing: true };
      const W = []; let warned = null, started = null;
      for (let dd = Math.max(1, day - 20); dd <= 130; dd++) { DAY.day = dd; try { C.tick(); } catch (e) {}
        const s = C.status() || {}; const ph = s.phase || s.state || null;
        if (!warned && ph && ph !== 'calm') warned = dd;
        if (!started && ph === 'live') started = dd;
        if (dd === day || dd === day + 1) W.push({ day: dd, status: JSON.parse(JSON.stringify(s)) }); }
      DAY.day = day;
      return { at_day: W, warned_on: warned, started_on: started, last: JSON.parse(JSON.stringify(C.status() || {})) };
    }, DAY);
    /* ---- THE GOALS ---- */
    out.goals = await fr.evaluate(() => { const A = window.BohemiaAmbitions; if (!A) return { missing: true };
      let f = null; try { f = window.BohemiaCompanyGoals && BohemiaCompanyGoals.facts ? BohemiaCompanyGoals.facts() : null; } catch (e) {}
      return { facts: f, record: A.record ? A.record() : null, offer: f && A.offer ? A.offer(f) : null, held: f && A.held ? A.held(f) : null }; });
    /* ---- THE BOSSES ---- */
    out.bosses = await fr.evaluate(() => { const B = window.BohemiaBosses; if (!B) return { missing: true };
      const keys = Object.keys(B); let list = null; try { list = B.list ? B.list() : (B.all ? B.all() : null); } catch (e) {}
      return { api: keys.slice(0, 40), list: list ? JSON.parse(JSON.stringify(list)).slice(0, 40) : null }; });
    if (SHOT) { fs.mkdirSync(SHOT, { recursive: true }); await d.shot(path.join(SHOT, 'day52_map_' + PROFILE + '.png')); }
  } catch (e) { out.error = String(e && e.stack || e).slice(0, 600); }
  await d.close();
  if (JSON_OUT) { console.log(JSON.stringify(out, null, 1)); return; }
  console.log(JSON.stringify(out, null, 1).slice(0, 20000));
})();
