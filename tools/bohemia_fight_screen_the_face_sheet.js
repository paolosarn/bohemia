#!/usr/bin/env node
/* ============================================================================
   FIGHT SCREEN 15: THE SHEET OF FACES (12/12/26; VAMILY rule 605(l); Paolo 12/12 on 12/12d's face: 'This is not finished bro, I don't
   need to see the emoticon green, the face, the mouth and eyes tell the emotion, it's NOT DONE').
   RE-AIMED 12/12 by FIGHT SCREEN 16 (rule 605(m), THE FACE IS THE BARS: 'just fill the square circle of this emoticon guy with only the 3
   colors for my team and the 2 colors for the other team'): three levels now, FULL, HALF and NEARLY EMPTY (every band a different
   amount), and his screenshot of 12/12p beside it.
   node tools/bohemia_fight_screen_the_face_sheet.js <out.png> [--page <a fight page to serve>] [--his <his screenshot>]
   The fight page itself on his phone (390 x 844 at 3x, then 844 x 390), the still camera's own frame, nothing staged but the men's
   nerve and bars: six of his and six of theirs, one each at CONFIDENT, STEADY, WAVERING, BREAKING, FLEEING and no nerve (a machine's:
   immune to morale), FULL (every band full), HALF (every band part gone, a different amount each) and NEARLY EMPTY; every face cut off the
   glass at the glass's own pixels (one face pixel = one point = three device pixels), on the ground he would see it on, and laid out
   in one sheet: the states down, his and theirs, full, half and nearly empty, upright and sideways across; each face pixel for pixel as
   his phone draws it and twice that; his screenshot of 12/12p beside it. Writes <out.png> and <out>.json (what every face was drawn as).
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.join(__dirname, '..');
const argv = process.argv.slice(2), flag = (k) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : null; };
const OUT = argv[0] && argv[0][0] !== '-' ? argv[0] : path.join(os.tmpdir(), 'face_sheet.png');
const PAGE = flag('--page'), HIS = flag('--his') || path.join(ROOT, 'records/paolo_screens/BOHEMIA_PAOLO_THE_FACE_IS_THE_BARS_12_12_26.jpg');
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const { chromium } = require('playwright');
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), a.join(' '));
const serve = PAGE ? { '/slices/BOHEMIA_FIGHT.html': PAGE } : {};
const STATES = ['Confident', 'Steady', 'Wavering', 'Breaking', 'Fleeing', 'None'];
const g = (main, off, body, head) => ({ main, off, body: body || null, head: head || null, bag: [], belt: null });
const SIX = ['YOU', 'DESI', 'RAUL', 'LUPE', 'CHUY', 'TEO'].map((n, i) => ({ background: 'sellsword', name: n, main: i === 0,
  gear: g(['longsword', 'fighting_axe', 'hatchet', 'winged_mace', 'militia_spear', 'boar_spear'][i], i % 2 ? 'buckler' : null, 'riot_gear_jacket', 'football_helmet') }));
/* one pass: every man's nerve and bars set, a frame let go, every face's box read and cut off the glass */
async function pass(d, hurt, way) {
  await d.page.evaluate((hurt) => { const LV = hurt === 'low' ? { HP: [.08, .05, .1, .04, .07, .06], AR: [.05, 0, .08, .03, 0, .06], FT: [.96, .9, 1, .94, .97, .92] }
      : { HP: [.75, .4, .6, .3, .5, .65], AR: [.35, .8, .5, .25, .6, .45], FT: [.3, .55, .45, .7, .4, .6] }, HP = LV.HP, AR = LV.AR, FT = LV.FT;
    ['you', 'them'].forEach(side => FIGHT.S.units.filter(v => v.side === side && FIGHT.onField(v) && !v.staff && !v.dog).slice(0, 6).forEach((v, i) => {
      const st = ['Confident', 'Steady', 'Wavering', 'Breaking', 'Fleeing', 'None'][i];
      v.hp = hurt ? Math.max(1, Math.round(v.hpMax * HP[i])) : v.hpMax; v.armB = hurt ? Math.round(v.armBMax * AR[i]) : v.armBMax; v.armH = hurt ? Math.round(v.armHMax * AR[i]) : v.armHMax;
      if (FIGHT.fatMax(v) > 0) v.fat = hurt ? Math.round(FIGHT.fatMax(v) * FT[i]) : 0; v._windC = null;
      if (v.__imm === undefined) v.__imm = v.immune || null;
      if (st === 'None') v.immune = (v.__imm || []).concat(['Morale']); else { v.immune = v.__imm; v.morale = st; }
      v._nerveShown = v.morale; v._nerveAt = 0; v.__sheet = st; })); UI.pend = null; }, hurt);
  await d.page.waitForTimeout(900);
  /* the frame of the beat the eyes rest on (the first picture), so the sheet shows each state's own face */
  await d.page.waitForFunction(() => beatPh(performance.now()) < .3, null, { timeout: 5000 }).catch(() => {});
  const boxes = await d.page.evaluate(() => { const now = performance.now(); return FIGHT.S.units.filter(v => v.__sheet && v._faceBox && now - v._faceBox.at < 200).map(v => {
    const B = v._faceBox; return { side: v.side, st: v.__sheet, face: B.face, fr: B.fr, x: B.x, y: B.y, w: B.w, h: B.h, k: B.k, fill: B.fill, bars: B.bars.map(b => b.kind + ' ' + Math.round(b.want * 100) + '%') }; }); });
  const out = [];
  for (const b of boxes) { const pad = 5, clip = { x: Math.max(0, b.x - pad), y: Math.max(0, b.y - pad), width: b.w + pad * 2, height: b.h + pad * 2 };
    const buf = await d.page.screenshot({ clip }); out.push(Object.assign({}, b, { way, hurt, png: buf.toString('base64'), cw: clip.width, ch: clip.height })); }
  return out;
}
(async () => {
  const faces = [], views = {};
  for (const way of ['phone_portrait', 'phone_landscape']) {
    const o = { seed: 13, kind: 'desert', company: SIX, cap: 13, formation: null, party: { count: 6, days: 3, difficulty: 1, faction: 'brigands' }, teach: false, deploy: false, auto: false, speed: 1 };
    const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: way, serve, arm: "try{localStorage.clear()}catch(e){}window.FIGHT_OPTS=" + JSON.stringify(o) + ';' });
    const errs = []; d.page.on('pageerror', e => errs.push(String(e && e.message || e)));
    await d.page.waitForFunction(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board && FIGHT.S && FIGHT.S.round, null, { timeout: 90000 });
    for (let i = 0; i < 160; i++) { if (await d.page.evaluate(() => { const u = FIGHT.current(); return !!u && crewControlled(u) && !UI.anim.length && !FIGHT.S.over; })) break; await d.page.waitForTimeout(250); }
    views[way] = await d.page.evaluate(() => ({ w: innerWidth, h: innerHeight, dpr: DPR, manH: Math.round(manH() * 10) / 10 }));
    for (const hurt of [false, 'half', 'low']) { faces.push.apply(faces, await pass(d, hurt, way)); await d.page.screenshot({ path: OUT.replace(/\.png$/, '') + '_' + way + '_' + (hurt || 'full') + '.png' }); }   /* the whole board at each level */
    views[way].errs = errs; log(way, faces.filter(f => f.way === way).length, 'faces', errs.length, 'errors'); await d.close();
  }
  /* the sheet: laid out in a page of its own, every face pixel for pixel as his phone draws it and twice that */
  const his = fs.existsSync(HIS) ? fs.readFileSync(HIS).toString('base64') : null;
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1800, height: 1400 }, deviceScaleFactor: 1 });
  await p.setContent('<!doctype html><html><body style="margin:0;background:#15120f"><canvas id="c"></canvas></body></html>');
  const size = await p.evaluate(async ({ faces, his, STATES, views }) => {
    const load = (b64, t) => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = 'data:image/' + (t || 'png') + ';base64,' + b64; });
    const cols = []; ['phone_portrait', 'phone_landscape'].forEach(way => ['you', 'them'].forEach(side => [false, 'half', 'low'].forEach(hurt => cols.push({ way, hurt, side }))));
    const cellW = 316, cellH = 250, left = 560, top = 160, c = document.getElementById('c'), x = c.getContext('2d');
    c.width = left + cols.length * cellW + 20; c.height = top + STATES.length * cellH + 40;
    x.fillStyle = '#15120f'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingEnabled = false;
    x.fillStyle = '#e9e2cf'; x.font = 'bold 30px monospace'; x.fillText('THE FACE IS THE BARS (BUILD 12/12, FIGHT SCREEN 16): EVERY STATE, BOTH SIDES, FULL, HALF AND NEARLY EMPTY, ON HIS PHONE', 20, 42);
    x.font = '18px monospace'; x.fillStyle = '#b9b1a0'; x.fillText('each face cut off the fight page at the glass\'s own pixels: left pixel for pixel as his 3x phone draws it, right twice that. the whole face is his bands (his: stamina blue, armour brass, health red; theirs: armour, health); the lost part goes dark; the mood is the eyes and the mouth.', 20, 72);
    if (his) { const im = await load(his, 'jpeg'); x.fillStyle = '#e9e2cf'; x.font = 'bold 20px monospace'; x.fillText('HIS SCREENSHOT OF 12/12p', 20, top + 10);
      x.fillText('"FILL IT WITH ONLY THE COLORS"', 20, top + 34); const s = Math.min(300 / im.width, 400 / im.height); x.drawImage(im, 20, top + 50, im.width * s, im.height * s); }
    cols.forEach((col, i) => { const X = left + i * cellW; x.fillStyle = col.side === 'you' ? '#c9d6a8' : '#e0a08a'; x.font = 'bold 17px monospace';
      x.fillText((col.side === 'you' ? 'HIS ' : 'THEIRS ') + (col.hurt === 'low' ? 'NEARLY EMPTY' : col.hurt ? 'HALF' : 'FULL'), X + 8, top - 34); x.fillStyle = '#8f897b'; x.font = '15px monospace'; x.fillText(col.way === 'phone_portrait' ? 'phone upright' : 'phone sideways', X + 8, top - 10); });
    for (let r = 0; r < STATES.length; r++) { const Y = top + r * cellH; x.fillStyle = '#e9e2cf'; x.font = 'bold 20px monospace'; x.fillText(STATES[r] === 'None' ? 'NO NERVE' : STATES[r].toUpperCase(), left - 200, Y + 60);
      x.strokeStyle = '#2a241d'; x.beginPath(); x.moveTo(left - 210, Y + cellH - 6); x.lineTo(c.width - 10, Y + cellH - 6); x.stroke();
      for (let i = 0; i < cols.length; i++) { const col = cols[i], f = faces.filter(q => q.way === col.way && q.hurt === col.hurt && q.side === col.side && q.st === STATES[r])[0]; if (!f) continue;
        const im = await load(f.png), X = left + i * cellW; x.drawImage(im, X + 4, Y + 4); x.drawImage(im, X + 4 + im.width + 8, Y + 4, im.width * 2, im.height * 2);
        x.fillStyle = '#8f897b'; x.font = '12px monospace'; x.fillText(f.face + (f.fr ? ' (beat)' : ''), X + 8, Y + cellH - 14); } }
    return { w: c.width, h: c.height };
  }, { faces, his, STATES, views });
  await p.setViewportSize({ width: size.w, height: size.h });
  await p.screenshot({ path: OUT, clip: { x: 0, y: 0, width: size.w, height: size.h } });
  await b.close();
  fs.writeFileSync(OUT.replace(/\.png$/, '') + '.json', JSON.stringify({ views, faces: faces.map(f => { const o = Object.assign({}, f); delete o.png; return o; }) }, null, 1));
  log('sheet', OUT, size.w + 'x' + size.h, faces.length, 'faces');
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
