#!/usr/bin/env node
/* JOBS NINE 12/6/26 -- THE PAY AND THE DANGER, MEASURED (VAMILY rule 563(b), Paolo 12/6: 'I just did a quest for the homeless, bro, and
   it was like 300 batteries... when I get to the quest, it's just like 2 rounds of 1 hyena each').

   ON THE DEMO ITSELF (slices/BOHEMIA_DEMO.html through tools/bohemia_drive_the_demo.js), the game's own pieces, never a copy of their math:
     THE COMPANY  one boot per company: an origin and K level-1 hires (bohemia.hired.v1), so the party math sizes every job for that crew
     THE VALLEYS  campaign seeds switched inside the boot (WORLD_SEED), the days on the calendar (DAY.day)
     A JOB        every offer the shelf holds that posts at a place (its tier, its towns, its near), at every one of the fourteen places
     THE DANGER   its fights as the danger reader rolls them (BohemiaJobDanger.fightsFor: the kinds' plan, partyMath's count, the fight's
                  own band roll, the band he meets), each man of each band at his Battle Brothers worth (the fight's own xpOf, through
                  BohemiaJobDanger.bandWorth: Battle Brothers' XPValue, its own measure of what an enemy is), times the fight's chance;
                  the road's chance encounters are not the job's (they are the road's) and are left out
     THE PAY      the kind's pay as the job pays it (BohemiaJobPay.sized on the row's baked base with the men the job deals, the map's own
                  loopJobMen), and the number the board shows (the map's loopJobPay: the start, CLOUT, the town, what is short)
   THE RATIO: batteries a hundred worth (pay x 100 / worth). One number a job; a kind's median and spread; every skull.
   Every read is a daytime read (the hour moves who walks).
   node tools/bohemia_jobs9_pay_and_danger.js [--companies wolf:0,newcrew:0,newcrew:3,newcrew:9] [--codes K7QM9X,VEGAS7,DUST42]
        [--days 1,10,30] [--json out.json] [--profile computer] [--plant old: the pay before rule 563, sized by the men]
   Every number it prints is a MEASUREMENT of the demo as it is; nothing in the game reads it. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const COMPANIES = arg('--companies', 'wolf:0,newcrew:0,newcrew:3,newcrew:9').split(',').filter(Boolean).map(s => { const [o, h] = s.split(':'); return { origin: o, hires: +h || 0 }; });
const CODES = arg('--codes', 'K7QM9X,VEGAS7,DUST42').split(',').filter(Boolean);
const DAYS = arg('--days', '1,10,30').split(',').filter(Boolean).map(Number);
const OUT = arg('--json', null), PROFILE = arg('--profile', 'computer'), PLANT = arg('--plant', '');

const PAGE = function () {
  if (window.__J9) return true;
  const J = window.__J9 = {};
  J.pin = function (fn) { const n0 = window.isNight; window.isNight = function () { return false; }; try { return fn(); } finally { window.isNight = n0; } };
  const postsAt = (o, name) => (!o.towns || o.towns.indexOf(name) >= 0) && (!o.near || o.near.indexOf(name) >= 0);
  J.xp = function (band) { const W = BohemiaJobDanger.bandWorth(band); return W ? W.reduce((t, w) => t + (w.xp | 0), 0) : null; };
  J.job = function (o, place) {
    let fsx = null; try { fsx = BohemiaJobDanger.fightsFor(o, place); } catch (e) { fsx = null; }
    if (!fsx) return null;
    let worth = 0, men = 0, n = 0, sure = 0; const fights = [];
    fsx.forEach(f => { if (f.road) return; const x = J.xp(f.band); if (x == null) return;
      worth += f.p * x; men += f.p * f.band.length; n += f.p; if (f.p >= 0.999) sure++;
      fights.push([f.what, f.faction, f.band.length, x, +f.p.toFixed(3)]); });
    let kind = null; try { kind = String(BohemiaJobKinds.kindOf(o)); } catch (e) {}
    let jm = 0; try { jm = loopJobMen(o); } catch (e) {}
    let pay = o.pay | 0, from = 'sized', who = null, time = null, read = null; try { pay = BohemiaJobPay.sized(o.pay | 0, o.id, jm, o.skulls).pay; } catch (e) {}
    /* JOBS NINE (rule 563): the pay the game pays now, from the danger read (BohemiaJobDanger.pay, what the map's loopJobPay asks); --plant old measures the sum before */
    if (!window.__J9_OLD && BohemiaJobDanger.pay) { try { const z = BohemiaJobDanger.pay(o, place); if (z) { pay = z.pay; from = 'danger'; who = z.who; time = z.time; read = z.worth; } } catch (e) {} }
    let shown = null; try { shown = loopJobPay(o.pay | 0, place, null, o); } catch (e) {}
    let violent = null; try { const r = BohemiaJobPay.data().pays[o.id]; violent = r ? !!r.violent : null; } catch (e) {}
    return { id: o.id, place, kind, skulls: o.skulls | 0, base: o.pay | 0, pay, from, who, time, read, shown, violent, contract: jm, worth: Math.round(worth), men: +men.toFixed(2), fights: +n.toFixed(2), sure, f: fights };
  };
  J.day = function (day, code, si) { return J.pin(function () {
    WORLD_SEED = code; WORLD_BASES = null; try { window.WORLD_SEED = code; } catch (e) {}
    DAY.day = day;
    if (J.done0 === undefined) J.done0 = LOOP.done | 0;
    LOOP.done = J.done0 + 1000 * (si + 1);
    try {
      const P = BohemiaBoardShelf.mapPlaces(day) || [], S = BohemiaBoardShelf.shelf(), out = [];
      P.forEach(p => S.offers.forEach(o => { if (o.when || (o.tiers || []).indexOf(p.tier) < 0 || !postsAt(o, p.name)) return;
        const r = J.job(o, p.name); if (r) { r.tier = p.tier; out.push(r); } }));
      return out;
    } finally { LOOP.done = J.done0; }
  }); };
  return true;
};

const med = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[s.length >> 1] : null; };
const q = (a, f) => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.floor(f * s.length))] : null; };

async function one(c) {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = '" + c.origin + "'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: false, engage: false, keepCards: true, arm });
  const fr = d.fr, errs = [];
  d.page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const out = { origin: c.origin, hires: c.hires, rows: [], errs };
  try {
    await fr.waitForFunction(() => window.BohemiaJobKinds && BohemiaJobKinds.ready() && window.BohemiaBoardShelf && BohemiaBoardShelf.ready() && window.BohemiaJobDanger && BohemiaJobDanger.ready() && window.BohemiaJobPay && window.LOOP && LOOP.start && LOOP.start.company, null, { timeout: 120000 });
    await fr.evaluate((k) => { const H = []; for (let i = 0; i < k; i++) H.push({ name: 'HIRE ' + (i + 1), background: ['daytaler', 'farmhand', 'militia', 'miller', 'poacher', 'vagabond'][i % 6], level: 1 });
      ['bohemia.company.v1', 'bohemia.company.line.v1'].forEach(x => localStorage.removeItem(x));
      ['bohemia.walked.v1', 'bohemia.taken.v1', 'bohemia.fight.after.v1'].forEach(x => localStorage.setItem(x, '[]'));
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H)); localStorage.setItem('bohemia.fight.met.v1', '3'); }, c.hires);
    await fr.evaluate((old) => { window.__JOB_DANGER_SYNC = true; window.__J9_OLD = !!old; }, PLANT === 'old');   /* every read planned at once (a survey, not a frame) */
    await fr.evaluate('(' + PAGE.toString() + ')()');
    out.crew = await fr.evaluate(() => ({ men: crewCount(), strength: partyRosterStrength() }));
    for (const day of DAYS) for (const [si, code] of CODES.entries()) {
      const rows = await fr.evaluate(([day, code, si]) => window.__J9.day(day, code, si), [day, code, si]);
      rows.forEach(r => { r.day = day; r.code = code; out.rows.push(r); });
    }
  } finally { await d.close(); }
  return out;
}

(async () => {
  const all = [];
  for (const c of COMPANIES) {
    const t0 = Date.now(); const r = await one(c); all.push(r);
    const k = r.rows.filter(x => x.violent && x.worth > 0);
    console.log(c.origin + '+' + c.hires + ': ' + (r.crew ? r.crew.men + ' men, strength ' + r.crew.strength : '?') + ', ' + r.rows.length + ' job reads (' + k.length + ' killing), ' + Math.round((Date.now() - t0) / 1000) + ' s' + (r.errs.length ? ', ERRORS ' + r.errs.length : ''));
  }
  /* the ratio: batteries a hundred worth, by kind, over every company, valley and day */
  const rows = [].concat(...all.map(a => a.rows.map(r => Object.assign({ company: a.origin + '+' + a.hires, men0: a.crew && a.crew.men }, r))));
  const killing = rows.filter(r => r.violent && r.worth > 0);
  killing.forEach(r => { r.ratio = +(r.pay * 100 / r.worth).toFixed(2); });
  const all_med = med(killing.map(r => r.ratio));
  const byKind = {};
  killing.forEach(r => { (byKind[r.kind] = byKind[r.kind] || []).push(r); });
  console.log('\nTHE PAY OVER THE DANGER (batteries a hundred Battle Brothers worth), every killing job read: median ' + all_med + ', the middle half ' + q(killing.map(r => r.ratio), 0.25) + ' to ' + q(killing.map(r => r.ratio), 0.75));
  const kinds = Object.keys(byKind).map(k => { const R = byKind[k].map(r => r.ratio); return { kind: k, n: R.length, med: med(R), lo: q(R, 0.1), hi: q(R, 0.9), x: +(med(R) / all_med).toFixed(2),
    pay: med(byKind[k].map(r => r.pay)), worth: med(byKind[k].map(r => r.worth)), men: med(byKind[k].map(r => r.men)), fights: med(byKind[k].map(r => r.fights)) }; }).sort((a, b) => b.x - a.x);
  kinds.forEach(K => console.log('  ' + (K.kind + ' ').padEnd(16, '.') + ' x' + String(K.x).padEnd(5) + ' ratio ' + String(K.med).padEnd(6) + ' (10-90%: ' + K.lo + '-' + K.hi + ')  pay ' + K.pay + ', worth ' + K.worth + ', men ' + K.men + ', fights ' + K.fights + '  n ' + K.n));
  const bySk = {}; killing.forEach(r => { (bySk[r.skulls] = bySk[r.skulls] || []).push(r.ratio); });
  console.log('\nby skulls: ' + Object.keys(bySk).sort().map(s => s + ' skull ' + med(bySk[s]) + ' (n ' + bySk[s].length + ')').join(' | '));
  const byCo = {}; killing.forEach(r => { (byCo[r.company] = byCo[r.company] || []).push(r.ratio); });
  console.log('by company: ' + Object.keys(byCo).map(s => s + ' ' + med(byCo[s])).join(' | '));
  const byFac = {}; killing.forEach(r => r.f.forEach(f => { if (f[2] > 0) (byFac[f[1]] = byFac[f[1]] || []).push(f[3] / f[2]); }));
  console.log('worth a head, by who stands: ' + Object.keys(byFac).sort((a, b) => med(byFac[b]) - med(byFac[a])).map(s => s + ' ' + Math.round(med(byFac[s])) + ' (' + byFac[s].length + ')').join(', '));
  const worst = killing.slice().sort((a, b) => b.ratio - a.ratio).slice(0, 12);
  console.log('\nthe most pay for the least fight:');
  worst.forEach(r => console.log('  ' + r.id + ' @' + r.place + ' ' + r.company + ' d' + r.day + ': pay ' + r.pay + ' (shown ' + r.shown + ') for worth ' + r.worth + ' = ' + r.ratio + '  ' + r.f.map(f => f[2] + ' ' + f[1] + (f[4] < 1 ? ' @' + f[4] : '')).join(' + ')));
  console.log('\nthe pay from the danger read: ' + rows.filter(r => r.from === 'danger').length + ' of ' + rows.length + ' reads' + (PLANT ? ' (PLANTED ' + PLANT + ')' : ''));
  const quiet = rows.filter(r => r.violent === false);
  console.log('\nquiet jobs (no killing expected): ' + quiet.length + ' reads, pay median ' + med(quiet.map(r => r.pay)) + ', the worth they bring median ' + med(quiet.map(r => r.worth)));
  if (OUT) fs.writeFileSync(OUT, JSON.stringify({ draft: true, tool: 'tools/bohemia_jobs9_pay_and_danger.js', at: new Date().toISOString(), companies: all.map(a => ({ origin: a.origin, hires: a.hires, crew: a.crew, errs: a.errs })), codes: CODES, days: DAYS, plant: PLANT || null, all_med, kinds, by_skull: Object.fromEntries(Object.keys(bySk).map(k => [k, med(bySk[k])])), rows }, null, 0));
})();
