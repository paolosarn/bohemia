#!/usr/bin/env node
/* ==========================================================================
   THE WEB AT HIS DOOR  (HOME BASE 9, 12/6/26, VAMILY rule 527; rules 526, 499(h), 495, 542, 556)

   PAOLO 12/6 (rule 527): 'I wanna see them really interact with each other more, like the leaders of settlements interacting with each
   other... I want the world to feel like it's interacting with each other too.' The brief: when the leaders' web touches his place, an
   envoy can come to his door and a feud can reach it. Research and the cooked design: records/BOHEMIA_HOME_BASE_THE_WEB_AT_HIS_DOOR_12_6_26.md.
   MEASURED BEFORE: the web left his place out on purpose (bohemia_leaders_live.js towns(): mine(n)); nothing of it ever came to his gate.

   ENGINE (engine/bohemia_home.js call*, pure; words and numbers home_base.json callers):
     W1  a feud between two towns near his place calls a SIDE man from the nearer; a trade calls an ASK man; acts between far towns call
         nobody; one man at a time; he waits wait_days, then he is gone and his town counts a no; kept with his place
     W2  the answers: a side moves both bars (favor, offensive action) and owes the other town's crew; NOBODY'S moves both a little and owes
         nobody; GIVE takes the goods (refused when short); a second NO to one town owes its crew
   ON THE DEMO, upright and sideways, every finger a real tap:
     W3  a feud between the two towns nearest his place: the man stands at his gate on the footage; a real tap on him opens his face, his
         name, the ask, and three choices at 44 points, laid along the bottom, never under the phone
     W4  a real tap on the nearer town's side: both towns' bars hear it, a crew from the other town is walking at his place (the raid's own
         party), the man is gone from the footage, the sheet says what happens next from the same mouth
     W5  THE REAL WEB: the leaders' web loaded, the map's own clock walks days and the web's acts reach his place's record (seen moves)
   PLANTED: his place left out of the web again (no town near): no man at the gate, W3 reads red.
   Run: node gates/the_web_at_his_door_gate.js [--engine] [--only phone_portrait]
   ========================================================================== */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && !g ? '  [' + String(x).slice(0, 700) + ']' : '')); };
const done = () => { console.log('THE WEB AT HIS DOOR: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };

/* ---------------- ENGINE ---------------- */
const H = require(path.join(ROOT, 'engine/bohemia_home.js'));
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/home_base.json'), 'utf8'));
H.setData(DATA);
const C = DATA.callers;
console.log('ENGINE');
{ const near = { Reds: 5, Blues: 9, Far: 40, Farther: 50 };
  const r = H.make('W'); H.plant(r, { x: 1, y: 1 }, 1, null);
  const t0 = H.callTick(r, [{ n: 0, day: 1, act: 'trade', a: 'Far', b: 'Farther' }], near, 1);
  const t1 = H.callTick(r, [{ n: 0, day: 1, act: 'trade', a: 'Far', b: 'Farther' }, { n: 1, day: 2, act: 'feud', a: 'Blues', b: 'Reds' }, { n: 2, day: 2, act: 'trade', a: 'Reds', b: 'Far' }], near, 2);
  ok('W1 far towns call nobody (' + JSON.stringify(t0.opened) + '); a feud next door calls a SIDE man from the nearer (' + JSON.stringify(t1.opened) + '), one at a time (the trade the same day waits)',
    !t0.opened && t1.opened && t1.opened.kind === 'side' && t1.opened.town === 'Reds' && t1.opened.other === 'Blues' && H.callsOf(r).seen === 2);
  const back = H.load(H.save(r), 'W'); ok('W1 kept with his place (saved and loaded: ' + JSON.stringify(back.calls && back.calls.open && back.calls.open.town) + ')', back.calls && back.calls.open && back.calls.open.town === 'Reds');
  const t2 = H.callTick(r, [], near, 2 + C.wait_days);
  ok('W1 ' + C.wait_days + ' days unanswered: he goes home (' + JSON.stringify(t2.left && t2.left.town) + '), the Reds count a no (' + JSON.stringify(H.callsOf(r).no) + ')', t2.left && t2.left.town === 'Reds' && !H.callsOf(r).open && H.callsOf(r).no.Reds === 1);
  const r2 = H.make('W2'); H.plant(r2, { x: 1, y: 1 }, 1, null);
  H.callTick(r2, [{ n: 5, day: 3, act: 'feast', a: 'Reds', b: 'Far' }], near, 3);
  const ch = H.callChoices(H.callsOf(r2).open, { food: 1 }), short = H.callAnswer(r2, 'give', { food: 1 });
  const give = H.callAnswer(r2, 'give', { food: 5 });
  ok('W2 a feast next door asks for ' + JSON.stringify(C.ask.feast.goods) + ': short (1 food) the GIVE is dark (' + short.why + '); with 5: given, the Reds hear ' + JSON.stringify(give.hear) + ', the goods ' + JSON.stringify(give.take),
    ch.length === 2 && ch[0].off && !short.ok && short.why === 'SHORT' && give.ok && give.take.food === 2 && give.hear[0].town === 'Reds' && give.hear[0].act === C.rel.give);
  const r3 = H.make('W3'); H.plant(r3, { x: 1, y: 1 }, 1, null);
  H.callTick(r3, [{ n: 1, day: 2, act: 'feud', a: 'Blues', b: 'Reds' }], near, 2);
  const side = H.callAnswer(r3, 'a', {}), owed = H.callOwed(r3);
  ok('W2 a side: the Reds ' + side.hear[0].act + ', the Blues ' + side.hear[1].act + '; the Blues owe a crew (' + owed.join(',') + ')', side.ok && side.hear[0].town === 'Reds' && side.hear[0].act === C.rel.side && side.hear[1].town === 'Blues' && side.hear[1].act === C.rel.against && owed.join() === 'Blues');
  const r4 = H.make('W4'); H.plant(r4, { x: 1, y: 1 }, 1, null);
  H.callTick(r4, [{ n: 1, day: 2, act: 'feud', a: 'Blues', b: 'Reds' }], near, 2); const nob = H.callAnswer(r4, 'nobody', {});
  H.callTick(r4, [{ n: 2, day: 5, act: 'trade', a: 'Reds', b: 'Far' }], near, 5); H.callAnswer(r4, 'no', {});
  H.callTick(r4, [{ n: 3, day: 9, act: 'trade', a: 'Reds', b: 'Far' }], near, 9); const no2 = H.callAnswer(r4, 'no', {});
  ok('W2 NOBODY\'S: both hear ' + nob.hear.map(h => h.act).join(', ') + ' and nobody comes; a second NO to the Reds owes their crew (' + no2.crew + ')', nob.ok && nob.hear.length === 2 && !nob.crew && no2.ok && no2.crew === 'Reds' && H.callOwed(r4).join() === 'Reds'); }
if (process.argv.includes('--engine')) done();

/* ---------------- ON THE DEMO ---------------- */
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const ONLY = arg('--only');
const PROFS = ['phone_portrait', 'phone_landscape'].filter(p => !ONLY || p === ONLY);
async function setUp(F, planted) {
  return F.evaluate((planted) => { try { loopClose(); } catch (e) {} DAY.day = 2;
    const x0 = city.x, y0 = city.y; let at = null;
    for (let r = 2; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && ch.g.ok) { at = [ch.x, ch.y]; break; } }
    BohemiaHomeMap.plantAt(at[0], at[1]); const w = wagonGet() || {}; w.tape = 30; w.food = 12; wagonPut(w);
    const near = homeNear(), two = Object.keys(near).sort((a, b) => near[a] - near[b]).slice(0, 2);
    /* the web's own act shape, a feud between the two towns nearest his place, handed to the map's own rules on the map's own day */
    const res = BohemiaHome.callTick(BohemiaHomeMap.rec(), [{ n: 9000, day: DAY.day, act: 'feud', a: two[1], b: two[0] }], planted ? {} : near, DAY.day); BohemiaHome.callsOf(BohemiaHomeMap.rec()).seen = -1; homeSave();   /* the gate's act was not the web's: the web's own acts are still unread */
    return { at, two, near: two.map(t => near[t]), opened: res.opened, call: BohemiaHomeMap.state().call }; }, !!planted);
}
async function openHis(P, F) {
  await F.evaluate(() => { const bs = ctBases(), n = BohemiaBetween.mine(), t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); });
  let fr = null; for (let i = 0; i < 80 && !fr; i++) { await P.waitForTimeout(400); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!(window.__HOME_FEED && window.__HOME_FEED.on); } catch (e) { return false; } }).catch(() => false)) { fr = x; break; } }
  if (!fr) return null;
  for (let i = 0; i < 40; i++) { if (await fr.evaluate(() => !document.getElementById('arrive')).catch(() => false)) break; await P.waitForTimeout(250); }
  await P.waitForTimeout(3500); return fr;
}
const SHEET = () => { const sc = document.getElementById('scene').getBoundingClientRect(), sh = document.getElementById('sheet').getBoundingClientRect();
  const cut = (e) => [e].concat([...e.querySelectorAll('*')]).some(x => x.scrollWidth > x.clientWidth + 1 && getComputedStyle(x).overflowX !== 'visible');
  const btn = [...document.querySelectorAll('#sbody [data-call]')].filter(b => b.offsetParent).map(b => { const r = b.getBoundingClientRect(); return { id: b.dataset.call, t: b.textContent.replace(/\s+/g, ' ').trim(), h: Math.round(r.height), off: !!b.disabled, cut: cut(b), on: r.left >= sc.left - 1 && r.right <= sc.right + 1 && r.top >= sc.top - 1 && r.bottom <= sc.bottom + 1, x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
  const say = document.querySelector('#sbody .say p'), nm = document.querySelector('#sbody .say .nm');
  const phone = (function () { try { const ph = window.top.document.getElementById('bohphone'); if (!ph) return false; const cs = window.top.getComputedStyle(ph); return !ph.classList.contains('away') && cs.display !== 'none' && +cs.opacity > .05; } catch (e) { return false; } })();
  return { side: sc.width > sc.height, W: Math.round(sc.width), H: Math.round(sc.height), S: [sh.left - sc.left, sh.top - sc.top, sh.right - sc.left, sh.bottom - sc.top].map(Math.round), on: document.getElementById('sheet').classList.contains('on'), name: nm ? nm.textContent : '', say: say ? say.textContent : '', btn, phone, talk: window.__HOME_CALLER || null }; };

(async () => {
  for (const prof of PROFS) {
    console.log('ON THE DEMO, ' + prof);
    const run = async (planted) => {
      const d = await drive.open({ profile: prof, keepCards: true, beforeTap: async (pg) => {
        for (let i = 0; i < 120; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
        await pg.waitForTimeout(1500); await throughTheTitle(pg); await pg.waitForTimeout(1800); } });
      const P = d.page, F = d.fr;
      for (let i = 0; i < 60; i++) { if (await F.evaluate(() => !!(window.BohemiaHome && BohemiaHome.data() && window.BohemiaHomeMap && typeof homeNear === 'function')).catch(() => false)) break; await P.waitForTimeout(250); }
      const set = await setUp(F, planted), fr = await openHis(P, F);
      const at = fr ? await fr.evaluate(() => window.__HOME_CALLER_AT ? window.__HOME_CALLER_AT() : null) : null;
      return { d, P, F, set, fr, at };
    };
    const A = await run(false), { P, F, fr } = A;
    ok('W3 a feud between ' + A.set.two.join(' and ') + ' (' + A.set.near.join(', ') + ' blocks): the man from ' + (A.set.call && A.set.call.town) + ' stands at his gate on the footage (' + JSON.stringify(A.at) + ')', !!fr && !!A.set.call && A.set.call.town === A.set.two[0] && !!A.at, JSON.stringify(A.set));
    const SHOT = async (nm) => { if (process.env.WEB_SHOTS) await P.screenshot({ path: path.join(process.env.WEB_SHOTS, prof + '_' + nm + '.png') }); };   /* the card's pictures, when asked */
    if (fr && A.at) { await SHOT('0_gate');
      const fb = await (await fr.frameElement()).boundingBox();
      await P.touchscreen.tap(fb.x + A.at.x, fb.y + A.at.y);
      for (let i = 0; i < 20; i++) { await P.waitForTimeout(200); if (await fr.evaluate(() => !!window.__HOME_CALLER && document.querySelectorAll('#sbody [data-call]').length > 0)) break; }
      await P.waitForTimeout(1000);
      const s3 = await fr.evaluate(SHEET); await SHOT('1_man');
      const laid = s3.side ? s3.S[2] - s3.S[0] >= s3.W * .9 && s3.S[3] >= s3.H - 2 : s3.S[3] >= s3.H - 2;
      ok('W3 a real tap on him: "' + s3.name + '": "' + s3.say + '"; ' + s3.btn.map(b => b.t + ':' + b.h).join(' | ') + '; along the bottom, the phone aside, nothing cut',
        s3.on && /SENDS HIM/.test(s3.name) && /Whose side/.test(s3.say) && s3.btn.length === 3 && s3.btn.every(b => b.h >= 44 && b.on && !b.cut && !b.off) && laid && !s3.phone, JSON.stringify(s3));
      /* W4: the nearer town's side */
      const before = await F.evaluate(two => two.map(t => BohemiaJobKinds.standing(t)), A.set.two);
      const a = s3.btn.filter(b => b.id === 'a')[0]; if (a) await P.touchscreen.tap(fb.x + a.x, fb.y + a.y);
      for (let i = 0; i < 20; i++) { await P.waitForTimeout(200); if (await F.evaluate(() => !!(window.__HOME_CALL && window.__HOME_CALL.answered))) break; }
      await P.waitForTimeout(1200);
      const after = await F.evaluate(two => ({ bars: two.map(t => BohemiaJobKinds.standing(t)), sent: window.__HOME_CREW_SENT || [], crews: (partiesAll() || []).filter(p => p && p.raid && p.from && !p.arrived).map(p => p.from.faction), call: BohemiaHomeMap.state().call }), A.set.two);
      await SHOT('2_side'); const s4 = await fr.evaluate(SHEET), gone = await fr.evaluate(() => !(window.__HOME_CALLER_AT && window.__HOME_CALLER_AT()));
      ok('W4 a real tap on ' + A.set.two[0].toUpperCase() + ': bars ' + before.map(Math.round).join('/') + ' -> ' + after.bars.map(Math.round).join('/') + '; a crew from ' + after.sent.map(s => s.from).join(',') + ' walking at his place (' + after.crews.join(',') + '); the man gone (' + gone + '); "' + s4.say + '"',
        after.bars[0] > before[0] && after.bars[1] < before[1] && after.sent.some(s => s.from === A.set.two[1]) && after.crews.indexOf(A.set.two[1]) >= 0 && gone && !after.call && new RegExp(A.set.two[1]).test(s4.say) && s4.btn.length === 0, JSON.stringify({ before, after, s4 }));
    }
    /* W5: the real web on the map's own clock */
    const w5 = await F.evaluate(async () => { for (let i = 0; i < 40 && !(window.BohemiaLeadersLive && BohemiaLeadersLive.ready()); i++) await new Promise(r => setTimeout(r, 250));
      const r = BohemiaHomeMap.rec(), s0 = BohemiaHome.callsOf(r).seen; for (let i = 0; i < 4 * 24; i++) advance(60);
      return { ready: !!(window.BohemiaLeadersLive && BohemiaLeadersLive.ready()), s0, s1: BohemiaHome.callsOf(r).seen, acts: BohemiaLeaders.acts(BohemiaLeadersLive.web(), 1, DAY.day).length, day: DAY.day }; });
    ok('W5 THE REAL WEB: loaded (' + w5.ready + '), ' + w5.acts + ' acts by day ' + w5.day + ', his place has read them (seen ' + w5.s0 + ' -> ' + w5.s1 + ')', w5.ready && w5.acts > 0 && w5.s1 > w5.s0, JSON.stringify(w5));
    await A.d.close();
    /* PLANTED */
    const B = await run(true);
    ok('P planted: his place left out of the web (no town near): no man at the gate (' + JSON.stringify(B.at) + '), W3 reads red', !B.at && !B.set.call, JSON.stringify(B.set));
    await B.d.close();
  }
  done();
})().catch(e => { console.error(e); process.exit(1); });
