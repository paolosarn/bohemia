#!/usr/bin/env node
/* ==========================================================================
   THE NAME GOES BOTH WAYS  (JOBS 5, 12/4/26; EYES 4 ask row 832: 'finish the renown table to Battle Brothers' numbers'; VAMILY rules
   506(e), 499(h))

   JOBS 4 made the gains Battle Brothers' table and left two of its rows unbuilt, named in its record (s5, findings 1 and 2): Battle
   Brothers' renown goes BELOW ZERO (bb_all/1679_Renown: Unreliable -100, Incompetent -250, Treacherous -500; asset_manager.nut's add has
   no floor) and its minstrel raises every change of it, a loss too (bb_all/1966: '15% more Renown with every action'). Ours floored at 0
   and the minstrel raised gains only. NOW (engine/bohemia_renown.js __THE_NAME_GOES_BOTH_WAYS__) the debt is kept, the three bands under
   zero are reached going down in our words, the minstrel's rate is on every change, and only the day's fade stops at zero.
     B1  THE TABLE: renown.json's bands under zero are the wiki's three, score for score (read out of the tarball), in our words, and the
         engine's first-frame copy is the file
     B2  THE ENGINE, run on its own storage: a nobody who sells out his client stands at -200 (FLAKES), -75 is still NOBODY, -250 A JOKE,
         -500 and under RATS; the minstrel takes 15 percent more off a failed job too; the fade stops at 0 and never runs in debt; a debt
         opens no slot and pays x1
     B3  THE FILES: the fade asks the engine's fade; the phone's company page says a debt by its band ('0 FOLLOWERS · FLAKES'), never a
         count under zero; the town's line under a big house's board says it the same way
     B4  ON HIS PHONE (the demo, upright): a new company that sold out its first client walks into a big house: the line under the board
         reads YOU HAVE 0 · FLAKES, the phone's company says FLAKES, no slot, x1 pay
     B5  nothing threw
   node gates/the_name_goes_both_ways_gate.js     BOTH_FILES=1 the files only     BOTH_SHOT=file.png the big house's board in debt
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 500) + ']' : '')); };
const done = () => { console.log('\nTHE NAME GOES BOTH WAYS: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const T = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const ENG = T('engine/bohemia_renown.js'), RJ = JSON.parse(T('records/target/bb/renown.json'));
function engine(minstrel) { const st = {}, W = { localStorage: { getItem: k => (k in st ? st[k] : null), setItem: (k, v) => { st[k] = String(v); } } }; W.window = W;
  if (minstrel) W.BohemiaCamp = { mult: (w) => (w === 'renown' ? 1.15 : 1) }; vm.createContext(W); vm.runInContext(ENG, W); return W.BohemiaRenown; }

/* B1 */
{ let wiki = ''; try { wiki = cp.execSync('tar -xzOf reference/library/grok/wiki/PAGES_ALL.tar.gz bb_all/1679_Renown.txt', { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 22 }); } catch (e) { wiki = ''; }
  const W = {}; wiki.replace(/\|(Treacherous|Incompetent|Unreliable)\|\|<span style="color:red">(-\d+)<\/span>/g, (m, k, v) => { W[k] = +v; });
  const neg = RJ.bands.value.filter(b => b.at < 0), eng = engine().data().bands.filter(b => b[0] < 0);
  const same = neg.length === 3 && neg.every(b => W[b.bb] === b.at && b.word && b.word !== String(b.bb).toUpperCase()) && JSON.stringify(eng) === JSON.stringify(neg.map(b => [b.at, b.word]));
  ok('B1 THE TABLE: the wiki under zero ' + JSON.stringify(W) + '; ours ' + neg.map(b => b.at + ' ' + b.word + ' (' + b.bb + ')').join(', ') + '; the engine\'s first frame ' + JSON.stringify(eng), same && RJ.draft === true); }

/* B2 */
{ const at = (v) => { const R = engine(); if (v) R.add(v, 'g', 'g'); return R; };
  const sold = engine(); sold.fromAct('betray_contract', 'j'); const so = { score: sold.score(), band: sold.band().word, slots: sold.slots(), pay: sold.payMult(), next: sold.band().next };
  const words = [0, -75, -99, -100, -249, -250, -499, -500, -900].map(v => v + ':' + at(v).band().word).join(' ');
  const M = engine(true); M.add(100, 'a', 'a'); const m1 = M.score(); M.fromAct('fail_civilian_contract', 'f'); const m2 = M.score();
  /* JOBS 7 12/6 (rule 523(c)): the fade runs only past the first rank (250) and stops there: a name of 252 fades 2 to 250, then no more */
  const F = engine(); F.add(252, 'x', 'x'); const f1 = F.fade(3); const f2 = F.score(); const f3 = F.fade(3); F.add(-250, 'y', 'y'); F.fromAct('cancel_contract', 'c'); const f4 = F.score(); const f5 = F.fade(3); const f6 = F.score();
  const H = engine(); H.fromAct('betray_contract', 'h'); const hv = H.have(); const H0 = engine(); H0.add(40, 'x', 'x');
  ok('B2b what a screen says he has: a debt "' + hv + '", a name of 40 "' + H0.have() + '"', hv === '0 · FLAKES' && H0.have() === 40);
  ok('B2 THE ENGINE, run: a nobody sold out ' + JSON.stringify(so) + '; ' + words + '; the minstrel +100 -> ' + m1 + ', a failed job -> ' + m2 + '; the fade from 252 (rule 523(c): only past the first rank) takes ' + f1 + ' to ' + f2 + ', at 250 takes ' + f3 + ', a drop -> ' + f4 + ', in debt the fade takes ' + f5 + ' (' + f6 + ')',
    so.score === -200 && so.band === 'FLAKES' && so.slots === 0 && so.pay === 1 && words === '0:NOBODY -75:NOBODY -99:NOBODY -100:FLAKES -249:FLAKES -250:A JOKE -499:A JOKE -500:RATS -900:RATS'
      && m1 === 115 && m2 === 29 && f1 === 2 && f2 === 250 && f3 === 0 && f4 === -100 && f5 === 0 && f6 === -100); }

/* B3 */
{ const JK = T('slices/bohemia_job_kinds.js'), PH = T('slices/bohemia_phone.js'), SS = T('slices/BOHEMIA_SETTLEMENT_SCREEN.html'), SH = T('slices/bohemia_board_shelf.js'), UM = T('slices/bohemia_ui_materials.js');
  const r = [/n = RN\.fade \? RN\.fade\(n, 'the name fades'\)/.test(JK) && !/RN\.add\(-n, 'the name fades', null\); root\.__NAME_FADED/.test(JK),
    /co\.clout < 0 && co\.band \? '<b>0<\/b> ' \+ esc\(co\.word \|\| 'FOLLOWERS'\) \+ ' · <b>' \+ esc\(co\.band\) \+ '<\/b>'/.test(PH) && /o\.band = BohemiaRenown\.band \? BohemiaRenown\.band\(\)\.word/.test(PH),
    /* JOBS 6 12/5 (rule 495(b)): the town's line is worked out in the board's own module (slices/bohemia_board_shelf.js talk()), the page draws it */
    /have = R && R\.have \? R\.have\(\) : \(WS\.have \| 0\);/.test(SH) && /function have\(\) \{ var s = score\(\); return s < 0 \? '0 \\u00b7 ' \+ band\(\)\.word : s; \}/.test(ENG) && /\.replace\('\{have\}', have\)/.test(SH) && /YOU HAVE \{have\}/.test(SH) && /wn\.textContent = TK\.waits\.text;/.test(SS),
    /var fb = fn < 0 && RN\.band \? RN\.band\(\)\.word : fn;/.test(UM) && /<b>' \+ hudEsc\(fb\) \+ '<\/b>/.test(UM)];
  ok('B3 THE FILES: the fade asks the engine; the phone says a debt by its band; the town\'s line and the bar on top too  [' + r.map(Number).join('') + ']', r.every(Boolean)); }
if (process.env.BOTH_FILES) done();

/* B4 */
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
(async () => {
  let d; const errs = [];
  try { d = await drive.open({ profile: 'phone_portrait', alpha: false, fog: false, keepCards: true, engage: true, arm: "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = 'newcrew'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}" }); }
  catch (e) { ok('the demo boots [' + String(e.message).slice(0, 120) + ']', false); return done(); }
  const fr = d.fr, page = d.page; page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await fn().catch(() => false)) return true; await page.waitForTimeout(300); } return false; };
  try {
    await fr.waitForFunction(() => window.BohemiaRenown && window.BohemiaBoardShelf && BohemiaBoardShelf.ready() && window.LOOP && LOOP.start && typeof ctBases === 'function', null, { timeout: 240000 });
    await page.waitForTimeout(2500);
    /* the one shortcut, said: the company's name as a sold-out first job leaves it (the engine's own betrayal row, keyed once) */
    const big = await fr.evaluate(() => { localStorage.setItem('bohemia.renown.v1', JSON.stringify({ score: 0, keys: [], log: [] })); BohemiaRenown.fromAct('betray_contract', 'jobs5-sold-out');
      const bs = ctBases(); const n = Object.keys(bs).filter(k => mapTierOf(k) === 'fortress')[0]; return n ? { name: n, x: bs[n].x, y: bs[n].y } : null; });
    await fr.evaluate((t) => { try { loopClose(); } catch (e) {} travelStop(); city.x = t.x; city.y = t.y; loopOpenTown(Object.assign({}, ctBases()[t.name], { name: t.name })); }, big);
    let sf = null;
    await waitFor(async () => { for (const x of page.frames().filter(x => /SETTLEMENT_SCREEN/.test(x.url()))) { if (await x.evaluate((n) => !!(window.BohemiaSettlement && BohemiaSettlement.state.place && BohemiaSettlement.state.place.name === n && BohemiaSettlement._sheet), big.name).catch(() => false)) { sf = x; return true; } } return false; }, 90000);
    await page.waitForTimeout(1500);
    const sheet = sf ? await sf.evaluate(() => { BohemiaSettlement._sheet('board'); const w = document.querySelector('#sbody .slots.waits'); return { line: w ? w.textContent : null }; }) : null;
    await page.waitForTimeout(700);
    if (process.env.BOTH_SHOT) await page.screenshot({ path: process.env.BOTH_SHOT });
    const bar = await page.evaluate(() => { const out = []; const look = (doc) => { try { doc.querySelectorAll('[data-f="clout"] b').forEach(b => { if (b.getBoundingClientRect().width > 0) out.push(b.textContent); }); } catch (e) {} }; look(document); document.querySelectorAll('iframe').forEach(f => { try { look(f.contentDocument); f.contentDocument.querySelectorAll('iframe').forEach(g => look(g.contentDocument)); } catch (e) {} }); return out; });
    const co = await fr.evaluate(() => { let c = null; try { c = window.BohemiaPhone && BohemiaPhone.company ? BohemiaPhone.company() : null; } catch (e) {} return { c, score: BohemiaRenown.score(), band: BohemiaRenown.band().word, slots: BohemiaRenown.slots(), pay: BohemiaRenown.payMult() }; });
    ok('B4 ON HIS PHONE: a new company that sold out its first client, at ' + (big && big.name) + ': the line "' + (sheet && sheet.line) + '"; the bar on top ' + JSON.stringify(bar) + '; the name ' + JSON.stringify(co),
      !!sheet && /0 · FLAKES/.test(sheet.line || '') && bar.length > 0 && bar.every(b => b === 'FLAKES') && co.score === -200 && co.band === 'FLAKES' && co.slots === 0 && co.pay === 1 && (!co.c || co.c.band === 'FLAKES'));
  } catch (e) { ok('the run [' + String(e && e.stack || e).slice(0, 300) + ']', false); }
  ok('B5 nothing threw', !errs.length, errs.slice(0, 3).join(' | '));
  try { await d.close(); } catch (e) {}
  done();
})();
