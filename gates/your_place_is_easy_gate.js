#!/usr/bin/env node
/* ==========================================================================
   YOUR PLACE IS EASY  (HOME BASE 6, 11/27/26, VAMILY rule 492(a)(c), plan C and B of
   records/BOHEMIA_HOME_BASE_YOUR_PLACE_WALKED_AS_A_STRANGER_11_27_26.md)

   PAOLO 11/27: 'the settlement stuff on my phone was so freaking confusing... I thought it'd be more intuitive and easy to
   navigate'; then 'build the easy shit man'. MEASURED BEFORE: the whole flow on the in-game phone's 100 px page, 8 px letters,
   18 px buttons, and nothing said the next step (twelve unclear moments in the stranger's walk).

   ENGINE (engine/bohemia_home.js step and bestMan, records/target/bb/home_base.json flow; pure):
     E1  every moment has its one step: day 1 nothing, day 2 the offer, LATER a YOUR PLACE button, good ground PLANT HERE, bad ground
         why and WALK THERE, walking, there, 'Are you sure? This is permanent.', planted GO IN, inside 'tap an empty lot', the first
         build said once, then nothing
     E2  every step with buttons has exactly one gold button (the one next thing); every line short enough to read at a glance (40
         letters at most) and drafted (flow.draft)
     E3  his best man says it: the highest level, then the most experience, never him, never the dead
     P1  PLANTED: a line of 60 letters and a step with two gold buttons read red on E2's own test
   ON THE DEMO, a phone upright and sideways, a new game, A STRANGER'S WHOLE WALK BY REAL TAPS on the glass (rule 492(c)):
     Y1  day 1 where he wakes and on the map: nothing of his place on the glass (never in the first minute)
     Y2  day 2 on the map: his best man's face (drawn), his name, the line in 20 px letters, LOOK FOR GROUND and LATER, every button
         44 px or more, under the finger, inside the glass, clear of the phone
     Y3  LATER leaves one YOUR PLACE button, ON THE PHONE (PHONE ONE 12/12, rule 238(i): the phone's band, inside the phone; the
         glass draws nothing); a tap on it looks at the ground again
     Y4  bad ground: the reason and the way ('This is the road. Go north-west.'), the four marks, WALK THERE; a tap walks him there
         ('Walking. I'll say when.'), and where he stops: 'This is it. Plant it.' with PLANT HERE
     Y5  PLANT HERE asks 'Are you sure? This is permanent.'; PLANT HERE again plants the block; 'Ours now. Go in and build.' GO IN
     Y6  GO IN opens his place by the map's own door; 'Tap an empty lot to build.' on the glass, never over the empty lot it means
     Y7  a tap on that lot opens BUILD's desk and the glass steps aside; a build bought, the desk closed: 'It goes up tonight.', once,
         then the glass is quiet for good
     Y8  ONE FACE AT A TIME: while the map's own voice speaks, the panel is not on the glass
     PLANTED: a button shrunk to 30 px reads red on Y2's thumb test; the panel moved over the phone reads red on Y2's clear test
   PLAN A, THE SPOTS ON THE MAP (BUILD 11/27zzd, rule 492(b)):
     A1  engine spots(): plantable blocks only, the best first (score, then nearest), never two within two blocks, at most six,
         strength 3 for the best; best() is its first; P3 PLANTED: an unsorted list and a road block in it read red
     A2  engine gives(): what a spot gives in a few words from its grade ('Water and a road. Quiet.', 'Raiders near.')
     A3  on the demo after LOOK FOR GROUND on bad ground: marks stand on the map, each on its own block, each 44 px or more under the
         finger, none within a thumb of another, the best his best man's pick (his face on it) and BETTER's own block; P4 planted:
         a mark shrunk to 30 px reads red
     A4  a real tap on another mark: what it gives ('spot'), the panel's four marks are that block's; a tap on his pick: 'That one.
         ...'; WALK THERE walks there (Y4)
   PLAN H, THE WAY BACK (BUILD 11/28d):
     H1  engine: planted, the first build booked, on the map away from his place: one YOUR PLACE button; at his door, nothing
     H2  on the demo after Y7: at his door the glass is quiet; walked away by the map's own travel, one YOUR PLACE button (since
         12/12 the phone's band, rule 238(i); was 44 px and
         up, under the finger, no face, no words); a tap walks him home and opens his place
   HOME BASE 7 (12/4), PLANS F, G AND H (the stranger's walk, moments 9, 10, 11 and the record's door):
     G1  engine firstDesk(): a new game's first desk is three, food, water, a wall (flow.first_desk), all open; once a build is booked
         null (the whole desk); a modder shutting one fills from the cheapest open build, never a row that is not a build; P5 PLANTED:
         the old desk (every build) reads red
     F1  on the demo, as the glass says 'Tap an empty lot to build.', the empty lots breathe ONCE on his camera (the screen's own paint
         log): lit past .9, rising from under it, gone by the bar's end (two seconds), one cue; P planted: a flat glow reads red
     G2  the desk on the lot: the three and MORE, said plainly, nothing else on it (no bill, no chips); MORE is the whole desk; the sheet
         closed and the lot tapped again, the three again
     G3  a build bought: the sheet steps aside at once, the lot taped off on his camera, the glass says 'It goes up tonight.'; the lots did
         not breathe again for a sheet closing
     H3  before planting the phone's band has no YOUR PLACE; planted, on the map, the band says his place's name, under the finger; a
         tap opens the phone's YOUR PLACE page with its record (PLANTED DAY, A NIGHT); its back puts it away; P planted: the band shown
         before planting reads red
   HOME BASE 8 (12/5), PLAN A2'S REST (what a spot gives: scrap, food, jobs):
     A2b engine: SCRAP and FOOD are counted blocks stepped by the data (grade.scrap / grade.food count), each counts once in the score,
         the words name them after water, a road and power, three at most; a grade from data without them has none; P planted
     Y4e on the demo: the panel's SCRAP and FOOD are the map's own count round the block (its kinds, the valley's looted, burned and
         unfinished scars), re-counted by the gate; the nearest town's chip says its board's jobs only once he has been in it, and then the
         board's own count; P planted: a count a step off, jobs said for a town never walked into
     Y4 and A4 read the six marks; H2 walks away to a block no town opens from (a town beside a block is its door: HOME CENTER)
   ALSO FIXED ON THE WAY (12/4): every sheet at his place threw (WORLD 19 12/2l read a hall's box his place does not have), so the desk
   never opened: Y7 was red on main.
   About 3 minutes a way; --engine a second.
   ========================================================================== */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && !g ? '  [' + String(x).slice(0, 700) + ']' : '')); };
const done = () => { console.log('YOUR PLACE IS EASY: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };

/* ---------------- ENGINE ---------------- */
const H = require(path.join(ROOT, 'engine/bohemia_home.js'));
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/home_base.json'), 'utf8'));
H.setData(DATA);
console.log('ENGINE');
const G = (ok_, why) => ({ ok: ok_, why: why || null, water: 2, power: 1, road: 3, danger: 1 });
const CASES = [
  ['day 1, or in a town', { offer: false }, 'quiet', []],
  ['day 2 on the map', { offer: true }, 'offer', ['look', 'later']],
  ['LATER', { offer: true, later: true }, 'pill', ['pill']],
  ['good ground', { offer: true, open: true, here: { g: G(true) } }, 'good', ['plant', 'close']],
  ['bad ground, better near', { offer: true, open: true, here: { g: G(false, 'on_road') }, better: { dir: 'NORTH-WEST' } }, 'bad', ['walk', 'close']],
  ['nothing near', { offer: true, open: true, here: { g: G(false, 'water') } }, 'none', ['close']],
  ['walking', { offer: true, open: true, going: true, travelling: true }, 'going', []],
  ['there', { offer: true, open: true, going: true, here: { g: G(true) }, target: [5, 5], at: [5, 6] }, 'arrived', ['plant', 'close']],
  ['are you sure', { offer: true, asked: true, here: { g: G(true) } }, 'sure', ['plant', 'no']],
  ['planted, on the map', { planted: true, onMap: true, booked: 0 }, 'planted', ['in']],
  ['inside his place', { planted: true, inside: true, booked: 0 }, 'inside', []],
  ['inside, a sheet open', { planted: true, inside: true, sheet: true, booked: 0 }, 'quiet', []],
  ['the first build', { planted: true, inside: true, booked: 1, built: true }, 'built', []],
  ['after', { planted: true, inside: true, booked: 1 }, 'quiet', []],
  ['planted, in a fight', { planted: true, onMap: false, booked: 0 }, 'quiet', []]
];
CASES.push(['planted, built, away from his place', { planted: true, onMap: true, booked: 1, away: true }, 'home', ['home']]);
CASES.push(['planted, built, at his door', { planted: true, onMap: true, booked: 1, away: false }, 'quiet', []]);
CASES.push(['a mark tapped (his pick)', { offer: true, open: true, picked: { rank: 0, g: G(true) } }, 'pick', ['walk', 'close']]);
CASES.push(['a mark tapped', { offer: true, open: true, picked: { rank: 2, g: G(true) } }, 'spot', ['walk', 'close']]);
const steps = CASES.map(c => [c, H.step(c[1])]);
ok('E1 every moment has its one step: ' + steps.map(x => x[1].id).join(' > '), steps.every(x => x[1].id === x[0][2] && x[1].buttons.map(b => b.id).join() === x[0][3].join()),
   JSON.stringify(steps.filter(x => x[1].id !== x[0][2] || x[1].buttons.map(b => b.id).join() !== x[0][3].join()).map(x => [x[0][0], x[1]])));
const bad = steps.filter(x => x[0][2] === 'bad')[0][1];
ok('E1 bad ground says why and which way: "' + bad.line + '"', /^This is the road\. Go north-west\.$/.test(bad.line), bad.line);
ok('E1 the sure line is his own words: "' + steps.filter(x => x[0][2] === 'sure')[0][1].line + '"', steps.filter(x => x[0][2] === 'sure')[0][1].line === 'Are you sure? This is permanent.');
const glance = (st) => st.filter(x => x.buttons.length).every(x => x.buttons.filter(b => b.gold).length === 1) && st.every(x => x.line.length <= 40);
const all = steps.map(x => x[1]);
ok('E2 one gold button a step (the one next thing), every line 40 letters or fewer (longest ' + Math.max.apply(null, all.map(x => x.line.length)) + '), the words drafted', glance(all) && DATA.flow.draft === true && DATA.words.page_none,
   JSON.stringify(all.map(x => [x.id, x.line.length, x.buttons.filter(b => b.gold).length])));
const men = [{ name: 'YOU', look: 'a', main: true, level: 9 }, { name: 'DESI', look: 'b', level: 2, xp: 10 }, { name: 'RAY', look: 'c', level: 2, xp: 30 }, { name: 'OLD', look: 'd', level: 5, dead: true }, { name: 'NOFACE', level: 7 }];
const bm = H.bestMan(men);
ok('E3 his best man says it (' + (bm && bm.name) + '): the highest level, then experience, never him, never the dead, never a man with no face', !!bm && bm.name === 'RAY' && !H.bestMan([men[0], men[3]]));
/* planted: E2's own test on a long line and two gold buttons */
const P1 = all.map(x => Object.assign({}, x)); P1[1] = Object.assign({}, P1[1], { line: 'x'.repeat(60) });
const P2 = all.map(x => Object.assign({}, x)); P2[3] = Object.assign({}, P2[3], { buttons: P2[3].buttons.map(b => Object.assign({}, b, { gold: true })) });
ok('P1 planted: a 60-letter line and a step with two gold buttons each read red on E2\'s test', !glance(P1) && !glance(P2));
/* A1, A2 the spots and what they give */
const pr = (dist, extra) => Object.assign({ district: 'suburb', near: { water: dist[0], power: dist[1], road: dist[2], danger: dist[3] }, town: false, boss: false }, extra || {});
const LIST = [
  { x: 10, y: 10, d: 4, walk: [10, 11], probe: pr([1, 9, 1, 12]) },   /* water 3, road 3, safe: the best ground */
  { x: 11, y: 10, d: 3, walk: [11, 11], probe: pr([1, 9, 1, 12]) },   /* the same ground one block over and nearer: it is the mark, its twin is not */
  { x: 20, y: 20, d: 2, walk: [20, 21], probe: pr([3, 2, 2, 7]) },
  { x: 30, y: 5, d: 9, walk: [30, 6], probe: pr([5, 9, 4, 2]) },      /* raiders on top */
  { x: 5, y: 30, d: 1, walk: [5, 31], probe: pr([1, 1, 1, 12], { district: 'arterial' }) },   /* the road itself: never a mark */
  { x: 40, y: 40, d: 1, walk: [40, 41], probe: pr([20, 1, 1, 12]) }   /* no water: never a mark */
];
const SP = H.spots(LIST, 6);
const spotsOk = sp => sp.length >= 1 && sp.length <= 6 && sp.every(o => H.grade(LIST.filter(l => l.x === o.x && l.y === o.y)[0].probe).ok) && sp.every((o, i) => i === 0 || sp[i - 1].g.score > o.g.score || (sp[i - 1].g.score === o.g.score && sp[i - 1].d <= o.d))
  && sp.every((o, i) => sp.every((q, j) => i === j || Math.max(Math.abs(o.x - q.x), Math.abs(o.y - q.y)) >= 3))
  /* GROUND ONE 12/15 (VAMILY rule 658(a)): a mark's bars are its ground's own verdict (good 3, fair 2, weak 1), never 3 for the best of a bad
     lot (was: sp[0].strength === 3); gates/ground_one_no_mouth_praises_bad_ground_gate.js owns the verdict */
  && sp.every(o => o.strength === ({ good: 3, fair: 2, weak: 1 })[o.g.verdict]);
ok('A1 the spots: ' + SP.map(o => o.x + ',' + o.y + ' score ' + o.g.score + ' strength ' + o.strength).join('; ') + ' (the road and the dry block never marked; of the two equal blocks side by side the nearer kept, its twin dropped); best() is the first',
   spotsOk(SP) && SP.length === 3 && SP[0].x === 11 && !SP.some(o => o.x === 10 || o.x === 5 || o.x === 40) && H.best(LIST).x === SP[0].x, JSON.stringify(SP.map(o => [o.x, o.y, o.g.score, o.strength])));
const P3a = SP.slice().reverse(), P3b = SP.concat([{ x: 5, y: 30, d: 1, g: { score: 1 }, strength: 1 }]);
let p3b = false; try { p3b = spotsOk(P3b); } catch (e) { p3b = false; }
ok('P3 planted: the same spots backwards, and with the road block put in, each read red on A1\'s test', !spotsOk(P3a) && !p3b);
const gv = [H.gives(SP[0].g), H.gives(SP[SP.length - 1].g)];
/* GROUND ONE 12/15 (rule 658(a)): ground that is not good says its worst fault, never 'Quiet.' (these test blocks count no food near, so
   the best is fair: 'Nothing to eat near.'; the raided one has no water worth the name: 'Water's far.') */
ok('A2 what a spot gives, in a few words, and what is wrong when it is not good: "' + gv.join('" / "') + '"', /^Water and a road\. Nothing to eat near\.$/.test(gv[0]) && /Water's far\.$/.test(gv[1]) && gv.every(t => t.length <= 40), JSON.stringify(gv));
/* HOME BASE 9 12/6 (HOME BASE 8's NEXT 3): the best mark tapped said 'That one. Water, a road and power. Quiet.', 41 letters, one over
   rule 492's cap: the whole line is held to the cap, the last give goes first (the marks still show it) */
{ const g3 = { water: 3, road: 3, power: 2, food: 0, scrap: 0, danger: 0 }, pk = H.step({ offer: true, open: true, picked: { rank: 0, g: g3 } }).line, sp = H.step({ offer: true, open: true, picked: { rank: 1, g: g3 } }).line;
  ok('A2c the best mark tapped fits rule 492\'s 40 ("' + pk + '", ' + pk.length + '); another mark keeps all three ("' + sp + '")', pk.length <= 40 && /^That one\. Water and a road\. Quiet\.$/.test(pk) && /^Water, a road and power\. Quiet\.$/.test(sp), JSON.stringify([pk, sp]));
  const plantedPk = 'That one. ' + H.gives(g3); ok('P planted: the line as it was (' + plantedPk.length + ' letters) reads red on A2c\'s cap', plantedPk.length > 40); }
/* PLAN A2, THE REST (HOME BASE 8 12/5): scrap and food are counted blocks, stepped by the data; they count once each in the score; the
   words name them after water, a road and power, three at most; a grade from data without them (an old mod) has none */
const gA = H.grade({ district: 'suburb', near: { water: 1, road: 1, power: 9, danger: 20, scrap: 7, food: 2 } }), gB = H.grade({ district: 'suburb', near: { water: 1, road: 1, power: 9, danger: 20, scrap: 0, food: 0 } });
const DN = JSON.parse(JSON.stringify(DATA)); delete DN.grade.scrap; delete DN.grade.food; H.setData(DN); const gOld = H.grade({ district: 'suburb', near: { water: 1, road: 1, scrap: 9, food: 9 } }); H.setData(DATA);
const gv2 = H.gives(gA), cnt = DATA.grade.scrap.count;
const a2bOk = (a, b, o, t) => a.scrap === 3 && a.food === 2 && b.scrap === 0 && b.food === 0 && a.score === b.score + 5 && o.scrap == null && o.food == null && /^Water, a road and food\. Quiet\.$/.test(t) && t.length <= 40;
ok('A2b scrap and food: 7 scrap blocks and 2 food blocks read ' + gA.scrap + ' and ' + gA.food + ' pips (steps ' + cnt + '), the score ' + gB.score + ' -> ' + gA.score + '; "' + gv2 + '"; old data, no marks (' + gOld.scrap + ')', a2bOk(gA, gB, gOld, gv2), JSON.stringify([gA, gB, gOld, gv2]));
ok('P planted: the score without them, and a line that names all five, each read red on A2b', !a2bOk(gA, Object.assign({}, gB, { score: gA.score }), gOld, gv2) && !a2bOk(gA, gB, gOld, 'Water, a road, power, food and scrap. Quiet.'));
/* PLAN G (HOME BASE 7 12/4): the first desk short */
const L0 = H.locks({}), fd0 = H.firstDesk(L0, 0), fd1 = H.firstDesk(L0, 1), Lg = Object.assign({}, L0, { garden: { open: false } }), fdg = H.firstDesk(Lg, 0);
const fdOk = (f, L) => Array.isArray(f) && f.length === 3 && new Set(f).size === 3 && f.every(id => DATA.builds[id] && !Array.isArray(DATA.builds[id]) && 'cost' in DATA.builds[id] && H.isOpen(L, id));
ok('G1 the first desk: ' + fd0 + ' (a new game: food, water, a wall, all open); a build booked: ' + fd1 + '; the garden shut by a modder: ' + fdg + ' (the cheapest open fills it, never the families\' names)',
   fdOk(fd0, L0) && fd0.join() === DATA.flow.first_desk.show.join() && fd1 === null && fdOk(fdg, Lg) && fdg.indexOf('garden') < 0 && fdg.indexOf('families') < 0, JSON.stringify([fd0, fd1, fdg]));
const every = Object.keys(DATA.builds).filter(k => k.charAt(0) !== '_' && !Array.isArray(DATA.builds[k]));
ok('P5 planted: the old desk (every build, ' + every.length + ') reads red on G1\'s test', !fdOk(every, L0));
if (process.argv.includes('--engine')) done();

/* ---------------- ON THE DEMO ---------------- */
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { throughTheTitle } = require(path.join(ROOT, 'tools/bohemia_through_the_title.js'));
const GL = require(path.join(ROOT, 'tools/bohemia_your_place_glass.js'));
const PROFS = ['phone_portrait', 'phone_landscape'].filter(p => !arg('--only') || p === arg('--only'));
/* the panel and every button against the thumb, the glass and the phone (the phone's own rect, in the map's frame) */
async function laid(P, F) {
  const p = await GL.panel(F); if (!p) return null;
  const bs = []; for (const id of p.buttons) bs.push(Object.assign({ id }, await GL.button(P, F, id)));
  const geo = await F.evaluate(() => { const d = document.getElementById('yourplace'), q = d.getBoundingClientRect(), r = window.BOH_PHONE_RECT ? BOH_PHONE_RECT() : null;
    const over = r && r.width > 0 && !(q.right <= r.left || q.left >= r.right || q.bottom <= r.top || q.top >= r.bottom);
    return { box: [Math.round(q.left), Math.round(q.top), Math.round(q.width), Math.round(q.height)], phone: r ? [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)] : null, overPhone: !!over,
      inGlass: q.left >= 0 && q.top >= 0 && q.right <= innerWidth && q.bottom <= innerHeight }; });
  return Object.assign(p, { bs, geo, thumbs: bs.length > 0 && bs.every(b => b.h >= 44 && b.w >= 44 && b.hit && b.in) });
}
/* GROUND ONE 12/15: measured while it is ON the glass. The game's own hint plate comes up on a fresh game's second day and the panel
   steps aside for it (one face at a time, Y8); measured mid-hint the panel reads 0x0 (it did, twice, once the ground search got honest
   and the setup above took a few seconds longer). Wait for the step on the glass, measure, and again if a face took it in between */
async function laidOn(P, F, step) { let l = null; for (let k = 0; k < 4; k++) { await GL.until(F, step, 40000); l = await laid(P, F);
  if (l && l.geo.box[2] > 0 && l.bs.every(b => b.w > 0)) return l; await P.waitForTimeout(1000); } return l; }
/* PLAN H: the phone's band (in the top page): YOUR PLACE's button, shown or not, its middle and whether the finger lands on it */
const band = P => P.evaluate(() => { const c = document.querySelector('#bohphone .home .bpctx'), b = c && c.querySelector('.hm'); if (!b) return null; const r = b.getBoundingClientRect(), on = r.width > 2 && getComputedStyle(b).display !== 'none';
  const h = on ? document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) : null; return { on, txt: (b.innerText || '').replace(/\s+/g, ' ').trim(), x: r.left + r.width / 2, y: r.top + r.height / 2, w: Math.round(r.width), h: Math.round(r.height), hit: !!h && b.contains(h) }; }).catch(() => null);
const phonePage = P => P.evaluate(() => { const pg = document.querySelector('#bohphone .page'); return pg ? { page: pg.dataset.page || '', txt: (pg.innerText || '').replace(/\s+/g, ' ').trim() } : null; }).catch(() => null);
const bandOk = (b0, b1, pg, gone) => !!b0 && !b0.on && !!b1 && b1.on && b1.hit && b1.txt.length > 0 && !!pg && pg.page === 'home' && /PLANTED DAY/.test(pg.txt) && /A NIGHT/.test(pg.txt) && !!gone && gone.page === '';
/* PLAN F: the breath as his place's screen painted it, frame by frame: [t ms, how lit] */
const breathOk = (log, cues) => Array.isArray(log) && log.length >= 5 && Math.max.apply(null, log.map(x => x[1])) >= 0.9 && log[0][1] < 0.9 && log[log.length - 1][0] >= 1500 && log[log.length - 1][0] <= 2100 && cues === 1;
(async () => {
  for (const prof of PROFS) {
    console.log('ON THE DEMO, ' + prof);
    const d = await drive.open({ profile: prof, keepCards: true, beforeTap: async (pg) => {
      for (let i = 0; i < 120; i++) { if (await pg.evaluate(() => !!window.__LOAD_READY && !!document.getElementById('title')).catch(() => false)) break; await pg.waitForTimeout(250); }
      await pg.waitForTimeout(1500); await throughTheTitle(pg); await pg.waitForTimeout(1800); } });
    const P = d.page, F = d.fr;
    for (let i = 0; i < 60; i++) { if (await F.evaluate(() => !!(window.BohemiaHome && BohemiaHome.data() && window.BohemiaYourPlace && window.__YOUR_PLACE)).catch(() => false)) break; await P.waitForTimeout(250); }
    const y1 = await GL.state(F);
    await F.evaluate(() => { try { loopClose(); } catch (e) {} }); await P.waitForTimeout(1500);
    const y1m = await GL.state(F);
    ok('Y1 day 1 where he wakes (' + (y1 && y1.step) + ') and on the map (' + (y1m && y1m.step) + '): nothing of his place on the glass', !!y1 && !!y1m && y1.step === 'quiet' && !y1.shown && y1m.step === 'quiet' && !y1m.shown, JSON.stringify([y1, y1m]));
    /* a block he can stand on where nothing can be planted, with better ground nearest (the walk there short) */
    const spot = await F.evaluate(() => { const x0 = city.x, y0 = city.y, c = [];
      for (let r = 0; r < 16 && c.length < 30; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        const x = x0 + dx, y = y0 + dy; if (!cityWalkable(x, y)) continue; const ch = BohemiaHomeMap.choose(x, y); if (ch && ch.g && !ch.g.ok) c.push([x, y]); }
      let best = null; c.forEach(p => { city.x = p[0]; city.y = p[1]; const b = BohemiaHomeMap.state().better; if (b && (!best || b.d < best.d)) best = { at: p, d: b.d, to: [b.x, b.y] }; });
      if (best) { city.x = best.at[0]; city.y = best.at[1]; } else { city.x = x0; city.y = y0; } try { render(); } catch (e) {} return best; });
    await F.evaluate(() => { DAY.day = 2; try { render(); } catch (e) {} }); await P.waitForTimeout(1000);
    const y2 = await GL.until(F, 'offer', 40000), l2 = await laidOn(P, F, 'offer'), men2 = await F.evaluate(() => { let m = JSON.parse(localStorage.getItem('bohemia.company.v1') || '[]');   /* the company's own record, else the crew the game started with (CREW_DEFS, the first man is him) */
      if (!m.length) { const D = window.CREW_DEFS; m = (D.men || []).map((x, i) => ({ name: x.name, look: (D.looks || [])[i], level: x.level, xp: x.xp, main: i === 0 })); }
      const b = BohemiaHome.bestMan(m.filter(x => x && BohemiaCrewFaces.has(x.look))); return b ? String(b.name).toUpperCase() : null; });
    ok('Y2 day 2 on the map: ' + (l2 && l2.who) + ' (his best man, ' + men2 + ') says "' + (l2 && l2.line) + '" at ' + (l2 && l2.font) + ' px, his face drawn (' + (l2 && l2.face) + ' px of it)',
       !!y2 && !y2.timedOut && !!l2 && !!men2 && l2.who === men2 && l2.face > 200 && l2.font >= 20 && l2.line === y2.line, JSON.stringify([y2, l2 && { who: l2.who, face: l2.face, font: l2.font, line: l2.line }, men2]));
    ok('Y2 LOOK FOR GROUND (gold) and LATER: ' + (l2 ? l2.bs.map(b => b.id + ' ' + b.w + 'x' + b.h + (b.hit ? '' : ' MISSED')).join(', ') : '-') + '; the panel in the glass and clear of the phone (' + (l2 && l2.geo.box) + ' / ' + (l2 && l2.geo.phone) + ')',
       !!l2 && l2.thumbs && l2.bs.map(b => b.id).join() === 'look,later' && l2.bs[0].gold && l2.geo.inGlass && !l2.geo.overPhone, JSON.stringify(l2 && [l2.bs, l2.geo]));
    const hb0 = await band(P);   /* plan H: before planting, the band has no YOUR PLACE */
    /* PLANTED: the same tests on a button shrunk to 30 px, and the panel put over the phone */
    let pl = null, lp = null;
    for (let k = 0; k < 4; k++) { await GL.until(F, 'offer', 40000);
    pl = await F.evaluate(() => { const b = document.querySelector('#yourplace button[data-yp="later"]'), d = document.getElementById('yourplace'); const keep = [b.style.cssText, d.style.cssText];
      b.style.minHeight = '30px'; b.style.height = '30px'; b.style.padding = '0'; const r = window.BOH_PHONE_RECT(); d.style.left = Math.round(r.left) + 'px'; d.style.right = ''; window.__YP_KEEP = keep; return true; });
    lp = await laid(P, F);
    if (lp && lp.geo.box[2] > 0) break; await F.evaluate(() => { const b = document.querySelector('#yourplace button[data-yp="later"]'), d = document.getElementById('yourplace'); if (b) b.style.cssText = window.__YP_KEEP[0]; d.style.cssText = window.__YP_KEEP[1]; }); await P.waitForTimeout(1000); }
    /* the over-the-phone half measured in one go (the panel lays itself again every quarter second) */
    const over2 = await F.evaluate(() => { const d = document.getElementById('yourplace'), r = window.BOH_PHONE_RECT(); d.style.left = Math.round(r.left) + 'px'; d.style.right = '';
      const q = d.getBoundingClientRect(); return r.width > 0 && !(q.right <= r.left || q.left >= r.right || q.bottom <= r.top || q.top >= r.bottom); });
    if (lp) lp.geo.overPhone = over2;
    await F.evaluate(() => { const b = document.querySelector('#yourplace button[data-yp="later"]'), d = document.getElementById('yourplace'); if (b) b.style.cssText = window.__YP_KEEP[0]; d.style.cssText = window.__YP_KEEP[1]; });
    ok('P2 planted: LATER shrunk to 30 px reads red on the thumb test (' + (lp && lp.bs.map(b => b.id + ' ' + b.h).join(', ')) + '); the panel over the phone reads red on the clear test', pl && !!lp && !lp.thumbs && lp.geo.overPhone, JSON.stringify(lp && [lp.bs, lp.geo]));
    await P.waitForTimeout(400);
    /* Y8 one face at a time: while the offer is on the glass the map's own voice speaks; the panel is never on with it, and comes back after */
    const y8 = await F.evaluate(async () => { const T = window.BohemiaMaterials && BohemiaMaterials.ten; if (!T || !T.say) return { none: true };
      window.HUNT_T0 = Math.min(window.HUNT_T0 || performance.now(), performance.now() - 120000);   /* past the voice's own first sixty seconds */
      const D = window.CREW_DEFS, who = { name: String(D.men[1].name), look: D.looks[1] }; T.say({ id: 'yp-gate-' + Date.now(), line: 'The gate speaks over the glass.', who, prio: 0, ttl: 30 });
      const both = []; let voice = 0, panel = 0; for (let i = 0; i < 60; i++) { await new Promise(r => setTimeout(r, 150)); const v = document.getElementById('bmvoice'), vo = !!(v && v.classList.contains('on'));
        const yp = document.getElementById('yourplace'), po = !!(yp && yp.classList.contains('on')); if (vo) voice++; if (po) panel++; if (vo && po) both.push(i); }
      return { voice, panel, both: both.length, step: window.__YOUR_PLACE.step }; });
    const y8b = await GL.until(F, 'offer', 30000);
    ok('Y8 one face at a time: the map\'s voice on the glass ' + y8.voice + ' samples, the panel on with it ' + y8.both + '; the offer back after it (' + (y8b && y8b.shown) + ')', !y8.none && y8.voice > 0 && y8.both === 0 && !!y8b && !y8b.timedOut, JSON.stringify([y8, y8b]));
    /* Y3 LATER, then YOUR PLACE */
    await GL.tap(P, F, 'later');
    /* PHONE ONE 12/12 (VAMILY rule 238(i), Paolo with his screenshot of the map's big YOUR PLACE beside the phone: 'why can't that be in
       the phone?'): the lone YOUR PLACE is the phone's band button, inside the phone; the glass draws nothing for it */
    const y3 = await GL.until(F, 'pill', 15000), l3 = await laid(P, F), yb3 = await GL.button(P, F, 'pill');
    ok('Y3 LATER leaves one YOUR PLACE button, on the phone (rule 238(i)): ' + (yb3 ? '"' + yb3.label + '" ' + yb3.w + 'x' + yb3.h + ' inside the phone ' + yb3.inPhone + (yb3.hit ? '' : ' MISSED') : 'MISSING') + '; the glass ' + (l3 ? 'STILL DRAWS ONE' : 'draws nothing'),
       !!y3 && !y3.timedOut && y3.phone && !l3 && !!yb3 && yb3.phone && yb3.inPhone && yb3.hit && /YOUR PLACE/.test(yb3.label), JSON.stringify([y3, yb3]));
    if (process.env.PHONE_ONE_SHOTS) await P.screenshot({ path: path.join(process.env.PHONE_ONE_SHOTS, 'your_place_on_the_phone_' + prof + '.png') }).catch(() => {});   /* PHONE ONE's after picture (rule 565) */
    await GL.tap(P, F, 'pill', 1100);
    /* Y4 bad ground: why, which way, WALK THERE; walking; there */
    const y4 = await GL.until(F, ['bad', 'none', 'good'], 20000), l4 = await laid(P, F);
    ok('Y4 on ground that cannot be planted (' + (spot && spot.at) + '): "' + (l4 && l4.line) + '", the six marks (' + (l4 && l4.marks.map(m => m.k + ' ' + m.n).join(', ')) + '), WALK THERE gold under the finger',
       !!spot && !!y4 && y4.step === 'bad' && !!l4 && l4.thumbs && l4.marks.map(m => m.k).join() === 'water,power,road,safe,scrap,food' && l4.bs[0].id === 'walk' && l4.bs[0].gold && / Go (north|south|east|west)/.test(l4.line), JSON.stringify([spot, y4, l4 && [l4.line, l4.bs]]));
    /* Y4d PLAN A2 (12/1): what else the spot gives, under the four marks: the nearest town and how far, whose streets in their colour,
       the same answers the map itself gives for that block (ctBases, turfAt); P planted: the row missing reads red */
    const a2 = await F.evaluate(() => { const c = BohemiaHomeMap.state(), h = c && c.here; if (!h) return null; const bs = ctBases(), m = BohemiaBetween.mine(); let nt = null;
      Object.keys(bs).forEach(n => { if (n === m) return; const d = Math.max(Math.abs((bs[n].x | 0) - h.x), Math.abs((bs[n].y | 0) - h.y)); if (!nt || d < nt.d) nt = { name: n, d }; });
      const tf = turfAt(h.x, h.y), ft = document.querySelector('#yourplace .facts .ft'), fc = document.querySelector('#yourplace .facts .fc');
      const r = ft ? ft.getBoundingClientRect() : null, sq = fc ? fc.querySelector('i') : null;
      return { want: { town: nt, crew: tf && tf.faction || null }, shown: ft ? { town: ft.dataset.town, d: +ft.dataset.d, text: ft.textContent, crew: fc.dataset.crew || null, ctext: fc.textContent, colour: sq ? getComputedStyle(sq).backgroundColor : null, h: Math.round(r.height), top: Math.round(r.top) } : null, H: innerHeight }; });
    const a2ok = q => !!q && !!q.shown && !!q.want.town && q.shown.town === q.want.town.name && q.shown.d === q.want.town.d && (q.shown.crew || null) === q.want.crew && q.shown.h >= 18 && q.shown.top >= 0 && q.shown.top + q.shown.h <= q.H;
    ok('Y4d (plan A2) under the marks: "' + (a2 && a2.shown ? a2.shown.text + '" and "' + a2.shown.ctext + '" (' + a2.shown.colour + ')' : 'no row"') + '; the map says ' + (a2 && a2.want.town ? a2.want.town.name + ' ' + a2.want.town.d + ' blocks, ' + (a2.want.crew || 'nobody') : '?'),
       a2ok(a2), JSON.stringify(a2));
    ok('P planted: the row missing reads red on Y4d', !a2ok(Object.assign({}, a2, { shown: null })));
    /* Y4e PLAN A2, THE REST (HOME BASE 8 12/5): SCRAP and FOOD on the panel are the map's own count round that block, re-counted here from
       the valley as dealt (its kinds, the world state's looted, burned and unfinished blocks, the data's reach and steps), every mark on
       the glass whole; the nearest town's jobs are on its chip only once he has been in it, and then they are its board's own count.
       P planted: a count off by one step, and the jobs said for a town he never walked into, read red */
    const a3 = await F.evaluate(async () => { const c = BohemiaHomeMap.state(), h = c && c.here; if (!h) return null; const G = BohemiaHome.data().grade, WS = BohemiaWorldStateMap.state();
      const count = (m) => { let n = 0; for (let dy = -m.within; dy <= m.within; dy++) for (let dx = -m.within; dx <= m.within; dx++) { const t = om.at(h.x + dx, h.y + dy); if (!t) continue;
        const st = WS ? BohemiaWorldState.stateAt(WS, h.x + dx, h.y + dy) : 'none'; if ((m.kinds.indexOf(t.district) >= 0 || (m.adds || []).indexOf(st) >= 0) && (m.gone || []).indexOf(st) < 0) n++; } return n; };
      const step = (n, k) => n >= k[2] ? 3 : n >= k[1] ? 2 : n >= k[0] ? 1 : 0;
      const ns = count(G.scrap), nf = count(G.food), mk = k => { const e = document.querySelector('#yourplace .mk[data-mk="' + k + '"]'); if (!e) return null; const r = e.getBoundingClientRect(); return { n: +e.dataset.n, l: Math.round(r.left), r: Math.round(r.right), t: Math.round(r.top), b: Math.round(r.bottom), word: (e.querySelector('b') || {}).textContent }; };
      const ft = () => document.querySelector('#yourplace .facts .ft'), town = ft() && ft().dataset.town;
      const before = ft() ? ft().dataset.jobs : null;
      const been = town && BohemiaHisMap.visitedAt(0, 0, town);
      if (town && !been) BohemiaHisMap.visitedSeen(town, DAY.day, [ctBases()[town].x | 0, ctBases()[town].y | 0]);
      document.querySelector('#yourplace').classList.remove('on'); await new Promise(r => setTimeout(r, 900));
      const after = ft() ? { jobs: ft().dataset.jobs, text: ft().textContent } : null, board = town ? townJobsCount(town) : null;
      return { here: [h.x, h.y], scrap: { n: ns, want: step(ns, G.scrap.count), shown: mk('scrap') }, food: { n: nf, want: step(nf, G.food.count), shown: mk('food') }, W: innerWidth, H: innerHeight,
        town, been: !!been, before, after, board, looted: WS ? WS.count.looted : null }; });
    const a3ok = q => !!q && !!q.scrap.shown && !!q.food.shown && q.scrap.shown.n === q.scrap.want && q.food.shown.n === q.food.want && q.scrap.shown.word === 'SCRAP' && q.food.shown.word === 'FOOD'
      && [q.scrap.shown, q.food.shown].every(m => m.l >= 0 && m.r <= q.W && m.t >= 0 && m.b <= q.H)
      && (q.been || q.before === '') && !!q.after && q.board != null && q.after.jobs === String(q.board) && /JOB/.test(q.after.text);
    ok('Y4e (plan A2) at ' + (a3 && a3.here) + ': SCRAP ' + (a3 && a3.scrap.shown && a3.scrap.shown.n) + ' (the map counts ' + (a3 && a3.scrap.n) + ' blocks: ' + (a3 && a3.scrap.want) + '), FOOD ' + (a3 && a3.food.shown && a3.food.shown.n) + ' (' + (a3 && a3.food.n) + ' blocks: ' + (a3 && a3.food.want) + '); '
       + (a3 && a3.town) + "'s jobs before he went in '" + (a3 && a3.before) + "', after '" + (a3 && a3.after && a3.after.text) + "' (its board: " + (a3 && a3.board) + ')', a3ok(a3), JSON.stringify(a3));
    ok('P planted: a SCRAP count a step off, and jobs said for a town he never walked into, each read red on Y4e',
       !!a3 && !a3ok(Object.assign({}, a3, { scrap: Object.assign({}, a3.scrap, { want: (a3.scrap.want + 1) % 4 }) })) && !a3ok(Object.assign({}, a3, { been: false, before: '2' })));
    /* Y4b ROW 792 (EYES 2): the map's own line at its foot (streetSay, a patrol came through) while the panel shows the four marks: the
       whole panel stays on the glass (its face and words were above the top sideways) and off the line. P planted: the old rule (always
       above the line) reads red where it would leave the glass */
    const y4b = await F.evaluate(async () => { streetSay('ANARCHISTS CAME THROUGH HERE JUST NOW. A PATROL, AND THEY ARE CLOSE.'); await new Promise(r => setTimeout(r, 1500));
      const d = document.getElementById('yourplace'), p = document.getElementById('packline'); if (!d || !p) return null; const b = d.getBoundingClientRect(), a = p.getBoundingClientRect(), f = d.querySelector('canvas');
      const fr = f ? f.getBoundingClientRect() : null;
      return { top: Math.round(b.top), bottom: Math.round(b.bottom), h: Math.round(b.height), H: innerHeight, line: [Math.round(a.left), Math.round(a.top), Math.round(a.right), Math.round(a.bottom)], box: [Math.round(b.left), Math.round(b.right)],
        meets: !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom), face: fr ? Math.round(fr.top) : null, on: d.classList.contains('on'),
        why: window.__YOUR_PLACE ? [window.__YOUR_PLACE.step, window.__YOUR_PLACE.hidden, ((document.getElementById('bmvoice') || {}).textContent || '').slice(0, 80)].join(':') : '' }; });
    const room = q => !!q && (q.line[1] - 8 - q.h >= 8 || q.line[3] + 8 + q.h <= q.H - 8 || (q.line[0] < q.box[0] && q.box[1] - q.line[2] - 8 >= 220));   /* a clear place for the panel exists */
    const whole = q => !!q && q.on && q.top >= 0 && q.bottom <= q.H && (!q.meets || !room(q)) && q.face != null && q.face >= 0;   /* off the line wherever a clear place exists; never off the glass */
    ok('Y4b (row 792) the map\'s own line at its foot while the panel shows the marks: the panel ' + (y4b ? y4b.top + ' to ' + y4b.bottom + ' of ' + y4b.H + (y4b.meets ? (room(y4b) ? ', ON the line though a clear place exists' : ', over the line: no place on this glass clears it (above, below or beside), so the panel stays whole') : ', off the line') + ', its face at y ' + y4b.face : 'missing'),
       whole(y4b), JSON.stringify(y4b));
    if (y4b && y4b.line[1] - 8 - y4b.h < 0) ok('P planted: the old rule (always above the line: its top at ' + (y4b.line[1] - 8 - y4b.h) + ') reads red on Y4b', !whole(Object.assign({}, y4b, { top: y4b.line[1] - 8 - y4b.h, face: y4b.line[1] - 8 - y4b.h + 10 })));
    await P.screenshot({ path: path.join(require('os').tmpdir(), 'hb6_y4b_' + prof + '.png') });   /* the card's picture */
    await F.evaluate(() => { const l = document.getElementById('packline'); if (l) { l.textContent = ''; l.style.display = 'none'; } });
    /* Y4c ROW 793 (EYES 2: one new game in four, 'NOTHING GOOD NEAR. WALK ON.' and only CLOSE): nothing good within twelve (the near list
       emptied for this block, the valley EYES met), the map looks further out a slice at a time: ground 13 blocks or more away, no look
       longer than 25 ms, and the face says which way with WALK THERE. P planted: the old answer (no way, only CLOSE) reads red */
    const y4c = await F.evaluate(async () => { const x = city.x | 0, y = city.y | 0; HOME.cand = { k: x + ',' + y, t: Date.now() + 1e9, list: [] }; HOME.here = null; HOME.far = null; HOME.spots = null;
      let b = null, worst = 0, looks = 0; for (let i = 0; i < 60 && !(b && b.far); i++) { const t = performance.now(); b = BohemiaHomeMap.state().better; worst = Math.max(worst, performance.now() - t); looks++; await new Promise(r => setTimeout(r, 60)); }
      return { b: b && { far: b.far, d: b.d, ring: Math.max(Math.abs(b.block[0] - x), Math.abs(b.block[1] - y)), dir: b.dir, block: b.block }, worst: Math.round(worst), looks }; });
    for (let i = 0; i < 24; i++) { const st = await GL.state(F); if (st && /^Nothing good near/.test(st.line || '')) break; await P.waitForTimeout(250); }   /* the panel's next look (every 250 ms) */
    await P.waitForTimeout(400); const l4c = await laid(P, F);
    await P.waitForTimeout(2600); await P.screenshot({ path: path.join(require('os').tmpdir(), 'hb6_y4c_' + prof + '.png') });   /* the card's picture, the line typed out */
    const far4 = (q, l) => !!q && !!q.b && q.b.far && q.b.ring >= 13 && q.worst <= 25 && !!l && /^Nothing good near\. Go (north|south|east|west)/.test(l.line || '') && l.bs[0].id === 'walk' && l.bs[0].gold;
    ok('Y4c (row 793) nothing good within twelve: the map found ground ' + (y4c && y4c.b ? y4c.b.ring + ' blocks ' + y4c.b.dir : 'nowhere') + ' in ' + (y4c && y4c.looks) + ' looks, the longest ' + (y4c && y4c.worst) + ' ms; the face: "' + (l4c && l4c.line) + '", ' + (l4c ? l4c.bs.map(b => b.id).join(', ') : '-'),
       far4(y4c, l4c), JSON.stringify([y4c, l4c && [l4c.line, l4c.bs]]));
    ok('P planted: the old answer ("Nothing good near. Walk on.", only CLOSE) reads red on Y4c', !far4(Object.assign({}, y4c, { b: null }), { line: 'Nothing good near. Walk on.', bs: [{ id: 'close', gold: true }] }));
    await F.evaluate(() => { HOME.cand = null; HOME.here = null; HOME.far = null; HOME.spots = null; }); await P.waitForTimeout(800);
    /* A3 the marks on the map */
    const mk = async () => { const fb = await (await F.frameElement()).boundingBox(); return F.evaluate(fbx => [...document.querySelectorAll('#ypmarks.on button')].filter(b => b.style.visibility !== 'hidden').map(b => {
      const r = b.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, h = document.elementFromPoint(cx, cy), x = +b.dataset.x, y = +b.dataset.y;
      const cvr = document.getElementById('cv').getBoundingClientRect();   /* the pin's foot in the canvas's own pixels, read back by CBcellAt's flat ground answer (its camera, its iso) */
      const ox = Math.round(CVW / 2 - (city.x - city.y) * TW / 2 + panX), oy = Math.round(CVH / 2 - (city.x + city.y) * TH / 2 + panY), fx = r.left + r.width / 2 - cvr.left, fy = r.bottom - cvr.top;
      const dx = fx - ox, dy = fy - oy - TH / 2, bx = Math.round(dx / TW + dy / TH), by = Math.round(dy / TH - dx / TW);
      return { x, y, best: b.classList.contains('best'), face: !!b.querySelector('canvas'), w: Math.round(r.width), h: Math.round(r.height), hit: !!h && b.contains(h), foot: [bx, by], tx: fbx.x + cx, ty: fbx.y + cy, cx, cy }; }), fb); };
    await P.waitForTimeout(600); await GL.until(F, [], 20000);   /* the marks hide with the panel while another face speaks */
    const m3 = await mk(), b3 = await F.evaluate(() => { const b = BohemiaHomeMap.state().better; return b ? b.block : null; });
    const apart = m3.every((a, i) => m3.every((q, j) => i === j || Math.abs(a.cx - q.cx) >= 44 || Math.abs(a.cy - q.cy) >= 44));
    const thumbs3 = ms => ms.length > 0 && ms.every(m => m.w >= 44 && m.h >= 44 && m.hit);
    ok('A3 marks on the map (' + m3.map(m => m.x + ',' + m.y + (m.best ? ' PICK' : '') + ' foot ' + m.foot).join('; ') + '): each on its own block, each a thumb under the finger, none within a thumb of another; the pick carries his face and is BETTER\'s block (' + b3 + ')',
       thumbs3(m3) && apart && m3.every(m => m.foot[0] === m.x && m.foot[1] === m.y) && m3.filter(m => m.best).length === 1 && m3.filter(m => m.best)[0].face && !!b3 && m3.filter(m => m.best)[0].x === b3[0] && m3.filter(m => m.best)[0].y === b3[1], JSON.stringify([m3, b3]));
    await F.evaluate(() => { const b = document.querySelector('#ypmarks.on button'); if (b) { b.style.width = '30px'; b.style.height = '30px'; } });
    const m3p = await mk(); await F.evaluate(() => { const b = document.querySelector('#ypmarks.on button'); if (b) { b.style.width = ''; b.style.height = ''; } });
    ok('P4 planted: a mark shrunk to 30 px reads red on A3\'s thumb test', !thumbs3(m3p), JSON.stringify(m3p.map(m => [m.w, m.h])));
    /* A4 a tap on another mark, then on his pick */
    const other4 = m3.filter(m => !m.best)[0], pick4 = m3.filter(m => m.best)[0];
    let s4o = null, p4o = null;
    if (other4) { await GL.until(F, [], 20000); await P.touchscreen.tap(other4.tx, other4.ty); await P.waitForTimeout(900); s4o = await GL.until(F, 'spot', 15000); p4o = await GL.panel(F); }
    const g4o = other4 ? await F.evaluate(o => { const s = BohemiaHomeMap.spots().filter(q => q.x === o.x && q.y === o.y)[0]; return s ? { gives: BohemiaHome.gives(s.g), g: [s.g.water, s.g.power, s.g.road, Math.max(0, 3 - s.g.danger), s.g.scrap | 0, s.g.food | 0] } : null; }, other4) : null;
    if (pick4) { await GL.until(F, [], 20000); const m = (await mk()).filter(q => q.best)[0] || pick4; await P.touchscreen.tap(m.tx, m.ty); await P.waitForTimeout(900); }
    const s4p = await GL.until(F, 'pick', 15000), p4p = await GL.panel(F);
    ok('A4 a tap on another mark: "' + (s4o ? s4o.line : 'no other mark on the glass') + '" (its own: "' + (g4o && g4o.gives) + '", marks ' + (p4o && p4o.marks.map(m => m.n).join('')) + '); on his pick: "' + (s4p && s4p.line) + '", WALK THERE',
       (!other4 || (!!s4o && s4o.step === 'spot' && !!g4o && s4o.line === g4o.gives && !!p4o && p4o.marks.map(m => m.n).join() === g4o.g.join())) && !!s4p && s4p.step === 'pick' && /^That one\. /.test(s4p.line) && !!p4p && p4p.buttons[0] === 'walk',
       JSON.stringify([s4o, g4o, p4o && p4o.marks, s4p]));
    await GL.tap(P, F, 'walk', 600);
    const y4g = await GL.until(F, ['going', 'arrived'], 15000);
    let y4a = null;
    for (let i = 0; i < 120; i++) { await P.waitForTimeout(500);
      await F.evaluate(() => { try { if (window.BohemiaRoadEvents && BohemiaRoadEvents.up()) BohemiaRoadEvents.close(); } catch (e) {} });   /* a card on the road is another gate's: answered away */
      const s = await GL.state(F); if (s && s.step === 'arrived' && s.shown) { y4a = s; break; } }
    const at4 = await F.evaluate(() => [city.x, city.y]), l4a = await laid(P, F);
    /* GROUND ONE 12/15 (VAMILY rule 658(a), ask row 1206): where he stops his man reads THAT ground: 'This is it. Plant it.' only on good
       ground, else what is wrong and where better is (was: 'This is it' on any plantable block, PLANT HERE gold); PLANT is still there */
    const e4 = await F.evaluate(() => { const s = BohemiaHomeMap.state(); const st = BohemiaHome.step({ offer: true, open: true, going: true, here: s.here, better: s.better, target: [0, 0], at: [0, 0] });
      return { line: st.line, verdict: s.here && s.here.g && s.here.g.verdict }; });
    ok('Y4 WALK THERE walks him (' + (y4g && y4g.step) + ': "' + (y4g && y4g.line) + '"), and where he stops ' + at4 + ' (the way pointed ' + (spot && spot.to) + ', ' + e4.verdict + ' ground): "' + (y4a && y4a.line) + '", PLANT there, one gold',
       !!y4g && (y4g.step === 'going' || y4g.step === 'arrived') && !!y4a && y4a.line === e4.line && (e4.verdict === 'good') === /^This is it/.test(y4a.line) && !!l4a && l4a.thumbs
       && l4a.bs.some(b => b.id === 'plant' || b.id === 'plant_weak') && l4a.bs.filter(b => b.gold).length === 1,
       JSON.stringify([y4g, y4a, at4, e4, l4a && l4a.bs]));
    /* Y5 PLANT HERE, are you sure, PLANT HERE (GROUND ONE: on weak ground with better further off it is the plain PLANT under WALK THERE) */
    if (!(await GL.button(P, F, 'plant'))) await GL.tap(P, F, 'plant_weak', 800); else await GL.tap(P, F, 'plant', 800);
    const y5 = await GL.until(F, 'sure', 15000), l5 = await laid(P, F);
    ok('Y5 PLANT HERE asks "' + (y5 && y5.line) + '" with PLANT HERE and NOT YET (' + (l5 && l5.bs.map(b => b.w + 'x' + b.h).join(', ')) + ')', !!y5 && y5.line === 'Are you sure? This is permanent.' && !!l5 && l5.thumbs && l5.bs.map(b => b.id).join() === 'plant,no', JSON.stringify([y5, l5 && l5.bs]));
    await GL.tap(P, F, 'plant', 1800);
    const pl5 = await F.evaluate(() => BohemiaHomeMap.state().planted), y5p = await GL.until(F, 'planted', 20000), l5p = await laid(P, F);
    ok('Y5 planted (' + pl5 + '): "' + (y5p && y5p.line) + '" and GO IN, gold, under the finger', pl5 && !!y5p && y5p.step === 'planted' && !!l5p && l5p.thumbs && l5p.bs.map(b => b.id).join() === 'in' && l5p.bs[0].gold, JSON.stringify([y5p, l5p && l5p.bs]));
    /* H3 PLAN H (HOME BASE 7 12/4): planted, on the map, the phone's band is YOUR PLACE, the record's door */
    let hb1 = null; for (let i = 0; i < 12; i++) { hb1 = await band(P); if (hb1 && hb1.on) break; await P.waitForTimeout(250); }
    let pg3 = null, pg3b = null;
    if (hb1 && hb1.on) { await P.touchscreen.tap(hb1.x, hb1.y); await P.waitForTimeout(900); pg3 = await phonePage(P);
      const back = await P.evaluate(() => { const b = document.querySelector('#bohphone .page .ph'); if (!b) return null; const r = b.getBoundingClientRect(); return r.width > 2 ? [r.left + r.width / 2, r.top + r.height / 2] : null; });
      if (back) { await P.touchscreen.tap(back[0], back[1]); await P.waitForTimeout(700); } pg3b = await phonePage(P); }
    ok('H3 (plan H) before planting the band had no YOUR PLACE (' + (hb0 && hb0.on) + '); planted, on the map, it says "' + (hb1 && hb1.txt) + '" (' + (hb1 && hb1.w + 'x' + hb1.h + (hb1.hit ? '' : ' MISSED')) + '); a tap opens its record ("' + (pg3 && pg3.txt.slice(0, 90)) + '"), its back puts it away (' + (pg3b && JSON.stringify(pg3b.page)) + ')',
       bandOk(hb0, hb1, pg3, pg3b), JSON.stringify([hb0, hb1, pg3, pg3b]));
    ok('P planted: the band shown before planting reads red on H3', !bandOk(Object.assign({}, hb0, { on: true }), hb1, pg3, pg3b));
    /* Y6 GO IN by the map's own door */
    await GL.tap(P, F, 'in', 1200);
    let fr = null; for (let i = 0; i < 80 && !fr; i++) { await P.waitForTimeout(400); for (const x of P.frames()) if (/SETTLEMENT/.test(x.url()) && await x.evaluate(() => { try { return BohemiaSettlement.ready() && !!(window.__HOME_FEED && window.__HOME_FEED.on); } catch (e) { return false; } }).catch(() => false)) { fr = x; break; } }
    const y6 = await GL.until(F, 'inside', 30000), l6 = await laid(P, F);
    const lot = fr ? await fr.evaluate(() => { const w = BohemiaSettlement.where('build'); return w ? [w.x, w.y] : null; }) : null;
    const arrive6 = fr ? await fr.evaluate(() => { const a = document.getElementById('arrive'); return !!(a && a.classList.contains('on')); }) : null;   /* the line came after the place's arrival card */
    const sfb = fr ? await (await fr.frameElement()).boundingBox() : null, mfb = await (await F.frameElement()).boundingBox();
    const lotOnGlass = lot && sfb ? [sfb.x + lot[0] - mfb.x, sfb.y + lot[1] - mfb.y] : null, gb = l6 && l6.geo.box;
    const overLot = !!(lotOnGlass && gb && lotOnGlass[0] >= gb[0] && lotOnGlass[0] <= gb[0] + gb[2] && lotOnGlass[1] >= gb[1] && lotOnGlass[1] <= gb[1] + gb[3]);
    ok('Y6 GO IN opened his place (' + !!fr + '); once its arrival card is gone (' + !arrive6 + ') the glass says "' + (y6 && y6.line) + '", not over the empty lot it means (' + (lotOnGlass && lotOnGlass.map(Math.round)) + ' against ' + gb + ')', !!fr && !!y6 && y6.step === 'inside' && arrive6 === false && !!lot && !overLot, JSON.stringify([y6, lot, gb, arrive6]));
    /* F1 PLAN F (HOME BASE 7 12/4): the empty lots breathe once as the glass says it (the screen's own paint log, read after the bar) */
    let f1 = null; for (let i = 0; i < 30 && fr; i++) { await P.waitForTimeout(250); f1 = await fr.evaluate(() => { const d = __HOME_PLOTS_DRAWN(); return d ? { log: d.cueLog, cues: d.cues, cue: d.cue, plots: d.plots.length } : null; }); if (f1 && f1.cues && f1.cue === null && f1.log.length) break; }   /* the bar is two seconds; read it when it is over */
    ok('F1 (plan F) the empty lots breathed once as "' + (y6 && y6.line) + '" was said: ' + (f1 && f1.log ? f1.log.map(x => x[0] + 'ms ' + x[1]).join(', ') : 'no breath') + ' (' + (f1 && f1.cues) + ' cue, ' + (f1 && f1.plots) + ' lots drawn)',
       !!f1 && breathOk(f1.log, f1.cues) && f1.cue === null, JSON.stringify([f1, await F.evaluate(() => BohemiaHomeMap.cues ? BohemiaHomeMap.cues().map(c => Object.assign({ abs: Math.round(performance.timeOrigin + c.t) }, c)) : null),
         await Promise.all(P.frames().filter(x => /SETTLEMENT/.test(x.url())).map(x => x.evaluate(() => ({ id: window.frameElement && window.frameElement.id, got: window.__HOME_CUE_GOT || null, on: !!(window.__HOME_FEED && __HOME_FEED.on), born: Math.round(performance.timeOrigin), now: Math.round(performance.timeOrigin + performance.now()) })).catch(e => String(e).slice(0, 60)))),
         await F.evaluate(() => (window.__YOUR_PLACE && window.__YOUR_PLACE.said || []).slice(-3))]));
    ok('P planted: a flat glow (no rise and fall) reads red on F1', !breathOk((f1 && f1.log || []).map(x => [x[0], 0.5]), 1));
    /* Y7 the lot, the desk, a build, the sheet closed: said once, then quiet */
    let y7 = null, y7b = null, y7q = null, bought = null;
    if (fr && lot) {
      /* his place's camera can be pushing in on patrol as the finger lands: a player taps the lot again; three tries, the lot read each time */
      for (let i = 0; i < 3; i++) { const w = await fr.evaluate(() => { const w = BohemiaSettlement.where('build'); return w ? [w.x, w.y] : null; }); if (!w) break;
        await P.touchscreen.tap(sfb.x + w[0], sfb.y + w[1]); await P.waitForTimeout(1500); if (await fr.evaluate(() => !!BohemiaSettlement.state.open)) break; }
      y7 = await GL.state(F);
      /* G2 PLAN G (HOME BASE 7 12/4): the first desk is three and MORE; MORE the whole desk; the lot again, three again */
      const desk = () => fr.evaluate(() => ({ open: BohemiaSettlement.state.open, line: ((document.querySelector('#sbody .say') || {}).innerText || '').replace(/\s+/g, ' ').trim(),
        rows: [...document.querySelectorAll('#sbody .act')].map(b => b.dataset.build || b.dataset.place || (b.dataset.more != null ? 'MORE' : '?')), bill: !!document.querySelector('#sbody .hdesk'), chips: !!document.querySelector('#sbody .hcan'), p1: window.__HOME_PLAN1 || null }));
      const settled = async sel => { let a = null; for (let i = 0; i < 20; i++) { const b = await fr.evaluate(q => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(); return r.width > 2 ? [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)] : null; }, sel);
        if (b && a && b[0] === a[0] && b[1] === a[1]) return b; a = b; await P.waitForTimeout(150); } return a; };   /* the sheet slides up: a thumb waits for it to stop */
      const g2a = await desk(); const mo = await settled('#sbody .act.hmore'); if (mo) { await P.touchscreen.tap(sfb.x + mo[0], sfb.y + mo[1]); await P.waitForTimeout(900); }
      const g2b = await desk(); const cl2 = await settled('#close'); if (cl2) { await P.touchscreen.tap(sfb.x + cl2[0], sfb.y + cl2[1]); await P.waitForTimeout(900); }
      const w2 = await fr.evaluate(() => { const w = BohemiaSettlement.where('build'); return w ? [w.x, w.y] : null; }); if (w2) { await P.touchscreen.tap(sfb.x + w2[0], sfb.y + w2[1]); await P.waitForTimeout(1500); }
      /* RE-AIMED 12/13 by HOME BASE THIRTEEN (VAMILY rule 633(a), Paolo 12/12 'Frankenstein ugly shit'; gates/one_plan_at_his_place_gate.js): the first
         desk is still the three (food, water, a wall) said plainly, with NEXT TO EARN and HOW IT WORKS under them; the whole desk behind MORE (sixteen
         tiles, the bill, the chips) is CUT: no MORE, never twelve rows; the lot again, the same three */
      const g2c = await desk(), FL = DATA.flow.first_desk, OP = (DATA.one_plan || {}).desk || {}, three = q => { const b = !!q && q.rows.filter(r => r !== '?' && r !== 'MORE'), ff = (q && q.p1 && q.p1.firstFit) || FL.show;   /* the plan G three that fit the plot he tapped lead, filled to three from what fits (HOME BASE THIRTEEN) */
        return !!q && q.open === 'build' && b.length >= 1 && b.length <= 3 && b.slice(0, ff.length).join() === ff.join() && ff.every(id => FL.show.indexOf(id) >= 0) && (q.line === '' || q.line.indexOf(OP.first || FL.line) >= 0 || q.line.indexOf(FL.line) >= 0 || /further back/.test(q.line) || q.line.indexOf(((DATA.look || {}).words || {}).pick_build || '\u0000') >= 0)   /* RE-AIMED 12/15 by YOUR PLACE TWO (rule 652(c)): the first strip's one line, 'Pick what we build here.' */   /* RE-AIMED 12/13 by YOUR PLACE ONE (rule 645(e)): the strip of pictures says no line */ && !q.bill && !q.chips; };
      ok('G2 (plan G, one plan) the first desk on the lot: ' + (g2a && g2a.rows.join(' ')) + ', "' + (g2a && g2a.line) + '", no bill or chips, no MORE grid (' + (g2b && g2b.rows.length) + ' rows); the lot again: ' + (g2c && g2c.rows.join(' ')),
         three(g2a) && !!g2b && g2b.rows.length <= 6 && !g2b.bill && g2b.rows.indexOf('MORE') < 0 && three(g2c), JSON.stringify([g2a, g2b, g2c]));
      bought = await fr.evaluate(() => { const b = [...document.querySelectorAll('#sbody .act[data-build]')].filter(e => !e.disabled)[0]; if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, t: b.innerText.replace(/\s+/g, ' ').slice(0, 40), id: b.dataset.build }; });
      if (bought) { await P.touchscreen.tap(sfb.x + bought.x, sfb.y + bought.y); await P.waitForTimeout(1500); }
      /* G3 PLAN G: the sheet steps aside so he sees it go up */
      const g3 = await fr.evaluate(() => { const d = __HOME_PLOTS_DRAWN(); return { open: BohemiaSettlement.state.open, going: (d && d.slots || []).filter(x => /~$/.test(x)), taped: (window.__HOME_FEED_DRAWN && __HOME_FEED_DRAWN().going) || null, cues: d && d.cues }; });
      const g3s = await GL.state(F);   /* YOUR PLACE ONE: read, not waited for (nothing is shown inside his place) */
      ok('G3 (plan G) ' + (bought && bought.id) + ' bought: the sheet stepped aside (' + (g3 && g3.open) + '), the lot going up on his camera (' + (g3 && g3.going.join()) + '), the glass "' + (g3s && g3s.line) + '"; the lots did not breathe again (' + (g3 && g3.cues) + ' cue)',
         /* RE-AIMED 12/13 by YOUR PLACE ONE (VAMILY rule 645(e): no text box anywhere at his place): the glass says nothing inside his place;
            what he bought is seen going up on his camera (it said 'It goes up tonight. Tomorrow it stands.' on a card beside the phone) */
         !!bought && !!g3 && g3.open === null && g3.going.length === 1 && g3.going[0].indexOf('=' + bought.id + '~') > 0 && !!g3s && g3s.step === 'built' && !g3s.shown && g3.cues === 1, JSON.stringify([bought, g3, g3s]));
      const cx = await fr.evaluate(() => { const x = document.getElementById('close'); if (!x) return null; const r = x.getBoundingClientRect(); return r.width > 1 ? [r.left + r.width / 2, r.top + r.height / 2] : null; });
      if (cx) await P.touchscreen.tap(sfb.x + cx[0], sfb.y + cx[1]); await P.waitForTimeout(1200);   /* the sheet's own close, by a tap */
      y7b = await GL.state(F);   /* YOUR PLACE ONE (rule 645(e)): the glass says nothing inside his place */
      for (let i = 0; i < 40; i++) { await P.waitForTimeout(500); const s = await GL.state(F); if (s && s.step === 'quiet') { y7q = s; break; } }
    }
    const y7ok = !!y7 && !y7.shown && !!bought && !!y7b && !y7b.shown && !!y7q && !y7q.shown;
    ok('Y7 a tap on the lot opened BUILD\'s desk and the glass stepped aside (' + (y7 && y7.step + (y7.shown ? ' SHOWN' : ' off')) + '); ' + (bought && bought.t) + ' bought, the desk closed: "' + (y7b && y7b.line) + '"; then quiet (' + (y7q && y7q.step) + ')',
       !!y7 && !y7.shown && !!bought && !!y7b && !y7b.shown && !!y7q && !y7q.shown, JSON.stringify([y7, bought, y7b, y7q]));   /* RE-AIMED 12/13 by YOUR PLACE ONE (rule 645(e)): nothing said on the glass inside his place */
    /* H2 THE WAY BACK: out of his place, at his door nothing; walked away by the map's own travel, one YOUR PLACE; a tap, home */
    await F.evaluate(() => { try { loopClose(); } catch (e) {} }); await P.waitForTimeout(1800);
    const h0 = await GL.state(F);
    const to2 = await F.evaluate(() => { const r = BohemiaHomeMap.rec(), px = r.planted.x, py = r.planted.y;
      for (let d = 5; d < 12; d++) for (let dy = -d; dy <= d; dy++) for (let dx = -d; dx <= d; dx++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== d) continue; const x = px + dx, y = py + dy;
        if (cityWalkable(x, y) && !loopTownAt(x, y, 1) && !loopJobAt(x, y)) { travelTo(null, null, [x, y]); return [x, y]; } } return null; });   /* HOME BASE 8: a block a town is beside is its door (arriving opens it, measured: HOME CENTER), never 'away' */
    for (let i = 0; i < 80; i++) { await P.waitForTimeout(400); await F.evaluate(() => { try { if (window.BohemiaRoadEvents && BohemiaRoadEvents.up()) BohemiaRoadEvents.close(); } catch (e) {} }); if (await F.evaluate(() => !TRAVEL)) break; }
    const h1 = await GL.until(F, 'home', 20000), lh = await laid(P, F), bh = await GL.button(P, F, 'home'), at2 = await F.evaluate(() => [city.x, city.y]), ff2 = await F.evaluate(() => { const f = BohemiaHomeMap.flowFacts(); f.mode = MODE; f.frame = !!(LOOP.frame && LOOP.frame.style.display === 'block'); f.open = LOOP.open && LOOP.open.name; f.meet = !!(MEET && MEET.up); f.camp = !!(CAMP && CAMP.on); f.fight = !!LOOP.fighting; return f; }).catch(e => String(e));
    ok('H2 at his door the glass is quiet (' + (h0 && h0.step) + '); walked away to ' + at2 + ': one YOUR PLACE button, on the phone (rule 238(i)): ' + (bh ? '"' + bh.label + '" ' + bh.w + 'x' + bh.h + ' inside the phone ' + bh.inPhone + (bh.hit ? '' : ' MISSED') : 'MISSING') + '; the glass ' + (lh ? 'STILL DRAWS ONE' : 'draws nothing'),
       y7ok && !!h0 && !h0.shown && !!to2 && !!h1 && !h1.timedOut && h1.step === 'home' && h1.phone && !lh && !!bh && bh.phone && bh.inPhone && bh.hit, JSON.stringify([ff2, h0, to2, bh]));
    await GL.tap(P, F, 'home', 1200);
    let home2 = null; for (let i = 0; i < 100 && !home2; i++) { await P.waitForTimeout(400); await F.evaluate(() => { try { if (window.BohemiaRoadEvents && BohemiaRoadEvents.up()) BohemiaRoadEvents.close(); } catch (e) {} });
      home2 = await F.evaluate(() => BohemiaHomeMap.flowFacts().inside ? { at: [city.x, city.y], place: LOOP.open && LOOP.open.name } : null); }
    await P.waitForTimeout(3500); const h3 = await GL.state(F);   /* the build was booked on the last visit: nothing is said again */
    const ypPress = await P.evaluate(() => window.__PHONE_YOUR_PLACE | 0).catch(() => -1);   /* PHONE ONE: how many times the phone's band pressed it */
    ok('H2 a tap on YOUR PLACE walks him home and opens it (' + JSON.stringify(home2) + '; the phone pressed it ' + ypPress + '); inside, the glass says nothing again (' + (h3 && h3.step) + ')', !!home2 && !!h3 && h3.step === 'quiet' && !h3.shown, JSON.stringify([home2, h3]));
    await d.close();
  }
  done();
})().catch(e => { console.error(e); process.exit(1); });
