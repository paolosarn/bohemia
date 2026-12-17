/* THE SHELTER LINE  (CREW TWO 12/16/26, VAMILY rule 670(c)(f), ask rows 1311 and 1313)

   PAOLO 12/16: 'you made me accidentally kick two of my fucking veterans and I can't get them back' and 'where would I go to get people
   I dismissed'. The coordinator's default of his three pitches: THE SHELTER LINE (engine/bohemia_shelter_line.js,
   records/target/bb/shelter_line.json, slices/BOHEMIA_SETTLEMENT_SCREEN.html __THE_SHELTER_LINE__, records/BOHEMIA_CREW_TWO_THE_SHELTER_
   LINE_12_16_26.md).

   HEADLESS, the engine on a store of its own:
     H1 a man let go with his record waits in his town's line: owes first_night + per_night a night; NEVER THINNER (EXACT ONE 12/17, rule
        670(h): the hunger is gone from the engine and the file)
     H2 takeBack: out of the let-go list, into the hired, his record riding in the hired row (level, xp, perks, his numbers EXACTLY as he left)
     H3 the fault's man (an old let-go row, no record, within the window) is claimed fresh by the first town (owes 0), at the
        level of the men who stood in most of his fights (the company book), his perks to pick again; one older than the window: quietly gone
     H4 a man the road or the bill walked (why 'road', 'deserted') is in no line
     H5 night(): past gone_after_nights he leaves, the feed's line says where, once, never again; a man taken back never leaves
     H6 the engine's copies are the data file's numbers and words
   LIVE, the demo from his late save (day 52, his company and nine hired veterans), every press a finger (the mouse on the laptop), the
   phone upright, on its side and 1920x1080:
     L1 the crew screen: THE ROAD KNIGHT given a perk and XP, let go (DISMISS, NOTHING): the line says where he went; his let-go row keeps
        his record and his town (the one startTownPick names)
     L2 that town opened: he STANDS in the line at the hall (the picture's post men), and the hall shows him under AT THE SHELTER with his
        level and what he owes
     L3 a finger on his face: he says it from his own mouth
     L4 TAKE BACK: the purse is less by what he owed; he is in the hired; gone from the let-go list; gone from the line
     L5 the crew screen: he is back WHOLE, his level, his XP, his perk and his numbers as they were
     L6 his fault-lost veteran (an old let-go row with a real face, his fights in the company book) stands in the same town's line, fresh,
        free, at his fight-mates' level; TAKE BACK brings him back
     L7 nothing thrown
   PLANTED (the phone upright): P1 his record never laid back on (__PLANT_SHELTER_NO_RECORD): L5 red; P2 the shelter never paid
   (__PLANT_SHELTER_FREE): L4 red.
   node gates/the_shelter_line_gate.js [profile ...] [--headless] */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const RED = [], PLANTED = {};
const ok = (m, g, x) => { g ? pass++ : (fail++, RED.push(m)); console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + String(x).slice(0, 320) + ']' : '')); return g; };

function headless() {
  console.log('\nHEADLESS (engine/bohemia_shelter_line.js)');
  const mem = {}; global.localStorage = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; } };
  delete require.cache[require.resolve(path.join(ROOT, 'engine/bohemia_shelter_line.js'))];
  const S = require(path.join(ROOT, 'engine/bohemia_shelter_line.js')), R = S.rules();
  const J = JSON.parse(require('fs').readFileSync(path.join(ROOT, 'records/target/bb/shelter_line.json'), 'utf8'));
  const put = (k, v) => localStorage.setItem(k, JSON.stringify(v)), get = k => JSON.parse(localStorage.getItem(k) || 'null');
  const kept = { level: 6, xp: 3200, points: 1, perks: ['dodge'], stats: { hp: 60, fatigue: 100, resolve: 40 }, bgId: 'farmhand', gear: {}, look: 'person_town_5' };
  put('bohemia.walked.v1', [
    { name: 'JOE', look: 'person_town_5', dismissed: true, day: 48, why: 'let go', kept, line: { town: 'HENDERSON', since: 48 }, hiredRow: { name: 'JOE', background: 'farmhand', level: 6, hid: 'hj' } },
    { name: 'TOMAS REYES', look: 'person_town_3', dismissed: true, day: 50 },
    { name: 'OLD TIMER', dismissed: true, day: 5 },
    { name: 'RUNNER', dismissed: true, day: 50, why: 'deserted' }, { name: 'ROADMAN', dismissed: true, day: 50, why: 'road' }]);
  put('bohemia.book.v1', { men: {}, fought: [{ d: 30, n: ['YOU', 'TOMAS REYES', 'ANA', 'BO'] }, { d: 40, n: ['YOU', 'TOMAS REYES', 'ANA', 'BO', 'CY'] }] });
  put('bohemia.climb.v1', { ANA: { level: 7 }, BO: { level: 5 }, CY: { level: 2 } });
  const hj = S.here('HENDERSON', 52)[0] || {};
  const per = R.owe.per_night, fst = R.owe.first_night;
  ok('H1 a man let go waits in his town\'s line, owes first + per night, never thinner (rule 670(h))', hj.name === 'JOE' && hj.nights === 4 && hj.owes === fst + per * 4 && !('thin' in hj) && !hj.fresh, JSON.stringify(hj));
  ok('H1 the thinning is gone: no hunger in the engine, its copies or the file, no thin()', typeof S.thin === 'undefined' && !R.hunger && !J.hunger && !J.words.thin && !R.words.thin);
  const n = S.claim('BOULDER CITY', 52), bc = S.here('BOULDER CITY', 52), tr = bc.find(x => x.name === 'TOMAS REYES'), w1 = get('bohemia.walked.v1');
  ok('H3 the fault\'s man claimed fresh by the first town: owes nothing', !!tr && tr.fresh && tr.owes === 0 && !('thin' in tr) && tr.fault, JSON.stringify(tr));
  ok('H3 at the level of the men who stood in most of his fights (ANA 7, BO 5: median 5; CY in one of two: not counted)', !!tr && tr.level === 5, tr && tr.level);
  ok('H3 a man let go before the window is quietly gone', (w1.find(w => w.name === 'OLD TIMER').line || {}).gone === 52 && (w1.find(w => w.name === 'OLD TIMER').line || {}).quiet === true);
  ok('H4 the road\'s and the bill\'s men are in no line', !bc.some(x => /RUNNER|ROADMAN/.test(x.name)) && !w1.find(w => w.name === 'RUNNER').line && !w1.find(w => w.name === 'ROADMAN').line);
  const tb = S.takeBack('JOE', 52), w2 = get('bohemia.walked.v1'), h2 = get('bohemia.hired.v1') || [];
  ok('H2 takeBack: out of the let-go list, into the hired, his record in the hired row', !!tb && !w2.some(w => w.name === 'JOE') && h2.some(h => h.name === 'JOE' && h.climb && h.climb.level === 6 && h.climb.xp === 3200 && h.climb.perks[0] === 'dodge'), JSON.stringify(tb && tb.def).slice(0, 200));
  ok('H2 his numbers exactly as he left after 4 nights (rule 670(h)), what he owed said', !!tb && tb.def.stats.hp === 60 && tb.def.stats.fatigue === 100 && tb.def.stats.resolve === 40 && tb.def.climb.stats.hp === 60 && tb.owes === fst + per * 4 && tb.nights === 4 && /back with you/.test(tb.words), tb && JSON.stringify([tb.def.stats, tb.words]));
  const tt = S.takeBack('TOMAS REYES', 52);
  ok('H3 the fault\'s man comes back at that level, his perk points to pick again (no perks carried)', !!tt && tt.def.level === 5 && !tt.def.climb && !tt.def.perks && tt.owes === 0, JSON.stringify(tt && tt.def));
  put('bohemia.walked.v1', [{ name: 'LEFTY', dismissed: true, day: 10, why: 'let go', kept, line: { town: 'HENDERSON', since: 10 } }]);
  const early = S.night(10 + R.gone_after_nights), late = S.night(11 + R.gone_after_nights), again = S.night(30 + R.gone_after_nights);
  ok('H5 past his nights he leaves, the feed says where, once', early.length === 0 && late.length === 1 && /LEFTY left the line at (the )?HENDERSON/.test(late[0].line) && again.length === 0 && S.here('HENDERSON', 11 + R.gone_after_nights).length === 0, JSON.stringify(late));
  ok('H6 the engine reads the file: numbers and every word', R.gone_after_nights === J.gone_after_nights && R.fault_window_days === J.fault_window_days && R.owe.per_night === J.owe.per_night && R.owe.first_night === J.owe.first_night && Object.keys(J.words).every(k => JSON.stringify(R.words[k]) === JSON.stringify(J.words[k])));
  delete global.localStorage;
}

async function live(profile, plant) {
  console.log('\n' + profile + (plant ? '  PLANT ' + plant : ''));
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const { openCrew } = require(path.join(ROOT, 'tools/bohemia_open_the_crew.js'));
  const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  let d;
  try { d = await drive.open({ profile, fog: false, engage: false, arm }); } catch (e) { ok(profile + ' the demo opened', false, String(e).slice(0, 160)); return; }
  const fr = d.fr, page = d.page, errs = [], mouse = profile === 'widescreen' || profile === 'laptop';
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  async function tapAt(x, y) { try { await page.touchscreen.tap(x, y); } catch (e) { await page.mouse.click(x, y); } }
  const tag = profile + (plant ? ' ' + plant : '');
  try {
    if (plant) await page.evaluate((p) => { window['__PLANT_SHELTER_' + p] = true; }, plant === 'P1' ? 'NO_RECORD' : 'FREE');
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
      /* his fault-lost veteran: an old let-go row with a real face, and the fights he stood in */
      const w = JSON.parse(localStorage.getItem('bohemia.walked.v1') || '[]'); w.push({ name: 'TOMAS REYES', look: 'person_church_3', hired: true, dismissed: true, day: 51 }); localStorage.setItem('bohemia.walked.v1', JSON.stringify(w));
      const b = JSON.parse(localStorage.getItem('bohemia.book.v1') || '{}') || {}; b.fought = (b.fought || []).concat([{ d: 30, n: ['YOU', 'TOMAS REYES', 'DESI', 'RAUL'] }, { d: 40, n: ['YOU', 'TOMAS REYES', 'DESI', 'RAUL'] }]); localStorage.setItem('bohemia.book.v1', JSON.stringify(b));
    }, [HIRES]);
    await page.waitForTimeout(2500);
    await openCrew(page, fr, { mouse });
    let rf = null; for (let i = 0; i < 80 && !rf; i++) { rf = page.frames().find(f => /ROSTER_SCREEN/.test(f.url())); if (!rf) await page.waitForTimeout(250); }
    await rf.waitForFunction(() => window.BohemiaRosterScreen && BohemiaRosterScreen.state.crew.length > 8, null, { timeout: 30000 });
    await page.waitForTimeout(1000);
    /* his veteran given a perk and XP of his own (what only his record can carry back) */
    const before = await rf.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew.find(x => x.name === 'THE ROAD KNIGHT'); m.perks = ['dodge']; m.points = Math.max(0, (m.points | 0) - 1); m.xp = (m.xp | 0) + 333; BohemiaRosterScreen.choose(S.crew.indexOf(m)); return { level: m.level, xp: m.xp, perks: m.perks.slice(), stats: Object.assign({}, m.stats) }; });
    const fb = await (await rf.frameElement()).boundingBox();
    const i = await rf.evaluate(() => BohemiaRosterScreen.state.crew.findIndex(m => m.name === 'THE ROAD KNIGHT'));
    const c = await rf.evaluate((i) => { const e = document.querySelector('[data-man="' + i + '"]'); e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, i);
    await tapAt(fb.x + c.x, fb.y + c.y); await page.waitForTimeout(800);
    const press = async (t) => { const b = await page.evaluate((t) => { const e = [...document.querySelectorAll('#bohphone .crewp .ctabs button')].find(x => x.textContent.trim() === t && x.getBoundingClientRect().width > 0); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, t); if (!b) return false; await tapAt(b.x, b.y); await page.waitForTimeout(900); return true; };
    await press('DISMISS'); await press('NOTHING');
    const said = await rf.evaluate(() => document.getElementById('said').textContent);
    /* and the last man in the line, so the company has room for both to come back */
    const j = await rf.evaluate(() => BohemiaRosterScreen.state.crew.length - 1);
    const c2 = await rf.evaluate((i) => { const e = document.querySelector('[data-man="' + i + '"]'); e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, j);
    await tapAt(fb.x + c2.x, fb.y + c2.y); await page.waitForTimeout(800); await press('DISMISS'); await press('NOTHING');
    const town = await fr.evaluate(() => { const t = startTownPick(); return t && t.name; });
    const row = await fr.evaluate(() => (JSON.parse(localStorage.getItem('bohemia.walked.v1') || '[]')).find(w => w.name === 'THE ROAD KNIGHT') || null);
    ok(tag + ' L1 the line says where he went', new RegExp('shelter at (the )?' + town, 'i').test(said), said);   /* CREW THREE 12/16 (670(g)): the town said through the one namer, 'the Church' */
    ok(tag + ' L1 his let-go row keeps his record and his town', !!row && !!row.kept && row.kept.level === before.level && row.kept.xp === before.xp && (row.kept.perks || [])[0] === 'dodge' && row.line && row.line.town === town && row.why === 'let go', row && JSON.stringify({ kept: !!row.kept, line: row.line }));
    await page.evaluate(() => { const b = document.querySelector('#bohphone .crewp .cdone'); if (b) b.click(); }); await page.waitForTimeout(1500);
    await fr.evaluate(() => loopOpenTown(startTownPick()));
    let tf = null; for (let k = 0; k < 160; k++) { for (const f of page.frames().filter(f => /SETTLEMENT_SCREEN/.test(f.url()))) { const okk = await f.evaluate((t) => !!(window.__SHELTER && window.BohemiaSettlement && BohemiaSettlement._cam && BohemiaSettlement._cam().place === t), town).catch(() => false); if (okk) { tf = f; break; } } if (tf) break; await page.waitForTimeout(250); }
    if (!tf) { ok(tag + ' L2 the town opened', false); throw new Error('no town'); }
    await page.waitForTimeout(3000);
    const here = await tf.evaluate(() => window.__SHELTER.here()), post = await tf.evaluate(() => window.__SHELTER.post());
    const kn = here.find(x => x.name === 'THE ROAD KNIGHT'), tm = here.find(x => x.name === 'TOMAS REYES');
    ok(tag + ' L2 he stands in the line at the hall, in the picture', post.some(p => p.rid === 'back:THE ROAD KNIGHT'), JSON.stringify(post.map(p => p.rid)));
    await tf.evaluate(() => window.__SHELTER.hall()); await page.waitForTimeout(1500);
    const card = await tf.evaluate(() => { const r = document.querySelector('#sbody .shelf[data-name="THE ROAD KNIGHT"]'); return r ? r.innerText.replace(/\s+/g, ' ') : null; });
    ok(tag + ' L2 the hall shows him AT THE SHELTER with his level and what he owes', !!kn && !!card && /LEVEL 9/.test(card) && /Owes the shelter 2 batteries/.test(card) && await tf.evaluate(() => /AT THE SHELTER/.test((document.querySelector('#sbody .shelterh') || {}).textContent || '')), card);
    const tfb = await (await tf.frameElement()).boundingBox();
    const at = async (sel) => tf.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; e.scrollIntoView({ block: 'center' }); const q = e.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2, dis: !!e.disabled }; }, sel);
    let f1 = await at('#sbody .shelf[data-name="THE ROAD KNIGHT"] .rface'); await page.waitForTimeout(300); f1 = await at('#sbody .shelf[data-name="THE ROAD KNIGHT"] .rface');
    if (f1) { await tapAt(tfb.x + f1.x, tfb.y + f1.y); await page.waitForTimeout(900); }
    const sh = await tf.evaluate(() => window.__SHELTER_SAID || null);
    ok(tag + ' L3 a finger on his face: he says it from his own mouth', !!sh && sh.name === 'THE ROAD KNIGHT' && /2 batteries/.test(sh.line), JSON.stringify(sh));
    const bal0 = await tf.evaluate(() => window.__SHELTER.bats());
    let k1 = await at('#sbody .shelf[data-name="THE ROAD KNIGHT"] button.act'); await page.waitForTimeout(300); k1 = await at('#sbody .shelf[data-name="THE ROAD KNIGHT"] button.act');
    if (k1) { await tapAt(tfb.x + k1.x, tfb.y + k1.y); await page.waitForTimeout(1300); }
    const bal1 = await tf.evaluate(() => window.__SHELTER.bats()), store = await tf.evaluate(() => ({ walked: (JSON.parse(localStorage.getItem('bohemia.walked.v1') || '[]')).map(w => w.name), hired: (JSON.parse(localStorage.getItem('bohemia.hired.v1') || '[]')).map(h => h.name + (h.climb ? '*' : '')) }));
    const here2 = await tf.evaluate(() => window.__SHELTER.here());
    ok(tag + ' L4 TAKE BACK: the purse is 2 less, he is in the hired, out of the let-go list and the line', bal0 - bal1 === 2 && store.hired.indexOf('THE ROAD KNIGHT*') >= 0 && store.walked.indexOf('THE ROAD KNIGHT') < 0 && !here2.some(x => x.name === 'THE ROAD KNIGHT'), JSON.stringify([bal0 - bal1, store]));
    /* his fault-lost veteran, fresh and free, at his fight-mates' level */
    ok(tag + ' L6 his fault-lost veteran stands in this town\'s line, fresh, free, at his fight-mates\' level', !!tm && tm.fresh && tm.owes === 0 && tm.level >= 1, JSON.stringify(tm));
    let k2 = await at('#sbody .shelf[data-name="TOMAS REYES"] button.act'); await page.waitForTimeout(300); k2 = await at('#sbody .shelf[data-name="TOMAS REYES"] button.act');
    if (k2 && !k2.dis) { await tapAt(tfb.x + k2.x, tfb.y + k2.y); await page.waitForTimeout(1300); }
    const store2 = await tf.evaluate(() => (JSON.parse(localStorage.getItem('bohemia.hired.v1') || '[]')).map(h => h.name));
    ok(tag + ' L6 TAKE BACK brings him back', store2.indexOf('TOMAS REYES') >= 0, JSON.stringify(store2));
    /* the crew screen: he is back whole */
    await tf.evaluate(() => { try { const c = document.querySelector('#sheet.on .close, #sheet.on [data-close]'); if (c) c.click(); } catch (e) {} }); await page.waitForTimeout(600);
    await fr.evaluate(() => { if (window.BohemiaCrewDoor && !BohemiaCrewDoor.isOpen()) BohemiaCrewDoor.open(); });
    let rf2 = null; for (let k = 0; k < 120 && !rf2; k++) { for (const f of page.frames().filter(f => /ROSTER_SCREEN/.test(f.url()))) { const okk = await f.evaluate(() => !!(window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready && BohemiaRosterScreen.state.crew.some(m => /^THE ROAD KNIGHT/.test(m.name)))).catch(() => false); if (okk) { rf2 = f; break; } } if (!rf2) await page.waitForTimeout(250); }
    const after = rf2 ? await rf2.evaluate(() => { const m = BohemiaRosterScreen.state.crew.find(x => /^THE ROAD KNIGHT/.test(x.name)); return { level: m.level, xp: m.xp, perks: m.perks.slice(), stats: Object.assign({}, m.stats) }; }) : null;
    ok(tag + ' L5 the crew screen: he is back whole, his level, XP, perk and numbers as they were', !!after && after.level === before.level && after.xp === before.xp && JSON.stringify(after.perks) === JSON.stringify(before.perks) && JSON.stringify(after.stats) === JSON.stringify(before.stats), JSON.stringify({ before, after }));
    ok(tag + ' L7 nothing thrown', errs.length === 0, JSON.stringify(errs.slice(0, 3)));
  } catch (e) { ok(tag + ' the walk ran', false, String(e.stack || e).slice(0, 300)); }
  await d.close();
}

(async () => {
  const args = process.argv.slice(2), profs = args.filter(a => !a.startsWith('--'));
  headless();
  if (args.includes('--headless')) { console.log('\n' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); }
  for (const p of (profs.length ? profs : ['phone_portrait', 'phone_landscape', 'widescreen'])) await live(p);
  if (!profs.length || args.includes('--plant')) {
    for (const P of ['P1', 'P2']) { const pp = pass, ff = fail, r0 = RED.length; await live('phone_portrait', P); const leg = P === 'P1' ? 'L5' : 'L4', reds = RED.slice(r0);
      console.log('  (planted ' + P + ': ' + reds.length + ' red: ' + reds.map(m => m.split(' ').slice(2, 3).join(' ')).join(', ') + ')'); pass = pp; fail = ff; RED.length = r0; PLANTED[P] = reds.some(m => m.indexOf(' ' + leg + ' ') >= 0); }
    ok('P1 his record never laid back on turns L5 red', PLANTED.P1); ok('P2 a man taken back for nothing turns L4 red', PLANTED.P2);
  }
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
