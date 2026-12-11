#!/usr/bin/env node
/* ============================================================================
   FIGHT SCREEN 13: THE FACE HOLDS THE BARS (12/11/26; VAMILY rule 605, Paolo 12/11: 'Combine face emoticon with stamina armor and
   health bars please'; rules 591, 588, 556, 565).
   MEASURED BEFORE (main 027f228b1): over every man a strip of bars (armour, health, and his men's wind) and, right of it, a separate
   seven-cell face for his nerve: two things over every man, and he hated it.
   node tools/bohemia_fight_screen_the_face_holds_the_bars.js <staged|beasts> <phone|side|laptop> <out>
     staged  the fight page, six of his (YOU with the guard dog on his belt, let go at the first turn) against six brigands; both sides
             hurt and tired: every man's health, armour and wind set to a different amount, the nerve set across every state; the
             still camera's own frame (rule 588), nothing moved; every man drawn: his badge (the face, the bars inside it, what each
             bar shows, read off the glass), a still of the board, a close crop of four badges; then a hit lands on a man of theirs
             (the damage tick) and a man of his breaks (the changed face's pop, the scream)
     beasts  the same against the beasts, then the machines (no nerve: the face with no mouth)
   BADGE_PLANT=1: the fight served with the old strip of bars outside the face (the bars drawn under the face's box), so the gate can
   see itself fail.
   Writes <out>/badge.json and <out>/*.png.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.join(__dirname, '..');
const PART = process.argv[2] || 'staged', WAYS = { phone: 'phone_portrait', side: 'phone_landscape', laptop: 'laptop' };
const WAY = WAYS[process.argv[3]] || 'phone_portrait', OUT = process.argv[4] || path.join(os.tmpdir(), 'fight_badge');
fs.mkdirSync(OUT, { recursive: true });
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), a.join(' '));
const serve = {};
if (process.env.BADGE_PLANT) { const src = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8'), a = 'const slotY = r0 + BADGE.band[0] * k;';
  if (src.indexOf(a) < 0) throw new Error('BADGE_PLANT: the fight no longer carries its line'); const o = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'badgeplant-')), 'BOHEMIA_FIGHT.html');
  fs.writeFileSync(o, src.replace(a, 'const slotY = r0 + (S.h + 2) * k;')); serve['/slices/BOHEMIA_FIGHT.html'] = o; }
const g = (main, off, body, head, belt) => ({ main, off, body: body || null, head: head || null, bag: [], belt: belt || null });
const SIX = ['YOU', 'DESI', 'RAUL', 'LUPE', 'CHUY', 'TEO'].map((n, i) => ({ background: 'sellsword', name: n, main: i === 0,
  gear: g(['longsword', 'fighting_axe', 'hatchet', 'winged_mace', 'militia_spear', 'boar_spear'][i], i % 2 ? 'buckler' : null, 'riot_gear_jacket', 'football_helmet', i === 0 ? 'guard_dog' : null) }));
/* what every man drawn this frame carries over him, read off the page and off the glass */
const READ = () => {
  const now = performance.now(), px = cx.getImageData(0, 0, cv.width, cv.height).data, wd = cv.width;
  const at = (X, Y) => { X = Math.round(X); Y = Math.round(Y); if (X < 0 || Y < 0 || X >= wd || Y >= cv.height) return null; const i = (Y * wd + X) * 4; return [px[i], px[i + 1], px[i + 2]]; };
  const hex = (h) => { const n = parseInt(String(h).slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const near = (a, b, t) => !!a && !!b && Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) <= (t || 36);
  return FIGHT.S.units.filter(v => FIGHT.onField(v)).map(v => {
    const B = v._badge && now - v._badge.at < 400 ? v._badge : null, bar = !!(v._bar && now - v._bar.at < 400);
    const o = { id: v.id, name: v.name, side: v.side, dog: !!v.dog, morale: v.morale, nerve: !!nerveFace(v), drawnBars: bar, badge: null,
      hp: v.hp, hpMax: v.hpMax, arm: v.armB + v.armH, armMax: v.armBMax + v.armHMax, wind: windOf(v) ? { left: windOf(v).left, of: windOf(v).of, winded: windOf(v).winded } : null,
      old: { bar: bar ? [v._bar.x, v._bar.y] : null, nerve: v._nerve && now - v._nerve.at < 400 ? [v._nerve.x, v._nerve.y, v._nerve.state] : null } };
    if (!B) return o;
    /* every bar: its slot and its fill, read off the glass along its middle row: where its own colour stops */
    const bars = B.bars.map(b => { const y = (b.y + b.h / 2) * DPR, ink = hex(b.ink); let run = 0;
      for (let x = b.x * DPR + 1; x < (b.x + b.w) * DPR - 1; x++) { if (near(at(x, y), ink, 40)) run = x - b.x * DPR + 1; }
      const mid = b.fill > 2 ? at((b.x + b.fill / 2) * DPR, y) : null;
      return { kind: b.kind, x: b.x, y: b.y, w: b.w, h: b.h, fill: b.fill, want: b.want, ink: b.ink, seenFill: Math.round(run / DPR * 10) / 10, inkAt: mid, inkOk: b.fill > 2 ? near(mid, ink, 40) : null }; });
    const feat = badgeShape(B.face).feat.map(f => near(at((B.x + (f[0] + .5) * B.cell) * DPR, (B.y + (f[1] + .5) * B.cell) * DPR), hex(B.featInk), 30));   /* every feature cell of the face, read off the glass */
    o.badge = { x: B.x, y: B.y, w: B.w, h: B.h, face: B.face, cell: B.cell, k: B.k, snap: B.snap, rim: B.rim, lit: B.lit, bars, featureSeen: feat.filter(Boolean).length, features: feat.length,
      faceInk: B.faceInk, faceSeen: near(at((B.x + B.w / 2) * DPR, (B.y + B.cell * 1.5) * DPR), hex(B.faceInk), 40), inGlass: B.x >= 0 && B.y >= 0 && B.x + B.w <= innerWidth && B.y + B.h <= innerHeight,
      rimPx: bar ? at((v._bar.x + .5) * DPR, (v._bar.y + .5) * DPR) : null };
    return o; });
};
(async () => {
  const W = { part: PART, way: WAY, plant: !!process.env.BADGE_PLANT };
  const fights = PART === 'beasts' ? [['beasts', 'beasts'], ['machines', 'machines']] : [['brigands', 'staged']];
  W.fights = [];
  for (const [faction, tag] of fights) {
    const o = { seed: 13, kind: 'desert', company: SIX, cap: 13, formation: null, party: { count: 6, days: 3, difficulty: 1, faction }, teach: false, deploy: false, auto: false, speed: 1 };
    const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: WAY, serve, arm: "try{localStorage.clear()}catch(e){}window.FIGHT_OPTS=" + JSON.stringify(o) + ';' });
    const errs = []; d.page.on('pageerror', e => errs.push(String(e && e.message || e)));
    const F = { faction, errs };
    await d.page.waitForFunction(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board && FIGHT.S && FIGHT.S.round, null, { timeout: 90000 });
    for (let i = 0; i < 160; i++) { if (await d.page.evaluate(() => { const u = FIGHT.current(); return !!u && crewControlled(u) && !UI.anim.length && !FIGHT.S.over; })) break; await d.page.waitForTimeout(250); }
    /* his dog off the belt, as he would let it go */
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
    F.men = await d.page.evaluate(READ);
    F.view = await d.page.evaluate(() => ({ w: innerWidth, h: innerHeight, dpr: DPR, manH: Math.round(manH() * 10) / 10, zoom: UI.zoom }));
    await d.page.screenshot({ path: path.join(OUT, WAY + '_' + tag + '.png') });
    /* a close crop round four badges, his and theirs, at the glass's own pixels */
    const crops = await d.page.evaluate(() => { const now = performance.now(), pick = []; ['you', 'them'].forEach(s => FIGHT.S.units.filter(v => v.side === s && FIGHT.onField(v) && ((v._badge && now - v._badge.at < 400) || (v._bar && now - v._bar.at < 400))).slice(0, 2).forEach(v => pick.push(v)));
      return pick.map(v => { const B = v._badge, b = v._bar, x = B ? B.x : b.x - 4, y = B ? B.y : b.y - 18, w = B ? B.w : 70, h = B ? B.h : 40; return { name: v.name, x: x - 10, y: y - 8, width: w + 20, height: h + 26 + manH() * .6 }; }); });
    F.crops = [];
    for (const c of crops) { const f = WAY + '_' + tag + '_' + String(c.name).toLowerCase().replace(/[^a-z0-9]+/g, '_') + '.png';
      try { await d.page.screenshot({ path: path.join(OUT, f), clip: { x: Math.max(0, c.x), y: Math.max(0, c.y), width: c.width, height: c.height } }); F.crops.push(f); } catch (e) {} }
    if (tag === 'staged') {
      /* THE DAMAGE TICK: a hit lands on a man of theirs; what it took stays bright on his bars, then drains */
      F.tick = await d.page.evaluate(() => new Promise(res => { const u = FIGHT.current(), t = FIGHT.S.units.filter(v => v.side === 'them' && FIGHT.onField(v) && v.hp > 4)[0]; if (!t) return res({ none: true });
        const B = 1000; UI.punch = UI.punch || {}; UI.punch[t.id] = { at: performance.now(), stop: B * .3, B, hp: Math.round(t.hpMax * .2), armour: Math.round((t.armBMax + t.armHMax) * .15), dx: 1, dy: 0, sev: .5 };
        t.hp = Math.max(1, t.hp - Math.round(t.hpMax * .2)); const a0 = t.armB; t.armB = Math.max(0, t.armB - Math.round((t.armBMax + t.armHMax) * .15));
        requestAnimationFrame(() => requestAnimationFrame(() => { const now = performance.now(), b = t._badge; res({ id: t.id, name: t.name, chip: b && now - b.at < 200 && b.chip ? { hp: b.chip.hp, armour: b.chip.armour } : null }); })); }));
      await d.page.waitForTimeout(60);
      await d.page.screenshot({ path: path.join(OUT, WAY + '_tick.png') });
      /* HIS MAN BREAKS: the changed face's pop (twice the size for a beat), the scream, the shake */
      F.breaks = await d.page.evaluate(() => new Promise(res => { const v = FIGHT.S.units.filter(x => x.side === 'you' && FIGHT.onField(x) && !x.dog && x.morale === 'Wavering')[0] || FIGHT.S.units.filter(x => x.side === 'you' && FIGHT.onField(x) && !x.dog && x.morale !== 'Fleeing')[0];
        if (!v) return res({ none: true }); v.morale = 'Wavering'; v._nerveShown = 'Wavering'; const s0 = UI.shakes | 0, h0 = (UI.heard || []).length; FIGHT._t.nerve.check(v, 'neg', -1000); take();   /* the glass takes the fight's events, as it does after every act */
        const t0 = performance.now(), seen = { snap: 0, k: [], inks: {} }, look = () => { const b = v._badge, now = performance.now();
          if (b && now - b.at < 60) { if (b.snap) seen.snap++; if (seen.k.indexOf(b.k) < 0) seen.k.push(b.k); seen.inks[b.faceInk] = 1; }
          if ((performance.now() - t0 > 2600 && (UI.shakes | 0) > s0) || performance.now() - t0 > 7000) res({ id: v.id, name: v.name, to: v.morale, shakes: (UI.shakes | 0) - s0, heard: (UI.heard || []).slice(h0), snapFrames: seen.snap, ks: seen.k, inks: Object.keys(seen.inks) });
          else requestAnimationFrame(look); }; look(); }));
      await d.page.screenshot({ path: path.join(OUT, WAY + '_breaks.png') });
    }
    log(tag, WAY, JSON.stringify(F.men.map(m => m.side[0] + (m.dog ? ' dog' : '') + ' ' + m.name + ' ' + m.morale + ' -> ' + (m.badge ? m.badge.face + ' ' + m.badge.w + 'x' + m.badge.h + ' [' + m.badge.bars.map(b => b.kind + ' ' + b.fill + '/' + b.w + ' seen ' + b.seenFill).join(', ') + ']' : (m.drawnBars ? 'old strip' : 'none')))));
    F.errs = errs; W.fights.push(F); await d.close();
  }
  fs.writeFileSync(path.join(OUT, 'badge.json'), JSON.stringify(W, null, 1));
  log('errors', W.fights.reduce((a, f) => a + f.errs.length, 0));
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
