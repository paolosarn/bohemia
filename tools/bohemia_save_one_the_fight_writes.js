/* SAVE ONE 12/14 (VAMILY rule 646, ask row 1180; Paolo 12/14: 'if i refresh the page or leave the game and come back before a fight is
   over like even at the success screen that it will redo the fight... it needs to just not save my guy dying and redo the fight').
   THE MAP OF EVERY WRITE: his late save (day 52, 44,000 batteries, ten killers: the coordinator's late-save seeding), a road fight
   handed over through the map's one door, a man of his killed, AUTO to the end, the success screen, LOOT ALL, LEAVE, the map on the
   glass again. Every write to localStorage, sessionStorage, IndexedDB and cookies from EVERY frame (the shell, the map, the fight, the
   end screen) is logged with the phase it fell in, the frame and the line that made it, and each written key is checked against the
   fight's start record (engine/bohemia_fight_start.js): is it put back at a refresh, or does it ESCAPE?
   node tools/bohemia_save_one_the_fight_writes.js [profile] [out.json] */
'use strict';
const path = require('path'), fs = require('fs');
const D = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const PROFILE = process.argv[2] || 'phone_portrait', OUT = process.argv[3] || null;
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
const ARM = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}\n" + `
(function(){ try {
  var where = (location.pathname.split('/').pop() || '?');
  function log(op, k, v){ try { var T = window.top; if (!T.__W) T.__W = []; var st = ''; try { st = (new Error().stack || '').split('\\n').slice(3, 5).map(function(s){ return s.trim().replace(/https?:\\/\\/[^/]+\\//g, '').replace(/^at /, ''); }).join(' < '); } catch (e) {}
    T.__W.push({ ph: T.__PH || 'boot', f: where, op: op, k: String(k), n: v == null ? 0 : String(v).length, st: st.slice(0, 220), t: Date.now() }); } catch (e) {} }
  var P = Storage.prototype, si = P.setItem, ri = P.removeItem, cl = P.clear;
  P.setItem = function(k, v){ log((this === window.sessionStorage ? 'S' : 'L') + 'set', k, v); return si.apply(this, arguments); };
  P.removeItem = function(k){ log((this === window.sessionStorage ? 'S' : 'L') + 'del', k, null); return ri.apply(this, arguments); };
  P.clear = function(){ log((this === window.sessionStorage ? 'S' : 'L') + 'clear', '*', null); return cl.apply(this, arguments); };
  if (window.IDBFactory) { var io = IDBFactory.prototype.open; IDBFactory.prototype.open = function(n){ log('idb', n, ''); return io.apply(this, arguments); }; }
  var cd = Object.getOwnPropertyDescriptor(Document.prototype, 'cookie'); if (cd && cd.set) Object.defineProperty(Document.prototype, 'cookie', { configurable: true, get: cd.get, set: function(v){ log('cookie', String(v).split('=')[0], v); return cd.set.call(this, v); } });
} catch (e) {} })();`;
(async () => {
  const d = await D.open({ profile: PROFILE, fog: false, engage: true, arm: ARM });
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const ph = (p) => page.evaluate((x) => { window.__PH = x; }, p);
  const out = { profile: PROFILE, phases: [] };
  try {
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H]) => {
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES]);
    await page.waitForTimeout(6000);
    /* the storage as it stands on the map before the fight: every key, its size, and whether the start record would copy it */
    out.before = await page.evaluate(() => { const L = localStorage, F = window.BohemiaFightStart, rows = []; let all = 0, game = 0, his = 0;
      for (let i = 0; i < L.length; i++) { const k = L.key(i), v = L.getItem(k) || '', n = k.length + v.length; all += n;
        const g = /^boh/i.test(k), h = F && F.HIS.test(k); if (g && !h) game += n; if (g && h) his += n; rows.push({ k, n, game: g, his: !!h }); }
      return { keys: rows.length, chars: all, gameChars: game, hisChars: his, rows: rows.sort((a, b) => b.n - a.n) }; });
    await ph('handover');
    const ffr = await D.roadFightOffTheTown(d, null, 90000);
    if (!ffr) throw new Error('no road fight handed over');
    await page.waitForFunction(() => !window.BohemiaFightLoad || BohemiaFightLoad.state() === 'off', null, { timeout: 60000 }).catch(() => null);   /* the board on the glass */
    await ph('fight');
    out.record = await page.evaluate(() => { const v = localStorage.getItem('bohemia.fight.start.v1'); if (!v) return { none: true, full: window.__FIGHT_START_FULL || null }; const R = JSON.parse(v); return { chars: v.length, n: R.n, why: R.d && R.d.why, at: R.at }; });
    /* a man of his dies the way a fight kills him, then AUTO plays it out */
    await ffr.evaluate(() => { const y = FIGHT.S.units.filter(u => u.side === 'you' && !u.main && !u.dead); if (y[0]) { y[0].hp = 0; y[0].dead = true; } });
    await ffr.evaluate(() => { try { if (!UI.auto) document.getElementById('bauto').click(); } catch (e) {} });
    /* WIN=1: AUTO ten seconds (his men take kills), then the win (a won fight writes the levels, the perks, the kill tally and the loot a loss never does) */
    const WIN = process.env.WIN === '1';
    let res = null; for (let i = 0; i < (WIN ? 20 : 360) && !res; i++) { await page.waitForTimeout(500); res = await ffr.evaluate(() => FIGHT.S.over ? FIGHT.S.result : null).catch(() => null); if (!res && i % 30 === 29) await ffr.evaluate(() => { try { if (!UI.auto) document.getElementById('bauto').click(); } catch (e) {} }).catch(() => {}); }
    out.byAuto = res;
    if (res !== 'won') await ffr.evaluate(() => { FIGHT.S.units.forEach(u => { if (u.side === 'them') u.dead = true; }); FIGHT.S.over = true; FIGHT.S.result = 'won'; showOver('won'); }).catch(() => {});
    await ph('over');
    for (let i = 0; i < 60; i++) { await page.waitForTimeout(500); if (await page.evaluate(() => !!(window.SPOILS && SPOILS.frame))) break; }
    await page.waitForTimeout(3000);
    await ph('spoils');
    await page.waitForTimeout(1500);
    await ph('lootall');
    const sp = page.frames().find(f => /BOHEMIA_SPOILS_SCREEN/.test(f.url()));
    out.lootAll = sp ? await sp.evaluate(() => { const b = document.getElementById('lootall'); if (!b || b.disabled) return 'no loot'; b.click(); return 'pressed'; }).catch(e => 'ERR ' + e) : 'no spoils frame';
    await page.waitForTimeout(2500);
    await ph('leave');
    if (sp) await sp.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => /^LEAVE$/.test((x.textContent || '').trim())); if (b) b.click(); }).catch(() => {});
    await page.waitForTimeout(400);
    if (await page.evaluate(() => !!window.CITYFIGHT)) await page.evaluate(() => { try { spoilsLeave(); } catch (e) {} });
    for (let i = 0; i < 60; i++) { await page.waitForTimeout(250); if (await page.evaluate(() => !window.CITYFIGHT)) break; }
    await ph('home');
    for (let i = 0; i < 40; i++) { await page.waitForTimeout(250); if (await page.evaluate(() => !localStorage.getItem('bohemia.fight.start.v1'))) break; }
    out.clearedAfter = await page.evaluate(() => !localStorage.getItem('bohemia.fight.start.v1'));
    await ph('after');
    await page.waitForTimeout(6000);
    const W = await page.evaluate(() => window.__W || []);
    const HIS = await page.evaluate(() => window.BohemiaFightStart ? BohemiaFightStart.HIS.source : null);
    const his = HIS ? new RegExp(HIS, 'i') : /$^/;
    const byKey = {};
    W.filter(w => w.ph !== 'boot').forEach(w => { const r = byKey[w.op + ' ' + w.k] || (byKey[w.op + ' ' + w.k] = { op: w.op, k: w.k, n: 0, phases: {}, frames: {}, st: w.st, max: 0 });
      r.n++; r.phases[w.ph] = (r.phases[w.ph] | 0) + 1; r.frames[w.f] = 1; r.max = Math.max(r.max, w.n);
      r.covered = w.op[0] !== 'L' ? false : (/^boh/i.test(w.k) && !his.test(w.k)) || w.k === 'bohemia.fight.start.v1'; });
    out.writes = Object.values(byKey).sort((a, b) => (a.covered === b.covered ? 0 : a.covered ? 1 : -1) || b.n - a.n);
    out.escapes = out.writes.filter(r => !r.covered && r.k !== 'bohemia.fight.start.v1' && Object.keys(r.phases).some(p => p !== 'after' && p !== 'boot'));
    out.errs = errs.slice(0, 8);
    out.raw = W.filter(w => w.ph !== 'boot');
  } catch (e) { out.err = String(e).slice(0, 400); }
  console.log('BEFORE: ' + (out.before ? out.before.keys + ' keys, ' + out.before.chars + ' chars; the game\'s ' + out.before.gameChars + '; game keys the record skips as his: ' + out.before.hisChars : '-'));
  if (out.before) out.before.rows.filter(r => r.game && r.his).forEach(r => console.log('  SKIPPED AS HIS: ' + r.k + ' ' + r.n));
  if (out.before) out.before.rows.filter(r => !r.game).forEach(r => console.log('  NOT A GAME KEY: ' + r.k + ' ' + r.n));
  console.log('RECORD: ' + JSON.stringify(out.record) + '  AUTO: ' + out.byAuto + '  LOOT ALL: ' + out.lootAll + '  cleared after the map: ' + out.clearedAfter);
  (out.writes || []).forEach(r => console.log((r.covered ? '  put back ' : '  ESCAPES  ') + r.op + ' ' + r.k + ' x' + r.n + ' ' + JSON.stringify(r.phases) + ' ' + Object.keys(r.frames).join(',') + ' ' + r.max + '  @ ' + r.st));
  console.log('ESCAPES before the map: ' + (out.escapes || []).length + (out.err ? '  ERR ' + out.err : ''));
  if (OUT) fs.writeFileSync(OUT, JSON.stringify(out, null, 1));
  await d.close();
})();
