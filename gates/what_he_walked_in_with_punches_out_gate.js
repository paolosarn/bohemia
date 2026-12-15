#!/usr/bin/env node
/* WHAT HE WALKED IN WITH PUNCHES OUT TOO (PUNCH TWO, 12/15/26; VAMILY rule 531(g) amended, ask row 1203).
   Paolo 12/15, his screen records/paolo_screens/PAOLO_CANT_PUNCH_OUT_LONE_WOLF_12_15_26.png (SUNNY CARRASCO, OLD PRIZEFIGHTER: 'Nobody
   taught you that one. I can't punch out what you walked in with.' over his main man's LONE WOLF, the gifts greyed on the row):
   'im trying to punch out lone wolf on my main guy and it wont let me i dont like that'.
   The ruling: a gift (a perk a man came with, his origin's or his background's, the main man's included) is punched out like any perk
   and gives him a perk point to spend; it sits at the dear end of the price curve (531(d)) because it was his from the start; the
   daze (531(e)) is the same; the two taps (531(a)) hold. Only the STARS (531(b)) never change. Record:
   records/BOHEMIA_PUNCH_TWO_WHAT_HE_WALKED_IN_WITH_12_15_26.md.
     STATIC (node, the engine as the browser runs it, its storage a plain object)
     G1 THE OLD REFUSAL IS GONE: the_punch.json has no 'free', 'free_you', 'came_with', 'gift_short' and no line that says he cannot
        punch out what a man walked in with, anywhere in the words, the punch's engine or the roster's; undoWhy has no 'free'; the new
        lines (pick_gift, pick_gift_you, card_held_gift) are there, draft:true, and say he will do it and it costs the most
     G2 THE GIFT IS OFFERED AT THE DEAR END: his main man (the Lone Wolf, three bought and three given) at day 7: every gift punchable
        (why null, gift true) at the floor plus the rise (300); his bought perks on the curve (79 at six days); a gift never cheaper than
        a bought perk at any day; ours.json perk_punch_out.gift_at sourced to 531(g)
     G3 THE PUNCH TAKES IT AND A POINT COMES BACK: punchOut(YOU, lone_wolf): his saved climb without it and one more point, the fight's
        copy (bohemia.company.v1) and the bench without it, his kept roll's perks and gifts without it, his other two gifts still gifts
     G4 THE POINT SPENDS LIKE ANY POINT: the rows he has open do not move; the point takes a perk; a gift punched out and bought back
        counts as a point spent (rows open by it)
     G5 THE STARS NEVER CHANGE: his stars on the climb and on the roll, and his stats, the same after the punch as before
     G6 NOTHING ELSE BREAKS: the origin's mend never puts a punched gift back on a reload; the fight reads LONE WOLF only off the man's own
        perks (PK), and the company the roster hands the fight from his saved climb carries no LONE WOLF; nothing outside the origin's
        door and the roster reads a man's gifts; the Lone Wolf origin's own rules (one man, the avatar, his caps) are not perks
     ON THE PAGE (the town screen in a frame as the game holds it, at his three glasses: a phone upright 390 x 844, on its side 844 x 390,
     the widescreen 1920 x 1080)
     B1 the Mob's bar, his sheet: YOU's LONE WOLF a live square with its price (300), not greyed, no GIFT on any square
     B2 one tap: his line says YOU walked in with LONE WOLF, it costs the most, 300; the card says CAME WITH IT; nothing paid
     B3 the second tap: 300 paid, LONE WOLF off YOU's climb, the fight's copy and the roll, one point back, a 1-day Ripped Ear on YOU,
        his line says it is gone and the point is back
     B4 his sheet whole on the glass, no scroll, every square inside it
     B5 the crew screen after it (phone): YOU's tree shows LONE WOLF untaken and his point to spend
     B6 no page errors
   PLANT (--plant: each alone, --plant=<name> for one): refuse, the old refusal back in undoWhy (G2, G3 red); curve, a gift priced on
   the curve (gift_at 0: G2 red); nopoint, a gift's punch with no point back (G3 red); stars, the punch wiping his stars (G5 red); line,
   the old refusal line back in the words (G1 red). A planted run exits red and says which legs each plant turned.
   Run: node gates/what_he_walked_in_with_punches_out_gate.js [--plant] [--static]. PUNCH_SHOT=<prefix> saves the pages. About 90 s. */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.resolve(__dirname, '..');
const PL = (process.argv.filter(a => /^--plant=/.test(a))[0] || '').slice(8), PLANT_ALL = process.argv.includes('--plant'), STATIC = process.argv.includes('--static') || !!PL || PLANT_ALL;
/* --plant: each plant on its own (one does not hide another), each must turn its own leg red */
const PLANTS = { refuse: ['G2', 'G3'], curve: ['G2'], nopoint: ['G3'], stars: ['G5'], line: ['G1'] };
if (PLANT_ALL) {
  const cp = require('child_process'); let bit = 0;
  Object.keys(PLANTS).forEach(k => { const r = cp.spawnSync(process.execPath, [__filename, '--plant=' + k], { encoding: 'utf8' }), out = r.stdout || '';
    const red = (out.match(/^  FAIL (G\d)/mg) || []).map(x => x.slice(7)), ok = PLANTS[k].every(g => red.indexOf(g) >= 0);
    if (ok) bit++; console.log('  FAIL (planted ' + k + ') red: ' + (red.join(', ') || 'nothing') + (ok ? '  -- it bit ' + PLANTS[k].join(', ') : '  -- DID NOT BITE ' + PLANTS[k].join(', '))); });
  console.log('=== WHAT HE WALKED IN WITH GATE (--plant): ' + bit + ' of ' + Object.keys(PLANTS).length + ' plants bit; a planted run is red ===');
  process.exit(1);
}
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const TXT = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined && !ok ? '  [' + why + ']' : '')); };

const PU = J('records/target/bb/the_punch.json'), OURS = J('records/target/bb/ours.json');
const XP = J('records/target/bb/rules.json').experience, TREE = J('records/target/bb/perk_translation.json').rows, PERKS = J('records/target/bb/perks.json'), IMP = J('records/target/bb/implant_perks.json');
let ROSTER_SRC = TXT('engine/bohemia_roster.js');
const PUNCH_SRC = TXT('engine/bohemia_the_punch.js'), FIGHT = TXT('slices/BOHEMIA_FIGHT.html');
if (PL) {
  console.log('=== PLANTED: ' + PL + ' ===');
  const swap = (a, b) => { if (ROSTER_SRC.indexOf(a) < 0) throw new Error('the plant ' + PL + ' found nothing to change'); ROSTER_SRC = ROSTER_SRC.replace(a, b); };
  if (PL === 'refuse') swap("if (!m || (m.perks || []).indexOf(id) < 0) return 'none';", "if (!m || (m.perks || []).indexOf(id) < 0) return 'none'; if (giftsOf(m).indexOf(id) >= 0) return 'free';");
  if (PL === 'nopoint') swap("m.points = (m.points | 0) + ((D.xp && D.xp.per_level && D.xp.per_level.value.perk_points) || 1);", "m.points = (m.points | 0) + (gift ? 0 : ((D.xp && D.xp.per_level && D.xp.per_level.value.perk_points) || 1));");
  if (PL === 'stars') swap("rec.perks = m.perks; rec.points = m.points;", "rec.perks = m.perks; rec.points = m.points; if (rec.stars) rec.stars = {};");
  if (PL === 'curve') { OURS.perk_punch_out = JSON.parse(JSON.stringify(OURS.perk_punch_out)); OURS.perk_punch_out.value.gift_at = 0; }
  if (PL === 'line') PU.words.value.free_you = "Nobody taught you that one. I can't punch out what you walked in with.";
}

/* G1 */
(function () {
  const w = PU.words.value, gone = ['free', 'free_you', 'came_with', 'gift_short'].filter(k => k in w);
  const NO = /can'?t punch out what|cannot punch out what|nobody taught (you|\{man\}) that one/i;
  const words = JSON.stringify(PU.words.value), said = [['the words', words], ['the punch', PUNCH_SRC], ['the roster', ROSTER_SRC]].filter(x => NO.test(x[1])).map(x => x[0]);
  const why = (ROSTER_SRC.match(/function undoWhy\(m, id\) \{[\s\S]*?\n  \}/) || [''])[0];
  const fresh = ['pick_gift', 'pick_gift_you', 'card_held_gift'].filter(k => typeof w[k] === 'string' && w[k].length);
  leg(!gone.length && !said.length && !/'free'/.test(why) && fresh.length === 3 && /TOP PRICE/.test(w.card_held_gift) && !('card_gift' in w) && PU.draft === true && /walked in with/i.test(w.pick_gift_you) && /costs the most/i.test(w.pick_gift_you) && /\{price\}/.test(w.pick_gift_you) && /\{PERK\}/.test(w.pick_gift) && /\{Man\}/.test(w.pick_gift),
    'G1 the old refusal is gone (keys left: ' + (gone.join(', ') || 'none') + '; the line said in: ' + (said.join(', ') || 'nowhere') + '; undoWhy has no free); his new line: "' + String(w.pick_gift_you).slice(0, 80) + '..."',
    'keys ' + gone.join(',') + ' said ' + said.join(','));
})();

/* the engine in node, its storage a plain object (loaded from its text so a plant can bite) */
const mem = {}, LS = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; } };
const win = { localStorage: LS };
new Function('window', 'globalThis', 'module', 'require', ROSTER_SRC)(win, win, undefined, undefined);
const R = win.BohemiaRoster;
Object.assign(R.data, { ours: OURS, xp: XP, perkRows: TREE, perks: PERKS, implantPerks: IMP, rules: J('records/target/bb/rules.json') });
const clear = () => Object.keys(mem).forEach(k => delete mem[k]);
const STARS = { melee_skill: 3, melee_defense: 3, ranged_defense: 3 }, STATS = { hp: 70, fatigue: 110, resolve: 60, initiative: 110, melee_skill: 70, ranged_skill: 40, melee_defense: 15, ranged_defense: 12 };
const BOUGHT = ['colossus', 'steel_brow', 'brawny'], GIFTS = ['recover', 'lone_wolf', 'fearsome'];
const seedWolf = () => { clear();
  mem['bohemia.origin.roll.v1'] = JSON.stringify({ origin: 'wolf', seed: 7, men: [{ background: 'hedge_knight', level: 4, stars: STARS, stats: STATS, perks: BOUGHT.concat(GIFTS), gifts: GIFTS.slice() }] });
  mem['bohemia.climb.v1'] = JSON.stringify({ YOU: { xp: R.xpFor(4), level: 4, points: 0, perks: BOUGHT.concat(GIFTS), stats: Object.assign({}, STATS), stars: Object.assign({}, STARS), rolls: [] } });
  mem['bohemia.company.v1'] = JSON.stringify([{ name: 'YOU', main: true, perks: BOUGHT.concat(GIFTS) }]);
  mem['bohemia.company.line.v1'] = JSON.stringify({ bench: [] }); };

/* G2 */
(function () {
  seedWolf(); const P = OURS.perk_punch_out.value, top = P.price_floor + P.price_rise;
  const list = R.punchable({ name: 'YOU', main: true }, 7), by = {}; list.forEach(p => { by[p.id] = p; });
  const gifts = GIFTS.map(id => by[id] || {}), bought = BOUGHT.map(id => by[id] || {});
  let never = true; for (let d = 1; d < 500; d += 7) { const g = R.punchPrice({ name: 'YOU', main: true }, 'lone_wolf', d).price; BOUGHT.forEach(id => { if (R.punchPrice({ name: 'YOU', main: true }, id, d).price > g) never = false; }); }
  leg(gifts.every(p => p.gift === true && p.why === null && p.price === top) && bought.every(p => !p.gift && p.why === null && p.price === 79) && never && P.gift_at === 1 && /531\(g\)/.test(OURS.perk_punch_out.why),
    'G2 his gifts offered at the dear end: ' + gifts.map(p => p.id + ':' + p.price + (p.why ? '(' + p.why + ')' : '')).join(' ') + '; his bought ones on the curve: ' + bought.map(p => p.id + ':' + p.price).join(' ') + '; a gift never cheaper than a bought perk on any day ' + never,
    JSON.stringify(list.map(p => [p.id, p.price, p.gift, p.why])));
})();

/* G3, G4, G5 */
(function () {
  seedWolf();
  const before = JSON.parse(mem['bohemia.climb.v1']).YOU, rollBefore = JSON.parse(mem['bohemia.origin.roll.v1']).men[0];
  const man = { name: 'YOU', main: true, perks: BOUGHT.concat(GIFTS) }, r = R.punchOut(man, 'lone_wolf', 7);
  const c = JSON.parse(mem['bohemia.climb.v1']).YOU, co = JSON.parse(mem['bohemia.company.v1'])[0], ro = JSON.parse(mem['bohemia.origin.roll.v1']).men[0];
  leg(r.ok && r.gift && c.points === before.points + 1 && c.perks.indexOf('lone_wolf') < 0 && c.perks.length === 5 && co.perks.indexOf('lone_wolf') < 0 && ro.perks.indexOf('lone_wolf') < 0 && ro.gifts.join() === 'recover,fearsome' && man.perks.indexOf('lone_wolf') < 0
      && R.giftsOf({ name: 'YOU', main: true }).join() === 'recover,fearsome',
    'G3 the punch takes LONE WOLF: ' + JSON.stringify(r) + '; climb points ' + before.points + ' -> ' + c.points + ', perks ' + c.perks.join(',') + '; the fight\'s copy ' + co.perks.join(',') + '; the roll\'s gifts ' + (ro.gifts || []).join(','));
  /* G4 */
  const m = { name: 'YOU', main: true, level: 4, points: c.points, perks: c.perks.slice(), rolls: [] }, spent0 = R.spentOf(m), open0 = R.perkTree(m, 7).rows.filter(x => x.open).length;
  const took = R.takePerk(m, 'pathfinder', 7), spent1 = R.spentOf(m), open1 = R.perkTree(m, 7).rows.filter(x => x.open).length;
  const g = { name: 'YOU', main: true, level: 4, points: 0, perks: ['recover', 'colossus'], rolls: [] };
  mem['bohemia.origin.roll.v1'] = JSON.stringify({ origin: 'wolf', men: [{ perks: ['recover', 'colossus'], gifts: ['recover'] }] });
  const s0 = R.spentOf(g), u = R.undoPerk(g, 'recover'), back = R.takePerk(g, 'recover', 8), s1 = R.spentOf(g);
  leg(spent0 === 3 && open0 === 4 && took && spent1 === 4 && open1 === 5 && s0 === 1 && u.ok && u.gift && back && s1 === 2,
    'G4 the point spends like any point: spent ' + spent0 + ', rows open ' + open0 + '; with the point he takes KNOWS THE BLOCK: spent ' + spent1 + ', rows open ' + open1 + '; a gift punched out and bought back counts: spent ' + s0 + ' -> ' + s1);
  /* G5 */
  seedWolf(); R.punchOut({ name: 'YOU', main: true, perks: BOUGHT.concat(GIFTS) }, 'fearsome', 7);
  const c5 = JSON.parse(mem['bohemia.climb.v1']).YOU, r5 = JSON.parse(mem['bohemia.origin.roll.v1']).men[0];
  leg(JSON.stringify(c5.stars) === JSON.stringify(STARS) && JSON.stringify(r5.stars) === JSON.stringify(STARS) && JSON.stringify(c5.stats) === JSON.stringify(STATS) && JSON.stringify(rollBefore.stars) === JSON.stringify(STARS),
    'G5 the stars never change: climb ' + JSON.stringify(c5.stars) + ', roll ' + JSON.stringify(r5.stars) + ', his stats kept');
})();

/* G6 */
(function () {
  /* the origin's mend on a reload: run engine/bohemia_origin_start.js as the browser runs it on the punched roll */
  seedWolf(); R.punchOut({ name: 'YOU', main: true, perks: BOUGHT.concat(GIFTS) }, 'lone_wolf', 7);
  const src = TXT('engine/bohemia_origin_start.js'), O = J('records/target/bb/origins.json');
  const store = { 'bohemia.origin.roll.v1': mem['bohemia.origin.roll.v1'] }, w2 = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } } };
  new Function('window', 'localStorage', 'fetch', src.replace(/\}\)\(typeof window !== 'undefined' \? window : this\);?\s*$/, '})(window);'))(w2, w2.localStorage, () => Promise.reject(new Error('no fetch')));
  const OS = w2.BohemiaOriginStart; Object.assign(OS.data, { origins: O, bgs: J('records/target/bb/backgrounds.json'), xp: XP, tiers: {}, ready: true, crew: [] });
  const men = OS.company('wolf') || [], m0 = men[0] || {};
  const mendOk = (m0.gifts || []).indexOf('lone_wolf') < 0 && (m0.perks || []).indexOf('lone_wolf') < 0;
  /* the fight: LONE WOLF only through PK on the man's own perks */
  const reads = (FIGHT.match(/[^\n]*lone_wolf[^\n]*/g) || []), pkOnly = reads.every(l => /PK\(u, 'lone_wolf'\)/.test(l) || /case 'lone_wolf':/.test(l)) && reads.some(l => /PK\(u, 'lone_wolf'\)/.test(l));
  const pkReadsPerks = /function PK\(u, id\) \{ if \(!u\.perks \|\| u\.perks\.indexOf\(id\) < 0\) return null;/.test(FIGHT);
  const handed = R.company([{ name: 'YOU', main: true, perks: JSON.parse(mem['bohemia.climb.v1']).YOU.perks, gear: {} }], 7)[0];
  /* nothing else reads a man's gifts: the door rolls them, the roster keeps them */
  const readers = [];
  ['engine', 'slices'].forEach(dir => fs.readdirSync(path.join(ROOT, dir)).filter(f => /\.(js|html)$/.test(f) && !/^BOHEMIA_(DEMO|RUN_CURRENT|CITY_WORLD)/.test(f)).forEach(f => {
    const t = TXT(path.join(dir, f)); if (/\b\w+\.gifts\b(?!\s*\()/.test(t.replace(/RM\.gifts/g, '')) && !/bohemia_(roster|origin_start)\.js$/.test(f) && !/BOHEMIA_ROSTER_SCREEN\.html$/.test(f) && !/stardew|LAB_|_WALL_/i.test(f)) readers.push(dir + '/' + f); }));
  const wolf = O.origins.filter(o => o.id === 'wolf')[0] || {}, rulesNotPerks = wolf.field_cap === 12 && wolf.roster_cap === 12 && (wolf.men || []).length === 1 && !JSON.stringify(wolf.rules || []).match(/lone_wolf|perk/i);
  leg(mendOk && pkOnly && pkReadsPerks && handed && handed.perks.indexOf('lone_wolf') < 0 && !readers.length && rulesNotPerks,
    'G6 nothing else breaks: a reload\'s mend keeps it gone (' + (m0.gifts || []).join(',') + '); the fight reads LONE WOLF only off his perks (' + reads.length + ' lines); the company handed from his climb: ' + (handed ? handed.perks.join(',') : '?') + '; other readers of a man\'s gifts: ' + (readers.join(', ') || 'none') + '; the origin\'s rules are no perk',
    JSON.stringify({ mendOk, pkOnly, pkReadsPerks, readers, rulesNotPerks }));
})();

function serve() {
  const types = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.css': 'text/css', '.svg': 'image/svg+xml', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2' };
  const srv = http.createServer((q, s) => {
    /* the town inside a frame, as the game holds it, with the shell's no-scroll layer the game plants in it (slices/bohemia_ui_no_scroll.js):
       measured, the town on its own bench gives his sheet 220 px on a phone on its side where his game gives it 331 */
    if (q.url.split('?')[0] === '/__town_in_a_frame.html') { s.writeHead(200, { 'Content-Type': 'text/html' }); s.end('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;height:100%;background:#000;overflow:hidden}iframe{position:fixed;inset:0;width:100%;height:100%;border:0}</style><script src="/slices/bohemia_ui_no_scroll.js"></script><iframe id="town" src="/slices/BOHEMIA_SETTLEMENT_SCREEN.html"></iframe>'); return; }
    const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    fs.readFile(f, (e, b) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); s.end(b); }); });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}
/* his main man as his screen showed him: the Lone Wolf's three bought and three given, six days in, a hand */
const SEED = () => { if (sessionStorage.getItem('__w')) return; sessionStorage.setItem('__w', 1); localStorage.clear();
  const P = ['colossus', 'steel_brow', 'brawny', 'recover', 'lone_wolf', 'fearsome'], ST = { melee_skill: 3, melee_defense: 3, ranged_defense: 3 };
  localStorage.setItem('bohemia.company.v1', JSON.stringify([{ name: 'YOU', look: 'cast_apron', main: true, gear: {}, stats: { hp: 70 }, perks: P.slice() }, { name: 'TOBIAS', look: 'cast_shortcoat', gear: {}, stats: { hp: 55 }, perks: ['pathfinder'] }]));
  localStorage.setItem('bohemia.climb.v1', JSON.stringify({ YOU: { xp: 1000, level: 4, points: 0, perks: P.slice(), stars: ST, rolls: [] }, TOBIAS: { xp: 600, level: 3, points: 0, perks: ['pathfinder'], rolls: [] } }));
  localStorage.setItem('bohemia.origin.roll.v1', JSON.stringify({ origin: 'wolf', seed: 7, men: [{ background: 'hedge_knight', level: 4, stars: ST, perks: P.slice(), gifts: ['recover', 'lone_wolf', 'fearsome'] }] })); };
async function surface(b, PORT, vp, tag, errs) {
  console.log('\n-- the town screen, ' + tag + ' ' + vp.width + ' x ' + vp.height + ' --');
  const TOUCH = vp.width < 900 || vp.height < 500, SHOT = process.env.PUNCH_SHOT || null;
  const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: TOUCH, hasTouch: TOUCH });
  const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(tag + ' town: ' + e.message));
  await pg.addInitScript(SEED);
  await pg.goto('http://127.0.0.1:' + PORT + '/__town_in_a_frame.html', { waitUntil: 'load' });
  let p = null; for (let i = 0; i < 60 && !p; i++) { p = pg.frames().filter(f => /BOHEMIA_SETTLEMENT_SCREEN/.test(f.url()))[0] || null; if (!p) await pg.waitForTimeout(250); }
  await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.BohemiaThePunch && BohemiaThePunch.ready(), null, { timeout: 30000 });
  p.keyboard = pg.keyboard;   /* the frame sits at the glass's corner: its points are the glass's */
  const press = async (x, y) => { if (!TOUCH) await pg.mouse.click(x, y); else await pg.touchscreen.tap(x, y); };
  const finger = async k => { for (const [fx, fy] of [[.5, .5], [.5, .25], [.3, .3], [.7, .3], [.5, .75], [.25, .6], [.75, .6]]) {
      const r = await p.evaluate(([k, fx, fy]) => { if (!BohemiaSettlement.where(k)) return null; const b = BohemiaSettlement._box(k), V = BohemiaSettlement._view(), sc = document.getElementById('scene').getBoundingClientRect();
        return { x: sc.left + V.ox + (b[0] + (b[2] - b[0]) * fx) * V.s, y: sc.top + V.oy + (b[1] + (b[3] - b[1]) * fy) * V.s }; }, [k, fx, fy]);
      if (!r) return null; await p.waitForTimeout(300); await press(r.x, r.y); await p.waitForTimeout(1300);
      if (await p.evaluate(() => BohemiaSettlement.state.open) === k) return k;
      await p.keyboard.press('Escape'); await p.waitForTimeout(500); }
    return null; };
  const PN = () => p.evaluate(() => { const e = document.getElementById('punch'); return e ? { said: (document.getElementById('punchsay') || {}).textContent, card: (document.getElementById('punchcard') || {}).innerText || '',
    cells: [...e.querySelectorAll('button.pmk')].map(c => ({ man: c.dataset.man, perk: c.dataset.perk, price: +c.dataset.price, why: c.dataset.why, gift: c.dataset.gift === '1', dead: c.classList.contains('u-dead'), text: c.innerText.trim() })) } : null; });
  const tapCell = async (man, perk) => { const h = await p.$('#punch button.pmk[data-man="' + man + '"][data-perk="' + perk + '"]'); if (!h) return false; const bb = await h.boundingBox(); if (!bb) return false; await press(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.waitForTimeout(900); return true; };
  const tapHim = async () => { const h = await p.$('#punchman'); if (!h) return false; const bb = await h.boundingBox(); if (!bb) return false; await press(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.waitForTimeout(1200); return (await p.evaluate(() => BohemiaSettlement.state.open)) === 'punch'; };
  const whole = () => p.evaluate(() => { const sh = document.getElementById('sheet'), r = sh.getBoundingClientRect(), cs = [...document.querySelectorAll('#punch button.pmk')].map(c => c.getBoundingClientRect());
    return { fits: sh.scrollHeight <= sh.clientHeight + 1, h: Math.round(sh.clientHeight), content: sh.scrollHeight, inside: cs.every(c => c.top >= r.top - 1 && c.bottom <= Math.min(r.bottom, innerHeight) + 1 && c.right <= innerWidth + 1 && c.left >= -1) }; });
  const bats = () => p.evaluate(() => BohemiaSettlement._bats());
  const saved = () => p.evaluate(() => ({ climb: JSON.parse(localStorage.getItem('bohemia.climb.v1') || '{}'), co: JSON.parse(localStorage.getItem('bohemia.company.v1') || '[]'), roll: JSON.parse(localStorage.getItem('bohemia.origin.roll.v1') || '{}'),
    w: BohemiaCondition.wounded().map(w => ({ n: w.name, left: w.left, row: w.injury && w.injury.fresh && w.injury.fresh.id })) }));
  const MOB = { tier: 'fortress', name: 'Mob', mixFor: 'Mob', mix: ['smith', 'armourer', 'bar', 'clinic'], shops: ['smith', 'armourer', 'bar', 'clinic'], posts: [] };
  try {
    await p.evaluate(c => BohemiaSettlement.open({ place: c, traits: [], batteries: 400, day: 7 }), MOB); await p.waitForTimeout(2500);
    const k1 = await finger('bar'), him = await tapHim(), b1 = await PN(), you = b1 ? b1.cells.filter(c => c.man === 'YOU') : [], lw = you.filter(c => c.perk === 'lone_wolf')[0];
    leg(k1 === 'bar' && him && lw && !lw.dead && !lw.why && lw.gift && lw.price === 300 && /300/.test(lw.text) && !b1.cells.some(c => /GIFT/.test(c.text) || c.dead) && you.length === 6,
      'B1 ' + tag + ': YOU\'s squares ' + you.map(c => c.perk + ':' + (c.dead ? 'DEAD' : c.text.replace(/\s+/g, ''))).join(' ') + '; LONE WOLF live at ' + (lw && lw.price), JSON.stringify(b1 && b1.cells));
    if (SHOT) await pg.screenshot({ path: SHOT + '_' + tag + '_1_sheet.png' });
    const w1 = await whole(); leg(w1.fits && w1.inside, 'B4 ' + tag + ': his sheet whole on the glass: content ' + w1.content + ' in ' + w1.h + ', every square inside');
    const c2 = await bats(); await tapCell('YOU', 'lone_wolf'); const b2 = await PN(), c2b = await bats(), s2 = await saved();
    leg(/You walked in with LONE WOLF/.test(b2.said) && /costs the most/.test(b2.said) && /300/.test(b2.said) && /CAME WITH IT/.test(b2.card) && /TOP PRICE/.test(b2.card) && /TAP IT AGAIN/.test(b2.card) && c2 === c2b && s2.climb.YOU.perks.indexOf('lone_wolf') >= 0,
      'B2 ' + tag + ': one tap: "' + b2.said + '"; card "' + b2.card.replace(/\s+/g, ' ').slice(0, 110) + '"; paid ' + (c2 - c2b));
    if (SHOT) await pg.screenshot({ path: SHOT + '_' + tag + '_2_trade.png' });
    const w2 = await whole(); leg(w2.fits && w2.inside, 'B4b ' + tag + ': with the card filled, still whole: content ' + w2.content + ' in ' + w2.h);
    await tapCell('YOU', 'lone_wolf'); const b3 = await PN(), c3 = await bats(), s3 = await saved(), y3 = s3.climb.YOU, co3 = s3.co.filter(m => m.name === 'YOU')[0], m0 = (s3.roll.men || [])[0] || {}, wd = s3.w.filter(w => /YOU/.test(w.n))[0];
    leg(c2 - c3 === 300 && y3.perks.indexOf('lone_wolf') < 0 && y3.points === 1 && co3 && co3.perks.indexOf('lone_wolf') < 0 && (m0.gifts || []).join() === 'recover,fearsome' && (m0.perks || []).indexOf('lone_wolf') < 0 && wd && /(^|:)ripped_ear$/.test(wd.row) && wd.left === 1
        && /LONE WOLF is gone/.test(b3.said) && /point back/.test(b3.said) && !b3.cells.some(c => c.man === 'YOU' && c.perk === 'lone_wolf'),
      'B3 ' + tag + ': the second tap: paid ' + (c2 - c3) + ', YOU ' + JSON.stringify({ perks: y3.perks, points: y3.points }) + ', the fight\'s copy ' + JSON.stringify(co3 && co3.perks) + ', the roll\'s gifts ' + (m0.gifts || []).join(',') + ', ' + JSON.stringify(wd) + '; "' + b3.said + '"');
    if (SHOT) await pg.screenshot({ path: SHOT + '_' + tag + '_3_done.png' });
  } finally { await ctx.close(); }
}
async function crew(b, PORT, errs) {
  console.log('\n-- the crew screen after the punch (phone) --');
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }), q = await ctx.newPage(); q.on('pageerror', e => errs.push('crew: ' + e.message));
  try {
    await q.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_ROSTER_SCREEN.html', { waitUntil: 'load' });
    await q.waitForFunction(() => window.BohemiaRosterScreen && BohemiaRosterScreen.state && BohemiaRosterScreen.state.crew && BohemiaRosterScreen.state.crew.length > 0, null, { timeout: 30000 }).catch(() => {});
    const a = await q.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew.filter(x => x.main)[0] || S.crew[0]; if (!m) return null;
      const P = ['colossus', 'steel_brow', 'brawny', 'recover', 'lone_wolf', 'fearsome'];
      localStorage.setItem('bohemia.origin.roll.v1', JSON.stringify({ origin: 'wolf', men: [{ perks: P.slice(), gifts: ['recover', 'lone_wolf', 'fearsome'] }] }));
      const c = JSON.parse(localStorage.getItem('bohemia.climb.v1') || '{}'), r = c[m.name] || {}; r.xp = BohemiaRoster.xpFor(4); r.level = 4; r.points = 0; r.perks = P.slice(); r.rolls = []; c[m.name] = r; localStorage.setItem('bohemia.climb.v1', JSON.stringify(c));
      const pr = BohemiaRoster.punchOut({ name: m.name, main: true, perks: P.slice() }, 'lone_wolf', 7);
      BohemiaRosterScreen.open({ day: 7, view: 'man', select: m.name }); return { name: m.name, pr: pr }; });
    await q.waitForTimeout(1500);
    const t = await q.evaluate(n => { const S = BohemiaRosterScreen.state, m = S.crew.filter(x => x.name === n)[0], lw = document.querySelector('#ptree .pk[data-perk="lone_wolf"]'), hd = document.querySelector('#ptree .phd em');
      return { perks: m && m.perks, points: m && m.points, lw: lw ? lw.className : null, head: hd ? hd.textContent : null }; }, a && a.name);
    leg(a && a.pr.ok && a.pr.gift && t.points === 1 && (t.perks || []).indexOf('lone_wolf') < 0 && t.lw && !/\bhad\b/.test(t.lw) && /1 POINT/.test(t.head || ''),
      'B5 the crew screen reads it: ' + (a && a.name) + ' ' + JSON.stringify({ perks: t.perks, points: t.points }) + ', LONE WOLF "' + t.lw + '", the tree\'s head "' + t.head + '"');
  } finally { await ctx.close(); }
}

(async () => {
  if (!STATIC) {
    const srv = await serve(), PORT = srv.address().port, { chromium } = require('playwright'), b = await chromium.launch(), errs = [];
    try { await surface(b, PORT, { width: 390, height: 844 }, 'phone', errs); await surface(b, PORT, { width: 844, height: 390 }, 'sideways', errs); await surface(b, PORT, { width: 1920, height: 1080 }, 'widescreen', errs); await crew(b, PORT, errs); }
    finally { await b.close(); srv.close(); }
    leg(errs.length === 0, 'B6 no page errors', errs.slice(0, 3).join(' | '));
  }
  console.log('=== WHAT HE WALKED IN WITH GATE: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('  FAIL threw: ' + (e && e.stack || e)); console.log('=== WHAT HE WALKED IN WITH GATE: ' + pass + ' passed, ' + (fail + 1) + ' failed ==='); process.exit(1); });
