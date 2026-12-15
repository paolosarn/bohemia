#!/usr/bin/env node
/* ============================================================================
   ARENA FIGHTS TAKE NO ACCESSORIES, AND NOTHING SAYS SO (ARENA ONE, 12/15/26; VAMILY rule 660, ask row 1219; builds on rule 375,
   THE ARENA, and rule 646, a fight counts only once he is back on the map). Paolo 12/15: 'oh and arena fights no accesories btw. so
   yeah. dont even mention that anywhere just no accesories'.

   MEASURED BEFORE THE FIX (the record: records/BOHEMIA_ARENA_ONE_NO_ACCESSORIES_IN_THE_PIT_12_15_26.md): the accessory slot in our game
   is gear.belt (the crew screen's ACCESSORY, records/target/bb/hounds.json slot: the guard dog) and gear.acc (the cell vest). The shell's
   pit door took off gear.acc only, so a man with a dog on his belt walked into the pit with it and could LET GO; and two screens SAID
   the rule (the pick's 'NO DOGS OR ACCESSORIES IN THE PIT.', the card's 'no collar, so whatever he wears on his belt stays outside').

   E  THE ENGINE (node, engine/bohemia_arena.js on records/target/bb/arena.json)
      E1 accessory_slots names the dog's slot (hounds.json slot.value) and the key the fight's cell vest reads (dressSpark's gear.acc)
      E2 bare(man) is a COPY with every accessory slot empty and what came off in .took; the man handed in is untouched
   D  THE SHELL'S DOOR (the pit block of slices/BOHEMIA_ALPHA_0_9.html's nfOpts, run as it stands in node)
      D1 a pit hand-over with a dog on one picked man and a vest on another: the fight is handed the men with neither, the saved men keep
         both, and the shell's own record (__NF_ARENA.took, never a screen) names what came off
   H  THE FIGHT'S OWN RULES (headless, tools/bohemia_fight_headless.js)
      H1 a pit fight handed the men RAW (any door): no man of either side carries a dog on his belt or a vest; LET GO puts no dog down
      H2 a pit fight's other side the same: their men handed a dog and a vest (planted at their making) carry neither in the pit
      H3 a pit fight played out on AUTO, four seeds: no dog let go or loose, no vest goes off, nothing of the accessory in the log
      H4 EVERY OTHER FIGHT AS BEFORE: the same company on the road carries the dog and the vest; their planted dog and vest stand too;
         across the road's seeded fights on AUTO at least one dog is let go
   S  NOTHING SAYS SO
      S1 no string the pit's screens can show (slices/bohemia_arena_town.js, comments stripped) speaks of an accessory, a collar, a dog,
         a leash or a belt he wears; the pick is drawn with no rule line
      S2 the pit's own words in the data (records/target/bb/arena.json: the card's says, the names, the posts, the pit gear; the fight's
         pit reasons in records/target/bb/fight_reasons.json) say none of it either
   L  HIS GAME (the demo, his late save, real touches; one glass per run, --profile, default upright)
      L1 the pit's card and the pick: no word of it (the sheet's whole text), no rule line on the pick
      L2 FIGHT takes the dog man and the vest man in: in the fight nobody of either side has a dog on his belt or a vest, no LET GO
         on the screen, and the shell's record says the dog and the vest came off
      L3 won and back in the Mob's town: every accessory is on its man again, untouched, in every saved file that holds what he wears
      L4 a road fight off the town afterwards: the dog is on his belt in the fight (every other fight as before)
      LZ nothing threw
   P  PLANTED (each must go red, or the gate is blind)
      P1 the fight without its pit guard, handed the men raw: H1's check goes red
      P2 the shell's pit door as it stood before the fix (OLD_SHA, kept in this file), with the fight's guard off: the dog walks in: D1/H1 red
      P3 the pit's screen lines as they stood before the fix (OLD_SHA, kept in this file): S1 red
   node gates/arena_fights_take_no_accessories_gate.js [--no-live] [--profile phone_portrait|phone_landscape|widescreen] [--pictures <dir>]
   About 20 s without the live leg, about 3 min with it.
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.dirname(__dirname);
const args = process.argv.slice(2), arg = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const OLD_SHA = 'fe7879544';   /* main as it stood before ARENA ONE */
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 500) + ']' : '')); };
/* THE PLANTED COPIES ARE KEPT HERE, not read from git: a session's clone is shallow (50 commits), so an old sha leaves the clone within
   hours and a gate that reads it goes blind (ONE WAY TO PICK YOUR MEN's P1 measured that on 12/15: 'git show failed'). As they stood at
   fe7879544: the shell's pit block, and the pit file's two lines that said the rule */
const OLD = {
  shell: "try{ if(d && d.arena && Array.isArray(d.arena.men) && d.arena.men.length){\n    var an = d.arena.men.map(function(n){ return String(n || '').toUpperCase(); }), byName = {};\n    (o.company || []).forEach(function(m, i){ var k = String((m && m.name) || (i === 0 ? 'YOU' : '')).toUpperCase(); if(k && !byName[k]) byName[k] = m; });\n    var picked = an.map(function(k){ return byName[k]; }).filter(Boolean).map(function(m){ var c = JSON.parse(JSON.stringify(m)); if(c.gear){ c.accOut = c.gear.acc || null; delete c.gear.acc; } return c; });\n    if(picked.length){ o.company = picked; delete o.formation; }\n    o.arena = { id: d.arena.id, fifth: !!d.arena.fifth, tournament: d.arena.tournament || null, men: picked.map(function(m, i){ return m.name || (an[i] === 'YOU' ? 'YOU' : null); }) };\n    o.cut = true;\n    window.__NF_ARENA = { men: o.arena.men, asked: d.arena.men.slice(), acc: picked.map(function(m){ return m.accOut || null; }) };\n  } }catch(_e){}",
  town: "    var rules = 'House rules: no collar, so whatever he wears on his belt stays outside. Nobody runs once the gate shuts. Nothing comes off the dead.';\n"
    + "      id: 'ar-pick', title: 'WHO GOES IN', rule: 'NO DOGS OR ACCESSORIES IN THE PIT.',   /* draft:true */\n" };
/* words about the accessory rule: a seat belt in a harness's story is not one */
const SAYS_IT = /accessor|collar|\bdogs?\b|\bhounds?\b|leash|\bwar ?dogs?\b|(on|off) (his|your|their|the) belt|belt (stays|off|outside)|nothing on (his|your) belt/i;

/* ---------------- E ---------------- */
console.log('E  THE ENGINE');
const A = require(path.join(ROOT, 'engine/bohemia_arena.js'));
const H = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/hounds.json'), 'utf8'));
const FIGHT_SRC = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8');
const slots = A.accessorySlots(), vestKey = (FIGHT_SRC.match(/function dressSpark\(c, u\) \{\s*const V = CV\(\), id = c && c\.gear && c\.gear\.(\w+)/) || [])[1];
ok('E1 accessory_slots names the dog\'s slot and the cell vest\'s key, sourced', slots.indexOf(H.slot.value) >= 0 && !!vestKey && slots.indexOf(vestKey) >= 0 && !!A.data().accessory_slots.source, JSON.stringify(slots) + ' | hounds ' + H.slot.value + ' | vest ' + vestKey);
const man0 = { name: 'TEO', level: 4, gear: { main: 'longsword', body: 'padded_leather', belt: 'guard_dog', acc: 'cell_vest_scrap' } }, was0 = JSON.stringify(man0);
const b0 = A.bare(man0);
ok('E2 bare() is a copy with every accessory slot empty and what came off; the man handed in is untouched', b0 !== man0 && b0.gear.belt == null && b0.gear.acc == null && b0.gear.main === 'longsword' && b0.took && b0.took.belt === 'guard_dog' && b0.took.acc === 'cell_vest_scrap' && JSON.stringify(man0) === was0, JSON.stringify(b0.gear) + ' took ' + JSON.stringify(b0.took));

/* ---------------- D ---------------- */
console.log('D  THE SHELL\'S DOOR');
const START = 'try{ if(d && d.arena && Array.isArray(d.arena.men) && d.arena.men.length){', END = '} }catch(_e){}';
function shellBlock(src) { const i = src.indexOf(START); if (i < 0) return null; const j = src.indexOf(END, i); return j < 0 ? null : src.slice(i, j + END.length); }
function runShell(block, withEngine) {
  const company = [{ name: 'YOU', main: true, level: 9, gear: { main: 'longsword' } }, { name: 'TEO', level: 8, gear: { main: 'boar_spear', belt: 'guard_dog' } },
    { name: 'NENO', level: 7, gear: { main: 'military_cleaver', acc: 'cell_vest_scrap' } }, { name: 'OSO', level: 2, gear: { main: 'longsword', belt: 'guard_dog' } }];
  const saved = JSON.stringify(company), o = { company: company.slice(), formation: { front: [0, 1], back: [2, 3] } };
  const win = {}; if (withEngine) win.BohemiaArena = A;
  const ctx = vm.createContext({ d: { arena: { id: 'arena:Mob:12', men: ['YOU', 'TEO', 'NENO'], fifth: false } }, o, window: win, JSON, String, Array, Object });
  vm.runInContext(block, ctx);
  return { o, win, saved, company };
}
const shellNow = shellBlock(fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_ALPHA_0_9.html'), 'utf8'));
let d1 = null;
try { d1 = shellNow ? runShell(shellNow, true) : null; } catch (e) { d1 = { err: String(e) }; }
const dOk = r => !!r && !r.err && Array.isArray(r.o.company) && r.o.company.length === 3 && r.o.company.every(m => !(m.gear && (m.gear.belt || m.gear.acc)))
  && JSON.stringify(r.company) === r.saved;
ok('D1 the pit door hands the picked men with no dog and no vest; the saved men keep both; the shell\'s record names what came off', dOk(d1) && !!d1.win.__NF_ARENA && JSON.stringify(d1.win.__NF_ARENA.took) === JSON.stringify([null, { belt: 'guard_dog' }, { acc: 'cell_vest_scrap' }]),
  d1 && d1.o ? d1.o.company.map(m => m.name + ':' + JSON.stringify(m.gear)).join(' ') + ' | took ' + JSON.stringify(d1.win.__NF_ARENA && d1.win.__NF_ARENA.took) : (d1 && d1.err) || 'the pit block was not found');

/* ---------------- H ---------------- */
console.log('H  THE FIGHT\'S OWN RULES');
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
const GUARD = 'if (S.arena) crewUnits.concat(bandUnits).forEach(function (u) { u.belt = null; u.vest = null; });';
const THEIRS = 'const bandUnits = band.map(enemyUnit);';
const PLANT_THEIRS = THEIRS + ' bandUnits.forEach(function (u) { u.belt = dogRow(\'guard_dog\'); u.vest = { id: \'cell_vest_scrap\', cells: 4, of: 4, gone: false }; });';
const man = (main, extra) => ({ level: 4, stats: { hp: 70, fatigue: 110, resolve: 55, initiative: 105, melee_skill: 68, ranged_skill: 40, melee_defense: 12, ranged_defense: 8 }, gear: Object.assign({ main, body: 'padded_leather', head: 'mail_coif' }, extra || {}) });
const company = () => [man('longsword', { belt: 'guard_dog' }), man('military_cleaver', { acc: 'cell_vest_scrap' }), man('boar_spear', { belt: 'guard_dog' })];
function fightOpts(arena, seed) {
  const o = { auto: true, formation: null, seed, kind: 'suburb', night: false, deploy: false, cap: 12, company: company(),
    party: { count: 3, band: ['gladiator', 'gladiator', 'brigand_raider'], faction: 'mob', rolled: true }, why: arena ? 'arena:x' : 'road', district: 'strip' };
  if (arena) { o.arena = { id: 'arena:Mob:' + seed, men: ['A', 'B', 'C'], fifth: false }; o.cut = true; }
  return o;
}
const mk = patch => engine(patch ? { patch } : undefined);
/* what the accessory slot put on the board: men with a dog on the belt, men with a vest, dogs standing */
const worn = S => ({ belts: S.units.filter(u => !u.dog && u.belt).length, vests: S.units.filter(u => u.vest).length, dogs: S.units.filter(u => u.dog).length,
  theirs: S.units.filter(u => u.side === 'them' && (u.belt || u.vest)).length });
function setupAndUnleash(ctx, arena, seed) {
  const F = ctx.FIGHT; ctx.setSeed(seed); F.setup(fightOpts(arena, seed));
  const S = F.S, w = worn(S), h = S.units.filter(u => u.side === 'you')[0];
  let dogAfter = 0;
  try { S.order = [h.id].concat(S.units.filter(v => v !== h).map(v => v.id)); S.idx = 0; h.ap = h.apTurn; h.fat = 0; h.begun = true;
    const free = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(q => ({ x: h.x + q[0], y: h.y + q[1] })).filter(q => S.units.every(v => v.x !== q.x || v.y !== q.y))[0];
    if (free) F.useSkill(h, 'unleash', free); dogAfter = S.units.filter(u => u.dog).length; } catch (e) { dogAfter = -1; }
  return Object.assign(w, { dogAfter });
}
const h1 = setupAndUnleash(mk(), true, 31);
const h1ok = r => r.belts === 0 && r.vests === 0 && r.dogs === 0 && r.dogAfter === 0;
ok('H1 a pit fight handed the men raw: no dog on a belt, no vest, on either side; LET GO puts no dog down', h1ok(h1), JSON.stringify(h1));
const h2 = setupAndUnleash(mk(s => s.replace(THEIRS, PLANT_THEIRS)), true, 32);
ok('H2 their side the same: their men handed a dog and a vest carry neither in the pit', h2.theirs === 0 && h1ok(h2), JSON.stringify(h2));
const { playOut } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
const ACC_EV = e => e && (e.t === 'dog' || e.t === 'spark' || (e.t === 'skill' && /unleash|dog/i.test(String(e.skill || ''))));
function play(arena, seeds) { const out = []; for (const sd of seeds) { const ctx = mk(); ctx.setSeed(sd); const r = playOut(ctx, fightOpts(arena, sd), 60000);
  out.push({ seed: sd, over: !!r.S.over, accEv: (r.S.log || []).concat(r.S.events || []).filter(ACC_EV).length, dogs: r.S.units.filter(u => u.dog).length, out: (ctx.FIGHT.dogsOut ? ctx.FIGHT.dogsOut() : []).length }); } return out; }
const h3 = play(true, [41, 42, 43, 44]);
ok('H3 the pit played out on AUTO (four seeds): no dog let go or loose, no vest goes off, nothing of the accessory in the log', h3.every(r => r.over && r.accEv === 0 && r.dogs === 0 && r.out === 0), JSON.stringify(h3));
const h4a = setupAndUnleash(mk(s => s.replace(THEIRS, PLANT_THEIRS)), false, 33);
const h4b = play(false, [41, 42, 43, 44, 45, 46]);
ok('H4 every other fight as before: on the road the dogs and the vest are on, theirs too, and AUTO lets a dog go', h4a.belts >= 2 && h4a.vests >= 1 && h4a.theirs === 3 && h4a.dogAfter === 1 && h4b.some(r => r.out > 0 || r.dogs > 0),
  JSON.stringify(h4a) + ' | road fights let go: ' + h4b.map(r => r.out).join(','));

/* ---------------- S ---------------- */
console.log('S  NOTHING SAYS SO');
function stringsOf(src) {
  const noComments = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"\\])\/\/[^\n]*/g, '$1');
  const out = []; const re = /'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"/g; let m;
  while ((m = re.exec(noComments))) out.push(m[1] != null ? m[1] : m[2]);
  return out;
}
const pitSays = src => stringsOf(src).filter(s => SAYS_IT.test(s));
const townNow = fs.readFileSync(path.join(ROOT, 'slices/bohemia_arena_town.js'), 'utf8');
const s1 = pitSays(townNow), ruleArg = /title: 'WHO GOES IN',[^\n]*\brule:/.test(townNow.replace(/\/\*[\s\S]*?\*\//g, ''));
ok('S1 no string the pit\'s screens can show speaks of it; the pick has no rule line', s1.length === 0 && !ruleArg, s1.slice(0, 3).join(' | ') || 'none');
const AJ = A.data(), FR = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/fight_reasons.json'), 'utf8'));
const shown = [].concat((AJ.opponents.value || []).map(o => o.says), JSON.stringify(AJ.names.value), JSON.stringify(AJ.posts.value),
  Object.values(AJ.pit_gear.value || {}).map(g => g.name + ' ' + g.says), JSON.stringify(AJ.tournament.value),
  JSON.stringify(FR).match(/\{[^{}]*"how":"pit"[^{}]*\}/g) || []);
const s2 = shown.filter(s => SAYS_IT.test(String(s)));
ok('S2 the pit\'s words in the data say none of it (the card, the names, the posts, the pit gear, the fight\'s pit reasons)', s2.length === 0, s2.slice(0, 2).join(' | ') || shown.length + ' texts');

/* ---------------- P ---------------- */
console.log('P  PLANTED');
const p1 = setupAndUnleash(mk(s => s.replace(GUARD, '')), true, 31);
ok('P1 the fight without its pit guard, handed the men raw: H1 goes red', !h1ok(p1), JSON.stringify(p1));
let p2 = null, p2f = null;
try { const old = OLD.shell; p2 = old ? runShell(old, true) : null;
  if (p2) { const ctx = mk(s => s.replace(GUARD, '')); ctx.setSeed(31); const o = fightOpts(true, 31); o.company = p2.o.company.map(m => Object.assign(man(m.gear.main), { name: m.name, gear: Object.assign({ body: 'padded_leather', head: 'mail_coif' }, m.gear) })); ctx.FIGHT.setup(o); p2f = worn(ctx.FIGHT.S); } } catch (e) { p2 = { err: String(e) }; }
ok('P2 the shell\'s pit door as it stood (' + OLD_SHA + ') and no fight guard: the dog walks into the pit, D1 and H1 red', !!p2 && !p2.err && !dOk(p2) && !!p2f && p2f.belts > 0, p2 && p2.o ? 'handed ' + p2.o.company.map(m => m.name + ':' + JSON.stringify(m.gear)).join(' ') + ' | in the fight ' + JSON.stringify(p2f) : JSON.stringify(p2));
let p3 = null; try { p3 = pitSays(OLD.town); } catch (e) { p3 = null; }
ok('P3 the pit\'s screen file as it stood (' + OLD_SHA + '): S1 red', !!p3 && p3.length >= 2, p3 ? p3.slice(0, 2).join(' | ') : 'the planted copy did not read');

if (args.indexOf('--no-live') >= 0) { console.log('ARENA FIGHTS TAKE NO ACCESSORIES (no live leg): ' + pass + ' ok, ' + fail + ' failed'); process.exit(fail ? 1 : 0); }

/* ---------------- L ---------------- */
(async () => {
  const PROFILE = arg('--profile') || 'phone_portrait', PICS = arg('--pictures');
  console.log('L  HIS GAME (the demo, his late save, ' + PROFILE + ')');
  const drive = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  const armJs = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: false, engage: true, arm: armJs });
  const fr = d.fr, page = d.page, errs = [], touch = PROFILE !== 'widescreen';
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const shot = async n => { if (PICS) { fs.mkdirSync(PICS, { recursive: true }); await page.screenshot({ path: path.join(PICS, PROFILE + '_' + n + '.png') }); } };
  const tap = async (x, y) => { if (touch) await page.touchscreen.tap(x, y); else await page.mouse.click(x, y); };
  const KEYS = ['bohemia.company.v1', 'bohemia.hired.v1', 'bohemia.climb.v1', 'bohemia.wear.v1'];
  const wearing = () => page.evaluate(K => { const out = {}; K.forEach(k => { let v = null; try { v = JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) {}
    const rows = Array.isArray(v) ? v : (v && typeof v === 'object' ? Object.keys(v).map(n => Object.assign({ name: n }, v[n])) : []);
    rows.forEach(r => { if (!r) return; const g = r.gear || (r.slot ? { [r.slot]: r.item && (r.item.id || r.item) } : null); if (!g) return;
      ['belt', 'acc'].forEach(s => { if (g[s]) out[k + ':' + (r.name || (r.main ? 'YOU' : '?')) + ':' + s] = (g[s].id || g[s]); }); }); }); return out; }, KEYS);
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function' && typeof loopOpenTown === 'function' && !!window.BohemiaArena && BohemiaArena.ready(), null, { timeout: 180000 });
    /* his late save (tools/bohemia_coordinator_late_save_eyes.js): day 52, his name, 44,000 batteries; his company with a guard dog on TEO's belt and
       a cell vest on NENO, the two best men so the pick stands them in */
    await fr.evaluate(() => { DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {} loopSettleBats(44000, 'late save'); });
    const plant = await page.evaluate(() => { const p = window.BOH_START && BOH_START.picks(); const co = JSON.parse(JSON.stringify((p && p.company) || []));
      co.forEach((m, i) => { m.name = m.name || (i === 0 ? 'YOU' : 'MAN' + i); m.gear = m.gear || {}; m.level = i === 0 ? 9 : 3; });
      const base = co[1] || co[0], add = (n, lv, g) => { const m = JSON.parse(JSON.stringify(base)); m.name = n; m.level = lv; m.main = false; m.gear = Object.assign({}, m.gear || {}, g); co.push(m); };
      add('TEO', 12, { belt: 'guard_dog' }); add('NENO', 11, { acc: 'cell_vest_scrap' }); add('OSO', 2, {});
      localStorage.setItem('bohemia.company.v1', JSON.stringify(co)); return co.map(m => m.name + ':' + m.level); });
    await fr.evaluate(() => { BohemiaArena.reset(); const b = ctBases().Mob; loopOpenTown({ name: 'Mob', x: b.x, y: b.y, tier: mapTierOf('Mob') }); });
    const before = await wearing();
    let sf = null; for (let i = 0; i < 40 && !sf; i++) { await page.waitForTimeout(500); sf = page.frames().find(f => /SETTLEMENT/.test(f.url())); }
    for (let i = 0; i < 40; i++) { await page.waitForTimeout(400); if (await sf.evaluate(() => window.BohemiaSettlement && BohemiaSettlement.order().indexOf('arena') >= 0).catch(() => false)) break; }
    await page.waitForTimeout(1500);
    /* the Mob's town greets his late save with Wendell's offer (records/target/BOHEMIA_QUEST_LINES.json, the stew row): he answers it the
       way a player does, by a tap on an answer, before he walks to the pit */
    for (let k = 0; k < 4; k++) { let hit = false;
      for (const f of page.frames()) { const L = f.getByText(/somebody else|not now/i); let n = 0; try { n = await L.count(); } catch (e) {}
        for (let i = 0; i < n && !hit; i++) { const el = L.nth(i); try { if (await el.isVisible()) { const bb = await el.boundingBox(); if (bb) { await tap(bb.x + bb.width / 2, bb.y + bb.height / 2); hit = true; } } } catch (e) {} } if (hit) break; }
      if (!hit) break; await page.waitForTimeout(1500); }
    const sb = await (await fr.$('#settleFrame')).boundingBox();
    for (let k = 0; k < 6; k++) { const xy = await sf.evaluate(() => BohemiaSettlement.where('arena')); await tap(sb.x + xy.x, sb.y + xy.y); await page.waitForTimeout(1800);
      if (await sf.evaluate(() => !!document.querySelector('#sheet.on .ar-card')).catch(() => false)) break; }
    await shot('1_the_card');
    const cardText = await sf.evaluate(() => { const s = document.getElementById('sheet'); return s ? s.textContent + ' ' + [...s.querySelectorAll('[data-tip]')].map(e => e.dataset.tip).join(' ') : ''; });
    const pickBtn = await sf.evaluate(() => { const b = [...document.querySelectorAll('#sbody .act')].find(x => /pick/i.test(x.textContent)); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
    if (pickBtn) await tap(sb.x + pickBtn.x, sb.y + pickBtn.y); await page.waitForTimeout(1500);
    await shot('2_who_goes_in');
    const pick = await sf.evaluate(() => { const w = document.getElementById('ar-pick'); if (!w) return null; const s = document.getElementById('sheet');
      return { text: s.textContent + ' ' + [...s.querySelectorAll('[data-tip],[title],[aria-label]')].map(e => (e.dataset.tip || '') + ' ' + (e.title || '') + ' ' + (e.getAttribute('aria-label') || '')).join(' '), rules: w.querySelectorAll('.mp-rule').length,
        inn: [...w.querySelectorAll('.mp-in .cell.full[data-pick]')].map(t => t.dataset.pick), greyed: [...w.querySelectorAll('.cell')].filter(c => /grayscale|line-through/.test(getComputedStyle(c).filter + getComputedStyle(c).textDecorationLine)).length }; });
    const said = [cardText, pick && pick.text].filter(Boolean).join(' ').match(SAYS_IT);
    ok('L1 the pit\'s card and the pick say nothing of it: no word, no rule line, no greyed man', !!cardText && !!pick && !said && pick.rules === 0 && pick.greyed === 0, said ? 'SAID: ' + said[0] : (pick ? 'in: ' + pick.inn.join(',') : 'no pick'));
    for (const n of ['TEO', 'NENO']) if (pick && pick.inn.indexOf(n) < 0) { const r = await sf.evaluate(n => { const t = [...document.querySelectorAll('#ar-pick .cell.full[data-pick]')].find(x => x.dataset.pick === n); if (!t) return null; const b = t.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; }, n); if (r) { await tap(sb.x + r.x, sb.y + r.y); await page.waitForTimeout(400); } }
    const chosen = await sf.evaluate(() => [...document.querySelectorAll('#ar-pick .mp-in .cell.full[data-pick]')].map(t => t.dataset.pick));
    const fb = await sf.evaluate(() => { const b = document.querySelector('#ar-pick .mp-fight'); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
    if (fb) await tap(sb.x + fb.x, sb.y + fb.y);
    let ff = null; for (let i = 0; i < 90 && !ff; i++) { await page.waitForTimeout(500); const h = await page.$('#fightFrame'); if (h) { const x = await h.contentFrame(); if (x && await x.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) ff = x; } }
    if (ff && PICS) for (let i = 0; i < 40; i++) { await page.waitForTimeout(500); if (await page.evaluate(() => { const v = document.getElementById('fdrone'); return !v || !v.isConnected || getComputedStyle(v).display === 'none' || +getComputedStyle(v).opacity < 0.05; }).catch(() => true)) break; }   /* the picture after the fight's loading reel */
    if (ff) await page.waitForTimeout(3500);
    await shot('3_the_fight_in_the_pit');
    const inPit = ff ? await ff.evaluate(() => ({ arena: !!FIGHT.S.arena, us: FIGHT.S.units.filter(u => u.side === 'you' && !u.dog).map(u => u.name), belts: FIGHT.S.units.filter(u => !u.dog && u.belt).length, vests: FIGHT.S.units.filter(u => u.vest).length,
      dogs: FIGHT.S.units.filter(u => u.dog).length, letGo: [...document.querySelectorAll('button,.btn,[role=button],div,span')].some(e => /^\s*LET GO\s*$/i.test(e.textContent || '') && e.getBoundingClientRect().width > 0 && getComputedStyle(e).display !== 'none'),
      words: (document.body.innerText || '').match(/accessor|collar|leash/i) })) : null;
    const took = await page.evaluate(() => window.__NF_ARENA || null);
    const tookBoth = !!took && JSON.stringify(took.took || []).indexOf('guard_dog') >= 0 && JSON.stringify(took.took || []).indexOf('cell_vest_scrap') >= 0;
    ok('L2 the dog man and the vest man fought in the pit with neither: no dog on a belt, no vest, no LET GO, no word; the shell\'s record names both', !!inPit && inPit.arena && ['TEO', 'NENO'].every(n => inPit.us.indexOf(n) >= 0) && inPit.belts === 0 && inPit.vests === 0 && inPit.dogs === 0 && !inPit.letGo && !inPit.words && tookBoth,
      inPit ? 'in the pit ' + inPit.us.join(',') + ' (picked ' + chosen.join(',') + ') belts ' + inPit.belts + ' vests ' + inPit.vests + ' LET GO ' + inPit.letGo + ' | took ' + JSON.stringify(took && took.took) : 'no fight');
    /* won, the spoils left, home */
    if (ff) {
      await ff.evaluate(() => { if (!FIGHT.S.over) { FIGHT.S.units.forEach(u => { if (u.side === 'them') u.dead = true; }); FIGHT.S.over = true; FIGHT.S.result = 'won'; showOver('won'); } }).catch(() => {});
      for (let i = 0; i < 40; i++) { await page.waitForTimeout(500); if (await page.evaluate(() => !!(window.SPOILS && SPOILS.frame && SPOILS.frame.contentWindow && SPOILS.frame.contentWindow.BohemiaSpoilsScreen)).catch(() => false)) break; }
      await page.waitForTimeout(1200); await page.evaluate(() => { try { spoilsLeave(); } catch (e) {} });
      let back = null; for (let i = 0; i < 40 && !back; i++) { await page.waitForTimeout(500); back = await fr.evaluate(() => window.__ARENA_LAST || null).catch(() => null); }
      await page.waitForTimeout(3000);
    }
    await shot('4_home_in_the_mob_town');
    const after = await wearing();
    const same = JSON.stringify(before) === JSON.stringify(after) && Object.keys(before).some(k => /TEO:belt/.test(k)) && Object.keys(before).some(k => /NENO:acc/.test(k));
    ok('L3 back in the Mob\'s town: every accessory is on its man again, untouched, in every saved file', same, 'before ' + JSON.stringify(before) + ' | after ' + JSON.stringify(after));
    /* every other fight as before: off the town on the road, the same company */
    const rf = await drive.roadFightOffTheTown(d, null, 90000).catch(() => null);
    if (rf && PICS) for (let i = 0; i < 40; i++) { await page.waitForTimeout(500); if (await page.evaluate(() => { const v = document.getElementById('fdrone'); return !v || !v.isConnected || getComputedStyle(v).display === 'none' || +getComputedStyle(v).opacity < 0.05; }).catch(() => true)) break; }
    if (rf) await page.waitForTimeout(3000);
    await shot('5_a_road_fight');
    const road = rf ? await rf.evaluate(() => ({ arena: !!FIGHT.S.arena, belts: FIGHT.S.units.filter(u => u.side === 'you' && !u.dog && u.belt).map(u => u.name), vests: FIGHT.S.units.filter(u => u.side === 'you' && u.vest).map(u => u.name) })) : null;
    ok('L4 a road fight afterwards: the dog is on TEO\'s belt and the vest on NENO (every other fight as before)', !!road && !road.arena && road.belts.indexOf('TEO') >= 0 && road.vests.indexOf('NENO') >= 0, JSON.stringify(road));
  } catch (e) { errs.push('THE LEG THREW: ' + String(e).slice(0, 200)); }
  ok('LZ nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
  await d.close();
  console.log('ARENA FIGHTS TAKE NO ACCESSORIES: ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
