/* THE CREW SCREEN SHOWS FACES (ROSTER TWO, VAMILY rule 624 (a) to (e), Paolo 12/12, LOCKED; ask rows 1098, 1101).
   PAOLO 12/12, two screenshots of the crew screen's FRONT/BACK line-up: 'Do you see how ugly and cluttered and fucking tight and ugly
   even my own crew's screen is selecting my characters? I don't know if I want to see their helmets anymore... it's like the top of
   their helmets for some of the portraits, but not their full face.' And: 'why do the slots that the characters can go into when I'm
   in my formation, why do they change size? Why do they get smaller and bigger? Why isn't it just fucking clean and static, bro?'

   The crew screen opened the way the game opens it (tools/bohemia_ui_company_screen_count.js openCrew, through
   engine/bohemia_crew_door.js), with his screenshot's company (tools/bohemia_roster_two_shots.js open10: ten men, helmets on seven,
   two struck down with days left, one with a level waiting), on his phone upright (390 x 844), a small phone (360 x 740) and the
   phone on its side (844 x 390):
   (1) THE FACE ON THE EYES: where the eyes sit on every portrait is read here from PORTRAIT's own rendered eye frames (the '_look_l'
       patch of records/target/portrait/wounds/<look>.json), NOT from the page; every tile on the glass carries its crop, and the
       eyes land inside the band [0.34, 0.50] of the face box, the same line for every man (spread under 0.02). Every measured
       portrait in the table lands there too. Each tile's eye line holds a face (opaque pixels at the eyes), and the canvas is the
       BARE portrait through that crop (a man wearing a helmet included: the helmet is off in the tile).
   (2) ONE MARK AT MOST: no tile in FRONT, BACK, KEPT or LAID UP draws more than one of the marks (the days, the plus, the mood face,
       the knockdown beads); the wounded man shows his days, the man with a level waiting his plus, the rest none.
   (3) STATIC SLOTS: every slot in FRONT and BACK is the same box, filled or empty (within 0.15 px); a real drag (the screen's own
       pointer path) moves a man into an empty place, and every slot's box is unchanged after (within 0.15 px).
   (4) ROOM: every tile at least 36 x 36 px on his phone (390 wide; 33 x 33 on a 360 phone, nine across), the face as wide as its tile, the name inside it, never
       wider than the glass.
   (5) Nothing thrown.  Planted defects (--plant): the empty places content-sized again, a second mark on a tile, a crop that shows
       only the top of the head, the old talk over the tile: each must turn a leg red.
   Run: node gates/the_crew_screen_shows_faces_gate.js [--plant] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname);
const T = require(path.join(ROOT, 'tools', 'bohemia_ui_company_screen_count.js'));
const S2 = require(path.join(ROOT, 'tools', 'bohemia_roster_two_shots.js'));
const PORT = 8963;
const PLANT = process.argv.includes('--plant');
const BAND = [0.34, 0.50];
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); return g; };

/* THE EYES, from PORTRAIT's atlases, independently of the page */
function atlasEyes() {
  const dir = path.join(ROOT, 'records/target/portrait/wounds'), out = {};
  for (const f of fs.readdirSync(dir)) { if (!/\.json$/.test(f) || /^BOHEMIA_/.test(f)) continue;
    const j = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')), r = (j.rows || {})._look_l || (j.rows || {})._blink; if (!r) continue;
    const a = r.rest['128'].add; out[j.look] = { x: a[4] + a[2] / 2, y: a[5] + a[3] / 2, w: a[2] }; }
  return out;
}
const EYES = atlasEyes();
const eyeAt = (look, crop) => { const e = EYES[look === 'main' ? 'you' : look]; if (!e) return null; return { y: (e.y - crop[1]) / crop[2], x: (e.x - crop[0]) / crop[2] }; };

/* the page's read: every tile, its crop, its marks, its box; the bare portrait through the crop compared to the canvas */
const READ = async () => {
  const rows = ['front', 'back', 'kept', 'hurt'], out = [];
  if (window.BohemiaWoundFaces && BohemiaWoundFaces.still) BohemiaWoundFaces.still(true);
  const load = u => new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = u; });
  for (const row of rows) for (const c of document.querySelectorAll('#' + row + ' > .cell')) {
    const b = c.getBoundingClientRect(), cv = c.querySelector('canvas.head'), nm = c.querySelector(':scope > b');
    const marks = c.querySelectorAll(':scope > i.days, :scope > i.up, :scope > i.mk, :scope > img.mood, :scope .injtag').length;
    const o = { row, full: c.classList.contains('full'), box: [b.x, b.y, b.width, b.height], marks, mark: c.dataset.mark || null };
    if (cv) {
      const m = BohemiaRosterScreen.state.crew[+c.dataset.man], cb = cv.getBoundingClientRect(), nb = nm && nm.getBoundingClientRect();
      o.look = cv.dataset.look; o.face = cv.dataset.face; o.helmet = cv.dataset.helmet || null; o.crop = (cv.dataset.crop || '').split(',').map(Number);
      o.cw = cb.width; o.name = nm ? nm.textContent : ''; o.nameIn = !!nb && nb.left >= b.left - 0.5 && nb.right <= b.right + 0.5 && nb.bottom <= b.bottom + 0.5;
      o.wearing = !!(m && m.gear && m.gear.head); o.hurt = !!(m && m.hurt && m.hurt.days > 0); o.waits = !!(m && ((m.rolls && m.rolls.length) || m.points > 0));
      const n = cv.width, d = cv.getContext('2d').getImageData(0, 0, n, n).data;
      o.d = d;
      if (o.face === 'fresh' && window.BohemiaCrewFaces && window.BohemiaCrewTile && o.crop.length === 3) {
        const im = await load(BohemiaCrewFaces.src(o.look, 'rest', 128));
        if (im) { const t = document.createElement('canvas'); t.width = t.height = n; const x = t.getContext('2d'); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
          BohemiaCrewTile.paintCrop(x, im, { x: o.crop[0], y: o.crop[1], s: o.crop[2] }, n);
          const e = x.getImageData(0, 0, n, n).data; let bad = 0; for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - e[i]) > 6 || Math.abs(d[i + 1] - e[i + 1]) > 6 || Math.abs(d[i + 2] - e[i + 2]) > 6 || Math.abs(d[i + 3] - e[i + 3]) > 6) bad++;
          o.bare = bad / (n * n); }
      }
      o.n = n;
    }
    out.push(o);
  }
  return out.map(o => { const r = Object.assign({}, o); delete r.d; if (o.d && o.crop && o.crop.length === 3) r.dpx = Array.from(o.d.filter((_, i) => i % 4 === 3)); return r; });
};

async function profile(browser, tag, prof, legs) {
  const ctx = await browser.newContext(prof), page = await ctx.newPage(); const errs = [];
  page.on('pageerror', e => errs.push(String(e.message || e)));
  console.log('\n' + tag + ' (' + prof.viewport.width + ' x ' + prof.viewport.height + ')');
  try {
    const fr = await S2.open10(page, PORT);
    if (PLANT) await fr.evaluate(() => {
      const st = document.createElement('style'); st.textContent = '#front>.cell:not(.full),#back>.cell:not(.full){aspect-ratio:auto!important;height:30px!important}'; document.head.appendChild(st);   /* plant 1 */
      const t = document.querySelector('#front > .cell.full[data-mark]') || document.querySelector('#front > .cell.full'); if (t) { const i = document.createElement('i'); i.className = 'up'; i.textContent = '+'; t.appendChild(i); }   /* plant 2 */
      const cv = document.querySelector('#back > .cell.full canvas.head'); if (cv) { const c = cv.dataset.crop.split(',').map(Number); c[1] += 40; cv.dataset.crop = c.join(','); }   /* plant 3 */
      if (window.BohemiaCrewTile) BohemiaCrewTile.talk = (c, l, line) => BohemiaCrewFaces.talk(c, l, line);   /* plant 4: the old talk, the whole portrait and his helmet over the tile */
    });
    await page.waitForTimeout(400);
    const tiles = await fr.evaluate(READ);
    const men = tiles.filter(t => t.look != null), line = tiles.filter(t => t.row === 'front' || t.row === 'back');
    ok(tag + ': ten men on the line, each a tile with his face', men.length >= 10 && men.every(t => t.face === 'fresh'), men.length + ' tiles, ' + men.filter(t => t.face === 'fresh').length + ' fresh');
    /* (1) the eyes */
    const at = men.map(t => ({ look: t.look, e: eyeAt(t.look, t.crop) })), measured = at.filter(a => a.e);
    const ys = measured.map(a => a.e.y), spread = ys.length ? Math.max(...ys) - Math.min(...ys) : 1;
    ok(tag + ': every measured face has its eyes inside the band ' + BAND.join(' to ') + ' of its tile', measured.length >= 8 && measured.every(a => a.e.y >= BAND[0] && a.e.y <= BAND[1] && a.e.x > 0.3 && a.e.x < 0.7),
      measured.map(a => a.look.replace(/^(person_|cast_|faction_)/, '') + ' ' + a.e.y.toFixed(2)).join(', '));
    ok(tag + ': the same eye line for every man (spread under 0.02)', spread < 0.02, spread.toFixed(3));
    const lit = men.filter(t => { const e = eyeAt(t.look, t.crop); if (!e || !t.dpx) return true; const n = t.n, y = Math.round(e.y * n), x = Math.round(e.x * n); return t.dpx[y * n + x] > 200; });
    ok(tag + ': a face is drawn at every tile\'s eye line', lit.length === men.length, lit.length + ' / ' + men.length);
    const bare = men.filter(t => t.helmet === 'off' && t.bare != null && t.bare < 0.03);
    ok(tag + ': every tile is the bare portrait through its crop, the helmet off (' + men.filter(t => t.wearing).length + ' wear one)', bare.length === men.length,
      men.filter(t => !(t.bare < 0.03)).map(t => t.name + ' ' + (t.bare == null ? '-' : (t.bare * 100).toFixed(1) + '%')).join(', ') || 'all bare');
    /* (1b) he talks on his tile: the picked man's line through the tile's own crop, bare-headed; when it ends the tile is the bare
       crop again (the old talk repainted the whole portrait with his helmet over the tile) */
    const talk = await fr.evaluate(async () => {
      const c = document.querySelector('#front > .cell.full canvas.head'); if (!c || !window.BohemiaCrewTile) return { ok: false, why: 'no tile' };
      const look = c.dataset.look, cr = c.dataset.crop.split(',').map(Number), n = c.width;
      const said = BohemiaCrewTile.talk(c, look, 'Oye, vamos.');
      for (let i = 0; i < 60 && c.dataset.said !== '1'; i++) await new Promise(r => setTimeout(r, 100));
      const im = await new Promise(r => { const q = new Image(); q.onload = () => r(q); q.onerror = () => r(null); q.src = BohemiaCrewFaces.src(look, 'rest', 128); });
      const t = document.createElement('canvas'); t.width = t.height = n; const x = t.getContext('2d'); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
      BohemiaCrewTile.paintCrop(x, im, { x: cr[0], y: cr[1], s: cr[2] }, n);
      const d = c.getContext('2d').getImageData(0, 0, n, n).data, e = x.getImageData(0, 0, n, n).data; let bad = 0;
      for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - e[i]) > 6 || Math.abs(d[i + 1] - e[i + 1]) > 6 || Math.abs(d[i + 2] - e[i + 2]) > 6 || Math.abs(d[i + 3] - e[i + 3]) > 6) bad++;
      const src = [...document.scripts].map(s => s.textContent).join('\n');
      return { said, done: c.dataset.said === '1', bad: bad / (n * n), viaTile: /BohemiaCrewTile\.talk\(c, m\.look, S\.line\)/.test(src) };
    });
    ok(tag + ': he talks on his tile through its crop, and after his line it is his bare face again (the screen talks through the tile)', talk.said && talk.done && talk.bad < 0.03 && talk.viaTile,
      'said ' + talk.done + ', ' + ((talk.bad || 0) * 100).toFixed(1) + '% off the bare crop, the screen uses the tile\'s talk ' + talk.viaTile);
    /* (2) one mark */
    const two = tiles.filter(t => t.marks > 1);
    ok(tag + ': no tile draws more than one mark', two.length === 0, two.map(t => t.name + ' ' + t.marks).join(', ') || 'max ' + Math.max(0, ...tiles.map(t => t.marks)));
    ok(tag + ': the wounded show their days, a level waiting its plus, the rest no mark', men.every(t => t.hurt ? t.mark === 'days' : t.waits ? t.mark === 'up' : t.marks === 0),
      men.filter(t => t.marks).map(t => t.name + ':' + t.mark).join(' '));
    /* (3) static */
    const key = b => b[2].toFixed(2) + 'x' + b[3].toFixed(2), w0 = line[0].box[2], h0 = line[0].box[3];
    const same = line.every(t => Math.abs(t.box[2] - w0) <= 0.15 && Math.abs(t.box[3] - h0) <= 0.15);
    ok(tag + ': every slot in FRONT and BACK is the same box, filled or empty', line.length === 18 && same, line.length + ' slots, sizes ' + [...new Set(line.map(t => key(t.box)))].join(' '));
    const before = line.map(t => t.box);
    const drag = await fr.evaluate(() => { const S = BohemiaRosterScreen.state, fi = S.front.findIndex(v => v != null), bi = S.back.findIndex(v => v == null);
      const a = document.querySelector('#front > .cell[data-drop="front:' + fi + '"]').getBoundingClientRect(), b = document.querySelector('#back > .cell[data-drop="back:' + bi + '"]').getBoundingClientRect();
      return { fi, bi, man: S.front[fi], a: [a.x + a.width / 2, a.y + a.height / 2], b: [b.x + b.width / 2, b.y + b.height / 2] }; });
    const off = await page.evaluate(() => { const f = document.querySelector('iframe'); if (!f) return [0, 0]; const r = f.getBoundingClientRect(); return [r.x, r.y]; });
    await page.mouse.move(drag.a[0] + off[0], drag.a[1] + off[1]); await page.mouse.down();
    for (let k = 1; k <= 8; k++) await page.mouse.move(drag.a[0] + off[0] + (drag.b[0] - drag.a[0]) * k / 8, drag.a[1] + off[1] + (drag.b[1] - drag.a[1]) * k / 8);
    await page.mouse.up(); await page.waitForTimeout(500);
    const moved = await fr.evaluate(d => BohemiaRosterScreen.state.back[d.bi] === d.man && BohemiaRosterScreen.state.front[d.fi] !== d.man, drag);
    ok(tag + ': a real drag moves a man from FRONT into an empty place in BACK', moved);
    const after = (await fr.evaluate(READ)).filter(t => t.row === 'front' || t.row === 'back').map(t => t.box);
    const still = after.length === before.length && after.every((b, i) => b.every((v, k) => Math.abs(v - before[i][k]) <= 0.15));
    ok(tag + ': every slot\'s box is unchanged after the move (place and size)', still, still ? 'none moved' : after.map((b, i) => b.map((v, k) => Math.abs(v - before[i][k]).toFixed(1)).join('/')).filter(s => !/^(0\.0\/)*0\.0$/.test(s)).slice(0, 3).join(' '));
    /* (4) room */
    const vw = prof.viewport.width, MINW = vw >= 390 ? 36 : 33;   /* his phone is 390 wide: 36 there; a 360 phone holds nine across at 33 */
    ok(tag + ': every tile at least ' + MINW + ' x ' + MINW + ' px, the face as wide as its tile, the name inside it, nothing past the glass',
      line.every(t => t.box[2] >= MINW && t.box[3] >= MINW - 0.5 && t.box[0] >= -0.5 && t.box[0] + t.box[2] <= vw + 0.5) && men.every(t => Math.abs(t.cw - (t.box[2] - 2)) <= 1.5 && t.nameIn),
      Math.round(w0) + ' x ' + Math.round(h0));
    ok(tag + ': nothing thrown', errs.length === 0, errs.slice(0, 2).join(' | '));
  } catch (e) { ok(tag + ': the screen opened and was read', false, String(e && e.message || e).slice(0, 200)); }
  await ctx.close();
}

(async () => {
  console.log('THE CREW SCREEN SHOWS FACES (rule 624)' + (PLANT ? ' -- PLANTED' : ''));
  /* every measured portrait in the table lands in the band (the crop's own arithmetic, the eyes from the atlases) */
  global.window = {}; require(path.join(ROOT, 'slices', 'bohemia_crew_tile_eyes.js')); require(path.join(ROOT, 'slices', 'bohemia_crew_tile.js'));
  const CT = global.window.BohemiaCrewTile, bad = [];
  for (const look in EYES) { const c = CT.crop(look), e = eyeAt(look, [c.x, c.y, c.s]); if (!(e.y >= BAND[0] && e.y <= BAND[1])) bad.push(look + ' ' + e.y.toFixed(2)); }
  ok('every one of the ' + Object.keys(EYES).length + ' measured portraits frames its eyes inside the band', Object.keys(EYES).length >= 170 && bad.length === 0, bad.slice(0, 4).join(', ') || 'eye line at ' + CT.EYE_AT);
  const est = (global.window.BOHEMIA_CREW_TILE_EYES.est || []).length;
  console.log('  (' + est + ' portraits have no rendered eye frame and take their group\'s median: named in slices/bohemia_crew_tile_eyes.js est)');
  const { chromium } = require('playwright');
  const srv = await T.serve(PORT), browser = await chromium.launch();
  try {
    await profile(browser, 'his phone upright', S2.PROFILES.up);
    if (!PLANT) { await profile(browser, 'a small phone', S2.PROFILES.small); await profile(browser, 'his phone on its side', S2.PROFILES.side); }
  } finally { await browser.close(); srv.close(); }
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  if (PLANT) { console.log(fail >= 4 ? 'PLANTED: the defects turned legs red, as they must' : 'PLANTED BUT GREEN: the gate is blind'); process.exit(fail >= 4 ? 0 : 1); }
  process.exit(fail ? 1 : 0);
})();
