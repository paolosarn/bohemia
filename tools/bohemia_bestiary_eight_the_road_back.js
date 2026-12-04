#!/usr/bin/env node
/* ============================================================================
   BESTIARY 8: THE ROAD BACK, FROM HIS SEAT (VAMILY rule 500(a)(c): 'it can be hard, but it doesn't have to be impossible where I have
   to keep re-rolling my saves'; ask row 864, EYES 4 12/4: 'after one lost road card the five-man company is ONE man for a month and loses
   4 fights in a row').
   The demo (or the alpha, BACK_PAGE=alpha) through THE STRANGER'S KIT (tools/bohemia_eyes_stranger_kit.js: the boot, the taps, the frames),
   upright, a new game through the door; then EYES' own swap (tools/bohemia_eyes_every_door_fights.js): his company becomes five killers of
   level 8 in late kit (records/eyes_every_door_12_01/crew5_L8_late.json, BACK_CO), both clocks to day 40, his name at 500.
     1. THE LOSS: the road's shakedown card through the map's own roadContactFight, the meet card ENGAGED, AUTO at 4x to the end (the card
        as he meets it); no wipe, the toll crew's card with HIS MEN STANDING STILL (STAGED: every turn of his passed with the fight's own
        endTurn, the way a man who does not know how to fight loses; said so in the row), then the shakedown again the same way.
     2. WHAT THE WIPE LEFT HIM: the map's own __WIPE_WOKE (the town, the men taken, the rescue job), his hitpoints (BohemiaCondition), his
        batteries, the men he has, and what the map's own partyMath asks of him now (one, two and three skulls, a road crew).
     3. THE ROAD BACK: the rescue job, through the map's own door (he stands on its spot, loopArrived, the meet card ENGAGED, AUTO), first
        AT ONCE, then after he rests in the town (BACK_REST hours a try, the map's own camp and clock), up to BACK_TRIES tries; each try's
        board read at the bell (theirs, their kinds, their dress day, his men and his blood) and how it ended.
   node tools/bohemia_bestiary_eight_the_road_back.js <outdir>      writes <outdir>/back.json (+ the kit's walk.json, stills)
   Nothing in the game reads this.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const K = require('./bohemia_eyes_stranger_kit.js');
const ROOT = path.join(__dirname, '..');
const OUT = process.argv[2] || '/tmp/bestiary8_back';
const DAY = +(process.env.BACK_DAY || 40), CLOUT = +(process.env.BACK_CLOUT || 500);
const CO = process.env.BACK_CO || path.join(ROOT, 'records/eyes_every_door_12_01/crew5_L8_late.json');
const REST = +(process.env.BACK_REST || 24), TRIES = +(process.env.BACK_TRIES || 4);
const ENGAGE = "setInterval(function(){ try { if (window.MEET && MEET.up && window.MEET_DONE) { window.__BACK_ENGAGED = (window.__BACK_ENGAGED|0) + 1; MEET_DONE(true); } } catch (e) {} }, 250);";

(async () => {
  const k = await K.open({ out: OUT, page: process.env.BACK_PAGE === 'alpha' ? 'alpha' : 'demo', cpu: +(process.env.BACK_CPU || 1) });
  await k.ctx.addInitScript({ content: ENGAGE });
  const { log, wait, until, city } = k;
  const out = { day: DAY, clout: CLOUT, company: path.basename(CO), loss: [], woke: null, after: null, back: [] };
  const save = () => fs.writeFileSync(path.join(OUT, 'back.json'), JSON.stringify(out, null, 1));
  const d = await k.door(); if (!d.inGame) { log('never reached the first town'); out.error = 'door'; save(); await k.finish(); process.exit(1); }
  await wait(3000);
  const co = JSON.parse(fs.readFileSync(CO, 'utf8'));
  await k.page.evaluate(([co, clout]) => { localStorage.setItem('bohemia.company.v1', JSON.stringify(co)); localStorage.removeItem('bohemia.company.line.v1'); localStorage.setItem('bohemia.hired.v1', '[]');
    localStorage.setItem('bohemia.renown.v1', JSON.stringify({ score: clout, keys: [], log: [] })); }, [co, CLOUT]);
  await city().evaluate((D) => { T.day = D; if (typeof DAY !== 'undefined' && DAY) DAY.day = D; }, DAY);
  /* out of a town the way he walks out: LEAVE wherever the glass draws it (the phone or the town's own screen) */
  const leave = async () => { for (let i = 0; i < 6; i++) { if (!(await city().evaluate(() => !!LOOP.open).catch(() => false))) return true; const b = await k.findText('button', '^LEAVE$'); if (b) await k.tap(b); await wait(2500); }
    return !(await city().evaluate(() => !!LOOP.open).catch(() => true)); };
  await leave(); await wait(2000);

  /* what the map asks of him as he stands: the one door's own partyMath, the men he has, his blood, his batteries */
  const READ = () => {
    const o = {};
    try { o.men = crewCount(); } catch (e) {}
    try { o.strength = BohemiaJobKinds.strength(); } catch (e) {}
    try { o.asks = [1, 2, 3].map(s => { const p = partyMath('job', { skulls: s }); return { skulls: s, count: p.count, dress: p.days }; });
      const r = partyMath('roaming', { comes: true, x: city.x, y: city.y, key: 'road:back' }); o.asks.push({ road: true, count: r.count, dress: r.days, line: r.line }); } catch (e) { o.asksErr = String(e).slice(0, 120); }
    try { const C = JSON.parse(localStorage.getItem('bohemia.condition.v1') || '{}'); const y = (C.men || {}).YOU || Object.values(C.men || {}).filter(m => m && m.main)[0];
      o.you = y ? { hpMax: y.hpMax, hp: y.hpMax - (y.lostHp | 0) } : null; } catch (e) {}
    try { o.batteries = BohemiaPurse.balance(purseGet(), 'electricity'); } catch (e) {}
    try { o.day = DAY.day; o.min = Math.round(DAY.min); } catch (e) {}
    try { o.held = LOOP.held.map(j => ({ id: j.id, title: j.title, skulls: j.skulls, rescue: !!j.rescue, at: j.target })); } catch (e) {}
    try { o.taken = crewTaken(); } catch (e) {}
    try { o.town = LOOP.open ? LOOP.open.name : null; } catch (e) {}
    return o; };
  /* one fight handed over, played to its end: the board at the bell, AUTO (or his men standing still), the end, LEAVE */
  const play = async (label, fire, still) => {
    await leave();
    for (const f of k.page.frames()) { if (!/BOHEMIA_FIGHT\.html/.test(f.url())) continue; await f.evaluate(() => { try { if (FIGHT.S) FIGHT.S.__backOld = 1; } catch (e) {} }).catch(() => {}); }
    const fired = await city().evaluate(fire).catch(e => 'THREW ' + String(e).slice(0, 120));
    const F = await until(async () => { const f = await k.fightNow(); if (!f) return null; return await f.evaluate(() => (typeof FIGHT !== 'undefined' && FIGHT.S && !FIGHT.S.__backOld && FIGHT.S.units && FIGHT.S.units.length) ? true : null).catch(() => null) ? f : null; }, 60000);
    if (!F) { log(label, '| fired', JSON.stringify(fired), '| NO FIGHT CAME'); return { label, fired, fight: null }; }
    await wait(1500);
    const bell = await F.evaluate(() => { const U = FIGHT.S.units, them = U.filter(u => u.side !== 'you'), mine = U.filter(u => u.side === 'you'), kinds = {};
      them.forEach(u => { kinds[u.kind] = (kinds[u.kind] || 0) + 1; });
      return { them: them.length, mine: mine.length, kinds, dress: FIGHT.S.days, theirHp: them.reduce((a, u) => a + (u.hpMax || 0), 0), myHp: mine.map(u => u.hp + '/' + u.hpMax).join(' ') }; });
    await wait(7000); const bellPic = await k.shot(label + ' at the bell');   /* the camera down on the board, both sides standing */
    if (still) await F.evaluate(() => { window.__BACK_STILL = setInterval(function () { try { if (FIGHT.S.deploy) FIGHT.startFight(); const u = FIGHT.current(); if (u && u.side === 'you' && !FIGHT.S.over) FIGHT.endTurn(u); } catch (e) {} }, 120); });
    else await F.evaluate(() => { try { UI.auto = true; UI.hand = 4; } catch (e) {} });
    const over = await until(async () => { const f = await k.fightNow(); if (!f) return 'closed'; return await f.evaluate(() => FIGHT.S.over ? (FIGHT.S.result || 'over') : null).catch(() => null); }, 240000);
    let lost = null; try { const f = await k.fightNow(); if (f) lost = await f.evaluate(() => { const m = FIGHT.S.units.filter(u => u.side === 'you'); return { dead: m.filter(u => u.dead).length, down: m.filter(u => u.down).length, fled: m.filter(u => u.fled).length }; }); } catch (e) {}
    const row = { label, fired, still: !!still, bell, bellPic, result: over || 'NOT OVER IN 240 s', lost };
    log(label, '| THEIRS', bell.them, 'vs HIS', bell.mine, '| dressed d' + bell.dress, '| kinds', JSON.stringify(bell.kinds).slice(0, 160), '| his blood', bell.myHp, '| ended', row.result, JSON.stringify(lost), still ? '(STAGED: his men stood still)' : '');
    await k.shot(label + ' ended');
    for (let i = 0; i < 10; i++) { const sp = k.spoils(); if (!sp && !(await k.fightNow())) break; const b = (sp && await k.where(sp, '#leave')) || await k.findText('button', '^LEAVE$'); if (b) await k.tap(b); await wait(2500); }
    await until(async () => !(await k.fightNow()) && await city().evaluate(() => !LOOP.fighting), 60000);
    await wait(2500);
    return row; };
  const card = (id, seq) => new Function('return (function () { try { if (LOOP.open) return "in a town"; try { contactClear(); } catch (e) {} '
    + 'var P = (partiesAll() || []).filter(function (p) { return p && p.at; }), off = P.filter(function (p) { try { return !loopTownAt(p.at.x | 0, p.at.y | 0, 2); } catch (e) { return true; } }); '
    + 'if (off[0]) { city.x = off[0].at.x | 0; city.y = off[0].at.y | 0; } roadContactFight({ id: ' + JSON.stringify(id) + ', name: ' + JSON.stringify(id.replace(/_/g, ' ')) + ', seq: ' + (seq | 0 || 1) + ' }); return { card: ' + JSON.stringify(id) + ' }; } catch (e) { return "THREW " + String(e).slice(0, 120); } })();');

  out.before = await city().evaluate(READ); log('HIS COMPANY', JSON.stringify(out.before).slice(0, 700)); save();
  /* 1. THE LOSS */
  const doors = [['the shakedown card', 'scavenger_shakedown', false, 1], ['the toll crew card, his men standing still', 'toll_crew', true, 2], ['the shakedown card again, his men standing still', 'scavenger_shakedown', true, 3]];
  for (const [label, id, still, seq] of doors) {
    const r = await play(label, card(id, seq), still); out.loss.push(r); save();
    const woke = await until(async () => city().evaluate(() => window.__WIPE_WOKE || null), 8000);
    if (woke) { out.woke = woke; break; }
    await leave();
  }
  if (!out.woke) { log('NO WIPE CAME'); save(); await k.finish(); return; }
  await wait(3000);
  /* 2. WHAT THE WIPE LEFT HIM */
  out.after = await city().evaluate(READ); log('THE WIPE LEFT HIM', JSON.stringify(out.after).slice(0, 900));
  out.woke.glass = await k.glass(); await k.shot('he comes to in the town'); save();
  /* 3. THE ROAD BACK: the rescue job through its own door, at once and then after a rest each try */
  for (let t = 0; t < TRIES; t++) {
    const rest = t === 0 ? 0 : REST;
    if (rest) {
      const rested = await city().evaluate((h) => { let camped = false; try { if (!LOOP.open && window.__WIPE_WOKE && window.__WIPE_WOKE.town) { /* he is on the town's door */ } camped = campMake() !== false; } catch (e) {}
        try { advance(h * 60); } catch (e) { return 'THREW ' + String(e).slice(0, 100); } try { if (CAMP && CAMP.on && typeof campBreak === 'function') campBreak(); } catch (e) {} return { camped, hours: h }; }, rest);
      await leave();
      log('  he rests', JSON.stringify(rested));
    }
    const now = await city().evaluate(READ);
    const job = (now.held || []).filter(j => j.rescue)[0];
    if (!job) { out.back.push({ try: t + 1, rest, now, done: 'no rescue job held: his men are back' }); log('THE ROAD BACK: his men are back after', t, 'tries'); break; }
    const r = await play('the rescue, try ' + (t + 1) + (rest ? ' after ' + rest + ' hours of rest' : ' at once'), new Function('return (function () { try { if (LOOP.open) return "in a town"; var j = LOOP.held.filter(function (x) { return x.id === ' + JSON.stringify(job.id) + '; })[0]; if (!j) return "gone"; '
      + 'city.x = j.target.x | 0; city.y = j.target.y | 0; loopArrived(); return { job: j.id, at: j.target }; } catch (e) { return "THREW " + String(e).slice(0, 120); } })();'), false);
    r.rest = rest; r.now = now; out.back.push(r); save();
    await until(async () => city().evaluate(() => !LOOP.fighting), 20000); await wait(2000);
    await leave();
  }
  out.end = await city().evaluate(READ); log('AT THE END', JSON.stringify(out.end).slice(0, 700));
  out.errs = k.errs; save(); await k.finish();
})().catch(e => { console.error(e.stack || e.message); process.exit(1); });
