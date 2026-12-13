#!/usr/bin/env node
/* ============================================================================
   HIS GROUND, DRESSED; HIS LAIR, PART OF THE CITY (BOSSES TEN, 12/13/26, VAMILY rule 638 (a) to (e); ask rows 1129, 1130).

   PAOLO 12/13: 'It feels like all I do is like pull up to some fucked up part of the map where it's like a sticker sitting on top of
   the city map rather than being part of the city map. And then fighting a boss... their map tiles, it's not even like a
   semi-customized version of the map, the combat map we already have... Not even a fucking little bit would go a long way'; then
   'Each boss doesn't need its own fight map. Just even some customization to the maps already... maybe once in a blue moon, you'll
   see some similar map from an old boss after you kill the boss... not before you kill the boss, only after'.
   Record: records/BOHEMIA_BOSSES_TEN_HIS_GROUND_DRESSED_12_13_26.md. Code: slices/bohemia_boss_boards.js (dress, crew, echoFor),
   slices/BOHEMIA_FIGHT.html __HIS_GROUND_DRESSED__ (bossDress, bossDressCrew), slices/bohemia_bosses.js (37) the echo's roll and
   __THE_LAIR_IS_PART_OF_THE_CITY__ (lairs, placeAt, repaint, wipeLive), slices/BOHEMIA_CITY_WORLD.html vbLairShape, vbLairsInput.
   Data: records/target/bb/boss_boards.json.

   THE DATA
     D1 every boss of records/target/bb/boss_act_one.json has a dressing row: his name, his colour, things in front and behind; the
        one who is met and never fought (THE MIDWIFE) is marked so no fight deals it
     D2 every piece any row names is a FINISHED piece of the insides' kits (its art in, never a stand-in, never a placeholder)
     D3 nothing across his front and nothing raised blocks a step (a man stands on high ground; his front is cover)
     D4 the echo's shape is there (one fight in one_in, within near_blocks), TUNING's to change
   THE ECHO (638(e)), the one roll, in node
     E1 NEVER BEFORE HE DIES: with no fallen boss (and with every boss found but standing), 20,000 rolls on cells next to every boss's
        place give no echo
     E2 after he falls, near his old place: about one fight in one_in (between half and twice), and never past near_blocks
     E3 never on the day he fell (the valley takes his mark after)
     E4 a boss who is met, never fought, is never echoed
   THE FIGHT, on the fight's own page (FIGHT.setup with his own orders, the way slices/bohemia_bosses.js dress() hands them)
     F1 every boss who fights: his board is dressed for him (the dressing names him, at least four of his things stand on it, each a
        piece from his row, the board still walks from line to line); a row with raised things raises them and the shooters his row
        sends up start up there
     F2 an ordinary fight is never dressed
     F3 NO DRESSED BOARD FOR A LIVING BOSS OUTSIDE HIS OWN FIGHT: an echo the map did not roll on a fallen boss (no 'fallen') deals plain
     F4 an echo the map rolled after he fell deals his things and no crew of his
     F5 his fight with the dressing file missing deals plain and does not throw
   THE LAIR (638(b)), in the city's own painter
     M1 the painter builds it: vbLairShape is in the painter's workers' list, the town painter's landmarks answer 'lair', the painting's
        key carries the lairs (':L'), the tiles get the same list
     M2 every boss's place has its own shape, before and after, inside his block, and it stands up (a landmark: 2.4 T or more)
     M3 the bosses' module lays no picture over the city where the painter is (the old picture only where VB_LAIRS is missing)
     L1 ON THE DEMO upright: THE POT found, his place goes into the city's own painting (VB_LAIRS.painted), drawn on his block exactly
        one block wide at the far, middle and close zooms (was 71 px on 5 px blocks), and no picture of his place is drawn
   PLANTED FAILS: P1 THE TAP's row gone (D1); P2 a stand-in piece in a row (D2); P3 a blocking thing across his front (D3); P4 the roll
   read with a standing boss in the fallen list passes only because he is in it (E1's check is the list, not luck): a roll that ignores
   'fallen' turns E1 red; P5 a place with no shape (M2).
   Run in the foreground, about 4 minutes. Pictures with BOSSES_SHOTS=1: records/target/bosses_ten/gate/.
   ============================================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 400) + ']' : '')); };
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const ACT = J('records/target/bb/boss_act_one.json').bosses, BB = J('records/target/bb/boss_boards.json'), MAP = J('records/target/bb/boss_map.json');
const BBM = require(path.join(ROOT, 'slices', 'bohemia_boss_boards.js'));
const MEET = new Set(MAP.bosses.filter(m => m.how === 'meet').map(m => m.n));
const SHOTS = process.env.BOSSES_SHOTS === '1' ? path.join(ROOT, 'records', 'target', 'bosses_ten', 'gate') : null;
console.log('\nHIS GROUND, DRESSED; HIS LAIR, PART OF THE CITY (rule 638)\n');

/* ---------- the kit pieces that exist, finished ---------- */
const FG = path.join(ROOT, 'slices', 'fight_ground'), KIT = {};
J('slices/fight_ground/insides.json').insides.forEach(id => {
  let d = null, a = null; try { d = J('slices/fight_ground/' + id + '/' + id + '.json'); } catch (e) { return; } try { a = J('slices/fight_ground/' + id + '/' + id + '_art.json'); } catch (e) { a = null; }
  Object.keys(d.kit || {}).forEach(p => { const ak = a && a.kit && a.kit[p]; KIT[p] = { kind: d.kit[p].kind, blocks: !!d.kit[p].blocks_move, finished: !!(ak && ak.src && ak.foot && fs.existsSync(path.join(FG, ak.src))) }; });
});
const piecesOf = r => [].concat(r.front || [], r.back || [], r.deco || [], r.high || []);

/* ---------- D ---------- */
const D1 = (B) => ACT.every(b => { const r = B.bosses[b.n]; return !!r && r.n === b.n && /^#[0-9a-f]{6}$/i.test(r.colour || '') && (r.front || []).length >= 1 && (r.back || []).length >= 2 && (MEET.has(b.n) ? r.fight === false : r.fight !== false); });
ok('D1 every one of the ' + ACT.length + ' bosses has his dressing row (name, colour, front, back; the met one marked never fought)', D1(BB), ACT.filter(b => !BB.bosses[b.n]).map(b => b.n).join(', ') || Object.keys(BB.bosses).length + ' rows');
const D2 = (B) => Object.keys(B.bosses).every(n => piecesOf(B.bosses[n]).every(p => KIT[p] && KIT[p].finished));
const bad2 = Object.keys(BB.bosses).map(n => n + ': ' + piecesOf(BB.bosses[n]).filter(p => !(KIT[p] && KIT[p].finished)).join(',')).filter(x => !/: $/.test(x));
ok('D2 every piece any row names is a finished kit piece (its picture in, no stand-in)', D2(BB), bad2.join('; ') || new Set([].concat.apply([], Object.keys(BB.bosses).map(n => piecesOf(BB.bosses[n])))).size + ' kinds of piece');
const D3 = (B) => Object.keys(B.bosses).every(n => (B.bosses[n].front || []).concat(B.bosses[n].high || [], B.bosses[n].deco || []).every(p => KIT[p] && !KIT[p].blocks));
ok('D3 nothing across his front, nothing raised and no small thing blocks a step', D3(BB));
const E = BB.echo || {};
ok('D4 the echo\'s shape: one fight in ' + E.one_in + ', within ' + E.near_blocks + ' blocks, after he falls only', +E.one_in >= 2 && +E.near_blocks >= 1 && E.after_only === true);
const cp = () => JSON.parse(JSON.stringify(BB));
const p1 = cp(); delete p1.bosses['THE TAP']; ok('P1 planted: THE TAP\'s row gone turns D1 red', !D1(p1));
const p2 = cp(); p2.bosses['THE POT'].back.push('fd_wall_ew_nope'); ok('P2 planted: a piece with no finished picture turns D2 red', !D2(p2));
const p3 = cp(); p3.bosses['THE POT'].front.push('fh_kitchen'); ok('P3 planted: a blocking thing across his front turns D3 red', !D3(p3));

/* ---------- E: the roll ---------- */
const places = {}; ACT.forEach((b, i) => { places[b.n] = { x: 10 + (i % 6) * 15, y: 10 + Math.floor(i / 6) * 15 }; });
const rollMany = (fallen, fn) => { let n = 0, hit = 0, far = 0, ofLiving = 0; ACT.forEach(b => { const p = places[b.n];
  for (let dx = -8; dx <= 8; dx++) for (let dy = -8; dy <= 8; dy++) for (let day = 3; day < 10; day++) { n++;
    const e = (fn || BBM.echoFor)({ at: [p.x + dx, p.y + dy], day, fallen, data: BB });
    if (e) { hit++; if (Math.max(Math.abs(dx), Math.abs(dy)) > +E.near_blocks) far++; if (!fallen[e.n]) ofLiving++; } } }); return { n, hit, far, ofLiving }; };
const e1 = rollMany({});
ok('E1 never before he dies: ' + e1.n + ' rolls next to every boss\'s place with none fallen give no echo', e1.hit === 0, e1.hit + ' echoes');
const fallenAll = {}; ACT.forEach(b => { if (!MEET.has(b.n)) fallenAll[b.n] = { x: places[b.n].x, y: places[b.n].y, day: 1 }; });
let near = 0, nearHit = 0; ACT.forEach(b => { if (MEET.has(b.n)) return; const p = places[b.n];
  for (let dx = -E.near_blocks; dx <= E.near_blocks; dx++) for (let dy = -E.near_blocks; dy <= E.near_blocks; dy++) for (let day = 2; day < 30; day++) { near++; if (BBM.echoFor({ at: [p.x + dx, p.y + dy], day, fallen: fallenAll, data: BB })) nearHit++; } });
const e2 = rollMany(fallenAll), rate = nearHit / near;
ok('E2 after he falls, near his old place about one fight in ' + E.one_in + ' (half to twice), never past ' + E.near_blocks + ' blocks', rate > 0.5 / E.one_in && rate < 2 / E.one_in && e2.far === 0 && e2.ofLiving === 0,
   'one in ' + (1 / rate).toFixed(1) + ' of ' + near + ' near; ' + e2.far + ' past the edge');
let sameDay = 0; ACT.forEach(b => { if (MEET.has(b.n)) return; const p = places[b.n]; for (let dx = -3; dx <= 3; dx++) for (let dy = -3; dy <= 3; dy++) if (BBM.echoFor({ at: [p.x + dx, p.y + dy], day: 7, fallen: { [b.n]: { x: p.x, y: p.y, day: 7 } }, data: BB })) sameDay++; });
ok('E3 never on the day he fell', sameDay === 0, sameDay + ' on his day');
let met = 0; for (let day = 2; day < 400; day++) for (let dx = -2; dx <= 2; dx++) if (BBM.echoFor({ at: [50 + dx, 50], day, fallen: { 'THE MIDWIFE': { x: 50, y: 50, day: 1 } }, data: BB })) met++;
ok('E4 the met one is never echoed', met === 0, met);
const careless = (o) => { const n = Object.keys(places).filter(k => !MEET.has(k)).filter(k => Math.max(Math.abs(places[k].x - o.at[0]), Math.abs(places[k].y - o.at[1])) <= 6)[0];   /* reads where he stands, not whether he fell */
  return n && (BBM.hash('echo:' + n + ':' + o.at + ':' + o.day) % 20 === 0) ? { n } : null; };
ok('P4 planted: a roll that ignores the fallen list turns E1 red', rollMany({}, careless).ofLiving > 0);

/* ---------- M: the painter, in node ---------- */
const CW = fs.readFileSync(path.join(ROOT, 'slices', 'BOHEMIA_CITY_WORLD.html'), 'utf8'), BS = fs.readFileSync(path.join(ROOT, 'slices', 'bohemia_bosses.js'), 'utf8');
const wl = (CW.match(/function vbWorker\(\)\{\s*var src = \[([^\]]+)\]/) || [])[1] || '';
const M1 = /\bvbLairShape\b/.test(wl) && /case 'lair':\s*\{\s*var lq = vbLairShape\(/.test(CW) && /\(VB_LAIRS\.key \? ':L' \+ VB_LAIRS\.key : ''\)/.test(CW) && /towns: vbTownsAndLairs\(VB_TOWNS\.list\)/.test(CW) && /towns: vbTownsAndLairs\(tws\)/.test(CW);
ok('M1 the city\'s painter builds the lairs: its workers carry vbLairShape, the landmarks answer \'lair\', the painting\'s key and the tiles carry the list', M1);
const i0 = CW.indexOf('function vbLairShape'), i1 = CW.indexOf('function vbCityCore(inp){');
let shape = null; try { shape = new Function(CW.slice(i0, i1) + '\nreturn vbLairShape;')(); } catch (e) { shape = null; }
const PART = { ground: 0, roof: 1, roofL: 2, top: 3, side: 4, line: 5, edge: 6, spot: 7, burn: 8, hole: 9, tree: 10, row: 11, neon: 12, window: 13, lampspot: 14 };
const M2 = (fn, keys) => keys.every(k => [0, 1].every(v => { let cover = 0, top = 0; for (let C = 0.05; C < 10; C += 0.2) for (let A = 0.05; A < 10; A += 0.2) { const o = fn(k, v, A, C, 0.5, PART); if (o) { cover++; top = Math.max(top, o[0]); } }
  return cover > 150 && top >= 2.4; }));
const keys = ACT.map(b => b.place && b.place.paint).filter(Boolean);
ok('M2 every boss\'s place (' + keys.length + ') has its own shape before and after, inside his block, standing up as a landmark', !!shape && M2(shape, keys) && new Set(keys).size === keys.length,
   shape ? keys.map(k => { let t = 0; for (let C = 0.05; C < 10; C += 0.2) for (let A = 0.05; A < 10; A += 0.2) { const o = shape(k, 0, A, C, 0.5, PART); if (o) t = Math.max(t, o[0]); } return k + ' ' + t.toFixed(1); }).join(', ') : 'no helper');
ok('P5 planted: a place with no shape of its own (it falls to the plain box, under a landmark\'s height) turns M2 red', !!shape && !M2((k, v, A, C, r, P) => k === 'kitchen' ? (A > 1 && A < 9 && C > 1 && C < 9 ? [2, P.roofL] : null) : shape(k, v, A, C, r, P), keys));
const M3 = /if \(city2\) \{[^\n]*\n[^\n]*\n\s*else \{ b = paint\(gx, key, bx, by/.test(BS) && /var b = null, city2 = !!root\.VB_LAIRS;/.test(BS) && /if \(live\) wipeLive\(x, b, beat, u, fade\); else wipe\(/.test(BS);
ok('M3 the bosses\' module lays no picture of his place over the city where the painter is (the beat tracks in over the map itself)', M3);

/* ---------- F and L: the pages ---------- */
const menOf = b => { const band = [b.boss.kind].concat(b.crew || []); ((b.lair && b.lair.guards) || []).forEach(g => { for (let i = 0; i < (g.count | 0); i++) band.push(g.kind); }); return band; };
const optsOf = (b, extra) => { const band = menOf(b); return Object.assign({ seed: 11, kind: b.board, night: false, formation: null, deploy: false, auto: true,
  boss: { n: b.n, kind: b.boss.kind, name: b.boss.name || b.n, hp_x: +b.boss.hp_x || 1, look: b.boss.look || null, board: b.board, fixed: true },
  party: { band: band.slice(), count: band.length, days: (b.fixed && b.fixed.days) || 10, rolled: true, boss: true, faction: 'brigands' } }, extra || {}); };

(async () => {
  const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
  /* F: the fight's own page */
  const f = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, arm: 'window.FIGHT_OPTS={seed:3,speed:6,kind:"suburb",night:false}' });
  const errs = []; f.page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  for (let i = 0; i < 300; i++) { if (await f.page.evaluate(() => typeof FIGHT_UI !== 'undefined' && !!FIGHT_UI.board && 'bossBoards' in DB).catch(() => false)) break; await f.page.waitForTimeout(100); }
  const deal = (o) => f.page.evaluate((o) => { SEED = 11; try { FIGHT.setup(o); } catch (e) { return { err: String(e) }; } const S = FIGHT.S, B = S.boardDef;
    const conn = B.dress ? B.dress.walks : null;
    return { board: B.name, dress: B.dress || null, his: (B.cover || []).filter(c => c.boss).map(c => c.piece + '@' + c.tx + ',' + c.ty), conn, high: (B.dress && B.dress.highAt || []).map(t => S.terrain[t[1]][t[0]]),
      up: S.units.filter(u => u.side === 'them').map(u => ({ kind: u.kind, boss: !!u.boss, at: [u.x, u.y], lv: S.terrain[u.y][u.x] })) }; }, o);
  const fought = ACT.filter(b => b.boss && b.boss.kind && !MEET.has(b.n));
  const F1 = [];
  for (const b of fought) {
    const r = await deal(optsOf(b)), row = BB.bosses[b.n], mine = new Set(piecesOf(row));
    const okB = !!r.dress && r.dress.n === b.n && !r.dress.echo && r.his.length >= 4 && r.his.every(s => mine.has(s.split('@')[0])) && r.conn === true
      && (!(row.high || []).length || (r.dress.high >= 1 && r.high.every(h => h === 'height')))
      && (!(row.crew && row.crew.high) || r.up.filter(u => row.crew.high.indexOf(u.kind) >= 0).some(u => u.lv === 'height'))
      && (!(row.crew && row.crew.boss === 'high') || r.up.some(u => u.boss && u.lv === 'height'));
    F1.push({ n: b.n, ok: okB, board: r.board, his: r.his.length, high: r.dress && r.dress.high, fires: r.dress && r.dress.fires, err: r.err });
  }
  ok('F1 every boss who fights (' + fought.length + ') stands on his board dressed for him: four or more of his things, his raised things high, his shooters up, the board still walks', F1.every(x => x.ok),
     F1.filter(x => !x.ok).map(x => x.n + ' (' + JSON.stringify(x) + ')').join('; ') || F1.map(x => x.n.replace(/^THE /, '') + ' ' + x.his + (x.high ? '/' + x.high + 'h' : '') + (x.fires ? '/' + x.fires + 'f' : '')).join(', '));
  const plain = await deal({ seed: 11, kind: 'strip', night: false, formation: null, deploy: false, auto: true });
  ok('F2 an ordinary fight is never dressed', !plain.dress && plain.his.length === 0, plain.board);
  const pot = ACT.find(b => b.n === 'THE POT');
  const unrolled = await deal({ seed: 11, kind: 'strip', night: false, formation: null, deploy: false, auto: true, echo: { n: 'THE POT' } });
  ok('F3 no dressed board for a living boss outside his own fight: an echo the map did not roll on his fall deals plain', !unrolled.dress && unrolled.his.length === 0, unrolled.board);
  const echo = await deal({ seed: 11, kind: 'strip', night: false, formation: null, deploy: false, auto: true, echo: { n: 'THE TAP', fallen: true } });
  ok('F4 an echo rolled after he fell deals his things and no crew of his', !!echo.dress && echo.dress.echo && echo.dress.n === 'THE TAP' && echo.his.length >= 4 && !echo.dress.crew && echo.dress.high === 0, echo.dress ? echo.his.length + ' of his things, high ' + echo.dress.high : 'plain');
  const noFile = await f.page.evaluate((o) => { const k = DB.bossBoards; DB.bossBoards = null; let r = null; try { SEED = 11; FIGHT.setup(o); r = { dress: FIGHT.S.boardDef.dress || null }; } catch (e) { r = { err: String(e) }; } DB.bossBoards = k; return r; }, optsOf(pot));
  ok('F5 his fight with the dressing file missing deals plain and does not throw', !!noFile && !noFile.err && !noFile.dress, JSON.stringify(noFile));
  ok('F0 nothing threw on the fight\'s page', errs.length === 0, errs.join(' | '));
  await f.close();

  /* L1: the demo upright, THE POT found, his place in the city's painting */
  const d = await open({ profile: 'phone_portrait', fog: true }), page = d.page, fr = d.fr, e2s = [];
  page.on('pageerror', e => e2s.push(String(e).slice(0, 160)));
  for (let i = 0; i < 120; i++) { await page.waitForTimeout(500); if (await fr.evaluate(() => !!(window.__FRESH_START && window.__FRESH_START.at) && !!window.BohemiaHisMap && !!BohemiaHisMap.data() && !!window.BohemiaBosses && !!BohemiaBosses.data()).catch(() => false)) break; }
  const guard = setInterval(() => { fr.evaluate(() => { const b = document.querySelector('#roadcard button[data-road="0"]') || document.querySelector('#roadcard .rcb button'); if (b) b.click(); }).catch(() => {}); }, 700);
  await fr.evaluate(() => { const S = BohemiaHisMap.state(); if (!S.boss.found['THE POT']) { if (!S.boss.sign) BohemiaHisMap.placeSign(); BohemiaHisMap.readSign(); } });
  /* his own walk up to two blocks short of his door (the camera keeps the crew, so the crew goes where the pictures are) */
  const leaveTown = async () => { for (let k = 0; k < 3; k++) { const up = await fr.evaluate(() => { const sf = document.getElementById('settleFrame'); return !!sf && sf.style.display === 'block'; }).catch(() => false); if (!up) return;
    await page.waitForTimeout(900); const h = await page.$('#bohphone .bpctx.town .lv'); const b = h && await h.boundingBox(); if (b) await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); await page.waitForTimeout(1300); } };
  for (let i = 0; i < 80; i++) { const t = await fr.evaluate(() => ({ on: !!(window.__START_IN_TOWN), opened: !!(window.__START_IN_TOWN && window.__START_IN_TOWN.opened) })).catch(() => ({})); if (t.opened || (i > 12 && !t.on)) break; await page.waitForTimeout(500); }
  await leaveTown();
  const nearAt = await fr.evaluate(() => { const f = BohemiaHisMap.state().boss.found['THE POT']; const p = cityRoute(city.x, city.y, f.x, f.y); return p && p.length > 3 ? p[p.length - 3] : null; }).catch(() => null);
  if (nearAt) { await fr.evaluate((c) => { if (TRAVEL_SPEED === 0) travelSpeedSet(TRAVEL_SPEED_LAST || 1); try { travelSpeedSet(4); } catch (e) {} travelTo(0, 0, c); try { travelGoes(); } catch (e) {} }, nearAt);
    for (let i = 0; i < 160; i++) { await page.waitForTimeout(500); await leaveTown(); if (i > 4 && await fr.evaluate(() => !TRAVEL || TRAVEL.i >= TRAVEL.path.length).catch(() => true)) break; } }
  let painted = false, t0 = Date.now();
  for (let i = 0; i < 240 && !painted; i++) { await page.waitForTimeout(500); painted = await fr.evaluate(() => !!(window.VB_LAIRS && VB_LAIRS.painted('THE POT'))).catch(() => false); }
  const looks = [];
  for (const which of ['far', 'mid', 'close']) {
    const m = await fr.evaluate((which) => { try { camLetGo(); } catch (e) {}
      const zb = zoomBounds(), z = which === 'far' ? Math.max(zb[0] * 1.6, 0.3) : which === 'mid' ? 1.6 : Math.min(zb[1] * 0.98, 4.2);
      CZOOM = z; TW = TW0 * z; TH = TH0 * z; const l = BohemiaBosses.lairs().filter(q => q.n === 'THE POT')[0];
      for (let k = 0; k < 4; k++) { try { render(); } catch (e) {} const L = BohemiaHisMap.last(), p = iso(l.x, l.y, L.ox, L.oy); panX += CVW / 2 - p.sx; panY += CVH * 0.42 - (p.sy + TH * 0.5); }
      try { render(); } catch (e) {}
      const pl = (BohemiaBosses.last().drew.places || []).filter(q => q.n === 'THE POT')[0] || null;
      return { which, tw: +TW.toFixed(1), place: pl ? { w: pl.w, inCity: !!pl.inCity, painted: !!pl.painted } : null }; }, which);
    looks.push(m); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'L1_' + which + '.png'), scale: 'css' });
  }
  clearInterval(guard);
  ok('L1 the demo upright: THE POT found, his place goes into the city\'s own painting and stands exactly one block wide at the far, middle and close zooms, no picture laid on it',
     painted && looks.every(m => m.place && m.place.inCity && m.place.painted && Math.abs(m.place.w - Math.round(m.tw)) <= 1),
     'painted ' + painted + ' after ' + Math.round((Date.now() - t0) / 1000) + ' s; ' + looks.map(m => m.which + ' block ' + m.tw + ' px, his place ' + (m.place ? m.place.w + ' px' + (m.place.inCity ? ' in the city' : ' A PICTURE') : 'not drawn')).join('; '));
  ok('L0 nothing threw on the demo', e2s.length === 0, e2s.join(' | '));
  await d.close();
  console.log('\n' + pass + ' passed, ' + fail + ' failed\n');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
