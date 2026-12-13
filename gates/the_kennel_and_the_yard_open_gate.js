#!/usr/bin/env node
/* ============================================================================
   THE KENNEL AND THE YARD OPEN (WORLD 26, 12/5/26; ask rows 871, 872, 873, EYES FIVE's 3(a) to 3(d); VAMILY rules 499(h) Battle
   Brothers first, 503(c) each shop worth the trip, 495 the fix at the root, 512 nothing past the budgets).
   871: the kennel and the yard were drawn (COOK EIGHT 12/4zzk) and could not be opened, and the kennel sold no dog. Now a town opens the
        kennel ('dogs') or the yard ('train') where it has the shop and its picture draws the door (town_mix.json stations.pictured); the
        kennel sells Battle Brothers' war dog every delivery at 0.75 (slices/bohemia_dog_stall.js kennel); the yard is Battle Brothers'
        training hall, one lesson (WORLD 29 12/6, rule 546) priced by level (slices/bohemia_town_yard.js, records/target/bb/training_hall.json), paid out by the
        crew screen's after-fight count (engine/bohemia_home.js trained).
   872: a shut shop wore its front lit (the cross, the scissors and the pole, the glass), and the hall's pistol read as a gun shop. Now a
        shut shop's front comes off at the source (tools/bohemia_world26_the_dead_signs.py: COOK's own render of the building before the
        fronts, kept as patches; the screen's deadSigns), and the hall's plate shows its men standing in a row (menSign).
   873: the sick town said 'they boarded up the clinic' where the clinic was open, and an open clinic was drawn planked. Now the line is
        said for the town it is (settlement_traits.json says.any / any_no_clinic) and an open clinic is never planked.
     STATIC (node)
     S1 THE DOORS ARE THE PICTURES': stations.pictured names exactly the towns whose pictures draw a 'dogs' or 'train' box, in every
        shape; over 500 games every pictured door opens in every game its town rolled the shop (COOK NINE 12/5), and the shops' roll is byte for byte what it is without the pictured stations
     S2 THE KENNEL IS BATTLE BROTHERS': the kennel row R 0 at 0.75; the three kennel towns are small or medium places (Battle Brothers'
        size for a kennel); a kennel town's every delivery has its dog at the kennel, a town with none has none there
     S3 THE YARD IS BATTLE BROTHERS': RE-AIMED by WORLD 29 12/6 (VAMILY rule 546(b), Paolo: 'just 5 fights... That's the only option
        you get'): ONE lesson, Rigorous Schooling's +20% for the next 5; the course 253 crowns at level 1 and 1106 at level 10 (the wiki),
        the drill 0.952 of it, the price at the town's 1.0 within a battery; one lesson at a time; the crew screen's count pays it out
     S4 THE SICK TOWN AGREES: the open-clinic line never says boarded, the no-clinic line exists and never says there is no doctor (SAY LESS ONE 12/13); the screen asks
        which; no planks on an open clinic
     S5 THE DEAD SIGNS: every town picture with a shut-able shop has its patches, every atlas on disk (the tool's check); the hall's sign
        is its men
     ON THE PAGE (the town screen alone, a phone upright)
     A1 THE KENNEL: Anarchists' kennel opens on a real finger, its keeper speaks, the war dog on its counter at 0.75; two taps buy it
     A2 THE YARD: the Remnants' yard opens on a real finger with a company of three; RE-AIMED by WORLD 29 12/6 (VAMILY rule 546: one
        lesson, by the man): a tap on RAUL (level 4) puts THE LONG DRILL under him at the price the module says; a tap on it pays and the
        lesson is kept (1.2, 5 fights); his row is off while it runs; the count pays +20%
     A3 THE SHUT SHOP GOES DARK: Anarchists with its clinic and barber shut: their patches drawn, and on the glass the clinic's front is
        no longer the lit green (PLANTED: window.__DEAD_SIGNS_LIT puts it back and the green reads)
     A4 THE SICK TOWN: sick with its clinic shut, nobody says there is no doctor (SAY LESS ONE 12/13); sick with it open, the bar never says boarded
     A5 THE HALL'S SIGN: the post's plate is its men ('men'), painted (many colours on the glass)
     ON THE DEMO (a phone upright, the stranger's game, fog on)
     B1 the map hands Anarchists, Homeless and Trades the kennel and Caravans and the Remnants the yard; walked into through the map's own
        door, each town's screen opens it; his map's held finger names it (KENNEL, YARD)
     B2 nothing threw (every page)
   node gates/the_kennel_and_the_yard_open_gate.js [static]
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 500) + ']' : '')); };
const J = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8')), rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
const TM = require(path.join(ROOT, 'engine', 'bohemia_town_mix.js')), SO = require(path.join(ROOT, 'engine', 'bohemia_shelf_odds.js'));
const HOME = require(path.join(ROOT, 'engine', 'bohemia_home.js')), WS = require(path.join(ROOT, 'engine', 'bohemia_world_seed.js'));
const F = J('records/target/bb/town_mix.json'), H = J('records/target/bb/hounds.json'), Y = J('records/target/bb/training_hall.json');
const G = J('slices/settlement_ground_towns/settlement_ground.json').towns;
const TIERS = { Anarchists: 'town', Blues: 'town', Caravans: 'fortress', Cartel: 'fortress', Church: 'town', Colorful: 'camp', Homeless: 'camp', Mob: 'fortress', Network: 'fortress', Reds: 'town', Remnants: 'fortress', Trades: 'camp', Volunteers: 'camp' };
const PLACES = Object.keys(TIERS).map(name => ({ name, tier: TIERS[name] }));

function statics() {
  console.log('\n-- static --');
  /* S1 */
  const P = F.stations && F.stations.pictured, drawn = { dogs: [], train: [] };
  for (const n in G) for (const k of ['dogs', 'train']) if (['wide', 'tall', 'tall_left', 'tall_right'].every(sh => G[n][sh] && G[n][sh].boxes && G[n][sh].boxes[k])) drawn[k].push(n);
  const same = k => P && P[k] && JSON.stringify(P[k].towns.slice().sort()) === JSON.stringify(drawn[k].slice().sort());
  const noPic = JSON.parse(JSON.stringify(F)); delete noPic.stations.pictured;
  /* (COOK NINE 12/5, re-aimed to the rule pictured() itself keeps: a pictured door opens in every game the town ROLLED the shop, and
     only then. Measured 12/5: the Network, its yard drawn from 12/5u, rolls a training hall in 194 games of 500 (39%), so 'opens in all
     500' was true only of the towns that always roll it; the count of drawn yards follows the pictures: Caravans, Cartel, Mob,
     Network, Remnants) */
  let moved = 0, opened = { dogs: {}, train: {} }, rolled = { dogs: {}, train: {} }; const games = 500;
  for (let g = 0; g < games; g++) { const a = TM.roll(F, PLACES, 'K' + g), b = TM.roll(noPic, PLACES, 'K' + g);
    for (const n in a) { const ao = a[n].open.filter(k => k !== 'dogs' && k !== 'train');
      if (ao.join() !== b[n].open.join() || a[n].bb.join() !== b[n].bb.join()) moved++;
      for (const k of ['dogs', 'train']) { if (a[n].open.indexOf(k) >= 0) opened[k][n] = (opened[k][n] | 0) + 1;
        if (P && P[k] && a[n].shops && a[n].shops[P[k].shop]) rolled[k][n] = (rolled[k][n] | 0) + 1; } } }
  const allOpen = k => drawn[k].every(n => rolled[k][n] > 0 && opened[k][n] === rolled[k][n]) && Object.keys(opened[k]).every(n => drawn[k].indexOf(n) >= 0);
  ok('S1 the doors are the pictures\': kennels drawn at ' + drawn.dogs.join(', ') + ' (listed ' + same('dogs') + '), yards at ' + drawn.train.join(', ') + ' (listed ' + same('train') + '); over ' + games +
     ' games every pictured door opens in every game its town rolled the shop (' + JSON.stringify(opened) + ' of ' + JSON.stringify(rolled) + '), nowhere else; the shops\' roll moved in ' + moved + ' places',
     same('dogs') && same('train') && allOpen('dogs') && allOpen('train') && moved === 0 && drawn.dogs.length === 3 && drawn.train.length === 5);
  /* S2 */
  const K = H.shops.value.kennel, sizes = P.dogs.towns.map(n => F.size_of_tier[TIERS[n]]);
  let kennelEvery = 0, noneElse = 0; const R = WS.rng(7);
  for (let i = 0; i < 300; i++) { const a = SO.dogs({ name: 'Trades', mixFor: 'Trades', shops: ['dogs'], posts: [] }, H, R), b = SO.dogs({ name: 'Reds', mixFor: 'Reds', shops: ['bar'], posts: [] }, H, R);
    if (a.filter(x => x.at === 'kennel').length === 1 && a[0].P === 0.75) kennelEvery++; if (!b.length) noneElse++; }
  ok('S2 the kennel is Battle Brothers\': R ' + K.R + ' at ' + K.P + ', its towns ' + P.dogs.towns.map((n, i) => n + ' ' + sizes[i]).join(', ') + '; a kennel town\'s dog every delivery ' + kennelEvery + '/300, none at a town without ' + noneElse + '/300',
     K.R === 0 && K.P === 0.75 && sizes.every(s => s === 'small' || s === 'medium') && kennelEvery === 300 && noneElse === 300);
  /* S3 */
  const L = id => Y.lessons.filter(l => l.id === id)[0], c = Y.course_crowns;
  /* RE-AIMED by WORLD 29 12/6 (VAMILY rule 546(b)): the yard's one lesson is Rigorous Schooling, +20% for the next 5; the one-fight and
     three-fight lessons are gone (Paolo 12/6: 'I don't want 1 fight. I don't want 3 fights, just 5 fights') */
  const lessonsOk = Y.lessons.length === 1 && !!L('drill') && L('drill').mult === 1.2 && L('drill').fights === 5 && !L('bout') && !L('course');
  const yard = rd('slices/bohemia_town_yard.js'); global.window = undefined;
  const sandbox = { fetch: () => ({ then: () => ({ then: () => ({ catch: () => {} }) }) }) }; const fn = new Function('window', 'fetch', yard + '; return window.BohemiaTownYard;');
  const w0 = {}; fn(w0, sandbox.fetch); const YD = w0.BohemiaTownYard;
  /* the module's own price, fed the file (the module reads it with fetch on the page) */
  const priceOf = (id, lv, m) => Math.max(1, Math.round((c.l1 + (c.l10 - c.l1) / 9 * (lv - 1)) * L(id).of_course * m / Y.crowns_per_battery));
  const p1 = priceOf('drill', 1, 1), p10 = priceOf('drill', 10, 1);
  const srcPrice = /crowns\(level\) \* \(\+L\.of_course \|\| 1\) \* \(mult > 0 \? mult : 1\) \/ \(\(Y && Y\.crowns_per_battery\) \|\| 10\)/.test(yard);
  let st = HOME.train({}, 'RAUL', 3, { mult: 1.2, fights: 5 }), again = HOME.train(st, 'RAUL', 3, { mult: 1.2, fights: 5 }), paid = HOME.trained(st, 'RAUL', 100);
  ok('S3 the yard is Battle Brothers\' training hall: the lessons ' + Y.lessons.map(l => l.name + ' +' + Math.round((l.mult - 1) * 100) + '% ' + l.fights).join(', ') + '; the course ' + c.l1 + ' crowns at level 1 and ' + c.l10 + ' at level 10, the drill ' + p1 + ' and ' + p10 + ' batteries (' + p1 + ', ' + p10 +
     '), the module\'s sum (' + srcPrice + '); kept ' + JSON.stringify(st && st.RAUL) + ', a second refused (' + (again === null) + '), the count pays ' + paid.xp,
     lessonsOk && c.l1 === 253 && c.l10 === 1106 && p1 === 24 && p10 === 105 && srcPrice && !!YD && st.RAUL.mult === 1.2 && again === null && paid.xp === 120 && paid.store.RAUL.left === 4);
  /* S4 */
  const T = J('records/target/settlement_traits.json'), sick = (T.traits || []).filter(t => t.id === 'sickness')[0], scr = rd('slices/BOHEMIA_SETTLEMENT_SCREEN.html');
  const pick = /var noDoc = !\(VAR && VAR\.boxes && VAR\.boxes\.clinic && ORDER\.indexOf\('clinic'\) >= 0\);/.test(scr) && /\(noDoc && t\.says\.any_no_clinic\) \|\| t\.says\.any/.test(scr);
  const planks = /t\.look === 'boarded' && VAR\.boxes\.clinic\) drawPlanks/.test(scr);
  ok('S4 the sick town agrees: open "' + sick.says.any + '" | none "' + sick.says.any_no_clinic + '"; the screen asks which (' + pick + '); an open clinic planked (' + planks + ')',
     !/board/i.test(sick.says.any) && !/doctor|doc\b/i.test(sick.says.any_no_clinic) && pick && !planks);   /* RE-AIMED 12/13 (SAY LESS ONE; his vote 12/13, ask row 1154: 'tells me a service isnt there... Wtf'): a town with no clinic never says it has no doctor; it is simply not there */
  /* S5 */
  let chk = 1, said = ''; try { said = cp.execFileSync('python3', [path.join(ROOT, 'tools', 'bohemia_world26_the_dead_signs.py'), 'check'], { stdio: 'pipe' }).toString(); chk = 0; } catch (e) { said = String(e.stdout || e); }
  const DL = J('slices/settlement_ground_towns/dead_signs/dead_signs.json').pictures, pics = [];
  for (const n in G) for (const sh of ['wide', 'tall', 'tall_left', 'tall_right']) { const cc = G[n][sh]; if (cc) [cc.src, cc.night_src].forEach(s => { if (s && pics.indexOf(s) < 0) pics.push(s); }); }
  const covered = pics.filter(s => DL[s]).length, hallMen = /if\(k === 'hall'\)\{   \/\* in the gap the men's line leaves/.test(scr) && !/var DOOR_SIGNS/.test(scr);   /* RE-AIMED 12/13 (TOWN THREE, rule 634): the hall's plate is dead; the hall is its men round a burn barrel, never a gun */
  ok('S5 the dead signs: ' + said.trim() + '; ' + covered + ' of ' + pics.length + ' town pictures carry their shut shops\' patches; the hall\'s sign is its men (' + hallMen + ')',
     chk === 0 && covered >= pics.length - 8 && covered === Object.keys(DL).length && hallMen);
}

function serve() {
  const types = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.css': 'text/css', '.svg': 'image/svg+xml' };
  const srv = http.createServer((q, s) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    fs.readFile(f, (e, b) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); s.end(b); }); });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}

async function townPage() {
  console.log('\n-- the town screen, a phone upright --');
  const srv = await serve(), PORT = srv.address().port;
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const errs = [];
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push('town: ' + e.message));
    await p.addInitScript(() => { try { if (!sessionStorage.getItem('__w')) { sessionStorage.setItem('__w', 1); localStorage.clear();
      localStorage.setItem('bohemia.company.v1', JSON.stringify([{ name: 'YOU', look: 'cast_apron', main: true, gear: {}, stats: { hp: 60 } }, { name: 'RAUL', look: 'cast_shortcoat', gear: {}, stats: { hp: 55 } }, { name: 'DESI', look: 'cast_skirt', gear: {}, stats: { hp: 50 } }]));
      localStorage.setItem('bohemia.climb.v1', JSON.stringify({ YOU: { level: 2 }, RAUL: { level: 4 }, DESI: { level: 1 } })); } } catch (e) {} });
    await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
    await p.addScriptTag({ url: '/engine/bohemia_home.js' });   /* the one trainer: in the game it is the map's, this page's parent */
    await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.BohemiaDogStall && BohemiaDogStall.ready() && window.BohemiaTownYard && BohemiaTownYard.ready(), null, { timeout: 30000 });
    const open = async (pl, traits, cash) => { await p.evaluate(([pl, tr, c]) => BohemiaSettlement.open({ place: pl, traits: tr || [], batteries: c || 400 }), [pl, traits, cash]); await p.waitForTimeout(2500); };
    const finger = async k => { const w = await p.evaluate(k => BohemiaSettlement.where(k), k); if (!w) return null; await p.waitForTimeout(300); const w2 = await p.evaluate(k => BohemiaSettlement.where(k), k); await p.touchscreen.tap(w2.x, w2.y); await p.waitForTimeout(900); return p.evaluate(() => BohemiaSettlement.state.open); };
    const say = () => p.evaluate(() => { const e = document.querySelector('#sbody .say p'); return e ? e.textContent : ''; });
    /* A1 THE KENNEL */
    const AN = { tier: 'town', name: 'Anarchists', mixFor: 'Anarchists', mix: ['bar', 'dogs'], shops: ['bar', 'dogs'], posts: [] };
    await open(AN);
    /* RE-AIMED by DOGS THREE 12/12 (VAMILY rule 630): the kennel is THE SHOP; its dog is a tile on THEIR SHELF, bought with the shop's double tap */
    const k1 = await finger('dogs'), kn = await p.evaluate(() => ({ dogs: window.__THE_DOG_FOR_SALE ? __THE_DOG_FOR_SALE({}).dogs : [] })), kl = await say();
    const bt = '#shelfgrid .slot.full', before = await p.evaluate(() => BohemiaSettlement._bats());
    const coKeys = ['bohemia.company.v1', 'bohemia.company.line.v1', 'bohemia.climb.v1', 'bohemia.formation.v1'], co0 = await p.evaluate(K => K.map(k => localStorage.getItem(k)), coKeys);
    if (await p.$(bt)) { await p.evaluate(s => document.querySelector(s).scrollIntoView({ block: 'center' }), bt); await p.tap(bt); await p.waitForTimeout(120); await p.tap(bt); await p.waitForTimeout(500); }
    const kb = await p.evaluate(() => ({ b: window.__DOG_BOUGHT || null, bats: BohemiaSettlement._bats(), head: (document.getElementById('shelfgrid') || {}).children ? [...document.getElementById('shelfgrid').querySelectorAll('.slot.full')].length + ' left on the shelf' : '', door: !!document.getElementById('crewdoor') }));
    /* RE-AIMED by UI NINE 12/6 (VAMILY rule 519(a)): the buy opens the crew screen on the man who has the dog (the one crew door, over
       this page); he shuts it with its DONE, as he would, before the next shop */
    if (kb.door) { try { const R = p.frameLocator('#crewdoor iframe'); await R.locator('#done').click({ timeout: 15000 }); } catch (e) {} for (let i = 0; i < 40 && await p.evaluate(() => !!document.getElementById('crewdoor')); i++) await p.waitForTimeout(100);
      /* this bare page has no game behind it, so the crew screen stood on its placeholder twelve and kept them as the company; the
         company files go back as they were before the buy, so the next shop reads this gate's own three */
      await p.evaluate(([K, V]) => K.forEach((k, i) => { if (V[i] == null) localStorage.removeItem(k); else localStorage.setItem(k, V[i]); }), [coKeys, co0]); }
    const listP = kn && kn.dogs[0] ? kn.dogs[0].price : null, want = H.dogs[0].price.crowns * 0.75;
    ok('A1 THE KENNEL: a finger on it opens "' + k1 + '", ' + (kn ? kn.dogs.length : 0) + ' war dog at ' + listP + ' batteries (0.75 of its ' + Math.round(H.dogs[0].price.crowns / 10) + ', the town\'s own on top), the keeper: "' + kl.slice(0, 70) + '"; two taps: ' + before + ' -> ' + kb.bats + ', "' + kb.head + '"',
       k1 === 'dogs' && kn && kn.dogs.length === 1 && listP >= Math.round(want / 10 * 0.95) && listP <= Math.round(want / 10 * 1.2) && kb.b && kb.b.at === 'kennel' && before - kb.bats === kb.b.price && /^0 left/.test(kb.head) && !kb.door);   /* RE-AIMED by DOGS THREE 12/12 (VAMILY rule 630): bought like any item through the shop (onto the man the compare shows, or the stash), the shelf one lighter, no crew screen jumping open */
    /* A2 THE YARD */
    const RE = { tier: 'fortress', name: 'Remnants', mixFor: 'Remnants', mix: ['smith', 'armourer', 'bar', 'train'], shops: ['armourer', 'bar', 'smith', 'training'], posts: [] };
    await open(RE, [], 500);
    const y1 = await finger('train'); await p.waitForTimeout(1500);
    if (await p.evaluate(() => BohemiaSettlement.state.open) === 'train') await p.evaluate(() => BohemiaSettlement.open && 0);
    const yh = await p.evaluate(() => window.__TOWN_YARD || null), man = '#yard-pick .cell[data-pick="RAUL"]';   /* WORLD 29 12/6: the man's cell in the one picker (rule 547) */
    const modP = await p.evaluate(m => BohemiaTownYard.price('drill', 4, m), yh ? yh.mult : 1), row = yh && yh.men.filter(m => m.name === 'RAUL')[0];
    const yb = await p.evaluate(() => BohemiaSettlement._bats());
    /* RE-AIMED by WORLD 29 12/6 (rule 546(c), rule 547(b)): the man first, through the one picker, then the one lesson's button */
    const drillRow = '#yard-pick .mp-go button.mp-fight[data-pay="RAUL"]';
    if (await p.$(man)) { await p.tap(man); await p.waitForTimeout(400); if (await p.$(drillRow)) await p.tap(drillRow); await p.waitForTimeout(500); }
    const ya = await p.evaluate(() => ({ t: window.__YARD_TRAINED || null, store: JSON.parse(localStorage.getItem('bohemia.home.trained.v1') || '{}'), bats: BohemiaSettlement._bats(), said: (document.querySelector('#sbody .say p') || {}).textContent, off: (() => { const c = document.querySelector('#yard-pick .cell[data-pick="RAUL"]'); if (c) c.click(); const b = document.querySelector('#yard-pick .mp-go button.mp-fight'); return !!(b && b.disabled && /DRILLING/.test(b.textContent)); })() }));   /* his drill runs: picked again, the button says so and pays nothing */
    const pays = await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('bohemia.home.trained.v1')); return BohemiaHome.trained(s, 'RAUL', 100).xp; });
    ok('A2 THE YARD: a finger on it opens "' + y1 + '", ' + (yh ? yh.men.length : 0) + ' men; THE LONG DRILL for RAUL (level ' + (row && row.level) + ') ' + (row && row.price) + ' batteries (the module: ' + modP + '); two taps: ' + yb + ' -> ' + ya.bats + ', kept ' + JSON.stringify(ya.store.RAUL) + ', "' + ya.said + '", his row off (' + ya.off + '); his next fight 100 -> ' + pays,
       y1 === 'train' && yh && yh.men.length === 3 && row && row.level === 4 && row.price === modP && ya.t && yb - ya.bats === row.price && ya.store.RAUL && ya.store.RAUL.mult === 1.2 && ya.store.RAUL.left === 5 && ya.off && pays === 120);
    /* A3 THE SHUT SHOP GOES DARK */
    const AN2 = { tier: 'town', name: 'Anarchists', mixFor: 'Anarchists', mix: ['bar', 'dogs'], shops: ['bar', 'dogs'], posts: [] };
    const green = async () => p.evaluate(() => { const d = window.__DEAD_SIGNS_DRAWN && window.__DEAD_SIGNS_DRAWN.clinic; const L = window.__DEAD_LIST_CLINIC; if (!L) return null;
      const v = BohemiaSettlement._view(), c = document.getElementById('cv'), x = c.getContext('2d'), cr = c.getBoundingClientRect(), dpr = c.width / c.clientWidth, sc = document.getElementById('scene').getBoundingClientRect();
      let best = 0, n = 0; L.forEach(r => { const x0 = Math.round((sc.left - cr.left + v.ox + r[4] * v.s) * dpr), y0 = Math.round((sc.top - cr.top + v.oy + r[5] * v.s) * dpr), w = Math.max(1, Math.round(r[2] * v.s * dpr)), h = Math.max(1, Math.round(r[3] * v.s * dpr));
        if (x0 < 0 || y0 < 0 || x0 + w > c.width || y0 + h > c.height) return; const D = x.getImageData(x0, y0, w, h).data; let g = 0, m = 0; for (let i = 0; i < D.length; i += 4) { m++; if (D[i + 1] > D[i] + 30 && D[i + 1] > D[i + 2] + 15 && D[i + 1] > 80) g++; }   /* the pharmacy green, lit or by day */
        n += m; if (m > 40) best = Math.max(best, g / m); });   /* the piece of the front that is most lit green: the cross */
      return { green: best, n, drawn: !!d }; });
    await open(AN2);
    await p.evaluate(() => { const c = BohemiaSettlement.state; });
    await p.evaluate(async () => { const j = await (await fetch('settlement_ground_towns/dead_signs/dead_signs.json')).json(); const src = BohemiaSettlement.drawnSrc(); const e = j.pictures[src]; window.__DEAD_LIST_CLINIC = e && e.shops.clinic ? e.shops.clinic : null; });
    await p.waitForTimeout(800);
    const dark = await green();
    await p.evaluate(() => { window.__DEAD_SIGNS_LIT = true; }); await p.waitForTimeout(600);
    const lit = await green();
    await p.evaluate(() => { window.__DEAD_SIGNS_LIT = false; });
    const drawnNow = await p.evaluate(() => Object.keys(window.__DEAD_SIGNS_DRAWN || {}).sort().join(','));
    ok('A3 THE SHUT SHOP GOES DARK: Anarchists with its clinic, barber, smith and armourer shut, their fronts taken off (' + drawnNow + '); the clinic\'s front on the glass, its most lit piece ' + (dark ? (dark.green * 100).toFixed(1) : '?') + '% lit green (' + (dark ? dark.n : 0) + ' px read); PLANTED (the fronts left on): ' + (lit ? (lit.green * 100).toFixed(1) : '?') + '%',
       dark && lit && dark.drawn && /clinic/.test(drawnNow) && /barber/.test(drawnNow) && dark.n > 200 && dark.green < 0.01 && lit.green > 0.03);
    /* A4 THE SICK TOWN */
    const T = J('records/target/settlement_traits.json'), sick = (T.traits || []).filter(t => t.id === 'sickness')[0];
    await open({ tier: 'town', name: 'Reds', mixFor: 'Reds', mix: ['bar'], shops: ['bar'], posts: [] }, ['sickness']);   /* the screen takes the cards by id */
    const s1 = await finger('stall').then(() => say());   /* the bar's first line is always the free news: the stall says the town's own */
    await open({ tier: 'town', name: 'Church', mixFor: 'Church', mix: ['bar', 'clinic'], shops: ['bar', 'clinic'], posts: [] }, ['sickness']);
    const s2 = await finger('stall').then(() => say());
    ok('A4 THE SICK TOWN (re-aimed 12/13, SAY LESS ONE): with no clinic the stall never says there is no doctor: "' + s1 + '" | an open clinic, the stall: "' + s2 + '"', /cough/i.test(s1) && !/doctor/i.test(s1) && !/board/i.test(s2) && /cough/i.test(s2));
    /* A5 THE HALL'S SIGN */
    await open({ tier: 'town', name: 'Reds', mixFor: 'Reds', mix: ['bar'], shops: ['bar'], posts: [] });
    await p.evaluate(() => BohemiaSettlement.where('hall')); await p.waitForTimeout(1500);
    /* RE-AIMED 12/13 (TOWN THREE, VAMILY rule 634: 'never a dark panel with a word, a sign on a stick, or a silhouette icon'): the hall's
       plate of three silhouettes is dead; the hall is its men standing round a burn barrel, one wearing his ask on cardboard. Never a gun. */
    const sg = await p.evaluate(() => { const S = BohemiaSettlement, sp = S.spots().hall; return { plates: S.signs().length, art: sp ? sp.art : null, drawn: !!(sp && sp.drawn), board: sp ? sp.board : null }; });
    ok('A5 THE HALL IS ITS MEN: no plate (' + sg.plates + '), the men round a burn barrel (' + JSON.stringify(sg.art) + ', drawn ' + sg.drawn + '), the front man\'s cardboard says ' + sg.board + ', never a gun',
      sg.plates === 0 && sg.drawn && !!sg.art && sg.art.join(',').indexOf('light_oil_drum') >= 0 && !!sg.board && !/gun|pistol|rifle/i.test(sg.art.join(',')));
    await p.screenshot({ path: require(path.join(ROOT, 'tools', 'bohemia_proof_shot.js')).proofShot(path.join(ROOT, 'slices/vote/WORLD26_THE_KENNEL_AND_THE_YARD_OPEN_12_5.png')) }).catch(() => {});
  } finally { await b.close(); srv.close(); }
  return errs;
}

async function demo() {
  const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  console.log('\n-- the demo upright, the stranger\'s game --');
  const d = await open({ profile: 'phone_portrait', fog: true });
  const fr = d.fr, pg = d.page, errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    for (let i = 0; i < 240; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!window.TOWN_MIX && !!TOWN_MIX.data && typeof ctBases === 'function' && !!ctBases() && !!townMixAll())) break; await pg.waitForTimeout(500); }
    const walk = await fr.evaluate(async () => {
      const A = townMixAll(), sl = ms => new Promise(r => setTimeout(r, ms)), out = [];
      for (const [nm, k] of [['Anarchists', 'dogs'], ['Trades', 'dogs'], ['Remnants', 'train']]) { const b = ctBases()[nm]; if (!b || !A[nm]) { out.push({ nm, k, missing: true }); continue; }
        try { loopClose(); } catch (e) {} loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) }); const W = LOOP.frame.contentWindow;
        for (let i = 0; i < 80; i++) { await sl(250); if (W.__TOWN_MIX_HERE && W.__TOWN_MIX_HERE.place === nm) break; }
        await sl(1500); const M = W.__TOWN_MIX_HERE || {}, w = W.BohemiaSettlement.where(k);
        loopClose(); await sl(300);
        BohemiaHisMap.menu([b.x | 0, b.y | 0], 200, 300, nm); const m = document.getElementById('hismapmenu'), held = m ? m.textContent : ''; BohemiaHisMap.close();
        out.push({ nm, k, open: (A[nm].open || []).join(','), order: (M.order || []).join(','), door: !!w, held: held.slice(0, 160) }); }
      return out; });
    ok('B1 the stranger\'s valley: ' + walk.map(x => x.nm + ' rolls ' + x.open + ', its screen ' + x.order + ', a door (' + x.door + '), his map: "' + x.held + '"').join(' | '),
       walk.length === 3 && walk.every(x => !x.missing && x.open.split(',').indexOf(x.k) >= 0 && x.order.split(',').indexOf(x.k) >= 0 && x.door && (x.k === 'dogs' ? /KENNEL/.test(x.held) : /YARD/.test(x.held))));
  } finally { try { await d.close(); } catch (e) {} }
  return errs;
}

(async () => {
  statics();
  if (process.argv[2] !== 'static') {
    const e1 = await townPage(), e2 = process.argv[2] === 'town' ? [] : await demo();   /* 'town': the town screen's legs only */
    ok('B2 nothing threw (the town screen, the demo)', !e1.length && !e2.length, e1.concat(e2).slice(0, 3).join(' | '));
  }
  console.log('\nTHE KENNEL AND THE YARD OPEN: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('  FAIL threw: ' + (e && e.stack || e)); process.exit(1); });
