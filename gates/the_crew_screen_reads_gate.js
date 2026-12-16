/* THE CREW SCREEN READS (SWEEP THREE, 12/13/26; ask row 1138; records/BOHEMIA_SWEEP_THREE_THE_HALL_AND_THE_CREW_12_13_26.md).
   PAOLO 12/13: 'I need you to do a full sweep of all this AI slop that is annoying me and pissing me off... I tell you so often what's
   annoying, what's not working now, what's ugly, and you don't give a shit.'

   What SWEEP THREE found on his crew screen, played on a phone upright and on its side (the record's #1, #2, #5, #6, #7, #8, #12), held
   here on the screen the game opens (engine/bohemia_crew_door.js, a ten-man company, a stash of pieces), upright (390 x 844) and on its
   side (844 x 390):
   R1 #1  a tap on a weapon (in the stash, then his MAIN HAND slot) never pops the paper weapon card over his man (#bwcard stays down); the
          screen's own line answers instead
   R2 #2  the line reads: it stands on a backing (the tape ghost, not bare glass) in letters with a dark edge; every word of the longest
          line fits ('...in the stash fit.' is on the glass); it never covers a piece he can press; the stash does not move when it speaks
   R3 #2  on its side the line stays on the glass (its box ends inside the glass)
   R4 #7  his own empty slot says 'Your bag is empty', never "YOU's"
   R5 #8  a picked BAG slot keeps its label and its '+ SPARE' apart (a picked slot never wears the RAISE button's block)
   R6 #5  a hired man's card: '... LEVEL n · N BATTERIES A NIGHT', a dot between; the line's first words (what the phone reads) carry no pay
   R7 #12 the title: '11 / 20 · 12 IN A FIGHT', a dot between the company and the fight
   R8 #6  the stat letters (B O H E M I A N) wear a dark edge
   R10 #3 DISMISS is on the phone's row, never on the card on the glass: a hired man's card carries no button; his STATS row carries
          DISMISS; pressed, the row carries PAY / NOTHING / KEEP HIM and the line asks 'LET <name> GO?'; KEEP HIM keeps him
   R11 #4 his figure on INVENTORY stands alone: no man of the camp is drawn over it (the camp's men are measured where they are drawn)
   R9     nothing thrown.
   --plant serves the screen with the old ways put back (no data-own-compare, no #sweep3 look, the old two spaces, "YOU's", the old
   .pick): every leg R1 to R8 must go red.
   Run: node gates/the_crew_screen_reads_gate.js [--plant] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname);
const T = require(path.join(ROOT, 'tools', 'bohemia_ui_company_screen_count.js'));
const PLANT = process.argv.includes('--plant');
const PORT = 8971 + (PLANT ? 1 : 0);
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); return g; };

function planted() {
  let s = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_ROSTER_SCREEN.html'), 'utf8');
  s = s.replace(/ data-own-compare="crew"/g, '');
  s = s.replace(/<style id="sweep3">[\s\S]*?<\/style>/, '');
  s = s.replace(/button\.pick\{display:block/, '.pick{display:block');
  s = s.split("' \\u00b7 LEVEL '").join("'  LEVEL '").split("' \\u00b7 ' + BohemiaMoneyWords").join("'  ' + BohemiaMoneyWords").split("' / ' + (S.cap || 20) + ' \\u00b7 '").join("' / ' + (S.cap || 20) + '   '");
  s = s.split("(m.main ? 'Your ' : m.name + \"'s \")").join("(m.name + \"'s \")");
  s = s.replace('function dismissKeys(tb, m){', 'function dismissKeys(tb, m){ return;');
  s = s.replace('if(fbx){ var ix', 'if(false){ var ix');
  return s;
}

const PROFILES = { up: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true },
  side: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true } };

async function run(browser, tag, prof) {
  const ctx = await browser.newContext(prof), page = await ctx.newPage(), errs = [];
  page.on('pageerror', e => errs.push(String(e.message || e)));
  console.log('\n' + tag + ' (' + prof.viewport.width + ' x ' + prof.viewport.height + ')');
  try {
    const fr = await T.openCrew(page, PORT, { settle: 1500 });
    const off = await page.evaluate(() => { const f = document.querySelector('iframe'); const r = f.getBoundingClientRect(); return [r.x, r.y]; });
    const tapAt = async (sel) => { const b = await fr.evaluate(s => { const e = document.querySelector(s); if (!e) return null; e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, sel);
      if (!b) return false; await page.touchscreen.tap(b[0] + off[0], b[1] + off[1]); await page.waitForTimeout(450); return true; };
    /* YOU, on INVENTORY */
    await fr.evaluate(() => { const S = BohemiaRosterScreen.state; S.view = 'bag'; BohemiaRosterScreen.choose(S.crew.findIndex(m => m.main)); });
    await page.waitForTimeout(400);
    const card = () => page.evaluate(() => [...document.querySelectorAll('iframe')].map(f => { try { const c = f.contentDocument.getElementById('bwcard'); return c ? getComputedStyle(c).display : 'none'; } catch (e) { return 'x'; } }).filter(v => v !== 'none' && v !== 'x').length);
    const said = () => fr.evaluate(() => { const e = document.getElementById('said'), r = e.getBoundingClientRect(), cs = getComputedStyle(e), first = document.querySelector('#bag > *'), fb = first ? first.getBoundingClientRect() : null;
      const over = [...document.querySelectorAll('#bag > *, #card .gslot')].filter(c => { const q = c.getBoundingClientRect(); return q.width > 0 && q.left < r.right - 0.5 && q.right > r.left + 0.5 && q.top < r.bottom - 0.5 && q.bottom > r.top + 0.5; }).length;
      return { txt: e.textContent.replace(/\s+/g, ' ').trim(), top: r.top, bottom: r.bottom, sh: e.scrollHeight, ch: e.clientHeight, bgImg: cs.backgroundImage, bgCol: cs.backgroundColor, ts: cs.textShadow, ih: innerHeight, first: fb ? fb.top : null, over }; });
    const firstTop = () => fr.evaluate(() => { const f = document.querySelector('#bag > *'); return f ? Math.round(f.getBoundingClientRect().top * 10) / 10 : null; });
    const quiet = await firstTop();
    /* R1: a weapon in the stash, then his MAIN HAND */
    const wi = await fr.evaluate(() => BohemiaRosterScreen.state.bag.findIndex(it => it && it.kind === 'weapon'));
    let pops = 0, line = null;
    if (wi >= 0) { await tapAt('#bag [data-bag="' + wi + '"]'); pops += await card(); line = await said(); }
    await tapAt('#card .gslot[data-slot="main"]'); pops += await card();
    ok(tag + ' R1: a tap on a weapon (the stash, his MAIN HAND) pops no paper card over his man; the screen\'s own line answers', wi >= 0 && pops === 0 && line && /TAP IT AGAIN|TAP AGAIN/.test(line.txt),
      'weapon at ' + wi + ', cards shown ' + pops + ', line "' + (line ? line.txt.slice(0, 50) : '') + '"');
    /* R2 the longest line: his empty BAG */
    await fr.evaluate(() => { const m = BohemiaRosterScreen.state.crew.find(x => x.main); if (m) { m.gear.bag1 = null; } BohemiaRosterScreen.choose(BohemiaRosterScreen.state.sel); });
    await page.waitForTimeout(300);
    await tapAt('#card .gslot[data-slot="bag1"]');
    const L = await said(), speak = await firstTop();
    const backed = (L.bgImg && L.bgImg !== 'none') || !/rgba\(0, 0, 0, 0\)|transparent/.test(L.bgCol);
    const edged = L.ts && L.ts !== 'none';
    ok(tag + ' R2: the line stands on a backing in edged letters, every word on the glass, over no piece, the stash still', backed && edged && L.sh <= L.ch + 1 && L.over === 0 && quiet === speak,
      'backing ' + backed + ', edge ' + edged + ', fits ' + L.sh + '/' + L.ch + ', over ' + L.over + ' pieces or slots' + ', stash ' + quiet + ' -> ' + speak);
    if (tag === 'side') ok(tag + ' R3: on its side the line ends inside the glass', L.bottom <= L.ih + 0.5, Math.round(L.bottom) + ' of ' + L.ih);
    /* R4 */
    ok(tag + ' R4: his own empty slot says "Your bag", never "YOU\'s"', /^Your bag is empty/.test(L.txt) && !/YOU's/.test(L.txt), L.txt.slice(0, 40));
    /* R5 */
    const pk = await fr.evaluate(() => { const d = document.querySelector('#card .gslot.pick[data-slot="bag1"]'); if (!d) return null; const i = d.querySelector(':scope > i'), b = d.querySelector(':scope > b'); const a = i.getBoundingClientRect(), c = b.getBoundingClientRect();
      return { disp: getComputedStyle(d).display, apart: a.bottom <= c.top + 0.5 || c.bottom <= a.top + 0.5 || a.right <= c.left || c.right <= a.left }; });
    ok(tag + ' R5: the picked BAG slot keeps BAG and + SPARE apart (never "BAGSPARE")', !!pk && pk.apart && pk.disp !== 'block', JSON.stringify(pk));
    /* R6 a hired man */
    const sub = await fr.evaluate(() => { const S = BohemiaRosterScreen.state, i = S.crew.findIndex(m => !m.main && !m.dead); BohemiaRosterScreen.choose(i); const e = document.querySelector('#card .sub');
      return { all: e.textContent.replace(/\s+/g, ' ').trim(), first: e.firstChild && e.firstChild.nodeType === 3 ? e.firstChild.nodeValue.trim() : '' }; });
    ok(tag + ' R6: a hired man reads "LEVEL n · N BATTERIES A NIGHT"; the line\'s first words carry no pay', /LEVEL \d+ · \d+ BATTER(Y|IES) A NIGHT/.test(sub.all) && /LEVEL \d+$/.test(sub.first), sub.all + ' | ' + sub.first);
    /* R7 */
    const title = await fr.evaluate(() => document.getElementById('title').textContent.replace(/\s+/g, ' ').trim());
    ok(tag + ' R7: the title keeps the company and the fight apart ("/ 20 · 12 IN A FIGHT")', /\d+ \/ \d+ · \d+ IN A FIGHT/.test(title), title);
    /* R8 */
    await fr.evaluate(() => { BohemiaRosterScreen.state.view = 'man'; BohemiaRosterScreen.choose(BohemiaRosterScreen.state.sel); });
    await page.waitForTimeout(400);
    const ab = await fr.evaluate(() => [...document.querySelectorAll('.stats .bst-row > i.bst-ab')].map(e => getComputedStyle(e).textShadow));
    ok(tag + ' R8: the eight BOHEMIAN letters wear a dark edge', ab.length === 8 && ab.every(t => t && t !== 'none'), ab.length + ' rows, ' + (ab[0] || 'none').slice(0, 40));
    /* R10 */
    const D = await fr.evaluate(async () => { const R = BohemiaRosterScreen, S = R.state, i = S.crew.findIndex(m => !m.main && !m.dead); S.view = 'man'; R.choose(i);
      const name = S.crew[i].name, cardBtns = [...document.querySelectorAll('#card button')].map(b => b.textContent.trim()).filter(t => /DISMISS|PAY|NOTHING|KEEP|YES/.test(t));
      const d = document.querySelector('#views #dismiss'); if (!d) return { cardBtns, key: false };
      d.click(); await new Promise(r => setTimeout(r, 200));
      const keys = [...document.querySelectorAll('#views button')].map(b => b.id).filter(Boolean), aw = document.querySelector('#said .askwho'), said = aw ? aw.dataset.q || '' : document.getElementById('said').textContent,   /* RE-AIMED CREW TWO 12/16 (VAMILY rule 670(b)): the PHONE asks LET X GO? with his face and level (it reads .askwho's data); the glass's line says only what happens */ card2 = [...document.querySelectorAll('#card button')].length, views = document.querySelectorAll('#views button[data-view]').length;
      const k = document.querySelector('#views #keep'); if (k) k.click(); await new Promise(r => setTimeout(r, 200));
      return { cardBtns, key: true, keys, said, card2, views, kept: S.crew.some(m => m.name === name && !m.dead), back: !!document.querySelector('#views #dismiss') }; });
    ok(tag + ' R10: DISMISS lives on the phone\'s row (his STATS page), the confirm too; the card carries no button; KEEP HIM keeps him', D.key && D.cardBtns.length === 0 && D.card2 === 0 && D.keys.indexOf('letgo') >= 0 && D.keys.indexOf('keep') >= 0 && D.views === 0 && /^LET \S+ GO\?/.test(D.said) && D.kept && D.back,
      JSON.stringify({ card: D.cardBtns, key: D.key, keys: D.keys, said: (D.said || '').slice(0, 30), kept: D.kept }));
    /* R11 */
    await fr.evaluate(() => { const R = BohemiaRosterScreen, S = R.state; S.view = 'bag'; R.choose(S.crew.findIndex(m => m.main)); });
    await page.waitForTimeout(1800);
    const A = await fr.evaluate(() => { const B = BohemiaRosterScreen.camp; if (!B || !B.c) return { camp: false }; const f = B.fig; if (!f) return { camp: true, fig: false, men: (B.men || []).length };
      const over = (B.boxes || []).filter(b => { const ix = Math.max(0, Math.min(b[0] + b[2], f.r) - Math.max(b[0], f.l)), iy = Math.max(0, Math.min(b[1] + b[3], f.b) - Math.max(b[1], f.t)); return ix * iy > 0.10 * b[2] * b[3]; }).length;
      return { camp: true, fig: true, men: (B.men || []).length, drawn: (B.boxes || []).length, over, out: (B.clear || []).length }; });
    ok(tag + ' R11: his figure stands alone on INVENTORY: no man of the camp drawn over it', A.camp ? (A.fig && A.over === 0) : true, JSON.stringify(A));
    ok(tag + ' R9: nothing thrown', errs.length === 0, errs.slice(0, 2).join(' | '));
  } catch (e) { ok(tag + ': the crew screen opened and was read', false, String(e && e.message || e).slice(0, 200)); }
  await ctx.close();
}

(async () => {
  console.log('THE CREW SCREEN READS (SWEEP THREE)' + (PLANT ? ' -- PLANTED' : ''));
  const { chromium } = require('playwright');
  const srv = await T.serve(PORT, PLANT ? { screen: planted() } : {}), browser = await chromium.launch();
  try { await run(browser, 'up', PROFILES.up); await run(browser, 'side', PROFILES.side); }
  finally { await browser.close(); srv.close(); }
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  if (PLANT) { const red = fail >= 15; console.log(red ? 'PLANTED: the old ways turned the legs red, as they must' : 'PLANTED BUT GREEN: the gate is blind'); process.exit(red ? 0 : 1); }
  process.exit(fail ? 1 : 0);
})();
