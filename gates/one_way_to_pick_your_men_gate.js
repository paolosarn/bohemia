#!/usr/bin/env node
/* ============================================================================
   ONE WAY TO PICK YOUR MEN (UI ELEVEN, 12/6/26; VAMILY rule 547(e), Paolo 12/6 with his screenshot of the pit's WHO GOES IN,
   records/paolo_screens/BOHEMIA_PAOLO_WHO_GOES_IN_IS_UGLY_12_6_26.jpg: 'This is so fucking ugly too... why does it look like it's
   not meshing with the other UI we already have for picking characters'). The research and the cooked design:
   records/BOHEMIA_UI_ELEVEN_ONE_WAY_TO_PICK_YOUR_MEN_12_6_26.md.

   A  THE SOURCE
      A1 the one picker exists (slices/bohemia_man_picker.js: draw, cell) and its look is written ONCE in the materials for the crew
         screen's line and the picker (manCellCss used by both, the KIT's tray, tin and receipt laid on manCells)
      A2 every man-picking screen draws through the one picker, and none carries its own card style for a man: the list below,
         each screen THROUGH (its file calls BohemiaManPicker) or OWED by its named owner this round (printed, never hidden)
      A3 the pit's old card style is gone from the game's files (.ar-man, .ar-face, .ar-slot, 'accessory: does not count')
   B  THE REAL SURFACE (the town screen with a company, the pit's pick; at a phone's size 390 x 844, a cheap laptop's 1366 x 768 and
      the phone on its side 844 x 390)
      B1 every man of the company is a picker cell; IN holds the card's places, the best already standing in them
      B2 the cell is the crew screen's at the same screen (measured on the crew screen beside it): its size, the face filling it, the
         name tag's type (the family and the size). RE-AIMED 12/12 BY ROSTER TWO (rule 624): the same TILE (slices/bohemia_crew_tile.js),
         its box the screen's own
      B3 (RE-AIMED 12/15 by ARENA ONE, VAMILY rule 660: 'dont even mention that anywhere just no accesories') the pit's pick carries
         no rule line and no word of accessories anywhere, and no man carries a mark
      B4 a tap on a man OUT puts him in the first empty place (else the last), a tap on a man IN takes him out and leaves his place
         empty; FIGHT WITH n follows; the buttons are the sheet's own, in capitals (BACK, FIGHT WITH n)
      B5 small and calm: five (a tournament) and a full company of twelve fit without a scroll, every man and both buttons whole
         on the sheet and on the glass
   P  PLANTED: the old pick served in place of the new (its file as it stood at 4f105f022): B1 and B3 go red
   Z  nothing threw
   node gates/one_way_to_pick_your_men_gate.js   (about 90 s)
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + w + ']' : '')); };
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

/* every screen where he picks men (rule 547(b)) and how it draws them; an OWED line names its owner and is printed, never passed */
const SCREENS = [
  { what: 'the pit\'s WHO GOES IN (and the tournament\'s five)', file: 'slices/bohemia_arena_town.js', through: true },
  { what: 'the fight\'s lineup (the crew screen\'s FRONT and BACK: the source of the cell)', file: 'slices/BOHEMIA_ROSTER_SCREEN.html', owed: 'UI TEN (rule 549(e)): fold its own copy of the cell geometry (its lines 57 to 71) onto slices/bohemia_man_picker.js' },
  { what: 'the yard\'s man (rule 546)', file: 'slices/bohemia_town_yard.js', through: true },   /* WORLD 29 12/6: by the man, BohemiaManPicker.draw with places 1 (gates/the_yard_is_a_building_gate.js plays it) */
  { what: 'the doctor\'s patient and WHO GETS IT for an implant (the clinic)', file: 'engine/bohemia_implant_clinic.js', owed: 'CLINIC ONE (rule 557(c), its NEXT (1)): one man, places 1, the part or the wound card under the rows' },
  { what: 'the hire (a recruit, not yet his man: his head is the picker\'s cell, hireHead; UI TWELVE 12/6, rule 558(b))', file: 'slices/BOHEMIA_SETTLEMENT_SCREEN.html', through: true }];

console.log('A  THE SOURCE');
const PK = rd('slices/bohemia_man_picker.js'), MAT = rd('slices/bohemia_ui_materials.js'), AR = rd('slices/bohemia_arena_town.js'), SET = rd('slices/BOHEMIA_SETTLEMENT_SCREEN.html');
ok('A1 the one picker exists and its look is written once for the crew screen\'s line and the picker',
  /root\.BohemiaManPicker = \{ draw: draw, cell: cell/.test(PK) && /function manCellCss\(S\)/.test(MAT) && /manCellCss\('html\[data-bm-roster\] '\)/.test(MAT) && /SETTLE_CSS \+ manCellCss\('html body \.bm-mp '\)/.test(MAT)
  && /\['tray', 1, manCells\('\.cell'\)/.test(MAT) && /\['tin', 0\.6, manCells\('\.cell\.full'\)/.test(MAT) && /\['receipt', 0\.5, manCells\('\.cell>b'\)/.test(MAT)   /* UI THIRTEEN 12/7 (rule 582): the cell's own name label, '.cell>b', so a man's knockdown beads (b inside his injury tag) keep their own look */
  && !/'html\[data-bm-roster\] \.cell(\.full|\.sel|\.over| b|>b| i\.up)?\{/.test(MAT), 'slices/bohemia_man_picker.js, slices/bohemia_ui_materials.js manCellCss and manCells');
const owed = [];
SCREENS.forEach(s => { if (s.through) return; owed.push(s); });
const thru = SCREENS.filter(s => s.through).every(s => /BohemiaManPicker\.draw\(/.test(rd(s.file)) || /window\.BohemiaManPicker/.test(rd(s.file)));
ok('A2 every screen marked THROUGH draws its men through the one picker, and the town screen loads it before the pit', thru && SET.indexOf('src="bohemia_man_picker.js"') >= 0 && SET.indexOf('src="bohemia_man_picker.js"') < SET.indexOf('src="bohemia_arena_town.js"'),
  SCREENS.filter(s => s.through).map(s => s.what).join('; '));
owed.forEach(s => console.log('  OWED ' + s.what + ' -> ' + s.owed));
const game = ['slices/bohemia_arena_town.js', 'slices/BOHEMIA_SETTLEMENT_SCREEN.html', 'slices/bohemia_man_picker.js', 'slices/bohemia_ui_materials.js'];
const old = game.filter(f => /\.ar-(man|face|slot)\b|accessory: does not count/.test(rd(f)));
ok('A3 the pit\'s old card style is gone (.ar-man, .ar-face, .ar-slot, \'accessory: does not count\')', old.length === 0, old.join(', ') || 'none left');

/* ---------- B: the real surface ---------- */
const OLD_SHA = '4f105f022';
let PLANT = false, oldArena = null;
try { oldArena = execFileSync('git', ['-C', ROOT, 'show', OLD_SHA + ':slices/bohemia_arena_town.js'], { encoding: 'utf8', maxBuffer: 1 << 24 }); } catch (e) { oldArena = null; }
const TYPE = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary', '.css': 'text/css', '.jpg': 'image/jpeg' };
const srv = http.createServer((rq, rs) => {
  const u = decodeURIComponent(rq.url.split('?')[0]);
  if (PLANT && oldArena && u === '/slices/bohemia_arena_town.js') { rs.setHeader('content-type', 'application/javascript'); return rs.end(oldArena); }
  const f = path.join(ROOT, u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; return rs.end(); }
  rs.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(rs); });
const LOOKS = ['you', 'person_town_0', 'person_town_1', 'person_town_5', 'person_town_2', 'person_town_3', 'person_town_4', 'person_town_6', 'person_town_7', 'person_town_8', 'person_town_9', 'person_town_10'];
const NAMES = ['PAOLO', 'GARRETT GAINES', 'TOBIAS PIKE', 'TEO RUIZ', 'MARCOS DIAZ', 'LALO VEGA', 'DEUCE MORA', 'OSO REYES', 'CHEWY LUNA', 'GRIZ ORTIZ', 'NENO SOTO', 'TITO CRUZ'];
const LEVELS = [5, 5, 4, 1, 1, 3, 2, 2, 1, 1, 1, 1];
const company = n => NAMES.slice(0, n).map((name, i) => ({ name, level: LEVELS[i], look: LOOKS[i], gear: i === 1 ? { main: 'rifle', acc: 'cell_vest_scrap' } : { main: 'pistol' } }));

async function openPick(b, PORT, W, H, n, day) {
  const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, isMobile: W < 700, hasTouch: W < 700 });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_SETTLEMENT_SCREEN.html', { waitUntil: 'load' });
  await p.waitForFunction(() => window.BohemiaSettlement && BohemiaSettlement.ready() && window.BohemiaArena && BohemiaArena.ready(), null, { timeout: 40000 });
  await p.waitForTimeout(500);
  await p.evaluate(o => { localStorage.setItem('bohemia.company.v1', JSON.stringify(o.co)); BohemiaArena.reset(); BohemiaSettlement.open({ traits: [], place: { name: 'Mob', tier: 'fortress' }, batteries: 300, day: o.day }); }, { co: company(n), day });
  await p.waitForTimeout(2200);
  for (let k = 0; k < 4; k++) { const xy = await p.evaluate(() => BohemiaSettlement.where('arena')); await p.mouse.click(xy.x, xy.y); await p.waitForTimeout(1200);   /* the pit's door, as a finger finds it */
    if (await p.evaluate(() => !!document.querySelector('#sheet.on .ar-card'))) break; }
  const went = await p.evaluate(t => { const b = [...document.querySelectorAll('#sbody .act')].find(x => (t ? /enter the tournament/i : /^pick your/i).test(x.textContent.trim())); if (!b) return false; b.click(); return true; }, day === 43 && n >= 5);
  await p.waitForTimeout(1600);
  return { p, ctx, errs, went };
}
const readPick = p => p.evaluate(() => {
  const w = document.getElementById('ar-pick'); if (!w) return null;
  const box = e => { const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; };
  const cells = [...w.querySelectorAll('.cell.full[data-pick]')].map(c => { const b = c.querySelector('b'), cv = c.querySelector('canvas.head'), bs = b && getComputedStyle(b);
    return { name: c.dataset.pick, in: !!c.closest('.mp-in'), box: box(c), face: cv ? box(cv) : null, font: bs ? [bs.fontFamily.split(',')[0].replace(/"/g, ''), bs.fontSize] : null, tile: c.classList.contains('ctile'), crop: cv ? cv.dataset.crop || null : null, helmet: cv ? cv.dataset.helmet || null : null, look: cv ? cv.dataset.look : null, marks: c.querySelectorAll(':scope > i').length, mark: !!c.querySelector('.ar-slot,s,.ar-acc') || /accessor/i.test(c.textContent) }; });
  const rule = w.querySelector('.mp-rule'), rows = w.querySelector('.mp-rows'), sh = document.getElementById('sheet');
  const btns = [...w.querySelectorAll('.mp-go .act')].map(x => ({ t: x.textContent.trim(), act: x.classList.contains('act'), fight: x.classList.contains('mp-fight'), box: box(x) }));
  return { cells, places: +w.dataset.places, empties: w.querySelectorAll('.mp-in .cell:not(.full)').length, rule: rule ? rule.textContent.trim() : null, ruleAbove: !!(rule && rows && box(rule).b <= box(rows).t + 0.5),
    rules: w.querySelectorAll('.mp-rule').length, text: w.textContent || '', btns, count: (w.querySelector('.mp-top span') || {}).textContent || '', oldCards: !!document.querySelector('.ar-man'),
    scroll: [sh.scrollHeight, sh.clientHeight], sheet: box(sh), W: innerWidth, H: innerHeight };
});
async function crewCell(b, PORT, W, H) {
  const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, isMobile: W < 700, hasTouch: W < 700 }); const p = await ctx.newPage();
  await p.goto('http://127.0.0.1:' + PORT + '/slices/BOHEMIA_ROSTER_SCREEN.html', { waitUntil: 'load' });
  await p.waitForFunction(() => document.querySelectorAll('.cell.full canvas.head').length > 0, null, { timeout: 40000 }); await p.waitForTimeout(1500);
  const c = await p.evaluate(() => { const c = [...document.querySelectorAll('#kept .cell.full,#front .cell.full,#back .cell.full')].sort((a, b) => b.getBoundingClientRect().width - a.getBoundingClientRect().width)[0];
    const r = c.getBoundingClientRect(), cv = c.querySelector('canvas.head').getBoundingClientRect(), bs = getComputedStyle(c.querySelector('b'));
    return { w: r.width, h: r.height, fw: cv.width, fh: cv.height, font: [bs.fontFamily.split(',')[0].replace(/"/g, ''), bs.fontSize], tile: c.classList.contains('ctile'), eyeAt: window.BohemiaCrewTile ? BohemiaCrewTile.EYE_AT : null }; });
  await ctx.close(); return c;
}

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const PORT = srv.address().port;
  const { chromium } = require('playwright'); const b = await chromium.launch();
  const errs = [];
  try {
    for (const [W, H, tag] of [[390, 844, 'PHONE 390 x 844'], [1366, 768, 'LAPTOP 1366 x 768'], [844, 390, 'ON ITS SIDE 844 x 390']]) {
      console.log('B  THE PIT\'S PICK, ' + tag);
      const crew = await crewCell(b, PORT, W, H);
      const o = await openPick(b, PORT, W, H, 5, 40); errs.push(...o.errs);
      const k = await readPick(o.p);
      const best = company(5).map((m, i) => ({ m, i })).sort((a, c) => (c.m.level - a.m.level) || (a.i - c.i)).slice(0, 3).map(x => x.m.name);
      const inNow = k ? k.cells.filter(c => c.in).map(c => c.name) : [];
      ok('B1 ' + tag + ': every man of the company is a picker cell, IN holds the card\'s three places with the best three in them', !!k && o.went && !k.oldCards && k.cells.length === 5 && k.places === 3 && inNow.join() === best.join(), k ? inNow.join(', ') + ' in; ' + k.cells.length + ' cells' : 'no pick screen');
      /* RE-AIMED 12/12 BY ROSTER TWO (VAMILY rule 624): the crew screen's man is ONE TILE drawn by slices/bohemia_crew_tile.js (his bare
         face on his eyes, his name in a band, one mark), its box the screen's own (the crew screen's is a cell of its nine-place grid, rule
         624(e)); so the picker's cell is the SAME TILE: the tile's own face (the crop on the eyes, the helmet off), the face as wide as its
         box, the name in the crew's family, never two marks */
      const same = k && k.cells.length && crew.tile && k.cells.every(c => c.tile && c.crop && c.helmet === 'off' && c.face && Math.abs(c.face.w - (c.box.w - 2)) <= 1.5 && c.font && c.font[0] === crew.font[0] && c.marks <= 1);
      ok('B2 ' + tag + ': the cell is the crew screen\'s tile (the same face on the eyes, the helmet off, filling its box, the name\'s family, one mark at most)', !!same, k && k.cells[0] ? 'picker ' + Math.round(k.cells[0].box.w) + 'x' + Math.round(k.cells[0].box.h) + ' tile ' + k.cells[0].tile + ' crop ' + k.cells[0].crop + ' face ' + Math.round(k.cells[0].face.w) + ' ' + k.cells[0].font.join(' ') + ' | crew ' + Math.round(crew.w) + 'x' + Math.round(crew.h) + ' tile ' + crew.tile + ' ' + crew.font.join(' ') : 'none');
      ok('B3 ' + tag + ': the pit\'s pick says nothing about accessories (no rule line, no word of it) and no man carries a mark (rule 660)', !!k && k.rules === 0 && !/accessor|collar|belt|\bdogs?\b/i.test(k.text || '') && k.cells.every(c => !c.mark), k ? (k.rule || '(no rule line)') + ' | marked: ' + k.cells.filter(c => c.mark).map(c => c.name).join(' ') : '');
      /* B4: the taps, by a real finger or mouse on the cells */
      let t4 = false, w4 = '';
      if (k) {
        const tapName = async n => { const r = await o.p.evaluate(n => { const c = [...document.querySelectorAll('#ar-pick .cell.full[data-pick]')].find(x => x.dataset.pick === n); const q = c.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }, n); if (W < 700) await o.p.touchscreen.tap(r.x, r.y); else await o.p.mouse.click(r.x, r.y); await o.p.waitForTimeout(250); return readPick(o.p); };
        const outMan = k.cells.find(c => !c.in).name, mid = inNow[1];
        const a1 = await tapName(mid);   /* IN -> OUT, his place empty */
        const a1in = a1.cells.filter(c => c.in).map(c => c.name);
        const a2 = await tapName(outMan);   /* OUT -> the empty place */
        const a2in = a2.cells.filter(c => c.in).map(c => c.name);
        const a3 = await tapName(mid);   /* full: OUT -> the last place */
        const a3in = a3.cells.filter(c => c.in).map(c => c.name);
        const caps = a3.btns.length === 2 && a3.btns.every(x => x.act && x.t === x.t.toUpperCase()) && a3.btns[0].t === 'BACK' && /^FIGHT WITH 3$/.test(a3.btns[1].t) && /^3 OF 3$/.test(a3.count.trim());
        const fightOff = await (async () => { for (const n of a3in) await tapName(n); const z = await readPick(o.p); const dis = await o.p.evaluate(() => document.querySelector('#ar-pick .mp-fight').disabled); return dis && /PICK SOMEBODY/.test(z.btns[1].t) && z.empties === 3; })();
        t4 = a1in.length === 2 && a1.empties === 1 && a1.btns[1].t === 'FIGHT WITH 2' && a2in.join() === [inNow[0], outMan, inNow[2]].join() && a3in.join() === [inNow[0], outMan, mid].join() && caps && fightOff;
        w4 = 'out ' + mid + ': ' + a1in.join('/') + '; in ' + outMan + ': ' + a2in.join('/') + '; full, in ' + mid + ': ' + a3in.join('/') + '; buttons ' + a3.btns.map(x => x.t).join(' | ') + '; ' + a3.count;
      }
      ok('B4 ' + tag + ': a tap moves a man IN or OUT (his place kept, else the last place), FIGHT WITH n follows, the sheet\'s own buttons in capitals', t4, w4);
      await o.ctx.close();
      /* B5: five in a tournament, and twelve men, without a scroll */
      const fit = [];
      for (const [n, day] of [[5, 43], [12, 40]]) { const q = await openPick(b, PORT, W, H, n, day); errs.push(...q.errs); const z = await readPick(q.p);
        const seen = !!z && z.btns.length === 2 && z.btns.concat(z.cells.map(c => ({ box: c.box }))).every(x => x.box.t >= z.sheet.t - 0.5 && x.box.b <= Math.min(z.sheet.b, z.H) + 0.5);   /* every man and both buttons whole on the sheet, on the glass */
        fit.push({ n, day, ok: !!z && q.went && seen && z.scroll[0] <= z.scroll[1] + 1 && z.sheet.t >= -0.5 && z.sheet.b <= z.H + 0.5 && z.cells.length === n, s: z ? n + ' men ' + z.scroll.join('/') + ' places ' + z.places : n + ' men: no pick' }); await q.ctx.close(); }
      ok('B5 ' + tag + ': five (a tournament) and a company of twelve fit without a scroll, on the glass', fit.every(f => f.ok), fit.map(f => f.s).join('; '));
    }
    if (oldArena) {
      console.log('P  PLANTED: the old pick (' + OLD_SHA + ') served in place of the new');
      PLANT = true;
      const o = await openPick(b, PORT, 390, 844, 5, 40); const k = await readPick(o.p);
      const oldShows = await o.p.evaluate(() => !!document.querySelector('#ar-pick .ar-man') && /accessory/.test(document.getElementById('ar-pick').textContent));
      ok('P1 the old cards are caught: B1 (no picker cells) and B3 (a mark of the accessory on every man) would go red', oldShows && (!k || k.cells.length === 0), oldShows ? 'the old .ar-man cards with their red X found' : 'the planted file did not draw');
      await o.ctx.close(); PLANT = false;
    } else ok('P1 the planted old pick could be read from git (' + OLD_SHA + ')', false, 'git show failed');
  } catch (e) { errs.push(String(e).slice(0, 200)); }
  ok('Z nothing threw', errs.length === 0, errs.slice(0, 2).join(' | '));
  await b.close(); srv.close();
  console.log('ONE WAY TO PICK YOUR MEN: ' + pass + ' ok, ' + fail + ' failed' + (owed.length ? ', ' + owed.length + ' OWED (named above)' : ''));
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
