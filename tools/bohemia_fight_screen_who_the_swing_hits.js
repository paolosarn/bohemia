#!/usr/bin/env node
/* ============================================================================
   FIGHT SCREEN TEN: WHO THE SWING HITS (12/7/26; VAMILY rule 573, Paolo 12/7: 'when I got this Claymore, I'm not very sure, when I do
   the swing, what I'm about to hit, bro. You need to make that fucking clear').
   Record: records/BOHEMIA_FIGHT_SCREEN_TEN_WHO_THE_SWING_HITS_12_7_26.md.

   node tools/bohemia_fight_screen_who_the_swing_hits.js <laptop|phone> <out> [--before <an old copy of the fight page>]

   THE REAL PAGE (slices/BOHEMIA_FIGHT.html served as Pages serves it), his phone (390 x 844, touch) or the cheap laptop (1366 x 768,
   a mouse). His man in a clear patch with SEVEN of theirs and one of his own round him:
       NW .   N  x   NE x            (x a man of theirs, F his own man, two of theirs at E and two tiles east of him)
       W  x   HE     E  x  x
       SW x   S  x   SE F
   For each skill with a shape he carries (the claymore: SWING, an arc of three, and SPLIT, a line of two; the fire axe: ROUND SWING,
   the three in front, rule 333), with the man's square pressed as a finger or a mouse presses it:
     picked   the swing is aimed at once (the page's own pend), at the man where it catches the most of theirs;
     lit      ON THE PIXELS of the board's canvas: every tile within two of him read against the same frame before the square was
              pressed: a tile counts as lit when its middle went red (the red over the green and blue rose); the set of lit tiles
              must equal FIGHT.shapeTiles(him, the aim, the skill) read fresh by this tool, tile for tile;
     tags     every man of theirs on a lit tile carries his chance (the hurt tag, or the receipt over the man aimed at), the number
              FIGHT.hitChance gives; his own man on a lit tile says SAFE; no other man carries a tag;
     turned   the mouse moved onto (laptop) or a finger on (phone) another man of theirs the swing reaches: the aim and the lit tiles
              follow him, read again on the pixels;
     swung    the lit man clicked or tapped: the fight's own log says exactly the men tagged were struck, his own man not.
   Writes <out>/swing.json and pictures <out>/<way>_<skill>_*.png. SWING_PLANT=1 serves the page with one tile more lit than the swing
   strikes (the tile one east and two south of him, which no swing from there can reach; on the glass at both sizes: the lit leg must see it); --before serves an old page for the before pictures (its legs are not judged).
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.join(__dirname, '..');
const WAY = process.argv[2] === 'phone' ? 'phone_portrait' : 'laptop', OUT = process.argv[3] || path.join(os.tmpdir(), 'fight_swing');
const BI = process.argv.indexOf('--before'), BEFORE = BI > 0 ? path.resolve(process.argv[BI + 1]) : null;
fs.mkdirSync(OUT, { recursive: true });
const { open } = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), a.join(' '));
const serve = {};
if (BEFORE) serve['/slices/BOHEMIA_FIGHT.html'] = BEFORE;
if (process.env.SWING_PLANT) {
  const src = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8'), a = 'tiles = FIGHT.shapeTiles(u, t, s), struck = FIGHT.shapeFoes(u, t, s), lit = {}';
  if (src.indexOf(a) < 0) throw new Error('SWING_PLANT: the fight no longer carries swingLit\'s line');
  const o = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'swingplant-')), 'BOHEMIA_FIGHT.html');
  fs.writeFileSync(o, src.replace(a, 'tiles = FIGHT.shapeTiles(u, t, s).concat([{ x: u.x + 1, y: u.y + 2 }]), struck = FIGHT.shapeFoes(u, t, s), lit = {}'));
  serve['/slices/BOHEMIA_FIGHT.html'] = o;
}
/* seven of theirs and one of his round him (dx, dy from him; y runs down the glass) */
const THEM = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1], [2, 0]], FRIEND = [1, 1];
const KITS = [{ weapon: 'greatsword', skills: ['Swing', 'Split'] }, { weapon: 'greataxe', skills: ['Round Swing'] }];

(async () => {
  const W = { way: WAY, plant: !!process.env.SWING_PLANT, before: !!BEFORE, runs: [] };
  const base = { seed: 5, speed: 1, kind: 'suburb', flat: true, deploy: false, formation: null, teach: false, band: THEM.map(() => 'brigand_thug') };
  const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: WAY, serve, arm: "try{localStorage.clear()}catch(e){}window.FIGHT_OPTS=" + JSON.stringify(base) + ';' });
  const p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e && e.message || e))); W.errs = errs;
  const touch = WAY !== 'laptop';
  try {
    await p.waitForFunction(() => typeof FIGHT_UI !== 'undefined' && FIGHT_UI.board && FIGHT.S.round && performance.now() > FIGHT_UI.openUntil, null, { timeout: 90000 });
    await p.evaluate(() => { window.FIGHT_DB_ROW = id => DB.weapons.rows.filter(r => r.id === id)[0]; });
    const mineNow = async () => { for (let i = 0; i < 120; i++) { const st = await p.evaluate(() => { const u = FIGHT.current(); return !u ? 'none' : u.side === 'you' && !FIGHT_UI.anim.length ? 'mine' : u.side === 'you' ? 'busy' : 'theirs'; });
      if (st === 'mine') return; if (st === 'theirs') await p.evaluate(() => { FIGHT_UI.skip = true; }); await p.waitForTimeout(150); } };
    const stage = async (wid) => { await mineNow();
      return p.evaluate(([wid, THEM, FRIEND]) => {
        const S = FIGHT.S, u = FIGHT.current(), them = S.units.filter(v => v.side === 'them'), mine = S.units.filter(v => v.side === 'you' && v !== u);
        let c = null;
        for (let y = 3; y < S.h - 3 && !c; y++) for (let x = 3; x < S.w - 4 && !c; x++) {
          let ok = true; for (let yy = y - 2; yy <= y + 2; yy++) for (let xx = x - 2; xx <= x + 3; xx++) if (!FIGHT._t.passable(xx, yy) || FIGHT.level(xx, yy) !== FIGHT.level(x, y)) ok = false;
          if (ok) c = { x: x, y: y }; }
        mine.forEach((v, i) => { if (i === 0) { v.x = c.x + FRIEND[0]; v.y = c.y + FRIEND[1]; v.fled = false; v.hp = v.hpMax = 999; } else { v.x = 0; v.y = i % S.h; } });
        them.forEach((v, i) => { if (i >= THEM.length) v.fled = true; else { v.x = c.x + THEM[i][0]; v.y = c.y + THEM[i][1]; v.hp = v.hpMax = 999; v.fled = false; v.dead = false; v.down = false; v.morale = 'Steady'; } });
        const w = Object.assign({}, FIGHT_DB_ROW(wid)); u.weapon = w; u.shield = null; u.loaded = true; u.ammo = null; u.disarmed = false;
        u.x = c.x; u.y = c.y; u.ap = u.apTurn; u.fat = 0; u.hp = u.hpMax = 999; u.morale = 'Steady';
        S.order = [u.id].concat(them.filter(v => !v.fled).map(v => v.id)); S.idx = 0; u.begun = true;
        say(''); FIGHT_UI.anim = []; FIGHT_UI.glide = null; FIGHT_UI.pend = null; FIGHT_UI.sweep = null; FIGHT_UI.skillMode = null; FIGHT_UI.pinched = false;
        fitNow(); UI.zoom = Math.max(UI.zoom, innerWidth < 600 ? 0.7 : 1); const q = aimAt(c.x + .5, c.y + .5); UI.cx = q[0]; UI.cy = q[1]; clampCam(); camLeft(); FIGHT_UI.pinched = true;
        hud(); return { u: u.id, c: c, them: them.filter(v => !v.fled).map(v => ({ id: v.id, x: v.x, y: v.y })), friend: mine[0] ? { id: mine[0].id, x: mine[0].x, y: mine[0].y } : null };
      }, [wid, THEM, FRIEND]); };
    /* THE PIXELS: the board's canvas read in device pixels. The frame before the square is pressed is kept in the page; after, for
       every tile within two of him, the share of its pixels that are EXACTLY the strike red laid over what was there before
       (after = before x (1 - a) + red x a, within 10 a channel, a the page's own SWING_FILL). The men stand in front of the ground in
       both frames, so a pixel under a man never matches; a health bar or a tag never makes that blend. A tile is lit at 1.5% or more
       (measured: a tile behind two men still shows 2.5% at its edges; every tile off the swing read 0), and 0.5% or less is dark */
    const keepBefore = () => p.evaluate(() => { window.__SWING_BEFORE = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height); });
    const grab = () => p.evaluate((c) => {
      const B = window.__SWING_BEFORE.data, A = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data, Wd = cv.width, Hd = cv.height;
      const hex = (FIGHT_UI.shapeLit && FIGHT_UI.shapeLit.red) || getComputedStyle(document.documentElement).getPropertyValue('--u-bad').trim() || '#c4553f';
      const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex), red = m ? [1, 2, 3].map(i => parseInt(m[i], 16)) : [196, 85, 63];
      const a = typeof SWING_FILL === 'number' ? SWING_FILL : 0.55, out = {};
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
        const x = c.x + dx, y = c.y + dy, T = mkTile(x, y), x0 = T.x0 * MKU, y0 = T.y0 * MKU, w = (T.x1 - T.x0) * MKU, h = (T.y1 - T.y0) * MKU;
        let n = 0, hit = 0;
        for (let j = Math.round(y0 + h * .08); j < y0 + h * .92; j += 2) for (let i = Math.round(x0 + w * .08); i < x0 + w * .92; i += 2) {
          if (i < 0 || j < 0 || i >= Wd || j >= Hd) continue; const k = (j * Wd + i) * 4; n++;
          let ok = true; for (let ch = 0; ch < 3; ch++) if (Math.abs(A[k + ch] - (B[k + ch] * (1 - a) + red[ch] * a)) > 10) { ok = false; break; }
          if (ok && Math.abs(A[k] - B[k]) + Math.abs(A[k + 1] - B[k + 1]) + Math.abs(A[k + 2] - B[k + 2]) > 12) hit++; }   /* and it changed (a red that was already there is not lit) */
        out[x + ',' + y] = n ? Math.round(hit / n * 1000) / 1000 : 0; }
      return out; }, stageC);
    let stageC = null;
    const litOf = (frac) => { const lit = [], dim = [];
      Object.keys(frac).forEach(k => { if (frac[k] >= 0.015) lit.push(k); else if (frac[k] > 0.005) dim.push(k); });
      return { lit: lit.sort(), dim: dim.sort(), frac }; };
    const want = (aimId, skill) => p.evaluate(([aimId, skill]) => { const u = FIGHT.current(), t = FIGHT.byId(aimId), s = FIGHT.sweepSkill(u.weapon, skill);
      return { tiles: FIGHT.shapeTiles(u, t, s).map(q => q.x + ',' + q.y).sort(), foes: FIGHT.shapeFoes(u, t, s).map(v => v.id).sort(),
        chance: Object.fromEntries(FIGHT.shapeFoes(u, t, s).map(v => [v.id, FIGHT.hitChance(u, v, s).chance])) }; }, [aimId, skill]);
    const page = () => p.evaluate(() => {
      const tags = [...document.querySelectorAll('#hurts .hurt')].filter(e => e.getClientRects().length && getComputedStyle(e).display !== 'none').map(e => ({ id: e.dataset.id, t: e.textContent, safe: e.classList.contains('safe') }));
      const pk = document.getElementById('pick'), pd = FIGHT_UI.pend;
      return { aim: pd && pd.target ? pd.target.id : null, sweep: pd && pd.sweep || null, picked: !!(pd && pd.picked), lit: FIGHT_UI.shapeLit, tags,
        pick: pk && pk.style.display !== 'none' ? pk.textContent : '', say: document.getElementById('say').innerText, big: (document.getElementById('bend') || { innerText: '' }).innerText.replace(/\s+/g, ' ').trim() }; });
    const at = id => p.evaluate(i => { const v = FIGHT.byId(i); return { x: sx((v.x + .5) * FIGHT_UI.tw), y: sy((v.y + .5) * FIGHT_UI.th) }; }, id);
    const sqOf = name => p.evaluate(n => { const b = document.querySelector('#skills button[data-sweep="' + n + '"]'); if (!b) return null; const r = b.getBoundingClientRect(); return r.width ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }, name);
    const press = async (q) => { if (touch) await p.touchscreen.tap(q.x, q.y); else await p.mouse.click(q.x, q.y); };
    const judge = async (st, skill, tagN) => {
      const pg = await page(), w = pg.aim ? await want(pg.aim, skill) : { tiles: [], foes: [], chance: {} };
      const lit = litOf(await grab());
      const near = w.tiles.filter(k => st.box.indexOf(k) >= 0);
      /* the tags: every foe on the swing his chance (his hurt tag, or the receipt over the man aimed at); his own man SAFE; nobody else */
      const tagged = {}; pg.tags.forEach(t => { tagged[String(t.id)] = t; });
      const foeOk = w.foes.length > 0 && w.foes.every(id => String(id) === String(pg.aim) ? new RegExp('\\b' + w.chance[id] + '%').test(pg.pick) : !!tagged[String(id)] && new RegExp('^' + w.chance[id] + '% ').test(tagged[String(id)].t));
      const fr = st.friend && w.tiles.indexOf(st.friend.x + ',' + st.friend.y) >= 0;
      const fid = String(st.friend.id), safeOk = fr ? !!(tagged[fid] && tagged[fid].safe && /SAFE/.test(tagged[fid].t)) : !tagged[fid];
      const extra = pg.tags.filter(t => !t.safe && w.foes.map(String).indexOf(String(t.id)) < 0).map(t => t.id);
      return { skill, aim: pg.aim, sweep: pg.sweep, picked: pg.picked, want: w.tiles, wantFoes: w.foes, lit: lit.lit, frac: lit.frac, litOk: JSON.stringify(lit.lit) === JSON.stringify(near.sort()) && !lit.dim.length, dim: lit.dim,
        dataOk: !!pg.lit && JSON.stringify(pg.lit.tiles.map(q => q.x + ',' + q.y).sort()) === JSON.stringify(w.tiles), foeOk, safeOk, friendIn: fr, extra, tags: pg.tags.map(t => t.t), pick: pg.pick, say: pg.say.replace(/\s+/g, ' ').slice(0, 160), big: pg.big };
    };
    for (const kit of KITS) for (const skill of kit.skills) {
      const s0 = await stage(kit.weapon); stageC = s0.c;
      await p.waitForTimeout(700);
      await keepBefore(); const st = { friend: s0.friend, box: [] };
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) st.box.push((s0.c.x + dx) + ',' + (s0.c.y + dy));
      const R = { weapon: kit.weapon, skill, c: s0.c };
      const sq = await sqOf(skill); R.square = !!sq;
      if (!sq) { W.runs.push(R); log(WAY, skill, 'NO SQUARE'); continue; }
      await press(sq); if (!touch) await p.mouse.move(sq.x, sq.y - 2);
      await p.waitForTimeout(600);
      R.picked = await judge(st, skill);
      /* the most it catches, read off the fight: is the man it was aimed at one of the best? */
      R.picked.best = await p.evaluate(([skill]) => { const u = FIGHT.current(), s = FIGHT.sweepSkill(u.weapon, skill);
        const n = FIGHT.S.units.filter(t => t.side !== u.side && FIGHT.onField(t) && FIGHT.canSweep(u, t, skill)).map(t => FIGHT.shapeFoes(u, t, s).length); return Math.max.apply(null, n.concat([0])); }, [skill]);
      R.picked.caught = R.picked.wantFoes.length;
      await p.screenshot({ path: path.join(OUT, (BEFORE ? 'before_' : '') + WAY + '_' + skill.replace(/\s+/g, '_').toLowerCase() + '_picked.png'), scale: 'css' });
      /* turn it: another man of theirs it reaches, the one whose swing differs most from this one */
      const other = await p.evaluate(([skill, aim]) => { const u = FIGHT.current(), s = FIGHT.sweepSkill(u.weapon, skill), a = FIGHT.byId(aim);
        const mine = a ? FIGHT.shapeTiles(u, a, s).map(q => q.x + ',' + q.y) : [];
        const c = FIGHT.S.units.filter(t => t.side !== u.side && FIGHT.onField(t) && t !== a && FIGHT.canSweep(u, t, skill))
          .map(t => ({ id: t.id, d: FIGHT.shapeTiles(u, t, s).filter(q => mine.indexOf(q.x + ',' + q.y) < 0).length })).sort((x, y) => y.d - x.d);
        return c.length ? c[0].id : null; }, [skill, R.picked.aim]);
      if (other !== null) {
        const q = await at(other);
        if (touch) await p.touchscreen.tap(q.x, q.y); else { await p.mouse.move(q.x - 30, q.y + 30); await p.mouse.move(q.x, q.y, { steps: 4 }); }
        await p.waitForTimeout(600);
        R.turned = await judge(st, skill); R.turned.to = other;
        await p.screenshot({ path: path.join(OUT, (BEFORE ? 'before_' : '') + WAY + '_' + skill.replace(/\s+/g, '_').toLowerCase() + '_turned.png'), scale: 'css' });
      }
      /* across his own man: a man of theirs whose swing covers the tile his own man stands on (the round swing aimed east, the swing
         aimed south): turned on him, his own man says SAFE; and this is the swing that is swung, so the log shows him passed over */
      const across = s0.friend ? await p.evaluate(([skill, f]) => { const u = FIGHT.current(), s = FIGHT.sweepSkill(u.weapon, skill);
        const c = FIGHT.S.units.filter(t => t.side !== u.side && FIGHT.onField(t) && FIGHT.canSweep(u, t, skill) && FIGHT.shapeTiles(u, t, s).some(q => q.x === f.x && q.y === f.y));
        return c.length ? c[0].id : null; }, [skill, s0.friend]) : null;
      if (across !== null) {
        const q = await at(across);
        if (touch) await p.touchscreen.tap(q.x, q.y); else { await p.mouse.move(q.x + 30, q.y - 30); await p.mouse.move(q.x, q.y, { steps: 4 }); }
        await p.waitForTimeout(600);
        R.across = await judge(st, skill); R.across.to = across;
        await p.screenshot({ path: path.join(OUT, (BEFORE ? 'before_' : '') + WAY + '_' + skill.replace(/\s+/g, '_').toLowerCase() + '_across_his_man.png'), scale: 'css' });
        log(WAY, skill, 'across', JSON.stringify({ aim: R.across.aim, lit: R.across.lit, want: R.across.want.filter(k => st.box.indexOf(k) >= 0), litOk: R.across.litOk, foeOk: R.across.foeOk, safeOk: R.across.safeOk, friendIn: R.across.friendIn, tags: R.across.tags }));
      }
      /* swing it: the lit man pressed */
      const last = R.across || R.turned || R.picked, aimNow = last.aim, tagNow = last.wantFoes;
      const n0 = await p.evaluate(() => FIGHT.S.log.length);
      if (aimNow !== null) { const q = await at(aimNow); await press(q); }
      for (let i = 0; i < 60; i++) { if (await p.evaluate(() => !FIGHT_UI.anim.length)) break; await p.waitForTimeout(100); }
      await p.waitForTimeout(500);
      const hit = await p.evaluate(([n0, me]) => FIGHT.S.log.slice(n0).filter(e => e.t === 'attack' && e.id === me).map(e => e.to), [n0, s0.u]);
      R.swung = { struck: [...new Set(hit)].sort(), want: tagNow.slice().sort(), friendStruck: s0.friend ? hit.indexOf(s0.friend.id) >= 0 : false };
      R.swung.ok = JSON.stringify(R.swung.struck) === JSON.stringify(R.swung.want) && !R.swung.friendStruck;
      log(WAY, skill, 'picked', JSON.stringify({ aim: R.picked.aim, lit: R.picked.lit, want: R.picked.want.filter(k => st.box.indexOf(k) >= 0), litOk: R.picked.litOk, foeOk: R.picked.foeOk, safeOk: R.picked.safeOk, caught: R.picked.caught, best: R.picked.best }));
      if (R.turned) log(WAY, skill, 'turned', JSON.stringify({ aim: R.turned.aim, lit: R.turned.lit, want: R.turned.want.filter(k => st.box.indexOf(k) >= 0), litOk: R.turned.litOk, foeOk: R.turned.foeOk, safeOk: R.turned.safeOk }));
      log(WAY, skill, 'swung', JSON.stringify(R.swung));
      W.runs.push(R);
    }
  } catch (e) { W.threw = String(e && e.stack || e).slice(0, 600); log('THREW', W.threw); }
  fs.writeFileSync(path.join(OUT, 'swing.json'), JSON.stringify(W, null, 1));
  log('errors', errs.length, errs.slice(0, 2).join(' | '));
  await d.close();
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
