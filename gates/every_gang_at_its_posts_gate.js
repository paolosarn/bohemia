#!/usr/bin/env node
/* EVERY GANG AT ITS POSTS (WORLD 27, 12/6/26; VAMILY rule 520(b), 499(h), 495(b)). Paolo 12/6: 'wouldn't it be nice if there would be
   security groups of whatever faction, could you see them, that you would see their post where they ask people and other things'.
   BEFORE (measured on the demo): every town's patrol walked to its border and back, and meeting one was always a fight handed as
   'brigands'; no gang stood anywhere; his standing with a town never reached the road. Record:
   records/BOHEMIA_WORLD_TWENTY_SEVEN_EVERY_GANG_AT_ITS_POSTS_12_6_26.md. Module slices/bohemia_gang_posts.js.

   THE FILES (no browser):
     G1 THE LAY: a checkpoint for each military place a town rolled (no more than the cap), on a paved, walkable block of its own ground
        with the road going on out of it, off every town's yard, toward the next town, never two within the spacing; a gate for every
        town at its door; a town with no military place stands its gate only; the same valley lays the same posts
     G2 ONE THING, ONE PLACE: the module types no felt number (they are the data's); the data's numbers are marked ours with a why; the
        words draft, plain, every key the module reads; the page asks the module in one line each (draw, tap, step, the chase, the
        patrol's plate) and the guards are drawn by the one barrier drawer (BohemiaTraffic.tollDraw) in the gang's rig, counted apart
        from a job's toll crews
   THE REAL PAGE (the demo, a phone upright, no fog):
     G3 THE VALLEY: every town's gate laid; the checkpoints are the towns' rolled posts; each stands where G1 says; seen up close, the
        post is drawn with its two men and its plate says whose post it is and what it will do with him (TOLL n at Neutral, THEY WAVE YOU
        THROUGH at Friendly, THEY WILL DRAW at Hostile)
     G4 THE FIRST MINUTE: a walk through a post inside the first minute meets nobody
     G5 NEUTRAL, A REAL WALK: a walk through a checkpoint stops at it with the gang's own face, its name and post, a toll by its town's
        size; a press on PAY takes exactly the toll and the walk goes on through to where he was going; the post lets him by after
     G6 FRIENDLY: the same walk meets no card, a post on his phone says they waved him through, and he arrives
     G7 UNFRIENDLY: the toll doubles and they warn him; the sheet on the post is a crew walking at them or him
     G8 HOSTILE: they draw: pay them off (six tolls), fight, back off; FIGHT hands a fight through the one door with the post's men, and
        the town hears it (attack_them on its bar)
     G9 THE PATROL: his chase of a patrol he is not at war with talks (just passing, attack them) and hands no fight; at war it is the
        fight as before; its plate says what it is to him
     P1 PLANTED: the posts off: the same walk goes straight through, nobody asks (the before)
     G10 nothing threw
   node gates/every_gang_at_its_posts_gate.js        POSTS_FILES=1 the files only. About 3 minutes. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 700) + ']' : '')); };
const done = () => { console.log('\nEVERY GANG AT ITS POSTS: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const rd = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const cheb = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
const GP = require(path.join(ROOT, 'slices/bohemia_gang_posts.js'));
const D = JSON.parse(rd('records/target/BOHEMIA_GANG_POSTS.json'));
{
  /* G1 the lay, on a made valley: a cross of roads, three towns */
  const towns = [{ name: 'A', x: 20, y: 20 }, { name: 'B', x: 40, y: 20 }, { name: 'C', x: 20, y: 40 }, { name: 'E', x: 55, y: 55 }];
  const paved = (x, y) => y === 20 || x === 20, yard = (x, y) => towns.some(t => cheb(t, { x, y }) <= 1);
  const q = { n: 60, paved, walk: paved, yard, posts: n => ({ A: ['stone_watchtower', 'fortified_outpost', 'wooden_watchtower'], B: ['militia_trainingcamp'], C: [], E: ['stone_watchtower'] })[n], door: n => { const t = towns.find(u => u.name === n); return [t.x + 1, t.y]; } };
  const o = { most: 2, spacing: 3, reach: 10, from: 3 };
  const L = GP.lay(towns, q, o), L2 = GP.lay(towns.slice().reverse(), q, o);
  const own = (c, t) => towns.every(u => u === t || cheb(c, u) > cheb(c, t));
  const ch = L.filter(p => p.kind === 'checkpoint'), A = ch.filter(p => p.town === 'A');
  const where = ch.every(p => { const t = towns.find(u => u.name === p.town); return paved(p.x, p.y) && !yard(p.x, p.y) && own(p, t) && cheb(p, t) >= 3 && cheb(p, t) <= 10; });
  const apart = ch.every(p => ch.every(r => r === p || r.town !== p.town || cheb(p, r) >= 3));
  const toward = A.length === 2 && A[0].toward === 'B' && A[0].y === 20 && A[0].x > 20 && A[1].toward === 'C' && A[1].x === 20 && A[1].y > 20;
  ok('G1 THE LAY: ' + L.filter(p => p.kind === 'gate').length + ' gates for 4 towns; A rolled 3 posts and stands ' + A.length + ' (the cap), ' + JSON.stringify(A.map(p => [p.post, p.x, p.y, p.toward])) +
     '; B ' + ch.filter(p => p.town === 'B').length + '; C none (' + !ch.some(p => p.town === 'C') + '); E has no road on its ground (' + !ch.some(p => p.town === 'E') + '); all on their own paved ground off the yards (' + where + '), apart (' + apart + '); the same in any order (' + (JSON.stringify(L) === JSON.stringify(L2)) + ')',
     L.filter(p => p.kind === 'gate').length === 4 && toward && ch.filter(p => p.town === 'B').length === 1 && !ch.some(p => p.town === 'C' || p.town === 'E') && where && apart && JSON.stringify(L) === JSON.stringify(L2));
  /* G2 one thing, one place */
  const M = rd('slices/bohemia_gang_posts.js'), code = M.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
  const typed = (code.match(/[^\w.'"]\d+(\.\d+)?(?=[^\w])/g) || []).map(s => s.slice(1)).filter(n => !/^(0|1|2|3|100|0\.01|0\.0001|0\.999|1000|1e9|36|40|4|6|8|10|12|14|15|18)$/.test(n));
  const felt = /V\('toll'\)/.test(code) && /V\('bribe_mult'\)/.test(code) && /V\('fight_men'\)/.test(code) && /guards\.draw_at_or_below\.value/.test(code) && !/V\('\w+',/.test(code);
  const nums = ['checkpoints_most', 'spacing', 'ground_reach', 'from_town', 'toll', 'bribe_mult', 'fight_men'].every(k => D[k] && D[k].ours === true && D[k].why);
  const keys = (M.match(/W\('(\w+)'\)/g) || []).map(s => s.slice(3, -2)).concat((M.match(/'(head|from|plate|patrol|ask|opt|tag|wanted)_?\w*'/g) || []).map(s => s.slice(1, -1)).filter(k => k in D.words));
  const SPANISH_TAGS = /[¿¡]/;
  const words = D.draft === true && D.words.draft === true && keys.every(k => typeof D.words[k] === 'string' && D.words[k].length > 1) && !Object.values(D.words).some(w => typeof w === 'string' && SPANISH_TAGS.test(w));
  const P = rd('slices/BOHEMIA_CITY_WORLD.html');
  /* the map's tap asks a post through the one answer to 'what is the finger on' since FIXES TEN 12/6 (rule 533, slices/bohemia_map_finger.js:
     a post is a mark there, its own tap asked at the mark's middle), no longer a line of the page's own */
  const FG = rd('slices/bohemia_map_finger.js');
  const hooks = /BohemiaGangPosts\.draw\(ox, oy\)/.test(P) && /root\.BohemiaGangPosts; if \(GP && GP\.hits\)/.test(FG) && /return GP\.tap;/.test(FG) && /BohemiaMapFinger\.tap\(sx, sy\)/.test(P) && /__post = BohemiaGangPosts\.step\(\)/.test(P) && /if\(moved && !__post\)/.test(P) &&
    /p\.agenda === 'patrol' && window\.BohemiaGangPosts && BohemiaGangPosts\.meet\(p\)/.test(P) && /BohemiaGangPosts\.patrolWord\(p\)/.test(P) && /<script src="bohemia_gang_posts\.js"><\/script>/.test(P);
  const TR = rd('slices/bohemia_map_traffic.js');
  const drawer = /BohemiaTraffic\.tollDraw\(\{ x: P\.x, y: P\.y, faction: P\.town, kit: /.test(M) && /(rigSetOf|mapPoolIn)\(L\.faction\)/.test(TR)   /* ASSETS ONE 12/13 (rule 634(d)): the gang's own rolled men, never its one look standing in */ && /if \(L\.post\) \{ TR\.posts/.test(TR) && /L\.kit \|\|/.test(TR);
  ok('G2 ONE THING, ONE PLACE: no felt number typed in the module (' + (typed.length ? typed.join(',') : 'none') + '), every felt number read from the data (' + felt + ') and marked ours with a why (' + nums + '); the words draft and whole (' + words + ', ' + keys.length + ' keys); the page asks in one line each (' + hooks + '); the guards drawn by the one barrier drawer in the gang\'s rig, counted apart from toll crews (' + drawer + ')',
     !typed.length && felt && nums && words && hooks && drawer);
}
if (process.env.POSTS_FILES) done();
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
(async () => {
  let d; const errs = [];
  try { d = await drive.open({ profile: 'phone_portrait', keepCards: true, engage: true, fog: false }); }
  catch (e) { ok('the demo boots [' + String(e.message).slice(0, 120) + ']', false); return done(); }
  const fr = d.fr, page = d.page; page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    await fr.waitForFunction(() => window.BohemiaGangPosts && BohemiaGangPosts.status().ready && BohemiaGangPosts.all() && window.BohemiaRoadEvents && BohemiaRoadEvents.ready() && typeof partiesAll === 'function' && partiesAll() && partiesAll().length, null, { timeout: 300000 });
    await fr.evaluate(drive.offTheTown).catch(() => null);
    await sleep(1500);
    /* G3 the valley */
    const g3 = await fr.evaluate(() => {
      var L = BohemiaGangPosts.all(), A = townMixAll(), bs = ctBases(), names = Object.keys(bs), cap = BohemiaGangPosts.data.checkpoints_most.value;
      var bad = names.filter(function (n) { var g = L.filter(function (p) { return p.kind === 'gate' && p.town === n; })[0], dr = townDoor(bs[n].x, bs[n].y); return !(g && cityWalkable(g.x, g.y) && Math.max(Math.abs(g.x - bs[n].x), Math.abs(g.y - bs[n].y)) <= 2); }).map(function (n) { var g = L.filter(function (p) { return p.kind === 'gate' && p.town === n; })[0]; return [n, g && [g.x, g.y], townDoor(bs[n].x, bs[n].y)]; }), gates = !bad.length;
      var ch = L.filter(function (p) { return p.kind === 'checkpoint'; });
      var fromRoll = ch.every(function (p) { var k = L.filter(function (q) { return q.kind === 'checkpoint' && q.town === p.town; }).indexOf(p); return (A[p.town].posts || [])[k] === p.post; })
        && names.every(function (n) { return ch.filter(function (p) { return p.town === n; }).length <= Math.min(cap, (A[n].posts || []).length); });
      var stands = ch.every(function (p) { var t = om.at(p.x, p.y); return t && CITY_PAVED[t.district] && cityWalkable(p.x, p.y) && !townGround(p.x, p.y); });
      return { towns: names.length, gates: gates, bad: bad, ch: ch.map(function (p) { return [p.town, p.post, p.x, p.y]; }), fromRoll: fromRoll, stands: stands, rolled: names.filter(function (n) { return (A[n].posts || []).length; }).length };
    });
    ok('G3 THE VALLEY: ' + g3.towns + ' towns, a gate at every door, on a walkable block beside it (' + g3.gates + (g3.bad.length ? ' ' + JSON.stringify(g3.bad) : '') + '); ' + g3.ch.length + ' checkpoints for the ' + g3.rolled + ' towns that rolled a military place, each its roll\'s own (' + g3.fromRoll + '), on a paved walkable block off the yards (' + g3.stands + ') ' + JSON.stringify(g3.ch),
       g3.towns >= 10 && g3.gates && g3.ch.length >= 3 && g3.fromRoll && g3.stands);
    /* a road through a checkpoint: A a few blocks before it, B a few past it, the walk's own route through it */
    const scene = await fr.evaluate(() => {
      var L = BohemiaGangPosts.all().filter(function (p) { return p.kind === 'checkpoint'; });
      for (var i = 0; i < L.length; i++) { var P = L[i];
        for (var ay = P.y - 4; ay <= P.y + 4; ay++) for (var ax = P.x - 4; ax <= P.x + 4; ax++) { if (Math.max(Math.abs(ax - P.x), Math.abs(ay - P.y)) < 3 || !cityWalkable(ax, ay) || townGround(ax, ay)) continue;
          for (var by = P.y - 4; by <= P.y + 4; by++) for (var bx = P.x - 4; bx <= P.x + 4; bx++) { if (Math.max(Math.abs(bx - P.x), Math.abs(by - P.y)) < 3 || Math.max(Math.abs(bx - ax), Math.abs(by - ay)) < 6 || !cityWalkable(bx, by) || townGround(bx, by)) continue;
            var r = cityRoute(ax, ay, bx, by); if (!r) continue;
            if (!r.some(function (c) { return c[0] === P.x && c[1] === P.y; })) continue;
            /* only this post on the way: no other gang's post within two blocks of the road (two posts eye to eye on a border are real, but one walk tests one) */
            if (BohemiaGangPosts.all().some(function (q) { return q !== P && r.some(function (c) { return Math.max(Math.abs(c[0] - q.x), Math.abs(c[1] - q.y)) <= 2; }); })) continue;
            return { P: P, a: [ax, ay], b: [bx, by], len: r.length }; } } }
      return null; });
    if (!scene) { ok('a road through a checkpoint was found', false); throw new Error('no scene'); }
    /* one walk: the town's bar set, the posts' day memory cleared, the walk from A to B; it waits for the card or the arrival */
    const WALK = (o) => fr.evaluate(async (o) => {
      var sl = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
      try { BohemiaRoadEvents.close(false); } catch (e) {} try { travelStop(); } catch (e) {} HUNT = null; PARTY_CHASE = null;
      localStorage.setItem('bohemia.relations.v1', JSON.stringify({ bars: o.bar == null ? {} : (function () { var b = {}; b[o.P.town] = o.bar; return b; })(), seen: {} }));
      localStorage.removeItem('bohemia.job.settled.v1');
      var GPm = BohemiaGangPosts; GPm.met = {}; GPm.on = !o.off; GPm.T0 = o.fresh ? Date.now() : 0; window.__POSTS_ON = true; window.__ROADEV_OFF = true;
      var feed0 = (GPm.waved | 0), stops0 = GPm.stops, bats0 = loopBats(); window.__POSTS_LAST = null;
      city.x = o.a[0]; city.y = o.a[1]; try { CITY_GLIDE.tx = null; } catch (e) {} render();
      travelTo(0, 0, o.b);
      var card = null, t0 = Date.now();
      while (Date.now() - t0 < 30000) { await sl(250); var el = document.getElementById('roadcard'); if (el && GPm.stops > stops0) { card = el; break; } if (!TRAVEL && city.x === o.b[0] && city.y === o.b[1]) break; }
      var out = { stopped: !!card, at: [city.x, city.y], last: window.__POSTS_LAST, waved: (GPm.waved | 0) - feed0, travel: !!TRAVEL, bats0: bats0 };
      if (card) { out.head = (card.querySelector('.rc div[style*="15px"]') || {}).textContent || ''; out.text = (card.querySelector('.rctext') || {}).textContent || ''; out.btns = Array.prototype.map.call(card.querySelectorAll('button[data-road]'), function (b) { return b.textContent; }); out.face = !!card.querySelector('canvas.rcface'); }
      if (card && o.press != null) {
        var rec = []; var cho = window.cityHandOver; if (o.stubFight) window.cityHandOver = function (m) { rec.push({ why: m.why, n: m.roster && m.roster.length, label: m.label }); return true; };
        await sl(700); var b = card.querySelector('button[data-road="' + o.press + '"]'); b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
        await sl(300); window.cityHandOver = cho; out.handed = rec;
        out.after = { bats: loopBats(), card: !!document.getElementById('roadcard'), settled: localStorage.getItem('bohemia.job.settled.v1') };
        if (o.walkOn) { var t1 = Date.now(); while (Date.now() - t1 < 30000) { await sl(250); if (!TRAVEL && city.x === o.b[0] && city.y === o.b[1]) break; } out.arrived = city.x === o.b[0] && city.y === o.b[1]; out.stopsAfter = GPm.stops - stops0; }
        try { BohemiaRoadEvents.close(false); } catch (e) {} try { if (window.__ROADEV_FIGHTS_RESET) {} } catch (e) {}
      }
      try { BohemiaRoadEvents.close(false); } catch (e) {} try { travelStop(); } catch (e) {} GPm.on = true; window.__ROADEV_OFF = false;
      return out;
    }, o);
    const P = scene.P, tier = await fr.evaluate((n) => mapTierOf(n) || 'town', P.town), toll = D.toll.value[tier] || D.toll.value.town;
    /* G3's look: the post up close with its plate, at three bands */
    const PL = async (bar) => fr.evaluate(async (o) => { var sl = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
      localStorage.setItem('bohemia.relations.v1', JSON.stringify({ bars: (function () { var b = {}; b[o.P.town] = o.bar; return b; })(), seen: {} }));
      city.x = o.a[0]; city.y = o.a[1]; BohemiaGangPosts.sel = o.P.id; setZoomAt(2.4); try { camHold(); } catch (e) {} render(); await sl(1500); render();
      var h = BohemiaGangPosts.hits.filter(function (x) { return x.id === o.P.id; })[0];
      BohemiaGangPosts.sel = null; return { drawn: !!h, plate: (h && h.plate && h.said) || null, drew: BohemiaGangPosts.status().drew, posts: BohemiaTraffic.posts | 0 }; }, { P: P, a: scene.a, bar: bar });
    const pn = await PL(50), pf = await PL(75), ph = await PL(5);
    ok('G3 SEEN UP CLOSE: the ' + P.town + ' ' + P.post.replace(/_/g, ' ') + ' at ' + P.x + ',' + P.y + ' drawn (' + pn.drawn + ', ' + JSON.stringify(pn.drew) + '); its plate at Neutral "' + pn.plate + '", Friendly "' + pf.plate + '", Hostile "' + ph.plate + '"',
       pn.drawn && pn.drew && pn.drew.posts >= 1 && pn.plate && pn.plate.indexOf(String(P.town).toUpperCase() + ' POST') >= 0 && pn.plate.indexOf('TOLL ' + toll) >= 0 &&
       pf.plate && pf.plate.indexOf(D.words.plate_wave) >= 0 && ph.plate && ph.plate.indexOf(D.words.plate_draw) >= 0);
    const g4 = await WALK({ P, a: scene.a, b: scene.b, bar: 50, fresh: true });
    ok('G4 THE FIRST MINUTE: a walk through the post in the first minute meets nobody (stopped ' + g4.stopped + ', arrived at ' + g4.at + ')', !g4.stopped && g4.at[0] === scene.b[0] && g4.at[1] === scene.b[1]);
    const g5 = await WALK({ P, a: scene.a, b: scene.b, bar: 50, press: 0, walkOn: true });
    ok('G5 NEUTRAL, A REAL WALK from ' + scene.a + ' to ' + scene.b + ': it stops at the post (' + g5.stopped + ', at ' + g5.at + ', ' + (g5.last && g5.last.at) + ') with the gang\'s face (' + g5.face + '), "' + g5.head + '", ' + JSON.stringify(g5.btns) + '; PAY took ' + (g5.after && g5.bats0 - g5.after.bats) + ' of the ' + tier + '\'s ' + toll + '; the walk went on and arrived (' + g5.arrived + '), no second stop (' + g5.stopsAfter + ')',
       g5.stopped && cheb({ x: g5.at[0], y: g5.at[1] }, P) <= 1 && g5.face && g5.head === String(P.town).toUpperCase() + ' CHECKPOINT' && g5.btns[0].indexOf('Pay ' + toll) === 0 && g5.btns.length === 3 &&
       g5.after && g5.bats0 - g5.after.bats === toll && g5.arrived && g5.stopsAfter === 1 && g5.last.band === 'neutral');
    const g6 = await WALK({ P, a: scene.a, b: scene.b, bar: 75 });
    ok('G6 FRIENDLY: the same walk meets no card (' + !g6.stopped + '), they waved him through on his phone (' + g6.waved + '), he arrived (' + g6.at + ')', !g6.stopped && g6.waved === 1 && g6.at[0] === scene.b[0] && g6.at[1] === scene.b[1]);
    const g7 = await WALK({ P, a: scene.a, b: scene.b, bar: 25 });
    ok('G7 UNFRIENDLY: the toll doubles (' + JSON.stringify(g7.btns) + ') and they warn him: "' + String(g7.text).slice(0, 160) + '"',
       g7.stopped && g7.btns[0].indexOf('Pay ' + toll * 2) === 0 && g7.text.indexOf(D.words.ask_warn.split('\n')[0]) === 0);
    const g8 = await WALK({ P, a: scene.a, b: scene.b, bar: 5, press: 1, stubFight: true });
    const s8 = JSON.parse((g8.after && g8.after.settled) || '[]');
    ok('G8 HOSTILE: they draw ' + JSON.stringify(g8.btns) + ', the sheet is his face (' + (g8.text.indexOf(D.words.wanted_him) >= 0) + '); FIGHT handed ' + JSON.stringify(g8.handed) + '; the town hears it ' + JSON.stringify(s8),
       g8.stopped && g8.btns.length === 3 && g8.btns[0].indexOf('Pay them off: ' + toll * D.bribe_mult.value) === 0 && g8.btns[1].indexOf(D.words.opt_fight + 'A FIGHT') === 0 && / LIKES? YOU LESS/.test(g8.btns[1]) && !g8.btns.some(b => /THEY HEAR/.test(b)) &&   /* WORLD 28 12/6, rule 538(b): the chip says what the fight costs */
       g8.handed && g8.handed.length === 1 && g8.handed[0].n === D.fight_men.value[tier] && s8.some(c => c.place === P.town && c.act === 'attack_them'));
    /* G9 the patrol: his chase of one; at Neutral it talks, at war it is the fight */
    const PAT = (bar) => fr.evaluate(async (o) => { var sl = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
      try { BohemiaRoadEvents.close(false); } catch (e) {} try { travelStop(); } catch (e) {}
      var p = partiesAll().filter(function (q) { return q.agenda === 'patrol' && q.from && ctBases()[q.from.faction]; })[0];
      localStorage.setItem('bohemia.relations.v1', JSON.stringify({ bars: (function () { var b = {}; b[p.from.faction] = o.bar; return b; })(), seen: {} }));
      BohemiaGangPosts.met = {}; PARTY_FOUGHT = {}; window.__POSTS_LAST = null;
      var rec = [], cho = window.cityHandOver; window.cityHandOver = function (m) { rec.push({ why: m.why }); return true; };
      city.x = p.at.x + 1; city.y = p.at.y; PARTY_CHASE = p.id; var plate = partyGoing(p); var r = mapContact();
      window.cityHandOver = cho; await sl(200); var el = document.getElementById('roadcard');
      var out = { who: p.from.faction, card: !!el, btns: el ? Array.prototype.map.call(el.querySelectorAll('button[data-road]'), function (b) { return b.textContent; }) : [], handed: rec, plate: plate, last: window.__POSTS_LAST };
      try { BohemiaRoadEvents.close(false); } catch (e) {} PARTY_CHASE = null; return out; }, { bar });
    const p9 = await PAT(50), p9w = await PAT(5);
    ok('G9 THE PATROL: chasing the ' + p9.who + ' patrol at Neutral it talks ' + JSON.stringify(p9.btns) + ' and hands no fight (' + p9.handed.length + '); at war it is the fight ' + JSON.stringify(p9w.handed) + ', its plate "' + p9w.plate + '"',
       p9.card && p9.btns[0] === D.words.opt_passing && p9.btns.some(t => t.indexOf(D.words.opt_attack) === 0) && p9.handed.length === 0 && p9.last && p9.last.kind === 'patrol' &&
       !p9w.card && p9w.handed.length === 1 && /^party:/.test(p9w.handed[0].why) && p9w.plate === D.words.patrol_plate_draw);
    /* G11 (rule 545, WORLD 28 12/6, was rule 533(a)): the gate is not a thing: no gate post drawn or hit; a finger at the door is the town */
    const g11 = await fr.evaluate(async () => { var sl = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
      try { BohemiaRoadEvents.close(false); } catch (e) {} try { travelStop(); } catch (e) {} localStorage.setItem('bohemia.relations.v1', JSON.stringify({ bars: {}, seen: {} }));
      var L = BohemiaGangPosts.all().filter(function (p) { return p.kind === 'gate'; }), out = null;
      for (var i = 0; i < L.length && !out; i++) { var G = L[i], bs = ctBases()[G.town];
        for (var q of [[3, 0], [0, 3], [-3, 0], [0, -3], [3, 3]]) { var x = bs.x + q[0], y = bs.y + q[1]; if (!cityWalkable(x, y)) continue; city.x = x; city.y = y; break; }
        setZoomAt(2.4); try { camHold(); } catch (e) {} render(); await sl(400); render();
        /* WORLD 28 12/6 (VAMILY rule 545, his 'nobody gives a fuck about the mob gate'): the gate is not a thing; no post of its own is
           drawn at the door and none is a hit. A finger where its men stood, over the town's building, is on the town */
        var h = BohemiaGangPosts.hits.filter(function (k) { return k.id === G.id; })[0], t = MAP_TOWN_HIT.filter(function (k) { return k.name === G.town; })[0];
        if (h || !t || !t.bld) { if (h) { out = { gate: G.id, drawnHit: true }; break; } continue; }
        var gq = iso(G.x, G.y, window.__MAP_OXY.ox, window.__MAP_OXY.oy), cx = gq.sx, cy = gq.sy + TH / 2 - 14 * MAP_PEOPLE_K; if (!mapIn(t.bld, cx, cy, 2)) continue;
        BohemiaGangPosts.sel = null; window.__MAP_TAP = null; mapTapWhat(cx, cy); var a = { sel: BohemiaGangPosts.sel, tap: window.__MAP_TAP && window.__MAP_TAP.what };
        BohemiaGangPosts.sel = null; try { travelStop(); } catch (e) {} window.__MAP_TAP = null;
        var px = t.plate ? t.plate.x + t.plate.w / 2 : null, py = t.plate ? t.plate.y + t.plate.h / 2 : null; if (px != null) mapTapWhat(px, py);
        out = { gate: G.id, under: true, a: a, b: window.__MAP_TAP && { what: window.__MAP_TAP.what, name: window.__MAP_TAP.name } }; try { travelStop(); } catch (e) {} }
      return out; });
    ok('G11 THE GATE IS NOT A THING (rule 545, re-aimed from 533(a) by WORLD 28): no gate post is drawn or hit at a town\'s door; a finger where its men stood is the town (' + JSON.stringify(g11 && g11.a) + '); the town\'s name opens the town (' + JSON.stringify(g11 && g11.b) + ')',
       !!g11 && !g11.drawnHit && !g11.a.sel && g11.a.tap === 'town' && g11.b && g11.b.what === 'town');
    /* G12 (rule 533(a)): two places whose pictures overlap (laid on a town's own block: the map's hit list, the town's cell): a finger on
       the first one's middle opens it, never the one drawn after it (the loop used to return the last one drawn) */
    const g12 = await fr.evaluate(() => { var bs = ctBases(), n = Object.keys(bs)[0], b = bs[n]; render();
      var q = iso(b.x, b.y, window.__MAP_OXY.ox, window.__MAP_OXY.oy), keep = MAP_TOWN_HIT.slice();
      var A = { name: 'PLACE A', x: b.x, y: b.y, plate: null, bld: { x: q.sx - 30, y: q.sy - 30, w: 60, h: 60 } }, B = { name: 'PLACE B', x: b.x, y: b.y, plate: null, bld: { x: q.sx - 5, y: q.sy - 30, w: 60, h: 60 } };
      MAP_TOWN_HIT.length = 0; MAP_TOWN_HIT.push(A, B);
      var ra = mapTapWhich(q.sx + 4, q.sy), rb = mapTapWhich(q.sx + 21, q.sy), rm = mapTapWhich(q.sx + 12, q.sy);   /* both under the finger at +4 and +21 (the overlap is -5 to +30): the nearer middle each time */
      MAP_TOWN_HIT.length = 0; keep.forEach(function (t) { MAP_TOWN_HIT.push(t); });
      return { a: ra && ra.name, b: rb && rb.name, mid: rm && rm.name }; });
    ok('G12 THE NEAREST PLACE WINS (rule 533(a)): two overlapping places, the finger in the overlap: nearer the first one\'s middle opens ' + g12.a + ' (it used to open the one drawn last), nearer the second\'s ' + g12.b + ', just past halfway ' + g12.mid,
       g12.a === 'PLACE A' && g12.b === 'PLACE B' && g12.mid === 'PLACE A');
    const p1 = await WALK({ P, a: scene.a, b: scene.b, bar: 5, off: true });
    ok('P1 PLANTED: the posts off, the same walk at Hostile goes straight through (stopped ' + p1.stopped + ', at ' + p1.at + ')', !p1.stopped && p1.at[0] === scene.b[0] && p1.at[1] === scene.b[1]);
  } catch (e) { ok('the page ran [' + String(e && e.message || e).slice(0, 300) + ']', false); }
  const real = errs.filter(e => !/favicon|ResizeObserver/.test(e));
  ok('G10 nothing threw', real.length === 0, real.slice(0, 3).join(' | '));
  try { await d.browser.close(); } catch (e) {}
  done();
})();
