#!/usr/bin/env node
/* THE MAN WHO PUNCHES IT OUT OF YOU (PERKS EIGHT, 12/6/26; VAMILY rule 531(b)(c)(d)(e), with 543's tree data for UI TEN).
   Paolo 12/6: 'I accidentally picked a perk I didn't want, that happens sometimes, and this is basically Iron Man mode so I can't go
   back to a previous save... maybe there's someone in town that can reset your perks... they just punch you in the face, and depending
   on how long you've had a perk, that's how many more batteries it takes for this guy... and maybe you have a debuff for one day'.
   Design: records/BOHEMIA_PERKS_SEVEN_THE_MAN_WHO_PUNCHES_IT_OUT_12_6_26.md, records/BOHEMIA_PERKS_SEVEN_THE_TREE_IN_THE_ENGINE_12_6_26.md.
   Built: records/BOHEMIA_PERKS_EIGHT_THE_PUNCH_BUILT_12_6_26.md.
     STATIC (node, no browser)
     D1 THE DATA: records/target/bb/the_punch.json stands in one real town (a base the map stands) in buildings a fortress has, draft,
        the quest hook named (null or a quest id); its daze is a temporary row of the injury table whose every effect the fight reads,
        and the browser's copy of the injury rows carries it; ours.json perk_punch_out (floor 10, rise 290, settle 22, a 1-day daze)
        sourced to 531; the one battery table carries the floor and the rise
     E1 THE TREE (BohemiaRoster.perkTree, rule 543): seven rows holding all 51 perks; for men at every point count with perks taken
        at random, a row is open iff the POINTS spent open it, a perk is 'taken' iff he has it, 'can' only in an open row with a point,
        never in a shut row; THE GIFTS open no row: the Lone Wolf's door (three bought, three given) opens rows 1 to 4 and his next point
        buys row 4 at most
     E2 THE BOOK: takePerk stamps the map's day and his level; the tree's 'held' is the days since
     E3 THE PRICE (531(d)): 10 the day he took it, rising every day he carries it, about 90 a week, about 220 a month, never past 300; a
        perk the book never saw is priced as held since day 1
     E4 THE UNDO: the perk off and exactly one point back, the stars and every other perk untouched; a gift goes too (PUNCH TWO 12/15,
        rule 531(g): what he walked in with is punched out like any perk; gates/what_he_walked_in_with_punches_out_gate.js); Natural
        with its raise waiting takes the raise with it, Natural with its raise taken refused ('used'); Street School that paid its point
        back at 11 refused ('paid'), taken at 11 or later free to go; a part's perk is never his to lose ('none')
     E5 THE PUNCH ON THE SAVED MAN (punchOut): the crew screen's climb record and the fight's hand-over (the company and the bench) lose
        the perk and the climb gains the point; a man the crew screen never saved is written as it would first save him, at his roll's level (the town
        holds a door's man with no level; measured in a fresh game: nothing is saved until CREW is first opened)
     E6 THE ORIGIN ROLL KEEPS THE GIFTS: the Lone Wolf's roll carries recover, lone_wolf, fearsome as gifts; a roll kept before 12/6 is
        mended from the origin's door
     ON THE PAGE (the town screen alone, his phone 390 x 844 and the cheap laptop 1366 x 768)
     A1 the Mob's bar on a real finger: his row (his face, his name, what he does); a finger on it opens HIS OWN sheet: him with a
        face and a name, his line; every man with a perk of his own, each perk a square of THE STANDARD's press (44) with its price;
        the gift priced at the dear end (PUNCH TWO: 300), never shown dead
     A11 his sheet stands on the glass whole, no scroll (no sheet in the town scrolls, Paolo 11/4; measured in his game: hung under
        the yard's own sheet the squares were off the glass), with the card filled too; every press a finger, never a scroll
     A2 nowhere else: the Church's bar, the Mob's clinic while the bar is open, the Reds' camp: no man at the end of the bar
     A3 one tap lights a perk and he says the trade (its name, the price, a day slow); nothing paid
     A4 the second tap pays exactly the price: the perk off the man's saved record and the fight's copy, the point back, a 1-day
        Ripped Ear on him in the company's condition (the fight reads it)
     A5 short of batteries: the second tap pays nothing, takes nothing, and he says so
     A6 the gift: a tap says he walked in with it and the top price (PUNCH TWO), nothing taken until the second tap
     A7 the Mob with no bar this game: he stands in the next building of his list it opened
     A8 THE STANDARD (rule 565): every word in his panel in the standard's faces, on its scale, nothing under the 10 floor
     A9 the crew screen (UI TEN's, only read): after the punch the man's tree shows the perk untaken and his point to spend
     A10 no page errors
   PLANT (--plant): a price curve that falls with the days (E3 red); an undo that hands back two points (E4 red).
   Run: node gates/the_man_who_punches_it_out_gate.js [--plant] [--static]. About 2 min. */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.resolve(__dirname, '..');
const PLANT = process.argv.includes('--plant'), STATIC = process.argv.includes('--static');
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };

const PU = J('records/target/bb/the_punch.json'), OURS = J('records/target/bb/ours.json'), INJ = J('records/target/bb/injuries.json'), BT = J('records/target/bb/battery_table.json');
const XP = J('records/target/bb/rules.json').experience, TREE = J('records/target/bb/perk_translation.json').rows, PERKS = J('records/target/bb/perks.json'), IMP = J('records/target/bb/implant_perks.json');
const FIGHT = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8'), CITY = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html'), 'utf8');
if (PLANT) { OURS.perk_punch_out = JSON.parse(JSON.stringify(OURS.perk_punch_out)); OURS.perk_punch_out.value.price_rise = -290; OURS.perk_punch_out.value.price_floor = 300;
  XP.per_level = JSON.parse(JSON.stringify(XP.per_level)); XP.per_level.value.perk_points = 2;
  console.log('=== PLANTED: the price falls with the days (E3 red), an undo hands back two points (E4 red) ==='); }

/* D1 */
(function () {
  const st = PU.stands.value, bases = (CITY.match(/var CT_BASES_BAKED = (\{[^\n]*\});/) || [])[1], B = bases ? JSON.parse(bases) : {};
  const fort = ['clinic', 'board', 'hall', 'stall', 'barber', 'bar', 'train', 'lot'];
  leg(!!B[st.town] && Array.isArray(st['in']) && st['in'].length && st['in'].every(k => fort.indexOf(k) >= 0) && PU.draft === true && (PU.needs_quest.value === null || typeof PU.needs_quest.value === 'string') && /555/.test(PU.needs_quest.why),
    'D1a he stands in ' + st.town + ' (a base the map stands), in the first of ' + st['in'].join(', ') + ' its mix opened; draft; the main quest\'s hook ' + JSON.stringify(PU.needs_quest.value));
  const row = INJ.rows.filter(r => r.id === PU.daze.value.row && r.kind === 'temporary')[0];
  const LI = fs.readFileSync(path.join(ROOT, 'engine/bohemia_long_injury.js'), 'utf8'), inl = (LI.match(/var TEMP = HASREQ[\s\S]*?:\s*(\{[\s\S]*?\n    \});/) || [])[1];
  let inline = null; try { inline = Function('return ' + inl)(); } catch (e) { inline = null; }
  leg(!!row && Object.keys(row.effects).every(k => FIGHT.indexOf(k) >= 0) && inline && inline[row.id] && JSON.stringify(inline[row.id].effects) === JSON.stringify(row.effects),
    'D1b the daze is the injury table\'s ' + (row ? row.name + ' (' + row.effects_text.join(', ') + ')' : '?') + ': every effect read by the fight, the browser carries the row');
  const P = OURS.perk_punch_out && OURS.perk_punch_out.value, rows = (BT.rows || {})['records/target/bb/ours.json'] || {};
  leg(!!P && !PLANT && P.price_floor === 10 && P.price_rise === 290 && P.settle_days === 22 && P.daze_days === 1 && /531/.test(OURS.perk_punch_out.source) && rows['perk_punch_out.value.price_floor'] === 10 && rows['perk_punch_out.value.price_rise'] === 290,
    'D1c ours.json perk_punch_out ' + JSON.stringify(P) + ', sourced to 531; the battery table carries the floor and the rise');
})();

/* the engine in node, its storage a plain object */
const mem = {}, LS = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; } };
const X = require(path.join(ROOT, 'engine/bohemia_roster.js')); X.localStorage = LS; const R = X.BohemiaRoster;
Object.assign(R.data, { ours: OURS, xp: XP, perkRows: TREE, perks: PERKS, implantPerks: IMP, rules: J('records/target/bb/rules.json') });
const clear = () => Object.keys(mem).forEach(k => delete mem[k]);
const rng = (s => () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; })(12345);

/* E1 */
(function () {
  clear(); const counts = [1, 2, 3, 4, 5, 6, 7].map(t => TREE.filter(r => r.tier === t).length);
  let bad = [], men = 0;
  for (let n = 0; n < 400; n++) {
    const m = { name: 'M' + n, perks: [], points: 0, level: 1 }, take = Math.floor(rng() * 11);
    for (let i = 0; i < take; i++) { const ch = R.perkChoices(m); if (!ch.length) break; m.points = 1; R.takePerk(m, ch[Math.floor(rng() * ch.length)].id, 1); }
    m.points = Math.floor(rng() * 3); men++;
    const t = R.perkTree(m, 10), spent = m.perks.length;
    t.rows.forEach(r => { if (r.open !== (r.tier <= spent + 1)) bad.push(m.name + ' row ' + r.tier + ' open ' + r.open);
      r.perks.forEach(p => { if ((p.state === 'taken') !== (m.perks.indexOf(p.id) >= 0)) bad.push(m.name + ' ' + p.id + ' ' + p.state);
        if (p.state === 'can' && (!r.open || !(m.points > 0))) bad.push(m.name + ' ' + p.id + ' can in ' + (r.open ? 'no points' : 'a shut row')); }); });
  }
  const t0 = R.perkTree({ name: 'X', perks: [], points: 1 }, 1);
  leg(t0.rows.length === 7 && t0.rows.map(r => r.perks.length).join() === counts.join() && t0.rows.reduce((a, r) => a + r.perks.length, 0) === 51 && t0.rows[0].perks.every(p => p.state === 'can' && p.icon && p.says !== undefined) && !bad.length,
    'E1a the tree: 7 rows of ' + counts.join('/') + ' = 51; ' + men + ' men at every point count: rows open by points spent, taken iff his, can only in an open row with a point', bad.slice(0, 3).join('; '));
  mem['bohemia.origin.roll.v1'] = JSON.stringify({ origin: 'wolf', men: [{ gifts: ['recover', 'lone_wolf', 'fearsome'] }] });
  const wolf = { name: 'YOU', main: true, level: 5, points: 1, perks: ['colossus', 'steel_brow', 'brawny', 'recover', 'lone_wolf', 'fearsome'], rolls: [] };
  const tw = R.perkTree(wolf, 10), top = Math.max.apply(null, R.perkChoices(wolf).map(r => r.tier));
  leg(tw.spent === 3 && tw.rows.filter(r => r.open).length === 4 && top === 4 && tw.free.join() === 'recover,lone_wolf,fearsome' && tw.rows[6].perks.filter(p => p.id === 'fearsome')[0].state === 'taken',
    'E1b the Lone Wolf (three bought, three given): spent ' + tw.spent + ', rows open ' + tw.rows.filter(r => r.open).length + ', his point buys row ' + top + ' at most; gifts ' + tw.free.join(', '));
})();

/* E2, E3 */
(function () {
  clear(); const m = { name: 'RAUL', perks: [], points: 1, level: 3 };
  R.takePerk(m, 'pathfinder', 20); const tk = R.takenOf(m, 'pathfinder'), t = R.perkTree(m, 27).rows[0].perks.filter(p => p.id === 'pathfinder')[0];
  leg(tk && tk.day === 20 && tk.lv === 3 && t && t.held === 7 && t.punch && t.punch.price === R.punchPrice(m, 'pathfinder', 27).price, 'E2 the book: taken day ' + (tk && tk.day) + ' at level ' + (tk && tk.lv) + '; the tree on day 27 says held ' + (t && t.held));
  const P = d => R.punchPrice(m, 'pathfinder', 20 + d).price, ps = [0, 1, 7, 30, 66, 100, 365, 5000].map(P);
  let rises = true; for (let d = 1; d < 400; d++) if (P(d) < P(d - 1)) rises = false;
  const u = { name: 'NEW', perks: ['dodge'], points: 0 };
  leg(ps[0] === 10 && rises && ps[2] >= 80 && ps[2] <= 100 && ps[3] >= 210 && ps[3] <= 235 && Math.max.apply(null, ps) <= 300 && P(1) > P(0) && R.punchPrice(u, 'dodge', 31).price === ps[3],
    'E3 the price by days held 0/1/7/30/66/100/365/5000: ' + ps.join('/') + '; never falls, never past 300; a perk the book never saw, held since day 1 (day 31: ' + R.punchPrice(u, 'dodge', 31).price + ')');
})();

/* E4 */
(function () {
  clear(); mem['bohemia.origin.roll.v1'] = JSON.stringify({ origin: 'wolf', men: [{ gifts: ['recover'] }] });
  const stars = { melee_skill: 2, hp: 1, resolve: 3 };
  const a = { name: 'A', perks: ['pathfinder', 'dodge', 'colossus'], points: 0, level: 4, stars: Object.assign({}, stars), rolls: [] };
  const r1 = R.undoPerk(a, 'dodge');
  const ok1 = r1.ok && a.points === 1 && a.perks.join() === 'pathfinder,colossus' && JSON.stringify(a.stars) === JSON.stringify(stars);
  const you = { name: 'YOU', main: true, perks: ['recover', 'colossus'], points: 0, level: 4, rolls: [] }, r2 = R.undoPerk(you, 'recover');
  const g = { name: 'G', perks: ['gifted'], points: 0, level: 3, rolls: [{ level: 3, gains: {}, pick: 4, perk: 'gifted' }, { level: 3, gains: {}, pick: 4 }] }, r3 = R.undoPerk(g, 'gifted');
  const g2 = { name: 'G2', perks: ['gifted'], points: 0, level: 3, rolls: [] }, r4 = R.undoPerk(g2, 'gifted');
  const s = { name: 'S', perks: ['student'], points: 0, level: 11, rolls: [] }, r5 = R.undoPerk(s, 'student');
  const s2 = { name: 'S2', perks: [], points: 1, level: 11, rolls: [] }; R.takePerk(s2, 'student', 50); const r6 = R.undoPerk(s2, 'student');
  const imp = { name: 'I', perks: ['dodge'], points: 0, level: 3, implants: [{ id: 'powered_knee', day: null }] }, r7 = R.undoPerk(imp, 'marches_on_it');
  leg(ok1 && r2.ok && r2.gift && you.points === 1 && you.perks.join() === 'colossus' && r3.ok && g.rolls.length === 1 && !g.rolls[0].perk && !r4.ok && r4.why === 'used' && !r5.ok && r5.why === 'paid' && r6.ok && !r7.ok && r7.why === 'none',
    'E4 the undo: dodge off, points 0 -> ' + a.points + ', the stars kept; a gift ' + (r2.ok ? 'goes, the point back' : r2.why) + '; Natural waiting ' + (r3.ok ? 'goes with its raise' : 'kept') + ', used ' + r4.why + '; Street School past 11 ' + r5.why + ', taken at 11 ' + (r6.ok ? 'goes' : r6.why) + '; a part\'s perk ' + r7.why);
})();

/* E5 */
(function () {
  clear();
  mem['bohemia.climb.v1'] = JSON.stringify({ RAUL: { xp: 2000, level: 5, points: 0, perks: ['pathfinder', 'dodge'], stats: { hp: 55 }, rolls: [], hurt: null } });
  mem['bohemia.company.v1'] = JSON.stringify([{ name: 'YOU', perks: [] }, { name: 'RAUL', perks: ['pathfinder', 'dodge'] }]);
  mem['bohemia.company.line.v1'] = JSON.stringify({ bench: [{ man: { name: 'RAUL', perks: ['pathfinder', 'dodge'] } }] });
  const man = { name: 'RAUL', perks: ['pathfinder', 'dodge'] }, r = R.punchOut(man, 'pathfinder', 40);
  const c = JSON.parse(mem['bohemia.climb.v1']).RAUL, co = JSON.parse(mem['bohemia.company.v1'])[1], bn = JSON.parse(mem['bohemia.company.line.v1']).bench[0].man;
  const ok = r.ok && c.perks.join() === 'dodge' && c.points === 1 && c.xp === 2000 && c.stats.hp === 55 && co.perks.join() === 'dodge' && bn.perks.join() === 'dodge' && man.perks.join() === 'dodge';
  mem['bohemia.origin.roll.v1'] = JSON.stringify({ origin: 'x', men: [{ level: 2 }, { name: 'DESI', level: 4 }] });   /* the town holds a door's man with no level: his roll's */
  const fresh = { name: 'DESI', perks: ['colossus', 'dodge'], stats: { hp: 50 } }, r2 = R.punchOut(fresh, 'colossus', 40), d = JSON.parse(mem['bohemia.climb.v1']).DESI;
  leg(ok && r2.ok && d && d.level === 4 && d.xp === R.xpFor(4) && d.perks.join() === 'dodge' && d.points === 2 && Array.isArray(d.rolls),
    'E5 the punch on the saved man: the climb ' + JSON.stringify({ perks: c.perks, points: c.points }) + ', the fight\'s copy ' + JSON.stringify(co.perks) + ', the bench ' + JSON.stringify(bn.perks) + '; a man never saved, written as the crew screen would: ' + JSON.stringify({ level: d && d.level, xp: d && d.xp, perks: d && d.perks, points: d && d.points }));
})();

/* E6 */
(function () {
  const src = fs.readFileSync(path.join(ROOT, 'engine/bohemia_origin_start.js'), 'utf8'), O = J('records/target/bb/origins.json');
  const wolf = O.origins.filter(o => o.door && o.door.men && o.door.men.some(m => m && m.gift_perks))[0];
  /* the roll, run as the browser runs it, its storage a plain object */
  const store = {}, win = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } } };
  const fn = new Function('window', 'localStorage', 'fetch', src.replace(/\}\)\(typeof window !== 'undefined' \? window : this\);?\s*$/, '})(window);'));
  fn(win, win.localStorage, () => Promise.reject(new Error('no fetch')));
  const OS = win.BohemiaOriginStart; Object.assign(OS.data, { origins: O, bgs: J('records/target/bb/backgrounds.json'), xp: XP, tiers: {}, ready: true, crew: [] });
  TREE.forEach(r => { OS.data.tiers[r.id] = r.tier; });
  const men = OS.roll(wolf.id, 777) || [], g = (men[0] && men[0].gifts) || [];
  store[OS.KEY] = JSON.stringify({ origin: wolf.id, seed: 1, men: [{ background: 'x', perks: ['recover'] }] }); OS.company(wolf.id);
  const mended = JSON.parse(store[OS.KEY]).men[0].gifts || [];
  leg(g.join() === wolf.door.men[0].gift_perks.join() && mended.join() === g.join(), 'E6 ' + wolf.id + '\'s roll keeps its gifts (' + g.join(', ') + '); a roll kept before them is mended (' + mended.join(', ') + ')');
})();

function serve() {
  const types = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.css': 'text/css', '.svg': 'image/svg+xml', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2' };
  const srv = http.createServer((q, s) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    fs.readFile(f, (e, b) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); s.end(b); }); });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}
const SEED = () => { if (sessionStorage.getItem('__w')) return; sessionStorage.setItem('__w', 1); localStorage.clear();
  localStorage.setItem('bohemia.company.v1', JSON.stringify([{ name: 'YOU', look: 'cast_apron', main: true, gear: {}, stats: { hp: 60 }, perks: ['colossus', 'fast_adaptation', 'recover'] }, { name: 'RAUL', look: 'cast_shortcoat', gear: {}, stats: { hp: 55 }, perks: ['pathfinder', 'dodge'] }, { name: 'DESI', look: 'cast_skirt', gear: {}, stats: { hp: 50 }, perks: [] }]));
  localStorage.setItem('bohemia.climb.v1', JSON.stringify({ YOU: { xp: 1000, level: 4, points: 0, perks: ['colossus', 'fast_adaptation', 'recover'], rolls: [] }, RAUL: { xp: 2000, level: 5, points: 0, perks: ['pathfinder', 'dodge'], rolls: [] }, DESI: { xp: 0, level: 1, points: 0, perks: [], rolls: [] } }));
  localStorage.setItem('bohemia.origin.roll.v1', JSON.stringify({ origin: 'wolf', men: [{ gifts: ['recover'] }] }));
  localStorage.setItem('bohemia.perks.taken.v1', JSON.stringify({ YOU: { colossus: { day: 2, lv: 2 }, fast_adaptation: { day: 30, lv: 3 } }, RAUL: { pathfinder: { day: 20, lv: 2 }, dodge: { day: 39, lv: 4 } } })); };
async function surface(b, PORT, vp, tag, errs) {
  console.log('\n-- the town screen, ' + tag + ' ' + vp.width + ' x ' + vp.height + ' --');
  const LAP = vp.width > 900, SHOT = process.env.PUNCH_SHOT || null;
  const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: SHOT ? 2 : 1, isMobile: !LAP, hasTouch: !LAP });
  const p = await ctx.newPage(); p.on('pageerror', e => errs.push(tag + ' town: ' + e.message));
  await p.addInitScript(SEED);
  await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
  await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.BohemiaThePunch && BohemiaThePunch.ready(), null, { timeout: 30000 });
  const open = async (pl, cash) => { await p.evaluate(([pl, c]) => BohemiaSettlement.open({ place: pl, traits: [], batteries: c, day: 40 }), [pl, cash]); await p.waitForTimeout(2500); };
  const press = async (x, y) => { if (LAP) await p.mouse.click(x, y); else await p.touchscreen.tap(x, y); };
  /* a real finger on the building's drawn box: its middle first, then across it (a man in the crowd can stand at its middle) */
  const finger = async k => { for (const [fx, fy] of [[.5, .5], [.5, .25], [.3, .3], [.7, .3], [.5, .75], [.25, .6], [.75, .6]]) {
      const r = await p.evaluate(([k, fx, fy]) => { if (!BohemiaSettlement.where(k)) return null; const b = BohemiaSettlement._box(k), V = BohemiaSettlement._view(), sc = document.getElementById('scene').getBoundingClientRect();
        return { x: sc.left + V.ox + (b[0] + (b[2] - b[0]) * fx) * V.s, y: sc.top + V.oy + (b[1] + (b[3] - b[1]) * fy) * V.s }; }, [k, fx, fy]);
      if (!r) return null; await p.waitForTimeout(300); await press(r.x, r.y); await p.waitForTimeout(1300);
      if (await p.evaluate(() => BohemiaSettlement.state.open) === k) return k;
      await p.keyboard.press('Escape'); await p.waitForTimeout(500); }
    return null; };
  const PN = () => p.evaluate(() => { const e = document.getElementById('punch'); return e ? { said: (document.getElementById('punchsay') || {}).textContent, who: (e.querySelector('.u-who') || {}).textContent, face: !!e.querySelector('canvas.face'), card: (document.getElementById('punchcard') || {}).innerText || '',
    cells: [...e.querySelectorAll('button.pmk')].map(c => { const r = c.getBoundingClientRect(); return { man: c.dataset.man, perk: c.dataset.perk, price: +c.dataset.price, why: c.dataset.why, w: Math.round(r.width), h: Math.round(r.height), dead: c.classList.contains('u-dead') }; }) } : null; });
  /* a finger, never a scroll: no sheet in the town scrolls (Paolo 11/4), so what he cannot see he cannot press */
  const tapCell = async (man, perk) => { const h = await p.$('#punch button.pmk[data-man="' + man + '"][data-perk="' + perk + '"]'); if (!h) return false; const bb = await h.boundingBox(); if (!bb) return false; await press(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.waitForTimeout(900); return true; };
  const tapHim = async () => { const h = await p.$('#punchman'); if (!h) return false; const bb = await h.boundingBox(); if (!bb) return false; await press(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.waitForTimeout(1200); return (await p.evaluate(() => BohemiaSettlement.state.open)) === 'punch'; };
  /* his sheet on the glass whole: the sheet holds it without a scroll and every square is inside the glass */
  const whole = () => p.evaluate(() => { const sh = document.getElementById('sheet'), r = sh.getBoundingClientRect(), cs = [...document.querySelectorAll('#punch button.pmk')].map(c => c.getBoundingClientRect());
    return { fits: sh.scrollHeight <= sh.clientHeight + 1, h: Math.round(sh.clientHeight), content: sh.scrollHeight, glass: innerHeight, inside: cs.every(c => c.top >= r.top - 1 && c.bottom <= Math.min(r.bottom, innerHeight) + 1 && c.right <= innerWidth + 1) }; });
  const bats = () => p.evaluate(() => BohemiaSettlement._bats());
  const saved = () => p.evaluate(() => ({ climb: JSON.parse(localStorage.getItem('bohemia.climb.v1') || '{}'), co: JSON.parse(localStorage.getItem('bohemia.company.v1') || '[]'), w: BohemiaCondition.wounded().map(w => ({ n: w.name, left: w.left, of: w.of, row: w.injury && w.injury.fresh && w.injury.fresh.id })) }));
  const MOB = { tier: 'fortress', name: 'Mob', mixFor: 'Mob', mix: ['smith', 'armourer', 'bar', 'clinic'], shops: ['smith', 'armourer', 'bar', 'clinic'], posts: [] };
  try {
    /* A1 */
    await open(MOB, 400); const k1 = await finger('bar'), row = await p.evaluate(() => { const e = document.getElementById('punchman'); return e ? e.innerText.replace(/\s+/g, ' ') : null; }), him = await tapHim(), a1 = await PN(), w1 = await whole();
    const you = a1 ? a1.cells.filter(c => c.man === 'YOU') : [], raul = a1 ? a1.cells.filter(c => c.man === 'RAUL') : [];
    leg(k1 === 'bar' && /PRIZEFIGHTER/.test(row || '') && him && a1 && a1.face && /PRIZEFIGHTER/.test(a1.who) && /one punch/i.test(a1.said) && you.length === 3 && raul.length === 2 && !a1.cells.some(c => c.man === 'DESI') && a1.cells.every(c => c.w <= 52 && c.h <= 60 && c.w >= 44)
      && !you.filter(c => c.perk === 'recover')[0].dead && you.filter(c => c.perk === 'recover')[0].price === 300 && you.filter(c => c.perk === 'colossus')[0].price === 248 && raul.filter(c => c.perk === 'dodge')[0].price === 23,
      'A1 ' + tag + ': the Mob\'s bar by a real finger, his row "' + row + '", a finger on it opens his own sheet: "' + (a1 && a1.who) + '", a face; YOU ' + you.map(c => c.perk + ':' + (c.dead ? 'DEAD' : c.price)).join(' ') + ', RAUL ' + raul.map(c => c.perk + ':' + c.price).join(' ') + ', DESI none; squares ' + (a1 ? Math.max.apply(null, a1.cells.map(c => c.w)) + ' x ' + Math.max.apply(null, a1.cells.map(c => c.h)) : '?'));
    leg(w1.fits && w1.inside, 'A11 ' + tag + ': his sheet on the glass whole, no scroll: content ' + w1.content + ' in ' + w1.h + ' (the glass ' + w1.glass + '), every square inside it');
    if (SHOT) { await p.waitForTimeout(300); await p.screenshot({ path: SHOT + '_' + tag + '_1_him.png' }); }
    /* A8 the standard, on the panel as drawn */
    const a8 = await p.evaluate(() => { const S = (getComputedStyle(document.documentElement).getPropertyValue('--u-scale').trim() || '').split(/\s+/).map(Number), out = { faces: {}, sizes: {}, off: 0, under: 0 };
      document.getElementById('punch').querySelectorAll('*').forEach(e => { if (![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1)) return; const st = getComputedStyle(e), f = st.fontFamily.split(',')[0].replace(/["']/g, '').trim(), sz = Math.round(parseFloat(st.fontSize) * 2) / 2;   /* the scale as the page states it at this size (the laptop's is the phone's x1.2) */
        out.faces[f] = 1; out.sizes[sz] = 1; if (S.indexOf(sz) < 0) { out.off++; (out.offs = out.offs || []).push(sz + ' ' + st.fontSize + ' ' + e.className); } if (sz < S[0]) out.under++; }); out.faces = Object.keys(out.faces); out.sizes = Object.keys(out.sizes); out.scale = S; return out; });
    leg(a8.faces.every(f => /^Bohemia(Casing|ROM|Body)$/.test(f)) && !a8.off && !a8.under, 'A8 ' + tag + ': THE STANDARD in his panel: faces ' + a8.faces.join(', ') + ', sizes ' + a8.sizes.join(', ') + ' (the scale ' + JSON.stringify(a8.scale) + ', off it ' + a8.off + ', under its floor ' + a8.under + ')', (a8.offs || []).slice(0, 4).join(' | '));
    /* A3 */
    const b3 = await bats(); await tapCell('RAUL', 'pathfinder'); const a3 = await PN(), b3b = await bats(), s3 = await saved();
    leg(/KNOWS THE BLOCK/.test(a3.said) && /183 batteries/.test(a3.said) && /slow for a day/i.test(a3.said) && /TAP IT AGAIN/.test(a3.card) && /Ripped Ear/.test(a3.card) && b3 === b3b && s3.climb.RAUL.perks.indexOf('pathfinder') >= 0,
      'A3 ' + tag + ': one tap: "' + a3.said.slice(0, 90) + '"; card "' + a3.card.replace(/\s+/g, ' ').slice(0, 80) + '..."; paid ' + (b3 - b3b));
    const w3 = await whole(); leg(w3.fits && w3.inside, 'A11b ' + tag + ': with the card filled, still whole: content ' + w3.content + ' in ' + w3.h);
    if (SHOT) { await p.waitForTimeout(300); await p.screenshot({ path: SHOT + '_' + tag + '_2_trade.png' }); }
    /* A4 */
    await tapCell('RAUL', 'pathfinder'); const a4 = await PN(), b4 = await bats(), s4 = await saved(), w4 = s4.w.filter(w => w.n === 'RAUL')[0], co4 = s4.co.filter(m => m.name === 'RAUL')[0];
    leg(b3 - b4 === 183 && s4.climb.RAUL.perks.join() === 'dodge' && s4.climb.RAUL.points === 1 && co4 && co4.perks.join() === 'dodge' && w4 && /(^|:)ripped_ear$/.test(w4.row) && w4.left === 1 && /is gone/.test(a4.said) && !a4.cells.some(c => c.man === 'RAUL' && c.perk === 'pathfinder'),
      'A4 ' + tag + ': the second tap: paid ' + (b3 - b4) + ', RAUL\'s climb ' + JSON.stringify({ perks: s4.climb.RAUL.perks, points: s4.climb.RAUL.points }) + ', the fight\'s copy ' + JSON.stringify(co4 && co4.perks) + ', ' + JSON.stringify(w4) + '; "' + a4.said.slice(0, 70) + '"');
    if (SHOT) { await p.waitForTimeout(300); await p.screenshot({ path: SHOT + '_' + tag + '_3_done.png' }); }
    /* A5: YOU's Colossus is 248, he has 217 */
    await tapCell('YOU', 'colossus'); await tapCell('YOU', 'colossus'); const a5 = await PN(), b5 = await bats(), s5 = await saved();
    leg(b5 === b4 && s5.climb.YOU.perks.indexOf('colossus') >= 0 && /You've got/.test(a5.said), 'A5 ' + tag + ': short (' + b5 + ' of 248): nothing paid, nothing taken, "' + a5.said.slice(0, 70) + '"');
    /* A6 */
    await tapCell('YOU', 'recover'); const a6 = await PN(), s6 = await saved();
    leg(/You walked in with CATCH YOUR BREATH/.test(a6.said) && /costs the most/.test(a6.said) && !/Nobody taught/.test(a6.said) && s6.climb.YOU.perks.indexOf('recover') >= 0 && /CAME WITH IT/.test(a6.card) && /TOP PRICE/.test(a6.card),
      'A6 ' + tag + ': the gift, one tap: "' + a6.said.slice(0, 90) + '", nothing taken yet (PUNCH TWO: the second tap would)');
    /* A2 */
    const nowhere = [];
    await open({ tier: 'town', name: 'Church', mixFor: 'Church', mix: ['bar', 'clinic'], shops: ['bar', 'clinic'], posts: [] }, 400); if (await p.evaluate(() => BohemiaSettlement._sheet('bar') !== null && !!document.getElementById('punchman'))) nowhere.push('Church bar');
    if (await p.evaluate(() => { BohemiaSettlement._sheet('punch'); return !!document.getElementById('punch'); })) nowhere.push('Church, his sheet');
    await open(MOB, 400); if (await p.evaluate(() => BohemiaSettlement._sheet('clinic') !== null && !!document.getElementById('punchman'))) nowhere.push('Mob clinic');
    await open({ tier: 'camp', name: 'Reds', mixFor: 'Reds', mix: ['clinic'], shops: [], posts: [] }, 400); if (await p.evaluate(() => !!document.getElementById('punchman') || !!document.getElementById('punch'))) nowhere.push('Reds camp');
    leg(!nowhere.length, 'A2 ' + tag + ': nowhere else (the Church\'s bar, the Mob\'s clinic while its bar is open, the Reds\' camp)', nowhere.join(', '));
    /* A7 */
    await open({ tier: 'fortress', name: 'Mob', mixFor: 'Mob', mix: ['smith', 'clinic', 'train'], shops: ['smith', 'clinic', 'train'], posts: [] }, 400);
    const a7 = await p.evaluate(() => BohemiaThePunch.building()), k7 = await finger(a7 || 'train'), h7 = await tapHim(), p7 = await PN();
    leg(a7 === 'train' && k7 === 'train' && h7 && p7 && p7.cells.length > 0, 'A7 ' + tag + ': the Mob with no bar this game: he stands in ' + a7 + ', found by a finger: ' + (p7 ? p7.cells.length + ' perks' : 'not there'));
  } finally { await ctx.close(); }
}
async function crew(b, PORT, errs) {
  console.log('\n-- the crew screen after a punch (UI TEN\'s, read only) --');
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }), q = await ctx.newPage(); q.on('pageerror', e => errs.push('crew: ' + e.message));
  try {
    await q.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_ROSTER_SCREEN.html', { waitUntil: 'load' });
    await q.waitForFunction(() => window.BohemiaRosterScreen && BohemiaRosterScreen.state && BohemiaRosterScreen.state.crew && BohemiaRosterScreen.state.crew.length > 1, null, { timeout: 30000 }).catch(() => {});
    const a9 = await q.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew[1]; if (!m) return null;
      const c = JSON.parse(localStorage.getItem('bohemia.climb.v1') || '{}'), r = c[m.name] || {}; r.xp = BohemiaRoster.xpFor(3); r.level = 3; r.points = 0; r.perks = ['pathfinder', 'dodge']; r.rolls = []; c[m.name] = r; localStorage.setItem('bohemia.climb.v1', JSON.stringify(c));
      const pr = BohemiaRoster.punchOut({ name: m.name, perks: ['pathfinder', 'dodge'] }, 'pathfinder', 40);
      BohemiaRosterScreen.open({ day: 40, view: 'man', select: m.name }); return { name: m.name, pr: pr }; });
    await q.waitForTimeout(1200);
    const t9 = await q.evaluate(n => { const S = BohemiaRosterScreen.state, m = S.crew.filter(x => x.name === n)[0], pk = document.querySelector('#ptree .pk[data-perk="pathfinder"]'), dg = document.querySelector('#ptree .pk[data-perk="dodge"]'), hd = document.querySelector('#ptree .phd em');
      return { perks: m && m.perks, points: m && m.points, path: pk ? pk.className : null, dodge: dg ? dg.className : null, head: hd ? hd.textContent : null }; }, a9 && a9.name);
    leg(a9 && a9.pr.ok && t9.points === 1 && t9.perks.join() === 'dodge' && /\b(can|open)\b/.test(t9.path || '') && /\bhad\b/.test(t9.dodge || '') && /1 POINT/.test(t9.head || ''),
      'A9 the crew screen reads the punch: ' + (a9 && a9.name) + ' ' + JSON.stringify({ perks: t9.perks, points: t9.points }) + ', KNOWS THE BLOCK "' + t9.path + '", the tree\'s head "' + t9.head + '"');
  } finally { await ctx.close(); }
}

(async () => {
  if (!STATIC) {
    const srv = await serve(), PORT = srv.address().port, { chromium } = require('playwright'), b = await chromium.launch(), errs = [];
    try { await surface(b, PORT, { width: 390, height: 844 }, 'phone', errs); await surface(b, PORT, { width: 1366, height: 768 }, 'laptop', errs); await crew(b, PORT, errs); }
    finally { await b.close(); srv.close(); }
    leg(errs.length === 0, 'A10 no page errors', errs.slice(0, 3).join(' | '));
  }
  console.log('=== THE MAN WHO PUNCHES IT OUT GATE: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('  FAIL threw: ' + (e && e.stack || e)); console.log('=== THE MAN WHO PUNCHES IT OUT GATE: ' + pass + ' passed, ' + (fail + 1) + ' failed ==='); process.exit(1); });
