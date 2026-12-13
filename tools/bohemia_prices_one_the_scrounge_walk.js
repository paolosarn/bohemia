#!/usr/bin/env node
/* ============================================================================
   PRICES ONE: THE SCROUNGE WALK (VAMILY rule 628(b), 12/13/26). RESEARCH ONLY: it plays the demo and writes down the money.

   Paolo 12/12: 'It doesn't make us feel like we're scrounging and scavenging and scrounging just to survive.'
   The brief: a new company's money day by day for its first 20 days, ours MEASURED BY PLAYING THE DEMO headless the way a careful
   player would, beside Battle Brothers'.

   THE CAREFUL PLAYER (one plan, written before the walk, never tuned to its answer):
     - the stranger's door: BEGIN with nothing picked (what the demo deals: A NEW CREW on FULL SHELVES, 290 batteries, 3 men)
     - the pad's fastest step (4x), the way a player who has learned the game sets it
     - in a town: if the wagon holds under 3 nights of food, buy food at the stall up to 5 nights (two taps a unit, the stall's own way);
       sell the junk at a gun shop or an armour shop (SELL THE JUNK); take the best-paying job on the board with 2 skulls or fewer
       (Battle Brothers' careful start: no three-skull job in the first weeks); LEAVE
     - holding a job: walk to where the job says next (slices/bohemia_job_kinds.js nextOf: the crew, the pack, the camp, the client)
     - no job held: the phone's board (the best-paid jobs in the valley) names a town with a job of 2 skulls or fewer: walk there;
       else the town he has been away from longest (the round of the towns, rule 504(c))
     - EVERY FIGHT IS WON: every man of theirs falls (hp 0, dead, as the fight's own fall marks him), then the fight's own end as a
       win (FIGHT.S.result 'won', the way THE LOOP's gate and the first-hour walk clear one), then LOOT ALL and LEAVE on the spoils
       screen; a job that brings him back to the same fight more than five times is dropped (the phone's DROP). So this walk measures the money of a company that never loses: the floor of how rich ours
       is, not its average. The wear a real fight costs (tape, rounds, meds) is the fight's own and is NOT charged here: the record adds
       TUNING's measured cost of a won fight beside the curve, plainly marked.
     - a card on the map (ENGAGE or FALL BACK) is engaged (the driver's engage); a road event takes its first answer
   WHAT IT WRITES: every nightfall's bill (the map's own BILL.last), the purse after it, the food, the men, and the purse's own ledger
   (every credit and debit with its why), to records/target/prices_one_12_13/scrounge_walk.json.

   node tools/bohemia_prices_one_the_scrounge_walk.js [--days 20] [--minutes 75] [--out path]
   ============================================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.join(__dirname, '..');
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const argv = process.argv.slice(2);
const arg = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d; };
const DAYS = +arg('--days', 20);
const MINUTES = +arg('--minutes', 75);
const OUT = arg('--out', path.join(ROOT, 'records/target/prices_one_12_13/scrounge_walk.json'));
const SPEED = +arg('--speed', 4);
const MAXSKULLS = +arg('--skulls', 2);

(async () => {
  const W = { tool: 'tools/bohemia_prices_one_the_scrounge_walk.js', when: new Date().toISOString(), plan: { days: DAYS, speed: SPEED, maxSkulls: MAXSKULLS, fights: 'every fight won (forced)', profile: 'phone upright, touch' },
    byDay: [], events: [], towns: [], jobs: [], stuck: [], errors: [] };
  const save = () => { try { fs.mkdirSync(path.dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, JSON.stringify(W, null, 1) + '\n'); } catch (e) {} };
  const log = (...a) => { const s = a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '); console.log('[' + ((Date.now() - T0) / 1000).toFixed(0) + 's] ' + s); };
  const T0 = Date.now();
  const d = await drive.open({ keepCards: true, engage: true });
  const fr = d.fr, page = d.page;
  page.on('pageerror', (e) => { if (W.errors.length < 40) W.errors.push(String(e && e.message || e).slice(0, 200)); });
  const sleep = (ms) => page.waitForTimeout(ms);
  const waitFor = async (fn, ms, every) => { const s = Date.now(); while (Date.now() - s < ms) { try { if (await fn()) return true; } catch (e) {} await sleep(every || 250); } return false; };
  const cvBox = async () => { const h = await page.$('#cityFrame'); return h ? h.boundingBox() : null; };
  const touchCv = async (sx, sy) => { const fb = await cvBox(); if (!fb) return false; const r = await fr.evaluate(() => { const b = document.getElementById('cv').getBoundingClientRect(); return { x: b.left, y: b.top }; }); await page.touchscreen.tap(fb.x + r.x + sx, fb.y + r.y + sy); return true; };
  const touchCell = async (x, y) => { const q = await fr.evaluate(([x, y]) => { const p = __CITY.isoAt(x, y); return { sx: p.sx, sy: p.sy + TH / 2 }; }, [x, y]); return touchCv(q.sx, q.sy); };
  const shellFight = () => page.evaluate(() => !!(typeof CITYFIGHT !== 'undefined' && CITYFIGHT)).catch(() => false);
  const spoilsUp = () => page.evaluate(() => !!(window.SPOILS && SPOILS.frame)).catch(() => false);
  const settleOpen = () => fr.evaluate(() => !!(LOOP.frame && LOOP.frame.style.display === 'block')).catch(() => false);
  const S = () => fr.evaluate(() => {
    let w = null; try { w = wagonGet(); } catch (e) {}
    let held = []; try { held = (LOOP.held || []).map((j) => ({ id: j.id, title: j.title, pay: j.pay, skulls: j.skulls, plays: j.plays || 'clear-crew', stage: j.stage || null, from: j.from })); } catch (e) {}
    let crew = null; try { crew = crewCount(); } catch (e) {}
    let night = null; try { night = billPerNight(); } catch (e) {}
    return { day: loopDay(), min: (typeof DAY !== 'undefined') ? DAY.min : null, bats: loopBats(), food: w ? (w.food | 0) : null, tape: w ? (w.tape | 0) : null, rounds: w ? (w.rounds | 0) : null, meds: w ? (w.meds | 0) : null,
      crew, night, held, at: [city.x, city.y], travel: !!TRAVEL, speed: TRAVEL_SPEED, open: !!(LOOP.frame && LOOP.frame.style.display === 'block'), openName: LOOP.open ? LOOP.open.name : null,
      nights: window.__BILL_NIGHTS | 0, last: (typeof BILL !== 'undefined' && BILL.last) ? BILL.last : null, done: LOOP.done | 0 };
  });
  const setSpeed = async () => { await fr.evaluate((n) => { try { travelSpeedSet(n); } catch (e) {} }, SPEED).catch(() => {}); };

  /* ---- a fight: the fight's own end as a win, then LOOT ALL and LEAVE ---- */
  const clearFight = async (why) => {
    let f = null;
    for (let i = 0; i < 120 && !f; i++) { const h = await page.$('#fightFrame'); if (h) { const c = await h.contentFrame(); if (c && await c.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board).catch(() => false)) f = c; } if (!f) await sleep(250); }
    let size = null;
    if (f) { size = await f.evaluate(() => { const u = FIGHT.S.units || []; return { ours: u.filter((x) => x.side !== 'them').length, theirs: u.filter((x) => x.side === 'them').length }; }).catch(() => null);
      /* every man of theirs falls first (the fight's own fall: hp 0, dead), so the job counts its heads, the hunt its kills, and the spoils
         hold what they carried; then the fight's own end as a win */
      await f.evaluate(() => { (FIGHT.S.units || []).forEach((u) => { if (u.side === 'them' && !u.dead) { u.hp = 0; u.dead = true; } });
        FIGHT.S.over = true; FIGHT.S.result = 'won'; showOver('won'); }).catch(() => {}); }
    await waitFor(spoilsUp, 15000, 300);
    let loot = null;
    if (await spoilsUp()) {
      const sh = await page.$('#spoilsdoor iframe'), sf = sh ? await sh.contentFrame() : null;
      if (sf) {
        await sleep(1200);
        loot = await sf.evaluate(() => { const b = [...document.querySelectorAll('button,.act,div')].filter((e) => /^LOOT ALL/i.test((e.textContent || '').trim()) && e.getBoundingClientRect().width > 10);
          const e = b.sort((a, c) => a.getBoundingClientRect().width - c.getBoundingClientRect().width)[0]; if (e) { e.click(); return true; } return false; }).catch(() => null);
        await sleep(900);
      }
      await page.evaluate(() => { try { spoilsLeave(); } catch (e) {} }).catch(() => {});
    }
    await waitFor(async () => !(await shellFight()) && !(await spoilsUp()), 20000, 300);
    await sleep(1500);
    const s = await S();
    W.events.push({ t: 'fight', why, day: s.day, min: s.min, size, looted: loot, bats: s.bats });
    return size;
  };

  /* ---- a card on the map (a road event, or a job's talk: both are slices/bohemia_road_events.js card): its first lit answer, touched
     (the card answers a finger's pointerup after its first beat, never a script's click) ---- */
  let cardTries = 0;
  const roadEvent = async () => {
    const up = await fr.evaluate(() => !!(window.BohemiaRoadEvents && BohemiaRoadEvents.up && BohemiaRoadEvents.up())).catch(() => false);
    if (!up) { cardTries = 0; return false; }
    await sleep(650);
    const b = await fr.evaluate(() => { const bs = [...document.querySelectorAll('#roadcard button[data-road]')].filter((e) => !e.disabled && e.getBoundingClientRect().width > 10);
      const head = (document.querySelector('#roadcard') || {}).getAttribute ? document.querySelector('#roadcard').getAttribute('aria-label') : null;
      if (!bs[0]) return null; const r = bs[0].getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, t: bs[0].textContent.trim().slice(0, 80), who: head, n: bs.length }; }).catch(() => null);
    cardTries++;
    if (b) { const fb = await cvBox(); if (fb) await page.touchscreen.tap(fb.x + b.x, fb.y + b.y); }
    if (cardTries > 3) await fr.evaluate(() => { try { document.dispatchEvent(new KeyboardEvent('keydown', { key: '1', bubbles: true })); } catch (e) {} }).catch(() => {});
    if (cardTries > 6) { await fr.evaluate(() => { try { BohemiaRoadEvents.close(false); } catch (e) {} }).catch(() => {}); W.events.push({ t: 'card_closed_unanswered', who: b && b.who }); cardTries = 0; }
    W.events.push({ t: 'card', who: b && b.who, answer: b && b.t, of: b && b.n });
    await sleep(1200);
    return true;
  };

  /* ---- inside the town (the settlement frame) ---- */
  const townRoutine = async () => {
    const fh = await fr.$('#settleFrame'), sf = fh ? await fh.contentFrame() : null, fb = fh ? await fh.boundingBox() : null, cvb = await cvBox();
    if (!sf || !fb || !cvb) return { err: 'no town frame' };
    const tapAt = async (p) => { if (p) await page.touchscreen.tap(cvb.x + fb.x + p.x, cvb.y + fb.y + p.y); return !!p; };
    const tapText = async (re) => { const p = await sf.evaluate((src) => { const re = new RegExp(src, 'i');
        const els = [...document.querySelectorAll('button,.pl,.hot,a,div')].filter((e) => { const r = e.getBoundingClientRect(); const st = getComputedStyle(e); return r.width > 20 && r.height > 20 && st.display !== 'none' && st.visibility !== 'hidden' && re.test((e.textContent || '').trim()); });
        els.sort((a, b) => a.getBoundingClientRect().width * a.getBoundingClientRect().height - b.getBoundingClientRect().width * b.getBoundingClientRect().height);
        const e = els[0]; if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, t: e.textContent.trim().slice(0, 60) }; }, re.source).catch(() => null);
      await tapAt(p); return p; };
    const openPlace = async (k) => { let bp = null; for (let i = 0; i < 12 && !bp; i++) { bp = await sf.evaluate((k) => (window.BohemiaSettlement && BohemiaSettlement.where) ? BohemiaSettlement.where(k) : null, k).catch(() => null); if (!bp) await sleep(250); }
      if (!bp) return false; await tapAt(bp); await sleep(1000); return true; };
    const closeSheet = async () => { await sf.evaluate(() => { try { if (window.BohemiaSettlement && BohemiaSettlement._hide) BohemiaSettlement._hide(); } catch (e) {} }).catch(() => {}); await sleep(400); };
    await sf.waitForFunction(() => !document.getElementById('arrive'), null, { timeout: 8000 }).catch(() => {});
    await sleep(800);
    const T = { town: (await S()).openName, day: (await S()).day, bought: 0, soldJunk: null, took: null, board: [] };
    const before = await S();
    /* 1. food: under 3 nights in the wagon, buy up to 5 */
    if (before.food != null && before.crew && before.food < before.crew * 3) {
      if (await openPlace('stall')) {
        const want = before.crew * 5 - before.food;
        for (let i = 0; i < want; i++) {
          const p = await sf.evaluate(() => { const ln = [...document.querySelectorAll('.stline')].find((l) => /food/i.test(l.dataset.key || l.dataset.good || l.textContent || ''));
            const b = ln && ln.querySelector('button[data-side="buy"]'); if (!b || b.disabled) return null; const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }).catch(() => null);
          if (!p) break;
          const f0 = (await S()).food;
          await tapAt(p); await sleep(250); await tapAt(p); await sleep(450);
          const f1 = (await S()).food;
          if (f1 > f0) T.bought += f1 - f0; else { await tapAt(p); await sleep(450); const f2 = (await S()).food; if (f2 > f0) T.bought += f2 - f0; else break; }
        }
        await closeSheet();
      } else T.noStall = true;
    }
    /* 2. the junk, at a gear shop */
    for (const k of ['smith', 'armourer', 'arms']) {
      if (!(await openPlace(k))) continue;
      const b0 = (await S()).bats;
      const p = await tapText(/^SELL THE JUNK, \d+/);
      if (p) { await sleep(600); const p2 = await tapText(/^SELL THE JUNK, \d+/); if (p2) await sleep(600); }
      const b1 = (await S()).bats;
      T.soldJunk = { at: k, got: b1 - b0, said: p ? p.t : null };
      await closeSheet();
      break;
    }
    /* 3. the board: the best-paying job of MAXSKULLS skulls or fewer */
    if (!before.held.length && await openPlace('board')) {
      const offers = await sf.evaluate(() => [...document.querySelectorAll('#sheet .client')].filter((e) => e.getBoundingClientRect().height > 20).map((e, i) => {
        const t = (e.textContent || '').replace(/\s+/g, ' ').trim(), m = /(\d+) batter(y|ies)/i.exec(t), sk = e.querySelectorAll('.u-danger .u-star, .u-danger i, .skull').length;
        const r = e.getBoundingClientRect(); return { i, t: t.slice(0, 110), pay: m ? +m[1] : null, stars: sk, html: i === 0 ? e.innerHTML.slice(0, 900) : undefined, x: r.x + r.width / 2, y: r.y + r.height / 2 }; })).catch(() => []);
      if (offers[0] && !W.boardHtml) W.boardHtml = offers[0].html;
      T.board = offers.map((o) => ({ t: o.t, pay: o.pay, stars: o.stars }));
      const ok = offers.filter((o) => o.pay != null && (!o.stars || o.stars <= MAXSKULLS)).sort((a, b) => b.pay - a.pay);
      for (const o of ok.slice(0, 3)) {
        await tapAt(o); await sleep(900);
        const took = await tapText(/^Take it/);
        await sleep(900);
        const s = await S();
        if (s.held.length) { T.took = { offer: o.t, pay: o.pay, job: s.held[0] }; break; }
        if (!took) { await closeSheet(); await openPlace('board'); }
      }
      await closeSheet();
    }
    /* 4. out */
    await tapText(/^LEAVE$/); await sleep(900);
    if (await settleOpen()) { await fr.evaluate(() => { try { loopClose(); } catch (e) {} }).catch(() => {}); T.leftByCode = true; }
    const after = await S();
    T.batsIn = before.bats; T.batsOut = after.bats; T.foodIn = before.food; T.foodOut = after.food;
    W.towns.push(T); save();
    log('TOWN', T.town, 'day', T.day, 'bats', before.bats, '->', after.bats, 'food', before.food, '->', after.food, 'bought', T.bought, 'junk', T.soldJunk && T.soldJunk.got, 'took', T.took ? (T.took.job.title + ' ' + T.took.job.pay + ' (' + T.took.job.plays + ', ' + T.took.job.skulls + ' sk)') : 'nothing', 'board', T.board.length);
    return T;
  };

  /* ---- where to go ---- */
  const nearestTown = (exclude) => fr.evaluate((ex) => { const bs = ctBases() || {}; let n = null, best = 1e9;
    for (const k in bs) { if (ex && ex.indexOf(k) >= 0) continue; const b = bs[k], dd = Math.max(Math.abs(b.x - city.x), Math.abs(b.y - city.y)); if (dd < best) { best = dd; n = { name: k, x: b.x, y: b.y, dist: dd }; } } return n; }, exclude || []);
  /* THE PHONE'S GO (slices/bohemia_job_kinds.js walkGo): the button a player taps on the phone to walk to a place or a job's next stop;
     a finger on the map only reaches what is on the glass, and a far town is not */
  const go = (x, y, townName) => fr.evaluate(([x, y, tn]) => { try { return !!BohemiaJobKinds.walkGo([x, y], tn || null); } catch (e) { return 'err ' + e.message; } }, [x, y, townName || null]).catch((e) => 'err ' + e.message);
  const goTown = async (t) => go(t.x, t.y, t.name);
  const nextOfJob = () => fr.evaluate(() => { const j = LOOP.held[0]; if (!j) return null; let n = null; try { n = BohemiaJobKinds.nextOf(j); } catch (e) {}
    if (!n && j.target) n = { name: 'THE JOB', act: 'THE JOB', x: j.target.x, y: j.target.y, town: false };
    return n ? { name: n.name, act: n.act, x: n.x, y: n.y, town: !!n.town } : null; }).catch(() => null);

  /* the purse's own ledger (engine/bohemia_purse.js entries: currency, amount, kind, reason, day): every battery in and out, and why */
  const readLedger = () => fr.evaluate(() => { try { const p = purseGet(); const L = (p && p.entries) || []; return L.filter((e) => e.currency === 'electricity').slice(-3000).map((e) => ({ day: e.day, n: e.amount, kind: e.kind, why: String(e.reason || '').slice(0, 70) })); } catch (e) { return { err: String(e) }; } }).catch((e) => ({ err: String(e) }));
  /* ---- the day ledger ---- */
  let lastNights = -1;
  const dayRow = async () => {
    const s = await S();
    if (s.nights !== lastNights) {
      lastNights = s.nights;
      W.byDay.push({ day: s.day, nights: s.nights, bats: s.bats, food: s.food, crew: s.crew, night: s.night, bill: s.last, jobsDone: s.done, tape: s.tape, rounds: s.rounds, meds: s.meds });
      log('NIGHT', s.nights, 'day', s.day, 'bats', s.bats, 'food', s.food, 'crew', s.crew, 'bill', s.last && s.last.due, 'jobs', s.done);
      W.ledger = await readLedger();
      save();
    }
    return s;
  };

  try {
    await sleep(2500);
    W.start = await S();
    W.door = await fr.evaluate(() => { const s = LOOP.start || {}; return { combat: s.combat, econ: s.econ, origin: s.origin, start: s.start, company: (s.company || []).length }; });
    W.stamp = await page.evaluate(() => ((document.getElementById('buildstamp') || {}).textContent || '').trim());
    log('DOOR', W.door, 'stamp', W.stamp, 'start', W.start);
    await setSpeed();
    lastNights = W.start.nights;
    W.byDay.push({ day: W.start.day, nights: W.start.nights, bats: W.start.bats, food: W.start.food, crew: W.start.crew, night: W.start.night, bill: null, jobsDone: 0, start: true });
    let lastTown = null, idle = 0, lastSig = '', visited = [], visitN = 0; const lastSeen = {}, fightsOf = {};
    while ((Date.now() - T0) / 60000 < MINUTES) {
      const s = await dayRow();
      if (s.day > DAYS) break;
      if (await shellFight()) { const why = await fr.evaluate(() => LOOP.fighting || (LOOP.held[0] && LOOP.held[0].id) || 'road').catch(() => 'road'); await clearFight(why);
        fightsOf[why] = (fightsOf[why] | 0) + 1;
        if (why !== 'road' && fightsOf[why] > 5) { const dr = await fr.evaluate((id) => { try { const r = BohemiaJobKinds.drop(id); return r && r.ok; } catch (e) { return false; } }, why).catch(() => false); W.events.push({ t: 'dropped_after_5_fights', id: why, ok: dr }); log('DROPPED after 5 fights', why, dr); }
        await setSpeed(); continue; }
      if (await spoilsUp()) { await page.evaluate(() => { try { spoilsLeave(); } catch (e) {} }).catch(() => {}); await sleep(800); continue; }
      if (await roadEvent()) continue;
      if (s.open) {
        const T = await townRoutine(); lastTown = T.town || s.openName; visited.push(lastTown); visited = visited.slice(-3); visitN++; lastSeen[lastTown] = visitN;
        await setSpeed(); continue;
      }
      const sig = s.at.join() + '|' + s.held.map((j) => j.id + ':' + j.stage).join() + '|' + s.travel;
      if (sig === lastSig && !s.travel) idle++; else idle = 0;
      lastSig = sig;
      if (idle > 6) {
        const dbg = (idle === 7) ? await fr.evaluate(() => { const j = LOOP.held[0]; if (!j) return null; let n = null; try { n = BohemiaJobKinds.nextOf(j); } catch (e) {}
          return { next: n, packs: (j.packs || []).map((p) => [p.x, p.y, p.held || p.hold || null, (p.men || p.n || null)]), camp: j.camp ? [j.camp.x, j.camp.y] : null, spot: j.spot ? [j.spot.x, j.spot.y] : null, say: (document.querySelector('#travelsay, .travelsay, #loopsay') || {}).textContent || null,
            walk: (function () { try { return cityWalkable(n.x, n.y); } catch (e) { return null; } })(), fighting: LOOP.fighting || null, meet: !!(window.MEET && MEET.up) }; }).catch((e) => ({ err: e.message })) : null;
        W.stuck.push({ day: s.day, min: s.min, at: s.at, held: s.held, dbg });
        if (dbg) log('STUCK DBG', dbg);
        log('STUCK', s.at, s.held.map((j) => j.title + '/' + j.plays + '/' + j.stage));
        if (s.held.length && idle > 12) { /* a job he cannot finish from here: drop it the plain way (the phone's DROP) */
          const dropped = await fr.evaluate(() => { try { const j = LOOP.held[0]; if (window.BohemiaJobKinds && BohemiaJobKinds.drop) { const r = BohemiaJobKinds.drop(j.id); return { id: j.id, ok: r && r.ok, why: r && r.why }; } } catch (e) { return { err: e.message }; } return null; }).catch(() => null);
          W.events.push({ t: 'dropped', id: dropped, day: s.day }); idle = 0; continue;
        }
      }
      if (s.travel) { await sleep(500); continue; }
      if (s.held.length) {
        const n = await nextOfJob();
        if (n) {
          if (n.town) { const t = await fr.evaluate((nm) => { const bs = ctBases() || {}; const k = Object.keys(bs).find((x) => x.toUpperCase() === String(nm).toUpperCase()); return k ? { name: k, x: bs[k].x, y: bs[k].y } : null; }, n.name).catch(() => null);
            if (t) await goTown(t); else await go(n.x, n.y); }
          else { const gr = await go(n.x, n.y); if (gr !== true && idle > 3) log("GO", n, gr); }
          await sleep(900);
          continue;
        }
      }
      /* no job: THE PHONE'S BOARD first (the two best-paid jobs in the valley, slices/bohemia_phone_board.js, the list he reads on
         the phone), the best one of MAXSKULLS or fewer, walked to its town; else the town he has been away from longest (the round of
         the towns, rule 504(c)) */
      const ask = await fr.evaluate((mx) => { try { const A = (window.BohemiaPhoneBoard && BohemiaPhoneBoard.asks) ? BohemiaPhoneBoard.asks() : [];
          const ok = A.filter((a) => ((a.skulls | 0) || 1) <= mx && a.place).sort((a, b) => b.pay - a.pay || a.dist - b.dist);
          const bs = ctBases() || {}; for (const a of ok) { const k = Object.keys(bs).find((x) => x.toUpperCase() === String(a.place).toUpperCase()); if (k) return { name: k, x: bs[k].x, y: bs[k].y, pay: a.pay, skulls: a.skulls, title: a.title, of: A.length }; }
          return { none: true, of: A.length }; } catch (e) { return { err: e.message }; } }, MAXSKULLS).catch(() => null);
      if (ask && ask.name && ask.name !== lastTown) { W.events.push({ t: 'phone_board', day: s.day, to: ask.name, pay: ask.pay, title: ask.title, of: ask.of }); await goTown(ask); await sleep(900); continue; }
      const t = await fr.evaluate((seen) => { const bs = ctBases() || {}; let n = null, best = -1;
        for (const k in bs) { const b = bs[k], dd = Math.max(Math.abs(b.x - city.x), Math.abs(b.y - city.y)), ago = seen[k] == null ? 1e6 : seen[k];
          const score = ago * 1000 - dd; if (dd > 0 && score > best) { best = score; n = { name: k, x: b.x, y: b.y, dist: dd }; } } return n; }, Object.fromEntries(Object.entries(lastSeen).map(([k, v]) => [k, visitN - v]))).catch(() => null);
      if (t) { await goTown(t); await sleep(900); } else await sleep(800);
    }
    W.end = await S();
    W.realMinutes = Math.round((Date.now() - T0) / 6000) / 10;
    W.ledger = await readLedger();
  } catch (e) {
    W.crash = String(e && e.stack || e).slice(0, 600);
    log('CRASH', W.crash);
  }
  save();
  log('DONE', 'days', W.end && W.end.day, 'bats', W.end && W.end.bats, 'jobs', W.end && W.end.done, 'real min', W.realMinutes);
  try { await d.close(); } catch (e) {}
  process.exit(0);
})();
