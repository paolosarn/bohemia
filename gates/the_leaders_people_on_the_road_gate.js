#!/usr/bin/env node
/* THE LEADERS' PEOPLE ON THE ROAD (WORLD 27, 12/6/26; VAMILY rule 527(a)(b)(e), 499(h), 495(b)). Paolo 12/6: 'I wanna see them really
   interact with each other more, like the leaders of settlements interacting with each other'. 527(a): their envoys and caravans walk the
   map between them, and he can meet them on the road. BEFORE: FACTIONS TWO's web (BUILD 12/6h) sent a caravan, an envoy or a patrol with
   every act (BohemiaLeadersLive.parties()) and nothing drew them or met them. Module slices/bohemia_envoys.js; data
   records/target/BOHEMIA_ENVOYS.json. Record: records/BOHEMIA_WORLD_TWENTY_SEVEN_THE_LEADERS_PEOPLE_ON_THE_ROAD_12_6_26.md.
     E1 ONE THING, ONE PLACE: the module types no felt number (men and loot are the data's), asks the web for its parties (never makes its
        own), draws with the map's own party drawer, meets through the road's one card, a web patrol through the posts' meet; the page
        asks in one line each (draw, tap, step); the words draft and whole
   THE REAL PAGE (the demo, a phone upright, no fog, the web's own days):
     E2 ON THE ROAD: over eight days the web has people on the road most days; each stands on its own route between its two towns'
        doors, and a day later it is nearer where it is going
     E3 SEEN AND READ: one out on the road is drawn (two of the gang under its flag) and a tap reads its plate (whose, what, to whom, why)
     E4 MEET AN ENVOY OR A CONVOY: the gang's face, three ways (let them pass, ask the news, rob them); ASK THE NEWS is a post on his phone
        with what the leaders did, no fight
     E5 ROB THEM: a fight through the one door with its men, and the town it came from hears it (attack_them)
     E6 A WEB PATROL meets him the way every gang's patrol does (the posts' card, his standing)
     E7 GO AFTER ONE: the first tap reads it, the second sets his walk after it
     P1 PLANTED: the module off: nobody on the road, nothing to meet (the before)
     E8 nothing threw
   node gates/the_leaders_people_on_the_road_gate.js        ENVOYS_FILES=1 the files only. About 2 minutes. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 700) + ']' : '')); };
const done = () => { console.log('\nTHE LEADERS\' PEOPLE ON THE ROAD: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const rd = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const D = JSON.parse(rd('records/target/BOHEMIA_ENVOYS.json'));
{
  const M = rd('slices/bohemia_envoys.js'), code = M.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
  const typed = (code.match(/[^\w.'"]\d+(\.\d+)?(?=[^\w])/g) || []).map(s => s.slice(1)).filter(n => !/^(0|1|2|4|18|30|36|40|44|48|60|100)$/.test(n));
  const reads = /L\.parties\(\)/.test(code) && /mapPartyDraw\(pp/.test(code) && /RE\.card\(/.test(code) && /BohemiaGangPosts\.meet\(asParty\(e\)\)/.test(code) && /EN\.data\.men/.test(code) && /EN\.data\.loot/.test(code) && !/W\.parties\.push|parties\.push/.test(code);
  const keys = (M.match(/W\('(\w+)'\)/g) || []).map(s => s.slice(3, -2));
  const acts = JSON.parse(rd('records/target/bb/leaders.json')).acts.filter(a => (a.parties || []).length).map(a => a.id);
  const words = D.draft === true && D.words.draft === true && keys.every(k => typeof D.words[k] === 'string' && D.words[k].length > 1) && acts.every(a => D.words['why_' + a]) && ['caravan', 'envoy', 'patrol'].every(k => D.words['kind_' + k]) && D.men.ours && D.loot.ours;
  const P = rd('slices/BOHEMIA_CITY_WORLD.html');
  /* the map's tap asks a leader's people through the one answer to 'what is the finger on' since FIXES TEN 12/6 (rule 533,
     slices/bohemia_map_finger.js: they are a mark there, their own tap asked at the mark's middle), no longer a line of the page's own */
  const FG = fs.readFileSync(path.join(ROOT, 'slices', 'bohemia_map_finger.js'), 'utf8');
  const hooks = /BohemiaEnvoys\.draw\(ox, oy\)/.test(P) && /root\.BohemiaEnvoys; if \(EN && EN\.hits\)/.test(FG) && /return EN\.tap;/.test(FG) && /BohemiaMapFinger\.tap\(sx, sy\)/.test(P) && /if\(!__post && window\.BohemiaEnvoys\) __post = BohemiaEnvoys\.step\(\)/.test(P) && /<script src="bohemia_envoys\.js"><\/script>/.test(P);
  ok('E1 ONE THING, ONE PLACE: no felt number typed (' + (typed.length ? typed.join(',') : 'none') + '); the web\'s own parties, the map\'s drawer, the road\'s card, the posts\' patrol (' + reads + '); every act with people has its why, the words draft and whole (' + words + ', ' + keys.length + ' keys); the page asks in one line each (' + hooks + ')',
     !typed.length && reads && words && hooks);
}
if (process.env.ENVOYS_FILES) done();
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
(async () => {
  let d; const errs = [];
  try { d = await drive.open({ profile: 'phone_portrait', keepCards: true, engage: true, fog: false }); }
  catch (e) { ok('the demo boots [' + String(e.message).slice(0, 120) + ']', false); return done(); }
  const fr = d.fr, page = d.page; page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    await fr.waitForFunction(() => window.BohemiaEnvoys && BohemiaEnvoys.data && window.BohemiaLeadersLive && window.BohemiaRoadEvents && BohemiaRoadEvents.ready() && window.BohemiaGangPosts && BohemiaGangPosts.status().ready, null, { timeout: 300000 });
    await fr.evaluate(drive.offTheTown).catch(() => null);
    for (let i = 0; i < 60; i++) { if (await fr.evaluate(() => BohemiaLeadersLive.ready())) break; await sleep(1000); }
    /* E2 eight days of the web, at noon and the next noon */
    const e2 = await fr.evaluate(() => {
      var out = { days: [], onRoute: true, nearer: [], bad: [] }, bs = ctBases();
      for (var dd = 1; dd <= 8; dd++) { DAY.day = dd; DAY.min = 13 * 60; var L = BohemiaEnvoys.list(); out.days.push(L.length);
        L.forEach(function (e) { var R = BohemiaEnvoys.routes[e.id], on = R && R.some(function (c) { return c[0] === e.cell[0] && c[1] === e.cell[1]; }) || (R && R.some(function (c) { return Math.max(Math.abs(c[0] - e.cell[0]), Math.abs(c[1] - e.cell[1])) <= 1; }));
          if (!on) { out.onRoute = false; out.bad.push(e.id); }
          var a = townDoor(bs[e.from].x, bs[e.from].y), b = townDoor(bs[e.to].x, bs[e.to].y);
          if (!(R && R[0][0] === a[0] && R[0][1] === a[1] && R[R.length - 1][0] === b[0] && R[R.length - 1][1] === b[1])) { out.onRoute = false; out.bad.push('ends:' + e.id); } });
        if (dd < 8) { var before = {}; L.forEach(function (e) { before[e.id] = Math.max(Math.abs(e.cell[0] - bs[e.to].x), Math.abs(e.cell[1] - bs[e.to].y)); });
          DAY.day = dd + 1; BohemiaEnvoys.list().forEach(function (e) { if (before[e.id] != null) out.nearer.push(Math.max(Math.abs(e.cell[0] - bs[e.to].x), Math.abs(e.cell[1] - bs[e.to].y)) < before[e.id]); }); } }
      return out; });
    ok('E2 ON THE ROAD: people on the road by day ' + JSON.stringify(e2.days) + '; each on its own route from its town\'s door to the other\'s (' + e2.onRoute + (e2.bad.length ? ' ' + e2.bad.slice(0, 3) : '') + '); a day later each is nearer where it goes (' + e2.nearer.filter(Boolean).length + ' of ' + e2.nearer.length + ')',
       e2.days.filter(n => n > 0).length >= 5 && e2.onRoute && e2.nearer.length >= 3 && e2.nearer.every(Boolean));
    /* the scene: the first day with an envoy or a convoy out on the road (not at a town), him two blocks from it */
    const SCENE = (want) => fr.evaluate((want) => { try { BohemiaRoadEvents.close(false); } catch (e) {} try { travelStop(); } catch (e) {}
      for (var dd = 1; dd <= 12; dd++) for (var m = 9; m <= 18; m += 3) { DAY.day = dd; DAY.min = m * 60; var L = BohemiaEnvoys.list().filter(function (e) { return !e.home && want.indexOf(e.kind) >= 0; });
        for (var i = 0; i < L.length; i++) { var e = L[i];
          for (var q of [[2, 0], [0, 2], [-2, 0], [0, -2], [2, 2], [-2, -2], [2, -2], [-2, 2]]) { var x = e.cell[0] + q[0], y = e.cell[1] + q[1]; if (cityWalkable(x, y) && !townGround(x, y)) { city.x = x; city.y = y; try { CITY_GLIDE.tx = null; } catch (z) {} BohemiaEnvoys.met = {}; setZoomAt(2.4); try { camHold(); } catch (z) {} render(); return { e: e, day: dd, min: m * 60, at: [x, y] }; } } } }
      return null; }, want);
    const s3 = await SCENE(['envoy', 'caravan']);
    if (!s3) { ok('an envoy or a convoy out on the road in twelve days', false); throw new Error('no scene'); }
    await sleep(1500);
    const e3 = await fr.evaluate((id) => { render(); var h0 = BohemiaEnvoys.hits.filter(function (h) { return h.id === id; })[0]; if (!h0) return { drawn: false, drew: BohemiaEnvoys.drew };
      var b = h0.box; BohemiaEnvoys.tap(b.x + b.w / 2, b.y + b.h / 2); render(); var h1 = BohemiaEnvoys.hits.filter(function (h) { return h.id === id; })[0];
      return { drawn: true, drew: BohemiaEnvoys.drew, sel: BohemiaEnvoys.sel, plate: h1 && h1.said, chase: BohemiaEnvoys.chase }; }, s3.e.id);
    const wantPlate = (s3.e.from.toUpperCase() + ' ' + D.words['kind_' + s3.e.kind].toUpperCase() + ' · TO ' + s3.e.to.toUpperCase() + ' · ' + D.words['why_' + s3.e.act].toUpperCase());
    ok('E3 SEEN AND READ: the ' + s3.e.from + ' ' + s3.e.kind + ' to ' + s3.e.to + ' (day ' + s3.day + ') drawn on the road (' + e3.drawn + ', ' + JSON.stringify(e3.drew) + '); a tap reads "' + e3.plate + '"; no chase yet (' + !e3.chase + ')',
       e3.drawn && e3.drew.drawn >= 1 && e3.sel === s3.e.id && e3.plate === wantPlate && !e3.chase);
    /* E7 the second tap goes after it */
    const e7 = await fr.evaluate((id) => { var h = BohemiaEnvoys.hits.filter(function (x) { return x.id === id; })[0]; if (!h) return null; var b = h.box; BohemiaEnvoys.tap(b.x + b.w / 2, b.y + b.h / 2); var r = { chase: BohemiaEnvoys.chase, travel: !!TRAVEL, to: TRAVEL && TRAVEL.to }; try { travelStop(); } catch (e) {} BohemiaEnvoys.chase = null; return r; }, s3.e.id);
    ok('E7 GO AFTER ONE: the second tap sets his walk after it ' + JSON.stringify(e7), !!e7 && e7.chase === s3.e.id && e7.travel && Math.max(Math.abs(e7.to[0] - s3.e.cell[0]), Math.abs(e7.to[1] - s3.e.cell[1])) <= 1);
    /* E4 the meeting, ask the news */
    const MEET = (o) => fr.evaluate(async (o) => { var sl = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
      try { BohemiaRoadEvents.close(false); } catch (e) {} BohemiaEnvoys.met = {}; DAY.day = o.day; DAY.min = o.min; window.__ROADEV_QUIET = null; localStorage.removeItem('bohemia.job.settled.v1');
      var e = BohemiaEnvoys.list().filter(function (q) { return q.id === o.id; })[0]; if (!e) return { none: true };
      city.x = e.cell[0] + 1; city.y = e.cell[1]; var rec = [], cho = window.cityHandOver; if (o.stub) window.cityHandOver = function (m) { rec.push({ why: m.why, n: m.roster && m.roster.length, label: m.label }); return true; };
      var met = BohemiaEnvoys.meet(o.id); await sl(200); var el = document.getElementById('roadcard');
      var out = { met: met, card: !!el, face: !!(el && el.querySelector('canvas.rcface')), btns: el ? Array.prototype.map.call(el.querySelectorAll('button[data-road]'), function (b) { return b.textContent; }) : [], text: el ? (el.querySelector('.rctext') || {}).textContent : '', last: window.__ENVOY_LAST, posts: window.__POSTS_LAST };
      if (el && o.press != null) { await sl(650); var b = el.querySelector('button[data-road="' + o.press + '"]'); b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); await sl(300);
        out.after = { card: !!document.getElementById('roadcard'), quiet: window.__ROADEV_QUIET, handed: rec, settled: JSON.parse(localStorage.getItem('bohemia.job.settled.v1') || '[]') }; }
      window.cityHandOver = cho; try { BohemiaRoadEvents.close(false); } catch (e) {} return out; }, o);
    const e4 = await MEET({ id: s3.e.id, day: s3.day, min: s3.min, press: 1 });
    const news = (D.words['news_' + s3.e.act] || D.words.news_any).split('{')[0].slice(0, 12);
    ok('E4 MEET THE ' + s3.e.kind.toUpperCase() + ': the gang\'s face (' + e4.face + '), ' + JSON.stringify(e4.btns) + '; ASK THE NEWS is a post on his phone "' + (e4.after && e4.after.quiet && e4.after.quiet.post) + '", no fight (' + (e4.after && e4.after.handed.length) + ')',
       e4.met && e4.card && e4.face && e4.btns.length === 3 && e4.btns[0] === D.words.opt_pass && e4.btns[1].indexOf(D.words.opt_news) === 0 && e4.btns[2].indexOf(D.words.opt_rob) === 0 &&
       e4.after && !e4.after.card && e4.after.quiet && String(e4.after.quiet.post).indexOf(news) >= 0 && e4.after.handed.length === 0);
    const e5 = await MEET({ id: s3.e.id, day: s3.day, min: s3.min, press: 2, stub: true });
    const nWant = D.men.value[s3.e.kind] + D.guard_more.value;
    ok('E5 ROB THEM: a fight handed through the one door ' + JSON.stringify(e5.after && e5.after.handed) + ' with ' + nWant + ' men; ' + s3.e.from + ' hears it ' + JSON.stringify(e5.after && e5.after.settled),
       !!e5.after && e5.after.handed.length === 1 && e5.after.handed[0].n === nWant && e5.after.settled.some(c => c.place === s3.e.from && c.act === 'attack_them'));
    /* E6 a web patrol */
    const s6 = await SCENE(['patrol']);
    const e6 = s6 ? await MEET({ id: s6.e.id, day: s6.day, min: s6.min }) : null;
    ok('E6 A WEB PATROL meets him as every gang\'s patrol does: ' + (e6 && e6.posts ? e6.posts.kind + ' card of ' + e6.posts.town + ' at ' + e6.posts.band + ' ' + JSON.stringify(e6.btns) : JSON.stringify(e6)),
       !!e6 && e6.card && e6.posts && e6.posts.kind === 'patrol' && e6.posts.town === s6.e.from && e6.btns[0] === JSON.parse(rd('records/target/BOHEMIA_GANG_POSTS.json')).words.opt_passing);
    /* P1 planted */
    const p1 = await fr.evaluate((o) => { BohemiaEnvoys.on = false; DAY.day = o.day; DAY.min = o.min; render(); var r = { list: BohemiaEnvoys.list().length, drew: BohemiaEnvoys.drew, hits: BohemiaEnvoys.hits.length, met: BohemiaEnvoys.meet(o.id) }; BohemiaEnvoys.on = true; return r; }, { id: s3.e.id, day: s3.day, min: s3.min });
    ok('P1 PLANTED: the module off, nobody on the road (' + p1.list + '), nothing drawn (' + p1.hits + '), nothing to meet (' + p1.met + ')', p1.list === 0 && p1.hits === 0 && !p1.met);
  } catch (e) { ok('the page ran [' + String(e && e.message || e).slice(0, 300) + ']', false); }
  const real = errs.filter(e => !/favicon|ResizeObserver/.test(e));
  ok('E8 nothing threw', real.length === 0, real.slice(0, 3).join(' | '));
  try { await d.browser.close(); } catch (e) {}
  done();
})();
