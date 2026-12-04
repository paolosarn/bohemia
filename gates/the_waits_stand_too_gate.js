#!/usr/bin/env node
/* THE WAITS STAND TOO (WORLD 21, 12/4/26; WORLD 20's NEXT; slices/bohemia_gate_stand.js). The hour at the gate (WORLD 20) stood only
   JOBS 2's the-line. The other kinds that wait still jumped the clock in one call: the night watch's WATCH TILL DAWN (150), the ambush's
   THE CUT (90), the stolen thing's READ THE TRACKS (30), the find-out's LOOK (20), the meat's THE KILL (15), and every 'You wait for
   dark'. Now each stands where it is, with its own look. Record: records/BOHEMIA_WORLD_TWENTY_ONE_THE_WAITS_STAND_TOO_12_4_26.md.

   THE FILES (no browser):
     S1 the data: the five kinds named, each with its own look from the module's looks (or the kill's mark), its words draft and in our
        voice (no em dash, no Spanish); the dark block; the pace's two numbers with their why; no felt number inside a kind; NO VULTURES
        (rule 431(a)(f)): no look named for a bird, the kill drawn by the carcass module's own heap
     S2 one thing, one place: the job module hands the wait for dark over too and keeps the jump for the rest; legsDraw never draws a road
        fight that comes after a wait as a toll; the carcass module lends its heap (heapAt), never a second beast-on-its-side drawing; the
        map page names none of it
   THE REAL PAGE (the demo, a phone upright, a new crew, the valley K7QM9X; each job taken at the Volunteers' gate, put on its waiting
   leg, the crew set down at the leg's place and the arrival made, the 1x pace):
     P1 PLANTED FIRST: the stand switched off, the stolen thing's 30 minutes are the old jump (the whole wait between two reads, nothing
        drawn); the check below can tell the two apart
     W1..W5 EACH KIND STANDS (the watch's small hours with the one-fight-a-step fuse its first fight leaves up): the stand is on at the leg's place (a spot, the road for the ambush), the walk stopped; the clock read at
        three or more times while he stands, no step bigger than the pace allows; its look drawn (the fire, the convoy coming up the
        road and nearer as the minutes run, the prints further as they run, the torch, the kill); done: the minutes stood are the wait,
        the leg goes on (a fight for the watch and the ambush)
     W6 THE KILL LIES THERE BEFORE HE GETS THERE: the meat's kill is drawn at its place from the take, while that leg is the one he is on
     W7 THE AMBUSH'S GUARDS ARE NOT A TOLL BEFORE THE WAIT: the cut's road fight draws no toll crew while its wait is not stood
     W8 THE DARK STANDS: the bounty taken by day (09:00) and its place reached: the stand on in the dark's mode, the day going down in at
        most beats_most beats, done at 18:00, 'You wait for dark' said, the fight next
     W9 HE CAN BREAK IT AND COME BACK: the stolen thing's tracks: a walk away keeps the minutes on the leg and says so; back at the place,
        only the rest is stood
     W10 nothing threw, the module said nothing went wrong
   node gates/the_waits_stand_too_gate.js        WAITS_FILES=1 the files only (S1, S2).   WAITS_SHOTS=dir: a picture of each look. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 700) + ']' : '')); };
const done = () => { console.log('\nTHE WAITS STAND TOO: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const rd = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const FIVE = { 'night-watch': 'fire', ambush: 'convoy', stolen: 'tracks', investigate: 'beam', carcass: 'kill' };
{
  const D = JSON.parse(rd('records/target/BOHEMIA_GATE_STAND.json')), K = JSON.parse(rd('records/target/BOHEMIA_JOB_KINDS.json')), GS = rd('slices/bohemia_gate_stand.js');
  const looks = (GS.match(/var LOOKS = \{[\s\S]*?\n  \};/) || [''])[0], lookNames = (looks.match(/\n    (\w+): function/g) || []).map(s => s.trim().replace(/: function/, ''));
  const bad = [];
  Object.keys(FIVE).forEach(k => { const r = D.kinds[k], kl = K.kinds[k]; if (!r) { bad.push(k + ' not named'); return; }
    const mine = FIVE[k] === 'kill' ? r.mark === 'kill' && !!r.beast && !!(K.beast_looks || {})[r.beast] : (r.look || []).indexOf(FIVE[k]) >= 0 && lookNames.indexOf(FIVE[k]) >= 0;
    if (!mine) bad.push(k + ' look ' + JSON.stringify(r.look || r.mark));
    if (!kl || !kl.legs.some(L => L.wait > 0)) bad.push(k + ': JOBS no longer waits');
    ['up', 'back', 'broke'].forEach(w => { const l = r.words && r.words[w]; if (!Array.isArray(l) || l.length < 2 || l.some(t => /—|–/.test(t) || /\b(vamos|ese|carnal|mija|mijo|pues|oye)\b/i.test(t))) bad.push(k + ' words ' + w); }); });
  const dk = D.dark && D.dark.words && ['up', 'back', 'broke'].every(w => (D.dark.words[w] || []).length >= 2);
  const numbersFree = !JSON.stringify(D.kinds).match(/"(min|mins|minutes|speed|pace|wait)"\s*:/), pace = D.beats_most > 0 && !!D.beats_most_why && D.camp_mins_a_beat > 0 && !!D.camp_mins_a_beat_why;
  const noBirds = !/vulture|bird|teratorn/i.test(JSON.stringify(Object.values(D.kinds).map(r => [r.look, r.mark, r.beast]))) && lookNames.every(n => !/vulture|bird/i.test(n));
  ok('S1 the data: ' + Object.keys(FIVE).map(k => k + ' ' + JSON.stringify((D.kinds[k] || {}).look || (D.kinds[k] || {}).mark)).join(', ') + '; the dark ' + !!dk + '; the pace ' + D.beats_most + ' beats most, the camp ' + D.camp_mins_a_beat + ' a beat; draft ' + D.draft + '; no birds ' + noBirds,
    !bad.length && dk && numbersFree && pace && D.draft === true && noBirds, bad.join(' | '));
  const JK = rd('slices/bohemia_job_kinds.js'), CA = rd('slices/bohemia_carcass.js'), MAP = rd('slices/BOHEMIA_CITY_WORLD.html');
  const darkHand = /if \(m > 0 && GSd && GSd\.wantsDark\(job, L\)\) return GSd\.stand\(job, L, function \(stood\) \{ L\.darked = true;/.test(JK) && /L\.darked = true; if \(m > 0\) \{ try \{ advance\(m\); \}/.test(JK);
  const noToll = /if \(L\.done \|\| L\.go !== 'road' \|\| !L\.fight \|\| L\.x == null\) return;\s*if \(L\.wait && !L\.waited\) return;/.test(JK);
  const heap = /heapAt: function \(faction, sx, fy\) \{[^\n]*heap\(\{ faction: faction \}/.test(CA) && /C\.heapAt\(/.test(GS) && !/rotate\(|scale\(1\.1, 0\.55\)/.test(GS);
  ok('S2 one thing, one place: the dark handed over and the jump kept for the rest (' + darkHand + '), no toll before the wait (' + noToll + '), the kill is the carcass module\'s heap (' + heap + '), the map page names none of it (' + !/BohemiaGateStand|heapAt/.test(MAP) + ')',
    darkHand && noToll && heap && !/BohemiaGateStand|heapAt/.test(MAP));
}
if (process.env.WAITS_FILES) done();
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const SHOTS = process.env.WAITS_SHOTS ? path.resolve(process.env.WAITS_SHOTS) : null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
(async () => {
  let d; const errs = [];
  try { d = await drive.open({ keepCards: true, engage: true, fog: false, arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'newcrew'; localStorage.setItem('bohemia.start', JSON.stringify(s)); localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); } catch (e) {}" }); }
  catch (e) { ok('the demo boots [' + String(e.message).slice(0, 120) + ']', false); return done(); }
  const fr = d.fr, page = d.page; page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const sleep = (ms) => page.waitForTimeout(ms);
  const waitFor = async (fn, ms, step) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await fn()) return true; await sleep(step || 250); } return false; };
  const shell = () => page.evaluate(() => ({ fight: !!window.CITYFIGHT }));
  const fightFrame = async () => { for (let i = 0; i < 300; i++) { const h = await page.$('#fightFrame');
      if (h) { const f = await h.contentFrame(); if (f && await f.evaluate(() => typeof FIGHT_UI !== 'undefined' && !!FIGHT_UI.board && typeof FIGHT !== 'undefined' && !!FIGHT.S.board).catch(() => false)) return f; }
      await sleep(200); } return null; };
  const spoilsLeave = async () => {
    await waitFor(() => page.evaluate(() => !!(window.SPOILS && SPOILS.frame) || !CITYFIGHT), 15000);
    const h = await page.$('#spoilsdoor iframe'); const sf = h ? await h.contentFrame() : null;
    if (sf) await sf.waitForFunction(() => !!(window.BohemiaSpoilsScreen && (BohemiaSpoilsScreen.state.seq || BohemiaSpoilsScreen.state.failed)), null, { timeout: 20000 }).catch(() => null);
    for (let k = 0; k < 4 && sf; k++) { if (!(await page.evaluate(() => !!window.CITYFIGHT && !!(window.SPOILS && SPOILS.frame)).catch(() => false))) break;
      await sf.evaluate(() => { const e = document.getElementById('leave'); if (e) e.click(); }).catch(() => null);
      await waitFor(() => page.evaluate(() => !window.CITYFIGHT || !(window.SPOILS && SPOILS.frame)), 5000); } };
  const forceWin = async () => { const f = await fightFrame(); if (!f) return false;
    await f.evaluate(() => { FIGHT.S.units.forEach(u => { if (u.side === 'them') u.dead = true; }); FIGHT.S.over = true; FIGHT.S.result = 'won'; showOver('won'); });
    await spoilsLeave(); await waitFor(async () => !(await shell()).fight, 20000); await sleep(1200);
    await fr.evaluate(() => { if (typeof TRAVEL_SPEED !== 'undefined' && TRAVEL_SPEED === 0) travelSpeedSet(TRAVEL_SPEED_LAST || 1); }); return true; };
  const dm = (a, b) => { let x = b - a; while (x >= 720) x -= 1440; while (x < -720) x += 1440; return x; };   /* nightfall turns T.day at 22:00 without taking T.min back */
  const stand = () => fr.evaluate(() => !!(window.BohemiaGateStand && BohemiaGateStand.standing()));
  /* a job of the kind, taken at the Volunteers' gate and put on the leg that waits (or waits for dark), the crew set down there */
  const setUp = (id, o) => fr.evaluate(([id, o]) => {
    try { loopClose(); } catch (e) {} travelStop(); try { if (BohemiaRoadEvents.up()) BohemiaRoadEvents.close(false); } catch (e) {} try { travelSpeedSet(1); } catch (e) {}
    LOOP.held.slice().forEach(h => { try { BohemiaGateStand.brk && BohemiaGateStand.S && BohemiaGateStand.brk('another'); } catch (e) {} });
    LOOP.held.length = 0; LOOP.fighting = null;
    HUNT = null; HUNT_FLEE = null; try { CITY_CONTACT_POSTED = false; } catch (e) {} RETREAT_QUIET.till = retreatNow() + 4 * 1440;   /* the quiet after a retreat: no crew comes for him while a wait is checked (a hunter reaching him breaks it, as it should) */
    const b = ctBases().Volunteers, g0 = townDoor(b.x, b.y); city.x = g0[0]; city.y = g0[1];
    if (o.min != null) { DAY.min = o.min; daySync(); }
    const took = loopTakeContract({ id: id, title: 'the gate\'s ' + id, pay: 30, skulls: 1 });
    const j = LOOP.held.filter(h => h.id === id)[0]; if (!took || !j || !j.legs) return { err: 'not taken ' + id + ' ' + (j && j.plays) };
    let li = j.legs.findIndex(L => o.dark ? L.dark : L.wait > 0); if (li < 0) return { err: 'no waiting leg' };
    for (let i = 0; i < li; i++) { j.legs[i].done = true; if (j.legs[i].fight) j.legs[i].fight.left = 0; }
    j.li = li; const L = j.legs[li]; j.target = { x: L.x, y: L.y };
    if (o.min != null) { DAY.min = o.min; daySync(); }
    if (o.fuse) CITY_CONTACT_POSTED = true;   /* the fuse the watch's first fight leaves up while he stands still (measured: it broke the small hours on their first beat) */
    try { render(); } catch (e) {}
    return { id: j.id, plays: j.plays, li, go: L.go, name: L.name, at: [L.x, L.y], wait: L.wait || 0, dark: !!L.dark, fight: !!(L.fight && L.fight.left > 0), legs: j.legs.length };
  }, [id, o]);
  const arrive = (L) => fr.evaluate(([x, y]) => { travelStop(); city.x = x; city.y = y; try { render(); } catch (e) {} return BohemiaJobKinds.arrived(x, y); }, L.at);
  const read = (id) => fr.evaluate((id) => { const j = LOOP.held.filter(h => h.id === id)[0], L = j && j.legs[j.li | 0];
    return { m: (T.day | 0) * 1440 + (+T.min || 0), tmin: T.min, li: j ? j.li | 0 : -1, gone: !j, waitLeft: L ? L.waitLeft : null, trav: !!TRAVEL, s: BohemiaGateStand.state(), drew: BohemiaGateStand.drew, err: BohemiaGateStand.err,
      said: (LOOP.said || []).slice(-1)[0] || '', fighting: !!LOOP.fighting, speed: typeof TRAVEL_SPEED === 'number' ? TRAVEL_SPEED : null, card: !!(window.BohemiaRoadEvents && BohemiaRoadEvents.up && BohemiaRoadEvents.up()) }; }, id);
  const shot = async (name) => { if (!SHOTS) return; await fr.evaluate(() => { try { render(); } catch (e) {} }); await sleep(150); await page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
  /* the stand to its end, read every 150 ms */
  const standOut = async (id, ms) => { const st = []; await waitFor(async () => { const r = await read(id); st.push(r); return !r.s; }, ms, 150); return st; };
  const steps = (st) => { let mx = 0; for (let i = 1; i < st.length; i++) if (st[i].s && st[i - 1].s) mx = Math.max(mx, dm(st[i - 1].m, st[i].m)); return mx; };   /* a picture taken mid-wait is a gap in the reads, never a step */
  try {
    await fr.waitForFunction(() => window.BohemiaJobKinds && BohemiaJobKinds.ready() && window.BohemiaGateStand && BohemiaGateStand.data && typeof loopTakeContract === 'function', null, { timeout: 300000 });
    await sleep(3000);
    await fr.evaluate(() => { try { travelSpeedSet(1); } catch (e) {} });
    /* P1 PLANTED: the stand off, the tracks are the old jump */
    await fr.evaluate(() => { BohemiaGateStand.on = false; });
    const p0 = await setUp('jb-stolen-seeds', { min: 9 * 60 });
    let pOk = false, pw = '';
    if (!p0.err) { const r0 = await read(p0.id); await arrive(p0); const r1 = await read(p0.id); await sleep(800); const r2 = await read(p0.id);
      pOk = dm(r0.m, r1.m) >= 30 && !r1.s && !r2.s && r1.li === p0.li + 1; pw = 'the clock ' + dm(r0.m, r1.m).toFixed(1) + ' min in one call, standing ' + !!(r1.s || r2.s) + ', the leg ' + p0.li + ' -> ' + r1.li; }
    ok('P1 PLANTED: the stand off, the tracks\' 30 minutes are the old jump', pOk, p0.err || pw);
    await fr.evaluate(() => { BohemiaGateStand.on = true; BohemiaGateStand.drew = null; });
    /* W6 and W7 before the stands: the kill lies there from the take; the cut has no toll before its wait */
    const k0 = await setUp('jk-meat-vultures', { min: 10 * 60 });
    if (!k0.err) await fr.evaluate(([x, y]) => { city.x = x - 2; city.y = y - 1; BohemiaGateStand.drew = null; try { render(); } catch (e) {} }, k0.at);
    await sleep(600);
    const w6 = await fr.evaluate(() => ({ drew: BohemiaGateStand.drew, marks: BohemiaGateStand.marks, standing: BohemiaGateStand.standing() }));
    ok('W6 THE KILL LIES THERE BEFORE HE GETS THERE: the meat\'s kill drawn at ' + JSON.stringify(k0.at) + ' two blocks off, not standing (' + JSON.stringify(w6.drew && w6.drew.kill) + ')', !k0.err && !w6.standing && !!(w6.drew && w6.drew.kill && w6.drew.kill.beast === 'bison') && w6.marks > 0, k0.err || JSON.stringify(w6));
    const a0 = await setUp('jk-ambush-cut', { min: 10 * 60 });
    let w7 = null;
    if (!a0.err) w7 = await fr.evaluate(([x, y]) => { city.x = x - 1; city.y = y - 1; const t0 = BohemiaTraffic.tolls | 0; try { render(); } catch (e) {}
      const j = LOOP.held[0], L = j.legs[j.li]; return { tolls: (BohemiaTraffic.tolls | 0) - t0, road: L.go, fight: !!L.fight, waited: !!L.waited }; }, a0.at);
    ok('W7 THE AMBUSH\'S GUARDS ARE NOT A TOLL BEFORE THE WAIT: the cut drawn with ' + (w7 && w7.tolls) + ' toll crews (a ' + (w7 && w7.road) + ' leg with a fight, its wait not stood)', !!w7 && w7.tolls === 0 && w7.road === 'road' && w7.fight && !w7.waited, a0.err || JSON.stringify(w7));
    /* W1..W5 each kind stands */
    const CASES = [
      { k: 'stolen', id: 'jb-stolen-seeds', min: 9 * 60, look: (dr) => dr.tracks > 0, grow: (a, b) => (b.tracks | 0) > (a.tracks | 0), what: (dr) => 'prints ' + dr.tracks + ' toward ' + JSON.stringify(dr.way) },
      { k: 'investigate', id: 'jk-find-out-stew', min: 21 * 60, card: true, look: (dr) => dr.beam != null, what: (dr) => 'the torch at ' + JSON.stringify(dr.beamAt) + ' sweep ' + dr.beam },
      { k: 'carcass', id: 'jk-meat-vultures', min: 10 * 60, look: (dr) => !!dr.kill, what: (dr) => 'the kill ' + JSON.stringify(dr.kill) },
      { k: 'ambush', id: 'jk-ambush-cut', min: 10 * 60, fight: true, look: (dr) => dr.convoy > 0, growAll: (drs) => { const c = drs.filter(x => x.convoy > 0); return c.length >= 2 && c[c.length - 1].lead < c[0].lead; }, what: (dr) => 'the convoy ' + dr.convoy + ' trucks at ' + dr.lead + ' blocks up the road ' + JSON.stringify(dr.road) },
      { k: 'night-watch', id: 'jb-watch-clinic', min: 20 * 60, fight: true, fuse: true, look: (dr) => /^fire_/.test(dr.fire || ''), what: (dr) => dr.fire + (dr.glow ? ' with its light' : '') }
    ];
    let wi = 0;
    for (const C of CASES) { wi++;
      const J = await setUp(C.id, { min: C.min, fuse: C.fuse }); if (J.err) { ok('W' + wi + ' ' + C.k + ' taken', false, J.err); continue; }
      await arrive(J);
      /* read every 150 ms from the arrival to the end; the picture once, about halfway */
      const st = []; let shotTaken = !SHOTS;
      await waitFor(async () => { const r = await read(J.id); st.push(r); if (!shotTaken && r.s && r.s.stood >= r.s.total * 0.45) { shotTaken = true; await shot('wait_' + C.k); st.push({ gap: true }); } return st.some(q => q.s) && !r.s; }, 40000, 150);
      const cardNext = C.card ? await fr.evaluate(() => !!(window.BohemiaRoadEvents && BohemiaRoadEvents.up && BohemiaRoadEvents.up())) : null;
      const on = st.filter(r => r.s), last = st.filter(r => !r.gap).slice(-1)[0], log = await fr.evaluate((id) => (window.__GATE_STAND || []).filter(l => l.job === id), J.id);
      const fin = log.filter(l => l.ev === 'done' && l.job === J.id).slice(-1)[0], up = log.filter(l => l.ev === 'up' && l.job === J.id).slice(-1)[0] || (await fr.evaluate((id) => (window.__GATE_STAND || []).filter(l => l.ev === 'up' && l.job === id).slice(-1)[0], J.id));
      const times = new Set(on.map(r => Math.round(r.m * 100))).size, per = up ? up.per : 0, mx = steps(st);
      const drs = on.map(r => r.drew).filter(x => x && x.kind === C.k), lookOk = drs.some(C.look), grows = C.growAll ? C.growAll(drs) : C.grow ? drs.length >= 2 && C.grow(drs[0], drs[drs.length - 1]) : true;
      const stood = fin ? fin.mins : 0, fightNext = C.fight ? (last.fighting || (await shell()).fight) : null;
      const legOn = C.fight ? fightNext : C.card ? cardNext : last.li === J.li + 1 || last.gone;
      ok('W' + wi + ' ' + C.k.toUpperCase() + ' STANDS at ' + J.name + ' (' + J.go + ' leg ' + J.li + '): ' + times + ' clock times while he stood, the biggest step ' + mx.toFixed(1) + ' min (a beat ' + (per || 0).toFixed(2) + '); ' + (drs.length ? C.what(drs[drs.length - 1]) : 'nothing drawn') + ((C.grow || C.growAll) ? ', grows ' + grows : '') + '; stood ' + stood.toFixed(1) + ' of ' + J.wait + ' min; ' + (C.fight ? 'the fight next ' + fightNext : C.card ? 'the stranger\'s card next ' + cardNext : 'the leg ' + J.li + ' -> ' + last.li) + '; said "' + (on[0] ? on[0].said : '') + '"',
        on.length > 0 && times >= 3 && mx <= Math.ceil(per) + 0.01 && lookOk && grows && Math.abs(stood - J.wait) <= 1 && !!legOn && !on[0].trav, JSON.stringify({ up, fin, held: last.s && last.s.held, speed: last.speed, card: last.card }).slice(0, 360));
      for (let k = 0; k < 3 && (await shell()).fight; k++) await forceWin();
      if (C.card) { await sleep(1200);   /* the card's choices answer only after its guard (half a second) */
        await fr.evaluate(() => { const b = document.querySelector('#roadcard button[data-road]'); if (b) b.click(); });
        await waitFor(() => fr.evaluate(() => !(window.BohemiaRoadEvents && BohemiaRoadEvents.up && BohemiaRoadEvents.up())), 5000); }   /* the find-out's stranger answered: a card left up holds every wait after it */
    }
    /* W8 THE DARK STANDS: the bounty by day */
    const B = await setUp('jk-bounty-chuy', { min: 9 * 60, dark: true });
    if (B.err) ok('W8 the bounty taken', false, B.err);
    else { await arrive(B); await waitFor(async () => !!(await read(B.id)).s, 3000, 100); await sleep(400); await shot('wait_dark');
      const st = await standOut(B.id, 30000), on = st.filter(r => r.s), last = st[st.length - 1];
      const log = await fr.evaluate((id) => (window.__GATE_STAND || []).filter(l => l.job === id).slice(-3), B.id), up = log.filter(l => l.ev === 'up').slice(-1)[0], fin = log.filter(l => l.ev === 'done').slice(-1)[0];
      const most = await fr.evaluate(() => BohemiaGateStand.data.beats_most), said = await fr.evaluate(() => (LOOP.said || []).concat(window.__TRAVEL_SAID || []).join(' | '));
      const fightNext = last.fighting || (await shell()).fight;
      ok('W8 THE DARK STANDS: ' + B.name + ' reached at 09:00, the stand ' + (on[0] && on[0].s.mode) + ' (' + (up ? up.left : '?') + ' min to dark at ' + (up ? up.per : '?') + ' a beat), done in ' + (fin ? fin.beats : '?') + ' beats (most ' + most + '), the clock ' + Math.floor(last.tmin / 60) + ':' + String(Math.floor(last.tmin % 60)).padStart(2, '0') + ', the ring ' + (on.length && on[on.length - 1].drew ? on[on.length - 1].drew.ring : '?') + '; the fight next ' + fightNext + '; "You wait for dark" said ' + /You wait for dark/.test(said),
        !!on.length && on[0].s.mode === 'dark' && !!fin && fin.beats <= most && last.tmin >= 18 * 60 && fightNext && /You wait for dark/.test(said), JSON.stringify({ up, fin, held: last.s && last.s.held, speed: last.speed, card: last.card }).slice(0, 360));
      for (let k = 0; k < 3 && (await shell()).fight; k++) await forceWin(); }
    /* W9 HE CAN BREAK IT AND COME BACK */
    const S9 = await setUp('jb-stolen-radio', { min: 9 * 60 });
    if (S9.err) ok('W9 the tracks taken', false, S9.err);
    else { await arrive(S9); await waitFor(async () => !!(await read(S9.id)).s, 3000, 100);
      await waitFor(async () => { const r = await read(S9.id); return !r.s || r.s.stood >= 10; }, 8000, 120);
      const away = await fr.evaluate(([x, y]) => { const c = [[x + 3, y], [x - 3, y], [x, y + 3], [x, y - 3]].filter(q => cityWalkable(q[0], q[1]))[0] || [x + 2, y + 2]; travelTo(0, 0, c); return c; }, S9.at);
      await waitFor(async () => !(await read(S9.id)).s, 3000, 100); await sleep(1300); await fr.evaluate(() => travelStop()); await sleep(300);
      const r5 = await read(S9.id), lg = await fr.evaluate(() => (window.__GATE_STAND || []).slice(-1)[0]);
      const left = r5.waitLeft;
      await arrive(S9); await waitFor(async () => !!(await read(S9.id)).s, 3000, 100);
      const lb = await fr.evaluate(() => (window.__GATE_STAND || []).slice(-1)[0]);
      await standOut(S9.id, 20000);
      const fin = await fr.evaluate((id) => (window.__GATE_STAND || []).filter(l => l.job === id && l.ev === 'done').slice(-1)[0], S9.id), r9 = await read(S9.id);
      const total = (30 - left) + (fin ? fin.mins : 0);
      ok('W9 HE CAN BREAK IT AND COME BACK: a walk away (' + JSON.stringify(lg && { ev: lg.ev, why: lg.why }) + ', ' + (left != null ? left.toFixed(1) : '?') + ' min kept, said "' + r5.said + '"); back: took up ' + (lb && lb.ev === 'back' ? lb.left.toFixed(1) : '?') + ' min, done in ' + (fin ? fin.mins.toFixed(1) : '?') + ' (stood in all ' + total.toFixed(1) + ' of 30), the leg ' + S9.li + ' -> ' + r9.li,
        !!lg && lg.ev === 'broke' && lg.why === 'travel' && left > 0 && left < 30 && /half read|short/.test(r5.said) && !!lb && lb.ev === 'back' && Math.abs(lb.left - left) < 0.01 && !!fin && Math.abs(total - 30) <= 1 && r9.li === S9.li + 1); }
    const errG = await fr.evaluate(() => BohemiaGateStand.err);
    ok('W10 nothing threw (' + errs.length + ')' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ') : '') + ', the module said nothing went wrong (' + errG + ')', errs.length === 0 && !errG);
  } catch (e) { ok('the run [' + String(e && e.message || e).slice(0, 300) + ']', false); }
  try { await d.close(); } catch (e) {}
  done();
})();
