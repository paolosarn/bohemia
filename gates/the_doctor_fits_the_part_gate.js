#!/usr/bin/env node
/* THE DOCTOR FITS THE PART (PERKS 6, 12/6/26; VAMILY rule 524 with (f) and (g); Paolo 12/6: 'right off the bat... you can buy endgame
   implants... anyone could, you just need the money, you need the batteries'; 'What do you mean back rooms... We already have doctors
   and shit, bro'; 'have it fair, tough, but not often... let's say a 15-day debuff, some calm shit'). The doctor we already have (the
   town screen's clinic) sells and fits the five real parts from the first day, the price the only gate; about one fitting in ten goes
   wrong and leaves a fifteen-day wound from the injury table, halved at the clinic, never death, never the part lost.
     STATIC (node, no browser)
     D1 THE DATA: records/target/bb/implant_clinic.json: a camp's clinic carries nothing, a town's a part of a fortress's, only a fortress
        the camera eye, every part one implants.json sells, the brain chip never; every part a bad fitting's wound of its own, each a
        temporary row of injuries.json and a row the fight reads; ours.json implant_fitting (goes_wrong about one in ten, debuff_days 15,
        sourced to 524(g)); implants.json sold_by is the clinic (524(f)), never 'never the clinic'
     D2 THE BROWSER'S COPY: engine/bohemia_long_injury.js inlines exactly the rows a clinic can give, each the file's row
     D3 THE ENGINE: a fitting puts the part in the doctor's book; a new copy of the man carries it (partsOf), its perks wake on the
        part's own day and company() hands them; a second of the same is refused; the shelf's one is gone this stock and back the next;
        over 4000 seeded fittings one in ten goes wrong (0.07 to 0.13); a bad one is a 15-day wound of the part's own rows on the man,
        the clinic halves it (15 to 7.5), it goes to the fight (handOver's fresh), nobody dies, the part stays; YOU too; a longer wound
        he already carries stays
     D4 THE PRICES ARE THE TABLE'S: the shelf's five are implants.json's own prices, cheapest first (CLINIC ONE 12/6, rule 557: 3000
        to 17500; this leg read them typed until then), and the battery table carries implants.json's prices
     ON THE PAGE (the town screen alone, a phone upright 390 x 844)
     A1 a fortress's clinic opens on a real finger: five parts at the table's prices, cheapest first, the doctor says the idle line
     A2 one tap on the camera eye: the doctor says the price, one in ten and 15 days; the company is listed, YOU among them
     A3 one tap on a man says his name; a second pays exactly the price, the part is in the book, the eye says SOLD
     A4 a bad fitting (the table's odds planted at 1): the man's 15-day wound is on the clinic's own card at once, and paying halves it
     A5 a town's clinic carries four (no eye) and a man who has a part reads HAS ONE and is shut; a camp's clinic carries none
     A6 the crew screen (BOHEMIA_ROSTER_SCREEN) draws the fitted part on his card, its own name leading its perk, read off the doctor's book
     A7 no page errors on either page
   PLANT (--plant): a camp's clinic carrying the pacemaker turns D1 red; odds of none turn D3 red.
   Run: node gates/the_doctor_fits_the_part_gate.js [--plant] [--static]. About 1 min. */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.resolve(__dirname, '..'), BB = path.join(ROOT, 'records/target/bb');
const PLANT = process.argv.includes('--plant'), STATIC = process.argv.includes('--static');
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };

const CL = J('records/target/bb/implant_clinic.json'), IM = J('records/target/bb/implants.json'), OURS = J('records/target/bb/ours.json'), INJ = J('records/target/bb/injuries.json');
if (PLANT) { CL.carried_at.value.camp = ['pacemaker']; OURS.implant_fitting = JSON.parse(JSON.stringify(OURS.implant_fitting)); OURS.implant_fitting.value.goes_wrong = 0; console.log('=== PLANTED: a camp carries the pacemaker (D1 red), no fitting ever goes wrong (D3 red) ==='); }

/* D1 */
const C = CL.carried_at.value, sold = IM.implants.map(r => r.id), temp = {}; INJ.rows.filter(r => r.kind === 'temporary').forEach(r => { temp[r.id] = r; });
const FIGHT = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8');
const W = CL.fitting_wounds.value, F = OURS.implant_fitting && OURS.implant_fitting.value;
const woundsOk = sold.every(id => Array.isArray(W[id]) && W[id].length > 0 && W[id].every(r => temp[r] && Object.keys(temp[r].effects).some(k => typeof temp[r].effects[k] === 'number' && FIGHT.indexOf(k) >= 0)));
const sub = (C.town || []).every(id => (C.fortress || []).indexOf(id) >= 0), all = [].concat(C.camp || [], C.town || [], C.fortress || []);
leg(Array.isArray(C.camp) && C.camp.length === 0 && sub && (C.fortress || []).indexOf('camera_eye') >= 0 && (C.town || []).indexOf('camera_eye') < 0 && all.every(id => sold.indexOf(id) >= 0) && sold.every(id => (C.fortress || []).indexOf(id) >= 0),
  'D1a where: a camp\'s clinic none, a town\'s ' + (C.town || []).length + ' of a fortress\'s ' + (C.fortress || []).length + ', the camera eye only a fortress\'s, every part sold somewhere, no brain chip', JSON.stringify(C));
leg(woundsOk, 'D1b every part a bad fitting\'s wound, each a temporary row of the injury table the fight reads', JSON.stringify(W));
leg(!!F && F.goes_wrong >= 0.05 && F.goes_wrong <= 0.15 && F.debuff_days === 15 && /524\(g\)/.test(OURS.implant_fitting.source || ''),
  'D1c the table (ours.json implant_fitting, TUNING\'s): about one fitting in ten goes wrong, 15 days, sourced to 524(g)', JSON.stringify(F));
leg(/524\(f\)/.test(IM.sold_by.source) && !/never the clinic/.test(IM.sold_by.value) && CL.draft === true, 'D1d implants.json sold_by is the clinic (524(f)); the words are draft', IM.sold_by.value.slice(0, 80));

/* D2 */
const LIsrc = fs.readFileSync(path.join(ROOT, 'engine/bohemia_long_injury.js'), 'utf8');
const inl = (LIsrc.match(/var TEMP = HASREQ[\s\S]*?:\s*(\{[\s\S]*?\n    \});/) || [])[1];
let inline = null; try { inline = Function('return ' + inl)(); } catch (e) { inline = null; }
const want = Array.from(new Set([].concat.apply([], sold.map(id => W[id] || [])))).sort();
const same = inline && JSON.stringify(Object.keys(inline).sort()) === JSON.stringify(want) &&
  want.every(id => JSON.stringify({ n: inline[id].name, e: inline[id].effects, t: inline[id].effects_text }) === JSON.stringify({ n: temp[id].name, e: temp[id].effects, t: temp[id].effects_text }));
leg(!!same, 'D2 the browser\'s copy of the surgery\'s rows is the injury table\'s, exactly the rows a clinic gives', inline ? Object.keys(inline).sort().join(',') + ' vs ' + want.join(',') : 'no inline copy found');

/* D3, D4: the engine, read the way the town screen reads it */
async function engine() {
  const store = {}; global.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
  global.window = global;
  global.fetch = u => { const p = /^fight_people/.test(u) ? path.join(ROOT, 'slices', u) : path.join(BB, path.basename(u)); return Promise.resolve({ ok: true, json: () => Promise.resolve(JSON.parse(fs.readFileSync(p, 'utf8'))) }); };
  require('../engine/bohemia_world_seed.js'); require('../engine/bohemia_money_words.js');
  global.BohemiaLongInjury = require('../engine/bohemia_long_injury.js');
  require('../engine/bohemia_condition.js'); require('../engine/bohemia_roster.js');
  const IC = require('../engine/bohemia_implant_clinic.js'), R = global.BohemiaRoster, CO = global.BohemiaCondition;
  await R.load('x/'); IC.set(CL, IM, OURS);
  const IP = R.data.implantPerks.parts.value;
  /* a */
  const m = { name: 'DESI', look: 'person_town_0' }, k = IP.powered_knee.wakes_after_days;
  let f1 = null; for (let d = 3; d < 60 && !(f1 && f1.ok && !f1.bad); d++) { Object.keys(store).forEach(x => delete store[x]); f1 = IC.fit({ name: 'DESI', look: 'person_town_0' }, 'powered_knee', { day: d, place: 'Mob', period: 1 }); f1.day = d; }
  const copy = { name: 'DESI', look: 'person_town_0' }, parts = R.partsOf(copy), dd = f1.day;
  const asleep = R.implantPerks(copy, dd + k - 1), awake = R.implantPerks(copy, dd + k), co = R.company([copy], dd + k)[0].implants;
  const again = IC.fit({ name: 'DESI' }, 'powered_knee', { day: dd, place: 'Mob', period: 1 });
  leg(f1.ok && parts.length === 1 && parts[0].id === 'powered_knee' && asleep.length === 0 && awake.join() === IP.powered_knee.perks.join() && co.join() === awake.join() && again.has === true,
    'D3a the part goes in the doctor\'s book: a new copy of the man carries it, its perks wake on day ' + k + ' and company() hands them, a second is refused', JSON.stringify(parts) + ' ' + asleep.join('+') + ' -> ' + awake.join('+'));
  leg(IC.inStock('Mob', 1, 'powered_knee') === false && IC.inStock('Mob', 2, 'powered_knee') === true && IC.inStock('Mob', 1, 'pacemaker') === true,
    'D3b the shelf\'s one knee is gone this stock and back with the next; the others stay');
  /* b: the odds */
  let bad = 0; const N = 4000, rows = {}; for (let i = 0; i < N; i++) { const r = IC.roll({ place: 'Reds', man: 'M' + i, id: 'cochlear', day: i % 90, n: i }); if (r.bad) { bad++; rows[r.row] = (rows[r.row] || 0) + 1; if (r.days !== 15) bad = -1e9; } }
  leg(bad / N >= 0.07 && bad / N <= 0.13 && Object.keys(rows).every(r => W.cochlear.indexOf(r) >= 0), 'D3c over ' + N + ' seeded fittings ' + (100 * bad / N).toFixed(1) + '% went wrong (one in ten), each 15 days of the part\'s own rows', JSON.stringify(rows));
  /* c: a bad one on a man, then YOU */
  const findBad = (who, id, main) => { for (let i = 0; i < 400; i++) { Object.keys(store).filter(x => x !== 'bohemia.condition.v1').forEach(x => delete store[x]);
    const man = { name: who, main: !!main }, r = IC.fit(man, id, { day: i, place: 'Remnants', period: 9000 + i }); if (r.bad) return { r, man, day: i }; } return null; };
  Object.keys(store).forEach(x => delete store[x]);
  const b1 = findBad('RAUL', 'camera_eye'), w1 = CO.wounded().filter(w => w.name === 'RAUL')[0], ho = b1 ? CO.handOver([{ name: 'YOU' }, { name: 'RAUL' }]).company[1].fresh : null;
  const t1 = b1 ? CO.treat('RAUL') : null, kept = b1 ? R.partsOf({ name: 'RAUL' }).some(p => p.id === 'camera_eye') : false;
  leg(!!b1 && !!w1 && w1.days === 15 && W.camera_eye.indexOf(w1.mark) >= 0 && ho && ho[0] && ho[0].share === 1 && t1 && t1.left === 7.5 && kept && CO.get().dead.length === 0,
    'D3d a bad fitting: RAUL carries ' + (w1 ? w1.mark + ' for ' + w1.days + ' days' : 'nothing') + ', the fight gets it, the clinic halves it (' + (t1 ? t1.before + ' -> ' + t1.left : '?') + '), the eye stays in, nobody dead');
  const b2 = findBad('THE BOSS', 'pacemaker', true), wy = CO.wounded().filter(w => w.name === 'YOU')[0], ty = wy ? CO.treat('YOU') : null;
  leg(!!b2 && !!wy && wy.days === 15 && ty && ty.left === 7.5, 'D3e YOU too: his bad fitting is on the clinic\'s list and halves', wy ? wy.mark : 'none');
  const s0 = CO.get(); s0.men.LALO2 = { shown: 'LALO2', wound: { mark: 'broken_knee', left: 20, of: 20, day: 0 } }; localStorage.setItem('bohemia.condition.v1', JSON.stringify(s0));
  const op = CO.operated('LALO2', false, 'bruised_leg', 15, 1, 'powered_knee');
  leg(op && op.kept === true && CO.get().men.LALO2.wound.mark === 'broken_knee', 'D3f a longer wound he already carries stays');
  /* D4 */
  const want4 = {}; IM.implants.slice().sort((a, b) => a.price - b.price).forEach(r => { want4[r.id] = r.price; }); const shelf = IC.carried('fortress').map(r => r.id + ':' + r.price);
  const BT = J('records/target/bb/battery_table.json'), inTable = JSON.stringify(BT).indexOf('implants[id=camera_eye].price') >= 0;
  leg(shelf.join() === Object.keys(want4).map(k => k + ':' + want4[k]).join() && inTable, 'D4 the shelf is implants.json\'s prices, cheapest first, and the one battery table holds them', shelf.join(' '));
}

function serve() {
  const types = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.css': 'text/css', '.svg': 'image/svg+xml', '.glb': 'model/gltf-binary' };
  const srv = http.createServer((q, s) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    fs.readFile(f, (e, b) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); s.end(b); }); });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}
async function page() {
  console.log('\n-- the town screen, a phone upright --');
  const srv = await serve(), PORT = srv.address().port, { chromium } = require('playwright'), b = await chromium.launch(), errs = [];
  const SHOT = process.env.DOCTOR_SHOT || null;
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: SHOT ? 2 : 1, isMobile: true, hasTouch: true });
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push('town: ' + e.message));
    await p.addInitScript(() => { try { if (!sessionStorage.getItem('__w')) { sessionStorage.setItem('__w', 1); localStorage.clear();
      localStorage.setItem('bohemia.company.v1', JSON.stringify([{ name: 'YOU', look: 'cast_apron', main: true, gear: {}, stats: { hp: 60 } }, { name: 'RAUL', look: 'cast_shortcoat', gear: {}, stats: { hp: 55 } }, { name: 'DESI', look: 'cast_skirt', gear: {}, stats: { hp: 50 } }]));
      localStorage.setItem('bohemia.climb.v1', JSON.stringify({ YOU: { level: 2 }, RAUL: { level: 4 }, DESI: { level: 1 } })); } } catch (e) {} });
    await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
    await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.BohemiaImplantClinic && BohemiaImplantClinic.ready(), null, { timeout: 30000 });
    const open = async (pl, cash) => { await p.evaluate(([pl, c]) => BohemiaSettlement.open({ place: pl, traits: [], batteries: c }), [pl, cash]); await p.waitForTimeout(2500); };
    const finger = async k => { const w = await p.evaluate(k => BohemiaSettlement.where(k), k); if (!w) return null; await p.waitForTimeout(300); const w2 = await p.evaluate(k => BohemiaSettlement.where(k), k); await p.touchscreen.tap(w2.x, w2.y); await p.waitForTimeout(1200); return p.evaluate(() => BohemiaSettlement.state.open); };
    const say = () => p.evaluate(() => { const e = document.querySelector('#sbody .say p'); return e ? e.textContent : ''; });
    const IC = () => p.evaluate(() => window.__IMPLANT_CLINIC || null);
    const MOB = { tier: 'fortress', name: 'Mob', mixFor: 'Mob', mix: ['smith', 'armourer', 'bar', 'clinic'], shops: ['smith', 'armourer', 'bar', 'clinic'], posts: [] };
    /* A1 */
    const PRICES = IM.implants.slice().sort((a, b) => a.price - b.price).map(r => r.id + ':' + r.price).join(' '), PRICE = {}; IM.implants.forEach(r => { PRICE[r.id] = r.price; });
    await open(MOB, 40000);
    const k1 = await finger('clinic'), s1 = await say(), c1 = await IC();
    const prices = c1 ? c1.parts.map(x => x.id + ':' + x.price).join(' ') : '';
    leg(k1 === 'clinic' && c1 && c1.parts.length === 5 && prices === PRICES && c1.parts.every(x => x.stock) && /nobody is hurt/i.test(s1) && !/come back when/i.test(s1),   /* RE-AIMED 12/13 (SAY LESS ONE, rule 643(b)(d)): the idle line is one sentence, no 'pick a part' instruction */
      'A1 a fortress\'s clinic on a real finger: ' + prices + '; the doctor: "' + s1.slice(0, 60) + '"');
    /* A2 */
    await p.tap('#sbody [data-part="camera_eye"]'); await p.waitForTimeout(900);
    const s2 = await say(), c2 = await IC(), k2 = await p.evaluate(() => (document.getElementById('impcard') || {}).innerText || '');
    /* CLINIC ONE 12/6 (rule 557(c)): the trade is on the part's card under the shelf now, the doctor says two short lines */
    leg(c2 && c2.picked === 'camera_eye' && /^CAMERA EYE/.test(k2) && new RegExp(String(PRICE.camera_eye)).test(k2) && /1 in 10 goes wrong/i.test(k2) && /15 days/.test(k2) && c2.men.length === 3 && c2.men.some(m => m.main),
      'A2 one tap on the camera eye: "' + s2.slice(0, 60) + '", its card "' + k2.replace(/\s+/g, ' ').slice(0, 110) + '...", ' + (c2 ? c2.men.map(m => m.name).join(', ') : '') + ' listed');
    if (SHOT) await p.screenshot({ path: SHOT + '_pick.png' });
    /* A3 */
    const man = '#sbody button.act[data-fit="DESI"]', before = await p.evaluate(() => BohemiaSettlement._bats());
    await p.tap(man); await p.waitForTimeout(400); const s3a = await say();
    await p.tap(man); await p.waitForTimeout(900); const s3b = await say(), after = await p.evaluate(() => BohemiaSettlement._bats());
    const st3 = await p.evaluate(() => ({ book: JSON.parse(localStorage.getItem('bohemia.implants.v1') || '{}'), last: window.__IMPLANT_CLINIC.last, eye: (document.querySelector('#sbody [data-part="camera_eye"]') || {}).dataset }));
    leg(/desi/i.test(s3a) && /tap again/i.test(s3a) && before - after === PRICE.camera_eye && st3.book.DESI && st3.book.DESI[0].id === 'camera_eye' && st3.eye && st3.eye.stock === '0',
      'A3 one tap: "' + s3a + '"; two taps: ' + before + ' -> ' + after + ', DESI\'s book ' + JSON.stringify(st3.book.DESI) + ', the eye ' + (st3.eye && st3.eye.stock === '0' ? 'SOLD' : 'still on the shelf') + '; "' + s3b.slice(0, 80) + '"');
    if (SHOT) await p.screenshot({ path: SHOT + '_done.png' });
    /* A4: the odds planted at 1 */
    await p.evaluate(() => { BohemiaImplantClinic.data.ours = { implant_fitting: { value: { goes_wrong: 1, debuff_days: 15 } } }; });
    await p.tap('#sbody [data-part="powered_arm"]'); await p.waitForTimeout(700);
    const arm = '#sbody button.act[data-fit="RAUL"]'; await p.tap(arm); await p.waitForTimeout(300); await p.tap(arm); await p.waitForTimeout(1000);
    const s4 = await say(), card = await p.evaluate(() => { const c = document.querySelector('#sbody [data-man="RAUL"][data-clinic="card"]'), t = document.querySelector('#sbody button[data-treat="RAUL"]'); return { card: !!c, treat: t ? (c ? (c.querySelector('.cld') || {}).textContent || '' : '') + ' ' + t.textContent : null }; });   /* RE-AIMED 12/13 (SAY LESS ONE, rule 643(a)): his row's days, then its TREAT */
    if (SHOT) { await p.evaluate(() => { document.getElementById('sheet').scrollTop = 0; }); await p.waitForTimeout(200); await p.screenshot({ path: SHOT + '_bad.png', fullPage: false }); }
    const b4 = await p.evaluate(() => BohemiaSettlement._bats());
    if (card.treat) { await p.tap('#sbody button[data-treat="RAUL"]'); await p.waitForTimeout(900); }
    const w4 = await p.evaluate(() => { const w = BohemiaCondition.wounded().filter(x => x.name === 'RAUL')[0]; return w ? { left: w.left, of: w.of, mark: w.mark, treated: w.treated } : null; }), a4 = await p.evaluate(() => BohemiaSettlement._bats());
    await p.evaluate(() => { BohemiaImplantClinic.data.ours = null; });
    leg(/injured shoulder/i.test(s4) && /went in rough/i.test(s4) && /15 days/.test(s4) && card.card && /15 days to 8/i.test(card.treat || '') && w4 && w4.left === 7.5 && w4.treated && b4 > a4,
      'A4 a bad fitting (odds planted at 1): "' + s4.slice(0, 90) + '..."; the clinic\'s card at once, "' + (card.treat || 'no treat') + '"; paid ' + (b4 - a4) + ', ' + JSON.stringify(w4));
    /* A5 */
    await open({ tier: 'town', name: 'Church', mixFor: 'Church', mix: ['bar', 'clinic'], shops: ['bar', 'clinic'], posts: [] }, 30000);
    await finger('clinic'); await p.tap('#sbody [data-part="powered_arm"]'); await p.waitForTimeout(800);
    const c5 = await IC(), raul = c5 && c5.men.filter(m => m.name === 'RAUL')[0], rb = await p.evaluate(() => { const e = document.querySelector('#sbody button.act[data-fit="RAUL"]'); return e ? { off: e.disabled, t: e.textContent } : null; });
    await open({ tier: 'camp', name: 'Reds', mixFor: 'Reds', mix: ['clinic'], shops: ['clinic'], posts: [] }, 3000);
    const k5 = await finger('clinic'), n5 = await p.evaluate(() => document.querySelectorAll('#sbody [data-part]').length);
    leg(c5 && c5.parts.length === 4 && !c5.parts.some(x => x.id === 'camera_eye') && raul && raul.has && rb && rb.off && /HAS ONE/.test(rb.t) && k5 === 'clinic' && n5 === 0,
      'A5 a town\'s clinic carries ' + (c5 ? c5.parts.map(x => x.id).join(', ') : '?') + ' (no eye); RAUL with his arm reads "' + (rb && rb.t) + '" and is shut; a camp\'s clinic: ' + n5 + ' parts');
    /* A6 the crew screen */
    const q = await ctx.newPage(); q.on('pageerror', e => errs.push('crew: ' + e.message));
    await q.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_ROSTER_SCREEN.html', { waitUntil: 'load' });
    await q.waitForFunction(() => window.BohemiaRosterScreen && BohemiaRosterScreen.state && BohemiaRosterScreen.state.crew && BohemiaRosterScreen.state.crew.length > 0, null, { timeout: 30000 }).catch(() => {});
    const a6 = await q.evaluate(() => { const S = BohemiaRosterScreen.state, m = S.crew[S.sel] || S.crew[0]; if (!m) return null;
      const b = JSON.parse(localStorage.getItem('bohemia.implants.v1') || '{}'); b[String(m.name).toUpperCase()] = [{ id: 'pacemaker', day: 3 }]; localStorage.setItem('bohemia.implants.v1', JSON.stringify(b));
      BohemiaRosterScreen.open({ day: 4, view: 'man', select: m.name }); const el = document.querySelector('#card .perks.implant[data-part="pacemaker"]');   /* PERKS 8 12/6: the man's card is his STATS screen now (UI TEN's two screens, rule 549); opened on the stash it is not drawn */
      return { man: m.name, line: el ? el.textContent : null, co: BohemiaRoster.company([m], 4)[0].implants }; });
    await q.waitForTimeout(500);
    leg(a6 && a6.line && /^A SALVAGED PACEMAKER: KEEPS TIME/.test(a6.line) && a6.co.indexOf('keeps_time') >= 0, 'A6 the crew screen reads the doctor\'s book: ' + (a6 ? a6.man + '\'s card: "' + String(a6.line).slice(0, 70) + '", the fight gets ' + JSON.stringify(a6.co) : 'no crew'));
  } finally { await b.close(); srv.close(); }
  leg(errs.length === 0, 'A7 no page errors', errs.slice(0, 3).join(' | '));
}

(async () => {
  await engine();
  if (!STATIC) await page();
  console.log('=== THE DOCTOR FITS THE PART GATE: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('  FAIL threw: ' + (e && e.stack || e)); console.log('=== THE DOCTOR FITS THE PART GATE: ' + pass + ' passed, ' + (fail + 1) + ' failed ==='); process.exit(1); });
