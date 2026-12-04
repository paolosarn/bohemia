#!/usr/bin/env node
/* ============================================================================
   FIGHT SCREEN 6: WHERE THE GLASS'S TIME GOES IN A BIG FIGHT (12/4/26; rule 480(c)(d): 'make sure fps is never choppy for nothing').
   The real fight page bare on a phone upright, twelve a side (the big fight's own kit), AUTO pressed, the CPU slowed CPU times (default 4).
   For SECS seconds (default 12): every call of hud() timed (count, mean, worst, over 8 ms) and a CPU profile of the page, summed by
   function under hud() (self time), and the frame loop's whole share (frame(), draw()).
   node tools/bohemia_fight_screen_the_hud_profile.js <out>        writes <out>/hud.json
   SIDE=1 the phone on its side; SHEET=1 his man's sheet held open; NOAUTO=1 his turn held (no AUTO); SEED, KIND the board
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const OUT = process.argv[2] || '/tmp/hud_profile', CPU = +(process.env.CPU || 4), SECS = +(process.env.SECS || 12);
fs.mkdirSync(OUT, { recursive: true });
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), a.join(' '));
const g = (main, off, body, head) => ({ main, off, body: body || null, head: head || null, bag: [] });
const KIT12 = [['longsword', null, 'riot_gear_jacket', 'football_helmet'], ['fighting_axe', 'buckler', 'riot_gear_jacket', 'football_helmet'], ['guard_carbine', null, null, 'football_helmet'],
  ['militia_spear', 'buckler', 'riot_gear_jacket', null], ['boar_spear', 'buckler', null, null], ['ranch_ar', null, 'riot_gear_jacket', 'football_helmet'], ['pump_shotgun', null, null, null],
  ['hatchet', 'buckler', 'riot_gear_jacket', 'football_helmet'], ['winged_mace', 'buckler', null, 'football_helmet'], ['lever_rifle', null, 'riot_gear_jacket', null], ['box_smg', null, null, null], ['double_shotgun', null, null, 'football_helmet']];
const NAMES12 = ['YOU', 'DESI', 'RAUL', 'LUPE', 'CHUY', 'MARISOL', 'TEO', 'BRENDA', 'NACHO', 'ROSA', 'MEMO', 'PILAR'];
(async () => {
  const company = NAMES12.map((n, i) => ({ background: 'sellsword', name: n, main: i === 0, gear: g.apply(null, KIT12[i]) }));
  const o = { seed: +(process.env.SEED || 11), kind: process.env.KIND || 'desert', company, cap: 12, formation: null, party: { count: 12, days: 20, difficulty: 1, faction: 'brigands' }, teach: false, deploy: false };
  const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: process.env.SIDE ? 'phone_landscape' : 'phone_portrait', arm: 'window.FIGHT_OPTS=' + JSON.stringify(o) + ';' });
  const errs = []; d.page.on('pageerror', e => errs.push(String(e && e.message || e)));
  await d.page.waitForFunction(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board && FIGHT.S && FIGHT.S.round, null, { timeout: 90000 });
  await d.page.waitForTimeout(2500);
  /* hud() timed by the page's own binding (a top-level function: every caller reaches it by name) */
  await d.page.evaluate(() => { const H = window.__HUD = { n: 0, ms: 0, max: 0, over8: 0, t: [] }; const f = hud;
    hud = function () { const t0 = performance.now(); try { return f.apply(this, arguments); } finally { const ms = performance.now() - t0; H.n++; H.ms += ms; if (ms > H.max) H.max = ms; if (ms > 8) H.over8++; } }; });
  if (!process.env.NOAUTO) await d.page.evaluate(() => { const b = document.getElementById('bauto'); if (b && !UI.auto) b.click(); });
  /* SHEET=1: his man's sheet opened (the card's own tap), held open through the profile */
  if (process.env.SHEET) { await d.page.evaluate(() => { if (!UI.drawer) document.getElementById('card').click(); }); await d.page.waitForTimeout(800); }
  const cdp = await d.page.context().newCDPSession(d.page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 500 }); await cdp.send('Profiler.start');
  const fr = await d.page.evaluate((ms) => new Promise(r => { const t = []; let last = performance.now(); const t0 = last;
    const f = (now) => { t.push(now - last); last = now; if (now - t0 < ms) requestAnimationFrame(f); else r(t); }; requestAnimationFrame(f); }), SECS * 1000);
  const { profile } = await cdp.send('Profiler.stop');
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  const H = await d.page.evaluate(() => { const H = window.__HUD; return { n: H.n, mean: +(H.ms / Math.max(1, H.n)).toFixed(2), max: +H.max.toFixed(1), over8: H.over8, ms: Math.round(H.ms) }; });
  /* the profile: self time per node, then everything under hud() summed by function name */
  const byId = new Map(); profile.nodes.forEach(n => byId.set(n.id, n));
  const parent = new Map(); profile.nodes.forEach(n => (n.children || []).forEach(c => parent.set(c, n.id)));
  const self = new Map(); const dt = profile.timeDeltas; for (let i = 0; i < profile.samples.length; i++) self.set(profile.samples[i], (self.get(profile.samples[i]) || 0) + (dt[i] || 0) / 1000);
  const under = (id, name) => { let p = id; while (p !== undefined) { const n = byId.get(p); if (n && n.callFrame.functionName === name) return true; p = parent.get(p); } return false; };
  const sum = (root) => { const m = {}; let tot = 0; self.forEach((ms, id) => { if (!under(id, root)) return; tot += ms; const cf = byId.get(id).callFrame, k = (cf.functionName || '(anon)') + ':' + (cf.lineNumber + 1); m[k] = (m[k] || 0) + ms; });
    return { total: Math.round(tot), top: Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 18).map(([k, v]) => [k, Math.round(v)]) }; };
  /* who calls the heavy natives (the board's save and drawImage): self time summed by the calling function */
  const callers = (nat) => { const m = {}; self.forEach((ms, id) => { const n = byId.get(id); if (n.callFrame.functionName !== nat || n.callFrame.url) return;
      let p = parent.get(id), q = p !== undefined ? byId.get(p) : null; while (q && (q.callFrame.functionName === '' || /^cx\.|^(P|f|wrap)$/.test(q.callFrame.functionName))) { p = parent.get(p); q = p !== undefined ? byId.get(p) : null; }
      const k = q ? (q.callFrame.functionName || '(anon)') + ':' + (q.callFrame.lineNumber + 1) : '?'; m[k] = (m[k] || 0) + ms; });
    return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([k, v]) => [k, Math.round(v)]); };
  const all = { total: 0 }; self.forEach(ms => { all.total += ms; }); all.total = Math.round(all.total);
  const msF = fr.reduce((a, b) => a + b, 0), F = { fps: +(fr.length / (msF / 1000)).toFixed(1), worst: Math.round(Math.max.apply(null, fr)), over50: fr.filter(x => x > 50).length, n: fr.length };
  const R = { cpu: CPU, secs: SECS, side: !!process.env.SIDE, sheet: !!process.env.SHEET, auto: !process.env.NOAUTO, drawer: await d.page.evaluate(() => !!UI.drawer), frames: F, hud: H, profile: { all: all.total, hud: sum('hud'), frame: sum('frame'), draw: sum('draw'), tick: sum('tick'), saveBy: callers('save'), drawImageBy: callers('drawImage') }, errs };
  fs.writeFileSync(path.join(OUT, 'hud.json'), JSON.stringify(R, null, 1));
  log('FRAMES', JSON.stringify(F), 'HUD', JSON.stringify(H));
  log('PROFILE all ' + all.total + ' ms; under hud ' + R.profile.hud.total + ', frame ' + R.profile.frame.total + ', draw ' + R.profile.draw.total + ', tick ' + R.profile.tick.total);
  log('HUD TOP', JSON.stringify(R.profile.hud.top.slice(0, 12)));
  log('SAVE BY', JSON.stringify(R.profile.saveBy)); log('DRAWIMAGE BY', JSON.stringify(R.profile.drawImageBy));
  log('errors', errs.length, errs.slice(0, 2).join(' | '));
  await d.close();
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
