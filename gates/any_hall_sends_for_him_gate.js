/* ANY HALL SENDS FOR HIM  (CREW THREE 12/16/26, VAMILY rule 670(g), ask row 1320)

   PAOLO 12/16, on getting his let-go men back from the nearest town's shelter line: 'At any settlement i dont remember the settlement i
   kicked them nearby idk'. ANY TOWN'S HALL lists every man he let go who is still waiting, each with his face, level, nights waited, what
   he owes and the town whose shelter line he stands in; TAKE BACK works from any hall (the keeper sends word and the man is back), the
   same price (first_night + per_night a night, records/target/bb/shelter_line.json); the nights and the 10-night limit unchanged. Built on
   CREW TWO's THE SHELTER LINE (engine/bohemia_shelter_line.js all() and takeBack's from; slices/BOHEMIA_SETTLEMENT_SCREEN.html
   __ANY_HALL_SENDS_FOR_HIM__; record records/BOHEMIA_CREW_THREE_ANY_HALL_SENDS_FOR_HIM_12_16_26.md).

   HEADLESS, the engine on a store of its own:
     A1 all() from BOULDER CITY's hall: the man in BOULDER CITY's line and the man in HENDERSON's line both, each with his own town,
        this town's first; here() still this town's only (the picture's line)
     A2 a man past his nights, a man gone, the road's and the bill's men: in nobody's list (the nights and the limit unchanged)
     A3 takeBack from BOULDER CITY for HENDERSON's man: the price is first_night + per_night x nights, the same as from his own hall; his
        record whole in the hired row (level, xp, perks, his numbers less the nights); far, and the keeper's line says where word went
     A4 the old fault's man already claimed by one town: listed in another town's list, fresh, free, taken back from there
     A5 the words: the card's line names the town, HERE for this town's own; the file and the engine agree
     A6 PLANTED in the engine (all() swapped for here()): A1 red
   LIVE, the demo from his late save (day 52, his company and nine hired veterans), every press a finger (the mouse on the laptop), the
   phone upright, on its side and 1920x1080:
     L1 the crew screen: THE ROAD KNIGHT (a perk and XP of his own) let go, DISMISS, NOTHING: his row keeps his record and town A's line
     L2 three nights pass; town B (a different town with a hall) opened: he does NOT stand in B's picture, and B's hall lists him with
        A's name as the map's plate says it, his level, 3 NIGHTS and what he owes (2 + 2 x 3 from the file); the fault's veteran claimed
        by A is listed too, fresh, free; a fault's man nobody claimed yet joins B's own line (HERE)
     L3 TAKE BACK at B with a finger: the purse less by exactly that price; he is in the hired, out of the let-go list and every list;
        the keeper says word went to A
     L4 the crew screen: he is back whole: his level, his XP, his perk, his numbers less the three nights
     L5 his fault-lost veteran taken back from B for nothing
     L6 nothing thrown
   PLANTED (the phone upright): P1 the hall lists only its own line (__PLANT_HALL_HERE_ONLY): L2 red; P2 the shelter never paid
   (__PLANT_SHELTER_FREE): L3 red; P3 his record never laid back on (__PLANT_SHELTER_NO_RECORD): L4 red.
   node gates/any_hall_sends_for_him_gate.js [profile ...] [--headless] [--plant] */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const RED = [], PLANTED = {};
const ok = (m, g, x) => { g ? pass++ : (fail++, RED.push(m)); console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + String(x).slice(0, 320) + ']' : '')); return g; };
const J = JSON.parse(require('fs').readFileSync(path.join(ROOT, 'records/target/bb/shelter_line.json'), 'utf8'));
const price = (n) => (J.owe.first_night | 0) + (J.owe.per_night | 0) * n;

function headless(plant) {
  const tag = plant ? 'PLANT A6 ' : '';
  console.log('\nHEADLESS (engine/bohemia_shelter_line.js)' + (plant ? '  PLANT all() -> here()' : ''));
  const mem = {}; global.localStorage = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; } };
  delete require.cache[require.resolve(path.join(ROOT, 'engine/bohemia_shelter_line.js'))];
  const S = require(path.join(ROOT, 'engine/bohemia_shelter_line.js')), R = S.rules();
  const all = plant ? (day, town) => S.here(town, day) : S.all;
  const put = (k, v) => localStorage.setItem(k, JSON.stringify(v)), get = k => JSON.parse(localStorage.getItem(k) || 'null');
  const kept = { level: 6, xp: 3200, points: 1, perks: ['dodge'], stats: { hp: 60, fatigue: 100, resolve: 40 }, bgId: 'farmhand', gear: {}, look: 'person_town_5' };
  const G = R.gone_after_nights | 0;
  put('bohemia.walked.v1', [
    { name: 'JOE', look: 'person_town_5', dismissed: true, day: 48, why: 'let go', kept, line: { town: 'HENDERSON', since: 48 }, hiredRow: { name: 'JOE', background: 'farmhand', level: 6, hid: 'hj' } },
    { name: 'NED', look: 'person_town_2', dismissed: true, day: 51, why: 'let go', kept: Object.assign({}, kept, { level: 3 }), line: { town: 'BOULDER CITY', since: 51 } },
    { name: 'TOMAS REYES', look: 'person_town_3', dismissed: true, day: 50, line: { town: 'HENDERSON', since: 50, fresh: true, fault: true } },
    { name: 'STALE', dismissed: true, day: 30, why: 'let go', kept, line: { town: 'HENDERSON', since: 52 - G - 1 } },
    { name: 'LEFT', dismissed: true, day: 30, why: 'let go', kept, line: { town: 'HENDERSON', since: 40, gone: 50 } },
    { name: 'RUNNER', dismissed: true, day: 50, why: 'deserted', line: { town: 'HENDERSON', since: 50 } }]);
  put('bohemia.book.v1', { men: {}, fought: [{ d: 30, n: ['YOU', 'TOMAS REYES', 'ANA', 'BO'] }] });
  put('bohemia.climb.v1', { ANA: { level: 7 }, BO: { level: 5 } });
  const L = all(52, 'BOULDER CITY'), joe = L.find(x => x.name === 'JOE'), ned = L.find(x => x.name === 'NED'), tr = L.find(x => x.name === 'TOMAS REYES');
  ok(tag + 'A1 BOULDER CITY\'s hall lists HENDERSON\'s man and its own, each with his town, its own first', !!joe && !!ned && joe.town === 'HENDERSON' && !joe.here && ned.town === 'BOULDER CITY' && ned.here && L[0].name === 'NED', JSON.stringify(L.map(x => [x.name, x.town, x.here])));
  ok(tag + 'A1 here() is still this town\'s own line (the picture)', S.here('BOULDER CITY', 52).map(x => x.name).join() === 'NED');
  ok(tag + 'A2 past his nights, gone, or walked on his own: in nobody\'s list', !L.some(x => /STALE|LEFT|RUNNER/.test(x.name)) && S.all(52, 'HENDERSON').length === 3, JSON.stringify(L.map(x => x.name)));
  ok(tag + 'A2 the nights and the limit unchanged: JOE owes ' + price(4) + ' at 4 nights, leaves after ' + G, !!joe && joe.nights === 4 && joe.owes === price(4) && joe.left === G - 4 && S.all(48 + G + 1, 'X').every(x => x.name !== 'JOE'), joe && JSON.stringify([joe.nights, joe.owes, joe.left]));
  const tb = S.takeBack('JOE', 52, 'BOULDER CITY'), h = get('bohemia.hired.v1') || [], hj = h.find(x => x.name === 'JOE');
  ok(tag + 'A3 taken back from another town\'s hall: the same price, far, the keeper says where word went', !!tb && tb.owes === price(4) && tb.far === true && tb.town === 'HENDERSON' && /sent word to the HENDERSON/.test(tb.words) && new RegExp(price(4) + ' batteries').test(tb.words), tb && JSON.stringify([tb.owes, tb.far, tb.words]));
  ok(tag + 'A3 his record whole: level, xp, perks, his numbers less his nights', !!hj && hj.climb && hj.climb.level === 6 && hj.climb.xp === 3200 && hj.climb.perks[0] === 'dodge' && hj.stats.hp === 60 + tb.thin.hp && hj.stats.fatigue === 100 + tb.thin.fatigue && tb.thin.hp === -4, hj && JSON.stringify([hj.climb, hj.stats]));
  ok(tag + 'A3 out of the let-go list and every town\'s list', !(get('bohemia.walked.v1') || []).some(w => w.name === 'JOE') && !all(52, 'BOULDER CITY').some(x => x.name === 'JOE') && !S.all(52, 'HENDERSON').some(x => x.name === 'JOE'));
  ok(tag + 'A4 the fault\'s man claimed by HENDERSON is listed in BOULDER CITY\'s hall, fresh, free', !!tr && tr.fresh && tr.owes === 0 && tr.town === 'HENDERSON' && !tr.here, JSON.stringify(tr));
  const tt = S.takeBack('TOMAS REYES', 52, 'BOULDER CITY');
  ok(tag + 'A4 and taken back from there for nothing, at his fight-mates\' level', !!tt && tt.owes === 0 && tt.def.level === 5 && /sent word to the HENDERSON/.test(tt.words) && !/paid/.test(tt.words), tt && JSON.stringify([tt.owes, tt.def.level, tt.words]));
  const W = R.words;
  ok(tag + 'A5 the card\'s line names the town (HERE for this town\'s own), the keeper\'s far words, file = engine', /\{town\}/.test(J.words.sub) && J.words.where_here && /\{town\}/.test(J.words.back_far) && /\{owes\}/.test(J.words.back_far_paid) && Object.keys(J.words).every(k => JSON.stringify(W[k]) === JSON.stringify(J.words[k])) && S.townSay('Church', 'up') === 'CHURCH' && S.townSay('Church', 'the') === 'the Church');
  delete global.localStorage;
}

async function live(profile, plant) {
  console.log('\n' + profile + (plant ? '  PLANT ' + plant : ''));
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const { openCrew } = require(path.join(ROOT, 'tools/bohemia_open_the_crew.js'));
  const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const PL = { P1: 'HALL_HERE_ONLY', P2: 'SHELTER_FREE', P3: 'SHELTER_NO_RECORD' };
  let d;
  try { d = await drive.open({ profile, fog: false, engage: false, arm }); } catch (e) { ok(profile + ' the demo opened', false, String(e).slice(0, 160)); return; }
  const fr = d.fr, page = d.page, errs = [], mouse = profile === 'widescreen' || profile === 'laptop';
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  async function tapAt(x, y) { if (mouse) return page.mouse.click(x, y); try { await page.touchscreen.tap(x, y); } catch (e) { await page.mouse.click(x, y); } }
  const tag = profile + (plant ? ' ' + plant : '');
  try {
    if (plant) await page.evaluate((p) => { window['__PLANT_' + p] = true; }, PL[plant]);
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    const A = await fr.evaluate(() => { const t = startTownPick(); return t && t.name; });
    await fr.evaluate(([H, A]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
      /* his two veterans the old fault let go: one already claimed by town A's line (he opened A on BUILD 12/16q), one nobody claimed yet */
      const w = JSON.parse(localStorage.getItem('bohemia.walked.v1') || '[]');
      w.push({ name: 'TOMAS REYES', look: 'person_church_3', hired: true, dismissed: true, day: 51, line: { town: A, since: 52, fresh: true, fault: true } });
      w.push({ name: 'MIGUEL SOTO', look: 'person_town_3', hired: true, dismissed: true, day: 51 });
      localStorage.setItem('bohemia.walked.v1', JSON.stringify(w));
      const b = JSON.parse(localStorage.getItem('bohemia.book.v1') || '{}') || {}; b.fought = (b.fought || []).concat([{ d: 30, n: ['YOU', 'TOMAS REYES', 'DESI', 'RAUL'] }, { d: 40, n: ['YOU', 'TOMAS REYES', 'MIGUEL SOTO', 'DESI', 'RAUL'] }]); localStorage.setItem('bohemia.book.v1', JSON.stringify(b));
    }, [HIRES, A]);
    await page.waitForTimeout(2500);
    /* L1: let him go on the crew screen, a finger on his row and the phone's keys */
    await openCrew(page, fr, { mouse });
    let rf = null; for (let i = 0; i < 80 && !rf; i++) { rf = page.frames().find(f => /ROSTER_SCREEN/.test(f.url())); if (!rf) await page.waitForTimeout(250); }
    await rf.waitForFunction(() => window.BohemiaRosterScreen && BohemiaRosterScreen.state.crew.length > 8, null, { timeout: 30000 });
    await page.waitForTimeout(1000);
    const before = await rf.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew.find(x => x.name === 'THE ROAD KNIGHT'); m.perks = ['dodge']; m.points = Math.max(0, (m.points | 0) - 1); m.xp = (m.xp | 0) + 333; BohemiaRosterScreen.choose(S.crew.indexOf(m)); return { level: m.level, xp: m.xp, perks: m.perks.slice(), stats: Object.assign({}, m.stats) }; });
    const fb = await (await rf.frameElement()).boundingBox();
    const rowAt = (i) => rf.evaluate((i) => { const e = document.querySelector('[data-man="' + i + '"]'); e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, i);
    const press = async (t) => { const b = await page.evaluate((t) => { const e = [...document.querySelectorAll('#bohphone .crewp .ctabs button')].find(x => x.textContent.trim() === t && x.getBoundingClientRect().width > 0); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, t); if (!b) return false; await tapAt(b.x, b.y); await page.waitForTimeout(900); return true; };
    const i = await rf.evaluate(() => BohemiaRosterScreen.state.crew.findIndex(m => m.name === 'THE ROAD KNIGHT'));
    let c = await rowAt(i); await tapAt(fb.x + c.x, fb.y + c.y); await page.waitForTimeout(800); await press('DISMISS'); await press('NOTHING');
    const said = await rf.evaluate(() => document.getElementById('said').textContent);
    const j = await rf.evaluate(() => BohemiaRosterScreen.state.crew.length - 1);   /* and the last man, so the company has room for both to come back */
    c = await rowAt(j); await tapAt(fb.x + c.x, fb.y + c.y); await page.waitForTimeout(800); await press('DISMISS'); await press('NOTHING');
    const row = await fr.evaluate(() => (JSON.parse(localStorage.getItem('bohemia.walked.v1') || '[]')).find(w => w.name === 'THE ROAD KNIGHT') || null);
    ok(tag + ' L1 let go: his row keeps his record and town A\'s line (' + A + '), and the line says any hall can send for him', !!row && !!row.kept && row.kept.level === before.level && row.kept.xp === before.xp && (row.kept.perks || [])[0] === 'dodge' && row.line && row.line.town === A && new RegExp('shelter at (the )?' + A, 'i').test(said) && /Any town's hall can send for him/.test(said), JSON.stringify({ line: row && row.line, said }));
    await page.evaluate(() => { const b = document.querySelector('#bohphone .crewp .cdone'); if (b) b.click(); }); await page.waitForTimeout(1500);
    /* three nights pass, then a DIFFERENT town with a hall */
    await fr.evaluate(() => { DAY.day = 55; });
    const cands = await fr.evaluate((A) => { const bs = ctBases() || {}; return Object.keys(bs).filter(n => n !== A && !homeIsMine(n) && loopIsSettlement({ name: n, x: bs[n].x, y: bs[n].y })).map(n => ({ name: n, x: bs[n].x | 0, y: bs[n].y | 0, tier: (function () { try { return mapTierOf(n) || 'camp'; } catch (e) { return 'camp'; } })(), d: Math.hypot((bs[n].x | 0) - city.x, (bs[n].y | 0) - city.y) })).sort((a, b) => a.d - b.d); }, A);
    let tf = null, B = null;
    for (const t of cands.slice(0, 5)) {
      await fr.evaluate((t) => { try { loopClose(); } catch (e) {} loopOpenTown({ name: t.name, x: t.x, y: t.y, tier: t.tier, blocks: 0 }); }, t);
      let f0 = null; for (let k = 0; k < 160 && !f0; k++) { for (const f of page.frames().filter(f => /SETTLEMENT_SCREEN/.test(f.url()))) { const okk = await f.evaluate((n) => !!(window.__SHELTER && window.BohemiaSettlement && BohemiaSettlement._cam && BohemiaSettlement._cam().place === n), t.name).catch(() => false); if (okk) { f0 = f; break; } } if (!f0) await page.waitForTimeout(250); }
      if (!f0) continue;
      await page.waitForTimeout(2500);
      const hall = await f0.evaluate(() => !!(window.__SHELTER.town && window.__SHELTER.town())).catch(() => false);
      if (hall) { tf = f0; B = t.name; break; }
    }
    if (!tf) { ok(tag + ' L2 a different town with a hall opened', false, JSON.stringify(cands.map(c => c.name))); throw new Error('no town B'); }
    /* a person of a quest line may walk up in B as he walks in (the Mob: Wendell's stew row, the road's mouth card over the town);
       he answers it the way a player does before he goes to the hall (the card's own way out) */
    let mfb = { x: 0, y: 0 }; try { mfb = await (await fr.frameElement()).boundingBox() || mfb; } catch (e) {}
    const answer = async (tries) => { let n = 0; for (let k = 0; k < tries; k++) { const q = await fr.evaluate(() => { const c = document.querySelector('.rc'); if (!c || !(c.getBoundingClientRect().width > 0)) return null;
        const bs = [...c.querySelectorAll('.rcb button')].filter(b => b.getBoundingClientRect().width > 0 && !b.disabled); const b = bs.find(x => /somebody else|not now|walk on|leave it/i.test(x.textContent)) || bs[bs.length - 1]; if (!b) return null;
        const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }).catch(() => null);
      if (q) { await page.waitForTimeout(700); await tapAt(mfb.x + q.x, mfb.y + q.y); n++; await page.waitForTimeout(1200); continue; } if (n) return true; await page.waitForTimeout(500); } return n > 0; };   /* a finger, past the card's first beat (its guard) */
    await answer(20);
    await page.waitForTimeout(800);
    const lst = await tf.evaluate(() => window.__SHELTER.all()), post = await tf.evaluate(() => window.__SHELTER.post());
    const kn = lst.find(x => x.name === 'THE ROAD KNIGHT'), tm = lst.find(x => x.name === 'TOMAS REYES'), mg = lst.find(x => x.name === 'MIGUEL SOTO');
    await tf.evaluate(() => window.__SHELTER.hall()); await page.waitForTimeout(1500);
    const card = (n) => tf.evaluate((n) => { const r = document.querySelector('#sbody .shelf[data-name="' + n + '"]'); return r ? r.innerText.replace(/\s+/g, ' ') : null; }, n);
    const ck = await card('THE ROAD KNIGHT'), ct = await card('TOMAS REYES'), cm = await card('MIGUEL SOTO');
    const Aup = await tf.evaluate((A) => BohemiaShelter.townSay(A, 'up'), A);
    ok(tag + ' L2 he does not stand in ' + B + '\'s picture (he waits in ' + A + '\'s line)', !post.some(p => p.rid === 'back:THE ROAD KNIGHT'), JSON.stringify(post.map(p => p.rid)));
    ok(tag + ' L2 ' + B + '\'s hall lists him: ' + Aup + ', LEVEL ' + before.level + ', 3 NIGHTS, owes ' + price(3), !!kn && kn.town === A && kn.owes === price(3) && !!ck && new RegExp('LEVEL ' + before.level).test(ck) && /3 NIGHTS/.test(ck) && ck.indexOf(Aup) >= 0 && new RegExp('Owes the shelter ' + price(3) + ' batteries').test(ck), ck);
    ok(tag + ' L2 the fault\'s veteran claimed by ' + A + ' is listed here too, fresh, free; the one nobody claimed joins this line (HERE)', !!tm && tm.fresh && tm.owes === 0 && !!ct && ct.indexOf(Aup) >= 0 && /Owes nobody/.test(ct) && !!mg && mg.here && !!cm && /HERE/.test(cm), JSON.stringify([ct, cm]));
    const tfb = await (await tf.frameElement()).boundingBox();
    const at = async (sel) => tf.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; e.scrollIntoView({ block: 'center' }); const q = e.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2, dis: !!e.disabled }; }, sel);
    await answer(3);
    const bal0 = await tf.evaluate(() => window.__SHELTER.bats());
    let k1 = await at('#sbody .shelf[data-name="THE ROAD KNIGHT"] button.act'); await page.waitForTimeout(300); k1 = await at('#sbody .shelf[data-name="THE ROAD KNIGHT"] button.act');
    if (k1 && !k1.dis) { await tapAt(tfb.x + k1.x, tfb.y + k1.y); await page.waitForTimeout(1300); }
    const bal1 = await tf.evaluate(() => window.__SHELTER.bats()), back = await tf.evaluate(() => window.__SHELTER_BACK || null);
    const store = await tf.evaluate(() => ({ walked: (JSON.parse(localStorage.getItem('bohemia.walked.v1') || '[]')).map(w => w.name), hired: (JSON.parse(localStorage.getItem('bohemia.hired.v1') || '[]')).map(h => h.name + (h.climb ? '*' : '')) }));
    const lst2 = await tf.evaluate(() => window.__SHELTER.all()), keeper = await tf.evaluate(() => (document.querySelector('#sbody') || {}).innerText || '');
    ok(tag + ' L3 TAKE BACK at ' + B + ': the purse is ' + price(3) + ' less, he is in the hired, out of the let-go list and every list', bal0 - bal1 === price(3) && store.hired.indexOf('THE ROAD KNIGHT*') >= 0 && store.walked.indexOf('THE ROAD KNIGHT') < 0 && !lst2.some(x => x.name === 'THE ROAD KNIGHT'), JSON.stringify([bal0 - bal1, store]));
    ok(tag + ' L3 the keeper says word went to ' + A + ' and what was paid', /I sent word to/.test(keeper) && keeper.toUpperCase().indexOf(Aup) >= 0 && new RegExp('paid the shelter ' + price(3) + ' batteries').test(keeper), keeper.replace(/\s+/g, ' ').slice(0, 220));
    let k2 = await at('#sbody .shelf[data-name="TOMAS REYES"] button.act'); await page.waitForTimeout(300); k2 = await at('#sbody .shelf[data-name="TOMAS REYES"] button.act');
    const bal2 = await tf.evaluate(() => window.__SHELTER.bats());
    if (k2 && !k2.dis) { await tapAt(tfb.x + k2.x, tfb.y + k2.y); await page.waitForTimeout(1300); }
    const store2 = await tf.evaluate(() => (JSON.parse(localStorage.getItem('bohemia.hired.v1') || '[]')).map(h => h.name)), bal3 = await tf.evaluate(() => window.__SHELTER.bats());
    ok(tag + ' L5 his fault-lost veteran taken back from ' + B + ' for nothing', store2.indexOf('TOMAS REYES') >= 0 && bal2 === bal3, JSON.stringify([store2, bal2 - bal3]));
    /* L4: the crew screen, he is back whole */
    await tf.evaluate(() => { try { const c = document.querySelector('#sheet.on .close, #sheet.on [data-close]'); if (c) c.click(); } catch (e) {} }); await page.waitForTimeout(600);
    await fr.evaluate(() => { if (window.BohemiaCrewDoor && !BohemiaCrewDoor.isOpen()) BohemiaCrewDoor.open(); });
    let rf2 = null; for (let k = 0; k < 120 && !rf2; k++) { for (const f of page.frames().filter(f => /ROSTER_SCREEN/.test(f.url()))) { const okk = await f.evaluate(() => !!(window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready && BohemiaRosterScreen.state.crew.some(m => /^THE ROAD KNIGHT/.test(m.name)))).catch(() => false); if (okk) { rf2 = f; break; } } if (!rf2) await page.waitForTimeout(250); }
    const after = rf2 ? await rf2.evaluate(() => { const m = BohemiaRosterScreen.state.crew.find(x => /^THE ROAD KNIGHT/.test(x.name)); return { level: m.level, xp: m.xp, perks: m.perks.slice(), stats: Object.assign({}, m.stats) }; }) : null;
    const th = (back && back.thin) || { hp: 0, fatigue: 0 }, want = Object.assign({}, before.stats);
    if (typeof want.hp === 'number') want.hp = Math.max(1, want.hp + (th.hp | 0)); if (typeof want.fatigue === 'number') want.fatigue = Math.max(1, want.fatigue + (th.fatigue | 0));
    ok(tag + ' L4 the crew screen: he is back whole, his level, XP, perk, his numbers less the three nights (' + th.hp + ')', !!after && th.hp === -3 && after.level === before.level && after.xp === before.xp && JSON.stringify(after.perks) === JSON.stringify(before.perks) && JSON.stringify(after.stats) === JSON.stringify(want), JSON.stringify({ before, after, th }));
    ok(tag + ' L6 nothing thrown', errs.length === 0, JSON.stringify(errs.slice(0, 3)));
  } catch (e) { ok(tag + ' the walk ran', false, String(e.stack || e).slice(0, 300)); }
  await d.close();
}

(async () => {
  const args = process.argv.slice(2), profs = args.filter(a => !a.startsWith('--'));
  headless();
  { const pp = pass, ff = fail, r0 = RED.length; headless(true); const reds = RED.slice(r0); pass = pp; fail = ff; RED.length = r0;
    console.log('  (planted A6: ' + reds.length + ' red)'); ok('A6 the engine\'s all() swapped for here() turns A1 red', reds.some(m => / A1 /.test(m))); }
  if (args.includes('--headless')) { console.log('\n' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); }
  for (const p of (profs.length ? profs : ['phone_portrait', 'phone_landscape', 'widescreen'])) await live(p);
  if (!profs.length || args.includes('--plant')) {
    const LEG = { P1: 'L2', P2: 'L3', P3: 'L4' };
    for (const P of ['P1', 'P2', 'P3']) { const pp = pass, ff = fail, r0 = RED.length; await live('phone_portrait', P); const reds = RED.slice(r0);
      console.log('  (planted ' + P + ': ' + reds.length + ' red: ' + reds.map(m => (m.match(/ (L\d) /) || [])[1]).join(', ') + ')'); pass = pp; fail = ff; RED.length = r0; PLANTED[P] = reds.some(m => m.indexOf(' ' + LEG[P] + ' ') >= 0); }
    ok('P1 a hall that lists only its own line turns L2 red', PLANTED.P1); ok('P2 a man taken back for nothing turns L3 red', PLANTED.P2); ok('P3 his record never laid back on turns L4 red', PLANTED.P3);
  }
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
