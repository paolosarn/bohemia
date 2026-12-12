#!/usr/bin/env node
/* ============================================================================
   FIGHT SCREEN 14: THE FACE (12/12/26; VAMILY rule 605(h)(i)(k), Paolo 12/12, right after 12/11e's big face was reverted: 'have there
   be 2-3 rows of the data colors in there and have the mouth even inside of those colors doing the mouth things. Remove all the
   numbers and wavering bullshit ui text that's flooding the whole battle too i hate it. The faces will show, no one gives a fuck
   about the numbers fr.' Then: 'during combat I don't even wanna see anything other than the proper emoticon face with the three
   bars in them looking fun, unique, no game has had UI like this ever before.')
   node tools/bohemia_fight_screen_the_face.js <staged|auto|beasts> <phone|side|laptop> <out> [--page <a fight page to serve>] [--tag <name>]
     staged  the fight page, six of his (YOU with the guard dog on his belt, let go) against six brigands at the still camera's own
             frame (rule 588): both sides hurt and tired (every man's health, armour and wind a different amount, the nerve across
             every state); every man's face read off the page and off the glass; a still of the board and a close crop of four
             faces; then a real blow from his man (the damage tick, and whatever words or numbers the blow puts over the board);
             then a man of his breaks (the face's pop, the scream)
     auto    the same fight on AUTO for up to 9 rounds: every quarter second, every word or number standing over the board
             (the page's tags and anything the canvas writes), counted
     beasts  the same against the beasts, then the machines (no nerve: the face with no mouth)
   FACE_PLANT=1: the face served with its bars outside it (drawn under the face), so the gate can see itself fail.
   WORDS_PLANT=1: the old landed-number tag served back over the board, so the words leg can see itself fail.
   MOOD_PLANT=1 (FIGHT SCREEN 15, rule 605(l)): three faults at once, each for its own leg: the bone coloured by the nerve (the old
   green), every state given the Steady face, the bone line between the rows gone.
   Writes <out>/face.json and <out>/*.png.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.join(__dirname, '..');
const argv = process.argv.slice(2), flag = (k) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : null; };
const PART = argv[0] || 'staged', WAYS = { phone: 'phone_portrait', side: 'phone_landscape', laptop: 'laptop' };
const WAY = WAYS[argv[1]] || 'phone_portrait', OUT = argv[2] && argv[2][0] !== '-' ? argv[2] : path.join(os.tmpdir(), 'fight_face');
const PAGE = flag('--page'), TAG = flag('--tag') || '';
fs.mkdirSync(OUT, { recursive: true });
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), a.join(' '));
const serve = {};
let src = fs.readFileSync(PAGE || path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8'), planted = false;
if (process.env.FACE_PLANT) { const a = 'sy0 = r0 + FACE.top * k,';
  if (src.indexOf(a) < 0) throw new Error('FACE_PLANT: the fight no longer carries its line'); src = src.replace(a, 'sy0 = r0 + (FACE.h + 3) * k,'); planted = true; }
if (process.env.MOOD_PLANT) { [['px(a, r, i - a, FACE.skin)', 'px(a, r, i - a, (NERVE_MARK[p[0]] || {}).ink || FACE.skin)'], ['function faceShape(state, n, fr) {', "function faceShape(state, n, fr) { state = state === 'None' ? state : 'Steady';"],
    ['const FACE_ROWS = { 3: [[0, 3], [4, 3], [8, 3]], 2: [[0, 5], [6, 5]] };', 'const FACE_ROWS = { 3: [[0, 4], [4, 4], [8, 3]], 2: [[0, 6], [6, 5]] };']].forEach(q => {
    if (src.indexOf(q[0]) < 0) throw new Error('MOOD_PLANT: the fight no longer carries ' + q[0]); src = src.replace(q[0], q[1]); }); planted = true; }
if (process.env.WORDS_PLANT) { const a = '/* __NO_WORDS_ON_THE_BOARD__ */';
  if (src.indexOf(a) < 0) throw new Error('WORDS_PLANT: the fight no longer carries its line'); src = src.replace(a, 'NO_WORDS.off = true;'); planted = true; }
if (PAGE || planted) { const o = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'faceplant-')), 'BOHEMIA_FIGHT.html'); fs.writeFileSync(o, src); serve['/slices/BOHEMIA_FIGHT.html'] = o; }
const g = (main, off, body, head, belt) => ({ main, off, body: body || null, head: head || null, bag: [], belt: belt || null });
const SIX = ['YOU', 'DESI', 'RAUL', 'LUPE', 'CHUY', 'TEO'].map((n, i) => ({ background: 'sellsword', name: n, main: i === 0,
  gear: g(['longsword', 'fighting_axe', 'hatchet', 'winged_mace', 'militia_spear', 'boar_spear'][i], i % 2 ? 'buckler' : null, 'riot_gear_jacket', 'football_helmet', i === 0 ? 'guard_dog' : null) }));
/* every word or number standing over the board this instant: the page's own tags (fixed boxes outside the top bar, the bottom bar and
   the cards that talk with a face) and what the canvas wrote since the last look (window.__CANVAS_WORDS, counted by the plant below) */
const WORDS = () => {
  const out = [], keep = ['top', 'bot', 'why', 'vet', 'call', 'wipe', 'over', 'load', 'drawer', 'say'];
  const inKept = (el) => { for (let e = el; e; e = e.parentElement) if (e.id && keep.indexOf(e.id) >= 0) return true; return false; };
  document.querySelectorAll('body *').forEach(el => {
    if (inKept(el) || el.children.length) return;
    const t = (el.textContent || '').trim(); if (!t) return;
    const st = getComputedStyle(el); if (st.display === 'none' || st.visibility === 'hidden' || +st.opacity < .05) return;
    for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < .05) return; }
    const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return;
    out.push({ id: el.id || (el.parentElement && el.parentElement.id) || el.className, text: t.slice(0, 40), x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) });
  });
  const cw = window.__CANVAS_WORDS || []; window.__CANVAS_WORDS = [];
  return { dom: out, canvas: cw.slice(0, 20), canvasN: cw.length };
};
/* the canvas's own words, counted on the board's canvas only (#cv): a word drawn there is a word on the board */
const ARM_WORDS = "(function(){var P=CanvasRenderingContext2D.prototype,f=P.fillText,s=P.strokeText;window.__CANVAS_WORDS=[];"
  + "P.fillText=function(t){try{if(this.canvas&&this.canvas.id==='cv')window.__CANVAS_WORDS.push(String(t).slice(0,30))}catch(e){}return f.apply(this,arguments)};"
  + "P.strokeText=function(t){try{if(this.canvas&&this.canvas.id==='cv')window.__CANVAS_WORDS.push(String(t).slice(0,30))}catch(e){}return s.apply(this,arguments)};})();";
/* what every man drawn this frame carries over him, read off the page and off the glass */
const READ = () => {
  const now = performance.now(), px = cx.getImageData(0, 0, cv.width, cv.height).data, wd = cv.width;
  const at = (X, Y) => { X = Math.round(X); Y = Math.round(Y); if (X < 0 || Y < 0 || X >= wd || Y >= cv.height) return null; const i = (Y * wd + X) * 4; return [px[i], px[i + 1], px[i + 2]]; };
  const hex = (h) => { const n = parseInt(String(h).slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const near = (a, b, t) => !!a && !!b && Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) <= (t || 36);
  return FIGHT.S.units.filter(v => FIGHT.onField(v)).map(v => {
    const B = v._faceBox && now - v._faceBox.at < 400 ? v._faceBox : null, bar = !!(v._bar && now - v._bar.at < 400);
    const o = { id: v.id, name: v.name, side: v.side, dog: !!v.dog, morale: v.morale, nerve: typeof nerveFace === 'function' ? !!nerveFace(v) : null, drawnBars: bar, face: null,
      hp: v.hp, hpMax: v.hpMax, arm: v.armB + v.armH, armMax: v.armBMax + v.armHMax, wind: windOf(v) ? { left: windOf(v).left, of: windOf(v).of, winded: windOf(v).winded } : null,
      man: (() => { const h = manH(), X = sx((dx(v) + .5) * UI.tw), feet = sy((dy(v) + .9) * UI.th) - UI.th * riseAt(v.x, v.y); return { x: Math.round(X), head: Math.round(feet - h), feet: Math.round(feet), h: Math.round(h) }; })(),
      old: { bar: bar ? [v._bar.x, v._bar.y] : null, nerve: v._nerve && now - v._nerve.at < 400 ? [v._nerve.x, v._nerve.y, v._nerve.state] : null } };
    if (!B) return o;
    /* every bar: its row and its fill, read off the glass along a row of it the mouth does not cross: where its own colour stops */
    const bars = B.bars.map(b => { const ink = hex(b.ink); let best = null;
      for (let yy = b.yD; yy < b.yD + b.hD; yy++) { let run = 0, lit = 0;
        for (let x = b.xD; x < b.xD + b.wD; x++) { if (near(at(x, yy), ink, 40)) { run = x - b.xD + 1; lit++; } }
        if (!best || lit > best.lit) best = { run, lit, yy }; }
      return { kind: b.kind, x: b.x, y: b.y, w: b.w, h: b.h, fill: b.fill, want: b.want, ink: b.ink, cell: B.cell, seenFill: Math.round((best ? best.run : 0) / DPR * 10) / 10 }; });
    /* the mouth: its cells read off the glass (the ink where the face's rows say a mouth is; a hair left of a cell's middle: at one device
       pixel a face pixel the middle is a pixel's edge and rounds into the next) */
    const S = faceShape(B.face, B.n, B.fr), mouth = S.mouth.map(m => near(at((B.ix + (m[0] + .4) * B.cell) * DPR, (B.iy + (m[1] + .4) * B.cell) * DPR), hex(B.featInk), 40));
    const eyes = S.eyes.map(m => near(at((B.ix + (m[0] + .4) * B.cell) * DPR, (B.iy + (m[1] + .4) * B.cell) * DPR), hex(B.featInk), 40));
    /* FIGHT SCREEN 15 (rule 605(l)): the eyes' whites; the bone at the brow and both cheeks (a face pixel no state draws on); the bone
       line between his rows at both ends (no mouth reaches a face's first or last column) */
    const cellAt = (c, r) => at((B.ix + (c + .4) * B.cell) * DPR, (B.iy + (r + .4) * B.cell) * DPR);
    const whites = (S.whites || []).map(m => near(cellAt(m[0], m[1]), hex(B.whiteInk || '#ffffff'), 40));
    const bone = [[9, 0], [0, 9], [19, 9]].map(q => cellAt(q[0], q[1])), seps = (FACE_ROWS[B.n] || []).slice(1).map(q => FACE.top + q[0] - 1);
    const sepSeen = seps.map(r => [cellAt(0, r), cellAt(FACE.w - 1, r)].filter(p => near(p, hex(FACE.skin), 30)).length);
    o.face = { x: B.x, y: B.y, w: B.w, h: B.h, ix: B.ix, iy: B.iy, face: B.face, n: B.n, cell: B.cell, k: B.k, mouthRows: S.mouth.map(m => m[1]), snap: B.snap, lit: B.lit, bars, mouthSeen: mouth.filter(Boolean).length, mouth: mouth.length,
      eyesSeen: eyes.filter(Boolean).length, eyes: eyes.length, whitesSeen: whites.filter(Boolean).length, whites: whites.length, fr: B.fr, bone, boneOk: bone.filter(p => near(p, hex(FACE.skin), 30)).length, seps: seps.length, sepSeen,
      barInks: B.bars.map(b => b.ink), deadInks: B.bars.map(b => b.fillD < b.wD ? at(b.xD + b.wD - 1, b.yD) : null), skin: B.skin, inGlass: B.x >= 0 && B.y >= 0 && B.x + B.w <= innerWidth && B.y + B.h <= innerHeight,
      overHead: Math.round(((B.head !== undefined ? B.head : o.man.head) - (B.y + B.h)) * 10) / 10, rimPx: bar ? at((v._bar.x + .5) * DPR, (v._bar.y + .5) * DPR) : null };
    return o; });
};
(async () => {
  const W = { part: PART, way: WAY, plant: planted, page: PAGE || 'slices/BOHEMIA_FIGHT.html' };
  if (PART === 'demo') {   /* the real demo, a road fight off the town, his phone on: what he plays (rule 579) */
    const { roadFightOffTheTown } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
    const d = await open({ profile: WAY, serve }), p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e && e.message || e)));
    const f = await roadFightOffTheTown(d), F = { errs, words: [] }; W.fights = [F];
    if (!f) { F.noFight = true; fs.writeFileSync(path.join(OUT, 'face.json'), JSON.stringify(W, null, 1)); await d.close(); log('no fight'); return; }
    await f.evaluate(ARM_WORDS + 'window.__WORDS=' + WORDS.toString() + ';');
    for (let i = 0; i < 80; i++) { const st = await f.evaluate(() => ({ dep: !!FIGHT.S.deploy, round: FIGHT.S.round })); if (!st.dep && st.round) break; if (st.dep) await f.evaluate(() => { try { fightNow(); } catch (e) {} }); await p.waitForTimeout(400); }
    for (let i = 0; i < 120; i++) { if (await f.evaluate(() => { const u = FIGHT.current(); return !!u && crewControlled(u) && !UI.anim.length && !FIGHT.S.over && (!UI.glide); })) break; await p.waitForTimeout(250); }
    await p.waitForTimeout(1500);
    const pre = (TAG ? TAG + '_' : '') + WAY + '_demo';
    F.men0 = await f.evaluate(READ); await p.screenshot({ path: path.join(OUT, pre + '.png') });
    F.set = await f.evaluate(() => { const ST = ['Confident', 'Wavering', 'Breaking', 'Steady', 'Fleeing', 'Steady', 'Wavering'], HP = [.9, .35, .6, .15, .75, .5, .25], AR = [1, .2, .55, 0, .8, .4, .65], FT = [0, .5, .85, 1, .25, .7, .4];
      ['you', 'them'].forEach(side => FIGHT.S.units.filter(v => v.side === side && FIGHT.onField(v) && !v.staff).forEach((v, i) => { const j = (i + (side === 'them' ? 3 : 0)) % 7;
        v.hp = Math.max(1, Math.round(v.hpMax * HP[j])); v.armB = Math.round(v.armBMax * AR[j]); v.armH = Math.round(v.armHMax * AR[(j + 2) % 7]);
        if (FIGHT.fatMax(v) > 0) v.fat = Math.round(FIGHT.fatMax(v) * FT[j]); v._windC = null;
        if (v.resolve !== null && v.resolve !== undefined) v.morale = v.morale === 'Unbreakable' ? v.morale : ST[j]; v._nerveShown = v.morale; v._nerveAt = 0; })); return FIGHT.S.units.filter(v => FIGHT.onField(v)).length; });
    await p.waitForTimeout(900);
    F.men = await f.evaluate(READ); F.view = await f.evaluate(() => ({ w: innerWidth, h: innerHeight, dpr: DPR, manH: Math.round(manH() * 10) / 10, zoom: UI.zoom }));
    F.words.push({ at: 'hurt', ...(await f.evaluate(() => window.__WORDS())) });
    await p.screenshot({ path: path.join(OUT, pre + '_hurt.png') });
    /* AUTO for a while: every word over the board, counted */
    await f.evaluate(() => { if (!UI.auto) document.getElementById('bauto').click(); });
    const t0 = Date.now(); let shot = 0;
    while (Date.now() - t0 < 40000) { const st = await f.evaluate(() => ({ over: FIGHT.S.over, round: FIGHT.S.round })).catch(() => ({ over: true })); if (st.over) break;
      const w = await f.evaluate(() => window.__WORDS()).catch(() => null); if (w && (w.dom.length || w.canvasN)) { F.words.push({ at: 'auto', round: st.round, ...w }); if (shot < 2) { await p.screenshot({ path: path.join(OUT, pre + '_words_' + shot + '.png') }); shot++; } }
      if (Date.now() - t0 > 12000 && shot < 3 && !F.midShot) { F.midShot = 1; await p.screenshot({ path: path.join(OUT, pre + '_auto.png') }); }
      await p.waitForTimeout(250); }
    log('demo', WAY, JSON.stringify(F.men.map(m => m.side[0] + ' ' + m.name + ' ' + m.morale + ' -> ' + (m.face ? m.face.face + ' ' + m.face.w + 'x' + m.face.h + ' mouth ' + m.face.mouthSeen + '/' + m.face.mouth : 'none'))));
    log('words', JSON.stringify(F.words.map(w => w.at + ': ' + w.dom.map(x => x.id + '=' + x.text).join(' | ') + (w.canvasN ? ' canvas ' + w.canvas.join(',') : '')).slice(0, 12)));
    fs.writeFileSync(path.join(OUT, 'face.json'), JSON.stringify(W, null, 1)); log('errors', errs.length, errs.slice(0, 3).join(' / ')); await d.close(); return;
  }
  const fights = PART === 'beasts' ? [['beasts', 'beasts'], ['machines', 'machines']] : [['brigands', PART]];
  W.fights = [];
  for (const [faction, tag] of fights) {
    const o = { seed: 13, kind: 'desert', company: SIX, cap: 13, formation: null, party: { count: 6, days: 3, difficulty: 1, faction }, teach: false, deploy: false, auto: false, speed: 1 };
    const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: WAY, serve, arm: ARM_WORDS + 'window.__WORDS=' + WORDS.toString() + ';' + "try{localStorage.clear()}catch(e){}window.FIGHT_OPTS=" + JSON.stringify(o) + ';' });
    const errs = []; d.page.on('pageerror', e => errs.push(String(e && e.message || e)));
    const F = { faction, errs, words: [] };
    const pre = (TAG ? TAG + '_' : '') + WAY + '_' + tag; log('opened', tag);
    await d.page.waitForFunction(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board && FIGHT.S && FIGHT.S.round, null, { timeout: 90000 });
    for (let i = 0; i < 160; i++) { if (await d.page.evaluate(() => { const u = FIGHT.current(); return !!u && crewControlled(u) && !UI.anim.length && !FIGHT.S.over; })) break; await d.page.waitForTimeout(250); }
    log('his turn'); /* his dog off the belt, as he would let it go */
    F.dog = await d.page.evaluate(() => { const u = FIGHT.S.units.filter(v => v.side === 'you' && v.belt && !v.dogOut)[0]; if (!u) return { none: 'no belt' };
      const t = (FIGHT.skillTargets(u, 'unleash') || [])[0]; if (!t) return { none: 'no tile' };
      const S = FIGHT.S, i = S.order ? S.order.indexOf(u.id) : -1; if (i >= 0) S.idx = i;
      try { FIGHT.useSkill(u, 'unleash', t); } catch (e) { return { none: String(e && e.message || e) }; }
      const dg = S.units.filter(v => v.dog && v.side === 'you')[0]; return dg ? { id: dg.id, name: dg.name } : { none: 'not out' }; });
    await d.page.waitForTimeout(1600);
    /* both sides hurt and tired; the nerve across every state */
    F.set = await d.page.evaluate(() => { const ST = ['Confident', 'Wavering', 'Breaking', 'Steady', 'Fleeing', 'Steady', 'Wavering'], HP = [.9, .35, .6, .15, .75, .5, .25], AR = [1, .2, .55, 0, .8, .4, .65], FT = [0, .5, .85, 1, .25, .7, .4], out = [];
      ['you', 'them'].forEach(side => FIGHT.S.units.filter(v => v.side === side && FIGHT.onField(v) && !v.staff).forEach((v, i) => { const j = (i + (side === 'them' ? 3 : 0)) % 7;
        v.hp = Math.max(1, Math.round(v.hpMax * HP[j])); v.armB = Math.round(v.armBMax * AR[j]); v.armH = Math.round(v.armHMax * AR[(j + 2) % 7]);
        if (FIGHT.fatMax(v) > 0) v.fat = Math.round(FIGHT.fatMax(v) * FT[j]); v._windC = null;
        if (v.resolve !== null && v.resolve !== undefined) v.morale = v.morale === 'Unbreakable' ? v.morale : ST[j];
        v._nerveShown = v.morale; v._nerveAt = 0;
        out.push({ name: v.name, side, dog: !!v.dog, hp: v.hp + '/' + v.hpMax, arm: (v.armB + v.armH) + '/' + (v.armBMax + v.armHMax), fat: Math.round(v.fat) + '/' + FIGHT.fatMax(v), morale: v.morale }); }));
      UI.pend = null; return out; });
    await d.page.waitForTimeout(900);
    F.men = await d.page.evaluate(READ); log('read');
    /* FIGHT SCREEN 15 (rule 605(l)): every state's eyes, whites and mouth as the page lays them, both ways he wears his rows, every beat */
    F.shapes = await d.page.evaluate(() => { const o = {}; ['Confident', 'Steady', 'Wavering', 'Breaking', 'Fleeing', 'None'].forEach(st => [2, 3].forEach(n => [0, 1].forEach(fr => {
      const S = faceShape(st, n, fr); o[st + '|' + n + '|' + fr] = { eyes: S.eyes.map(c => c.join(',')), whites: (S.whites || []).map(c => c.join(',')), mouth: S.mouth.map(c => c.join(',')), frames: S.frames }; }))); return o; });
    F.inks = await d.page.evaluate(() => ({ skin: FACE.skin, white: FACE.white, ink: FACE.ink, bars: { stamina: WIND.ink, winded: WIND.winded, armour: FACE_BAR.armour, you: FACE_BAR.hp.you, them: FACE_BAR.hp.them }, moods: Object.keys(NERVE_MARK).map(k => NERVE_MARK[k].ink) }));
    F.view = await d.page.evaluate(() => ({ w: innerWidth, h: innerHeight, dpr: DPR, manH: Math.round(manH() * 10) / 10, zoom: UI.zoom }));
    /* the tile tape's signs: every label the board would tape, and the picture it draws now (tapeSign) */
    F.tape = await d.page.evaluate(() => { const L = []; if (UI.goodLit && typeof GOOD_SAYS !== 'undefined') UI.goodLit.tiles.forEach(g => L.push(g.high ? GOOD_SAYS.high : g.cover ? GOOD_SAYS.cover : wfill(GOOD_SAYS.narrow, { n: g.n })));
      if (UI.bandLit) UI.bandLit.labels.forEach(q => L.push(q.text)); ['HIGH', 'COVER', 'ONLY 2', '@-12', '60%'].forEach(t => L.push(t));
      return L.map(t => ({ said: t, drawn: typeof tapeSign === 'function' && typeof NO_WORDS !== 'undefined' && !NO_WORDS.off ? tapeSign(t) : t })); });
    F.words.push({ at: 'staged', ...(await d.page.evaluate(WORDS)) });
    await d.page.screenshot({ path: path.join(OUT, pre + '.png') });
    /* a close crop round four faces, his and theirs, at the glass's own pixels */
    const crops = await d.page.evaluate(() => { const now = performance.now(), pick = []; ['you', 'them'].forEach(s => FIGHT.S.units.filter(v => v.side === s && FIGHT.onField(v) && ((v._faceBox && now - v._faceBox.at < 400) || (v._bar && now - v._bar.at < 400))).slice(0, 3).forEach(v => pick.push(v)));
      return pick.map(v => { const X = sx((dx(v) + .5) * UI.tw), feet = sy((dy(v) + .9) * UI.th) - UI.th * riseAt(v.x, v.y), h = manH(); return { name: v.name, x: X - 34, y: feet - h - 40, width: 68, height: h + 46 }; }); });
    F.crops = [];
    for (const c of crops) { const f = pre + '_' + String(c.name).toLowerCase().replace(/[^a-z0-9]+/g, '_') + '.png';
      try { await d.page.screenshot({ path: path.join(OUT, f), clip: { x: Math.max(0, c.x), y: Math.max(0, c.y), width: c.width, height: c.height } }); F.crops.push(f); } catch (e) {} }
    /* THE FIGHT SAYS LESS (rule 605(k) with 607): what else the fight shows stands on a see-through backing: each one's backing alpha */
    F.quiet = await d.page.evaluate(() => { const a = (c) => { const m = /rgba?\(([^)]+)\)/.exec(c || ''); if (!m) return 1; const v = m[1].split(',').map(Number); return v.length > 3 ? v[3] : 1; };
      const o = {}; ['say', 'top', 'bot', 'why', 'vet', 'call'].forEach(id => { const e = document.getElementById(id); if (e) o[id] = a(getComputedStyle(e).backgroundColor); }); return o; });
    if (tag === 'staged') {
      /* THE DAMAGE TICK: a hit lands on a man of theirs; what it took stays bright on his face's bars, then drains */
      F.tick = await d.page.evaluate(() => new Promise(res => { const t = FIGHT.S.units.filter(v => v.side === 'them' && FIGHT.onField(v) && v.hp > 4)[0]; if (!t) return res({ none: true });
        const B = 1000; UI.punch = UI.punch || {}; UI.punch[t.id] = { at: performance.now(), stop: B * .3, B, hp: Math.round(t.hpMax * .2), armour: Math.round((t.armBMax + t.armHMax) * .15), dx: 1, dy: 0, sev: .5 };
        t.hp = Math.max(1, t.hp - Math.round(t.hpMax * .2)); t.armB = Math.max(0, t.armB - Math.round((t.armBMax + t.armHMax) * .15));
        requestAnimationFrame(() => requestAnimationFrame(() => { const now = performance.now(), b = t._faceBox; res({ id: t.id, name: t.name, chip: b && now - b.at < 200 && b.chip ? { hp: b.chip.hp, armour: b.chip.armour } : null }); })); }));
      await d.page.waitForTimeout(60);
      await d.page.screenshot({ path: path.join(OUT, pre + '_tick.png') });
      /* A REAL BLOW: his man picks a man of theirs he can reach and strikes (the first tap, then the second); whatever the board says,
         at the first tap and as it lands, counted; the damage tick on the struck man's face */
      F.blow = await d.page.evaluate(() => {
        const S = FIGHT.S, mine = S.units.filter(v => v.side === 'you' && FIGHT.onField(v) && !v.dog && !FIGHT.isRanged(v.weapon));
        let u = null, t = null;
        for (const m of mine) { const tt = S.units.filter(v => v.side === 'them' && FIGHT.onField(v) && Math.max(Math.abs(v.x - m.x), Math.abs(v.y - m.y)) <= 1)[0]; if (tt) { u = m; t = tt; break; } }
        if (!u) { u = mine[0]; t = S.units.filter(v => v.side === 'them' && FIGHT.onField(v))[0]; if (!u || !t) return { none: 'no pair' };
          const free = (x, y) => x >= 0 && y >= 0 && x < S.w && y < S.h && !S.units.some(v => FIGHT.onField(v) && v.x === x && v.y === y);
          const p = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].map(q => [t.x + q[0], t.y + q[1]]).filter(q => free(q[0], q[1]))[0];
          if (p) { u.x = p[0]; u.y = p[1]; } }
        const i = S.order.indexOf(u.id); if (i >= 0) S.idx = i; u.ap = Math.max(u.ap || 0, 9); u.fat = 0; u._windC = null; UI.pend = null;
        window.__BLOW = { u: u.id, t: t.id, hp0: t.hp, a0: t.armB + t.armH };
        try { tapAt(sx((dx(t) + .5) * UI.tw), sy((dy(t) + .55) * UI.th)); } catch (e) { return { none: 'tap: ' + String(e && e.message || e) }; }
        return { by: u.name, on: t.name, picked: !!(UI.pend && UI.pend.target === t) }; });
      await d.page.waitForTimeout(400);
      if (F.blow && !F.blow.none) {
        F.blow.first = await d.page.evaluate(WORDS);
        await d.page.screenshot({ path: path.join(OUT, pre + '_first_tap.png') });
        await d.page.evaluate(() => { const t = FIGHT.byId(window.__BLOW.t); try { tapAt(sx((dx(t) + .5) * UI.tw), sy((dy(t) + .55) * UI.th)); } catch (e) { window.__BLOW.err = String(e); } });
        F.blow.land = []; let shotAt = 0;
        for (let i = 0; i < 26; i++) { await d.page.waitForTimeout(100); const w = await d.page.evaluate(WORDS); if (w.dom.length || w.canvasN) { F.blow.land.push({ ms: i * 100, ...w }); if (!shotAt) { shotAt = 1; await d.page.screenshot({ path: path.join(OUT, pre + '_blow_words.png') }); } } }
        F.blow.after = await d.page.evaluate(() => { const B = window.__BLOW, t = FIGHT.byId(B.t); return { hp: [B.hp0, t.hp], arm: [B.a0, t.armB + t.armH], err: B.err || null }; });
      }
      await d.page.screenshot({ path: path.join(OUT, pre + '_blow.png') });
      /* HIS MAN BREAKS: the changed face's pop (twice the size for a beat), the scream, the shake */
      F.breaks = await d.page.evaluate(() => new Promise(res => { const v = FIGHT.S.units.filter(x => x.side === 'you' && FIGHT.onField(x) && !x.dog && x.morale === 'Wavering')[0] || FIGHT.S.units.filter(x => x.side === 'you' && FIGHT.onField(x) && !x.dog && x.morale !== 'Fleeing')[0];
        if (!v) return res({ none: true }); v.morale = 'Wavering'; v._nerveShown = 'Wavering'; const s0 = UI.shakes | 0, h0 = (UI.heard || []).length; try { FIGHT._t.nerve.check(v, 'neg', -1000); take(); } catch (e) { return res({ none: String(e && e.message || e) }); }
        const t0 = performance.now(), seen = { snap: 0, k: [], skins: {}, frs: {}, words: [] }, look = () => { const b = v._faceBox, now = performance.now();
          if (b && now - b.at < 60) { if (b.snap) seen.snap++; if (seen.k.indexOf(b.k) < 0) seen.k.push(b.k); seen.skins[b.skin] = 1; seen.frs[b.fr] = 1; }
          const w = window.__WORDS(); if (w.dom.length || w.canvasN) seen.words.push(w);
          if ((performance.now() - t0 > 2600 && (UI.shakes | 0) > s0) || performance.now() - t0 > 7000) res({ id: v.id, name: v.name, to: v.morale, shakes: (UI.shakes | 0) - s0, heard: (UI.heard || []).slice(h0), snapFrames: seen.snap, ks: seen.k, skins: Object.keys(seen.skins), frs: Object.keys(seen.frs), words: seen.words.slice(0, 6), wordsN: seen.words.length });
          else requestAnimationFrame(look); }; look(); }));
      await d.page.screenshot({ path: path.join(OUT, pre + '_breaks.png') });
    }
    if (tag === 'auto') {
      /* THE FIGHT PLAYS ITSELF: AUTO on, at the fight's own speed, every quarter second every word over the board */
      await d.page.evaluate(() => { if (!UI.auto) document.getElementById('bauto').click(); });
      const t0 = Date.now(); let looks = 0, shot = 0;
      while (Date.now() - t0 < 75000) { const s = await d.page.evaluate(() => ({ over: FIGHT.S.over, round: FIGHT.S.round })); if (s.over || s.round > 9) break;
        const w = await d.page.evaluate(WORDS); looks++; if (w.dom.length || w.canvasN) { F.words.push({ at: 'auto', round: s.round, ...w }); if (shot < 3) { await d.page.screenshot({ path: path.join(OUT, pre + '_words_' + shot + '.png') }); shot++; } }
        await d.page.waitForTimeout(250); }
      F.autoLooks = looks; F.autoRounds = await d.page.evaluate(() => FIGHT.S.round); F.autoOver = await d.page.evaluate(() => !!FIGHT.S.over);
      await d.page.screenshot({ path: path.join(OUT, pre + '_end.png') });
    }
    log(tag, WAY, JSON.stringify(F.men.map(m => m.side[0] + (m.dog ? ' dog' : '') + ' ' + m.name + ' ' + m.morale + ' -> ' + (m.face ? m.face.face + ' ' + m.face.w + 'x' + m.face.h + ' [' + m.face.bars.map(b => b.kind + ' ' + b.fill + '/' + b.w + ' seen ' + b.seenFill).join(', ') + '] mouth ' + m.face.mouthSeen + '/' + m.face.mouth : (m.drawnBars ? 'old strip' : 'none')))));
    log('words', JSON.stringify(F.words.map(w => w.at + ': ' + w.dom.map(x => x.id + '=' + x.text).join(' | ') + (w.canvasN ? ' canvas ' + w.canvas.join(',') : '')).slice(0, 12)));
    F.errs = errs; W.fights.push(F); await d.close();
  }
  fs.writeFileSync(path.join(OUT, 'face.json'), JSON.stringify(W, null, 1));
  log('errors', W.fights.reduce((a, f) => a + f.errs.length, 0), W.fights.map(f => f.errs.slice(0, 3).join(' / ')).join(' ; '));
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
