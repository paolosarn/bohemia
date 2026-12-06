#!/usr/bin/env node
/* BOHEMIA -- BOSSES FIVE gate, 12/6 (VAMILY rule 560, with the second votes of 9/23, 499(h), 495, 512, 556).
   NOTHING DRAGS HIM, AND THE FIGHT WAITS FOR HIM.
   PAOLO 12/6: 'when I start the game, you automatically force me to walk to the pot or the kitchen, and then it wants me to do a
   battle. But if I run away from the battle and try to do it like 20 days later or something, it won't allow me to.'
   Record (the research and the design, rule 556): records/BOHEMIA_BOSSES_FIVE_NOTHING_DRAGS_HIM_THE_FIGHT_WAITS_12_6_26.md.

   PLAYED AS HE PLAYS, the demo, a phone upright, fog on, a new game, the bosses' cards on (a person, not a script):
     N0  the first minute in the first town, no input: the party has not moved, no card, no meet, no fight
     N1  LEAVE, then a minute on the map, no input: the party has not moved, no walk started, no card, no meet, no fight; THE POT's
         flyer stands on the map and his rumour is on the phone's feed (pointed out, never driven to)
     N2  his own walk past the flyer (the first minute over): TIA CARMEN asks (her face, two answers); YES gives her line and no button
         that walks him; after it his own walk carries on to where HE was going, never to the flyer
     N3  his walk reads the flyer: one of his men reads it out, ONE button and it walks nowhere; he stands where he stood; THE POT's
         place is on his map
     F1  he walks to THE POT's door: the card first (his face, ENGAGE and FALL BACK); ENGAGE, then RETREAT at the lineup: home as a
         retreat, THE POT standing, his door still on the map
     F2  the map's own clock (advance) to day 20 (the checker's hand, said so)
     F3  his own walk away and back to the door on day 20: the same card, his face, ENGAGE and FALL BACK, the door handed over
     F4  FALL BACK, away and back again: the card again (leaving it for later never shuts it)
     F5  ENGAGE: his fight, with THE POT himself on the board
     R1  THE CLIMB's riggers (the checker plants his crew one block off, said so): their card; FALL BACK sends that crew up the hoist
     R2  away and back onto their hoist the same day: nobody comes at him (the crew he escaped never tails him, rule 413)
     R3  the next day a NEW crew comes down and hunts again under its own word: its card
     E1  EVERY BOSS (each that is fought): his door's own message (BohemiaHisMap.doorMsg) put through RUN's own get-away hold after a
         planted retreat from him (MEET_BACK, meetBackHolds): none is held, each says waits
     E2  what hunts him is still held (rule 413 stands): THE CLIMB's riggers after a retreat are no fight on their own
     C0  nothing threw
   PLANTED FAILS (each must turn its own check red):
     P1  a party that moved one block in the idle minute                         -> N1's check red
     P2  a card that came up in the idle minute                                  -> N1's check red
     P3  every boss's door sent without the word (the message before this build) -> E1 red (RUN's hold keeps them all)
     P4  the next crew under the escaped crew's word                             -> held by RUN's hold (R3 needs its own word)
   Pictures: $TMPDIR/bosses_five/ (BOSSES_SHOTS=<dir> to choose, 0 to skip); the VOTE tab's is records/target/bosses_five/VOTE_NOTHING_DRAGS_HIM.webp.
   About 9 min, foreground, one phone.
   node gates/nothing_drags_him_gate.js */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 600) + ']' : '')); };
const SHOTS = process.env.BOSSES_SHOTS === '0' ? null : (process.env.BOSSES_SHOTS || path.join(require('os').tmpdir(), 'bosses_five'));   /* pictures off the repo (rule 512): the VOTE picture is records/target/bosses_five/VOTE_NOTHING_DRAGS_HIM.webp, made from them once */
const N = 'THE POT';
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

/* the checks, as functions of what was measured, so a plant goes through the very same check */
const STILL = (samples, at0) => samples.length >= 20 && samples.every(s => s.at[0] === at0[0] && s.at[1] === at0[1] && !s.walking && !s.card && !s.meet && !s.fight && s.fights === 0);
const NONE_HELD = (rows) => rows.length >= 20 && rows.every(r => r.held === null && r.waits === true);

(async () => {
  console.log('NOTHING DRAGS HIM, AND THE FIGHT WAITS FOR HIM (the demo, phone upright, a new game)');
  if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
  const d = await open({ profile: 'phone_portrait', fog: true });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 140) + ' AT ' + String(e.stack || '').split('\n').slice(1, 3).map(l => l.trim()).join(' < ')));
  const shot = async (name) => { if (!SHOTS) return; try { await page.screenshot({ path: path.join(SHOTS, name + '.png'), scale: 'css' }); } catch (e) {} };
  const tapEl = async (h) => { const b = h && await h.boundingBox(); if (!b) return false; await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); return true; };
  for (let i = 0; i < 120; i++) { await sleep(500); if (await fr.evaluate(() => !!(window.__FRESH_START && window.__FRESH_START.at) && !!window.BohemiaHisMap && !!BohemiaHisMap.data() && !!window.BohemiaBosses && !!BohemiaBosses.data()).catch(() => false)) break; }
  await fr.evaluate(() => { window.__BOSSES_TALK = true; });   /* a person, not a script: the bosses' cards come */
  const row = await fr.evaluate((n) => JSON.parse(JSON.stringify(BohemiaBosses.data().bosses.filter(b => b.n === n)[0])), N);
  const look = () => fr.evaluate(() => { const rc = document.getElementById('roadcard');
    let walking = false, to = null; try { walking = !!(TRAVEL && TRAVEL.path && TRAVEL.i < TRAVEL.path.length); to = TRAVEL && TRAVEL.to ? [TRAVEL.to[0], TRAVEL.to[1]] : null; } catch (e) {}
    let meet = false; try { meet = !!(MEET && MEET.up); } catch (e) {}
    return { at: [city.x, city.y], walking, to, card: rc ? ((window.__BOSS_CARD && window.__BOSS_CARD.kind) || 'a card') : null, meet,
      fights: window.__BOSS_FIGHTS | 0, day: T.day, min: T.min }; }).catch(e => ({ err: String(e) }));
  const fightUp = () => page.evaluate(() => { const ff = document.getElementById('fightFrame'); return !!ff && ff.style.display !== 'none'; }).catch(() => false);
  const sample = async () => { const s = await look(); s.fight = await fightUp(); return s; };
  const inTown = () => fr.evaluate(() => { const sf = document.getElementById('settleFrame'); return !!sf && sf.style.display === 'block'; }).catch(() => false);
  const leaveTown = async () => { for (let k = 0; k < 3 && await inTown(); k++) { await sleep(900);
      if (!await tapEl(await page.$('#bohphone .bpctx.town .lv'))) { const sfr = page.frames().find(f => /SETTLEMENT/.test(f.url())); if (sfr) await tapEl(await sfr.$('#leave')); } await sleep(1300); } };
  const st = () => fr.evaluate(() => { const H = BohemiaHisMap.state(), B = BohemiaBosses.state(); return JSON.parse(JSON.stringify({ at: [city.x, city.y], boss: H.boss, rumours: B.rumours, lead: B.lead || null, day: T.day })); });
  /* his own walk: the map's own travel, the way his finger's tap starts it (the jobs' and bosses' gates' way) */
  const go = (c) => fr.evaluate((c) => { if (TRAVEL_SPEED === 0) travelSpeedSet(TRAVEL_SPEED_LAST || 1); try { travelSpeedSet(4); } catch (e) {} const r = travelTo(0, 0, c); try { travelGoes(); } catch (e) {} return !!r; }, c);
  const bossCard = async (kind, ms) => { for (let i = 0; i < ms / 300; i++) { const c = await fr.evaluate((a) => { const c = window.__BOSS_CARD, el = document.getElementById('roadcard');
      return c && el && c.kind === a[0] && c.n === a[1] ? JSON.parse(JSON.stringify(c)) : null; }, [kind, N]).catch(() => null); if (c) return c; await sleep(300); } return null; };
  const cardButtons = () => fr.evaluate(() => Array.from(document.querySelectorAll('#roadcard button[data-road]')).map(b => ({ i: +b.dataset.road, t: (b.childNodes[0] && b.childNodes[0].textContent || b.textContent).trim() }))).catch(() => []);
  const pressCard = async (i) => { await sleep(800); return tapEl(await fr.$('#roadcard button[data-road="' + i + '"]')); };
  const meetUp = () => fr.evaluate((n) => { try { return !!(MEET.up && MEET.up.msg && MEET.up.msg.why === 'boss:' + n); } catch (e) { return false; } }, N).catch(() => false);
  const meetCard = () => fr.evaluate(() => { const c = document.querySelector('#meetcard .mcboss'), g = document.querySelector('#meetcard button[data-meet="go"]'), b = document.querySelector('#meetcard button[data-meet="back"]');
    return c ? { look: c.dataset.look, face: (BohemiaBosses.last().cardFace || null), text: c.textContent.slice(0, 160), go: !!g, back: !!b } : null; }).catch(() => null);
  const settle = async (ms) => { for (let i = 0; i < (ms || 40000) / 400; i++) { await sleep(400); if (await fr.evaluate(() => !TRAVEL || TRAVEL.i >= TRAVEL.path.length).catch(() => false)) break; } await sleep(600); };
  /* a block 'away' from a cell (walkable, no town, a route from here) */
  const awayFrom = (c, r0, r1) => fr.evaluate(([c, r0, r1]) => { for (let r = r0; r <= r1; r++) for (let a = 0; a < 16; a++) { const x = Math.round(c[0] + Math.cos(a * Math.PI / 8) * r), y = Math.round(c[1] + Math.sin(a * Math.PI / 8) * r);
      if (Math.max(Math.abs(x - c[0]), Math.abs(y - c[1])) < r0) continue;
      if (cityWalkable(x, y) && !loopTownAt(x, y, 1) && cityRoute(city.x, city.y, x, y)) return [x, y]; } return null; }, [c, r0, r1]);
  /* his own walk onto the door and the card, read */
  const toDoor = async (f) => { let meet = false;
    for (let k = 0; k < 3 && !meet; k++) { await go([f.x, f.y]);
      for (let i = 0; i < 120 && !meet; i++) { await sleep(400); await leaveTown(); meet = await meetUp(); if (!meet && await fr.evaluate(() => !TRAVEL).catch(() => false) && i > 10) break; } }
    if (meet) await sleep(1500);
    return meet ? await meetCard() : null; };
  const doorSeen = () => fr.evaluate(() => JSON.parse(JSON.stringify(BohemiaHisMap.last().door || null))).catch(() => null);

  /* RETREAT at the lineup by a real tap on the fight's own button (the button's own handler if the tap did not take, said), then home
     through the end screen's LEAVE (the retreat gates' way); returns [result, how it was pressed] */
  const retreatHome = async (ff) => { let res = null, pressed = 'a tap';
    for (let i = 0; i < 40; i++) { if (await page.evaluate(() => !window.NFC || NFC.state === 'off').catch(() => true)) break; await sleep(500); }
    for (let i = 0; i < 40; i++) { if (await ff.evaluate(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board && performance.now() > (FIGHT_UI.openUntil || 0)).catch(() => true)) break; await sleep(500); }
    await sleep(800);
    const ordered = () => ff.evaluate(() => !!(FIGHT.S.retreat || FIGHT.S.withdrew)).catch(() => false);
    const b = await ff.evaluate(() => { const e = document.getElementById('bflee'); if (!e || e.disabled) return null; const r = e.getBoundingClientRect(); return r.width > 2 ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }).catch(() => null);
    if (b) { const fb = await (await ff.frameElement()).boundingBox(); await page.touchscreen.tap(fb.x + b.x, fb.y + b.y); await sleep(500); }
    if (!(await ordered())) { pressed = 'the button\'s own handler'; await ff.evaluate(() => { const e = document.getElementById('bflee'); e.onclick.call(e); }).catch(() => {}); await sleep(500); }
    for (let i = 0; i < 300 && !res; i++) { await sleep(500); res = await ff.evaluate(() => FIGHT.S.over ? FIGHT.S.result : null).catch(() => null); }
    if (!res) { pressed += ', ended by the checker after 150 s';
      await ff.evaluate(() => { FIGHT.S.units.forEach(u => { if (u.side === 'you' && !u.dead && !u.down) { u.fled = true; u.escaped = true; } }); FIGHT.S.over = true; FIGHT.S.result = FIGHT.S.fromLine && !FIGHT.S.retreat ? 'withdrew' : 'lost'; try { showOver(FIGHT.S.result); } catch (e) {} }).catch(() => {}); res = 'ended'; }
    const gone = () => page.evaluate(() => !document.getElementById('spoilsdoor') && !document.getElementById('fightFrame') && !document.body.classList.contains('nf-on')).catch(() => false);
    for (let i = 0; i < 150 && !(await gone()); i++) { const e = await page.$('#spoilsdoor iframe'), sf = e && await e.contentFrame(), lb = sf && await sf.$('#leave');
      if (lb) { await lb.evaluate(x => x.scrollIntoView({ block: 'center' })).catch(() => {}); await tapEl(lb); await sleep(1200); } else await sleep(600); }
    for (let i = 0; i < 30; i++) { if (await fr.evaluate(() => MODE === 'city' && !(window.MEET && MEET.up)).catch(() => false)) break; await sleep(500); }
    await sleep(2500);
    return [res, pressed]; };

  /* ---------- N0: the first minute in the first town ---------- */
  for (let i = 0; i < 80; i++) { const t = await fr.evaluate(() => ({ on: !!(window.__START_IN_TOWN), opened: !!(window.__START_IN_TOWN && window.__START_IN_TOWN.opened) })).catch(() => ({})); if (t.opened || (i > 12 && !t.on)) break; await sleep(500); }
  const s0 = await sample(), town0 = [];
  for (let i = 0; i < 60; i++) { await sleep(1000); town0.push(await sample()); }
  ok('N0 the first minute in the first town, no input: the party has not moved, no card, no meet, no fight', STILL(town0, s0.at),
     town0.length + ' looks, at ' + s0.at.join(',') + ' then ' + town0[town0.length - 1].at.join(',') + ', cards ' + town0.filter(s => s.card).length + ', fights ' + town0[town0.length - 1].fights);

  /* ---------- N1: LEAVE, then a minute on the map, untouched ---------- */
  await leaveTown(); await sleep(1500);
  const s1 = await sample(), map1 = []; let shotN1 = false;
  for (let i = 0; i < 70; i++) { await sleep(1000); map1.push(await sample()); if (!shotN1 && i === 45) { await shot('1_a_minute_untouched'); shotN1 = true; } }
  let s = await st();
  const flyer = s.boss.sign && s.boss.sign.n === N ? s.boss.sign : null;
  const drewSign = await fr.evaluate(() => !!(BohemiaHisMap.last().drew || {}).sign).catch(() => false);
  ok('N1 LEAVE, then a minute on the map, no input: the party has not moved, no walk, no card, no meet, no fight', STILL(map1, s1.at),
     map1.length + ' looks at ' + s1.at.join(',') + ' (last ' + map1[map1.length - 1].at.join(',') + '), walking ' + map1.filter(x => x.walking).length + ', cards ' + map1.filter(x => x.card).map(x => x.card).join(' ') + ', meets ' + map1.filter(x => x.meet).length + ', fights ' + map1[map1.length - 1].fights);
  ok('N1b pointed out, never driven to: THE POT\'s flyer stands on the map (drawn) and his rumour is on the phone\'s feed', !!flyer && drewSign && !!s.rumours[N],
     flyer ? 'the flyer at ' + flyer.x + ',' + flyer.y + ' (' + Math.max(Math.abs(flyer.x - s1.at[0]), Math.abs(flyer.y - s1.at[1])) + ' blocks off), drawn ' + drewSign + ', rumour ' + !!s.rumours[N] : 'no flyer');
  { const p1 = JSON.parse(JSON.stringify(map1)); p1[10].at = [p1[10].at[0] + 1, p1[10].at[1]]; ok('P1 planted: a party that moved one block turns N1 red', !STILL(p1, s1.at)); }
  { const p2 = JSON.parse(JSON.stringify(map1)); p2[30].card = 'asker'; ok('P2 planted: a card in the idle minute turns N1 red', !STILL(p2, s1.at)); }
  if (!flyer) { ok('the walk', false, 'no flyer to walk past'); await d.close().catch(() => {}); return finish(); }

  /* ---------- N2: his own walk past her flyer ---------- */
  const target = await fr.evaluate((fl) => { const sight = (typeof fogRadius === 'function' ? fogRadius() : 6), n = om.n; let best = null, bd = -1;
    for (let y = 2; y < n - 2; y++) for (let x = 2; x < n - 2; x++) { const df = Math.max(Math.abs(x - fl.x), Math.abs(y - fl.y)); if (df < 3 || df > sight) continue;
      if (!cityWalkable(x, y) || loopTownAt(x, y, 1)) continue; const p = cityRoute(city.x, city.y, x, y); if (!p || p.length < 3) continue;
      if (p.some(q => Math.max(Math.abs(q[0] - fl.x), Math.abs(q[1] - fl.y)) <= 1)) continue;   /* the walk passes her, never the flyer itself */
      const dh = Math.max(Math.abs(x - city.x), Math.abs(y - city.y)); if (dh > bd) { bd = dh; best = [x, y]; } }
    return best; }, flyer);
  let ak = null, ay = null, ayButtons = [], akButtons = [], after = null;
  if (target) { await go(target); ak = await bossCard('asker', 20000); }
  if (ak) { akButtons = await cardButtons(); await pressCard(0); ay = await bossCard('asker_yes', 6000); if (ay) { ayButtons = await cardButtons(); await sleep(600); await shot('2_she_asks_and_points'); await pressCard(0); } await sleep(1500); after = await look(); }
  ok('N2 his own walk past her flyer: ' + row.lead.asker.name + ' asks (two answers); YES gives her line and no button that walks him; his walk goes on to where HE was going, never to the flyer',
     !!ak && akButtons.length === 2 && !!ay && ay.text === row.lead.asker.yes_says && ayButtons.length >= 1 && ayButtons.every(b => !/^GO( |$)/.test(b.t))
       && !!after && !(after.to && after.to[0] === flyer.x && after.to[1] === flyer.y) && ((after.to && after.to[0] === target[0] && after.to[1] === target[1]) || (after.at[0] === target[0] && after.at[1] === target[1]) || !after.walking),
     (target ? 'walked toward ' + target.join(',') : 'no target') + '; ' + (ak ? 'she asked: ' + akButtons.map(b => b.t).join(' / ') : 'NOBODY ASKED') + '; her yes: ' + (ay ? '"' + ay.text.slice(0, 60) + '" ' + ayButtons.map(b => b.t).join(' / ') : 'none')
       + '; then ' + (after ? (after.walking ? 'walking to ' + (after.to || []).join(',') : 'standing at ' + after.at.join(',')) : '-'));
  await settle();

  /* ---------- N3: his walk reads the flyer ---------- */
  await go([flyer.x, flyer.y]); await settle();
  const th = await bossCard('thing', 30000); let thButtons = [], beforeTh = null, afterTh = null;
  if (th) { thButtons = await cardButtons(); beforeTh = await look(); await pressCard(0); await sleep(4000); afterTh = await look(); }
  s = await st(); const f = s.boss.found[N];
  ok('N3 the flyer read: one of his men reads it out, ONE button and it walks nowhere; he stands where he stood; THE POT\'s place is on his map',
     !!th && th.name !== 'YOU' && thButtons.length === 1 && !/^GO( |$)/.test(thButtons[0].t) && !!afterTh && !afterTh.walking && afterTh.at[0] === beforeTh.at[0] && afterTh.at[1] === beforeTh.at[1] && !!f,
     (th ? th.name + ': ' + thButtons.map(b => b.t).join(' / ') : 'no card') + '; ' + (afterTh ? 'at ' + beforeTh.at.join(',') + ' then ' + afterTh.at.join(',') + ', walking ' + afterTh.walking : '-') + '; his place ' + (f ? f.x + ',' + f.y : 'NOT MARKED'));
  if (!f) { ok('the walk to his door', false, 'his place was never marked'); await d.close().catch(() => {}); return finish(); }

  /* ---------- F1: the door, ENGAGE, RETREAT on day 1 ---------- */
  const mc1 = await toDoor(f);
  const day1 = (await look()).day;
  ok('F1a his own walk to THE POT\'s door: the card first, his face, ENGAGE and FALL BACK', !!mc1 && mc1.look === row.boss.look && mc1.go && mc1.back, JSON.stringify(mc1) + ' on day ' + day1);
  let ff = null, res = null, pressed = 'a tap';
  if (mc1) { await tapEl(await fr.$('#meetcard button[data-meet="go"]'));
    for (let i = 0; i < 120 && !ff; i++) { await sleep(500); const h = await page.$('#fightFrame'); if (h) { const x = await h.contentFrame(); if (x && await x.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) ff = x; } } }
  if (ff) [res, pressed] = await retreatHome(ff);
  s = await st();
  ok('F1b ENGAGE, then RETREAT at the lineup (' + pressed + '): he comes home from it, THE POT still standing, his door still on the map', !!ff && /withdrew|lost|retreat|ended/.test(String(res)) && !s.boss.fallen[N] && !!s.boss.found[N],
     'the fight ' + (ff ? 'ended ' + res : 'never opened') + ', fallen ' + !!s.boss.fallen[N] + ', held ' + JSON.stringify(await fr.evaluate(() => (window.MEET_BACK ? MEET_BACK.list.filter(b => /^boss:/.test(b.key)).map(b => b.key + ' left ' + b.left) : null)).catch(() => null)));

  /* ---------- F2: the clock to day 20 ---------- */
  const dayA = (await look()).day;
  await fr.evaluate(() => { for (let i = 0; i < 40 && T.day < 20; i++) advance(1440); });
  await sleep(1500);
  const dayB = (await look()).day;
  ok('F2 the map\'s own clock (advance) to day 20 (the checker\'s hand)', dayB >= 20, 'day ' + dayA + ' -> ' + dayB);

  /* ---------- F3: away and back, on day 20 ---------- */
  const aw = await awayFrom([f.x, f.y], 4, 10); if (aw) { await go(aw); await settle(); }
  const heldBefore = await fr.evaluate(() => MEET_BACK.held | 0).catch(() => 0);
  const mc3 = await toDoor(f); const door3 = await doorSeen(), day3 = (await look()).day;
  if (mc3) await shot('3_day_20_his_card_again');
  ok('F3 day ' + day3 + ', his own walk away and back to the door: the same card, his face, ENGAGE and FALL BACK; the door handed over, nothing held',
     !!mc3 && mc3.look === row.boss.look && mc3.go && mc3.back && day3 >= 20 && !!door3 && door3.ok && door3.n === N && (await fr.evaluate(() => MEET_BACK.held | 0).catch(() => -1)) === heldBefore,
     JSON.stringify(mc3) + '; the door ' + JSON.stringify(door3) + '; walked off to ' + (aw || []).join(','));

  /* ---------- F4: FALL BACK, away and back: the card again ---------- */
  let mc4 = null;
  if (mc3) { await tapEl(await fr.$('#meetcard button[data-meet="back"]')); await sleep(2000);
    const aw2 = await awayFrom([f.x, f.y], 3, 8); if (aw2) { await go(aw2); await settle(); }
    mc4 = await toDoor(f); }
  ok('F4 FALL BACK (leave it for later), away and back: the card again', !!mc4 && mc4.look === row.boss.look && mc4.go && mc4.back, JSON.stringify(mc4));

  /* ---------- F5: ENGAGE: his fight, him in it ---------- */
  let ff5 = null, him = null;
  if (mc4) { await tapEl(await fr.$('#meetcard button[data-meet="go"]'));
    for (let i = 0; i < 120 && !ff5; i++) { await sleep(500); const h = await page.$('#fightFrame'); if (h) { const x = await h.contentFrame(); if (x && await x.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) ff5 = x; } }
    if (ff5) him = await ff5.evaluate(() => { const u = FIGHT.S.units.filter(u => u.side === 'them' && u.boss)[0]; return u ? { name: u.name, look: u.look || null } : null; }).catch(() => null); }
  ok('F5 ENGAGE on day ' + day3 + ': his fight, with ' + N + ' himself on the board', !!him && him.name === row.boss.name, him ? him.name + ' in ' + him.look : 'no boss on the board');

  if (ff5) await retreatHome(ff5);   /* out of THE POT's fight again, the same way */

  /* ---------- R: THE CLIMB's riggers (rule 560(b) with 413; the record's section 6) ----------
     Reaching THE CLIMB, the sixth boss, for real is the whole ladder's walk (about an hour). THE CHECKER PLANTS his crew and his hoist
     one block off the party (BohemiaBosses' own state, the shape makeRiggers gives it), SAID SO; from there everything is the game's
     own: their tick, their card, RUN's FALL BACK and get-away hold, the map's clock. */
  const RIG = 'THE CLIMB';
  const plant = await fr.evaluate((n) => { const S = BohemiaBosses.state(), r = BohemiaBosses.data().bosses.filter(b => b.n === n)[0]; if (!S || !r || !r.riggers) return null;
    const me = [city.x, city.y]; let home = null;
    for (const d of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) { const x = me[0] + d[0], y = me[1] + d[1]; if (cityWalkable(x, y) && !loopTownAt(x, y, 1)) { home = [x, y]; break; } }
    if (!home) return null;
    if (!S.riggers) S.riggers = {};
    S.riggers[n] = { at: home.slice(), party: { x: home[0], y: home[1], home: home.slice(), down: null, fights: 0, moved: 0, armed: true, last: 'planted' }, kept: [], fell: null, told: T.day, made: T.day, draft: true };
    return { home, me }; }, RIG).catch(e => ({ err: String(e) }));
  const rigMeet = () => fr.evaluate(() => { try { return MEET.up && /^riggers:/.test((MEET.up.msg && MEET.up.msg.why) || '') ? MEET.up.msg.why : null; } catch (e) { return null; } }).catch(() => null);
  const rigQ = () => fr.evaluate((n) => JSON.parse(JSON.stringify(BohemiaBosses.riggers(n) || null)), RIG).catch(() => null);
  let w1 = null; for (let i = 0; i < 40 && !w1 && plant && plant.home; i++) { await sleep(400); w1 = await rigMeet(); }
  if (w1) { await sleep(1200); await tapEl(await fr.$('#meetcard button[data-meet="back"]')); await sleep(2000); }
  let q1 = await rigQ();
  ok('R1 THE CLIMB\'s riggers (planted by the checker one block off him) come at him: their card; FALL BACK sends the crew he got away from back up the hoist',
     !!w1 && /^riggers:THE CLIMB:0$/.test(w1) && !!q1 && q1.party.down != null && (q1.party.ran | 0) >= 1, (plant && plant.err) || ('the card ' + w1 + ', then the crew ' + (q1 ? JSON.stringify({ down: q1.party.down, ran: q1.party.ran, crew: q1.party.crew | 0 }) : 'none')));
  /* R2: away and back past their hoist: nobody comes at him (the crew he escaped is gone, never tailing him) */
  let w2 = null;
  if (plant && plant.home) { const aw3 = await awayFrom(plant.home, 4, 8); if (aw3) { await go(aw3); await settle(); }
    await go(plant.home); for (let i = 0; i < 40 && !w2; i++) { await sleep(400); w2 = await rigMeet(); } await settle(); for (let i = 0; i < 10 && !w2; i++) { await sleep(400); w2 = await rigMeet(); } }
  q1 = await rigQ();
  ok('R2 the same day, away and back onto their hoist: nobody comes at him, the crew he got away from never tails him', !w2 && !!q1 && q1.party.down != null, w2 ? 'A CARD: ' + w2 : 'no card, the crew up the hoist since day ' + (q1 && q1.party.down));
  /* P4: the new crew under the old crew's word would be held by RUN's hold (the plant that proves R3 bites) */
  const p4 = await fr.evaluate(() => { try { return !!meetBackHolds({ type: 'BOHEMIA_CITY_ENCOUNTER', why: 'riggers:THE CLIMB:0', at: { gx: city.x, gy: city.y } }); } catch (e) { return 'ERR ' + e; } }).catch(() => null);
  ok('P4 planted: the next crew under the escaped crew\'s word is held by RUN\'s get-away hold (so R3 needs its own word)', p4 === true, String(p4));
  /* R3: the next day a new crew comes down the hoist and hunts again, its own word, and its card comes */
  await fr.evaluate(() => { advance(1440); }).catch(() => {}); await sleep(800);
  let w3 = null;
  if (plant && plant.home) { const aw4 = await awayFrom(plant.home, 3, 6); if (aw4) { await go(aw4); await settle(); }
    for (let k = 0; k < 3 && !w3; k++) { await go(plant.home); for (let i = 0; i < 40 && !w3; i++) { await sleep(400); w3 = await rigMeet(); } } }
  const q3 = await rigQ();
  if (w3) await shot('4_the_next_crew_comes_down');
  ok('R3 the next day a NEW crew comes down the hoist and hunts again: its own word, its card', !!w3 && /^riggers:THE CLIMB:1$/.test(w3) && !!q3 && (q3.party.crew | 0) === 1,
     (w3 ? 'the card ' + w3 : 'NO CARD') + ', the crew ' + (q3 ? JSON.stringify({ down: q3.party.down, crew: q3.party.crew | 0, ran: q3.party.ran | 0 }) : 'none'));
  if (w3) { await sleep(1200); await tapEl(await fr.$('#meetcard button[data-meet="back"]')); await sleep(1500); }

  /* ---------- E1, E2: every boss's door through RUN's own hold; what hunts him still held ---------- */
  const E = await fr.evaluate(() => {
    const rows = BohemiaHisMap.data().bosses.filter(b => (b.how || 'fight') === 'fight').map(b => b.n), out = [], plant = [];
    const hold = (m) => { const key = meetKey(m); MEET_BACK.list.push({ key, from: [0, 0], left: 1e9, away: true }); let h = null; try { h = meetBackHolds(m); } finally { MEET_BACK.list = MEET_BACK.list.filter(b => !(b.key === key && b.from[0] === 0 && b.from[1] === 0 && b.left >= 1e9 - 1)); } return h ? { key: h.key } : null; };
    rows.forEach(n => { const m = BohemiaHisMap.doorMsg(n); if (!m) { out.push({ n, held: 'NO MESSAGE', waits: false }); return; }
      out.push({ n, held: hold(m), waits: m.waits === true });
      const p = JSON.parse(JSON.stringify(m)); delete p.waits; plant.push({ n, held: hold(p), waits: p.waits === true }); });
    const rig = hold({ type: 'BOHEMIA_CITY_ENCOUNTER', why: 'riggers:THE CLIMB', at: { gx: city.x, gy: city.y } });
    return { out, plant, rig };
  }).catch(e => ({ err: String(e) }));
  const held = (E.out || []).filter(r => r.held !== null || !r.waits);
  ok('E1 every boss that is fought (' + ((E.out || []).length) + '): his door\'s own message through RUN\'s get-away hold after a retreat from him: none held, each says waits', NONE_HELD(E.out || []),
     E.err || (held.length ? 'HELD: ' + held.map(r => r.n + (r.waits ? '' : ' (no word)')).join(', ') : (E.out || []).map(r => r.n.replace(/^THE /, '')).join(' ')));
  ok('P3 planted: every door sent without the word (the message before this build) is held by RUN\'s hold, E1 red', !NONE_HELD(E.plant || []) && (E.plant || []).every(r => r.held !== null),
     (E.plant || []).filter(r => r.held !== null).length + ' of ' + (E.plant || []).length + ' held');
  ok('E2 what hunts him is still held (rule 413 stands): THE CLIMB\'s riggers after a retreat are no fight on their own', !!E.rig, JSON.stringify(E.rig));

  ok('C0 nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
  await d.close().catch(() => {});
  finish();
})().catch(e => { console.log('  FAIL the gate threw: ' + (e && e.stack || e)); fail++; finish(); });

function finish() {
  console.log('\nNOTHING DRAGS HIM: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
}
