/* THE CLINIC HALVES BOTH GATE (CAMP [the clinic halves the days and the debuff], VAMILY rule 241(e), 10/26/26).
   PAOLO 10/26: 'the clinic has it for 89 batteries, I see how much it's gonna cost... I just want you to make it clear that it has
   the debuff and the time as well... if I did take it to a clinic, I want it to be clear that it would half the days and half the
   debuff'.
   A man struck down (the company's condition fed the fight's own kind of end row through engine/bohemia_condition.js afterFight:
   down, a wiki permanent mark, 7 days: rule 264(h)'s 6 to 8 of ours, odd so a rounded half could not pass for half the debuff),
   then the town's clinic and the crew card, on the phone profile and the computer profile:
     C1 the clinic knows he is hurt (the live game never handed the town its hurt: the clinic reads the company's own condition)
     C2 THE WHOLE TRADE BEFORE HE PAYS: the wound's mark and its word; its debuff, one stat icon and a red DOWN arrow a cut; the days
        on a clock; the clinic's after beside the now: the days cut in two (the clock rounds up) and every arrow halved (the after's figures
        are half the now's); what is his for life and that the clinic cannot touch it; then the price
     C3 PAY (a real press on Treat): the batteries go down by the price; his wound's days left are exactly half, and its debuff
        half for them (engine/bohemia_long_injury.js freshNow); his mark for life untouched; Treat is spent
     C3b ONE HALVING (rule 241(b)): after the press the doc says he walks out with you; his card says TREATED, no second Treat
     C4 THE CREW SCREEN MATCHES: RE-AIMED 12/7 (UI THIRTEEN, VAMILY rule 582: 'Why is this hurt shit so fucking large... no one gives
        a fuck'): the crew screen's card is gone; his wound is a mark on his HITPOINTS bar, so the mark carries the same days and the same
        halved penalties the clinic left (no clinic line on the crew screen, rule 582(b)); the clinic's own card above is untouched
     C5 nothing threw
   RE-AIMED 12/13 BY SAY LESS ONE (VAMILY rule 643(a), Paolo 12/13, his clinic after one tap on the doc: 'so much description for
   nothing a bunch of icons and UI garbage for nothing'): the whole-trade card is gone from the clinic. C1 finds his ROW (data-man);
   C2 is THE ROW SAYS ONLY WHAT HE DECIDES ON: his name, the wound's name, '7 days to 4', TREAT with the price; nothing it cannot treat
   (no scars, no beads, no NO PENALTY / CLINIC > boxes, no rule said); and ONE TAP on the row's words opens the one line with what the
   wound costs him now and after (every penalty halved): the debuff halving 241(a) asked for is a tap away, never on the row.
   C3 and C3b press the row's own TREAT; C4 compares the crew screen's mark with the halved penalties the table gives.
   node gates/the_clinic_halves_both_gate.js */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.dirname(__dirname), PORT = 8873;
const LI = require(path.join(ROOT, 'engine/bohemia_long_injury.js'));
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webp': 'image/webp', '.css': 'text/css', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav' };
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const srv = http.createServer((rq, rs) => {
  const u = decodeURIComponent(rq.url.split('?')[0]);
  const f = path.join(ROOT, u.replace(/^\/+/, ''));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
  rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs);
});
const MAN = 'TOMAS', MARK = 'missing_eye', DAYS = 7;
const PROFILES = { phone_portrait: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }, computer: { viewport: { width: 1280, height: 800 } } };
/* the card's figures as drawn: each chip's stat and value (the hover's own words), each arrow's length, the days on its clock */
const READ_ROW = (MAN) => { const r = document.querySelector('#sbody .clrow[data-man="' + MAN + '"]'); if (!r) return null; const b = r.querySelector('button[data-treat]'), sb = (document.getElementById('sbody') || {}).innerText || '';
  return { text: r.innerText.replace(/\s+/g, ' ').trim(), name: (r.querySelector('.clname') || {}).textContent, wound: (r.querySelector('.clwound') || {}).textContent, days: (r.querySelector('.cld') || {}).textContent, price: b ? +b.dataset.price : null, more: (r.querySelector('.clw') || { dataset: {} }).dataset.more || null,
    card: !!document.querySelector('#sbody .injc'), junk: (sb.match(/FOR LIFE|SCARS|cannot touch|MAX HP|NO PENALTY|CLINIC >|half the wound/gi) || []) }; };
const READ_CARD = (sel) => { const c = document.querySelector(sel); if (!c) return null;
  const col = (w) => { const e = c.querySelector('[data-when="' + w + '"]'); return e ? { chips: [...e.querySelectorAll('.injk')].map(k => ({ stat: k.dataset.stat, value: +k.dataset.value, down: !!k.querySelector('.injar.dn'), len: parseFloat(k.querySelector('.injar').style.height), icon: !!k.querySelector('img') || !!k.querySelector('i') })), days: +(e.querySelector('[data-days]') || {}).dataset.days } : null; };
  return { head: (c.querySelector('.injh') || {}).textContent || '', drop: !!c.querySelector('canvas[data-px="drop"]'), clock: !!c.querySelector('canvas[data-px="clock"]'), now: col('now'), after: col('after'),
    life: (c.querySelector('.injlife') || {}).textContent || '', price: (c.querySelector('.injprice') || {}).dataset ? +(c.querySelector('.injprice') || { dataset: {} }).dataset.price : null }; };

async function run(b, profile) {
  const P = profile + ': ', errs = [];
  const ctx = await b.newContext(PROFILES[profile]);
  /* a fresh context is a fresh save: nothing to clear */
  const q = await ctx.newPage(); q.on('pageerror', e => errs.push('town: ' + e.message));
  await q.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html?tier=fortress&place=THE%20FORT');
  await q.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.order && BohemiaSettlement.order().indexOf('clinic') >= 0 && window.BohemiaCondition && window.BohemiaInjuryCard, null, { timeout: 40000 });
  /* the struck-down man, through the module's own entry point, the shape the fight's end row has */
  await q.evaluate((a) => { BohemiaCondition.afterFight([{ name: 'YOU', main: true, hp: 40, hpMax: 60, armH: 0, armHMax: 0, armB: 0, armBMax: 0 },
    { name: a.MAN, hp: 0, hpMax: 52, down: true, laidUpDays: a.DAYS, injury: { id: a.MARK, name: 'Missing Eye', days: a.DAYS }, armH: 0, armHMax: 0, armB: 0, armBMax: 0 }], { day: 1 });
    window.postMessage({ type: 'BOHEMIA_SETTLEMENT_OPEN', batteries: 400, arrival: false }, '*'); }, { MAN, MARK, DAYS });
  await q.waitForTimeout(1500);
  const tap = async (xy) => { if (PROFILES[profile].hasTouch) await q.touchscreen.tap(xy.x, xy.y); else await q.mouse.click(xy.x, xy.y); };
  const xy = await q.evaluate(() => BohemiaSettlement.where('clinic'));
  await tap(xy); await q.waitForTimeout(900);
  const c1 = await q.evaluate((MAN) => ({ wounded: BohemiaCondition.wounded().map(w => w.name), row: !!document.querySelector('#sbody .clrow[data-man="' + MAN + '"]') }), MAN);
  ok(P + 'C1 the clinic knows he is hurt, from the company\'s own condition', c1.wounded.indexOf(MAN) >= 0 && c1.row, JSON.stringify(c1));
  const row = await q.evaluate(READ_ROW, MAN);
  const fw = LI.freshNow(MARK, DAYS, DAYS), half = DAYS / 2, shown = Math.ceil(half), fh = LI.freshNow(MARK, half, DAYS);
  /* one tap on the row's words: the one line with what it costs now and after */
  const wxy = await q.evaluate((MAN) => { const e = document.querySelector('#sbody .clrow[data-man="' + MAN + '"] .clw'); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, MAN);
  if (wxy) { await tap(wxy); await q.waitForTimeout(400); }
  const more = await q.evaluate((MAN) => (document.querySelector('#sbody .clrow[data-man="' + MAN + '"] .clmore') || {}).textContent || null, MAN);
  const nowPart = more ? more.split('Treated')[0] : '', aftPart = more && more.indexOf('Treated') >= 0 ? more.split('Treated')[1] : '';
  const halfOk = Object.keys(fw.effects).filter(k => k !== 'vision').every(k =>   /* sight is never shown (rule 588(b): the fight has no sight to lose) */ nowPart.indexOf(String(fw.effects[k])) >= 0 && aftPart.indexOf(String(fh.effects[k])) >= 0 && Math.abs(fh.effects[k]) <= Math.ceil(Math.abs(fw.effects[k]) / 2));
  ok(P + 'C2 THE ROW SAYS ONLY WHAT HE DECIDES ON (rule 643(a)): "' + (row && row.text) + '"; nothing it cannot treat (' + (row ? row.junk.length : '?') + ' words of it, the card ' + (row && row.card ? 'there' : 'gone') + '); one tap on it: "' + more + '" (every penalty halved: ' + halfOk + ')',
    !!row && row.name === MAN && /grazed eye socket/i.test(String(row.wound)) && new RegExp(DAYS + ' days to ' + shown).test(String(row.days)) && row.price > 0 && !row.card && row.junk.length === 0 && !!more && /^Now /.test(more) && halfOk,
    JSON.stringify({ row, more, now: fw.effects, after: fh.effects }));
  const card = { price: row ? row.price : 0 };
  /* C3 pay */
  const before = await q.evaluate(() => { const b = document.querySelector('.injc[data-man]'); return { bats: +document.body.innerText.match(/(\d+) BATTERIES/i)[1] }; });
  const bt = await q.evaluate((MAN) => { const e = document.querySelector('button[data-treat="' + MAN + '"]'); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, MAN);
  if (bt) { await tap(bt); await q.waitForTimeout(900); }
  const after = await q.evaluate((MAN) => { const m = BohemiaCondition.get().men[MAN]; return { left: m.wound && m.wound.left, of: m.wound && m.wound.of, marks: m.marks, treated: m.wound && m.wound.treated, said: (document.getElementById('sbody') || {}).innerText || '' }; }, MAN);
  const bats1 = await q.evaluate(() => +((document.body.innerText.match(/(\d+) BATTERIES/i) || [0, -1])[1]));
  ok(P + 'C3 PAY (a real press on Treat): the price is paid, his wound\'s days left are exactly half (the clock rounds up) and its debuff half for them, his mark for life untouched',
    !!bt && after.left === half && after.of === DAYS && JSON.stringify(after.marks) === JSON.stringify([MARK]) && !!fh && JSON.stringify(LI.freshNow(MARK, after.left, after.of).effects) === JSON.stringify(fh.effects)
      && fh.effects.ranged_skill_pct === Math.round(fw.effects.ranged_skill_pct * half / DAYS) && bats1 === before.bats - card.price,
    'days ' + DAYS + ' -> ' + after.left + '; debuff ' + JSON.stringify(fw.effects) + ' -> ' + JSON.stringify(fh && fh.effects) + '; batteries ' + before.bats + ' -> ' + bats1 + ' (price ' + (card && card.price) + ')');
  /* C3b ONE HALVING (rule 241(b); EYES [eyes: the clinic twice]: on BUILD 10/26zq the treated card offered 'Treat DESI: 13 days to 7'
     for 26 more and the doc said 'DESI stays with me'): the sheet the press leaves says he walks out with you, shows him TREATED with
     his wound as it is now, and offers nothing more for him */
  const again = await q.evaluate((MAN) => { const c = document.querySelector('#sbody .clrow[data-man="' + MAN + '"]'), sb = (document.getElementById('sbody') || {}).innerText || '';
    return { offer: !!document.querySelector('button[data-treat="' + MAN + '"]'), kind: c && c.dataset.clinic, row: c ? c.innerText.replace(/\s+/g, ' ') : null, said: sb.slice(0, 400) }; }, MAN);
  ok(P + 'C3b ONE HALVING: the doc says he walks out with you; his row says TREATED with the days left, and no second TREAT is offered',
    !again.offer && again.kind === 'treated' && /walks out with you/.test(again.said) && /TREATED/.test(again.said) && new RegExp(shown + ' days').test(String(again.row)) && !/stays with me/.test(again.said),
    JSON.stringify(again));
  /* C4 the crew card matches */
  const r = await ctx.newPage(); r.on('pageerror', e => errs.push('crew: ' + e.message));
  await r.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_ROSTER_SCREEN.html');
  await r.waitForFunction(() => window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready, null, { timeout: 30000 });
  await r.waitForTimeout(500);
  const crew = await r.evaluate((a) => { const S = BohemiaRosterScreen.state; let i = S.crew.findIndex(m => BohemiaCondition.canon(m.name, m.main) === a.MAN);
    if (i < 0) { const m = S.crew.filter(x => !x.main)[0]; m.name = a.MAN; i = S.crew.indexOf(m); }
    BohemiaRosterScreen.open({ select: S.crew[i].name, view: 'man' }); const c = document.getElementById('card'), k = c.querySelector('[data-stat="hp"] .injmark[data-kind="wound"], [data-raise="hp"] .injmark[data-kind="wound"]');
    return { i, days: k ? +k.dataset.days : null, pen: k ? JSON.parse(k.dataset.pen || '[]') : null, say: k ? k.dataset.say : null, panel: !!c.querySelector('.hurtbox, .injc'), clinic: /clinic/i.test(c.textContent) }; }, { MAN });
  const left = Object.keys(fh.effects).map(k => k.replace(/_pct$/, '') + fh.effects[k]);
  ok(P + 'C4 THE CREW SCREEN MATCHES (rule 582): his HITPOINTS mark has the same days and the same halved penalties the clinic left, no panel, no clinic line',
    crew.days === shown && JSON.stringify(crew.pen) === JSON.stringify(left) && !crew.panel && !crew.clinic,
    JSON.stringify(crew) + ' / the clinic left ' + JSON.stringify(left));
  ok(P + 'C5 nothing threw', errs.length === 0, errs.slice(0, 2).join(' | ') || 'no errors');
  await ctx.close();
}

(async () => {
  await new Promise(r => srv.listen(PORT, '127.0.0.1', r));
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  try { for (const p of ['phone_portrait', 'computer']) await run(b, p); }
  catch (e) { ok('the gate ran without throwing [' + String(e.stack || e.message).slice(0, 300) + ']', false); }
  await b.close(); srv.close();
  console.log('\nTHE CLINIC HALVES BOTH GATE: ' + pass + ' ok, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
