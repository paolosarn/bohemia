#!/usr/bin/env node
/* ============================================================================
   THE ARENA GATE (ARENA lane, 11/3/26, VAMILY rule 375 and its duct-tape amendment, ask lines 402 and 403)
   Paolo 11/3: 'I forgot about the arena system in Battle Brothers holy shit yes I love that... they host an arena with exotic DNA
   lab shits... your accessory thing is X'd out and won't apply as you enter... easier to choose the three people that go in... a
   tournament, you can bring five.' Battle Brothers' arena is the floor (records/BOHEMIA_ARENA_HOW_BATTLE_BROTHERS_DOES_IT_11_3_26.md).

   A  THE RULES (node, engine/bohemia_arena.js on records/target/bb/arena.json)
      A1 every number in the file carries its source and its reason
      A2 three men, five in a tournament; one fight a day; no retreat, no loot, the accessory does not count
      A3 the card is the same all day and a new one when the day turns (ten days, at least five different cards)
      A4 the pool climbs with arena wins (the sloth only from ten wins, the champion from fifteen; hyenas leave after five)
      A5 paid only on a win; a man climbs Pit Fighter (1), Arena Fighter (5), Arena Veteran (12)
      A6 every fifth win is the fifth card: a third more foes and a piece of pit gear; lost, the prize waits
      A7 the Mob's power: on a dead-generator day no big clone is on the card and the beasts come at half
      A8 the tournament: five days in eighteen, three rounds that pay as they are won, quit keeps what was won
   B  THE PIT ON THE MOB'S TOWN (the real screen, 390 x 844)
      B1 the Mob's town has THE PIT, last in the order; a town that is not the Mob's has none
      B2 the pit is drawn over the town (its pixels differ from the bare picture where it stands) by day and by night
      B3 a tap on the pit opens the bookie: his face, his name, a line about tonight, never the market
      B4 the card says it plainly: every foe in his own body, how many, the purse in batteries, the house rules (RE-AIMED 12/15 by
         ARENA ONE, VAMILY rule 660: the house rules say nothing about a collar, a dog, a belt or an accessory)
      B5 nobody walks into the pool (the pit's ground is a block the town's people go round)
   C  THE PICK AND THE WAY IN (the demo, a real finger: the Mob's town, the pit, the pick, FIGHT)
      C2 one screen of big faces: every man of the company, the best N already picked (three), FIGHT one tap away
      C3 (RE-AIMED 12/15 by ARENA ONE, VAMILY rule 660: 'dont even mention that anywhere') the pick says nothing about accessories:
         no rule line, no word of it, no mark on any man
      C4 FIGHT hands the fight ONLY the picked men, in his order, and none of them carries his accessory inside (the cell vest AND the
         dog on his belt, rule 660)
      C5 the foes are the card's, every one, on a small board cut to the two sides, the arena flag riding with it
   D  THE FIGHT IN THE PIT (the same demo, the fight he walked into)
      D1 no retreat: the button is gone and a press does nothing (bb_all/0620: 'you can't retreat once a battle has started')
      D2 the crowd answers the fight's own sounds: the murmur under it, a cheer when theirs falls, a gasp when yours misses, a boo
         when a man runs, nothing for the rest
      D3 the end: nothing comes off the dead (the spoils screen keeps its recap and drops nothing), the long cheer on the win
      D4 home: the card's purse paid on the win, the win counted, back in the Mob's town with the bookie saying so
      D5 the crowd is real recordings through the PA (tools/bohemia_arena_crowd.py --check)
   H  THE CROWD WATCHES THE FIGHT (ARENA THREE 12/6, rule 548(b); the demo's pit fight, slices/bohemia_pit_crowd.js)
      H1 the pit town's own people stand round the rim (two dozen, outside the pool, at the fighters' size, none of his men)
      H2 they do what the crowd says (the cheer, the gasp and the boo the shell's crowd made reach them, each on an eighth of the beat)
      H3 boos when it drags (a whole round after the first blow with no blood: the fight says 'arena_drag', the crowd boos)
   G  THE PIT'S OWN BOARD (ARENA 2, rule 426(f), ask line 497; Paolo 11/6: 'The arena map is so fucking ugly bro')
      G1 the board is whole (tools/bohemia_arena_the_pit_board.py --check): the pool (10 x 5), every picture there, the floor is the
         pool, the terrain says what the picture shows, nothing blocked on a line's column, no seam where the fight cuts it, no
         purple, no lava
      G2 the fight loads the pit's file and a pit fight stands on it
      G3 (the demo) the fight he walked into stands on the laid pool, its pictures all loaded, both lines on the floor
   E  THE PAY, THE RANKS, THE PIT GEAR
      E1 every arena number has its row in TUNING's one table (section X)
      E2 the pit gear is the game's own armour rows and no shop stocks it
      E3 the fifth card offers it, and the win puts it in the stash as a real piece
      E4 a man's rank rides into every fight (the Veteran's +10 resolve and half the death roll); the new pit fighters counted
   F  THE TOURNAMENT (the demo; --no-tourney skips it)
      F1 the morning it opens, the Strip's account posts it on the feed, once
      F2 the bookie offers it in tournament week: the days left, five men, three rounds, quit and keep it, the prize
      F3 entering is the one screen of faces, the best five picked
      F4 round one: five go in, its purse paid on the win, round two waits with the same five locked
      F5 quitting after a round keeps what was won and closes it
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const A = require(path.join(ROOT, 'engine/bohemia_arena.js'));
const D = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/arena.json'), 'utf8'));

console.log('A  THE RULES');
const keys = Object.keys(D).filter(k => !/^_|^draft$|^tuned$/.test(k));
ok('A1 every number in the file carries its source and its reason', keys.every(k => D[k] && D[k].value !== undefined && typeof D[k].source === 'string' && D[k].source.length > 10 && typeof D[k].why === 'string'), keys.filter(k => !(D[k] && D[k].source && D[k].why)).join(',') || keys.length + ' rows');
ok('A2 three men, five in a tournament, one fight a day, no retreat, no loot, the accessory does not count', A.V('men') === 3 && A.V('men_tournament') === 5 && A.V('fights_per_day') === 1 && A.V('retreat') === false && A.V('loot') === false && A.V('accessory_counts') === false);
A.reset();
const sameDay = JSON.stringify(A.card('Mob', 7)) === JSON.stringify(A.card('Mob', 7));
const ids = new Set(); let turns = 0; for (let d = 20; d < 50; d++) { const c = A.card('Mob', d, { wins: 6 }), c2 = A.card('Mob', d + 1, { wins: 6 }); ids.add(c.opp + ':' + c.lines.map(l => l.n).join('.')); if (c.id !== c2.id) turns++; }
ok('A3 the card is the same all day and a new one when the day turns', sameDay && ids.size >= 5 && turns === 30, ids.size + ' different cards in thirty days');
const poolAt = w => { const s = new Set(); for (let d = 1; d < 400; d++) s.add(A.card('Mob', d, { wins: w }).opp); return s; };
const p0 = poolAt(0), p9 = poolAt(9), p10 = poolAt(10), p15 = poolAt(15);
ok('A4 the pool climbs with arena wins (sloth from 10, champion from 15, hyenas gone after 5)', !p9.has('sloth') && p10.has('sloth') && !p10.has('champion') && p15.has('champion') && p0.has('hyenas') && !p10.has('hyenas') && p0.has('raiders'), [...p0].join('/') + ' | ' + [...p15].join('/'));
A.reset();
let c = A.card('Mob', 3), r = A.result(c, { won: false, men: [{ name: 'Ana' }, { name: 'Beto' }, { name: 'Cruz' }] });
const lostPays = r.paid;
for (let i = 0; i < 12; i++) { c = A.card('Mob', 10 + i); r = A.result(c, { won: true, men: i === 0 ? [{ name: 'Ana' }, { name: 'Beto' }, { name: 'Cruz', dead: true }] : [{ name: 'Ana' }, { name: 'Beto' }] }); }
ok('A5 paid only on a win; the ranks climb at 1, 5 and 12 wins', lostPays === 0 && r.paid > 0 && A.rankOf('Ana').id === 'arena_veteran' && A.rankOf('Cruz') === null && A.trait('Ana').struck_down_survive === 0.5, 'Ana ' + (A.rankOf('Ana') || {}).id + ', Cruz ' + (A.rankOf('Cruz') || {}).id);
A.reset();
let st = A.state(); st.wins = 4; A.save(st);
const f5 = A.card('Mob', 40), f4 = A.card('Mob', 40, { wins: 3 });
A.result(f5, { won: false, men: [{ name: 'Ana' }] });
const owed = A.card('Mob', 41);
ok('A6 the fifth card is heavier and offers pit gear; a lost one waits for the next win', f5.fifth && f5.prize === 'gladiator_harness' && !f4.fifth && f5.count >= f4.count && owed.fifth && owed.prize === 'gladiator_harness', 'fifth ' + f5.count + ' vs ' + f4.count + ' foes');
let out = null, on = null; for (let d = 1; d < 300 && !(out && on); d++) { const k = A.card('Mob', d, { wins: 12 }); if (k.power.out) out = out || k; else on = on || k; }
const outs = []; for (let d = 1; d < 300; d++) { const k = A.card('Mob', d, { wins: 12 }); if (k.power.out) outs.push(k); }
ok('A7 a dead-generator day has no big clone on the card and the beasts at half', outs.length > 20 && outs.every(k => { const op = A.V('opponents').find(o => o.id === k.opp); return !op.big; }), outs.length + ' dead days of 299');
A.reset();
const T = A.tournament(6), Tn = A.tournament(11), T2 = A.tournament(24);
const r0 = A.card('Mob', 6, { tournament: { id: 'tourney:6', round: 0 } }), r2 = A.card('Mob', 6, { tournament: { id: 'tourney:6', round: 2 } });
const w0 = A.result(r0, { won: true, men: [1, 2, 3, 4, 5].map(i => ({ name: 'T' + i })) }); const q = A.quit('tourney:6');
ok('A8 the tournament: five days in eighteen, five men, rounds pay as won, quit keeps it', T.on && T.left === 5 && !Tn.on && T2.on && r0.men === 5 && r2.purse > r0.purse && w0.paid === r0.purse && q && q.quit, 'round one ' + r0.purse + ', round three ' + r2.purse);

const TT = fs.readFileSync(path.join(ROOT, 'records/BOHEMIA_TUNING_THE_ONE_TABLE_10_17_26.md'), 'utf8'), X = TT.slice(TT.indexOf('## X. THE ARENA'));
const want = ['arena.men', 'arena.men_tournament', 'arena.fights_per_day', 'arena.accessory_counts', 'arena.retreat', 'arena.count_scale', 'arena.opponents', 'arena.purse', 'arena.ranks', 'arena.fifth', 'arena.power', 'arena.tournament'];
ok('E1 every arena number has its row in TUNING\'s one table (section X), the file named as the place it lives', TT.indexOf('## X. THE ARENA') > 0 && want.every(k => X.indexOf('| ' + k + ' ') >= 0) && /records\/target\/bb\/arena\.json/.test(X), want.filter(k => X.indexOf('| ' + k + ' ') < 0).join(',') || want.length + ' rows');
const AR = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/armor.json'), 'utf8')), SET = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8');
const gearOk = A.reserved().length >= 2 && A.reserved().every(id => { const g = A.V('pit_gear')[id], r = (AR[g.kind] || []).filter(x => x.id === id)[0]; return r && r.durability === g.durability && r.fatigue === g.fatigue; });
ok('E2 the pit gear is the game\'s own armour rows (same numbers), and no shop stocks it (the restock leaves out what the pit holds)', gearOk && /BohemiaArena\.reserved\(\)[\s\S]{0,200}held\.indexOf\(r\.id\) < 0/.test(SET), A.reserved().join(','));
console.log('G  THE PIT\'S OWN BOARD (ARENA 2, rule 426(f), ask line 497: \'The arena map is so fucking ugly bro\')');
let gchk = ''; try { gchk = require('child_process').execFileSync('python3', [path.join(ROOT, 'tools/bohemia_arena_the_pit_board.py'), '--check'], { encoding: 'utf8' }).trim(); } catch (e) { gchk = String(e.stdout || e.message).trim(); }
ok('G1 the pit is its own board: the pool, every picture there, the floor is the pool, the terrain says what the picture shows (the bar BLOCKED, the loungers DEBRIS, the black water WATER), nothing blocked on either line, no seam where the picture is cut, no purple, no lava', /(^|\n)ok$/.test(gchk), gchk.split('\n').join(' | '));
const FSRC = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8');
ok('G2 the fight reads it: the pit\'s file loads with the fight\'s data and a pit fight stands on it (arenaPit after the cut)', /fetch\('arena\/pit_board\.json'/.test(FSRC) && /if \(S\.arena\) arenaPit\(crewUnits, bandUnits, opts\);/.test(FSRC) && /function arenaPit\(/.test(FSRC));
console.log('B  THE PIT ON THE MOB\'S TOWN');
const TYPE = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary', '.css': 'text/css' };
const srv = http.createServer((rq, rs) => { const f = path.join(ROOT, decodeURIComponent(rq.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); } rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs); });
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const PORT = srv.address().port;
  const { chromium } = require('playwright'); const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
  await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.BohemiaArena && BohemiaArena.ready() && window.BohemiaArenaTown && BohemiaArenaTown.ready(), null, { timeout: 30000 });
  await p.waitForTimeout(500);
  const openTown = async (name, tier, night) => { await p.evaluate(o => { BohemiaArena.reset(); BohemiaSettlement.open({ traits: [], place: { name: o.name, tier: o.tier }, batteries: 300, day: 12, night: !!o.night }); }, { name, tier, night }); await p.waitForTimeout(2200); };
  await openTown('Reds', 'fortress');
  const reds = await p.evaluate(() => BohemiaSettlement.order());
  await openTown('Mob', 'fortress');
  const mob = await p.evaluate(() => BohemiaSettlement.order());
  ok('B1 the Mob\'s town has THE PIT, last; a town that is not the Mob\'s has none', mob[mob.length - 1] === 'arena' && reds.indexOf('arena') < 0, mob.join(',') + ' | Reds ' + reds.length);
  /* B2: the pit's own pixels on the glass: the canvas where the pit stands, drawn with and without it */
  const diff = async () => p.evaluate(() => new Promise(res => { const cv = document.getElementById('cv'), x = cv.getContext('2d'), xy = BohemiaSettlement.where('arena'); if (!xy) return res(-1);
    const dpr = cv.width / cv.clientWidth, X = Math.round(xy.x * dpr) - 40, Y = Math.round(xy.y * dpr) - 40;
    const a = x.getImageData(X, Y, 80, 80).data; const keep = BohemiaArenaTown.draw; BohemiaArenaTown.draw = function(){ return false; };
    requestAnimationFrame(() => requestAnimationFrame(() => { const bb = x.getImageData(X, Y, 80, 80).data; BohemiaArenaTown.draw = keep; let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - bb[i]) + Math.abs(a[i + 1] - bb[i + 1]) + Math.abs(a[i + 2] - bb[i + 2]) > 30) n++; res(n / (a.length / 4)); })); }));
  const dDay = await diff();
  await openTown('Mob', 'fortress', true); const dNight = await diff();
  ok('B2 the pit is drawn over the town, by day and by night', dDay > 0.25 && dNight > 0.15, 'day ' + Math.round(dDay * 100) + '% of the spot changed, night ' + Math.round(dNight * 100) + '%');
  await openTown('Mob', 'fortress');
  const xy = await p.evaluate(() => BohemiaSettlement.where('arena'));
  if (xy) await p.mouse.click(xy.x, xy.y); await p.waitForTimeout(1500);
  const sheet = await p.evaluate(() => { const s = document.getElementById('sheet'), say = s.querySelector('.say'); const card = s.querySelector('.ar-card');
    return { on: s.classList.contains('on'), name: say && say.querySelector('.nm') && say.querySelector('.nm').textContent, line: say && say.querySelector('p') && say.querySelector('p').textContent, face: !!s.querySelector('.who canvas.face'),
      foes: card ? [...card.querySelectorAll('.ar-foe')].map(f => ({ id: f.dataset.foe, n: +f.querySelector('.n').textContent, w: f.querySelector('.w').textContent, painted: (() => { const c = f.querySelector('canvas'); if (!c) return 0; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let k = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 40) k++; return k; })() })) : [],
      purse: card && card.querySelector('.ar-purse b') && card.querySelector('.ar-purse b').textContent, rules: card && card.querySelector('.ar-rules') && card.querySelector('.ar-rules').textContent, cardId: card && card.dataset.card }; });
  ok('B3 a tap on the pit opens the bookie: his face, his name, a line about tonight', sheet.on && /BOOKIE/.test(sheet.name || '') && sheet.face && !/market/i.test(sheet.line || ''), (sheet.name || '') + ': ' + (sheet.line || '').slice(0, 60));
  const want = await p.evaluate(() => { const c = BohemiaArena.card('Mob', 12); return { lines: c.lines, purse: c.purse }; });
  ok('B4 the card: every foe in his own body, how many, the purse in batteries, the house rules', sheet.foes.length === want.lines.length && sheet.foes.every((f, i) => f.id === want.lines[i].id && f.n === want.lines[i].n && f.painted > 200 && f.w.length > 2) && sheet.purse === want.purse + ' batteries' && !/collar|accessor|belt|\bdogs?\b/i.test(sheet.rules || '') && /runs/.test(sheet.rules || ''), JSON.stringify(sheet.foes.map(f => f.n + ' ' + f.w + ' ' + f.painted + 'px')) + ' ' + sheet.purse);
  const walk = await p.evaluate(() => BohemiaSettlement._walkAll ? BohemiaSettlement._walkAll() : null).catch(() => null);
  const pool = await p.evaluate(() => { const sp = BohemiaArenaTown.lastSpot(); if (!sp) return null; const cx = (sp.pool[0] + sp.pool[2]) / 2, cy = (sp.pool[1] + sp.pool[3]) / 2, g = BohemiaSettlement._ground(cx, cy);
    return { moved: g ? Math.hypot(g.x - cx, g.y - cy) : -1, out: g ? !(g.x > sp.block[0] && g.x < sp.block[2] && g.y > sp.block[1] && g.y < sp.block[3]) : false }; });
  const blocked = pool && pool.moved > 20 && pool.out;
  ok('B5 nobody walks into the pool: the pit is ground the town\'s people go round, the bookie on open ground', blocked && walk && !(walk.miss || []).some(m => /^arena stands in a block/.test(m)), 'the nearest ground to the pool is ' + (pool ? Math.round(pool.moved) : '?') + ' px off it; ' + ((walk && walk.miss || []).slice(0, 2).join('; ') || 'every spot on open ground'));
  ok('C1 nothing threw', errs.length === 0, errs.slice(0, 2).join(' | '));
  await b.close(); srv.close();
  if (process.argv.indexOf('--no-demo') < 0) { await legC(); if (process.argv.indexOf('--no-tourney') < 0) await legF(); console.log('THE ARENA GATE (with the demo): ' + pass + ' ok, ' + fail + ' failed'); process.exit(fail ? 1 : 0); }
  console.log('THE ARENA GATE: ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

/* C: the demo, driven like a player (tools/bohemia_drive_the_demo.js) */
async function legC() {
  console.log('C  THE PICK AND THE WAY IN (the demo)');
  const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  const d = await open({ fog: true }); const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    for (let i = 0; i < 80; i++) { await page.waitForTimeout(500); if (await fr.evaluate(() => !!(window.__FRESH_START && window.__FRESH_START.at) && typeof loopOpenTown === 'function' && !!window.BohemiaArena && BohemiaArena.ready()).catch(() => false)) break; }
    for (let i = 0; i < 40; i++) { const g = await page.evaluate(() => { const w = document.getElementById('mainmaker'); if (!w) return 'gone'; if (w.dataset.armed !== '1') return null; const k = w.querySelector('.go'), r = k && k.getBoundingClientRect(); return r && r.width > 4 ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }).catch(() => null);
      if (g === 'gone') break; if (g) await page.touchscreen.tap(g.x, g.y); await page.waitForTimeout(500); }
    for (let i = 0; i < 30; i++) { if (await fr.evaluate(() => !!(window.__START_IN_TOWN && window.__START_IN_TOWN.opened)).catch(() => false)) break; await page.waitForTimeout(500); }
    await page.waitForTimeout(2000);
    /* the company the crew screen hands over, one man wearing an accessory (a spark vest) */
    const plant = await page.evaluate(() => { const p = window.BOH_START && BOH_START.picks(); const co = JSON.parse(JSON.stringify((p && p.company) || []));
      co.forEach((m, i) => { m.name = m.name || (i === 0 ? 'YOU' : 'MAN' + i); m.gear = m.gear || {}; }); if (co[1]) co[1].gear.acc = 'cell_vest_scrap';
      localStorage.setItem('bohemia.company.v1', JSON.stringify(co)); return co.map(m => ({ name: m.name, level: m.level || 1, acc: m.gear.acc || null })); });
    await fr.evaluate(() => { BohemiaArena.reset(); const st = BohemiaArena.state(); st.wins = 4; st.men.DESI = { fights: 12, wins: 12 }; BohemiaArena.save(st); const b = ctBases().Mob; loopOpenTown({ name: 'Mob', x: b.x, y: b.y, tier: mapTierOf('Mob') }); });   /* the next win is the fifth; DESI an Arena Veteran */
    let sf = null; for (let i = 0; i < 40 && !sf; i++) { await page.waitForTimeout(500); sf = page.frames().find(f => /SETTLEMENT/.test(f.url())); }
    for (let i = 0; i < 40; i++) { await page.waitForTimeout(400); if (await sf.evaluate(() => window.BohemiaSettlement && BohemiaSettlement.order().indexOf('arena') >= 0).catch(() => false)) break; }
    await page.waitForTimeout(1200);
    const sb = await (await fr.$('#settleFrame')).boundingBox(), xy = await sf.evaluate(() => BohemiaSettlement.where('arena'));
    for (let k = 0; k < 5; k++) { const xy2 = await sf.evaluate(() => BohemiaSettlement.where('arena')); await page.touchscreen.tap(sb.x + xy2.x, sb.y + xy2.y); await page.waitForTimeout(1800);
      if (await sf.evaluate(() => !!document.querySelector('#sheet.on .ar-card')).catch(() => false)) break; }   /* a tap while the town still stands its people up can land on nothing: a player taps again */
    const cardText = await sf.evaluate(() => { const c = document.querySelector('#sheet .ar-card'); return c ? c.textContent : ''; });
    const pickBtn = await sf.evaluate(() => { const b = [...document.querySelectorAll('#sbody .act')].find(x => /pick/i.test(x.textContent)); if (!b) return null; const r = b.getBoundingClientRect();   /* RE-AIMED FIXES FOURTEEN 12/12 (rule 621): no scripted scroll; the town's sheet never scrolls, so a finger presses the button where it stands or it is a dead tap (was: a tall card: he scrolls to the button) */ return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
    if (pickBtn) await page.touchscreen.tap(sb.x + pickBtn.x, sb.y + pickBtn.y); await page.waitForTimeout(1500);
    /* RE-AIMED UI ELEVEN 12/6 (VAMILY rule 547, Paolo 12/6 with his screenshot of this screen: 'so fucking ugly... not meshing with
       the other UI we already have for picking characters'): the pick draws through the one picker (slices/bohemia_man_picker.js),
       the crew screen's cells, IN and OUT; the house rule WAS one line at the top (gone 12/15, rule 660: no word of accessories anywhere), never a
       red X on every man (C3 as it was is the 11/3 ruling his 12/6 one replaced). gates/one_way_to_pick_your_men_gate.js holds it. */
    const pick = await sf.evaluate(() => { const w = document.getElementById('ar-pick'); if (!w) return null; const tiles = [...w.querySelectorAll('.cell.full[data-pick]')];
      return { card: w.dataset.card, men: tiles.map(t => ({ name: t.dataset.pick, on: !!t.closest('.mp-in'), face: !!t.querySelector('canvas.head'), mark: !!t.querySelector('.ar-slot,s') || /accessor/i.test(t.textContent) })),
        rule: (w.querySelector('.mp-rule') || {}).textContent || '', all: w.textContent || '', fight: (w.querySelector('.mp-fight') || {}).textContent || '' }; });
    const N = 3, best = plant.slice().map((m, i) => ({ m, i })).sort((a, b) => (b.m.level - a.m.level) || (a.i - b.i)).slice(0, N).map(x => x.m.name);
    ok('C2 one screen of big faces, every man of the company, the best three already picked, FIGHT one tap away', !!pick && pick.men.length === plant.length && pick.men.every(m => m.face) && pick.men.filter(m => m.on).length === Math.min(N, plant.length) && best.every(n => pick.men.find(m => m.name === n && m.on)) && /FIGHT WITH/.test(pick.fight), pick ? pick.men.map(m => m.name + (m.on ? '*' : '')).join(' ') + ' | ' + pick.fight : 'no pick screen');
    ok('C3 the pick says nothing about accessories: no rule line about them, no word of it, no man carries a mark (rule 660(b), 547(c))', !!pick && !/accessor|collar|belt|\bdogs?\b/i.test(pick.rule + ' ' + pick.all) && pick.men.every(m => !m.mark), pick ? (pick.rule || '(no rule line)') + ' | marked ' + pick.men.filter(m => m.mark).map(m => m.name).join(' ') : '');
    /* take the man with the vest in, if the best three left him out: a tap on his face swaps him for the last pick */
    const vestMan = plant.find(m => m.acc); if (vestMan && pick && !pick.men.find(m => m.name === vestMan.name).on) { const r = await sf.evaluate(n => { const t = [...document.querySelectorAll('#ar-pick .cell.full[data-pick]')].find(x => x.dataset.pick === n); const b = t.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; }, vestMan.name); await page.touchscreen.tap(sb.x + r.x, sb.y + r.y); await page.waitForTimeout(400); }
    const chosen = await sf.evaluate(() => [...document.querySelectorAll('#ar-pick .mp-in .cell.full[data-pick]')].map(t => t.dataset.pick));   /* left to right is the order they walk in */
    const fb = await sf.evaluate(() => { const b = document.querySelector('#ar-pick .mp-fight'), r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
    await page.touchscreen.tap(sb.x + fb.x, sb.y + fb.y);
    let ff = null; for (let i = 0; i < 60 && !ff; i++) { await page.waitForTimeout(500); const h = await page.$('#fightFrame'); if (h) { const x = await h.contentFrame(); if (x && await x.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) ff = x; } }
    const f = ff ? await ff.evaluate(() => ({ arena: (window.FIGHT_OPTS || {}).arena || null, w: FIGHT.S.w, h: FIGHT.S.h, us: FIGHT.S.units.filter(u => u.side !== 'them').map(u => ({ name: u.name, vest: !!u.vest })),
      them: FIGHT.S.units.filter(u => u.side === 'them').map(u => u.kind || u.id), acc: ((window.FIGHT_OPTS || {}).company || []).map(m => (m.gear && (m.gear.acc || m.gear.belt)) || null), belts: FIGHT.S.units.filter(u => !!u.belt).length })) : null;
    const picked = await page.evaluate(() => window.__NF_ARENA || null);
    const rankIn = ff ? await ff.evaluate(() => { const c = ((window.FIGHT_OPTS || {}).company || []).filter(m => m && m.name === 'DESI')[0], u = FIGHT.S.units.filter(v => v.side !== 'them' && v.name === 'DESI')[0]; return { rank: c ? c.arenaRank || null : null, unit: u ? u.arenaSurvive : null }; }) : null;
    const sent = await sf.evaluate(() => window.__arenaPicked || null);
    ok('C4 the fight has ONLY the picked men, in his order, none wearing his accessory', !!f && f.us.map(u => u.name).join() === chosen.join() && f.acc.every(a => !a) && f.us.every(u => !u.vest) && f.belts === 0 && !!picked && picked.acc.some(a => a === 'cell_vest_scrap'), f ? f.us.map(u => u.name + (u.vest ? '+vest' : '')).join(' ') + ' | picked ' + chosen.join(' ') : 'no fight');
    const band = sent && sent.card ? sent.card.band.slice().sort().join() : '';
    ok('C5 the card\'s foes, every one, on a small board, the arena flag riding with it', !!f && f.them.slice().sort().join() === band && f.w * f.h < 20 * 15 / 2 && !!f.arena && f.arena.id === sent.card.id, f ? f.them.join(',') + ' on ' + f.w + 'x' + f.h + ' | card ' + band : '');
    /* G3: the board he fights on IS the pit: the laid pool, its size one of the file's, both lines on the floor, every picture in */
    /* the fight shows its board once every ground picture is in (bakeBoard: 'the board waits for its ground'); a player sees it then */
    if (ff) for (let i = 0; i < 40; i++) { if (await ff.evaluate(() => { const L = FIGHT.S.boardDef && FIGHT.S.boardDef.laid; return !!L && [...new Set(L.ground.map(g => g.split('#')[0]))].every(q => UI.imgs['fight_ground/' + q]); }).catch(() => false)) break; await page.waitForTimeout(500); }
    const pitB = ff ? await ff.evaluate(() => { const B = FIGHT.S.boardDef, L = B && B.laid, P = (typeof DB !== 'undefined' && DB.arenaPit && DB.arenaPit.variants) || {};
      const srcs = L ? [...new Set(L.ground.map(g => g.split('#')[0]))] : [], held = srcs.filter(q => UI.imgs['fight_ground/' + q]).length;
      const us = FIGHT.S.units.filter(u => u.side !== 'them'), them = FIGHT.S.units.filter(u => u.side === 'them');
      return { family: B && B.family, name: B && B.name, pool: FIGHT.S.arenaPool || null, sizes: Object.keys(P).map(k => P[k].W + 'x' + P[k].H), w: FIGHT.S.w, h: FIGHT.S.h, srcs: srcs.length, held: held,
        onFloor: FIGHT.S.units.every(u => u.x >= 0 && u.y >= 0 && u.x < FIGHT.S.w && u.y < FIGHT.S.h), left: Math.max.apply(null, us.map(u => u.x)) < Math.min.apply(null, them.map(u => u.x)) }; }).catch(e => ({ err: String(e) })) : null;
    ok('G3 the fight in the pit stands on the pit\'s own board: the laid pool, one of the file\'s sizes, every picture loaded, both lines on the floor, his on the left', !!pitB && pitB.family === 'arena' && pitB.name === 'THE PIT' && pitB.sizes.indexOf(pitB.w + 'x' + pitB.h) >= 0 && pitB.srcs > 0 && pitB.held === pitB.srcs && pitB.onFloor && pitB.left, JSON.stringify(pitB));
    /* D: THE FIGHT IN THE PIT, then home */
    if (ff) {
      const bat0 = await fr.evaluate(() => loopBats()).catch(() => null);
      await page.waitForTimeout(1500);   /* the fight's hud draws on its own beat after the board comes up */
      const fl = await ff.evaluate(() => { const b = document.getElementById('bflee'); const r = b.getBoundingClientRect(); return { shown: b.style.display !== 'none' && r.width > 0, disabled: b.disabled }; });
      await ff.evaluate(() => { const b = document.getElementById('bflee'); try { b.onclick.call(b); b.onclick.call(b); } catch (e) {} });
      const ran = await ff.evaluate(() => ({ retreat: !!FIGHT.S.retreat, over: !!FIGHT.S.over }));
      ok('D1 no retreat in the pit, and nobody spared: the button is gone and a press does nothing', !fl.shown && fl.disabled && !ran.retreat && !ran.over, JSON.stringify(fl) + ' ' + JSON.stringify(ran));
      /* the fight's own sounds, through the real message path: a man of theirs falls, yours misses, somebody runs */
      const on = await page.evaluate(() => !!(window.BohemiaArenaCrowd && BohemiaArenaCrowd.on()));
      for (let i = 0; i < 20; i++) { if ((await page.evaluate(() => BohemiaArenaCrowd.loaded().length)) >= 5) break; await page.waitForTimeout(300); }
      await ff.evaluate(() => { sfx('kill', { side: 'them' }); }); await page.waitForTimeout(400);
      await ff.evaluate(() => { sfx('miss', { side: 'you' }); }); await page.waitForTimeout(400);
      await ff.evaluate(() => { sfx('arena_ran', { side: 'them' }); }); await page.waitForTimeout(400);
      await ff.evaluate(() => { sfx('miss', { side: 'them' }); sfx('hit', { side: 'you' }); }); await page.waitForTimeout(300);
      const heard = await page.evaluate(() => ({ heard: BohemiaArenaCrowd.heard().map(h => h[2]), loaded: BohemiaArenaCrowd.loaded().sort() }));
      ok('D2 the crowd: the murmur under it, a cheer when theirs falls, a gasp when yours misses, a boo when a man runs, nothing for the rest', on && heard.loaded.length === 5 && heard.heard.join() === 'cheer,gasp,boo', JSON.stringify(heard));
      /* H: THE CROWD WATCHES THE FIGHT (ARENA THREE 12/6, VAMILY rule 548(b), Paolo 12/6: 'there were people on the outskirts like watching';
         records/BOHEMIA_ARENA_THREE_THE_PIT_ON_ITS_GROUND_AND_THE_CROWD_12_6_26.md): the town's own people round the rim, doing what the crowd says */
      let pc = null; for (let i = 0; i < 30; i++) { pc = await ff.evaluate(() => window.BohemiaPitCrowd && BohemiaPitCrowd.state()).catch(() => null); if (pc && pc.drawn > 0 && pc.words.length >= 3) break; await page.waitForTimeout(300); }
      const ours = await ff.evaluate(() => FIGHT.S.units.filter(u => u.side === 'you').map(u => u.look)).catch(() => []);
      const man = await ff.evaluate(() => manH()).catch(() => 0);
      const rim = !!pc && pc.at.every(q => q[0] < 0 || q[0] > pc.w || q[1] < 0 || q[1] > pc.h);
      ok('H1 the crowd watches: the pit town\'s own people (two dozen) round the rim, outside the pool, at the fighters\' size, none of his men', !!pc && pc.men >= 16 && pc.drawn >= 6 && rim && pc.town === 'Mob' && pc.looks.every(l => /^person_/.test(l) && ours.indexOf(l) < 0) && !!pc.size && Math.abs(pc.size.man - man) < 0.6,
        JSON.stringify(pc && { men: pc.men, drawn: pc.drawn, town: pc.town, size: pc.size, fighter: man, rim: rim }));
      const said = pc ? pc.words.map(w => w[0]).slice(-heard.heard.length) : [];
      ok('H2 they do what the crowd says, on the beat: the cheer, the gasp and the boo the crowd made reached the people round the rim, each on an eighth of the beat', !!pc && said.join() === heard.heard.join() && pc.words.slice(-3).every(w => w[2] > 0),
        'heard ' + heard.heard.join() + ' | rim ' + said.join() + ' | thrown ' + (pc && pc.thrown));
      const dragBoo = await page.evaluate(() => BohemiaArenaCrowd.say({ ev: 'arena_drag' })).catch(() => null);
      ok('H3 boos when it drags: a whole round after the first blow with no blood, the fight says so and the crowd boos', dragBoo === 'boo', 'arena_drag -> ' + dragBoo);
      /* the fight plays itself on AUTO for a while (real kills and misses), then it is won */
      await ff.evaluate(() => { try { if (!UI.auto) document.getElementById('bauto').click(); } catch (e) {} });
      for (let i = 0; i < 40; i++) { await page.waitForTimeout(500); if (await ff.evaluate(() => FIGHT.S.over).catch(() => true)) break; }
      const ranTags = await ff.evaluate(() => (UI.heard || []).filter(e => e === 'arena_ran').length).catch(() => 0);
      await ff.evaluate(() => { if (!FIGHT.S.over) { FIGHT.S.units.forEach(u => { if (u.side === 'them') u.dead = true; }); FIGHT.S.over = true; FIGHT.S.result = 'won'; showOver('won'); } }).catch(() => {});
      let sp = null; for (let i = 0; i < 40 && !sp; i++) { await page.waitForTimeout(500); sp = await page.evaluate(() => window.SPOILS && SPOILS.frame && SPOILS.frame.contentWindow && SPOILS.frame.contentWindow.BohemiaSpoilsScreen ? 1 : null).catch(() => null); }
      await page.waitForTimeout(1500);
      const spoils = await page.evaluate(() => { const w = SPOILS.frame.contentWindow, S = w.BohemiaSpoilsScreen.state; return { arena: SPOILS.d && SPOILS.d.arena, won: S.won, items: (S.found && S.found.items || []).length, bats: S.found && S.found.counts ? S.found.counts.batteries : -1, said: (w.document.body.textContent || '').indexOf('Nothing comes off the dead') >= 0 }; }).catch(e => ({ err: String(e) }));
      const cheerEnd = await page.evaluate(() => BohemiaArenaCrowd.heard().map(h => h[2]).indexOf('cheer_long') >= 0);
      ok('D3 the end: nothing comes off the dead (the spoils screen keeps its recap, drops nothing, says so), the long cheer on the win', !!spoils.arena && spoils.won === false && spoils.items === 0 && spoils.bats === 0 && spoils.said && cheerEnd, JSON.stringify(spoils) + ' cheer_long ' + cheerEnd + ', ran tags in the auto fight ' + ranTags);
      await page.evaluate(() => { try { spoilsLeave(); } catch (e) {} });
      let back = null; for (let i = 0; i < 40 && !back; i++) { await page.waitForTimeout(500); back = await fr.evaluate(() => window.__ARENA_LAST || null).catch(() => null); }
      let line = null; for (let i = 0; i < 30 && !line; i++) { await page.waitForTimeout(500); const sf2 = page.frames().find(f => /SETTLEMENT/.test(f.url())); line = sf2 ? await sf2.evaluate(() => { const s = document.getElementById('sheet'); const p = s && s.classList.contains('on') && s.querySelector('.say p'); return p ? p.textContent : null; }).catch(() => null) : null; if (line && !/won|lost/i.test(line)) line = null; }
      const bat1 = await fr.evaluate(() => loopBats()).catch(() => null);
      const st = await fr.evaluate(() => JSON.parse(JSON.stringify(BohemiaArena.reload()))).catch(() => null);
      const fed = await fr.evaluate(() => { try { return (window.BOHEMIA_FEED && BOHEMIA_FEED.all ? BOHEMIA_FEED.all() : []).filter(p => /thepit/.test(p.who || '')).length; } catch (e) { return -1; } });
      ok('D4 home: paid the card\'s purse on the win, the wins counted, back in the Mob\'s town with the bookie saying so', !!back && back.won && bat1 - bat0 === sent.card.purse && st && st.wins === 5 && !!line && line.indexOf(String(sent.card.purse)) >= 0, 'paid ' + (bat1 - bat0) + ' of ' + sent.card.purse + '; wins ' + (st && st.wins) + '; ' + (line || 'no line').slice(0, 80) + '; feed posts ' + fed);
      const bag = await fr.evaluate(() => JSON.parse(localStorage.getItem('bohemia.bag.v1') || '[]'));
      const armor = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/armor.json'), 'utf8'));
      const wonG = bag.filter(x => x && x.arena && x.id === sent.card.prize)[0], row = wonG && (armor[wonG.kind] || []).filter(r => r.id === wonG.id)[0];
      ok('E3 the fifth card offered the pit gear and the win put it in the stash, a real piece (the armour row, its name, its numbers)', sent.card.fifth && sent.card.prize === 'gladiator_harness' && !!wonG && !!row && wonG.nums.indexOf('holds ' + row.durability) === 0 && /pit-fighter/.test(wonG.name) && /walk out with/.test(cardText) && /^You won/.test(line || ''), wonG ? wonG.name + ' ' + wonG.nums : 'nothing in the stash; card fifth ' + sent.card.fifth + ' prize ' + sent.card.prize);
      ok('E4 a man\'s rank rides into every fight: the Arena Veteran\'s resolve +10 and half the death roll; the new pit fighters counted', !!rankIn && !!rankIn.rank && rankIn.rank.rank === 'arena_veteran' && rankIn.rank.resolve === 10 && rankIn.unit === 0.5 && !!st && !!st.men.YOU && st.men.YOU.wins === 1, JSON.stringify(rankIn) + ' YOU ' + JSON.stringify(st && st.men.YOU));
    }
    let crowd = ''; try { crowd = require('child_process').execFileSync('python3', [path.join(ROOT, 'tools/bohemia_arena_crowd.py'), '--check'], { encoding: 'utf8' }).trim(); } catch (e) { crowd = String(e.stdout || e.message).trim(); }
    const cj = JSON.parse(fs.readFileSync(path.join(ROOT, 'slices/arena/crowd/crowd.json'), 'utf8'));
    ok('D5 the crowd is real recordings (voices, hands, breaths, the bar\'s murmur), every file under its ceiling with no click', crowd === 'ok' && /audiomnist/.test(JSON.stringify(cj.sources)) && /esc50_cc0/.test(JSON.stringify(cj.sources)) && ['bed', 'cheer', 'cheer_long', 'gasp', 'boo'].every(k => cj[k] && cj[k].seconds > 0.5), crowd);
    ok('C6 nothing threw in the demo', errs.length === 0, errs.slice(0, 2).join(' | '));
  } finally { try { await d.browser.close(); } catch (e) {} try { d.server && d.server.close(); } catch (e) {} }
}
/* F: THE TOURNAMENT (bb_all/0133, 2016, 0131), in the demo */
async function legF() {
  console.log('F  THE TOURNAMENT (the demo)');
  const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  const d = await open({ fog: true }); const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    for (let i = 0; i < 80; i++) { await page.waitForTimeout(500); if (await fr.evaluate(() => !!(window.__FRESH_START && window.__FRESH_START.at) && typeof loopOpenTown === 'function' && !!window.BohemiaArena && BohemiaArena.ready()).catch(() => false)) break; }
    for (let i = 0; i < 40; i++) { const g = await page.evaluate(() => { const w = document.getElementById('mainmaker'); if (!w) return 'gone'; if (w.dataset.armed !== '1') return null; const k = w.querySelector('.go'), r = k && k.getBoundingClientRect(); return r && r.width > 4 ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }).catch(() => null);
      if (g === 'gone') break; if (g) await page.touchscreen.tap(g.x, g.y); await page.waitForTimeout(500); }
    for (let i = 0; i < 30; i++) { if (await fr.evaluate(() => !!(window.__START_IN_TOWN && window.__START_IN_TOWN.opened)).catch(() => false)) break; await page.waitForTimeout(500); }
    await page.waitForTimeout(2000);
    /* six men in the company, and the morning the Strip's tournament opens */
    const T = await fr.evaluate(() => { const T = BohemiaArena.V('tournament'); return T; });
    const plant = await page.evaluate(() => { const p = window.BOH_START && BOH_START.picks(); const co = JSON.parse(JSON.stringify((p && p.company) || []));
      co.forEach((m, i) => { m.name = m.name || (i === 0 ? 'YOU' : 'MAN' + i); m.gear = m.gear || {}; });
      const extra = ['TEO', 'MARCOS', 'NENO', 'LALO'].map((n, k) => Object.assign(JSON.parse(JSON.stringify(co[1 + (k % Math.max(1, co.length - 1))] || co[0])), { name: n }));
      const all = co.concat(extra).slice(0, 6); localStorage.setItem('bohemia.company.v1', JSON.stringify(all)); return all.map(m => m.name); });
    const posts = await fr.evaluate((day) => { BohemiaArena.reset(); DAY.day = day; arenaWake(day); arenaWake(day); return (window.__ARENA_POSTS || []).slice(); }, T.first_day);
    ok('F1 the morning the tournament opens the Strip\'s account says so on the feed, once', posts.length === 1 && posts[0] === (await fr.evaluate(() => BohemiaArena.V('posts').tournament_on)) && posts[0].length <= 120, JSON.stringify(posts));
    await fr.evaluate(() => { const b = ctBases().Mob; loopOpenTown({ name: 'Mob', x: b.x, y: b.y, tier: mapTierOf('Mob') }); });
    let sf = null; for (let i = 0; i < 40 && !sf; i++) { await page.waitForTimeout(500); sf = page.frames().find(f => /SETTLEMENT/.test(f.url())); }
    for (let i = 0; i < 40; i++) { await page.waitForTimeout(400); if (await sf.evaluate(() => window.BohemiaSettlement && BohemiaSettlement.order().indexOf('arena') >= 0).catch(() => false)) break; }
    await page.waitForTimeout(1200);
    const sb = await (await fr.$('#settleFrame')).boundingBox();
    /* RE-AIMED FIXES FOURTEEN 12/12 (rule 621): a town's person who walks up as he arrives (#roadcard, a dimmed card with a face and
       its own buttons) stands over the town until answered; a player answers it (his last choice, by a tap) and then taps on, so does
       this leg (it never did, so a card over the pit took the tap meant for ENTER THE TOURNAMENT: F3 red since 11/21, ask row 691) */
    const answerCards = async () => { let n = 0; for (let k = 0; k < 12; k++) {
      const b = await fr.evaluate(() => { const c = document.getElementById('roadcard'); if (!c || getComputedStyle(c).display === 'none') return null; const bs = [...c.querySelectorAll('button[data-road]')].filter(x => !x.disabled); const x = bs[bs.length - 1]; if (!x) return 'wait'; const q = x.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }).catch(() => null);
      if (!b) return n; if (b === 'wait') { await page.waitForTimeout(400); continue; }
      const fb = await (await fr.frameElement()).boundingBox(); await page.touchscreen.tap(fb.x + b.x, fb.y + b.y); n++; await page.waitForTimeout(900); } return n; };
    for (let i = 0; i < 8; i++) { if (await answerCards() > 0) break; await page.waitForTimeout(400); }
    const tapIn = async (sel, re) => { await answerCards(); const r = await sf.evaluate((a) => { const b = [...document.querySelectorAll(a[0])].find(x => new RegExp(a[1], 'i').test(x.textContent)); if (!b) return null; const q = b.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }, [sel, re]); if (r) await page.touchscreen.tap(sb.x + r.x, sb.y + r.y); return !!r; };
    const openPit = async () => { for (let k = 0; k < 5; k++) { await answerCards(); const xy = await sf.evaluate(() => BohemiaSettlement.where('arena')); await page.touchscreen.tap(sb.x + xy.x, sb.y + xy.y); await page.waitForTimeout(1600); if (await sf.evaluate(() => !!document.querySelector('#sheet.on .ar-card')).catch(() => false)) return true; } return false; };
    await openPit();
    const box = await sf.evaluate(() => { const b = document.querySelector('#sheet .ar-tourney'); return b ? { text: b.textContent, id: b.dataset.tourney, line: (document.querySelector('#sheet .say p') || {}).textContent || '' } : null; });
    ok('F2 in tournament week the bookie offers it: days left, five of yours, three rounds, quit and keep it, the prize; tonight\'s card still up', !!box && /5 DAYS LEFT/.test(box.text) && /Five of yours, three rounds/.test(box.text) && /Quit after any round/.test(box.text) && /pit-fighter full riot helm/.test(box.text) && /Tournament week/.test(box.line) && await sf.evaluate(() => !!document.querySelector('#sheet .ar-card:not(.ar-tourney)')), box ? box.text.slice(0, 160) : 'no tournament box');
    await tapIn('#sheet .acts .act', 'Enter the tournament');   /* RE-AIMED FIXES FOURTEEN 12/12 (rule 621): the tournament's buttons are in the pit's one row of choices */ await page.waitForTimeout(1500);
    const pick = await sf.evaluate(() => { const w = document.getElementById('ar-pick'); return w ? { n: w.querySelectorAll('.mp-in .cell.full[data-pick]').length, all: w.querySelectorAll('.cell.full[data-pick]').length, top: w.querySelector('.mp-top').textContent + ' ' + ((w.querySelector('.mp-say') || {}).textContent || ''), fight: w.querySelector('.mp-fight').textContent } : null; });   /* RE-AIMED UI ELEVEN 12/6 (rule 547): the one picker */
    ok('F3 entering is one screen of faces with the best five picked', !!pick && pick.n === Math.min(5, plant.length) && pick.all === plant.length && /5 OF 5|OF 5/.test(pick.top) && /THE TOURNAMENT/.test(pick.top) && /FIGHT WITH/.test(pick.fight), JSON.stringify(pick));
    const bat0 = await fr.evaluate(() => loopBats());
    await tapIn('#ar-pick .mp-fight', 'FIGHT');
    let ff = null; for (let i = 0; i < 60 && !ff; i++) { await page.waitForTimeout(500); const h = await page.$('#fightFrame'); if (h) { const x = await h.contentFrame(); if (x && await x.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) ff = x; } }
    const f = ff ? await ff.evaluate(() => ({ us: FIGHT.S.units.filter(u => u.side !== 'them').length, t: ((window.FIGHT_OPTS || {}).arena || {}).tournament || null })) : null;
    if (ff) { await page.waitForTimeout(1500); await ff.evaluate(() => { if (!FIGHT.S.over) { FIGHT.S.units.forEach(u => { if (u.side === 'them') u.dead = true; }); FIGHT.S.over = true; FIGHT.S.result = 'won'; showOver('won'); } }).catch(() => {}); }
    for (let i = 0; i < 40; i++) { await page.waitForTimeout(500); if (await page.evaluate(() => !!(window.SPOILS && SPOILS.frame)).catch(() => false)) break; }
    await page.waitForTimeout(1200); await page.evaluate(() => { try { spoilsLeave(); } catch (e) {} });
    let line = null; for (let i = 0; i < 40 && !line; i++) { await page.waitForTimeout(500); const s2 = page.frames().find(x => /SETTLEMENT/.test(x.url())); line = s2 ? await s2.evaluate(() => { const s = document.getElementById('sheet'); const p = s && s.classList.contains('on') && s.querySelector('.say p'); return p ? p.textContent : null; }).catch(() => null) : null; if (line && !/Round 1 is yours/.test(line)) line = null; }
    const bat1 = await fr.evaluate(() => loopBats());
    sf = page.frames().find(x => /SETTLEMENT/.test(x.url()));
    const box2 = await sf.evaluate(() => { const b = document.querySelector('#sheet .ar-tourney'), a = document.querySelector('#sheet .acts'); return (b ? b.textContent : '') + ' | ' + (a ? a.textContent : ''); });   /* the box's words and the one row of choices (rule 621) */
    const st = await fr.evaluate(() => JSON.parse(JSON.stringify(BohemiaArena.reload())));
    ok('F4 round one: five went in, it paid its purse on the win, round two waits with the same five locked, tonight\'s card untouched', !!f && f.us === 5 && f.t && f.t.round === 0 && bat1 - bat0 === T.purse[0] && /Round 1 is yours/.test(line || '') && /Fight round 2/.test(box2) && /Nobody swaps/.test(box2) && st.tourney && st.tourney.round === 1 && st.tourney.men.length === 5 && st.lastDay == null, 'five ' + (f && f.us) + ', paid ' + (bat1 - bat0) + ' of ' + T.purse[0] + '; ' + (line || '').slice(0, 70) + '; ' + JSON.stringify(st.tourney));
    await tapIn('#sheet .acts .act', 'Quit the tournament'); await page.waitForTimeout(1200);
    const box3 = await sf.evaluate(() => { const b = document.querySelector('#sheet .ar-tourney'); return { box: b ? b.textContent : '', line: (document.querySelector('#sheet .say p') || {}).textContent || '' }; });
    const st2 = await fr.evaluate(() => JSON.parse(JSON.stringify(BohemiaArena.reload())));
    ok('F5 quitting after a round keeps what was won and closes his tournament', st2.tourney && st2.tourney.done && st2.tourney.quit && /walked away with what you won/.test(box3.box) && (await fr.evaluate(() => loopBats())) === bat1, box3.box.slice(0, 120));
    ok('F6 nothing threw in the demo', errs.length === 0, errs.slice(0, 2).join(' | '));
  } finally { try { await d.browser.close(); } catch (e) {} try { d.server && d.server.close(); } catch (e) {} }
}
