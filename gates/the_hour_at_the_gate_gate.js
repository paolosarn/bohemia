#!/usr/bin/env node
/* THE HOUR AT THE GATE (WORLD 20, 12/2/26; WORLD 18's NEXT (1); slices/bohemia_gate_stand.js). JOBS 2's kind 'the-line' (Battle
   Brothers' Patrol): 'at each gate the crew stands an hour so the town sees whose crew it is'. Before: the hour jumped the clock in one
   call and nothing stood at the gate. Record: records/BOHEMIA_WORLD_TWENTY_THE_HOUR_AT_THE_GATE_12_2_26.md.

   THE FILES (no browser):
     H1 the data (records/target/BOHEMIA_GATE_STAND.json): the-line stands with its colours and its townsfolk, the three word lists
        draft and in our voice; JOBS' the-line still waits 60 at each of its two gates (the wait is JOBS'); no felt number in the file
     H2 one thing, one place: the job module hands the wait over (wants / stand) and keeps the jump only for the kinds the file does
        not name; legsDraw calls the drawing; the map page loads the module and has no hook of it
   THE REAL PAGE (the demo, a phone upright, a new crew, the valley K7QM9X, 'Walk our colours through two towns' from the Volunteers'
   board, the 1x pace):
     P1 PLANTED FIRST: the stand switched off, the first gate is the old jump: the clock moves the whole hour between two reads, nothing
        stands, nothing is drawn, the leg goes on (the check below can tell the two apart)
     H3 HE STOPS AT THE GATE: the walk to the second gate stops on the town's edge, the town's screen stays shut, the stand is on
     H4 THE HOUR IN STEPS: the clock runs on the beat, never more than a block's minutes a beat at 1x (the clock reads whole minutes), read at four or more clock times
        while he stands; the drawing: the client's own colour on the pole, the town's people looking (one at the start), the hour on
        the ground
     H5 HE CAN BREAK IT: a walk away takes the colours down, the leg not done, the minutes stood kept on the leg and said
     H6 COMING BACK STANDS ONLY THE REST: a tap on the town walks him back; the stand takes up what was left; the pause pad holds it (no
        minute in 1.5 s); done: the minutes stood add to the hour, JOBS' own words said, the leg goes on, and the town he tapped opens
     H7 nothing threw, and the module said nothing went wrong
   node gates/the_hour_at_the_gate_gate.js        HOUR_FILES=1 the files only (H1, H2). About 3 minutes. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 600) + ']' : '')); };
const done = () => { console.log('\nTHE HOUR AT THE GATE: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const rd = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
{
  const D = JSON.parse(rd('records/target/BOHEMIA_GATE_STAND.json')), K = JSON.parse(rd('records/target/BOHEMIA_JOB_KINDS.json'));
  const k = D.kinds && D.kinds['the-line'], kl = K.kinds['the-line'], W = D.words || {};
  const lists = ['up', 'back', 'broke'].every(w => Array.isArray(W[w]) && W[w].length >= 2 && W[w].every(t => /\{town\}/.test(t) && !/—/.test(t)));
  const numbersFree = !JSON.stringify(D.kinds).match(/"(min|mins|minutes|speed|pace|wait)"\s*:/);
  ok('H1 the data: the-line stands (colours ' + (k && k.colours) + ', townsfolk ' + JSON.stringify(k && k.townsfolk) + '), word lists ' + Object.keys(W).join('/') + ' draft ' + D.draft + '; JOBS\' gates wait ' + (kl && kl.legs.filter(L => L.go === 'town').map(L => L.wait).join('/')),
    !!k && k.colours === true && k.townsfolk && k.townsfolk.most >= 2 && D.draft === true && lists && numbersFree && kl && kl.legs.filter(L => L.go === 'town' && L.wait === 60).length === 2);
  const JK = rd('slices/bohemia_job_kinds.js'), GSsrc = rd('slices/bohemia_gate_stand.js'), MAP = rd('slices/BOHEMIA_CITY_WORLD.html');
  const hand = /GSt\.wants\(job, L\)\) return GSt\.stand\(job, L, function \(\) \{ L\.waited = true;/.test(JK) && /L\.waited = true; try \{ advance\(L\.wait \| 0\); \}/.test(JK);
  const drawCall = /function legsDraw\(j, ox, oy, bt, kp\) \{\s*if \(j\.stage === 'legs' && root\.BohemiaGateStand\) BohemiaGateStand\.draw\(j, ox, oy, bt, kp\);/.test(JK);
  const loaded = (MAP.match(/<script src="bohemia_gate_stand\.js"><\/script>/g) || []).length === 1, hooks = (MAP.match(/BohemiaGateStand/g) || []).length;
  ok('H2 one thing, one place: the job module hands the wait over and keeps the jump for the rest (' + hand + '), legsDraw draws it (' + drawCall + '), the map page loads it once (' + loaded + ') and names it nowhere else (' + hooks + ' mentions)',
    hand && drawCall && loaded && hooks === 0 && /GS\.wants = function/.test(GSsrc) && /GS\.stand = function/.test(GSsrc) && /GS\.draw = function/.test(GSsrc));
}
if (process.env.HOUR_FILES) done();
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
(async () => {
  let d; const errs = [];
  try { d = await drive.open({ keepCards: true, engage: true, fog: false, arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'newcrew'; localStorage.setItem('bohemia.start', JSON.stringify(s)); localStorage.setItem('bohemia.world.next.v1', 'K7QM9X'); } catch (e) {}" }); }
  catch (e) { ok('the demo boots [' + String(e.message).slice(0, 120) + ']', false); return done(); }
  const fr = d.fr, page = d.page; page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const sleep = (ms) => page.waitForTimeout(ms);
  const waitFor = async (fn, ms, step) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await fn()) return true; await sleep(step || 250); } return false; };
  const shell = () => page.evaluate(() => ({ fight: !!window.CITYFIGHT }));
  const fightFrame = async () => { for (let i = 0; i < 120; i++) { const h = await page.$('#fightFrame');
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
  const dm = (a, b) => { let x = b - a; while (x >= 720) x -= 1440; return x; };   /* the clock's minutes between two reads: nightfall turns T.day at 22:00 without taking T.min back (the night is played), so a read of day x 1440 + min jumps a day there */
  const settleOpen = () => fr.evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block' && LOOP.ready));
  const leave = async () => { await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await sleep(500); };
  const job = () => fr.evaluate(() => { const j = LOOP.held.filter(h => h.id === 'jb-line-volunteers')[0]; return j ? JSON.parse(JSON.stringify(j)) : null; });
  const read = () => fr.evaluate(() => { const j = LOOP.held.filter(h => h.id === 'jb-line-volunteers')[0], L = j && j.legs[j.li | 0];
    return { m: (T.day | 0) * 1440 + (+T.min || 0), li: j ? j.li | 0 : -1, waitLeft: L ? L.waitLeft : null, trav: !!TRAVEL, at: [city.x, city.y], open: !!(LOOP.frame && LOOP.frame.style.display === 'block'), openName: LOOP.open && LOOP.open.name,
      s: BohemiaGateStand.state(), drew: BohemiaGateStand.drew, err: BohemiaGateStand.err, said: (LOOP.said || []).slice(-1)[0] || '' }; });
  try {
    await fr.waitForFunction(() => window.BohemiaJobKinds && BohemiaJobKinds.ready() && window.BohemiaBoardShelf && BohemiaBoardShelf.ready() && window.BohemiaGateStand && BohemiaGateStand.data, null, { timeout: 300000 });
    await sleep(3000);
    /* the Volunteers' board: the line job */
    const g0 = await fr.evaluate(() => { const b = ctBases().Volunteers; return townDoor(b.x, b.y); });
    for (let k = 0; k < 2 && !(await settleOpen()); k++) { await fr.evaluate(([x, y]) => { try { loopClose(); } catch (e) {} travelStop(); travelTo(0, 0, [x, y]); }, g0); await waitFor(settleOpen, 90000, 500); if ((await shell()).fight) await forceWin(); }
    await sleep(1200);
    const sfH = await fr.$('#settleFrame'), sf = sfH ? await sfH.contentFrame() : null;
    if (sf) await sf.waitForFunction(() => window.BohemiaBoardShelf && BohemiaBoardShelf.ready(), null, { timeout: 15000 }).catch(() => {});
    const title = sf ? await sf.evaluate((id) => { const o = BohemiaBoardShelf.shelf().offers.filter(x => x.id === id)[0]; if (!o) return null;
      const c = Object.assign({}, o, { says: String(o.says).replace(/\{pay\}/g, o.pay) }), S = BohemiaSettlement.state; S.held.push(o.id);
      window.parent.postMessage({ type: 'BOHEMIA_SETTLEMENT', act: 'contract', place: S.place.name, batteries: null, contract: c }, '*'); return o.title; }, 'jb-line-volunteers') : null;
    await sleep(900); await leave();
    await fr.evaluate(() => { try { travelSpeedSet(1); } catch (e) {} });
    const j0 = await job();
    if (!j0) { ok('the line job taken at the Volunteers (' + title + ')', false); throw new Error('no job'); }
    /* P1 PLANTED: the stand off, the first gate is the old jump */
    await fr.evaluate(() => { BohemiaGateStand.on = false; });
    const A = j0.legs[0], pr = [];
    await fr.evaluate(([x, y]) => { travelStop(); travelTo(0, 0, [x, y]); }, [A.x, A.y]);
    await waitFor(async () => { const r = await read(); pr.push(r); return r.li >= 1 || (await shell()).fight; }, 90000, 150);
    let bigStep = 0; for (let i = 1; i < pr.length; i++) bigStep = Math.max(bigStep, dm(pr[i - 1].m, pr[i].m));
    const pd = pr.filter(r => r.s || (r.drew && r.drew.pole)).length;
    ok('P1 PLANTED: the stand off, ' + A.townName + '\'s gate is the old jump: ' + Math.round(bigStep) + ' minutes between two reads, ' + pd + ' reads standing or drawn, the leg ' + (pr.length ? pr[pr.length - 1].li : '?'),
      bigStep >= 60 && pd === 0 && pr.length && pr[pr.length - 1].li >= 1);
    await fr.evaluate(() => { BohemiaGateStand.on = true; BohemiaGateStand.drew = null; });
    /* the road between, if the crew that hates the colours came (JOBS' twist): fought and won */
    for (let k = 0; k < 3; k++) { const j = await job(), L = j && j.legs[j.li | 0]; if (!L || L.go !== 'road') break;
      await fr.evaluate(([x, y]) => { travelStop(); travelTo(0, 0, [x, y]); }, [L.x, L.y]);
      await waitFor(async () => (await shell()).fight || await fr.evaluate(() => !TRAVEL), 120000, 300);
      if (!(await shell()).fight) { await fr.evaluate(([x, y]) => { try { BohemiaJobKinds.arrived(x, y); } catch (e) {} }, [L.x, L.y]); await sleep(800); }
      if ((await shell()).fight) await forceWin();
      if (await settleOpen()) await leave(); }
    const j1 = await job(), B = j1 && j1.legs[j1.li | 0];
    if (!B || B.go !== 'town') { ok('the second gate is next (' + JSON.stringify(B && { go: B.go, name: B.name }) + ')', false); throw new Error('no second gate'); }
    /* H3 HE STOPS AT THE GATE */
    const start = await fr.evaluate(() => [city.x, city.y]);
    await fr.evaluate(([x, y]) => { travelStop(); travelTo(0, 0, [x, y]); }, [B.x, B.y]);
    await waitFor(async () => !!(await read()).s || (await shell()).fight, 120000, 120);
    const r0 = await read();
    ok('H3 HE STOPS AT THE GATE OF ' + String(B.townName).toUpperCase() + ': the stand on (' + JSON.stringify(r0.s && { at: r0.s.at, left: r0.s.left }) + '), the walk stopped (' + !r0.trav + '), the town shut (' + !r0.open + '); said "' + r0.said + '"',
      !!r0.s && r0.s.town === B.townName && !r0.trav && !r0.open && /Colours|Pole/.test(r0.said));
    /* H4 THE HOUR IN STEPS (two beats, then H5 breaks it) */
    const st = [r0]; await waitFor(async () => { const r = await read(); st.push(r); return !r.s || r.s.stood >= 20; }, 8000, 120);
    const mins = [...new Set(st.filter(r => r.s).map(r => Math.round(r.m * 100)))].length, block = await fr.evaluate(() => { const s = BohemiaGateStand.state(); return s ? cityStepMins(s.at[0], s.at[1]) : MIN_PER_CELL * FN; });
    let maxStep = 0; for (let i = 1; i < st.length; i++) maxStep = Math.max(maxStep, dm(st[i - 1].m, st[i].m));
    const dr = st[st.length - 1].drew || {}, col = await fr.evaluate((n) => mapFactionColour(n), j1.from);
    ok('H4 THE HOUR IN STEPS: ' + mins + ' clock times read while he stood, the biggest step ' + maxStep.toFixed(1) + ' min (a block ' + block.toFixed(2) + '); drawn: the pole ' + JSON.stringify(dr.pole) + ' (' + j1.from + '\'s colour ' + col + '), ' + dr.folk + ' of the town looking, the hour on the ground ' + dr.arc + '%',
      mins >= 3 && maxStep <= Math.ceil(block) + 0.01 && !!dr.pole && dr.pole.col === (col || '#8f8672') && dr.folk >= 1 && dr.arc > 0);
    /* H5 HE CAN BREAK IT */
    await fr.evaluate(([x, y]) => { travelTo(0, 0, [x, y]); }, start);
    await waitFor(async () => !(await read()).s, 3000, 100); await sleep(1300); await fr.evaluate(() => travelStop()); await sleep(300);
    const r5 = await read(), log5 = await fr.evaluate(() => (window.__GATE_STAND || []).slice(-1)[0] || null);
    ok('H5 HE CAN BREAK IT: a walk away, the colours down (' + JSON.stringify(log5) + '), the leg still ' + r5.li + ', ' + (r5.waitLeft != null ? Math.round(r5.waitLeft) : '?') + ' min kept on it; said "' + r5.said + '"',
      !r5.s && log5 && log5.ev === 'broke' && log5.why === 'travel' && r5.li === j1.li && r5.waitLeft > 0 && r5.waitLeft < 60 && /still to stand|short of the hour/.test(r5.said));
    /* H6 COMING BACK STANDS ONLY THE REST; the pause holds it; done opens the town he tapped */
    const left = r5.waitLeft;
    await fr.evaluate((n) => { const b = ctBases()[n] || null; const t = b ? { name: n, x: b.x, y: b.y } : null; if (t) townTap(t); }, B.townName);
    await waitFor(async () => !!(await read()).s, 60000, 120);
    const r6 = await read(); const m6 = r6.m;
    await fr.evaluate(() => travelSpeedSet(0)); await sleep(1500); const r6p = await read(); await fr.evaluate(() => travelSpeedSet(1));
    await waitFor(async () => !(await read()).s, 20000, 150);
    await waitFor(settleOpen, 6000, 200);
    const r7 = await read(), logs = await fr.evaluate(() => (window.__GATE_STAND || []).slice(-4));
    const back = logs.filter(l => l.ev === 'back').slice(-1)[0], fin = logs.filter(l => l.ev === 'done').slice(-1)[0];
    const stoodTotal = (60 - left) + (fin ? fin.mins : 0);
    ok('H6 COMING BACK STANDS ONLY THE REST: a tap on ' + B.townName + ' took up ' + (back ? Math.round(back.left) : '?') + ' min ("' + r6.said + '"); paused 1.5 s: the clock ' + dm(m6, r6p.m).toFixed(1) + ' min, held ' + (r6p.s ? r6p.s.held : '?') + '; done in ' + (fin ? fin.mins.toFixed(1) : '?') + ' min (the hour stood: ' + stoodTotal.toFixed(1) + '); the leg ' + r7.li + '; said "' + r7.said + '"; ' + (r7.openName || 'no town') + ' open',
      !!back && Math.abs(back.left - left) < 0.01 && !!r6p.s && Math.abs(dm(m6, r6p.m)) < 0.01 && r6p.s.held >= 1 && !!fin && Math.abs(stoodTotal - 60) <= 1 && r7.li === j1.li + 1 && fin.into === B.townName && r7.open && r7.openName === B.townName);
    const errG = await fr.evaluate(() => BohemiaGateStand.err);
    ok('H7 nothing threw (' + errs.length + ')' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ') : '') + ', the module said nothing went wrong (' + errG + ')', errs.length === 0 && !errG);
  } catch (e) { ok('the run [' + String(e && e.message || e).slice(0, 200) + ']', false); }
  try { await d.close(); } catch (e) {}
  done();
})();
