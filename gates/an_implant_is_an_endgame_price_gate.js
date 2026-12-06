#!/usr/bin/env node
/* AN IMPLANT IS AN ENDGAME PRICE, AND THE DOCTOR'S SHELF SAYS WHAT EACH ONE DOES (CLINIC ONE, 12/6/26; VAMILY rule 557(d); Paolo 12/6:
   'getting a successful surgery done is gonna be like some end game cost, like thousands of batteries most likely... but right off the
   bat, you're allowing me to spend 140 and the menu sucks. It doesn't describe to me what happens in that implant').
   Record: records/BOHEMIA_CLINIC_ONE_AN_IMPLANT_IS_AN_ENDGAME_PRICE_12_6_26.md.
     STATIC (node)
     P1 THE FLOOR: implants.json floor is the research's (3,000 at least, sourced to the record) and no part is priced under it
     P2 THE LADDER: the prices rise as the parts' real working days rise (pacemaker < ear < arm < knee < eye), and the camera eye is the
        dearest price the one battery table knows (over its dearest weapon, armour, helmet and the most one job pays)
     P3 THE TABLE: the one battery table carries every price and the floor, its an_implant band holds them, its top implant sum is
        the eye's
     P4 THE WORDS: every part the clinic sells has its shelf words (a short name, a fight line, a live line) and each card the engine
        fills has a fight line with a number in it, a live line, a surgery line with the table's odds and days, and no '{' left
     ON THE PAGE (the town screen, a fortress's clinic; a phone upright 390 x 844 and a laptop 1366 x 768)
     M1 the shelf: five boxes, each with its picture and its price under it, cheapest first, red over his purse
     M2 one tap on each part: the card under the shelf shows IN A FIGHT (a number), TO LIVE WITH, THE SURGERY (1 in 10, 15 days) and
        the part's price; nothing else on the sheet moved (the shelf's boxes stand where they stood)
     M3 nothing covers a box or the card (the element at each one's middle is its own), and the sheet does not scroll
     M4 short of money (his day 12: 564): no man is offered and the card says what he has and how much more he needs; with money the
        men are offered as plates with no price on them
     M5 no page errors
   PLANT (--plant): the pacemaker at 160 (P1 red); the ear's fight line gone (P4 and M2 red).
   Run: node gates/an_implant_is_an_endgame_price_gate.js [--plant] [--static]. About 1 min. */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.resolve(__dirname, '..'), BB = path.join(ROOT, 'records/target/bb');
const PLANT = process.argv.includes('--plant'), STATIC = process.argv.includes('--static');
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };

const IM = J('records/target/bb/implants.json'), CL = J('records/target/bb/implant_clinic.json'), OURS = J('records/target/bb/ours.json'), BT = J('records/target/bb/battery_table.json');
if (PLANT) { IM.implants.filter(r => r.id === 'pacemaker')[0].price = 160; delete CL.shelf.value.cochlear.fight; console.log('=== PLANTED: the pacemaker at 160 (P1 red), the ear\'s fight line gone (P4, M2 red) ==='); }
const ORDER = ['pacemaker', 'cochlear', 'powered_arm', 'powered_knee', 'camera_eye'], P = {}; IM.implants.forEach(r => { P[r.id] = r.price; });

/* P1 */
const floor = IM.floor && IM.floor.value;
leg(floor >= 3000 && /CLINIC_ONE_AN_IMPLANT_IS_AN_ENDGAME_PRICE/.test(IM.floor.source || '') && IM.implants.every(r => r.price >= floor),
  'P1 the floor ' + floor + ' (the record\'s: a pacemaker in a collapsed economy, about three years of a skilled man\'s pay); every part at or over it', ORDER.map(k => k + ' ' + P[k]).join(', '));
/* P2 */
const s = BT.sums, dearest = Math.max(s.dearest_weapon.is, s.dearest_body_armour.is, s.dearest_helmet.is, s.dearest_shield.is, s.job_at_the_top.is, s.job_short_at_the_top.is);
leg(ORDER.every((k, i) => i === 0 || P[k] > P[ORDER[i - 1]]) && P.camera_eye > dearest,
  'P2 the ladder rises with the real working days and the camera eye (' + P.camera_eye + ') is over the dearest thing the table knows (' + dearest + ')');
/* P3 */
const rows = BT.rows['records/target/bb/implants.json'] || {}, band = BT.bands.an_implant;
leg(IM.implants.every(r => rows['implants[id=' + r.id + '].price'] === r.price && r.price >= band.min && r.price <= band.max) && rows['floor.value'] === floor && s.the_top_implant.is === P.camera_eye,
  'P3 the one battery table carries every price and the floor, its band ' + band.min + ' to ' + band.max + ' holds them, its top implant is the eye');

/* P4: the engine's own card for every part */
async function engine() {
  global.window = global;
  const store = {}; global.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
  require('../engine/bohemia_world_seed.js'); require('../engine/bohemia_money_words.js');
  global.BohemiaLongInjury = require('../engine/bohemia_long_injury.js');
  const IC = require('../engine/bohemia_implant_clinic.js'); IC.set(CL, IM, OURS);
  global.BohemiaRoster = { data: { ours: OURS, implantPerks: J('records/target/bb/implant_perks.json') } };
  const cards = ORDER.map(id => IC.card(id)), bad = [];
  const sold = [].concat.apply([], Object.values(CL.carried_at.value));
  ORDER.filter(id => sold.indexOf(id) >= 0).forEach((id, i) => { const w = (CL.shelf.value || {})[id] || {}, c = cards[i];
    if (!w.short || !w.fight || !w.live) bad.push(id + ': its shelf words');
    if (!c || !/\d/.test(c.fight) || !c.live || !/1 in 10 goes wrong/.test(c.surgery) || !/15 days/.test(c.surgery) || /[{}]/.test(c.fight + c.live + c.surgery)) bad.push(id + ': ' + JSON.stringify(c).slice(0, 120)); });
  leg(bad.length === 0, 'P4 every part sold has its words, and its card has a fight line with a number, a live line, the surgery\'s 1 in 10 and 15 days, nothing left to fill',
    bad.length ? bad.join(' | ') : cards.map(c => c.title + ': "' + c.fight.slice(0, 40) + '..."').join('; '));
}

function serve() {
  const types = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.css': 'text/css', '.svg': 'image/svg+xml' };
  const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]);
    if (PLANT && /implant(s|_clinic)\.json$/.test(u)) { r.writeHead(200, { 'Content-Type': 'application/json' }); r.end(JSON.stringify(/implants\.json$/.test(u) ? IM : CL)); return; }
    const f = path.join(ROOT, u); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}
async function surface(b, PORT, W, H, errs) {
  console.log('\n-- the town screen, ' + W + ' x ' + H + ' --');
  const SHOT = process.env.CLINIC_SHOT || null;
  const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: SHOT ? 2 : 1, isMobile: W < 700, hasTouch: true });
  const p = await ctx.newPage(); p.on('pageerror', e => errs.push(W + ': ' + e.message));
  await p.addInitScript(() => { try { if (!sessionStorage.getItem('__w')) { sessionStorage.setItem('__w', 1); localStorage.clear();
    localStorage.setItem('bohemia.company.v1', JSON.stringify([{ name: 'YOU', look: 'cast_apron', main: true, gear: {}, stats: { hp: 60 } }, { name: 'GARRETT GAINES', look: 'cast_shortcoat', gear: {}, stats: { hp: 55 } }, { name: 'TOBIAS PIKE', look: 'cast_skirt', gear: {}, stats: { hp: 50 } }]));
    localStorage.setItem('bohemia.climb.v1', JSON.stringify({ YOU: { level: 2 }, 'GARRETT GAINES': { level: 4 }, 'TOBIAS PIKE': { level: 1 } })); } } catch (e) {} });
  await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
  await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.BohemiaImplantClinic && BohemiaImplantClinic.ready(), null, { timeout: 30000 });
  const MOB = { tier: 'fortress', name: 'Mob', mixFor: 'Mob', mix: ['smith', 'armourer', 'bar', 'clinic'], shops: ['smith', 'armourer', 'bar', 'clinic'], posts: [] };
  const open = async cash => { await p.evaluate(([pl, c]) => BohemiaSettlement.open({ place: pl, traits: [], batteries: c }), [MOB, cash]); await p.waitForTimeout(2000);
    const w = await p.evaluate(() => BohemiaSettlement.where('clinic')); await p.waitForTimeout(300); const w2 = await p.evaluate(() => BohemiaSettlement.where('clinic')); await p.touchscreen.tap(w2.x, w2.y); await p.waitForTimeout(1200); };
  const look = () => p.evaluate(() => {
    const sh = document.getElementById('sheet'), boxes = Array.from(document.querySelectorAll('#partsgrid [data-part]')), cd = document.getElementById('impcard');
    const hit = el => { const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + Math.min(r.height / 2, 12); const t = document.elementFromPoint(x, y); return !!t && (t === el || el.contains(t)); };
    return { scroll: sh ? sh.scrollHeight - sh.clientHeight : -1, boxes: boxes.map(b => { const r = b.getBoundingClientRect(); return { id: b.dataset.part, pic: !!b.querySelector('canvas.imppx'), price: (b.querySelector('em') || {}).textContent || '', dear: b.classList.contains('dear'), x: Math.round(r.left), y: Math.round(r.top), seen: hit(b) }; }),
      card: cd ? { text: cd.innerText, part: cd.dataset.part, short: +cd.dataset.short || 0, seen: hit(cd), lines: Array.from(cd.querySelectorAll('[data-line]')).map(l => ({ k: l.dataset.line, t: l.textContent, seen: hit(l) })) } : null,
      men: Array.from(document.querySelectorAll('#partmen [data-fit]')).map(m => m.textContent) };
  });
  /* M1 */
  await open(PLANT ? 40000 : 40000);
  const a = await look(), prices = a.boxes.map(x => x.id + ':' + x.price).join(' ');
  leg(a.boxes.length === 5 && a.boxes.every(x => x.pic && +x.price === P[x.id]) && a.boxes.map(x => x.id).join() === ORDER.join() && !a.boxes.some(x => x.dear),
    'M1 the shelf: five boxes, each its picture and its price, cheapest first, none red at 40000', prices);
  /* M2, M3 */
  const bad2 = [], bad3 = [], at0 = a.boxes.map(x => x.x + ',' + x.y).join(' ');
  if (a.scroll > 1) bad3.push('the sheet scrolls ' + a.scroll + ' px before a pick');
  if (!a.boxes.every(x => x.seen)) bad3.push('a box is covered: ' + a.boxes.filter(x => !x.seen).map(x => x.id).join(','));
  for (const id of ORDER) {
    await p.evaluate(id => { window.__IMPLANT_CLINIC = null; }, id);
    await p.tap('#sbody [data-part="' + id + '"]'); await p.waitForTimeout(700);
    const k = await look(), c = k.card, L = {}; (c ? c.lines : []).forEach(l => { L[l.k] = l; });
    const ok = c && c.part === id && L.fight && /^IN A FIGHT/.test(L.fight.t) && /\d/.test(L.fight.t.replace(/^IN A FIGHT/, '')) && L.live && /^TO LIVE WITH./.test(L.live.t) && L.surgery && /^THE SURGERY/.test(L.surgery.t) && /1 in 10 goes wrong/.test(L.surgery.t) && /15 days/.test(L.surgery.t) && new RegExp('\\b' + P[id] + ' batteries').test(c.text);
    if (!ok) bad2.push(id + ': ' + (c ? c.text.replace(/\s+/g, ' ').slice(0, 120) : 'no card'));
    if (k.boxes.map(x => x.x + ',' + x.y).join(' ') !== at0) bad2.push(id + ': the shelf moved');
    if (c && !(c.seen && c.lines.every(l => l.seen))) bad3.push(id + ': the card is covered');
    if (k.scroll > 1) bad3.push(id + ': the sheet scrolls ' + k.scroll + ' px');
    if (SHOT && id === 'camera_eye') await p.screenshot({ path: SHOT + '_' + W + '_eye.png' });
    await p.tap('#sbody [data-part="' + id + '"]'); await p.waitForTimeout(500);   /* off again */
  }
  leg(bad2.length === 0, 'M2 one tap on each of the five: IN A FIGHT with a number, TO LIVE WITH, THE SURGERY (1 in 10, 15 days) and its price on the card; the shelf never moves', bad2.join(' | '));
  leg(bad3.length === 0, 'M3 nothing covers a box or the card, and the sheet never scrolls', bad3.join(' | '));
  /* M4 */
  await open(564);
  const pick = async id => { const on = await p.evaluate(() => (document.getElementById('impcard') || {}).dataset || {}); if (on.part !== id) { await p.tap('#sbody [data-part="' + id + '"]'); await p.waitForTimeout(800); } };
  await pick('pacemaker');
  const poor = await look();
  await open(40000);
  await pick('pacemaker');
  const rich = await look();
  if (SHOT) await p.screenshot({ path: SHOT + '_' + W + '_rich.png' });
  leg(poor.card && poor.men.length === 0 && poor.card.short === P.pacemaker - 564 && /You have 564 batteries/.test(poor.card.text) && new RegExp('You are ' + (P.pacemaker - 564) + ' batteries short').test(poor.card.text) && poor.boxes.every(x => x.dear)
    && rich.men.length === 3 && rich.men.every(t => !/\d/.test(t)),
    'M4 at his day 12 (564): no man offered, every box red, the card "' + (poor.card ? (poor.card.text.match(/You have[^\n]*/) || [''])[0] : '') + '"; at 40000 the men are plates with no price: ' + rich.men.join(', '));
  await ctx.close();
}

(async () => {
  await engine();
  if (!STATIC) {
    const srv = await serve(), PORT = srv.address().port, { chromium } = require('playwright'), b = await chromium.launch(), errs = [];
    try { await surface(b, PORT, 390, 844, errs); await surface(b, PORT, 1366, 768, errs); }
    finally { await b.close(); srv.close(); }
    leg(errs.length === 0, 'M5 no page errors', errs.slice(0, 3).join(' | '));
  }
  console.log('=== AN IMPLANT IS AN ENDGAME PRICE GATE: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('  FAIL threw: ' + (e && e.stack || e)); console.log('=== AN IMPLANT IS AN ENDGAME PRICE GATE: ' + pass + ' passed, ' + (fail + 1) + ' failed ==='); process.exit(1); });
