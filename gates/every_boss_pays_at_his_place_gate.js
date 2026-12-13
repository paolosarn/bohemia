#!/usr/bin/env node
/* ============================================================================
   EVERY BOSS PAYS AT HIS PLACE, NOTHING ON THE PHONE OR THE MAP (BOSSES SEVEN, 12/12/26, VAMILY rule 568(b); ask row 1092).

   PAOLO 12/12, his screenshot of the map's phone showing 'COOK: HEAL YOUR MEN' (records/paolo_screens/BOHEMIA_PAOLO_YOUR_PLACE_AND_THE_
   BOSS_BUTTON_12_12_26.png): 'when we kill bosses, I don't want their little bullshit action trophy like cook food, heal quicker on my
   phone either... every time I have to clean one little thing, that's something you should already know.' Rule 568 (12/6): 'Any
   bonuses, go to my settlement.' Record (research first, rule 556): records/BOHEMIA_BOSSES_SEVEN_EVERY_BOSS_PAYS_AT_HIS_PLACE_12_12_26.md.
   Code: slices/bohemia_bosses.js (4) and (36) __AT_HIS_PLACE__, engine/bohemia_boss_home.js (pure), slices/bohemia_phone.js (no band),
   slices/BOHEMIA_CITY_WORLD.html (the lookout's reach, his people's words, his screen's state), slices/BOHEMIA_SETTLEMENT_SCREEN.html
   (each thing's sheet, the desk line). Data: records/target/bb/boss_act_one.json verb.home.

   OFF THE FILES (node, seconds):
     P1 THE PHONE HAS NO BOSS CONTROL: no boss button in the phone (no .vb, no verb band, no BohemiaBosses.use / verbHere / icon, no 'verb' press)
     P2 THE BOSSES' FILE HANDS OUT NONE: no use(), verbHere(), applies(), bandOf(), no use beat, no block a verb was used on drawn on the
        map, and the API carries no verbHere, use, verbBand, icon, applies, lit, plots
     D1 THE ROWS: every boss's verb has a whole home block (a line and something it pays), its hand says the same line, no row carries a
        button, a tip, a first-use plate or a map spot, and no word of a hand, a home line or her card says press, phone or button
     D2 THE ENGINE PAYS EVERY ONE: each of the bosses alone beaten pays something at his place (engine/bohemia_boss_home.js sum), and all
        of them together are one list
     M1 NO AFTER-FALL MAP REWARD: no stop picks food or mends, no wreck strips tape, no fire gives night sight, no road is faster, no heal
        zone, no fog lifted and no lines run to the towns, no hole through a wall, no plot on the map, no birth house used on the map; THE
        CLIMB's people walk home by themselves; a till and a refund wait at his gate (homeOrPurse); the data carries none of their numbers
     H1 HIS PLACE HEARS IT: the city loads the engine before the bosses' file, the lookout adds the bosses' reach, a boss's person says
        what she does, his screen's state carries the bosses' help, each thing's sheet says what it does and the desk has its one line
   ON THE DEMO, a new game, a phone held upright, his place planted, THE POT, THE TAP and THE FILTER fallen the map's own way:
     L1 off a town on the map no boss control anywhere: no .vb, no verb band, no text on the phone or the page naming a boss's verb
        button, BohemiaBosses has no verbHere and no use
     L2 his place holds the three, each thing saying what it does there
     L3 a morning: his place puts by THE TAP's food and battery (the wagon and the purse moved by them)
     L4 resting at his place the crew heals twice as fast as off it (THE POT's kitchen, the condition's own elapse, the doses paid)
     L5 a day at his place: a fresh wound closes a day sooner (THE FILTER's clean water)
     L6 his place's screen: the pot's sheet says what it does here; the desk has FROM THE BOSSES
     C1 nothing threw
   PLANTED FAILS turn each check red (a .vb back in the phone, a use() back, a row with a button, a home block that pays nothing, a stop
   that picks food, a till straight into the purse, a city that does not load the engine, a phone with a boss's verb text on it, a thing
   with no words, a morning that pays nothing, a kitchen that heals no faster).
   node gates/every_boss_pays_at_his_place_gate.js [--static] [--shots]   (about 4 minutes live; pictures records/target/bosses_seven/gate/)
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const R = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const J = f => JSON.parse(R(f));
const E = require(path.join(ROOT, 'engine/bohemia_boss_home.js'));
const DATA = J('records/target/bb/boss_act_one.json');
const PHONE = R('slices/bohemia_phone.js'), BJ = R('slices/bohemia_bosses.js'), CITY = R('slices/BOHEMIA_CITY_WORLD.html'), SETTLE = R('slices/BOHEMIA_SETTLEMENT_SCREEN.html');
console.log('\nEVERY BOSS PAYS AT HIS PLACE, NOTHING ON THE PHONE OR THE MAP (rule 568(b))\n');

/* ---------- P1 the phone ---------- */
const P1 = src => !/class="vb"/.test(src) && !/\.bpctx \.vb|\.bpctx\.verb/.test(src) && !/BohemiaBosses\.(verbHere|use|verbBand|icon)\b/.test(src)
  && !/a === 'verb'/.test(src) && !/appPress\('verb'\)/.test(src) && !/H\.verb\b/.test(src);
ok('P1 the phone has no boss control (no .vb, no verb band, no BohemiaBosses.use or verbHere, no verb press)', P1(PHONE));
ok('P1x planted: the boss button back in the phone turns P1 red', !P1(PHONE.replace("<button type=\"button\" class=\"hm\"", "<button type=\"button\" class=\"vb\" aria-label=\"use what a boss gave you\"><img alt=\"\"><span></span></button><button type=\"button\" class=\"hm\"")));

/* ---------- P2 the bosses' file ---------- */
const api = src => { const i = src.lastIndexOf('root.BohemiaBosses = {'); return i < 0 ? '' : src.slice(i); };
const P2 = src => !/function (use|verbHere|applies|bandOf|useBeat|lit|plotsTick|propOf)\(/.test(src) && !/S\.marks\.forEach\(function \(m\) \{[\s\S]{0,200}paint\(/.test(src)
  && !/\b(verbHere|use|verbBand|icon|applies|lit|plots|plotsTick|mains|isMain|wallBeside|blownAt):/.test(api(src));
ok('P2 the bosses\' file hands out no verb (no use, verbHere, applies, bandOf, use beat, no verb spot drawn; none of them in its API)', P2(BJ));
ok('P2x planted: a use() back in the file turns P2 red', !P2(BJ.replace('  function grant(r, at) {', '  function use(id) { return true; }\n  function grant(r, at) {')));
ok('P2y planted: verbHere back on the API turns P2 red', !P2(BJ.replace('    talkTick: talkTick,', '    verbHere: function () { return null; }, talkTick: talkTick,')));

/* ---------- D1 the rows ---------- */
const VERB_DEAD = ['button', 'tip', 'tip_cooling', 'cooling', 'first', 'place_after', 'says', 'feed', 'why', 'full'];
const PRESS = { test: t => /\bpress [A-Z]{2,}/.test(t) || /\bphone\b|\bbutton\b/i.test(t) }, PRESSW = /\bpress [A-Z]{2,}|\bphone\b|\bbutton\b/i;   /* 'press a plate' and 'the press works' are THE PLATE's, not a button */
const D1 = d => { const bad = []; const rows = d.bosses.filter(b => b.verb);
  if ('verbs_order' in d) bad.push('verbs_order');
  rows.forEach(b => { const V = b.verb, H = V.home;
    if (!E.whole(H)) bad.push(b.n + ' home');
    VERB_DEAD.forEach(k => { if (k in V) bad.push(b.n + ' verb.' + k); });
    if (!V.hand || V.hand.line !== (H && H.line)) bad.push(b.n + ' hand.line');
    [H && H.line, V.hand && V.hand.line, b.after && b.after.says, b.after && b.after.valley].forEach(t => { if (t && PRESS.test(t)) bad.push(b.n + ' says ' + (t.match(PRESSW) || [])[0]); }); });
  return { ok: rows.length >= 23 && bad.length === 0, bad: bad, n: rows.length }; };
const d1 = D1(DATA);
ok('D1 every boss\'s verb has a whole home block (its line, something it pays), its hand says it, no button, tip, plate or map spot, no word says press or phone: ' + d1.n + ' rows', d1.ok, d1.bad.slice(0, 6).join(', ') || 'clean');
const bad1 = JSON.parse(JSON.stringify(DATA)); bad1.bosses[0].verb.button = 'COOK: HEAL YOUR MEN';
ok('D1x planted: THE POT\'s button back in his row turns D1 red', !D1(bad1).ok);
const bad2 = JSON.parse(JSON.stringify(DATA)); bad2.bosses[1].verb.home = { line: bad2.bosses[1].verb.home.line };
ok('D1y planted: a home block that pays nothing turns D1 red', !D1(bad2).ok);
const bad3 = JSON.parse(JSON.stringify(DATA)); bad3.bosses[2].verb.hand.line = 'Press CLEAN THE WATER on your phone.'; bad3.bosses[2].verb.home.line = bad3.bosses[2].verb.hand.line;
ok('D1z planted: a line that says press it on your phone turns D1 red', !D1(bad3).ok);

/* ---------- D2 the engine pays every one ---------- */
const pays = (d, id) => { const beaten = {}; beaten[id] = { day: 1 }; const S = E.sum(d, beaten);
  return S.list.length === 1 && (Object.keys(S.day).some(k => S.day[k] > 0) || Object.keys(S.rest).length > 0 || S.blood > 1 || S.made.length > 0 || S.watch > 0); };
const D2 = d => { const ids = d.bosses.filter(b => b.verb).map(b => b.verb.id), all = {}; ids.forEach(id => { all[id] = { day: 1 }; });
  const none = ids.filter(id => !pays(d, id)); return { ok: none.length === 0 && E.sum(d, all).list.length === ids.length, none: none, n: ids.length }; };
const d2 = D2(DATA), every = (() => { const all = {}; DATA.bosses.forEach(b => { if (b.verb) all[b.verb.id] = { day: 1 }; }); return E.sum(DATA, all); })();
ok('D2 each of the ' + d2.n + ' bosses alone pays something at his place; all together: ' + E.words(every.day) + ' a day, rest ' + Object.keys(every.rest).join('/') + ', heal x' + every.blood + ', ' + every.made.length + ' made, lookout +' + every.watch,
  d2.ok, d2.none.join(', ') || 'every one');
const bad4 = JSON.parse(JSON.stringify(DATA)); bad4.bosses[3].verb.home = { line: 'His fuel is at your place, doing nothing at all.', day: { food: 0 } };
ok('D2x planted: a boss whose home pays nothing turns D2 red', !D2(bad4).ok);

/* ---------- M1 no after-fall map reward ---------- */
const M1 = (src, d) => { const bad = [];
  if (!/w\.q\.how === 'fight'\) strip\(w, me\)/.test(src)) bad.push('a wreck that fell with him strips tape');   /* only a machine the crew beat is a fight's loot */
  if (/function warmAt\(/.test(src)) bad.push('his drums give night sight');
  if (/NAIL_FAST/.test(src)) bad.push('a faster road');
  if (/function (blownAt|wallBeside)\(/.test(src)) bad.push('a hole through a wall');
  if (/\.after_mult|after_mult \|\|/.test(src)) bad.push('a heal zone');
  if (/supply\('food', G\.give/.test(src) || /mendAll\(\) : /.test(src)) bad.push('a stop picks food or mends');
  if (/function holeLines\(/.test(src) || /H\.lift = true/.test(src)) bad.push('the fog lifted, lines to the towns');
  if (/function (plotsN|cradleBeside|deliverAt|trackSign|lookFar|cultureBatch|mapAround)\(/.test(src)) bad.push('a verb used on the map');
  if (!/keptHome\(r, Q\)/.test(src)) bad.push('THE CLIMB\'s people walk onto');
  if (!/homeOrPurse\('boss-till:'/.test(src) || !/homeOrPurse\('boss-refund:'/.test(src)) bad.push('a till or a refund into the purse');
  d.bosses.forEach(b => { ['ward', 'tanks', 'anvils', 'fairways', 'beds', 'vats', 'reefers'].forEach(k => { const g = b[k]; if (g && ('give' in g || 'rise_after' in g || 'after_mult' in g)) bad.push(b.n + ' ' + k); });
    if (b.nails && 'fast' in b.nails) bad.push(b.n + ' fast'); });
  return { ok: bad.length === 0, bad: bad }; };
const m1 = M1(BJ, DATA);
ok('M1 no after-fall bonus left on the map (no stop picks food, no wreck, no night sight, no fast road, no heal zone, no fog lifted, no hole, no plot); his people walk home; a till and a refund wait at his gate', m1.ok, m1.bad.join(', ') || 'clean');
ok('M1x planted: a stop that picks food again turns M1 red', !M1(BJ.replace('  function mendAll() {', "  function stopPicks(G) { return supply('food', G.give | 0 || 1); }\n  function mendAll() {"), DATA).ok);
ok('M1y planted: THE POT\'s till straight into the purse turns M1 red', !M1(BJ.replace("homeOrPurse('boss-till:'", "BohemiaPurse.credit('boss-till:'"), DATA).ok);

/* ---------- H1 his place hears it ---------- */
const H1 = (city, settle) => { const bad = [];
  const e = city.indexOf('<script src="../engine/bohemia_boss_home.js"></script>'), b = city.indexOf('<script src="bohemia_bosses.js"></script>');
  if (e < 0 || b < 0 || e > b) bad.push('the engine before the bosses');
  if (!/BohemiaBosses\.homeWatch\(\)/.test(city)) bad.push('the lookout');
  if (!/BohemiaBosses\.homeSays\(p\.name\)/.test(city)) bad.push('her own mouth');
  if (!/bosses: \(function\(\)\{ try \{ return window\.BohemiaBosses && BohemiaBosses\.home/.test(city)) bad.push('his screen\'s state');
  if (/BohemiaBosses\.lit\b/.test(city)) bad.push('a boss fire lights the night');
  if (!/does: t\.does \|\| null/.test(settle) || !/t\.does \? t\.does/.test(settle)) bad.push('the thing\'s sheet');
  if (!/function homeBossLine\(B\)/.test(settle) || (settle.match(/homeBossLine\(/g) || []).length < 3) bad.push('the desk line');
  return { ok: bad.length === 0, bad: bad }; };
const h1 = H1(CITY, SETTLE);
ok('H1 his place hears it: the engine loads first, the lookout adds the bosses\' reach, a boss\'s person says what she does, his screen gets the help, each thing\'s sheet and the desk say it', h1.ok, h1.bad.join(', ') || 'all wired');
ok('H1x planted: a city that does not load the engine turns H1 red', !H1(CITY.replace('<script src="../engine/bohemia_boss_home.js"></script>', ''), SETTLE).ok);

if (process.argv.includes('--static')) { console.log('\n' + pass + '/' + fail); process.exit(fail ? 1 : 0); }

/* ---------- the live legs ---------- */
const SHOTS = process.argv.includes('--shots') ? path.join(ROOT, 'records/target/bosses_seven/gate') : null;
const VERB_TEXT = /COOK: HEAL YOUR MEN|TURN THE WATER ON|CLEAN THE WATER|USE WHAT A BOSS GAVE YOU/i;
const L1 = (o) => !!o && !o.vb && !o.band && !o.text && !o.api;
(async () => {
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const d = await drive.open({ profile: 'phone_portrait', fog: true }), P = d.page, F = d.fr, errs = [];
  P.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const shot = async (n) => { if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await P.screenshot({ path: path.join(SHOTS, n + '.png'), scale: 'css' }).catch(() => {}); } };
  for (let i = 0; i < 120; i++) { await P.waitForTimeout(500); if (await F.evaluate(() => !!(window.__FRESH_START && window.__FRESH_START.at) && !!window.BohemiaHisMap && !!BohemiaHisMap.data() && !!window.BohemiaBosses && !!BohemiaBosses.data() && !!window.BohemiaHomeMap && !!(window.BohemiaHome && BohemiaHome.data()) && !!window.BohemiaBossHome).catch(() => false)) break; }
  await P.evaluate(() => { try { if (window.BohemiaCrashbox && BohemiaCrashbox.setHints) BohemiaCrashbox.setHints(false); } catch (e) {} });
  const clear = async () => { for (let k = 0; k < 8; k++) { const up = await F.evaluate(() => !!document.getElementById('roadcard')).catch(() => false); if (!up) return;
      await F.evaluate(() => { const b = document.querySelector('#roadcard button[data-road="0"]'); if (b) b.click(); }).catch(() => {}); await P.waitForTimeout(700); } };
  const planted = await F.evaluate(() => { try { loopClose(); } catch (e) {} DAY.day = Math.max(DAY.day | 0, 2);
    const x0 = city.x, y0 = city.y; let at = null;
    for (let r = 2; r < 30 && !at; r++) for (let dy = -r; dy <= r && !at; dy++) for (let dx = -r; dx <= r; dx++) { const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && ch.g.ok) { at = [ch.x, ch.y]; break; } }
    if (at) BohemiaHomeMap.plantAt(at[0], at[1]); homeSave(); return at; });
  await P.waitForTimeout(1500);
  const BOSSES = ['THE POT', 'THE TAP', 'THE FILTER'], fell = [];
  for (const n of BOSSES) {
    for (let i = 0; i < 90; i++) { const s = await F.evaluate((n) => { const H = BohemiaHisMap.state(); return { sign: H.boss.sign && H.boss.sign.n, found: !!H.boss.found[n], fallen: !!H.boss.fallen[n] }; }, n);
      if (s.found || s.fallen) break;
      if (s.sign === n) { await F.evaluate(() => { try { BohemiaHisMap.readSign(); } catch (e) {} }); await P.waitForTimeout(800); await clear(); continue; }
      await F.evaluate(() => { try { T.min += 120; if (T.min >= 1440) { T.min -= 1440; DAY.day += 1; } } catch (e) {} }); await P.waitForTimeout(400); }
    await F.evaluate((n) => { try { BohemiaHisMap.fell(n); } catch (e) {} }, n);
    for (let i = 0; i < 20; i++) { await P.waitForTimeout(500); await clear(); if (i > 4 && await F.evaluate((n) => !!BohemiaHisMap.state().boss.fallen[n], n).catch(() => false)) break; }
    fell.push(n + (await F.evaluate((n) => !!BohemiaHisMap.state().boss.fallen[n], n) ? '' : ' (NOT FALLEN)'));
  }
  await P.waitForTimeout(2500); await clear();
  /* L1: off a town on the map */
  await F.evaluate(() => { const h = [city.x, city.y]; let best = null, bd = 1e9; const n = om.n;
    for (let y = 2; y < n - 2; y++) for (let x = 2; x < n - 2; x++) { if (!cityWalkable(x, y) || loopTownAt(x, y, 1)) continue; const dd = Math.max(Math.abs(x - h[0]), Math.abs(y - h[1])); if (dd >= 4 && dd < bd) { bd = dd; best = [x, y]; } }
    if (best) { city.x = best[0]; city.y = best[1]; try { render(); } catch (e) {} } });
  await P.waitForTimeout(2500);
  const look = async () => { const o = await P.evaluate((re) => { const R0 = new RegExp(re, 'i'), ph = document.getElementById('bohphone'); return { vb: !!document.querySelector('#bohphone .vb'), band: !!document.querySelector('#bohphone .bpctx.verb'),
      text: R0.test((ph && ph.innerText) || '') || R0.test(document.body.innerText || '') }; }, VERB_TEXT.source);
    o.api = await F.evaluate(() => !!(BohemiaBosses.verbHere || BohemiaBosses.use || BohemiaBosses.verbBand)).catch(() => true);
    o.text = o.text || await F.evaluate((re) => new RegExp(re, 'i').test(document.body.innerText || ''), VERB_TEXT.source).catch(() => false); return o; };
  const l1 = await look(); await shot('l1_map_phone');
  ok('L1 on the map, ' + fell.join(', ') + ' fallen: no boss control anywhere (no .vb, no verb band, no verb button text on the phone or the page, no verbHere or use)', L1(l1) && fell.every(f => !/NOT/.test(f)), JSON.stringify(l1));
  await P.evaluate(() => { const b = document.createElement('button'); b.className = 'vb'; b.id = 'planted_vb'; b.textContent = 'COOK: HEAL YOUR MEN'; (document.querySelector('#bohphone .bpctx') || document.body).appendChild(b); });
  ok('L1x planted: the old button put back on the phone turns L1 red', !L1(await look())); await P.evaluate(() => { const b = document.getElementById('planted_vb'); if (b) b.remove(); });
  /* L2: his place holds the three, each saying what it does */
  const things = await F.evaluate(() => { BohemiaBosses.homeTick(); return (BohemiaHomeMap.rec().things || []).filter(t => /^prize:/.test(t.id)).map(t => ({ id: t.id, does: t.does || null })); });
  const L2 = (T) => ['cook', 'open', 'purify'].every(v => T.some(t => t.id === 'prize:' + v && t.does && t.does === (DATA.bosses.find(b => b.verb && b.verb.id === v) || { verb: { home: {} } }).verb.home.line));
  ok('L2 his place holds the three, each thing saying what it does there', L2(things), things.map(t => t.id + (t.does ? '' : ' (no words)')).join(', '));
  ok('L2x planted: a thing with no words turns L2 red', !L2(things.map((t, i) => i ? t : Object.assign({}, t, { does: null }))));
  /* L3: a morning */
  const morn = await F.evaluate(() => { const r0 = BohemiaHomeMap.rec(); city.x = r0.planted.x + 6; city.y = r0.planted.y + 6;
    const w0 = (wagonGet() || {}).food | 0, b0 = BohemiaPurse.balance(purseGet(), 'electricity') | 0; DAY.day += 1; BohemiaBosses.homeTick();
    const w1 = (wagonGet() || {}).food | 0, b1 = BohemiaPurse.balance(purseGet(), 'electricity') | 0, H = BohemiaBosses.home(); return { food: w1 - w0, bats: b1 - b0, last: H && H.last }; });
  const L3 = (m) => !!m && !!m.last && (m.last.gave.food | 0) >= 1 && (m.last.gave.batteries | 0) >= 1 && m.food >= 1 && m.bats >= 1;
  ok('L3 a morning, away on the road: his place put by THE TAP\'s food and battery, and the wagon and the purse moved by them', L3(morn), JSON.stringify(morn));
  ok('L3x planted: a morning that pays nothing turns L3 red', !L3(Object.assign({}, morn, { last: { gave: {} } })));
  /* L4: resting at his place heals twice as fast */
  const heal = await F.evaluate(() => { const C = BohemiaCondition, w = wagonGet() || {}; w.meds = 200; wagonPut(w);
    const s0 = C.get(); if (!Object.keys(s0.men).length) { s0.men.RAUL = { hpMax: 60, lostHp: 0, shown: 'RAUL' }; localStorage.setItem(C.KEY, JSON.stringify(s0)); }   /* a new game's crew has not been in a fight yet: one man, the way the boss gates give RAUL one */
    const s = C.get(); const k = Object.keys(s.men)[0]; if (!k) return { none: true };
    const run = (at) => { const r0 = BohemiaHomeMap.rec(); city.x = at ? r0.planted.x : r0.planted.x + 8; city.y = at ? r0.planted.y : r0.planted.y + 8;
      const s1 = C.get(); for (const q in s1.men) { s1.men[q].lostHp = 0; } s1.men[k].hpMax = Math.max(s1.men[k].hpMax | 0, 900); s1.men[k].lostHp = 800; localStorage.setItem(C.KEY, JSON.stringify(s1));   /* hurt deep enough that two hours never heal him whole */
      const o = C.elapse(2, { camped: true }); return o ? Math.round(o.healed * 100) / 100 : null; };
    BohemiaBosses.wrapElapse(); const home = run(true), away = run(false); return { home, away, mult: BohemiaBosses.homeBlood() }; });
  const L4 = (h) => !!h && !h.none && h.away > 0 && h.home >= h.away * 1.8;
  ok('L4 resting at his place the crew heals twice as fast as off it (THE POT\'s kitchen): ' + (heal && heal.home) + ' blood in 2 hours there, ' + (heal && heal.away) + ' away', L4(heal), JSON.stringify(heal));
  ok('L4x planted: a kitchen that heals no faster turns L4 red', !L4(Object.assign({}, heal, { home: heal && heal.away })));
  /* L5: a day at his place closes a fresh wound a day sooner */
  const wound = await F.evaluate(() => { const C = BohemiaCondition, s = C.get(); if (!Object.keys(s.men).length) s.men.RAUL = { hpMax: 60, lostHp: 0, shown: 'RAUL' }; const k = Object.keys(s.men)[0]; if (!k) return null; const w = wagonGet() || {}; w.meds = Math.max(w.meds | 0, 200); wagonPut(w);
    s.men[k].wound = { mark: 'cut', left: 6, of: 6 }; localStorage.setItem(C.KEY, JSON.stringify(s));
    const r0 = BohemiaHomeMap.rec(); city.x = r0.planted.x; city.y = r0.planted.y; DAY.day += 1; BohemiaBosses.homeTick();
    const s2 = C.get(), H = BohemiaBosses.home(); return { left: s2.men[k].wound ? s2.men[k].wound.left : 0, did: H && H.restLast ? H.restLast.did : null }; });
  const L5 = (w) => !!w && w.left <= 5.01 && (w.did || []).some(x => x.verb === 'purify');
  ok('L5 a day at his place: a fresh wound of 6 days closes a day sooner (THE FILTER\'s clean water)', L5(wound), JSON.stringify(wound));
  /* L6: his place's screen */
  await F.evaluate(() => { const bs = ctBases(), n = BohemiaBetween.mine(), t = { name: n, x: bs[n].x, y: bs[n].y, tier: mapTierOf(n) }; city.x = t.x; city.y = t.y; loopOpenTown(t); });
  let fr = null; for (let i = 0; i < 80 && !fr; i++) { await P.waitForTimeout(400); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => { try { return BohemiaSettlement.ready(); } catch (e) { return false; } }).catch(() => false)) { fr = x; break; } }
  let sheet = null, desk = null;
  if (fr) {
    for (let i = 0; i < 40; i++) { if (await fr.evaluate(() => { const a = document.getElementById('arrive'); return !(a && a.classList.contains('on')); }).catch(() => false)) break; await P.waitForTimeout(250); }
    await P.waitForTimeout(2500);
    const key = await F.evaluate(() => { const t = (BohemiaHomeMap.rec().things || []).filter(x => x.id === 'prize:cook' && x.lot != null && x.lot >= 0)[0]; return t ? 'h' + t.lot : null; });
    if (key) { const w = await fr.evaluate(k => { const x = BohemiaSettlement.where(k); return x ? { x: x.x, y: x.y } : null; }, key);
      if (w) { const fb = await (await fr.frameElement()).boundingBox(); await P.touchscreen.tap(fb.x + w.x, fb.y + w.y); await P.waitForTimeout(1500); sheet = await fr.evaluate(() => window.__HOME_THING || null); await shot('l6_the_pots_sheet');
        /* RE-AIMED 12/13 by HOME BASE THIRTEEN (VAMILY rule 633(a), one plan): BUILD MORE is cut from a built lot; the line FROM THE BOSSES is said
           on HOW IT WORKS, one tap off the desk an empty lot opens */
        const cl = await fr.evaluate(() => { const e = document.getElementById('close'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
        if (cl) { await P.touchscreen.tap(fb.x + cl.x, fb.y + cl.y); await P.waitForTimeout(900); }
        const el = await fr.evaluate(() => { const f = window.__HOME_FEED || {}; const n = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(x => !(f.slots || {})[x] && window.__HOME_PLOT_AT && window.__HOME_PLOT_AT(x))[0]; const q = n ? window.__HOME_PLOT_AT(n) : null; return q ? { x: q.x, y: q.y } : null; });
        if (el) { await P.touchscreen.tap(fb.x + el.x, fb.y + el.y); await P.waitForTimeout(1500); }
        const bm = await fr.evaluate(() => { const e = document.querySelector('#sbody [data-home="how"]'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
        if (bm) { await P.touchscreen.tap(fb.x + bm.x, fb.y + bm.y); await P.waitForTimeout(1500); desk = await fr.evaluate(() => window.__HOME_BOSS_LINE || null); await shot('l6_the_desk'); } } }
  }
  const potLine = DATA.bosses[0].verb.home.line;
  ok('L6 his place\'s screen: the pot\'s sheet says what it does here, the desk says FROM THE BOSSES', !!sheet && String(sheet.line).indexOf(potLine) >= 0 && /^FROM THE BOSSES \(3\)/.test(desk || ''), JSON.stringify({ sheet: sheet && sheet.line, desk }));
  ok('C1 nothing threw', errs.length === 0, errs.slice(0, 3).join(' | ') || 'none');
  console.log('\n' + pass + '/' + fail);
  await d.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
