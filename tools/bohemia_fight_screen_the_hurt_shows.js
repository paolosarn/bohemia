#!/usr/bin/env node
/* ============================================================================
   FIGHT SCREEN 6: THE HURT SHOWS ON HIM (12/4/26; the coordinator's routine of 12/1: 'make a 10 to 13 man fight read clear and punchy
   on a phone (who is who, who is hurt, whose turn)'; VAMILY rules 482, 495, 499(h); rule 145, Paolo 10/24: 'when an enemy gets hurt,
   or even your own player... I wanna see blood').
   Opens the real fight page bare on a phone upright (390 x 844, three device pixels a point), a crew of six in armour and helmets
   against six brigands, and on his first turn sets two of his and two of theirs to 40% and 20% of their blood (bloodied, soaked) while
   the rest stay whole. Then, at the fight's own zoom and again at the far stop the big fights open on (0.27):
     - a still of the whole glass and a crop of each staged man, enlarged (shots/);
     - the blood the glass shows on each man: the pixels of his box that are blood-red, his own whole self against himself hurt
       (the same man, the same frame of his idle as near as the page gives it);
     - THE OUTLINE: one cell of each staged man's sheet drawn plain and drawn stained, alpha against alpha (the stain never leaves
       his pixels) and how many of his pixels it reddened;
     - THE FACE: each staged man's card face (drawPortrait, 144 px) whole and hurt: how many of its pixels the blood changed;
     - the cache: cells made, held, MB; and every page error.
   node tools/bohemia_fight_screen_the_hurt_shows.js <out> [night]      HURT_PLANT=1: the fight served with the stain never laid
   (hurtOf hands back the sheet as it was, faceBlood draws nothing), so the gate can see itself fail. CPU=4: the frames timed at a phone's speed too.
   Writes <out>/hurt.json and <out>/shots/*.png.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const OUT = process.argv[2] || '/tmp/hurt_shows', NIGHT = process.argv[3] === 'night';
for (const d of ['', 'shots']) fs.mkdirSync(path.join(OUT, d), { recursive: true });
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), a.join(' '));
const g = (main, off, body, head) => ({ main, off, body: body || null, head: head || null, bag: [] });
const CREW = [
  { background: 'sellsword', name: 'YOU', main: true, gear: g('longsword', null, 'riot_gear_jacket', 'football_helmet') },
  { background: 'sellsword', name: 'DESI', gear: g('fighting_axe', 'buckler', 'riot_gear_jacket', null) },
  { background: 'sellsword', name: 'RAUL', gear: g('guard_carbine', null, null, 'football_helmet') },
  { background: 'sellsword', name: 'LUPE', gear: g('militia_spear', 'buckler', null, null) },
  { background: 'sellsword', name: 'CHUY', gear: g('boar_spear', 'buckler', 'riot_gear_jacket', 'football_helmet') },
  { background: 'sellsword', name: 'MARISOL', gear: g('hatchet', null, null, null) }];
const STAGE = { you: [['DESI', 0.4], ['CHUY', 0.2], ['LUPE', 0.4], ['MARISOL', 0.2]], them: [0.4, 0.2, 0.4] };

/* BENCH=1: twelve a side (the big fight's own twelve), the far stop, the CPU slowed CPU times (default 4): the frames timed with every
   man whole and with eight of each side hurt (half bloodied, half soaked), alternating three times, the same board and camera */
const KIT12 = [['longsword', null, 'riot_gear_jacket', 'football_helmet'], ['fighting_axe', 'buckler', 'riot_gear_jacket', 'football_helmet'], ['guard_carbine', null, null, 'football_helmet'],
  ['militia_spear', 'buckler', 'riot_gear_jacket', null], ['boar_spear', 'buckler', null, null], ['ranch_ar', null, 'riot_gear_jacket', 'football_helmet'], ['pump_shotgun', null, null, null],
  ['hatchet', 'buckler', 'riot_gear_jacket', 'football_helmet'], ['winged_mace', 'buckler', null, 'football_helmet'], ['lever_rifle', null, 'riot_gear_jacket', null], ['box_smg', null, null, null], ['double_shotgun', null, null, 'football_helmet']];
const NAMES12 = ['YOU', 'DESI', 'RAUL', 'LUPE', 'CHUY', 'MARISOL', 'TEO', 'BRENDA', 'NACHO', 'ROSA', 'MEMO', 'PILAR'];
const BENCH = !!process.env.BENCH, CPU = +(process.env.CPU || 4);
(async () => {
  const company = BENCH ? NAMES12.map((n, i) => ({ background: 'sellsword', name: n, main: i === 0, gear: g.apply(null, KIT12[i]) })) : CREW;
  const o = { seed: 11, kind: 'desert', company, cap: 12, formation: null, party: { count: BENCH ? 12 : 6, days: BENCH ? 20 : 2, difficulty: 1, faction: 'brigands' },
    teach: false, deploy: false, night: NIGHT || undefined };
  let arm = 'window.FIGHT_OPTS=' + JSON.stringify(o) + ';';
  const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_portrait', arm });
  const errs = []; d.page.on('pageerror', e => errs.push(String(e && e.message || e)));
  await d.page.waitForFunction(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board && FIGHT.S && FIGHT.S.round, null, { timeout: 90000 });
  if (process.env.HURT_PLANT) await d.page.evaluate(() => { hurtOf = function (v, s) { return s; }; faceBlood = function () {}; });   /* the page's own bindings */
  await d.page.waitForTimeout(2500);
  const frames = (n) => d.page.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
  if (BENCH) { await bench(d, frames, errs); return; }
  /* the staged men, picked by name and side; theirs by order on the field */
  const staged = await d.page.evaluate((ST) => {
    const on = FIGHT.S.units.filter(v => FIGHT.onField(v));
    const mine = ST.you.map(([n, f]) => { const v = on.filter(u => u.side === 'you' && u.name === n)[0]; return v ? { id: v.id, name: v.name, side: 'you', f } : null; }).filter(Boolean);
    const th = on.filter(u => u.side === 'them' && !u.machine && !u.ghost).slice(0, ST.them.length).map((v, i) => ({ id: v.id, name: v.name, side: 'them', f: ST.them[i] }));
    const whole = on.filter(u => u.side === 'you' && ['YOU', 'RAUL'].indexOf(u.name) >= 0).map(v => ({ id: v.id, name: v.name, side: 'you', f: 1 }));
    return mine.concat(th).concat(whole);
  }, STAGE);
  log('staged', JSON.stringify(staged.map(s => s.name + ':' + s.f)));
  /* the blood a man shows on the glass: blood-red pixels inside his box (device pixels), read off the fight's own canvas */
  const bloodOf = (ids) => d.page.evaluate((ids) => {
    const cv = document.getElementById('cv'), gg = cv.getContext('2d'), R = cv.width / cv.getBoundingClientRect().width, out = {};
    ids.forEach(id => { const v = FIGHT.byId(id); if (!v) return; const tall = manH(), ft = sy((dy(v) + .9) * UI.th) - UI.th * UI.zoom * riseAt(v.x, v.y) * 0, b = { x: sx((dx(v) + .5) * UI.tw), feet: ft, head: ft - tall }, hw = tall * 0.42;
      const x0 = Math.max(0, Math.round((b.x - hw) * R)), y0 = Math.max(0, Math.round(b.head * R)), w = Math.max(1, Math.round(hw * 2 * R)), h = Math.max(1, Math.round((b.feet - b.head) * R));
      let red = 0, tot = 0; try { const px = gg.getImageData(x0, y0, Math.min(w, cv.width - x0), Math.min(h, cv.height - y0)).data;
        for (let i = 0; i < px.length; i += 4) { tot++; const r = px[i], gr = px[i + 1], bl = px[i + 2]; if (r > 70 && r > gr * 2.1 && r > bl * 2.1) red++; } } catch (e) { return; }
      out[id] = { red, tot, box: [Math.round(b.x - hw), Math.round(b.head), Math.round(hw * 2), Math.round(b.feet - b.head)], lv: hurtLevel(v), hp: v.hp, max: v.hpMax }; });
    return out;
  }, ids);
  const setHp = (list, whole) => d.page.evaluate(([list, whole]) => { list.forEach(s => { const v = FIGHT.byId(s.id); if (v) v.hp = Math.max(1, Math.round(v.hpMax * (whole ? 1 : s.f))); }); }, [list, whole]);
  const shot = async (name) => { await d.page.screenshot({ path: path.join(OUT, 'shots', name + '.png') }); };
  const crops = async (tag, info) => { for (const s of staged) { const m = info[s.id]; if (!m) continue; const [x, y, w, h] = m.box;
      const pad = 6, clip = { x: Math.max(0, x - pad), y: Math.max(0, y - pad - 12), width: Math.min(390 - Math.max(0, x - pad), w + pad * 2), height: Math.min(844 - Math.max(0, y - pad - 12), h + pad * 2 + 12) };
      if (clip.width > 4 && clip.height > 4) await d.page.screenshot({ path: path.join(OUT, 'shots', tag + '_' + s.side + '_' + s.name.replace(/\W+/g, '') + '_' + Math.round(s.f * 100) + '.png'), clip }); } };
  const ids = staged.map(s => s.id), W = { staged, night: NIGHT, plant: !!process.env.HURT_PLANT, at: {} };
  const zoomTo = (z) => d.page.evaluate((z) => { if (z) { UI.zoom = z; const f = fitBoth(); UI.cx = f.cx; UI.cy = f.cy; clampCam(); } UI.userCam = true; UI.camHeld = true; }, z);
  for (const [tag, z] of [['near', 0], ['far', 0.27]]) {
    if (z) await zoomTo(z);
    await setHp(staged, true); await frames(8); const whole = await bloodOf(ids); await shot(tag + '_whole');
    await setHp(staged.filter(s => s.f < 1), false); await frames(8); const hurt = await bloodOf(ids); await shot(tag + '_hurt'); await crops(tag, hurt);
    const zoom = await d.page.evaluate(() => ({ z: +UI.zoom.toFixed(3), man: +manH().toFixed(1) }));
    W.at[tag] = { zoom, men: staged.map(s => ({ name: s.name, side: s.side, f: s.f, whole: whole[s.id], hurt: hurt[s.id] })) };
    log(tag, JSON.stringify(zoom), staged.map(s => s.name + ' ' + s.f + ': red ' + (whole[s.id] || {}).red + ' -> ' + (hurt[s.id] || {}).red + ' lv' + (hurt[s.id] || {}).lv).join(' | '));
  }
  /* THE OUTLINE: one cell of each staged man drawn plain and stained, alpha against alpha */
  W.outline = await d.page.evaluate((ids) => ids.map(id => { const v = FIGHT.byId(id); if (!v) return null; const L = lookOf(v), img = sheetOf(v); if (!img) return null;
    const lv = hurtLevel(v); if (!lv) return { id, lv: 0 };
    const mk = () => { const c = document.createElement('canvas'); c.width = L.w; c.height = L.h; const q = c.getContext('2d'); q.imageSmoothingEnabled = false; return c; };
    const A = mk(), B = mk();
    A.getContext('2d').drawImage(img, 0, (v._face || 0) * L.h, L.w, L.h, 0, 0, L.w, L.h);
    hurtAt(v, L.foot[0], L.foot[1], DB.rig.ruler.px); const Hs = hurtOf(v, img);   /* the fight's own way in: a plant that never stains shows here */
    B.getContext('2d').drawImage(Hs, 0, (v._face || 0) * L.h, L.w, L.h, 0, 0, L.w, L.h);
    const a = A.getContext('2d').getImageData(0, 0, L.w, L.h).data, b = B.getContext('2d').getImageData(0, 0, L.w, L.h).data;
    let alphaOff = 0, reddened = 0, his = 0;
    for (let i = 0; i < a.length; i += 4) { if (a[i + 3] !== b[i + 3]) alphaOff++; if (a[i + 3] > 0) { his++; if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2]) reddened++; } }
    return { id, lv, alphaOff, reddened, his };
  }).filter(Boolean), ids);
  /* THE FACE: each staged man's card face (the fight's own drawPortrait, 144 px), whole and hurt, the blood on his face only */
  W.faces = await d.page.evaluate((list) => list.map(s => { const v = FIGHT.byId(s.id); if (!v) return null; const hp = v.hp;
    const face = (f) => { v.hp = Math.max(1, Math.round(v.hpMax * f)); const c = document.createElement('canvas'); c.width = c.height = 144; drawPortrait(c.getContext('2d'), v, 144, true); return c; };
    const a = face(1), b = face(s.f); v.hp = hp;
    const A = a.getContext('2d').getImageData(0, 0, 144, 144).data, B = b.getContext('2d').getImageData(0, 0, 144, 144).data; let changed = 0, red = 0;
    for (let i = 0; i < A.length; i += 4) { if (A[i] !== B[i] || A[i + 1] !== B[i + 1] || A[i + 2] !== B[i + 2]) { changed++; if (B[i] > B[i + 1] * 2) red++; } }
    return { name: s.name, side: s.side, f: s.f, lv: hurtLevel(Object.assign({}, v, { hp: Math.max(1, Math.round(v.hpMax * s.f)) })), changed, red, whole: a.toDataURL('image/png'), hurt: b.toDataURL('image/png') }; }).filter(Boolean), staged);
  W.faces.forEach(f => { for (const k of ['whole', 'hurt']) { fs.writeFileSync(path.join(OUT, 'shots', 'face_' + f.side + '_' + f.name.replace(/\W+/g, '') + '_' + Math.round(f.f * 100) + '_' + k + '.png'), Buffer.from(f[k].split(',')[1], 'base64')); delete f[k]; } });
  log('faces', JSON.stringify(W.faces));
  /* the frame's cost at the far stop, hurt against whole (the men's drawing, the glass's own loop) */
  W.held = await d.page.evaluate(() => Object.assign(hurtHeld(), { pics: window.FIGHT_PICS ? window.FIGHT_PICS() : null }));
  W.errs = errs;
  fs.writeFileSync(path.join(OUT, 'hurt.json'), JSON.stringify(W, null, 1));
  log('outline', JSON.stringify(W.outline), 'held', JSON.stringify(W.held && { cells: W.held.cells, mb: W.held.mb, made: W.held.made }), 'errors', errs.length, errs.slice(0, 2).join(' | '));
  await d.close();
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
async function bench(d, frames, errs) {
  await d.page.evaluate(() => { UI.zoom = 0.27; const f = fitBoth(); UI.cx = f.cx; UI.cy = f.cy; clampCam(); UI.userCam = true; UI.camHeld = true; });
  const men = await d.page.evaluate(() => { const on = FIGHT.S.units.filter(v => FIGHT.onField(v) && !v.machine && !v.ghost); return { you: on.filter(v => v.side === 'you').length, them: on.filter(v => v.side === 'them').length }; });
  const cdp = await d.page.context().newCDPSession(d.page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const set = (hurt) => d.page.evaluate((hurt) => { const on = FIGHT.S.units.filter(v => FIGHT.onField(v));
    ['you', 'them'].forEach(sd => on.filter(v => v.side === sd).forEach((v, i) => { v.hp = !hurt || i % 3 === 2 ? v.hpMax : Math.max(1, Math.round(v.hpMax * (i % 3 === 0 ? 0.4 : 0.2))); })); }, hurt);
  const time = (ms) => d.page.evaluate((ms) => new Promise(r => { const t = []; let last = performance.now(); const t0 = last;
    const f = (now) => { t.push(now - last); last = now; if (now - t0 < ms) requestAnimationFrame(f); else r(t); }; requestAnimationFrame(f); }), ms);
  const sum = (t) => { const ms = t.reduce((a, b) => a + b, 0); return { fps: +(t.length / (ms / 1000)).toFixed(1), worst: Math.round(Math.max.apply(null, t)), over50: t.filter(x => x > 50).length, n: t.length }; };
  const R = { cpu: CPU, men, runs: [] };
  await time(1500);
  for (let k = 0; k < 3; k++) for (const hurt of [false, true]) {
    await set(hurt); const first = await time(600); const t = await time(3000);
    R.runs.push({ hurt, first: sum(first), steady: sum(t) }); log((hurt ? 'HURT ' : 'WHOLE') + ' first ' + JSON.stringify(sum(first)) + ' steady ' + JSON.stringify(sum(t)));
  }
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  R.held = await d.page.evaluate(() => hurtHeld());
  const m = (hurt, k) => +(R.runs.filter(r => r.hurt === hurt).reduce((a, r) => a + r.steady[k], 0) / 3).toFixed(1);
  R.mean = { whole: { fps: m(false, 'fps'), worst: m(false, 'worst') }, hurt: { fps: m(true, 'fps'), worst: m(true, 'worst') } };
  R.errs = errs;
  fs.writeFileSync(path.join(OUT, 'bench.json'), JSON.stringify(R, null, 1));
  log('BENCH', JSON.stringify(men), 'whole', JSON.stringify(R.mean.whole), 'hurt', JSON.stringify(R.mean.hurt), 'held', JSON.stringify(R.held), 'errors', errs.length);
  await d.close();
}
