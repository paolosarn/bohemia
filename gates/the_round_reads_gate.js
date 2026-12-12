/* THE ROUND READS  (UI SIX, 12/2/26; VAMILY rule 504(a)(c)(d), rule 506(b); rules 433, 441, 495)

   PAOLO 12/1: 'Battle Brothers is a game that makes me want to hit all the cities looking for recruits. So we have to make it clear to
   the player that it takes a certain amount of time for quests to recharge and settlements to get new recruits... you plan your route of
   going to settlements, getting jobs, recruiting people'; 'in Battle Brothers there's 2 or 3 jobs max before you can't get any more
   jobs'; 'the important people don't think you're important enough to even talk to you'.

   THE CLOCK IS WORLD 19's, JOBS 3's and ECONOMY SIX's (engine/bohemia_town_clock.js, the board's takes, the shops' turn; their gates THE
   ROUND OF THE TOWNS and THE JOBS RUN OUT hold it). THIS GATE HOLDS THE READING AT A GLANCE (UI SIX, slices/bohemia_phone.js
   __THE_ROUND_READS__, the map's townRound and townWorkNews): in a town the phone's status line carries a man (the hall), a pinned note
   (the board, how many jobs are up) and a crate (the shops), LIT when it came in since his last visit (the board: work he has not read),
   else the days to the next; the note, run out, the hours or days to the next job; a padlock at a big place whose bosses' work waits for
   his name; a tap says it in words; on the map a town he has been in says NEW WORK beside NEW MEN and NEW STOCK.

   On the DEMO (upright and on its side) and the ALPHA (upright), through the one driver, in real towns, the game's own day loop moved:
     R1 THE PHONE SAYS IT: three marks, each picture loaded, inside the status line and the phone; the man's and the crate's days are the
        clock's own (BohemiaTownClock.next less today); the note's number is the number of people on that town's board when he opens it
     R2 NEW SINCE HIS LAST VISIT: he leaves a town; the day loop is moved past its men's next refill; his map's plate says NEW MEN and,
        walking in, the phone's man is LIT; out and in again the same day, it is dim with its days
     R3 THE JOBS RUN OUT ON THE PHONE: every job on the board taken, the board shows nobody and the note shows the time to the next
        (the board's own clock, hours or days)
     R4 THE MAP NAMES NEW WORK: he reads a town's board and leaves; past the board's next turn the town's plate says WORK; a town he was
        never in is its bare name
     R5 THE BIG PLACE (rule 506): a fortress whose bosses' work waits for his name shows the padlock and its words name the FOLLOWERS
     R6 A TAP SAYS IT: the words under the line are the town's: NEW MEN, its jobs, NEW STOCK
     R7 nothing threw
   PLANTED (the demo upright, the service worker off): the phone's marks never painted (R1 red); the plate deaf to the board's news (R4 red).
   node gates/the_round_reads_gate.js [demo|alpha] [phone_portrait|phone_landscape] [--no-plant] */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined && x !== '' ? '  [' + String(x).slice(0, 420) + ']' : '')); return g; };
const ARGS = process.argv.slice(2);
const RUNS = [['demo', 'phone_portrait'], ['demo', 'phone_landscape'], ['alpha', 'phone_portrait']]
  .filter(r => (!ARGS.some(a => a === 'demo' || a === 'alpha') || ARGS.includes(r[0])) && (!ARGS.some(a => /^phone_/.test(a)) || ARGS.includes(r[1])));

/* in the map's frame */
const OPEN_TOWN = async (nm) => {
  try { loopClose(); } catch (e) {}
  const bs = ctBases(), b = bs[nm]; loopOpenTown({ name: nm, x: b.x | 0, y: b.y | 0, tier: mapTierOf(nm) });
  for (let i = 0; i < 40; i++) { await new Promise(r => setTimeout(r, 250)); try { const W = LOOP.frame.contentWindow; if (W.BohemiaSettlement && W.BohemiaSettlement.state && W.BohemiaSettlement.state.place && W.BohemiaSettlement.state.place.name === nm) break; } catch (e) {} }
  await new Promise(r => setTimeout(r, 900));
  try { const W = LOOP.frame.contentWindow; W.document.querySelectorAll('#arrive, .talk, #talk').forEach(el => { el.style.display = 'none'; }); } catch (e) {}
  return true;
};
const LEAVE = () => { try { loopClose(); } catch (e) {} return true; };
/* the game's own day loop (the day turns at 22:00), and the map's T from it */
const DAY_TO = (day) => { DAY.day = day; DAY.min = 8 * 60; daySync(); return loopDay(); };
const CLOCK = (nm) => { const F = TOWN_CLOCK.data, C = BohemiaTownClock, d = loopDay(); return { d, men: C.next(F, 'men', nm, d) - d, stock: C.next(F, 'stock', nm, d) - d, menNext: C.next(F, 'men', nm, d), plate: (function (n) { var k = townPlateNews(n), t = townPlateText(n); return k.length ? t + ' MARK ' + BohemiaMapLess.words(n, k).slice(t.length + 2) : t; })(nm) }; };   /* RE-AIMED by WORLD THIRTY-TWO 12/12 (rule 608(b)): the plate is the name and one mark, what the mark's tap says read with it */
/* the town's board as he sees it (the sheet opened), twice: the first opening of a building can be its news, said once */
const BOARD_PEOPLE = async () => { const W = LOOP.frame.contentWindow; if (W.BohemiaSettlement._sheet) { W.BohemiaSettlement._sheet('board'); W.BohemiaSettlement._sheet('board'); }
  await new Promise(r => setTimeout(r, 400)); return W.document.querySelectorAll('#sheet .act.client, #sbody .act.client').length; };
/* in the shell: the phone's status line as drawn */
const PHONE = () => {
  const e = document.getElementById('bohphone'); if (!e || !e.classList.contains('on')) return null;
  const st = e.querySelector('.stat'), rd = st && st.querySelector('.rd3'); if (!rd) return { none: true, marks: [] };
  const cs = getComputedStyle(rd), sr = st.getBoundingClientRect(), pr = e.getBoundingClientRect();
  const marks = [...rd.querySelectorAll('i.rk')].map(i => { const q = i.getBoundingClientRect(), im = i.querySelector('img');
    return { k: i.dataset.k, lit: i.classList.contains('lit'), txt: i.textContent.trim(), px: parseFloat(getComputedStyle(i).fontSize),
      img: !!im && im.complete && im.naturalWidth > 0 && im.getBoundingClientRect().width >= 5,
      inside: q.width > 0 && q.left >= sr.left - 0.5 && q.right <= sr.right + 0.5 && q.top >= sr.top - 1 && q.bottom <= sr.bottom + 1 && q.right <= pr.right && q.left >= pr.left }; });
  return { shown: cs.display !== 'none' && rd.getBoundingClientRect().width > 0, marks };
};
const mark = (ph, k) => ph && ph.marks ? ph.marks.find(m => m.k === k) : null;
async function phoneWait(P, want) { let ph = null; for (let i = 0; i < 25; i++) { ph = await P.evaluate(PHONE); if (ph && ph.shown && (!want || want(ph))) break; await P.waitForTimeout(200); } return ph; }

async function walk(page, profile, plant) {
  const tag = page + ' ' + (profile === 'phone_portrait' ? 'upright' : 'on its side');
  console.log('\n' + tag + (plant ? ' PLANTED' : ''));
  let d; const errs = [];
  try {
    d = await drive.open({ profile, alpha: page === 'alpha', noWorker: !!plant, beforeGoto: plant ? async (cdp, pg) => {
      await pg.route(/bohemia_phone\.js/, async route => { const r = await route.fetch(); const b = (await r.text()).replace('try { roundPaint(rnd); } catch (e) {}', ''); await route.fulfill({ response: r, body: b }); });
      await pg.route(/BOHEMIA_CITY_WORLD\.html/, async route => { const r = await route.fetch(); const b = (await r.text()).replace('function townWorkNews(name){', 'function townWorkNews(name){ return false;'); await route.fulfill({ response: r, body: b }); });
    } : null });
  } catch (e) { ok(tag + ': the page boots', false, String(e.message).slice(0, 160)); return; }
  const P = d.page, fr = d.fr; P.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  try {
    for (let i = 0; i < 160; i++) { if (await fr.evaluate(() => typeof MODE !== 'undefined' && MODE === 'city' && !!ctBases() && !!window.TOWN_CLOCK && !!TOWN_CLOCK.data && !!window.BohemiaBoardShelf && BohemiaBoardShelf.ready() && typeof townRound === 'function')) break; await P.waitForTimeout(500); }
    const towns = await fr.evaluate(() => { const bs = ctBases(), h = (typeof homeMine === 'function' ? homeMine() : null); return Object.keys(bs).filter(n => n !== h).map(n => ({ n, tier: mapTierOf(n) })); });
    const town = (towns.find(t => t.tier === 'town') || towns[0]).n, fort = (towns.find(t => t.tier === 'fortress') || {}).n, never = (towns.filter(t => t.n !== town).slice(-1)[0] || {}).n;
    /* ---- R1 the phone says it ---- */
    await fr.evaluate(OPEN_TOWN, town);
    let c = await fr.evaluate(CLOCK, town), people = await fr.evaluate(BOARD_PEOPLE);
    let ph = await phoneWait(P, x => !!mark(x, 'jobs') && mark(x, 'jobs').txt === String(people));
    const m = mark(ph, 'men'), j = mark(ph, 'jobs'), s = mark(ph, 'stock');
    ok(tag + ' R1 THE PHONE SAYS IT (' + town + '): three pictures inside the line; the man ' + c.men + 'D and the crate ' + c.stock + 'D the clock\'s own; the note ' + people + ', the people on its board',
      !!ph && ph.shown && !!m && !!j && !!s && [m, j, s].every(x => x.img && x.inside && x.px >= 6) && (m.lit || m.txt === c.men + 'D') && (s.lit || s.txt === c.stock + 'D') && j.txt === String(people),
      JSON.stringify({ marks: ph && ph.marks, clock: c, people }));
    if (!plant) {
      /* ---- R6 a tap says it ---- */
      /* RE-AIMED 12/5 by UI EIGHT (UI SEVEN's NEXT (2)): the board's sheet BOARD_PEOPLE opened is shut first, as he would: while a sheet is
         open the phone steps aside off the glass and its tapped words go with it (they stood four seconds over the keeper's line) */
      await fr.evaluate(() => { try { const W = LOOP.frame.contentWindow, c = W.document.getElementById('close'); if (W.BohemiaSettlement.state.open && c) c.click(); } catch (e) {} });
      await P.waitForFunction(() => { const p = document.getElementById('bohphone'); return !!p && !p.classList.contains('away'); }, null, { timeout: 4000 }).catch(() => {});
      await P.waitForTimeout(600);
      const tip = await P.evaluate(async () => { const rd = document.querySelector('#bohphone .stat .rd3'); if (!rd) return null; rd.click(); await new Promise(r => setTimeout(r, 250)); const t = document.getElementById('bohroundtip'); return t ? t.innerText : null; });
      ok(tag + ' R6 A TAP SAYS IT: NEW MEN, its jobs, NEW STOCK, in words', !!tip && /NEW MEN/.test(tip) && /JOB/.test(tip) && /NEW STOCK/.test(tip), tip);
      /* ---- R2 new since his last visit ---- */
      await fr.evaluate(LEAVE);
      const d1 = await fr.evaluate(DAY_TO, c.menNext);
      const c2 = await fr.evaluate(CLOCK, town);
      await fr.evaluate(OPEN_TOWN, town);
      ph = await phoneWait(P, x => !!mark(x, 'men') && mark(x, 'men').lit);
      const litIn = !!mark(ph, 'men') && mark(ph, 'men').lit;
      await fr.evaluate(LEAVE); await fr.evaluate(OPEN_TOWN, town);
      const c3 = await fr.evaluate(CLOCK, town);
      ph = await phoneWait(P, x => !!mark(x, 'men') && !mark(x, 'men').lit);
      const dimAgain = !!mark(ph, 'men') && !mark(ph, 'men').lit && mark(ph, 'men').txt === c3.men + 'D';
      ok(tag + ' R2 NEW SINCE HIS LAST VISIT: day ' + d1 + ' the plate says "' + c2.plate + '", walking in the man is lit; out and in again, dim with ' + c3.men + 'D',
        /NEW MEN/.test(c2.plate) && litIn && dimAgain, JSON.stringify({ plate: c2.plate, litIn, dimAgain, men: mark(ph, 'men') }));
      /* ---- R5 the big place ---- */
      if (fort) {
        await fr.evaluate(OPEN_TOWN, fort);
        const big = await fr.evaluate((n) => { const r = townRound(n); return r && r.big ? r : null; }, fort);
        ph = await phoneWait(P, x => !!mark(x, 'lock') === !!big);
        const lk = mark(ph, 'lock');
        ok(tag + ' R5 THE BIG PLACE (' + fort + '): its bosses\' work waits for ' + (big ? big.big.need : '?') + ' FOLLOWERS: the padlock on the phone, the words say so',
          !!big && !!lk && lk.img && lk.inside && big.words.some(w => /FOLLOWERS/.test(w)), JSON.stringify({ big: big && big.big, lock: lk, words: big && big.words }));
      } else ok(tag + ' R5 a fortress on this map', false, 'none');
    }
    /* ---- R4 the map names new work (he reads a board, leaves; past its next turn the plate says WORK) ---- */
    await fr.evaluate(OPEN_TOWN, town); await fr.evaluate(BOARD_PEOPLE); await fr.evaluate(LEAVE);
    const p0 = await fr.evaluate((n) => (function (n) { var k = townPlateNews(n), t = townPlateText(n); return k.length ? t + ' MARK ' + BohemiaMapLess.words(n, k).slice(t.length + 2) : t; })(n), town);   /* RE-AIMED 12/12 (rule 608(b)): the name and its one mark's words */
    const turn = await fr.evaluate((n) => { const now = BohemiaTownClock.now(); return Math.ceil(BohemiaTownClock.jobsTurnsIn(n, now, (BohemiaBoardShelf.shelf() || {}).refresh_days || 3) / 1440); }, town);
    const d4 = await fr.evaluate((k) => { DAY.day = loopDay() + k; DAY.min = 8 * 60; daySync(); return loopDay(); }, turn);
    const p1 = await fr.evaluate((n) => (function (n) { var k = townPlateNews(n), t = townPlateText(n); return k.length ? t + ' MARK ' + BohemiaMapLess.words(n, k).slice(t.length + 2) : t; })(n), town), pn = never ? await fr.evaluate((n) => (function (n) { var k = townPlateNews(n), t = townPlateText(n); return k.length ? t + ' MARK ' + BohemiaMapLess.words(n, k).slice(t.length + 2) : t; })(n), never) : '';
    ok(tag + ' R4 THE MAP NAMES NEW WORK: read, "' + p0 + '"; day ' + d4 + ', past the board\'s turn, "' + p1 + '"; never been, "' + pn + '"',
      !/WORK/.test(p0) && /WORK/.test(p1) && (!never || pn === String(never).toUpperCase()), JSON.stringify({ p0, p1, pn }));
    if (plant) { try { await d.close(); } catch (e) {} return; }
    /* ---- R3 the jobs run out on the phone ---- */
    await fr.evaluate(OPEN_TOWN, town);
    const takes = [];
    for (let n = 0; n < 5; n++) {
      const r = await fr.evaluate(async () => { const W = LOOP.frame.contentWindow; if (W.BohemiaSettlement._sheet) W.BohemiaSettlement._sheet('board'); await new Promise(r => setTimeout(r, 400));
        const row = W.document.querySelector('#sheet .act.client:not([disabled]), #sbody .act.client:not([disabled])'); if (!row) return null; row.click(); await new Promise(r => setTimeout(r, 500));
        const b = [].filter.call(W.document.querySelectorAll('#sheet .act, #sbody .act'), x => /Take it|take this one/i.test(x.textContent) && !x.disabled)[0]; if (!b) return null; b.click(); await new Promise(r => setTimeout(r, 600)); return row.dataset.id || '?'; });
      if (!r) break; takes.push(r);
    }
    people = await fr.evaluate(BOARD_PEOPLE);
    const J = await fr.evaluate((n) => { const r = townRound(n); return r ? r.jobs : null; }, town);
    ph = await phoneWait(P, x => !!mark(x, 'jobs') && /^\d+[DH]$/.test(mark(x, 'jobs').txt));
    const jm = mark(ph, 'jobs');
    ok(tag + ' R3 THE JOBS RUN OUT ON THE PHONE: ' + takes.length + ' taken, the board shows nobody, the note shows the time to the next (' + (jm && jm.txt) + ')',
      takes.length >= 1 && people === 0 && !!J && J.mins > 0 && !!jm && /^\d+[DH]$/.test(jm.txt) && jm.txt === J.txt, JSON.stringify({ takes, people, J, note: jm }));
    ok(tag + ' R7 nothing threw', errs.length === 0, errs.slice(0, 3).join(' | '));
  } catch (e) { ok(tag + ': the walk ran', false, String(e.message).slice(0, 300)); }
  try { await d.close(); } catch (e) {}
}

(async () => {
  for (const [page, prof] of RUNS) await walk(page, prof, false);
  if (!ARGS.includes('--no-plant') && RUNS.some(r => r[0] === 'demo' && r[1] === 'phone_portrait')) {
    const keep = { pass, fail }; pass = 0; fail = 0;
    await walk('demo', 'phone_portrait', true);
    const bit = fail;
    pass = keep.pass; fail = keep.fail;
    ok('PLANTED: the marks never painted and the plate deaf to the board\'s news go red', bit >= 2, bit + ' red');
  }
  console.log('\nTHE ROUND READS: ' + pass + ' pass, ' + fail + ' fail');
  process.exit(fail ? 1 : 0);
})();
