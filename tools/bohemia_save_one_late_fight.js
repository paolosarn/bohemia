/* SAVE ONE 12/14 (VAMILY rule 646, ask row 1180): one way to play HIS LATE SAVE into a fight and out of it, shared by the two gates
   (gates/a_fight_counts_only_on_the_map_gate.js, gates/a_fight_on_the_map_is_kept_gate.js) and the write map
   (tools/bohemia_save_one_the_fight_writes.js). The late save is the coordinator's (tools/bohemia_coordinator_late_save_eyes.js): the
   Church start, day 52, ten killers at level 8 and 9, 44,000 batteries, 2,700 renown.
   THE BOOT'S OWN EYE: an init script in every page the game opens catches the moment engine/bohemia_fight_start.js has run (the shell's
   FIRST script, the one that puts every key back) and copies the whole storage right then, before any other script of the game has
   read or written a key (window.__BOOT_KEYS). So 'nothing of the fight survived' is read off the storage itself, not off what the game
   says about it. */
'use strict';
const path = require('path');
const D = require(path.join(__dirname, 'bohemia_drive_the_demo.js'));
const HIRES = [['THE ROAD KNIGHT','hedge_knight',9],['THE BLADE','swordmaster',8],['THE GUN FOR HIRE','sellsword',9],['OLD SARGE','retired_soldier',8],['WILD ONE','wildman',8],['THE PIT','gladiator',8],['THE HUNTER','hunter',8],['THE BUTCHER','butcher',7],['THE MASON','mason',7]];
const KEY = 'bohemia.fight.start.v1';
const ARM = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}\n" + `
(function(){ if (window !== window.top) return; var v;
  try { Object.defineProperty(window, 'BohemiaFightStart', { configurable: true, get: function(){ return v; }, set: function(x){ v = x;
    try { Object.defineProperty(window, 'BohemiaFightStart', { configurable: true, writable: true, enumerable: true, value: x }); } catch (e) {}
    var snap = function(){ try { var L = localStorage, o = {}; for (var i = 0; i < L.length; i++) { var k = L.key(i); o[k] = L.getItem(k); } window.__BOOT_KEYS = o; window.__BOOT_KEYS_AT = Date.now(); } catch (e) { window.__BOOT_KEYS = { __err: String(e) }; } };
    try { queueMicrotask(snap); } catch (e) { Promise.resolve().then(snap); } } }); } catch (e) {}
  /* and the first moment this page shows HIS MAP on the glass (the title gone, no fight, the map's frame showing in map mode) */
  var iv = setInterval(function(){ try { if (window.__MAP_FIRST_AT) { clearInterval(iv); return; }
    var cf = document.getElementById('cityFrame'), ti = document.getElementById('title'), fr = document.getElementById('front');
    if (!window.CITYFIGHT && !document.getElementById('fightFrame') && cf && cf.offsetParent !== null && cf.contentWindow && cf.contentWindow.mapMode && cf.contentWindow.mapMode() === 'city'
      && !(ti && !ti.classList.contains('gone')) && !(fr && getComputedStyle(fr).display !== 'none')) window.__MAP_FIRST_AT = Date.now(); } catch (e) {} }, 100);
})();`;

const wait = (ms) => new Promise(r => setTimeout(r, ms));
async function waitFor(fn, ms, every) { const t = Date.now(); while (Date.now() - t < ms) { try { const v = await fn(); if (v) return v; } catch (e) {} await wait(every || 250); } return null; }

/* the late save, seeded once on a fresh phone; every reopen after it is the same phone */
async function late(profile) {
  const d = await D.open({ profile, fog: false, engage: true, keepCards: true, arm: ARM });
  await d.fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
  await d.fr.evaluate(([H]) => {
    localStorage.setItem('bohemia.hired.v1', JSON.stringify(H.map(h => ({ name: h[0], background: h[1], level: h[2] }))));
    try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
    DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
    loopSettleBats(44000, 'late save');
  }, [HIRES]);
  await d.page.waitForTimeout(6000);
  return d;
}
/* the phone kills the tab ('crash': chrome://crash, no pagehide, no last word) or he closes it ('close': pagehide, unload, the map's
   own flush on the way out, exactly what a refresh does to storage); then the game opened again on the same phone, through CONTINUE */
async function reopen(d, how, profile) {
  if (how === 'crash') { try { await d.page.goto('chrome://crash', { timeout: 5000 }); } catch (e) {} }
  else { try { await d.page.close({ runBeforeUnload: true }); } catch (e) {} }
  await wait(1500);
  return D.open({ again: d, profile, keepCards: true, engage: true });
}
const record = (d) => d.page.evaluate((K) => { try { const R = JSON.parse(localStorage.getItem(K) || 'null'); return R ? { at: R.at, n: R.n, why: R.d && R.d.why, won: !!R.won, keys: R.keys, restored: R.restored | 0 } : null; } catch (e) { return { err: String(e) }; } }, KEY);
async function fightFrame(d) { const h = await d.page.$('#fightFrame'); const c = h && await h.contentFrame(); if (!c) return null; return (await c.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!FIGHT.S.board && FIGHT.S.units.length > 0).catch(() => false)) ? c : null; }
/* the board on the glass the way a player first sees it: the fight's page up AND the loading reel cut (slices/bohemia_fight_drone.js).
   MEASURED 12/14: a fight ended in the first second, under the reel, leaves the reel waiting on its 45 s timeout over the map (its
   readiness reads the fight's page, which is gone), and the shell rightly does not count the fight while the reel is on the glass */
async function boardOn(d, ms) { const ff = await waitFor(() => fightFrame(d), ms || 120000, 300); if (!ff) return null;
  await waitFor(() => d.page.evaluate(() => !window.BohemiaFightLoad || BohemiaFightLoad.state() === 'off'), 60000, 200); return ff; }
/* what the fight is: its round, the line, his men (name, hit points, dead) and theirs (kinds) */
const fightRead = (ff) => ff.evaluate(() => ({ round: FIGHT.S.round, deploy: !!FIGHT.S.deploy, over: FIGHT.S.over ? FIGHT.S.result : null,
  you: FIGHT.S.units.filter(u => u.side === 'you' && !u.staff && !u.dog).map(u => ({ name: String(u.name || '').toUpperCase(), hp: u.hp, dead: !!u.dead, main: !!u.main })),
  them: FIGHT.S.units.filter(u => u.side === 'them').map(u => u.kind || u.arch || u.name).sort().join(',') })).catch(() => null);
/* the map's one door: a road party hands him over (the meet answered by the checker's ENGAGE, as a player answers it) */
async function handOver(d) {
  await d.fr.evaluate(D.offTheTown).catch(() => null);
  for (let i = 0; i < 60; i++) {
    const ok = await d.fr.evaluate(() => { try { return !!roadContactFight({ id: 'toll_crew', name: 'the toll crew', seq: 1 }); } catch (e) { return false; } }).catch(() => false);
    if (ok) break; await d.page.waitForTimeout(1000);
  }
  return waitFor(() => d.page.evaluate(() => !!window.CITYFIGHT), 30000, 100);
}
/* the map ON THE GLASS, read here and not asked of the shell: no fight page, no end screen, no loading reel, no way home, no held board,
   the map's frame showing in its map mode */
const onGlass = (d, anyMode) => d.page.evaluate((anyMode) => { try {
  if (window.CITYFIGHT || document.getElementById('fightFrame') || document.getElementById('spoilsdoor')) return false;
  if (window.BohemiaFightLoad && BohemiaFightLoad.state() !== 'off') return false;
  if (window.BohemiaMotion && (BohemiaMotion.dive.state() !== 'off' || (BohemiaMotion.campHold && BohemiaMotion.campHold.on()))) return false;
  if (window.NFC && NFC.state !== 'off') return false;
  const cf = document.getElementById('cityFrame'); return !!cf && cf.offsetParent !== null && !!cf.contentWindow && (anyMode || (!!cf.contentWindow.mapMode && cf.contentWindow.mapMode() === 'city'));
} catch (e) { return false; } }, !!anyMode).catch(() => false);
/* THE WAY HOME, watched from inside the page every 10 ms (a look from here crosses to a busy page and comes back a second later, too
   coarse to see a record that goes a beat before the map shows): each sample, the record there or not and the map on the glass or not,
   the same reading as onGlass. Start it before the press that sends him home; read it when the record has gone. */
const homeWatchStart = (d, anyMode) => d.page.evaluate(([K, anyMode]) => {
  const glass = () => { try {
    if (window.CITYFIGHT || document.getElementById('fightFrame') || document.getElementById('spoilsdoor')) return false;
    if (window.BohemiaFightLoad && BohemiaFightLoad.state() !== 'off') return false;
    if (window.BohemiaMotion && (BohemiaMotion.dive.state() !== 'off' || (BohemiaMotion.campHold && BohemiaMotion.campHold.on()))) return false;
    if (window.NFC && NFC.state !== 'off') return false;
    const cf = document.getElementById('cityFrame'); return !!cf && cf.offsetParent !== null && !!cf.contentWindow && (anyMode || (!!cf.contentWindow.mapMode && cf.contentWindow.mapMode() === 'city'));
  } catch (e) { return false; } };
  const W = window.__HOMEWATCH = { t0: performance.now(), rows: [] };
  W.iv = setInterval(() => { const rec = !!localStorage.getItem(K); W.rows.push([Math.round(performance.now() - W.t0), rec ? 1 : 0, glass() ? 1 : 0]); if (!rec) clearInterval(W.iv); }, 10);
  return true; }, [KEY, !!anyMode]);
const homeWatchRead = async (d, ms) => {
  await waitFor(() => d.page.evaluate(() => { const W = window.__HOMEWATCH; return !!W && W.rows.length > 0 && W.rows[W.rows.length - 1][1] === 0; }), ms || 20000, 200);
  const rows = await d.page.evaluate(() => { const W = window.__HOMEWATCH; if (W) clearInterval(W.iv); return W ? W.rows : []; }).catch(() => []);
  const early = rows.filter(r => r[1] === 0 && r[2] === 0), firstGlass = rows.find(r => r[2] === 1), gone = rows.find(r => r[1] === 0);
  return { rows: rows.length, early: early.length, glassAt: firstGlass ? firstGlass[0] : null, goneAt: gone ? gone[0] : null, wayHome: rows.filter(r => r[1] === 1 && r[2] === 0).length };
};
/* a man of his falls through the fight's own fall(), and dies */
const killOne = (ff, name) => ff.evaluate((N) => { const u = FIGHT.S.units.find(v => v.side === 'you' && String(v.name || '').toUpperCase() === N); const foe = FIGHT.S.units.find(v => v.side === 'them' && !v.dead);
  if (!u) return null; try { FIGHT._t.fall(u, foe || null); } catch (e) {} u.hp = 0; u.dead = true; u.down = false; return { name: N, dead: u.dead }; }, name);
const startLine = (ff) => ff.evaluate(() => { try { if (FIGHT.S.deploy) fightNow(); } catch (e) {} return !FIGHT.S.deploy; }).catch(() => false);
const autoOn = (ff) => ff.evaluate(() => { try { if (!UI.auto) document.getElementById('bauto').click(); } catch (e) {} return !!UI.auto; }).catch(() => false);
const win = (ff) => ff.evaluate(() => { FIGHT.S.units.forEach(u => { if (u.side === 'them') { u.dead = true; u.hp = 0; } }); FIGHT.S.over = true; FIGHT.S.result = 'won'; try { showOver('won'); } catch (e) {} return true; }).catch(() => false);
const spoilsFrame = (d) => d.page.frames().find(f => /BOHEMIA_SPOILS_SCREEN/.test(f.url())) || null;
async function toSpoils(d) { return waitFor(async () => (await d.page.evaluate(() => !!(window.SPOILS && SPOILS.frame && SPOILS.d))) && spoilsFrame(d) && await spoilsFrame(d).evaluate(() => !!document.getElementById('lootall')).catch(() => false), 30000, 200); }
const lootAll = (d) => { const sp = spoilsFrame(d); return sp ? sp.evaluate(() => { const b = document.getElementById('lootall'); if (!b || b.disabled) return 'nothing to take'; b.click(); return 'pressed'; }).catch(e => 'ERR ' + e) : Promise.resolve('no end screen'); };
const leave = async (d) => { const sp = spoilsFrame(d); let by = null;
  if (sp) by = await sp.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => /^LEAVE$/i.test((x.textContent || '').trim())); if (!b) return null; b.click(); return 'LEAVE'; }).catch(() => null);
  if (!by) { await d.page.evaluate(() => { try { spoilsLeave(); } catch (e) {} }); by = 'spoilsLeave'; }
  return by; };
/* every game key at the boot's first moment against the bell: the keys the fight changed, made or took that are not as they were */
function againstTheBell(boot, bell, HIS) {
  const his = new RegExp(HIS, 'i'), out = [];
  if (!boot || !bell) return ['no ' + (!boot ? 'boot copy' : 'bell')];
  Object.keys(bell).forEach(k => { if (his.test(k)) return; if (boot[k] !== bell[k]) out.push((boot[k] == null ? 'GONE ' : 'CHANGED ') + k); });
  Object.keys(boot).forEach(k => { if (k === KEY || !/^boh/i.test(k) || his.test(k)) return; if (!(k in bell)) out.push('MADE ' + k); });
  return out;
}
module.exports = { D, KEY, ARM, late, reopen, record, fightFrame, boardOn, fightRead, handOver, onGlass, homeWatchStart, homeWatchRead, killOne, startLine, autoOn, win, toSpoils, lootAll, leave, againstTheBell, waitFor, wait, spoilsFrame };
