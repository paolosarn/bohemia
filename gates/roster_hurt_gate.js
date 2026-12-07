/* THE ROSTER SHOWS THE HURT GATE (RUN TWO, row [the roster shows the hurt], 10/10/26).
   Strike a man down in the real fight, read him on the roster: the fight (on auto, in a host frame)
   ends with BOHEMIA_FIGHT_OVER carrying down, laidUpDays and the injury (COMBAT [struck down]); the
   roster takes him out of the line into LAID UP, his card shows the days left, the permanent mark
   (the wiki's injury, injuries.json), PEOPLE's one pain line (engine/bohemia_long_injury.js painLine)
   and the clinic's price; dragging him into the line is refused; the clock heals him a day at a time
   (healDay) and at zero he stands in the line again with the mark still on him; a dead man leaves.
   Shots: slices/vote/RUN2_THE_HURT_BEFORE_10_10.png and _AFTER_. Run: node gates/roster_hurt_gate.js
   *** RE-AIMED 10/26 (CAMP [struck down, he still fights], rule 234, Paolo 10/26: 'they're still active. I don't know why you
   have it so they can't participate in combat anymore, that's why I restarted hella runs'): the bench this gate proved was the
   coordinator's reading of the 9/27 law, struck. NOW: he STAYS in the line and in the company the next fight gets; his card says
   STRUCK DOWN with the fresh wound's days and today's share of its penalty (engine/bohemia_long_injury.js freshNow), the mark
   for good, PEOPLE's pain line and the clinic; the clock counts the wound down and at zero the mark stays. Nothing refuses
   him the line. ***
   *** RE-AIMED 12/7 (UI THIRTEEN, VAMILY rule 582, Paolo 12/7: 'Why is this hurt shit so fucking large, why does it take any UI...
   no one gives a fuck'): the HURT, STILL FIGHTING card this gate read is gone. NOW his wound is a mark on the end of his HITPOINTS
   bar with its days left, each scar a mark, one tap its one line (BohemiaInjuryCard.marks/line); no panel and no clinic line on the
   crew screen (the clinic's own card is the town's). Every fact this gate proved is read off the marks instead. *** */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { proofShot } = require(path.join(__dirname, '..', 'tools', 'bohemia_proof_shot.js'));   /* PLUMBER 8 11/10: a gate run changes nothing git tracks (PROOF SHOTS STAY PUT); BOHEMIA_SHOOT=1 or --shoot writes the tracked picture on purpose */
const ROOT = path.dirname(__dirname), PORT = 8866;
const LI = require(path.join(ROOT, 'engine/bohemia_long_injury.js'));
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp' };
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const HOST = '<!doctype html><meta charset=utf-8><body style="margin:0"><iframe id=f src="/slices/BOHEMIA_FIGHT.html" style="width:390px;height:844px;border:0"></iframe>'
  + '<script>window.__over=null;addEventListener("message",function(e){if(e.data&&e.data.type==="BOHEMIA_FIGHT_OVER")window.__over=e.data;});</script>';
const srv = http.createServer((rq, rs) => {
  const u = decodeURIComponent(rq.url.split('?')[0]);
  if (u.startsWith('/__host')) { rs.setHeader('content-type', 'text/html'); return rs.end(HOST); }
  const f = path.join(ROOT, u.replace(/^\/+/, ''));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
  rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs);
});
(async () => {
  await new Promise(r => srv.listen(PORT, '127.0.0.1', r));
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  const errs = [];
  await ctx.addInitScript(() => { if (/BOHEMIA_FIGHT/.test(location.pathname)) window.FIGHT_OPTS = { seed: Number(localStorage.getItem('__seed') || 1), speed: 60, auto: true }; });
  /* 1. FIGHTS UNTIL ONE OF HIS IS STRUCK DOWN AND LIVES */
  let over = null, hurt = null;
  for (let seed = 1; seed <= 12 && !hurt; seed++) {
    const h = await ctx.newPage(); h.on('pageerror', e => errs.push('fight: ' + e.message));
    await h.goto('http://127.0.0.1:' + PORT + '/__host' + seed + '.html');
    await h.evaluate(s => { localStorage.setItem('__seed', s); localStorage.removeItem('bohemia.climb.v1'); localStorage.setItem('bohemia.formation.v1', 'null'); localStorage.setItem('bohemia.hired.v1', '[]'); }, seed);
    await h.reload();
    await h.waitForFunction(() => window.__over, null, { timeout: 240000 });
    over = await h.evaluate(() => window.__over); await h.close();
    hurt = over.crew.find(c => c.down && !c.main && c.injury);
    if (hurt) console.log('     seed ' + seed + ': ' + hurt.name + ' down, ' + hurt.laidUpDays + ' days, ' + hurt.injury.name);
  }
  /* the days are the fight's own roll over ours.json's range (6 to 8 of our days since rule 264(h)), never typed here */
  ok('the fight strikes one of his down and says so (down, ' + LI.LAID_UP_DAYS_MIN + ' to ' + LI.LAID_UP_DAYS_MAX + ' days, the injury)', !!hurt && hurt.laidUpDays >= LI.LAID_UP_DAYS_MIN && hurt.laidUpDays <= LI.LAID_UP_DAYS_MAX, hurt && hurt.name + ' ' + hurt.laidUpDays);
  if (!hurt) { await b.close(); srv.close(); console.log('\nTHE ROSTER SHOWS THE HURT GATE: ' + pass + ' ok, ' + (fail) + ' failed'); process.exit(1); }
  /* 2. THE ROSTER */
  const p = await ctx.newPage(); p.on('pageerror', e => errs.push('roster: ' + e.message));
  await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_ROSTER_SCREEN.html');
  await p.waitForFunction(() => window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready, null, { timeout: 30000 });
  await p.waitForTimeout(600);
  await p.evaluate(n => { const s = BohemiaRosterScreen.state; s.sel = s.crew.findIndex(m => m.name === n); BohemiaRosterScreen.open({}); }, hurt.name);
  await p.screenshot({ path: proofShot(path.join(ROOT, 'slices/vote/RUN2_THE_HURT_BEFORE_10_10.png')) });
  await p.evaluate(o => window.postMessage(o, '*'), over); await p.waitForTimeout(400);
  const r = await p.evaluate(n => { const s = BohemiaRosterScreen.state, i = s.crew.findIndex(m => m.name === n), c = document.getElementById('card');
    return { i, inLine: s.front.concat(s.back).indexOf(i) >= 0, strip: !!document.querySelector('#hurt .cell[data-hurt="' + i + '"]'), sel: s.crew[s.sel].name,
      marks: [...c.querySelectorAll('[data-stat="hp"] .injmarks .injmark, [data-raise="hp"] .injmarks .injmark')].map(k => ({ kind: k.dataset.kind, id: k.dataset.id, days: k.dataset.days == null ? null : +k.dataset.days, say: k.dataset.say, pen: JSON.parse(k.dataset.pen || '[]') })),
      panel: !!c.querySelector('.hurtbox, .injc'), clinic: /clinic/i.test(c.textContent),
      pain: (c.querySelector('.pain') || {}).textContent || '', inCo: BohemiaRosterScreen.company().some(x => x.name === n) }; }, hurt.name);
  ok('*** he STAYS in the line (rule 234: never laid up), no strip holds him, and the card opens on him ***', r.inLine && !r.strip && r.sel === hurt.name);
  /* INJURY 11/3 (rule 304, the card redone clean): one short head, the days on the card's own clock, the mark a scar */
  const wm = r.marks.find(k => k.kind === 'wound'), sm = r.marks.find(k => k.kind === 'scar' && k.id === hurt.injury.id);
  ok('  his HITPOINTS bar: the fresh wound\'s mark with its days left, and no injury panel (rule 582)', !!wm && wm.days === hurt.laidUpDays && !r.panel, JSON.stringify(wm) + ' / panel ' + r.panel);
  const fw = LI.freshNow(hurt.injury.id, hurt.laidUpDays, hurt.laidUpDays);
  ok('  today\'s fresh wound, the mark\'s own temporary injury, said by name in its one line with what it costs now (rules 234(d), 582)', fw ? !!wm && wm.say.toLowerCase().indexOf(fw.name.toLowerCase()) === 0 && wm.pen.length >= Object.keys(fw.effects).length : true, wm ? wm.say + ' / ' + wm.pen.join(',') : 'none');
  ok('  the mark is a scar for life by the wiki\'s name, its line no penalty (rule 304(b))', !!sm && /a scar for life\.$/.test(sm.say) && sm.say.toLowerCase().indexOf(hurt.injury.name.toLowerCase()) === 0, sm ? sm.say : JSON.stringify(r.marks));
  ok('  the one pain line is PEOPLE\'s, from that injury', r.pain.indexOf(LI.painLine(hurt.injury.id)) >= 0, r.pain.slice(0, 60));
  ok('  no clinic line on the crew screen (rule 582(b): the clinic\'s card is the town\'s)', !r.clinic);
  ok('*** and the next fight GETS him (the company the fight is handed) ***', r.inCo);
  const ref = await p.evaluate(() => ({ post: (window.__rosterLog || []).filter(x => x.act === 'refused').length, hand: (JSON.parse(localStorage.getItem('bohemia.company.line.v1') || '{}').bench || []).length }));
  ok('nothing refuses him and nobody waits on a bench', ref.post === 0 && ref.hand === 0, 'refused ' + ref.post + ', bench ' + ref.hand);
  await p.screenshot({ path: proofShot(path.join(ROOT, 'slices/vote/RUN2_THE_HURT_AFTER_10_10.png')) });
  /* the clock heals him */
  await p.evaluate(() => window.postMessage({ type: 'BOHEMIA_DAY', days: 1 }, '*')); await p.waitForTimeout(200);
  const d1 = await p.evaluate(() => { const k = document.querySelector('#card .injmarks .injmark[data-kind="wound"]'); return { days: k ? +k.dataset.days : null }; });
  ok('a day on the clock takes a day off the wound', d1.days === hurt.laidUpDays - 1, JSON.stringify(d1));
  const kept = await p.evaluate(n => { BohemiaRosterScreen.open({}); const m = BohemiaRosterScreen.state.crew.find(x => x.name === n); return m.hurt.days; }, hurt.name);
  ok('  and it keeps when the screen opens again', kept === hurt.laidUpDays - 1);
  await p.evaluate(n => BohemiaRosterScreen.dayPassed(n), hurt.laidUpDays);
  const back = await p.evaluate(i => { const s = BohemiaRosterScreen.state; BohemiaRosterScreen.open({ select: s.crew[i].name }); const ks = [...document.querySelectorAll('#card .injmarks .injmark')]; return { inLine: s.front.concat(s.back).indexOf(i) >= 0, wound: ks.some(k => k.dataset.kind === 'wound'), scars: ks.filter(k => k.dataset.kind === 'scar').map(k => k.dataset.id) }; }, r.i);
  ok('at zero the wound has closed, he is still in the line, and the mark never clears', back.inLine && !back.wound && back.scars.indexOf(hurt.injury.id) >= 0, JSON.stringify(back));
  /* a dead man leaves */
  const dead = await p.evaluate(() => { const s = BohemiaRosterScreen.state, m = s.crew.find(x => !x.main && !x.mark && !x.dead) || s.crew.find(x => !x.main && !x.dead); BohemiaRosterScreen.afterFight([{ name: m.name, dead: true, xpGained: 0 }]);
    const i = s.crew.indexOf(m); return { inLine: s.front.concat(s.back).indexOf(i) >= 0, inCo: BohemiaRosterScreen.company().some(x => x.name === m.name), name: m.name }; });
  ok('a man killed in the fight leaves the line and the company', !dead.inLine && !dead.inCo, dead.name);
  ok('nothing threw', errs.length === 0, errs.slice(0, 2).join(' | '));
  await b.close(); srv.close();
  console.log('\nTHE ROSTER SHOWS THE HURT GATE: ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
