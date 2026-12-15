/* SAY LESS TWO (VAMILY rule 661, ask row 1223; Paolo 12/15 over the job card: 'the second screenshot is all i want to see'). The job
   giver's card as he meets it: his late save (day 52, 44,000 batteries, ten killers, the coordinator's seed), the nearest town, the
   board's building tapped with a finger (a click on the laptop), the first person on the board tapped, and the card read:
     parts   every block under the card's mouth ('.say' children: the name, the line, the tag rows, anything else) and every other block in
             the sheet beside the mouth and the buttons
     lines   rendered text lines on the sheet (each text box's height over its line height), the buttons' too
     repeats a line other than the mouth that says one of the mouth's numbers (its pay) or is mostly the mouth's own words
   With --swap: two jobs taken first, so the third person's card is the swap (the buttons name the job each gives up).
   SAY_LESS_TWO_PLANT=1: the old lines planted back into the card after it opens (the stop list, the purse line, the friend's price and
   the fine print, the pay said again), so the gate can bite.
     node tools/bohemia_say_less_two_card.js <profile> <outdir> [--swap] [--shot]
   Prints one JSON line. Gate: gates/a_card_says_what_he_needs_gate.js. */
'use strict';
const path = require('path'), fs = require('fs');
const drive = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const PROFILE = process.argv[2] || 'phone_portrait', OUT = process.argv[3] || '/tmp/say_less_two';
const SCREENS = process.argv.includes('--screens');   /* the sweep (rule 661(c)): the board's sheet, a road card, the camp's tent and retinue, rows each */
const SWAP = process.argv.includes('--swap'), SHOT = process.argv.includes('--shot'), PLANT = !!process.env.SAY_LESS_TWO_PLANT;
fs.mkdirSync(OUT, { recursive: true });
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];

/* the card as he sees it, read in the settlement frame */
const READ = (plant) => {
  const sh = document.getElementById('sheet'), body = document.getElementById('sbody');
  if (!sh || !sh.classList.contains('on') || !body) return null;
  const say = body.querySelector(':scope > .who .say');
  if (plant && say) {   /* SAY_LESS_TWO_PLANT: the card as it was on main before rule 661 (his first screenshot's lines) */
    const add = (cls, t) => { const e = document.createElement('div'); e.className = cls; e.textContent = t; say.appendChild(e); };
    const p = say.querySelector('p'), pay = p ? ((p.textContent.match(/\d[\d,]*/g) || []).slice(-1)[0] || '118') : '118';
    const st = document.createElement('div'); st.className = 'trip asks';
    ['THE OLD SCHOOL: CLEAR, A FIGHT WITH 1 HIRED GUN', 'BACK TO VOLUNTEERS: FETCH THE WORKERS', 'THE OLD SCHOOL: WALK THEM THERE', 'BACK TO VOLUNTEERS TO BE PAID'].forEach(t => { const s = document.createElement('div'); s.className = 'st'; s.textContent = t; st.appendChild(s); });
    say.appendChild(st);
    add('trip blood danger', 'PAID FOR WHAT YOU MEET: 1 HIRED GUN'); add('trip stand', "A FRIEND'S PRICE: +8% PAY"); add('fineprint', 'Pays ' + pay + '. Paid when you get back. No burial.');
  }
  const vis = (el) => { const s = getComputedStyle(el); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return false; const b = el.getBoundingClientRect(); return b.width > 1 && b.height > 1; };
  const own = (el) => [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
  /* the line boxes his eye reads: every text node under the box, the distinct rows its rectangles sit on (a tall button with a one-line
     label is one line; a wrapped line is two) */
  const linesOf = (el) => { const tops = []; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { if (!n.textContent.trim()) continue; const R = document.createRange(); R.selectNodeContents(n);
      [...R.getClientRects()].forEach(q => { if (q.width < 1 || q.height < 1) return; const c = q.top + q.height / 2; if (!tops.some(t => Math.abs(t - c) < q.height * 0.5)) tops.push(c); }); }
    return Math.max(tops.length ? 0 : 1, tops.length); };
  const all = [...sh.querySelectorAll('*')].filter(vis);
  /* a text box: a box with its own words whose parent has no words of its own (the button's label, a stop, the line) */
  const texts = all.filter(el => own(el) && !(el.parentElement && own(el.parentElement) && el.parentElement !== sh));
  /* the sheet's lines: the rows of text his eye reads, box by box (the name, the line, each tag row, each button's label), summed; a box
     inside a box with words of its own is read with it, never twice */
  const lines = texts.reduce((t, el) => t + linesOf(el), 0);
  const mouth = say ? say.querySelector(':scope > p') : null, mt = mouth ? mouth.textContent : '';
  const parts = say ? [...say.children].filter(vis).map(e => ({ tag: e.tagName.toLowerCase(), cls: String(e.className || ''), text: (e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 140), lines: linesOf(e) })) : [];
  const others = [...body.children].filter(vis).filter(e => !e.classList.contains('who') && !e.classList.contains('acts')).map(e => ({ tag: e.tagName.toLowerCase(), cls: String(e.className || ''), text: (e.textContent || '').trim().slice(0, 100) }));
  const acts = body.querySelector(':scope > .acts');
  const buttons = acts ? [...acts.querySelectorAll('button')].filter(vis).map(b => (b.textContent || '').replace(/\s+/g, ' ').trim()) : [];
  const nums = (t) => (String(t).replace(/,/g, '').match(/\d{2,}/g) || []);
  const words = (t) => (String(t).toLowerCase().match(/[a-z]{4,}/g) || []);
  const mN = nums(mt), mW = new Set(words(mt));
  const repeats = [];
  [...parts.filter(p => p.tag !== 'p').map(p => p.text), ...buttons].forEach(t => {
    if (nums(t).some(n => mN.indexOf(n) >= 0)) repeats.push('the pay again: ' + t.slice(0, 80));
    const w = words(t); if (w.length >= 4 && w.filter(x => mW.has(x)).length / w.length >= 0.8) repeats.push('the mouth again: ' + t.slice(0, 80)); });
  const face = !!(body.querySelector(':scope > .who img, :scope > .who canvas, :scope > .who .face'));
  const r = sh.getBoundingClientRect();
  const offGlass = texts.filter(el => { const b = el.getBoundingClientRect(); return b.bottom > innerHeight + 1 || b.right > innerWidth + 1 || b.left < -1; }).map(el => el.textContent.trim().slice(0, 40));
  return { open: (window.BohemiaSettlement && BohemiaSettlement.state.open) || null, offer: (BohemiaSettlement.state.offerUp || {}).id || null, face, mouth: mt, parts, others, buttons, lines, repeats, offGlass,
    sheet: { w: Math.round(r.width), h: Math.round(r.height), y: Math.round(r.y) }, scrolls: sh.scrollHeight > sh.clientHeight + 2 };
};

/* any screen's rows of text, box by box (the same count as the card's): sel is the screen's root in its frame */
const ROWS = (sel) => {
  const root = document.querySelector(sel); if (!root) return null;
  const vis = (el) => { const s = getComputedStyle(el); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return false; const b = el.getBoundingClientRect(); return b.width > 1 && b.height > 1; };
  const own = (el) => [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
  const linesOf = (el) => { const tops = []; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { if (!n.textContent.trim()) continue; const R = document.createRange(); R.selectNodeContents(n);
      [...R.getClientRects()].forEach(q => { if (q.width < 1 || q.height < 1) return; const c = q.top + q.height / 2; if (!tops.some(t => Math.abs(t - c) < q.height * 0.5)) tops.push(c); }); }
    return Math.max(tops.length ? 0 : 1, tops.length); };
  const all = [root, ...root.querySelectorAll('*')].filter(vis);
  const texts = all.filter(el => own(el) && !(el.parentElement && own(el.parentElement) && el !== root));
  const r = root.getBoundingClientRect();
  return { lines: texts.reduce((t, el) => t + linesOf(el), 0), h: Math.round(r.height), text: (root.innerText || '').replace(/\n{2,}/g, '\n').trim().slice(0, 900) };
};
(async () => {
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const d = await drive.open({ profile: PROFILE, fog: false, engage: false, arm });
  const fr = d.fr, page = d.page, errs = [], out = { profile: PROFILE, swap: SWAP, plant: PLANT };
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const touch = /^phone|tablet/.test(PROFILE);
  const tapAt = async (x, y) => { if (touch) await page.touchscreen.tap(x, y); else await page.mouse.click(x, y); };
  const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await fn()) return true; } catch (e) {} await page.waitForTimeout(300); } return false; };
  const sframe = async () => page.frames().find(f => /BOHEMIA_SETTLEMENT_SCREEN/.test(f.url())) || null;
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    await fr.waitForFunction(() => window.BohemiaBoardShelf && BohemiaBoardShelf.ready() && window.BohemiaJobKinds && BohemiaJobKinds.ready(), null, { timeout: 180000 }).catch(() => {});
    await page.waitForTimeout(2000);
    out.town = await fr.evaluate(() => { const t = startTownPick(); loopOpenTown(t); return t && t.name; });
    let sf = null;
    await waitFor(async () => { sf = await sframe(); return !!sf && await sf.evaluate(() => !!(window.BohemiaSettlement && BohemiaSettlement.state.place)); }, 90000);
    if (!sf) throw new Error('no town frame');
    await sf.waitForFunction(() => !document.getElementById('arrive'), null, { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(1500);
    const box = await (await sf.frameElement()).boundingBox();
    const openBoard = async () => {
      for (let i = 0; i < 6; i++) {
        if (await sf.evaluate(() => BohemiaSettlement.state.open === 'board' && !!document.querySelector('#sbody .act.client'))) return true;
        const w = await sf.evaluate(() => BohemiaSettlement.where('board'));
        if (w) await tapAt(box.x + w.x, box.y + w.y + (i % 2 ? 24 : 0)); await page.waitForTimeout(1000);
      }
      out.boardByHook = true; await sf.evaluate(() => BohemiaSettlement._sheet('board')); await page.waitForTimeout(800);
      return sf.evaluate(() => BohemiaSettlement.state.open === 'board' && !!document.querySelector('#sbody .act.client'));
    };
    const tapSel = async (sel, k) => { const q = await sf.evaluate(({ sel, k }) => { const e = [...document.querySelectorAll(sel)][k | 0]; if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, { sel, k }); if (!q) return false; await tapAt(box.x + q.x, box.y + q.y); await page.waitForTimeout(1200); return true; };
    out.board = await openBoard();
    if (SCREENS) {   /* the sweep: the board's own sheet, then a road card on the map, then his camp's tent and retinue */
      const shot = async (n) => { if (SHOT || !process.env.SAY_LESS_TWO_GATE) await page.screenshot({ path: path.join(OUT, PROFILE + '_' + n + '.png') }); };
      out.screens = {};
      out.screens.board = await sf.evaluate(ROWS, '#sheet'); await shot('board');
      await fr.evaluate(() => { try { loopClose(); } catch (e) {} }); await page.waitForTimeout(1500);
      await fr.evaluate(() => BohemiaRoadEvents.fire('ev_the_broken_truck')); await page.waitForTimeout(1800);
      out.screens.road = await fr.evaluate(ROWS, '#roadcard .rc'); await shot('road');
      await fr.evaluate(() => { try { BohemiaRoadEvents.close(false); } catch (e) {} try { loopClose(); } catch (e) {} try { campMake(); } catch (e) {} });
      let cf = null; await waitFor(async () => { cf = await sframe(); return !!cf && await cf.evaluate(() => !!(window.BohemiaSettlement && BohemiaSettlement.state.camp && BohemiaSettlement.ready && BohemiaSettlement.ready())); }, 60000);
      await page.waitForTimeout(2500);
      for (const k of ['tent', 'retinue']) { try { await cf.evaluate((k) => { BohemiaSettlement._hide(); BohemiaSettlement._sheet(k); }, k); await page.waitForTimeout(1200); out.screens[k] = await cf.evaluate(ROWS, '#sheet'); await shot(k); } catch (e) { out.screens[k] = { err: String(e).slice(0, 120) }; } }
      throw new Error('__screens_done__');
    }
    if (SWAP) {   /* two jobs taken with his finger, so the third person's card is the swap */
      for (let k = 0; k < 2; k++) { if (!(await openBoard())) break; if (!(await tapSel('#sbody .act.client:not([disabled])', 0))) break;
        const t = await sf.evaluate(() => { const b = [...document.querySelectorAll('#sbody .acts.offer button')].filter(x => /^\s*take it/i.test(x.textContent))[0]; if (!b) return false; b.id = 'sl2_take'; return true; });
        if (t) await tapSel('#sl2_take', 0); await page.waitForTimeout(900); }
      out.held = await sf.evaluate(() => BohemiaSettlement.state.held.length);
      await openBoard();
    }
    out.person = await tapSel('#sbody .act.client:not([disabled])', 0);
    await waitFor(() => sf.evaluate(() => !!document.querySelector('#sbody .acts.offer')), 8000);
    await page.waitForTimeout(700);
    out.card = await sf.evaluate(READ, PLANT);
    if (SHOT || !process.env.SAY_LESS_TWO_GATE) await page.screenshot({ path: path.join(OUT, PROFILE + (SWAP ? '_swap' : '') + (PLANT ? '_plant' : '') + '_card.png') });
  } catch (e) { const m = String(e && e.message || e); if (!/__screens_done__/.test(m)) out.err = m.slice(0, 300); }
  out.errs = errs.filter(e => !/ResizeObserver|favicon/.test(e)).slice(0, 5);
  console.log(JSON.stringify(out));
  await d.close().catch(() => {});
})();
