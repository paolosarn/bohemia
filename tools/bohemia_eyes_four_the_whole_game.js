/* ============================================================================
   EYES 4: THE WHOLE GAME, WALKED AS A STRANGER ON A SLOWED PHONE (12/4/26; the coordinator: 'THE FULL SWEEP, THE WHOLE ENCHILADA.
   Paolo (12/4): I don't want 1% decrease in effort'; VAMILY rules 480(c)(d), 482, 499(h), 500 to 510).
   The demo (EYES_PAGE=alpha: the alpha) at 390x844 (EYES_SIDE=1: 844x390), the CPU slowed 4x, valley EYES_WORLD, a new game
   through the door; then only what a stranger does, by real touches where the glass draws things. Every step: the frames a
   second, the worst frame, the frames over 50 ms, the longest task in any frame, THE IPHONE'S COUNT (canvases / everything, MB),
   the words said, the buttons on the glass, a still; every page error and crash with the step it came on (rule 507); every word
   on the glass that still talks of acts or generations (rule 510). The kit: tools/bohemia_eyes_stranger_kit.js.
   EYES_PART=town   the first town: the status line (12/2r THE ROUND READS) and its words; the hall: hire a man; the board: take a
                    job, the board again (12/2p THE JOBS RUN OUT); a gun or armour shop: a finger on a piece, its strip; the crew
                    screen from the phone: BAG and LEVEL UP (12/2t); LEAVE; the map: a drag and a pinch.
   EYES_PART=fight  the first town, the board's first job taken, LEAVE, the phone's job tapped, the road (cards answered the
                    stranger's way: the last choice; a meet: ENGAGE), the fight on AUTO to its end, the end screen, a level-up if one
                    is offered, LEAVE; the clock and his name (FOLLOWERS) before and after; HEAL (the camp) and BREAK CAMP; the next
                    town by a finger on its plate; and, SEEDED and said so, a level given to his second man to walk LEVEL UP and the
                    perks by taps (12/3a, 12/3b): every perk offered, its words, the take.
   EYES_PART=raft   the valley's first rain (BohemiaWeather.nextFlow), a finger on the nearest raft, its card, the first ride, the landing.
   EYES_PART=again  a few moves, the page closed and opened again: the title's CONTINUE, and what came back (day, men, batteries).
   node tools/bohemia_eyes_four_the_whole_game.js <outdir>
   ========================================================================== */
'use strict';
const K = require('./bohemia_eyes_stranger_kit.js');
const OUT = process.argv[2] || '/tmp/eyes_four';
const PART = process.env.EYES_PART || 'town';

(async () => {
  /* EYES 5 12/4 (rule 512(c)): EYES_LAPTOP=1 walks it on the cheap laptop (1366 x 768, a mouse, integrated graphics), EYES_STRIPPED=1 on
     the code the deploy serves */
  const k = await K.open({ out: OUT, page: process.env.EYES_PAGE === 'alpha' ? 'alpha' : 'demo', side: !!process.env.EYES_SIDE, cpu: +(process.env.EYES_CPU || 4), world: process.env.EYES_WORLD || 'K7QM9X',
    laptop: !!process.env.EYES_LAPTOP, stripped: !!process.env.EYES_STRIPPED });
  const { page, log, wait, until, city, settle, where, findText, tap, step } = k;
  const extraNote = {};
  try {
    const d = await k.door(); extraNote.door = d.times;
    if (!d.inGame) return;
    await wait(4000);
    const C = () => city();
    const here = async () => { const bar = await page.evaluate(() => { const b = document.querySelector('#bmtb'); return b ? b.innerText.replace(/\s+/g, ' ').trim().slice(0, 160) : null; }).catch(() => null);
      const h = await hereCity(); if (h && typeof h === 'object') h.bar = bar; return h; };
    const hereCity = async () => C().evaluate(() => { let co = null, ren = null; try { co = BohemiaPhone.P.company(); } catch (e) {} try { ren = { score: BohemiaRenown.score(), band: BohemiaRenown.band() }; } catch (e) {}
      return { town: LOOP.open ? LOOP.open.name : null, at: [city.x, city.y], day: T.day, min: T.min, bat: (typeof batteries !== 'undefined' ? batteries : (typeof BATT !== 'undefined' ? BATT : null)),
        men: co ? (co.men || co.fighters || co) : null, held: (LOOP.held || []).map(j => ({ id: j.id, title: j.title, kind: j.kind || null, skulls: j.skulls, crew: j.crew, pay: j.pay })), renown: ren }; }).catch(e => 'THREW ' + e);
    const sheet = async () => { const s = await settle(); if (!s) return null; return s.f.evaluate(() => { const e = document.getElementById('sheet'); return e && e.classList.contains('on') ? e.innerText.replace(/\s+/g, ' ').slice(0, 900) : null; }).catch(() => null); };
    const leaveBtn = async (re) => (await findText('button,div,.act', re || '^LEAVE$')) || (await settle() && await where((await settle()).f, '#leave'));
    const closeSheet = async () => { const s = await settle(); if (!s) return; await k.tapIn(s.f, '#close'); await wait(1500); };
    const building = async (key) => { const s = await settle(); if (!s) return null; const q = await s.f.evaluate((key) => { try { return BohemiaSettlement.where(key); } catch (e) { return null; } }, key).catch(() => null);
      return q ? { x: s.b.x + q.x, y: s.b.y + q.y } : null; };
    const mix = async () => { const s = await settle(); if (!s) return null; return s.f.evaluate(() => window.__TOWN_MIX_HERE ? JSON.parse(JSON.stringify(window.__TOWN_MIX_HERE)) : null).catch(() => null); };
    const statusLine = async () => page.evaluate(() => { const r = document.querySelector('#bohphone .rd3'); if (!r) return null;
      return { marks: [...r.querySelectorAll('i.rk')].map(i => ({ k: i.dataset.k, lit: i.classList.contains('lit'), t: i.textContent.trim() })), round: window.__PHONE_ROUND ? JSON.parse(JSON.stringify(window.__PHONE_ROUND)) : null }; }).catch(() => null);
    /* the road on the way somewhere: a card (the stranger takes the last choice), a meet (ENGAGE), a fight (AUTO to its end) */
    const fightThrough = async (label) => {
      const ff = await until(async () => { const f = await k.fightNow(); return f && await f.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false) ? f : null; }, 60000);
      if (!ff) return { fight: 'never came' };
      const bell = await ff.evaluate(() => { const S = FIGHT.S, th = S.units.filter(u => u.side === 'them'), me = S.units.filter(u => u.side === 'you'); const kinds = {}; th.forEach(u => { const kk = u.kind || u.type || u.id || '?'; kinds[kk] = (kinds[kk] || 0) + 1; }); return { them: th.length, mine: me.length, kinds }; }).catch(e => 'THREW ' + e);
      const S0 = await step(label + ': the fight at the bell', null, null, 0, async () => bell);
      /* the lineup ('Your line, before the fight'): FIGHT on the phone begins it; then the phone's AUTO (its circle, aria-label auto) if it is not on */
      const go = await findText('button,div', '^FIGHT$');
      await step(label + ': FIGHT tapped (the lineup)', go, null, 0, async () => ({ fightButton: go && go.t }));
      await wait(2500);
      const au = await where(page.mainFrame(), '[aria-label=auto]'); const auOn = await page.evaluate(() => { const b = document.querySelector('[aria-label=auto]'); return b ? b.classList.contains('on') : null; }).catch(() => null);
      log('  AUTO on the glass', JSON.stringify(au), 'on already:', auOn);
      const auto = auOn ? null : au;
      const S1 = await step(label + ': AUTO ' + (auOn ? 'already on' : 'tapped') + ', the fight plays', auto, async () => { const f = k.fight(); if (!f) return 'closed'; return f.evaluate(() => FIGHT.S.over ? (FIGHT.S.result || 'over') : null).catch(() => null); }, 240000,
        async () => ({ autoButton: auto && auto.t, result: await (k.fight() ? k.fight().evaluate(() => ({ over: FIGHT.S.over, result: FIGHT.S.result, theirsLeft: FIGHT.S.units.filter(u => u.side === 'them' && !u.dead).length, mineUp: FIGHT.S.units.filter(u => u.side === 'you' && !u.dead && !u.down).length })).catch(() => null) : null) }));
      const t1 = S1.secs; extraNote.fights = (extraNote.fights || []).concat([{ label, bell, secs: t1, auto: S1.more }]);
      const sp = await until(async () => { const s = k.spoils(); return s && await s.evaluate(() => window.BohemiaAftermath && BohemiaAftermath.state().on).catch(() => false) ? s : null; }, 60000);
      const S2 = await step(label + ': the end screen', null, null, 0, async () => sp ? sp.evaluate(() => ({ words: document.body.innerText.replace(/\s+/g, ' ').slice(0, 500), perk: !!document.querySelector('button.perk'), camp: !!document.getElementById('camp') })) : 'NO END SCREEN');
      return { bell, sp: !!sp, end: S2.more, auto: S1.more };
    };
    const roadOn = async (label, ms) => { const t0 = Date.now(), seen = [];
      while (Date.now() - t0 < ms) {
        const st = await C().evaluate(() => { const rc = document.getElementById('roadcard'); const rcOn = rc && rc.offsetParent !== null && getComputedStyle(rc).display !== 'none';
          return { road: rcOn ? rc.innerText.replace(/\s+/g, ' ').slice(0, 300) : null, meet: !!(window.MEET && MEET.up), fighting: !!(LOOP && LOOP.fighting), going: !!(typeof TRAVEL !== 'undefined' && TRAVEL && TRAVEL.i < TRAVEL.path.length), town: LOOP.open ? LOOP.open.name : null }; }).catch(() => null);
        if (!st) { await wait(800); continue; }
        if (st.town) return { arrived: st.town, seen };
        if (st.road) { const b = await where(C(), '#roadcard button'); await step(label + ': a road card', null, null, 0, async () => ({ card: st.road, takes: b && b.t })); seen.push('card: ' + st.road.slice(0, 100)); if (b) { await tap(b); await wait(2500); } continue; }
        if (st.meet) { const e = await findText('button', 'ENGAGE|FIGHT'); await step(label + ': a meet card', null, null, 0, async () => ({ engage: e && e.t })); seen.push('meet'); if (e) await tap(e); else await C().evaluate(() => { try { MEET_DONE(true); } catch (e) {} }); await wait(3000);
          const r = await fightThrough(label); seen.push({ fight: r.bell }); await leaveEnd(label); continue; }
        if (await k.fightNow()) { const r = await fightThrough(label); seen.push({ fight: r.bell }); await leaveEnd(label); continue; }
        if (!st.going) return { stopped: true, seen };
        await wait(1000); }
      return { timeout: true, seen }; };
    const leaveEnd = async (label) => { for (let i = 0; i < 8; i++) { const s = k.spoils(); if (!s && !k.fight()) break; const b = (s && await where(s, '#leave')) || await findText('button', '^LEAVE$'); if (b) await tap(b); await wait(2500); }
      await step(label + ': back on the map after LEAVE', null, async () => !k.fight(), 30000, here); };
    const crewSides = async (label, picks) => {
      const rf = await until(async () => { const f = k.roster(); return f && await f.evaluate(() => !!window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready).catch(() => false) ? f : null; }, 30000);
      if (!rf) { await step(label + ': the crew screen', null, async () => false, 1000); return null; }
      await wait(1500);
      const READ = () => ({ view: BohemiaRosterScreen.state.view, flip: [...document.querySelectorAll('#viewflip')].map(b => b.textContent.trim() + (b.dataset.view ? '>' + b.dataset.view : '')),
        man: (() => { const m = BohemiaRosterScreen.state.crew[BohemiaRosterScreen.state.sel]; return m ? { name: m.name, level: m.level, perks: (m.perks || []).length, points: m.perkPoints != null ? m.perkPoints : m.points, rolls: (m.rolls || []).length } : null; })(),
        raises: document.querySelectorAll('#levelup [data-raise]').length, perkList: [...document.querySelectorAll('#plist button')].map(b => b.innerText.replace(/\s+/g, ' ').trim().slice(0, 160)),
        stash: document.querySelectorAll('#stash .slot, .stash .slot, #shelf .slot').length, said: (document.getElementById('said') || {}).textContent || '' });
      const a0 = await rf.evaluate(READ);
      await step(label + ': the crew screen as it opens (' + a0.view + ')', null, null, 0, async () => a0);
      const other = a0.view === 'level' ? 'bag' : 'level';
      /* the flip and DONE are where the glass draws them: on the phone when the phone carries the crew page (upright), else in the screen's bar */
      const flipAt = async () => (await findText('button', '^(BAG \\d+ ?/ ?\\d+|LEVEL UP|BAG)$')) || await where(rf, '#viewflip');
      const fl = await flipAt(); log('  the flip on the glass', JSON.stringify(fl));
      await step(label + ': the flip tapped to ' + other.toUpperCase() + ' (' + (fl && fl.t) + ', ' + (fl && fl.frame) + ')', fl, async () => (await rf.evaluate(() => BohemiaRosterScreen.state.view)) === other, 8000, async () => rf.evaluate(READ));
      if (picks) {
        if ((await rf.evaluate(() => BohemiaRosterScreen.state.view)) !== 'level') await tap(await flipAt());
        await wait(800);
        const ks = await rf.evaluate(() => [...document.querySelectorAll('#levelup [data-raise]')].map(b => b.dataset.raise));
        const np = await rf.evaluate(() => { const m = BohemiaRosterScreen.state.crew[BohemiaRosterScreen.state.sel]; return (m.rolls && m.rolls[0] && m.rolls[0].pick) || 3; });
        for (let i = 0; i < Math.min(np, ks.length); i++) { await tap(await where(rf, '#levelup [data-raise="' + ks[i] + '"]')); await wait(400); }
        await step(label + ': ' + Math.min(np, ks.length) + ' raises picked, RAISE THEM', await where(rf, '#raise'), async () => (await rf.evaluate(() => document.querySelectorAll('#plist button').length)) > 0, 10000, async () => rf.evaluate(READ));
        const perks = await rf.evaluate(() => [...document.querySelectorAll('#plist button')].map(b => b.innerText.replace(/\s+/g, ' ').trim()));
        log('  PERKS OFFERED', JSON.stringify(perks).slice(0, 1500)); extraNote.perksOffered = (extraNote.perksOffered || []).concat([perks]);
        const first = await where(rf, '#plist button');
        if (first) { await tap(first); await wait(700); const lit = await where(rf, '#plist button.pklit');
          await step(label + ': a perk tapped once (lit), then again (taken)', lit, async () => (await rf.evaluate(() => { const m = BohemiaRosterScreen.state.crew[BohemiaRosterScreen.state.sel]; return (m.perks || []).length; })) > 0, 10000,
            async () => Object.assign(await rf.evaluate(READ), { litWas: lit && lit.t })); }
      }
      const done = (await findText('button,div', '^DONE$')) || await where(rf, '#done'); log('  DONE on the glass', JSON.stringify(done));
      await step(label + ': DONE', done, async () => { for (const f of page.frames()) { const o = await f.evaluate(() => window.BohemiaCrewDoor && BohemiaCrewDoor.isOpen ? (BohemiaCrewDoor.isOpen() ? 'open' : 'shut') : null).catch(() => null); if (o) return o === 'shut'; } return !k.roster(); }, 15000);
      return a0; };

    if (PART === 'town') {
      const m0 = await mix();
      await step('the first town as it opens', null, null, 0, async () => ({ here: await here(), mix: m0 && { place: m0.place, boxes: m0.boxes, boarded: m0.boarded }, status: await statusLine() }));
      const rd = await where(page.mainFrame(), '#bohphone .rd3');
      await step('a finger on the town status line', rd, null, 0, async () => ({ status: await statusLine(), glass: await k.glass() }));
      /* the hall: a man to hire */
      const hall = await building('hall');
      await step('a finger on the hall', hall, async () => !!(await sheet()), 15000, async () => ({ sheet: await sheet() }));
      const s = await settle(); const hire = s && await where(s.f, '#sbody button.act', 'Hire');
      const before = await here();
      await step('HIRE tapped', hire && !hire.dis ? hire : null, null, 0, async () => ({ hireButton: hire, before: before.men, after: (await here()).men, hired: await s.f.evaluate(() => window.__HIRED_LOCKED || null).catch(() => null), sheet: await sheet() }));
      await closeSheet();
      /* the board: a job to take, and the board after */
      const board = await building('board');
      await step('a finger on the board', board, async () => !!(await sheet()), 15000, async () => ({ sheet: await sheet() }));
      const s2 = await settle(); const client = s2 && await where(s2.f, '#sbody .act.client');
      await step('the first job on the board', client, null, 0, async () => ({ sheet: await sheet() }));
      const take = s2 && await where(s2.f, '#sbody .acts .act', 'take it');
      await step('TAKE IT', take, async () => (await here()).held.length > 0, 10000, async () => ({ held: (await here()).held, sheet: await sheet() }));
      await closeSheet();
      await step('the board again', await building('board'), async () => !!(await sheet()), 15000, async () => ({ sheet: await sheet(), status: await statusLine() }));
      await closeSheet();
      /* a gun or armour shop: what a finger on a piece says */
      const m1 = await mix(); const shop = ((m1 && m1.boxes) || []).find(x => /^(arms|smith|armourer)$/.test(x));
      if (shop) { await step('a finger on the ' + shop, await building(shop), async () => !!(await sheet()), 15000, async () => ({ sheet: await sheet() }));
        const s3 = await settle(); const piece = s3 && await where(s3.f, '#shelfgrid .slot.full');
        await step('a finger on a piece on the shelf', piece, null, 0, async () => ({ strip: await s3.f.evaluate(() => { const e = document.getElementById('shopstrip'); return e ? e.innerText.replace(/\s+/g, ' ').slice(0, 300) : null; }).catch(() => null) }));
        await closeSheet(); } else log('  no gun or armour shop in this town:', JSON.stringify(m1 && m1.boxes));
      /* the crew screen from the phone */
      const crewApp = await where(page.mainFrame(), '#bohphone .app[data-app=crew]') || (await settle() && await where((await settle()).f, '#crew'));
      await step('the crew door tapped', crewApp, async () => !!k.roster(), 20000);
      await crewSides('the crew', false);
      /* LEAVE the town */
      const s4 = await settle(); const lv = await leaveBtn();
      await step('LEAVE the town', lv, async () => !(await C().evaluate(() => LOOP.open)), 20000, here);
      /* the map: a drag and a pinch, the frames while the finger moves */
      const vp = page.viewportSize(); const cx = vp.width / 2, cy = vp.height / 2;
      if (k.laptop) {   /* EYES 5: the laptop's mouse: a held drag, the wheel out and in */
        await step('a mouse drag across the map', null, null, 0, async () => { const t0 = await k.meter(); await page.mouse.move(cx, cy); await page.mouse.down();
          for (let i = 1; i <= 30; i++) { await page.mouse.move(cx - i * 8, cy - i * 4); await wait(33); } await page.mouse.up(); await wait(600); return { during: await k.span(t0) }; });
        for (const [nm, dy] of [['the wheel out on the map', 120], ['the wheel in on the map', -120]]) await step(nm, null, null, 0, async () => { const t0 = await k.meter(); await page.mouse.move(cx, cy);
          for (let i = 0; i < 10; i++) { await page.mouse.wheel(0, dy); await wait(80); } await wait(800); return { during: await k.span(t0), zoom: await C().evaluate(() => ({ TW: typeof TW !== 'undefined' ? TW : null, mode: MODE })).catch(() => null) }; });
      } else {
      await step('a drag across the map', null, null, 0, async () => { const t0 = await k.meter();
        const cdp = k.cdp; const pt = (x, y) => [{ x, y, id: 1 }];
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pt(cx, cy) });
        for (let i = 1; i <= 30; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: pt(cx - i * 5, cy - i * 3) }); await wait(33); }
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(600); return { during: await k.span(t0) }; });
      await step('a pinch out on the map', null, null, 0, async () => { const t0 = await k.meter(); const cdp = k.cdp;
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: cx - 40, y: cy, id: 1 }, { x: cx + 40, y: cy, id: 2 }] });
        for (let i = 1; i <= 25; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: cx - 40 - i * 4, y: cy, id: 1 }, { x: cx + 40 + i * 4, y: cy, id: 2 }] }); await wait(33); }
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(800); return { during: await k.span(t0), zoom: await C().evaluate(() => ({ TW: typeof TW !== 'undefined' ? TW : null, mode: MODE })).catch(() => null) }; });
      await step('a pinch in on the map', null, null, 0, async () => { const t0 = await k.meter(); const cdp = k.cdp;
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: cx - 140, y: cy, id: 1 }, { x: cx + 140, y: cy, id: 2 }] });
        for (let i = 1; i <= 25; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: cx - 140 + i * 4, y: cy, id: 1 }, { x: cx + 140 - i * 4, y: cy, id: 2 }] }); await wait(33); }
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(800); return { during: await k.span(t0), zoom: await C().evaluate(() => ({ TW: typeof TW !== 'undefined' ? TW : null, mode: MODE })).catch(() => null) }; });
      }
    }

    if (PART === 'fight') {
      const h0 = await here(); extraNote.start = h0;
      await step('the first town', null, null, 0, async () => h0);
      await step('a finger on the board', await building('board'), async () => !!(await sheet()), 15000, async () => ({ sheet: await sheet() }));
      const s2 = await settle(); await tap(s2 && await where(s2.f, '#sbody .act.client')); await wait(1500);
      await step('TAKE IT', s2 && await where(s2.f, '#sbody .acts .act', 'take it'), async () => (await here()).held.length > 0, 10000, async () => ({ held: (await here()).held }));
      await closeSheet();
      const s4 = await settle(); await step('LEAVE the town', await leaveBtn(), async () => !(await C().evaluate(() => LOOP.open)), 20000, here);
      await wait(3000);
      const jc = await where(page.mainFrame(), '#bohphone .jc');
      await step('the job on his phone tapped', jc, async () => C().evaluate(() => !!(typeof TRAVEL !== 'undefined' && TRAVEL && TRAVEL.i < TRAVEL.path.length) || !!(window.MEET && MEET.up) || !!LOOP.fighting), 6000, async () => ({ jc: jc && jc.t }));
      if (!(await C().evaluate(() => !!(typeof TRAVEL !== 'undefined' && TRAVEL && TRAVEL.i < TRAVEL.path.length)).catch(() => false))) { const jc2 = await where(page.mainFrame(), '#bohphone .jc'); if (jc2) { await tap(jc2); await wait(1500); } }
      const r = await roadOn('to the job', 200000); log('  the road to the job', JSON.stringify(r).slice(0, 400)); extraNote.toTheJob = r;
      const h1 = await here(); extraNote.afterJob = h1;
      await step('his name and the clock after the job', null, null, 0, async () => ({ before: { day: h0.day, min: h0.min, renown: h0.renown, bat: h0.bat, held: h0.held.length }, after: { day: h1.day, min: h1.min, renown: h1.renown, bat: h1.bat, held: h1.held.length } }));
      /* the camp: HEAL on the phone, then BREAK CAMP */
      const heal = await where(page.mainFrame(), '#bohphone .app[data-app=heal]');
      await step('HEAL tapped (the camp)', heal, async () => C().evaluate(() => !!(window.BohemiaMapCamp && BohemiaMapCamp.on())), 20000, async () => ({ camp: await C().evaluate(() => BohemiaMapCamp.state ? JSON.parse(JSON.stringify(BohemiaMapCamp.state())) : null).catch(() => null) }));
      await wait(4000);
      const brk = await leaveBtn('^(BREAK CAMP|LEAVE)$');
      await step('BREAK CAMP', brk || await where(page.mainFrame(), '#bohphone .app[data-app=heal]'), async () => C().evaluate(() => !(window.BohemiaMapCamp && BohemiaMapCamp.on())), 20000, async () => ({ why: await C().evaluate(() => window.__CAMP ? window.__CAMP.why : null).catch(() => null), here: await here() }));
      /* the next town: a finger on its plate where the map draws it */
      const plate = await C().evaluate(() => { const H = window.MAP_TOWN_HIT || []; const me = LOOP.visited || {}; const cv = document.getElementById('cv').getBoundingClientRect();
        const c = H.filter(t => t && t.plate && t.name && (!t.name || !(window.__EYES_VISITED || {})[t.name])).map(t => ({ name: t.name, x: cv.left + (t.plate.x + t.plate.w / 2) * cv.width / (typeof CVW !== 'undefined' ? CVW : cv.width), y: cv.top + (t.plate.y + t.plate.h / 2) * cv.height / (typeof CVH !== 'undefined' ? CVH : cv.height) }))
          .filter(p => p.x > 20 && p.y > 80 && p.x < innerWidth - 20 && p.y < innerHeight - 160); return c; }).catch(e => 'THREW ' + e);
      log('  plates on the glass', JSON.stringify(plate).slice(0, 300));
      const fb = await k.box(C());
      const pick = Array.isArray(plate) && plate.find(p => p.name !== h0.town) || null;
      if (pick) { await step('a finger on ' + pick.name + "'s plate", { x: fb.x + pick.x, y: fb.y + pick.y }, null, 0, async () => ({ tapped: await C().evaluate(() => window.__MAP_TAP ? JSON.parse(JSON.stringify(window.__MAP_TAP)) : null).catch(() => null) }));
        const go = await findText('button', 'TRAVEL|GO THERE|WALK|^GO$'); if (go) { await tap(go); await wait(1500); }
        const r2 = await roadOn('to ' + pick.name, 200000); extraNote.toNext = r2;
        await step('the next town (' + (r2.arrived || 'not reached') + ')', null, null, 0, async () => ({ here: await here(), status: await statusLine(), mix: await mix() })); }
      /* SEEDED, said so: a level given to his second man (the crew screen's own BohemiaRoster.levelUp), then LEVEL UP walked by taps */
      const crewApp = await where(page.mainFrame(), '#bohphone .app[data-app=crew]');
      await step('the crew door tapped (for the level-up)', crewApp, async () => !!k.roster(), 20000);
      const rf = await until(async () => { const f = k.roster(); return f && await f.evaluate(() => !!window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready).catch(() => false) ? f : null; }, 30000);
      if (rf) { const who = await rf.evaluate(() => { const R = BohemiaRosterScreen, S = R.state; const i = S.crew.length > 1 ? 1 : 0; const m = S.crew[i]; BohemiaRoster.levelUp(m, Math.random); R.choose(i); return { name: m.name, level: m.level }; }).catch(e => 'THREW ' + e);
        log('  SEEDED: a level given to', JSON.stringify(who)); await wait(900);
        await crewSides('the level-up (seeded)', true); }
    }

    if (PART === 'raft') {
      const flow = await C().evaluate(() => { const nf = BohemiaWeather.nextFlow(BOH_ONE_SEED() >>> 0, 1, 0, 60); if (!nf) return null; DAY.day = nf.day; DAY.min = Math.round((nf.t + 0.01) * 1440); daySync(); return { day: nf.day, flow: BohemiaRainRaft.flow() }; }).catch(e => 'THREW ' + e);
      log('  the first rain', JSON.stringify(flow));
      const s4 = await settle(); await tap(await leaveBtn()); await wait(4000);
      /* EYES 5 12/4: a stranger looks at the wet map a while: up to 30 s for a raft to be drawn on the glass (its picture loads on the first
         rain), and what the map drew (RR.drew: water, rafts, landings) and the nearest landing (in the fog or not) */
      await step('the rain on the map', null, async () => C().evaluate(() => BohemiaRainRaft.flow() === 1 && (BohemiaRainRaft.hits || []).length > 0), 30000, async () => ({ flow: await C().evaluate(() => BohemiaRainRaft.flow()), hits: await C().evaluate(() => (BohemiaRainRaft.hits || []).length),
        drew: await C().evaluate(() => JSON.parse(JSON.stringify(BohemiaRainRaft.drew || null))).catch(() => null) }));
      const rp = await C().evaluate(() => { const cv = document.getElementById('cv').getBoundingClientRect(); const h = (BohemiaRainRaft.hits || []).map(x => x.box).filter(Boolean).map(b => ({ x: cv.left + (b.x + b.w / 2) * cv.width / CVW, y: cv.top + (b.y + b.h / 2) * cv.height / CVH }))
        .filter(p => p.x > 10 && p.y > 60 && p.x < innerWidth - 10 && p.y < innerHeight - 150); return h[0] || null; }).catch(e => null);
      const fb = await k.box(C());
      await step('a finger on the raft', rp && { x: fb.x + rp.x, y: fb.y + rp.y }, async () => C().evaluate(() => { const rc = document.getElementById('roadcard'); return rc && rc.offsetParent !== null; }), 15000,
        async () => ({ card: await C().evaluate(() => document.getElementById('roadcard').innerText.replace(/\s+/g, ' ').slice(0, 400)).catch(() => null), offered: await C().evaluate(() => JSON.parse(JSON.stringify(BohemiaRainRaft.offered || null))).catch(() => null) }));
      /* EYES 5 12/4: every choice on the raftman's card (12/4ze THE WASH TO THE LAKE adds 'DOWN THE WASH TO' a marina); EYES_LAKE=1 takes
         that one, else the first landing; and what the water's sound module played (12/4s THE WATER HEARD: window.BOH_WATER.log) */
      const choices = await C().evaluate(() => [...document.querySelectorAll('#roadcard button')].filter(b => b.offsetParent !== null).map(b => b.textContent.trim().replace(/\s+/g, ' '))).catch(() => []);
      log('  the raftman offers', JSON.stringify(choices));
      const b = process.env.EYES_LAKE ? (await where(C(), '#roadcard button', 'DOWN THE WASH|LAKE|BAY|BEACH|MARINA')) : (await where(C(), '#roadcard button', '^TO ')) || await where(C(), '#roadcard button');
      const heard = async () => page.evaluate(() => window.BOH_WATER ? { log: (BOH_WATER.log || []).slice(-30), want: BOH_WATER.want, rideKind: BOH_WATER.rideKind } : null).catch(() => null);
      const h0 = await heard(); log('  heard before the ride', JSON.stringify(h0).slice(0, 600));
      const r = await (async () => { if (!b) return null; await tap(b); await wait(2000); return roadOn('the raft ride', +(process.env.EYES_RIDE_MS || 150000)); })();
      await step('after the ride (' + JSON.stringify(r && (r.arrived || r.stopped || r.timeout)) + ')', null, null, 0, async () => ({ choices, took: b && b.t, r, here: await here(), heard: await heard() }));
    }

    if (PART === 'place') {
      /* his place the way EYES 2's walk goes (tools/bohemia_eyes_stranger_his_place.js): day 2, the face's gold buttons, GO IN, a plot */
      await step('LEAVE the first town', await leaveBtn(), async () => !(await C().evaluate(() => LOOP.open)), 20000);
      await C().evaluate(() => { T.day = 2; DAY.day = 2; try { daySync(); } catch (e) {} }); await wait(3000);
      for (const [word, re] of [['LOOK FOR GROUND', '^LOOK FOR GROUND$'], ['WALK THERE', '^WALK THERE$'], ['PLANT HERE', '^PLANT HERE$'], ['PLANT HERE (sure)', '^PLANT HERE$'], ['GO IN', '^GO IN$']]) {
        let b = null; for (let i = 0; i < 40 && !b; i++) { b = await findText('button,div', re); if (!b) await wait(1000); }
        await step(word, b, null, 0, async () => ({ said: (await k.glass()).said })); if (word === 'WALK THERE') await until(async () => findText('button,div', '^PLANT HERE$'), 60000); await wait(1500); }
      await wait(3000);
      const hf = page.frames().find(f => /HOME|SETTLEMENT/.test(f.url()) && f !== page.mainFrame());
      const plot = hf && await hf.evaluate(() => { try { return window.__HOME_PLOT_AT ? __HOME_PLOT_AT(1) : null; } catch (e) { return 'THREW ' + e; } }).catch(e => 'THREW ' + e);
      log('  his place frame', hf && hf.url().split('/').pop(), 'plot 1', JSON.stringify(plot));
      await step('inside his place', null, null, 0, async () => ({ plot, errs: k.errs.slice(-3) }));
      const plots = hf ? await hf.evaluate(() => { const o = []; for (let i = 1; i <= 12; i++) { let p = null; try { p = window.__HOME_PLOT_AT(i); } catch (e) { o.push({ n: i, threw: String(e).slice(0, 80) }); continue; } if (p) o.push({ n: i, x: Math.round(p.x), y: Math.round(p.y), empty: p.empty, open: p.open }); } return o; }).catch(e => 'THREW ' + e) : [];
      log('  the plots', JSON.stringify(plots));
      const hb = await k.box(hf);
      for (const n of [6, 3]) { const p = Array.isArray(plots) && plots.find(q => q.n === n && q.x != null); if (!p) continue;
        await step('a finger on plot ' + n, { x: hb.x + p.x, y: hb.y + p.y }, async () => !!(await hf.evaluate(() => { const e = document.getElementById('sheet'); return e && e.classList.contains('on'); }).catch(() => false)), 10000,
          async () => ({ desk: await hf.evaluate(() => { const e = document.getElementById('sheet'); return e ? e.innerText.replace(/\s+/g, ' ').slice(0, 500) : null; }).catch(() => null), errs: k.errs.slice(-2) }));
        const b = await where(hf, '#sbody .act[data-build]'); if (b && !b.dis) { await step('build the first piece the desk lets stand (' + b.t + ')', b, null, 0, async () => ({ landed: await hf.evaluate(() => window.__HOME_LANDED || null).catch(() => null), errs: k.errs.slice(-2) })); break; }
        await tap(await where(hf, '#close')); await wait(1200); }
      await step('LEAVE his place', await leaveBtn(), async () => !(await C().evaluate(() => LOOP.open)), 20000, async () => ({ errs: k.errs.slice(-2) }));
    }

    if (PART === 'again') {
      /* something to lose: a man hired, a job taken, then away from the town */
      await tap(await building('hall')); await until(async () => !!(await sheet()), 15000); const sh = await settle(); const hb = sh && await where(sh.f, '#sbody button.act', 'Hire'); if (hb && !hb.dis) { await tap(hb); await wait(2500); } await closeSheet();
      await tap(await building('board')); await until(async () => !!(await sheet()), 15000); const sb = await settle(); await tap(sb && await where(sb.f, '#sbody .act.client')); await wait(1500); await tap(sb && await where(sb.f, '#sbody .acts .act', 'take it')); await wait(2500); await closeSheet();
      const h0 = await here(); log('  before closing: men', JSON.stringify(h0.men), 'held', h0.held.length, 'bar', h0.bar);
      const s4 = await settle(); await step('LEAVE the first town', await leaveBtn(), async () => !(await C().evaluate(() => LOOP.open)), 20000, here);
      await wait(8000);
      const saved = await page.evaluate(() => { try { return CITYSAVE.load().data.day; } catch (e) { return 'THREW ' + e; } });
      log('  the save says day', saved);
      await page.reload({ waitUntil: 'load', timeout: 300000 });
      const cont = await until(async () => findText('#front [data-k=cont], div, button', '^CONTINUE$'), 150000);
      await step('the title again: CONTINUE', cont, async () => { const c = C(); return c && c.evaluate(() => typeof LOOP !== 'undefined' && MODE === 'city' && typeof T !== 'undefined' && T.day > 0).catch(() => false); }, 150000,
        async () => ({ before: h0, after: await here(), saved }));
    }
  } catch (e) { log('THE WALK THREW', String(e && e.stack || e).slice(0, 400)); k.trouble.push({ kind: 'TOOL', at: 'the walk', e: String(e).slice(0, 200) }); }
  require('fs').writeFileSync(require('path').join(OUT, 'notes.json'), JSON.stringify(extraNote, null, 1));
  const r = await k.finish();
  console.log('DONE steps', r.steps.length, 'errors', r.errs.length, 'trouble', JSON.stringify(r.trouble).slice(0, 600), 'acts', r.acts.length);
})();
