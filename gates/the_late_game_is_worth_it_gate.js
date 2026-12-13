#!/usr/bin/env node
/* ============================================================================================================================
   THE LATE GAME IS WORTH IT GATE (ENDGAME ONE, 12/13/26; VAMILY ask row 1128, rules 612, 614, 493, 499(h), 459, 563, 117).
   PAOLO 12/13: 'It's day 52, and I have 10 certified killers, and I have 40K batteries. I've run out of things to do. The only
   fun thing to attempt to do is to try to go through the settlements and find more killers.'
   Record: records/BOHEMIA_ENDGAME_ONE_DAY_52_12_13_26.md.

   THE FILES (node, seconds):
     F1 CLOUT IS BATTLE BROTHERS' CURVE: x1 for a nobody, x1.35 at 720, (followers x 0.003) ^ 0.39 after, x2.7 at 4,256 and never
        more (renown.json pay_mult, engine/bohemia_renown.js payMult; the Game Guide's 'How much do they pay?')
     F2 THE ONE-JOB CEILING IS BATTLE BROTHERS' DEAREST CONTRACT (at most 1,000), and the one table's band says the same
     F3 THE PAY GROWS BY THE NAME, NOT BY THE SIZE: the price a point of worth is held for a company at the line and falls past it
        (job_pay.json danger.by_company); one day, one company, a harder job still pays more (rule 563)
     F4 THE CRISIS COMES BY ITSELF AT OUR PACE: forty seeded campaigns of the careful company are warned inside party_math.json
        crisis.warn_day and the war is live by day 55; a company under the strength floor never is
     F5 GOALS THAT POINT AT THE NEXT BIG THING: Battle Brothers' late ambitions in our words (the next boss, a named set, a legend,
        the crisis, twelve down, the gift, five thousand, 8,000), each reading a fact the map's goals reader sets, each with its wiki
        line's source
     F6 THE HUNT HAS A ROAD: the rare man's chance is higher at a fortress, lower at a camp, and grows with the company's name; the
        town's hall reads it (rareHunt)
   THE REAL PAGE (the demo, a phone held upright):
     P1 THE MONEY BAND: a careful company read off the live board (tools/bohemia_endgame_one_the_money_curve.js, after the danger
        reads) holds BAND.d52 at day 52 and BAND.d100 at day 100 (Battle Brothers' curve at ten to one, rule 117's friendly end above
        it), and its p75 job at day 52 is under the ceiling
     P2 THE CRISIS ON ITS OWN: a company of eleven at level 5 (strength about 200, the careful company's day 40) walked on by the map's own tick hears the warning inside
        the band and the war is live by day 55
     P3 THE LIST DOES NOT END: with the fourteen early goals kept, the day-52 company is offered late goals
     P4 THE HUNT: a hall at THE LEGEND (a fortress when one stands) deals a rare man at the table's chance x its tier's (a fortress x1.6) x2
   node gates/the_late_game_is_worth_it_gate.js          LATE_FILES=1 the files only.  About 7 minutes.
   --plant clout   the straight line to x4.5 is back: F1 red, P1 red
   --plant crisis  the old band (warned 50 to 60): F4 red, P2 red
   ============================================================================================================================ */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 600) + ']' : '')); };
const done = () => { console.log('\nTHE LATE GAME IS WORTH IT: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const PLANT = (() => { const i = process.argv.indexOf('--plant'); return i > 0 ? process.argv[i + 1] : null; })();

/* THE BAND, from Battle Brothers' curve at ten to one (the record s5 and s6): a Battle Brothers company that buys its kit holds a few
   thousand to 10,000 crowns at day 50 (300 to 1,000 of ours) and 10,000 to 30,000 at day 100; a careful one that buys nothing about
   twice that, about 2,500 at day 52; ours runs a job every 1.9 days to its 3 (x1.6, our 2-to-4-minute fights), the default start is FULL
   SHELVES (x1.5), and rule 117 (EASIER THAN BATTLE BROTHERS: its value is the hard end) a little more (x1.3), plus the bosses' hoards: the
   top is about 9,000 at day 52, never his 40,000; by day 100 the crisis's war contracts (live from day 46, paid at the one-job ceiling
   like Battle Brothers' noble-war work) carry it to about 25,000, the top 30,000 (records/BOHEMIA_ENDGAME_ONE_DAY_52_12_13_26.md s9;
   TUNING's one table, section Z) */
const BAND = { d52: [2000, 9000], d100: [4000, 30000] };   /* TUNING's one table, section Z, endgame.band */

const RN = J('records/target/bb/renown.json'), JP = J('records/target/bb/job_pay.json'), PM = J('records/target/bb/party_math.json');
const AMB = J('records/target/bb/ambitions.json'), RR = J('records/target/bb/rare_recruits.json'), BT = J('records/target/bb/battery_table.json');
if (PLANT === 'clout') RN.pay_mult.value = { from: 1, to: 4.5, at: 4000 };
if (PLANT === 'crisis') { PM.crisis.value.warn_day = [50, 60]; PM.crisis.value.warn_to_start_days = 20; }

/* ---------------- F1 CLOUT ---------------- */
{
  global.localStorage = { _: {}, getItem(k) { return this._[k] || null; }, setItem(k, v) { this._[k] = String(v); }, removeItem(k) { delete this._[k]; } };
  const src = fs.readFileSync(path.join(ROOT, 'engine/bohemia_renown.js'), 'utf8');
  const box = { localStorage: global.localStorage }; box.window = box;
  new Function('window', 'localStorage', src)(box, global.localStorage);
  const R = box.BohemiaRenown, at = (n) => { global.localStorage.removeItem(R.KEY || 'bohemia.renown.v1'); try { R.reset && R.reset(); } catch (e) {} R.add(n - R.score(), 'gate', 'g' + n + Math.random()); return R.payMult(); };
  /* the engine's default is the table's when no file lands: hand it the file's value the way its loader does */
  const V = RN.pay_mult.value, C = V.curve;
  const want = (s) => !C ? NaN : s < C.ramp_to ? Math.round((V.from + (C.lo - V.from) * s / C.ramp_to) * 100) / 100 : Math.round(Math.min(C.hi, Math.max(C.lo, Math.pow(s * C.k, C.exp))) * 100) / 100;
  const pts = [0, 360, 720, 1400, 2832, 4256, 8000];
  const got = (PLANT === 'clout') ? pts.map(s => Math.round((V.from + (V.to - V.from) * Math.min(1, s / V.at)) * 100) / 100) : pts.map(at);
  const bb = pts.map(s => s < 720 ? null : Math.round(Math.min(2.7, Math.max(1.35, Math.pow(s * 0.003, 0.39))) * 100) / 100);
  ok('F1 CLOUT IS BATTLE BROTHERS\' CURVE: ' + pts.map((s, i) => s + ' x' + got[i]).join(', ') + ' (the Game Guide: 1.35 at 720 to 2.7 at 4,256)',
    !!C && C.k === 0.003 && C.exp === 0.39 && C.lo === 1.35 && C.hi === 2.7 && got.every((g, i) => g === want(pts[i]) && (bb[i] == null || g === bb[i])) && got[0] === 1 && Math.max(...got) <= 2.7,
    'engine ' + got.join(',') + ' / table ' + pts.map(want).join(','));
}
/* ---------------- F2 THE CEILING ---------------- */
ok('F2 THE ONE-JOB CEILING IS BATTLE BROTHERS\' DEAREST CONTRACT: ' + JP.most.value + ' (about 990 at ten to one), the one table\'s band ' + (BT.bands.one_job || {}).max,
  JP.most.value <= 1000 && (BT.bands.one_job || {}).max === JP.most.value);
/* ---------------- F3 THE PAY GROWS BY THE NAME ---------------- */
{
  const P = require(path.join(ROOT, 'engine/bohemia_job_pay.js')); P.set(JP);
  const Z = JP.danger.value, BC = Z.by_company || {}, id = 'jb-watch-tunnel';
  const a = P.fromDanger(id, 900, 2), b = P.fromDanger(id, 900, 2, BC.from_strength), c = P.fromDanger(id, 900 * 3, 2, BC.from_strength * 3), d = P.fromDanger(id, 900, 2, BC.from_strength * 3), e = P.fromDanger(id, 1800, 2, BC.from_strength * 3);
  ok('F3 THE PAY GROWS BY THE NAME, NOT BY THE SIZE: a company at the line ' + (b && b.fight) + ' for 900 worth (no strength handed ' + (a && a.fight) + '); three times the company, three times the band: ' + (c && c.fight) + ' (Battle Brothers: the same pay; never more for the size); the same company, twice the danger: ' + (d && d.fight) + ' -> ' + (e && e.fight) + ' (rule 563)',
    !!(a && b && c && d && e) && a.fight === b.fight && c.fight <= b.fight && c.fight >= 0.85 * b.fight && e.fight > d.fight && +BC.from_strength > 0 && +BC.exp >= 1);
}
/* ---------------- F4 THE CRISIS ---------------- */
const CE = require(path.join(ROOT, 'engine/bohemia_crisis.js')), CD = J('records/target/bb/crises.json'), CN = PM.crisis, CV = CN.value;
const careful = (d) => { const pts = [[1, 3], [8, 5], [12, 6], [20, 9], [30, 11], [52, 12], [100, 13], [400, 13]]; let a = pts[0], b = pts[pts.length - 1];
  for (let i = 0; i < pts.length - 1; i++) if (d >= pts[i][0] && d <= pts[i + 1][0]) { a = pts[i]; b = pts[i + 1]; break; }
  const men = Math.round(a[1] + (b[1] - a[1]) * (d - a[0]) / Math.max(1, b[0] - a[0])), lv = Math.min(11, 1 + Math.floor(d / 9));
  return { men, strength: Math.min(12, men) * (10 + 2 * (lv - 1)) }; };
const BASES = (() => { const m = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html'), 'utf8').match(/var CT_BASES_BAKED = (\{[^\n]*\});/); const b = m ? JSON.parse(m[1]) : {}; delete b.Custom; return b; })();
const HOUSES = Object.keys(BASES).map(id => ({ id, power: 1, seats: [id], x: BASES[id].x, y: BASES[id].y, neutral: false, rel: {} }));
function crisisRun(code, company) { const rec = CE.make(code); let warn = null, live = null;
  for (let d = 1; d <= 120; d++) { const c = company(d), f = { day: d, strength: c.strength, men: c.men, difficulty: 'seen', houses: HOUSES, towns: Object.keys(BASES), say: (k, id) => String(id || '') };
    CE.step(rec, f, CD, CN).forEach(e => { if (e.kind === 'warning' && warn == null) warn = d; if (e.kind === 'intro' && live == null) live = d; }); }
  return { warn, live }; }
{
  const runs = Array.from({ length: 40 }, (_, i) => crisisRun('L' + (i * 7919 + 1013).toString(36).toUpperCase(), careful));
  const w = runs.map(r => r.warn), l = runs.map(r => r.live);
  ok('F4 THE CRISIS COMES BY ITSELF AT OUR PACE: forty careful companies warned on day ' + Math.min(...w) + ' to ' + Math.max(...w) + ' (the band ' + CV.warn_day.join(' to ') + '), the war live on day ' + Math.min(...l) + ' to ' + Math.max(...l) + ' (by 55: the stretch he ran dry in)',
    w.every(d => d != null && d >= CV.warn_day[0] && d <= CV.warn_day[1]) && l.every(d => d != null && d <= 55) && CV.warn_day[1] <= 40, 'warned ' + w.join(',') + ' / live ' + l.join(','));
  const weak = crisisRun('WEAK1', () => ({ men: 9, strength: 150 }));
  ok('F4 NOT FOR A WEAK COMPANY: under the strength floor nothing is said in 120 days', weak.warn == null && weak.live == null);
}
/* ---------------- F5 THE LATE GOALS ---------------- */
{
  const late = ['the-next-boss', 'named-set', 'a-legend', 'end-the-war', 'win-twelve', 'the-gift', 'bank-5000', 'invincible'];
  const rows = late.map(id => AMB.goals.find(g => g.id === id)), GS = fs.readFileSync(path.join(ROOT, 'slices/bohemia_company_goals.js'), 'utf8');
  const facts = { bosses: 1, named_kinds: 1, legendary: 1, crisis_won: 1, crisis_live: 1, biggest_win: 1, talent: 1 };
  const bad = rows.map((r, i) => !r ? late[i] + ' missing' : (!r.goal || !r.says || !r.kept || !r.quote_source || /—/.test(r.says + r.kept + r.goal)) ? r.id + ' words' : (facts[r.fact] && !new RegExp('f\\.' + r.fact + ' =').test(GS)) ? r.id + ' fact ' + r.fact + ' unset' : null).filter(Boolean);
  ok('F5 GOALS THAT POINT AT THE NEXT BIG THING: ' + rows.filter(Boolean).map(r => r.goal).join(', ') + ' (Battle Brothers\' late ambitions in our words, each its fact on the map, each its wiki line)', !bad.length, bad.join(' | '));
}
/* ---------------- F6 THE HUNT ---------------- */
{
  const H = RR.hunt || {}, T = H.by_tier || {}, N = H.by_name || {}, SS = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8');
  ok('F6 THE HUNT HAS A ROAD: a fortress x' + T.fortress + ', a town x' + T.town + ', a camp x' + T.camp + '; the name up to x' + N.most + ' at ' + N.at + '; the hall reads it',
    T.fortress > T.town && T.town > T.camp && N.most > 1 && N.at > 0 && /function rareHunt\(/.test(SS) && /c \* rareHunt\(\)\.mult/.test(SS));
}
if (process.env.LATE_FILES || PLANT) done();

/* ---------------- THE REAL PAGE ---------------- */
(async () => {
  const curve = require(path.join(ROOT, 'tools/bohemia_endgame_one_the_money_curve.js'));
  let r = null;
  try { r = await curve.run({ days: [5, 12, 20, 30, 40, 52, 70, 100] }); } catch (e) { ok('P1 the money curve reads the live board', false, String(e && e.message || e)); }
  if (r && r.sum) {
    const c = r.sum.cash, t52 = r.table.find(t => t.day === 52) || {};
    ok('P1 THE MONEY BAND: a careful company holds ' + c[52] + ' at day 52 (band ' + BAND.d52.join(' to ') + ') and ' + c[100] + ' at day 100 (band ' + BAND.d100.join(' to ') + '); his day-52 p75 job ' + t52.paid_p75 + ' (ceiling ' + JP.most.value + '); a day around 52: ' + JSON.stringify(r.sum.a_day_around_52),
      c[52] >= BAND.d52[0] && c[52] <= BAND.d52[1] && c[100] >= BAND.d100[0] && c[100] <= BAND.d100[1] && t52.paid_p75 <= JP.most.value && !r.table.some(t => t.jobs < 5),
      JSON.stringify(c) + ' ' + r.table.map(t => t.day + ':' + t.paid_p75).join(' '));
  } else ok('P1 THE MONEY BAND', false, r && r.error);

  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  let d;
  try { d = await drive.open({ profile: 'phone_portrait', fog: false, engage: false, keepCards: true }); }
  catch (e) { ok('the demo boots', false, String(e.message).slice(0, 200)); return done(); }
  const fr = d.fr, errs = [];
  d.page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    await fr.waitForFunction(() => window.BohemiaCrisis && BohemiaCrisis.ready() && window.BohemiaAmbitions && BohemiaAmbitions.ready() && window.BohemiaCompanyGoals && window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown, null, { timeout: 180000 });
    /* ---- P2 the crisis on its own: a company like the careful one, walked on by the map's own tick ---- */
    await fr.evaluate(() => {
      const H = []; for (let i = 0; i < 8; i++) H.push({ name: 'LATE ' + (i + 1), background: 'sellsword', level: 5 });
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H)); (LOOP.start.company || []).forEach(m => { m.level = 5; }); });
    await d.page.waitForTimeout(3000);   /* the company's strength is re-read from the hires before the clock walks (the crisis's floor reads it) */
    const p2 = await fr.evaluate(() => {
      const out = { warn: null, live: null, strength: Math.round(partyRosterStrength()), said: [] };
      for (let dd = 20; dd <= 60; dd++) { DAY.day = dd; try { BohemiaCrisis.tick(); } catch (e) {}
        const s = BohemiaCrisis.status() || {}; if (out.warn == null && s.phase && s.phase !== 'calm') out.warn = dd; if (out.live == null && s.phase === 'live') { out.live = dd; out.name = s.name; } }
      out.said = (window.__CRISIS_LOG || []).slice(0, 3).map(x => String(x.line || x.txt || x.say || JSON.stringify(x)).slice(0, 80));
      return out; });
    const CW = PM.crisis.value.warn_day;
    ok('P2 THE CRISIS ON ITS OWN: a company of ' + p2.strength + ' strength hears it on day ' + p2.warn + ' (band ' + CW.join(' to ') + ', +5 on NEW HERE) and ' + (p2.name || 'the war') + ' is live on day ' + p2.live + ' (by 55)',
      p2.warn != null && p2.warn >= CW[0] && p2.warn <= CW[1] + 5 && p2.live != null && p2.live <= 55, JSON.stringify(p2));
    /* ---- P3 the list does not end ---- */
    const p3 = await fr.evaluate(() => {
      DAY.day = 52; const A = BohemiaAmbitions, early = ['allied-town', 'razed-own', 'roster-12', 'more-jobs', 'beast-packs', 'a-follower', 'every-town', 'make-nobles-aware', 'roster-20', 'raid-caravans', 'eight-places', 'bank-1000', 'named-piece', 'glorious'];
      let camp = ''; try { camp = String(BohemiaTownClock.campaign()); } catch (e) {}
      localStorage.setItem('bohemia.ambitions.v1', JSON.stringify({ camp, held: null, base: {}, done: early, passed: [], dropped: null, wait: 0, at: null }));
      try { const s = BohemiaRenown.score(); BohemiaRenown.add(2832 - s, 'gate', 'late-gate-' + Math.random()); } catch (e) {}
      const f = BohemiaCompanyGoals.facts(); f.purse = 1200;
      return { offer: A.offer(f).map(o => o.id), facts: { bosses: f.bosses, champions: f.champions, named_kinds: f.named_kinds, legendary: f.legendary, crisis_live: f.crisis_live, talent: f.talent, biggest_win: f.biggest_win } }; });
    const lateIds = ['the-next-boss', 'named-set', 'a-legend', 'end-the-war', 'win-twelve', 'the-gift', 'bank-5000', 'invincible'];
    ok('P3 THE LIST DOES NOT END: with the fourteen early goals kept, day 52 offers ' + p3.offer.join(', ') + ' (the late facts on the map: ' + JSON.stringify(p3.facts) + ')',
      p3.offer.length >= 2 && p3.offer.every(id => lateIds.indexOf(id) >= 0) && Object.values(p3.facts).every(v => typeof v === 'number'), JSON.stringify(p3));
    /* ---- P4 the hunt at a fortress's hall ---- */
    await fr.evaluate(() => { const bs = ctBases(), n = Object.keys(bs).find(k => mapTierOf(k) === 'fortress') || Object.keys(bs)[0]; city.x = bs[n].x; city.y = bs[n].y; loopOpenTown({ name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) });
      try { const s = BohemiaRenown.score(); BohemiaRenown.add(4000 - s, 'gate', 'late-gate-legend-' + Math.random()); } catch (e) {} });
    let sf = null;
    for (let k = 0; k < 60 && !sf; k++) { await d.page.waitForTimeout(400);
      for (const x of d.page.frames().filter(x => /SETTLEMENT_SCREEN/.test(x.url()))) if (await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!BohemiaSettlement.state.place && BohemiaSettlement.rareOn(); } catch (e) { return false; } }).catch(() => false)) { sf = x; break; } }
    if (!sf) ok('P4 a fortress\'s hall through the map\'s door', false);
    else {
      const p4 = await sf.evaluate(() => ({ tier: BohemiaSettlement.state.place.tier, chance: BohemiaSettlement.rareChance(), hunt: BohemiaSettlement.rareHunt() }));
      p4.table = (() => { try { return J('records/target/bb/ours.json').rare_at_the_post.value.chance_per_slot; } catch (e) { return RR.chance_per_slot; } })();
      /* a fortress when the map has one standing at this day (the big houses' seats are fortresses by the act's thirds), else the town it opened:
         either way the hall's chance is the table's x that tier's own x the name at its most */
      const TT = RR.hunt.by_tier[p4.tier];
      ok('P4 THE HUNT: the ' + p4.tier + '\'s hall at THE LEGEND deals a rare man ' + Math.round(p4.chance * 1000) / 10 + ' in 100 a slot (the table\'s ' + Math.round(p4.table * 1000) / 10 + ' x' + p4.hunt.tier + ' the place x' + p4.hunt.name + ' the name; a fortress x' + RR.hunt.by_tier.fortress + ')',
        TT != null && p4.hunt.tier === TT && p4.hunt.name === RR.hunt.by_name.most && Math.abs(p4.chance - Math.min(1, p4.table * TT * RR.hunt.by_name.most)) < 1e-6, JSON.stringify(p4));
    }
    ok('nothing threw', !errs.length, errs.slice(0, 3).join(' | '));
  } catch (e) { ok('the late game ran', false, String(e && e.stack || e).slice(0, 400)); }
  await d.close();
  done();
})();
