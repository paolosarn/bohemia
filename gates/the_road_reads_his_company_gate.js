#!/usr/bin/env node
/* THE ROAD READS HIS COMPANY (WORLD 20, 12/2/26; rule 502's road side; WORLD 16 and 18's NEXT 'the road's events for a strong company').
   Paolo 11/30 (rule 502): 'It seems like you don't give a fuck about my company's power level every time.' Before: the road director
   (slices/bohemia_road_events.js) picked by ground, hour, flags and what he carries, never by how strong his company is; Battle Brothers'
   weaker party avoids a stronger one and the map SHOWS it leaving (bb_all/0626 L528). Now a row may ask needs.company {stands: N}: his
   company read by the one line every fight door reads (partyMath('roaming') -> engine/bohemia_band_stands.js line.stands; recruits 1.3,
   five level 5 men 4.5, twelve level 10 men 12.5), and fx.scatter puts the band that saw him walking off the road on the glass
   (slices/bohemia_map_traffic.js leave). Record: records/BOHEMIA_WORLD_TWENTY_THE_ROAD_READS_HIS_COMPANY_12_2_26.md.

   THE FILES (no browser):
     C1 the four rows (lane WORLD 20): each asks needs.company.stands, a person, a line of 60 letters or more, two answers, a way to say
        no that costs nothing or a fight; no Spanish (from 11/10 no new Spanglish line), no number of batteries typed (ECONOMY's table);
        every {word} one the needs give; at least two put the band walking off (fx.scatter)
     C2 one seam: the road's module asks n.company through ctxOf and hands fx.scatter to the road's more (slices/bohemia_road_more.js),
        which reads the line from partyMath and types no line of its own; the band is the roads' own life (BohemiaTraffic.leave)
   THE REAL PAGE (the demo, a phone upright, no fog, day 20):
     C3 A NEW CREW (the recruits the demo starts with): its line is under three men; none of the four is ever the director's pick in
        80 picks of the real director (its own step, chance one a block, each card closed)
     P1 PLANTED: the four's needs.company taken out in memory: 200 picks meet them (C3's reader sees it)
     C4 TWELVE KILLERS OF LEVEL 10 (the crew screen's own keeping, banks/BOHEMIA_WORLD_TWENTY_TWELVE_KILLERS_L10_12_2_26.json): the line
        over eight; every one of the four is the road's to pick (the seam's own read), and in 200 picks the director meets at least one
     C5 THE TOLL STEPS ASIDE, fired: the man's face and two answers, 'twelve' in his mouth; a real tap on 'Let them go.': the card gone,
        no fight, the batteries as they were, four men walking away from his crew on the glass beat after beat, gone within six seconds
     C6 nothing threw
   node gates/the_road_reads_his_company_gate.js        COMPANY_FILES=1 the files only. About 3 minutes. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 600) + ']' : '')); };
const done = () => { console.log('\nTHE ROAD READS HIS COMPANY: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const rd = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const FOUR = ['ev_the_toll_steps_aside', 'ev_the_kid_who_wants_in', 'ev_the_pit_fighter', 'ev_the_bend_clears'];
{
  const EV = JSON.parse(rd('records/target/BOHEMIA_ROAD_EVENTS.json')).events, rows = EV.filter(e => e.lane === 'WORLD 20');
  const SPANISH = /\b(jefe|s[ií]|claro|amigo|mira|bueno|gracias|v[aá]monos|hermano|vato|pues|oye|ese|mijo|cabr[oó]n|pinche|qu[eé])\b|[¿¡ñáéíóú]/i;
  const words = (t) => (String(t).match(/\{([a-z_]+)/g) || []).map(w => w.slice(1));
  const given = ['company_men', 'town'];
  const bad = [];
  rows.forEach(e => {
    const n = e.needs || {}, all = [e.says].concat((e.opts || []).map(o => o.t)).concat((e.opts || []).map(o => JSON.stringify(o.fx || {})));
    const free = (e.opts || []).some(o => { const f = o.fx || {}; return !!f.fight || Object.keys(f).every(k => ['say', 'scatter', 'mood'].indexOf(k) >= 0); });
    const why = [];
    if (!(n.company && n.company.stands > 0)) why.push('no company need');
    if (!(e.who && e.who.name && e.who.look && e.who.from)) why.push('no person');
    if (String(e.says).length < 60) why.push('a short line');
    if (!((e.opts || []).length >= 2 && (e.opts || []).length <= 3)) why.push('answers ' + (e.opts || []).length);
    if (!free) why.push('no free no and no fight');
    if (all.some(t => SPANISH.test(t))) why.push('Spanish');
    if (all.some(t => /"bats"\s*:/.test(t))) why.push('a battery number');
    if (all.some(t => words(t).some(w => given.indexOf(w) < 0))) why.push('a word the needs do not give');
    if (why.length) bad.push(e.id + ': ' + why.join(', '));
  });
  const scat = rows.filter(e => (e.opts || []).some(o => o.fx && o.fx.scatter && o.fx.scatter.n > 0)).length;
  ok('C1 the four rows (' + rows.map(e => e.id.replace(/^ev_/, '') + ' ' + e.needs.company.stands).join(', ') + '): whole, a way to say no, no Spanish, no battery typed; ' + scat + ' put the band walking off',
    rows.length === 4 && FOUR.every(id => rows.some(e => e.id === id)) && !bad.length && scat >= 2 && new Set(EV.map(e => e.id)).size === EV.length, bad.join(' | ') || null);
  const REv = rd('slices/bohemia_road_events.js'), RM = rd('slices/bohemia_road_more.js'), TR = rd('slices/bohemia_map_traffic.js');
  const seam = [/n\.deed \|\| n\.company\) && !ctxOf\(n, s\)\) return false;/.test(REv), /n\.deed \|\| n\.company\) \{ var X = null;/.test(REv), /fx\.boss \|\| fx\.scatter\) && root\.BohemiaRoadMore/.test(REv),
    /function lineNow\(\) \{ try \{ var pm = partyMath\('roaming'/.test(RM), /if \(n\.company\) \{ var Lc = lineNow\(\)/.test(RM), /BohemiaTraffic\.leave\(/.test(RM), /TR\.leave = leave/.test(TR), /function leavingDraw\(ox, oy\)/.test(TR)];
  const typed = /stands\s*[<>]=?\s*\d/.test(RM.slice(RM.indexOf('if (n.company)'), RM.indexOf('if (n.company)') + 600));
  ok('C2 one seam: the road asks n.company and hands fx.scatter on (' + seam.slice(0, 3).join('/') + '), the road\'s more reads the one line (' + seam.slice(3, 6).join('/') + ', no line typed: ' + !typed + '), the band is the roads\' own life (' + seam.slice(6).join('/') + ')',
    seam.every(Boolean) && !typed);
}
if (process.env.COMPANY_FILES) done();
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
(async () => {
  let d; const errs = [];
  try { d = await drive.open({ keepCards: true, engage: true, fog: false }); }
  catch (e) { ok('the demo boots [' + String(e.message).slice(0, 120) + ']', false); return done(); }
  const fr = d.fr, page = d.page; page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const sleep = (ms) => page.waitForTimeout(ms);
  /* the real director, 80 picks: its own step, chance one a block, the gap as it is, each card closed unanswered, the road's memory
     wiped between picks (no row waits out its three days, so each pick is from the whole road as it stands for this company) */
  const PICKS = (n) => fr.evaluate((n) => {
    window.__ROADEV_ON = true; window.__ROADEV_CHANCE = 1; var met = [], guard = 0;
    while (met.length < n && guard++ < n * 40) {
      var was = (window.__ROADEV_MET || []).length;
      if (guard % 30 === 1) try { localStorage.removeItem('bohemia.roadevents.v1'); } catch (e) {}   /* a fresh road each pick: nothing 'seen', so the pool is the whole road's every time */
      try { BohemiaRoadEvents.step(); } catch (e) {}
      var now = window.__ROADEV_MET || []; if (now.length > was) met.push(now[now.length - 1]);
      try { if (BohemiaRoadEvents.up()) BohemiaRoadEvents.close(false); } catch (e) {}
      try { if (window.BohemiaRoadEvents && BohemiaRoadEvents.fighting && BohemiaRoadEvents.fighting()) break; } catch (e) {}
    }
    window.__ROADEV_CHANCE = null; return met; }, n);
  try {
    await fr.waitForFunction(() => window.BohemiaRoadEvents && BohemiaRoadEvents.ready() && window.BohemiaRoadMore && window.BohemiaTraffic && typeof partyMath === 'function' && window.PARTY_MATH && PARTY_MATH.loaded, null, { timeout: 300000 });
    await fr.evaluate(drive.offTheTown).catch(() => null);
    await fr.evaluate(() => { T.day = 20; if (typeof DAY !== 'undefined' && DAY) DAY.day = 20; window.__COMPANY_STRENGTH = null; try { travelStop(); } catch (e) {} });
    const left = await fr.evaluate(() => BohemiaRoadEvents.status().firstMinuteLeftMs); if (left > 0) await sleep(left + 500);
    /* C3 the recruits */
    const L0 = await fr.evaluate(() => BohemiaRoadMore.line());
    const m0 = await PICKS(80), hit0 = m0.filter(id => FOUR.indexOf(id) >= 0);
    ok('C3 A NEW CREW: the line ' + (L0 && L0.stands) + ' men; ' + m0.length + ' picks of the real director, the four met ' + hit0.length + ' times', !!L0 && L0.stands < 3 && m0.length >= 60 && hit0.length === 0, [...new Set(m0)].slice(0, 12).join(','));
    /* P1 planted: the four without their need */
    const keep = await fr.evaluate((F) => { var E = BohemiaRoadEvents.data().events.events, k = {}; E.forEach(function (e) { if (F.indexOf(e.id) >= 0) { k[e.id] = e.needs; e.needs = { min_day: 1 }; } }); return k; }, FOUR);
    const mp = await PICKS(200), hitP = mp.filter(id => FOUR.indexOf(id) >= 0);
    await fr.evaluate((k) => { BohemiaRoadEvents.data().events.events.forEach(function (e) { if (k[e.id]) e.needs = k[e.id]; }); }, keep);
    ok('P1 PLANTED: the four without their need: ' + mp.length + ' picks meet them ' + hitP.length + ' times (C3\'s reader sees it)', hitP.length >= 1, [...new Set(hitP)].join(','));
    /* C4 twelve killers */
    const co = JSON.parse(rd('banks/BOHEMIA_WORLD_TWENTY_TWELVE_KILLERS_L10_12_2_26.json'));
    await page.evaluate((co) => { localStorage.setItem('bohemia.company.v1', JSON.stringify(co)); localStorage.removeItem('bohemia.company.line.v1'); localStorage.setItem('bohemia.hired.v1', '[]'); }, co);
    await fr.evaluate(() => { window.__COMPANY_STRENGTH = null; });
    const L1 = await fr.evaluate(() => BohemiaRoadMore.line()), ctx = await fr.evaluate((F) => F.map(function (id) { var e = BohemiaRoadEvents.data().events.events.filter(function (x) { return x.id === id; })[0]; return !!(e && BohemiaRoadMore.ctx(e.needs)); }), FOUR);
    const m1 = await PICKS(200), hit1 = m1.filter(id => FOUR.indexOf(id) >= 0);
    ok('C4 TWELVE KILLERS OF LEVEL 10: the line ' + (L1 && L1.stands) + ' men; the four the road\'s to pick ' + ctx.filter(Boolean).length + ' of 4; in ' + m1.length + ' picks the director met them ' + hit1.length + ' times (' + [...new Set(hit1)].join(', ') + ')',
      !!L1 && L1.stands >= 8 && ctx.every(Boolean) && hit1.length >= 1);
    /* C5 the toll steps aside, a real tap */
    const b0 = await fr.evaluate(() => loopBats());
    await fr.evaluate(() => { window.__ROADEV_ON = true; BohemiaRoadEvents.fire('ev_the_toll_steps_aside'); });
    await sleep(900);
    const card = await fr.evaluate(() => { var el = document.getElementById('roadcard'); return el ? { text: (el.querySelector('.rctext') || {}).textContent || '', opts: [...el.querySelectorAll('button[data-road]')].map(b => b.textContent), face: !!el.querySelector('.rcface') } : null; });
    const bb = await fr.evaluate(() => { var b = document.querySelector('#roadcard button[data-road="0"]'); if (!b) return null; var r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
    const fb = await (await fr.frameElement()).boundingBox(), iw = await fr.evaluate(() => innerWidth), k = fb.width / (iw || fb.width);
    if (bb) await page.touchscreen.tap(fb.x + bb.x * k, fb.y + bb.y * k);
    const seen = []; const t0 = Date.now();
    for (let i = 0; i < 30; i++) { await sleep(250); const s = await fr.evaluate(() => { var B = BohemiaTraffic.leaving; return { on: !!B, drew: B ? B.drew : null, seen: B ? B.seen : null, card: !!document.getElementById('roadcard'), fight: !!(window.parent && window.parent.CITYFIGHT) }; }); seen.push(s); if (!s.on && i > 4) break; }
    const b1 = await fr.evaluate(() => loopBats()), gone = Date.now() - t0;
    const walked = seen.filter(s => s.on && s.seen >= 3).length, drawnMax = Math.max(0, ...seen.map(s => s.drew || 0));
    ok('C5 THE TOLL STEPS ASIDE: the card (' + (card ? card.opts.join(' / ') + (card.face ? ', a face' : ', no face') : 'none') + ') says "' + (card ? card.text.slice(0, 80) : '') + '"; a real tap on \'Let them go.\': the card ' + (seen[0] && !seen[0].card ? 'gone' : 'up') + ', ' + walked + ' reads with men walking off (drawn ' + drawnMax + ' times), gone after ' + gone + ' ms; batteries ' + b0 + ' -> ' + b1,
      !!card && card.opts.length === 2 && card.face && /twelve/.test(card.text) && !!bb && seen[0] && !seen[0].card && walked >= 3 && drawnMax >= 3 && !seen[seen.length - 1].on && gone < 8000 && b0 === b1 && !seen.some(s => s.fight));
    ok('C6 nothing threw (' + errs.length + ')' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ') : ''), errs.length === 0);
  } catch (e) { ok('the run [' + String(e && e.message || e).slice(0, 200) + ']', false); }
  try { await d.close(); } catch (e) {}
  done();
})();
