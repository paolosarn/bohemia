#!/usr/bin/env node
/* ============================================================================
   FIGHT SCREEN 7: THE SHAKE (12/5/26; VAMILY rule 515(a), Paolo 12/5, NOTE 14: 'it doesn't feel like there's enough weight between the
   weapon types... The screen doesn't shake a little bit'; 'a small screen shake on a hit, a bit more on a heavy one, always short, and
   off with the settings' shake switch').
   node tools/bohemia_fight_screen_the_shake.js <part> <out>
     fight <laptop|phone>  the fight page on its own, four of his (a longsword, an axe, a carbine, a hammer) against a road crew on AUTO for
                           25 s: every frame the glass's jolt (KICK) and every shake laid (its size, its length, the blow's severity)
     off   <laptop>        the same with the settings saved SHAKE off: the glass never moves for a blow
     card                  the real demo: the settings card's SHAKE row (ON), a tap turns it OFF (saved, BOHEMIA_SETTINGS.shake() false),
                           LESS motion says OFF too, a tap back
     clip                  the VOTE tab's clip: the fight page on a phone upright, four of his on AUTO, filmed from the browser's own frames
                           (from the first blow, CLIP_S seconds, default 12) into <out>/clip.mp4
     bench                 twelve a side at the far stop, the CPU slowed four times, the board held still: the same frame drawn still,
                           shaking and panned, draw() timed, alternating three times (rule 480: a shaking frame costs what a pan costs)
   SHAKE_PLANT=1: the fight served with shakeAt never laying a shake (the old kick alone), so the gate can see itself fail.
   Writes <out>/shake.json.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.join(__dirname, '..');
const PART = process.argv[2] || 'fight', OUT = process.argv[process.argv.length - 1] || '/tmp/fight_shake', WAY = process.argv[3] === 'phone' ? 'phone_portrait' : 'laptop';
fs.mkdirSync(OUT, { recursive: true });
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), a.join(' '));
const serve = {};
if (process.env.SHAKE_PLANT) { const src = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8'), a = 'function shakeAt(land, sev, B, kind) {';
  if (src.indexOf(a) < 0) throw new Error('SHAKE_PLANT: the fight no longer carries shakeAt'); const o = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'shakeplant-')), 'BOHEMIA_FIGHT.html');
  fs.writeFileSync(o, src.replace(a, a + ' return;')); serve['/slices/BOHEMIA_FIGHT.html'] = o; }
const g = (main, off, body, head) => ({ main, off, body: body || null, head: head || null, bag: [] });
const FOUR = [{ background: 'sellsword', name: 'YOU', main: true, gear: g('longsword', null, 'riot_gear_jacket', 'football_helmet') },
  { background: 'sellsword', name: 'DESI', gear: g('fighting_axe', 'buckler', 'riot_gear_jacket', null) },
  { background: 'sellsword', name: 'RAUL', gear: g('guard_carbine', null, null, 'football_helmet') },
  { background: 'sellsword', name: 'CHUY', gear: g('two_handed_hammer', null, 'riot_gear_jacket', 'football_helmet') }];
const KIT12 = [['longsword', null, 'riot_gear_jacket', 'football_helmet'], ['fighting_axe', 'buckler', 'riot_gear_jacket', 'football_helmet'], ['guard_carbine', null, null, 'football_helmet'],
  ['militia_spear', 'buckler', 'riot_gear_jacket', null], ['boar_spear', 'buckler', null, null], ['ranch_ar', null, 'riot_gear_jacket', 'football_helmet'], ['pump_shotgun', null, null, null],
  ['hatchet', 'buckler', 'riot_gear_jacket', 'football_helmet'], ['winged_mace', 'buckler', null, 'football_helmet'], ['lever_rifle', null, 'riot_gear_jacket', null], ['box_smg', null, null, null], ['two_handed_hammer', null, null, 'football_helmet']];
const NAMES12 = ['YOU', 'DESI', 'RAUL', 'LUPE', 'CHUY', 'MARISOL', 'TEO', 'BRENDA', 'NACHO', 'ROSA', 'MEMO', 'PILAR'];
const boot = async (o, profile, pre) => {
  const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile, serve, arm: (pre || '') + 'window.FIGHT_OPTS=' + JSON.stringify(o) + ';' });
  const errs = []; d.page.on('pageerror', e => errs.push(String(e && e.message || e)));
  await d.page.waitForFunction(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board && FIGHT.S && FIGHT.S.round, null, { timeout: 90000 });
  return { d, errs };
};
/* AUTO for ms: every frame's jolt, every shake laid */
const watch = (d, ms) => d.page.evaluate((ms) => new Promise(res => { const t0 = performance.now(), fr = [], laid = [], seen = new Set(), n0 = UI.punches | 0, beat = beatMs();
  const f = (now) => { fr.push({ t: Math.round(now - t0), m: +Math.hypot(KICK.x, KICK.y).toFixed(2) });
    (UI.kicks || []).forEach(q => { if (q.shake && !seen.has(q)) { seen.add(q); laid.push({ at: Math.round(q.at - t0), amp: +q.amp.toFixed(2), dur: Math.round(q.dur), sev: +q.sev.toFixed(2), kind: q.kind || null, big: !!q.big }); } });
    if (now - t0 < ms && !FIGHT.S.over) requestAnimationFrame(f); else res({ fr, laid, punches: (UI.punches | 0) - n0, beat, over: FIGHT.S.over, W: innerWidth, H: innerHeight }); };
  requestAnimationFrame(f); }), ms);
const runs = (fr) => { const out = []; let cur = null; fr.forEach(q => { if (q.m > 0) { if (!cur) { cur = { t0: q.t, t1: q.t, n: 0, max: 0 }; out.push(cur); } cur.n++; cur.t1 = q.t; cur.max = Math.max(cur.max, q.m); } else cur = null; }); return out; };
(async () => {
  const W = { part: PART, way: WAY, plant: !!process.env.SHAKE_PLANT };
  if (PART === 'fight' || PART === 'off') {
    const o = { seed: 5, kind: 'desert', company: FOUR, cap: 12, formation: null, party: { count: 5, days: 3, difficulty: 1, faction: 'brigands' }, teach: false, deploy: false, auto: true };
    const { d, errs } = await boot(o, WAY, PART === 'off' ? "try{localStorage.setItem('BOH_SETTINGS',JSON.stringify({shake:false}))}catch(e){}" : '');
    const r = await watch(d, 25000), R = runs(r.fr);
    Object.assign(W, { punches: r.punches, laid: r.laid, beat: r.beat, glass: [r.W, r.H], moving: r.fr.filter(q => q.m > 0).length, frames: r.fr.length, max: Math.max(0, ...r.fr.map(q => q.m)), runs: R.map(x => ({ ms: x.t1 - x.t0, n: x.n, max: +x.max.toFixed(1) })), errs });
    W.Q = await d.page.evaluate(() => R('ours.the_hit_shakes'));
    /* the same light blow (3 health) landed through the fight's own punchLand by his heavy weapon and by a lighter one, the shake each laid */
    W.byKind = await d.page.evaluate(() => { const on = FIGHT.S.units.filter(v => FIGHT.onField(v)), t = on.filter(v => v.side !== 'you')[0] || FIGHT.S.units.filter(v => v.side !== 'you')[0];
      const one = (u) => { if (!u || !t) return null; UI.kicks = []; punchLand(u, t, { hp: 3, armour: 0 }, performance.now() + 5, beatMs(), false); const q = (UI.kicks || []).filter(k => k.shake).pop(); UI.kicks = [];
        return q ? { who: u.name, weapon: u.weapon && u.weapon.id, kind: q.kind, big: q.big, sev: +q.sev.toFixed(2), amp: +q.amp.toFixed(2), dur: Math.round(q.dur) } : { who: u.name, none: true }; };
      const his = FIGHT.S.units.filter(v => v.side === 'you' && v.weapon && !v.weapon.fists);
      const heavy = his.filter(v => v.weapon.hits_as === 'heavy')[0], light = his.filter(v => v.weapon.hits_as && v.weapon.hits_as !== 'heavy')[0];
      return { heavy: one(heavy), light: one(light) }; });
    log('by kind', JSON.stringify(W.byKind));
    log(PART, WAY, JSON.stringify({ punches: W.punches, shakes: W.laid.length, max: W.max, moving: W.moving, runs: W.runs.slice(0, 8) }));
    await d.close();
  } else if (PART === 'card') {
    const d = await open({ profile: 'laptop', alpha: !!process.env.ALPHA }), p = d.page;
    for (let i = 0; i < 60; i++) { if (await p.evaluate(() => !!window.BOHEMIA_SETTINGS && !!document.getElementById('setshake')).catch(() => false)) break; await p.waitForTimeout(250); }
    const read = () => p.evaluate(() => { const b = document.getElementById('setshake'); let j = {}; try { j = JSON.parse(localStorage.getItem('BOH_SETTINGS') || '{}'); } catch (e) {}
      return { text: b ? b.textContent : null, pressed: b ? b.getAttribute('aria-pressed') : null, api: window.BOHEMIA_SETTINGS && BOHEMIA_SETTINGS.shake ? BOHEMIA_SETTINGS.shake() : null, saved: j.shake, lessmo: j.lessmo,
        row: b ? (b.closest('.setrow') || {}).textContent.replace(/\s+/g, ' ').trim() : null }; });
    await p.evaluate(() => BOHEMIA_SETTINGS.open()); await p.waitForTimeout(300);
    const tapIt = async (id) => { const r = await p.evaluate((id) => { const e = document.getElementById(id); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2, on: document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2) === e }; }, id);
      if (!r) return false; await p.mouse.click(r.x, r.y); await p.waitForTimeout(250); return r.on; };
    W.first = await read(); await p.screenshot({ path: path.join(OUT, 'card_on.png') });
    W.tapOff = await tapIt('setshake'); W.off = await read(); await p.screenshot({ path: path.join(OUT, 'card_off.png') });
    W.tapOn = await tapIt('setshake'); W.on = await read();
    W.tapLess = await tapIt('setmotion'); W.less = await read();
    await tapIt('setmotion'); W.full = await read();
    log('card', JSON.stringify({ first: W.first, off: W.off, on: W.on, less: W.less, full: W.full }));
    await d.close();
  } else if (PART === 'clip') {
    /* THE CLIP for the VOTE tab: the fight page on a phone upright, six of his against seven on AUTO at 2x, filmed from the browser's own frames (the
       screencast, every frame with its time) for CLIP_S seconds, then made an mp4 at the frames' own times (ffmpeg) */
    const SIX = FOUR.concat([{ background: 'sellsword', name: 'LUPE', gear: g('winged_mace', 'buckler', 'riot_gear_jacket', null) }, { background: 'sellsword', name: 'TEO', gear: g('hatchet', 'buckler', null, 'football_helmet') }]);
    const o = { seed: 7, kind: 'desert', company: SIX, cap: 12, formation: null, party: { count: 7, days: 3, difficulty: 1, faction: 'brigands' }, teach: false, deploy: false, auto: true, hand: 2 };
    const { d, errs } = await boot(o, 'phone_portrait');
    const dir = path.join(OUT, 'frames'); fs.mkdirSync(dir, { recursive: true });
    const cdp = await d.page.context().newCDPSession(d.page), got = [];
    cdp.on('Page.screencastFrame', async (f) => { got.push({ t: f.metadata.timestamp, data: f.data }); try { await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch (e) {} });
    for (let i = 0; i < 120; i++) { if (await d.page.evaluate(() => (UI.punches | 0) > 0 || FIGHT.S.over)) break; await d.page.waitForTimeout(250); }   /* the lines meet first */
    /* the camera in close on the melee (his own pinch would do the same: it holds until his next man's turn, never on AUTO's) */
    await d.page.evaluate(() => { const ids = Object.keys(UI.punch || {}), v = ids.length ? FIGHT.byId(isNaN(+ids[0]) ? ids[0] : +ids[0]) : null, on = FIGHT.S.units.filter(x => FIGHT.onField(x));
      const t = v && FIGHT.onField(v) ? v : on.filter(x => x.side !== 'you')[0]; UI.zoom = Math.min(UI.near, 0.62); UI.cx = (dx(t) + .5) * UI.tw; UI.cy = (dy(t) + .2) * UI.th; clampCam(); UI.pinched = true; UI.touchTurn = null; UI.glide = null; });
    await d.page.waitForTimeout(400);
    await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 82, maxWidth: 390 * 2, maxHeight: 844 * 2, everyNthFrame: 1 });
    const s0 = await d.page.evaluate(() => UI.shakes | 0);
    await d.page.waitForTimeout(+(process.env.CLIP_S || 12) * 1000);
    await cdp.send('Page.stopScreencast');
    W.shakes = (await d.page.evaluate(() => UI.shakes | 0)) - s0; W.frames = got.length;
    const lines = []; got.forEach((f, i) => { const fn = path.join(dir, String(i).padStart(5, '0') + '.jpg'); fs.writeFileSync(fn, Buffer.from(f.data, 'base64'));
      const dur = i + 1 < got.length ? Math.max(0.008, got[i + 1].t - f.t) : 0.05; lines.push("file '" + fn + "'", 'duration ' + dur.toFixed(4)); });
    lines.push("file '" + path.join(dir, String(got.length - 1).padStart(5, '0') + '.jpg') + "'");
    fs.writeFileSync(path.join(OUT, 'list.txt'), lines.join('\n'));
    const mp4 = path.join(OUT, 'clip.mp4');
    require('child_process').execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(OUT, 'list.txt'), '-vf', 'scale=390:-2:flags=lanczos,fps=30', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '31', '-preset', 'slow', '-movflags', '+faststart', mp4]);
    W.mp4 = mp4; W.bytes = fs.statSync(mp4).size; W.errs = errs; log('clip', W.frames, 'frames,', W.shakes, 'shakes,', W.bytes, 'bytes');
    await d.close();
  } else if (PART === 'bench') {
    const company = NAMES12.map((n, i) => ({ background: 'sellsword', name: n, main: i === 0, gear: g.apply(null, KIT12[i]) }));
    const o = { seed: 11, kind: 'desert', company, cap: 12, formation: null, party: { count: 12, days: 20, difficulty: 1, faction: 'brigands' }, teach: false, deploy: false, auto: true };
    const { d, errs } = await boot(o, 'phone_portrait');
    await d.page.evaluate(() => { UI.zoom = 0.27; const f = fitBoth(); UI.cx = f.cx; UI.cy = f.cy; clampCam(); });
    const cdp = await d.page.context().newCDPSession(d.page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    /* the same frame drawn still and drawn shaking: the board frozen (the director not ticked), draw() timed in a loop, alternating three
       times; a camera pan (the glass moving the way a glide moves it) beside them for scale. AUTO's own walk at 4x is FIGHT SCREEN 6's */
    await d.page.evaluate(() => { UI.auto = false; UI.anim = []; });
    const time = (mode) => d.page.evaluate((mode) => { const t = []; const B = beatMs(); window.__KICK_REDRAWS = mode === 'old';
      for (let i = 0; i < 24; i++) { const now = performance.now();
        if (mode === 'shake' || mode === 'old') UI.kicks = [{ at: now - (i % 6) * B * .03, shake: true, amp: 6, dur: B * 10, B: B, sev: .5 }];
        else UI.kicks = [];
        if (mode === 'pan') UI.cx += (i % 2 ? 1 : -1) * 7 / UI.zoom;
        const a = performance.now(); draw(now); t.push(performance.now() - a); }
      UI.kicks = []; window.__KICK_REDRAWS = false; return t; }, mode);
    const sum = (t) => { const s = t.slice().sort((a, b) => a - b); return { mean: +(t.reduce((a, b) => a + b, 0) / t.length).toFixed(2), median: +s[s.length >> 1].toFixed(2), worst: +s[s.length - 1].toFixed(2) }; };
    W.runs = []; await time('still'); await time('shake');
    for (let k = 0; k < 3; k++) for (const mode of ['still', 'shake', 'old', 'pan']) { const x = sum(await time(mode)); W.runs.push(Object.assign({ mode }, x)); log(mode, JSON.stringify(x)); }
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    const m = (mode, k) => { const L = W.runs.filter(r => r.mode === mode); return +(L.reduce((a, r) => a + r[k], 0) / Math.max(1, L.length)).toFixed(2); };
    W.mean = { still: { median: m('still', 'median'), worst: m('still', 'worst') }, shake: { median: m('shake', 'median'), worst: m('shake', 'worst') }, old: { median: m('old', 'median'), worst: m('old', 'worst') }, pan: { median: m('pan', 'median'), worst: m('pan', 'worst') } };
    /* and the frames the page itself paints while the glass shakes the whole time, against the same board still (rAF, 3 s each) */
    const frames = (on) => d.page.evaluate((on) => new Promise(r => { const B = beatMs(), t = []; let last = performance.now(); const t0 = last;
      const f = (now) => { t.push(now - last); last = now; if (on) UI.kicks = [{ at: now - B * .05, shake: true, amp: 6, dur: B * 10, B: B, sev: .5 }]; else UI.kicks = [];
        if (now - t0 < 3000) requestAnimationFrame(f); else { UI.kicks = []; r(t); } }; requestAnimationFrame(f); }), on);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    const fs1 = (t) => { const ms = t.reduce((a, b) => a + b, 0); return { fps: +(t.length / (ms / 1000)).toFixed(1), worst: Math.round(Math.max.apply(null, t)) }; };
    W.frames = { still: fs1(await frames(false)), shaking: fs1(await frames(true)), still2: fs1(await frames(false)), shaking2: fs1(await frames(true)) };
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    log('FRAMES', JSON.stringify(W.frames));
    W.errs = errs; log('BENCH', JSON.stringify(W.mean));
    await d.close();
  }
  fs.writeFileSync(path.join(OUT, 'shake.json'), JSON.stringify(W, null, 1));
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
