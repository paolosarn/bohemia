#!/usr/bin/env node
/* ============================================================================
   SOUNDS SEVEN: WHO IS SILENT WHEN HE HITS THEM (VAMILY rule 575, Paolo 12/7: 'The enemies and the animals that I hit also have to
   make noise too when I hit them, dumbass.'). MEASURE FIRST, in the page he plays.

   The demo (or the alpha), booted through its front door by the one driver (tools/bohemia_drive_the_demo.js), a fight opened by the
   shell's own door (nfOpen, the map's hand-over with a rolled band: party.band, which the shell hands the fight as it is) against a
   chosen band, played on AUTO to the end. In the SHELL (the top window, where every sound is played) every fight sound the fight
   posts is caught after the shell's own dispatcher heard it, with what each player did with it: the deaths' (DEATH.heard), the
   punch's (PUNCH.heard: the blow, the weight, the cry) and the bullets' (BULLET.heard), the voices each one actually started (their
   own play logs, by count), and the old fallback (playSFX) when none claimed it.
   Then, for every blow that LANDED on one of THEIRS (melee_hit, vital, hit; 'who' an enemy id): did a cry for that enemy play
   (grunt_, groan_, hurt_, or the voice SOUNDS SEVEN names for it), and for every one of theirs killed, did a death cry play.

   node tools/bohemia_sounds_seven_struck_probe.js --out <dir> [--profile phone_portrait|laptop] [--alpha] [--bands people,canines,...]
        [--secs 150]
   Nothing in the game reads this; every number is the game as it is.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const D = require('./bohemia_drive_the_demo.js');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const OUT = arg('--out', '/tmp/sounds7_probe');
const PROFILE = arg('--profile', 'phone_portrait');
const ALPHA = process.argv.includes('--alpha');
const SECS = +arg('--secs', 150);

/* every kind he can meet: people of several factions, and every beast row the fight fields (the wiki's four the road deals, and
   bohemia_enemies.json's twenty), a few kinds a fight so each kind is struck often */
const BANDS = {
  people: ['brigand_thug', 'brigand_raider', 'house_shield', 'water_needle', 'keeper_feral', 'casino_doorman'],
  canines: ['direwolf', 'hyena', 'coyote', 'frenzied_direwolf', 'frenzied_hyena'],
  cats: ['mountain_lion', 'sabre_tooth', 'american_lion', 'american_cheetah', 'pleistocene_jaguar'],
  biters: ['feral_hog', 'short_faced_bear', 'ground_sloth', 'teratorn'],
  horns: ['camelops', 'feral_bull', 'ancient_bison', 'long_horned_bison', 'shrub_ox'],
  hooves: ['ice_age_horse', 'stilt_legged_horse', 'large_headed_llama', 'harringtons_goat', 'columbian_mammoth']
};
const WANT = arg('--bands', Object.keys(BANDS).join(',')).split(',');
fs.mkdirSync(OUT, { recursive: true });
const LOG = path.join(OUT, 'run_' + PROFILE + '.log');
const log = (...a) => { const s = new Date().toISOString().slice(11, 19) + ' ' + a.join(' '); fs.appendFileSync(LOG, s + '\n'); console.log(s); };

/* in the shell: catch every fight sound after the dispatcher heard it, and what each player started for it */
const RECORDER = function () {
  if (window.__S7) return true;
  const S7 = window.__S7 = { msgs: [], ps: [] };
  const wrap = (name, tag) => { const o = window[name]; if (!o || !o.heard || o.__s7) return; o.__s7 = true; const f = o.heard;
    o.heard = function (m) { const c0 = this.count | 0; let r = null; try { r = f.apply(this, arguments); } finally {
      const n = (this.count | 0) - c0, v = n > 0 ? (this.log || []).slice(-n).map(x => x.voice) : [];
      if (m && typeof m === 'object') { (m.__s7 = m.__s7 || []).push({ by: tag, r: r && typeof r === 'object' ? JSON.stringify(r) : r, v: v, ready: !!(this.ready && this.ready()) }); } }
      return r; }; };
  ['DEATH', 'PUNCH', 'BULLET'].forEach(n => wrap(n, n));
  const ps = window.playSFX; if (ps && !ps.__s7) { window.playSFX = function (n) { S7.ps.push({ n: n, t: performance.now() }); return ps.apply(this, arguments); }; window.playSFX.__s7 = true; }
  addEventListener('message', ev => { const d = ev && ev.data; if (!d || d.type !== 'BOHEMIA_SFX') return;
    const fb = S7.ps.splice(0); S7.msgs.push({ ev: d.ev, who: d.who, voice: d.voice, beast: d.beast, down: !!d.down, sev: d.sev, heavy: !!d.heavy, melee: !!d.melee, side: d.side,
      striker: d.striker, victim: d.victim, dbeast: d.ev === 'kill' || d.ev === 'went_down' ? d.beast : undefined, heard: d.__s7 || [], fallback: fb.map(x => x.n), t: performance.now() }); });
  return true;
};

const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  log('=== SOUNDS SEVEN probe', ALPHA ? 'alpha' : 'demo', PROFILE, 'bands', WANT.join(','));
  const d = await D.open({ alpha: ALPHA, profile: PROFILE, fog: false });
  const p = d.page, fr = d.fr, errs = [];
  p.on('pageerror', e => errs.push(String(e.message || e).slice(0, 160)));
  const fightF = () => p.frames().find(f => /BOHEMIA_FIGHT\.html/.test(f.url())) || null;
  const out = { at: new Date().toISOString(), surface: d.says(), profile: PROFILE, fights: [] };
  for (const name of WANT) {
    const band = BANDS[name]; if (!band) { log('no band', name); continue; }
    /* a cell off the town's ground, the road's own */
    const cell = await fr.evaluate(D.offTheTown).catch(() => null);
    const dist = await fr.evaluate(() => { try { const t = om.at(city.x, city.y); return t && t.district; } catch (e) { return null; } }).catch(() => null);
    await p.evaluate(RECORDER);
    await p.evaluate(() => { window.__S7.msgs = []; window.__S7.ps = []; });
    const opened = await p.evaluate(([b, c, ds]) => { try { window.nfOpen({ type: 'BOHEMIA_CITY_ENCOUNTER', district: ds || 'suburb', at: c ? { gx: c[0], gy: c[1] } : null, label: 'sounds seven: ' + b.join(' '),
      draft: true, __met: true, party: { count: b.length, band: b.slice(), faction: 'brigands', days: 20 } }); return true; } catch (e) { return String(e); } }, [band, cell, dist]);
    if (opened !== true) { log(name, 'the door did not open:', opened); continue; }
    let f = null; const t0 = Date.now();
    while (Date.now() - t0 < 60000) { f = fightF(); if (f && await f.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && FIGHT.S.units.length > 0).catch(() => false)) break; f = null; await sleep(300); }
    if (!f) { log(name, 'no fight came'); continue; }
    await p.evaluate(RECORDER);   /* the players are made by now */
    const units = await f.evaluate(() => FIGHT.S.units.map(u => ({ id: u.id, side: u.side, kind: u.kind, beast: !!u.beast, sex: u.sex || null, look: u.look || null, machine: !!u.machine, ghost: !!u.ghost, name: u.name })));
    log(name, 'the fight:', units.filter(u => u.side !== 'you').map(u => u.id + '=' + u.kind).join(' '));
    const t1 = Date.now(); let over = false;
    while (Date.now() - t1 < SECS * 1000) {
      over = await f.evaluate(() => { try { if (!UI.auto && typeof autoOn === 'function') autoOn(); else if (!UI.auto) UI.auto = true; } catch (e) {} return !!(FIGHT.S && FIGHT.S.over); }).catch(() => true);
      if (over) break; await sleep(700);
    }
    await sleep(2500);
    const M = await p.evaluate(() => window.__S7.msgs.slice());
    const punchReady = await p.evaluate(() => !!(window.PUNCH && PUNCH.ready())).catch(() => null);
    out.fights.push({ band: name, kinds: band, units, over, msgs: M, punchReady, secs: Math.round((Date.now() - t1) / 1000) });
    log(name, 'over', over, 'sounds caught', M.length, 'punch sprite in', punchReady, 'in', Math.round((Date.now() - t1) / 1000) + ' s');
    /* back to the map: the fight's own way home is the end screen; a fresh fight replaces the frame either way */
    try { await p.evaluate(() => { try { if (window.nfClose) nfClose(); } catch (e) {} }); } catch (e) {}
    await sleep(1500);
  }
  out.errs = errs;
  /* the reading: every blow that landed on one of theirs, and what played for it */
  const CRY = /^(grunt|groan|hurt|cry|yelp|roar|shriek|bellow|squeal|scream|struck)_/;
  const table = {};
  out.fights.forEach(F => {
    const U = {}; F.units.forEach(u => { U[u.id] = u; });
    F.msgs.forEach(m => {
      const u = m.who ? U[m.who] : null; if (!u || u.side === 'you') return;
      const k = u.kind; const T = table[k] = table[k] || { kind: k, beast: u.beast, hits: 0, cried: 0, down: 0, killsHeard: 0, kills: 0, voices: {}, why: {} };
      if (m.ev === 'melee_hit' || m.ev === 'vital' || m.ev === 'hit') {
        if (m.down) { T.down++; return; }
        T.hits++;
        const v = [].concat.apply([], m.heard.map(h => h.v)), cry = v.filter(x => CRY.test(x));
        if (cry.length) { T.cried++; cry.forEach(c => { T.voices[c] = (T.voices[c] | 0) + 1; }); }
        else { const why = !m.voice ? 'no voice in the facts' : !m.heard.some(h => h.by === 'PUNCH') ? 'the punch player never heard it' : m.heard.some(h => h.by === 'PUNCH' && !h.ready) ? 'the punch sprite not in yet' : 'heard, no cry started (throttled once in 450 ms, or the router)';
          T.why[why] = (T.why[why] | 0) + 1; }
      }
    });
    /* deaths: the fight posts 'kill' with no 'who'; count kills of theirs by their beast/side facts and what DEATH played */
    F.msgs.filter(m => m.ev === 'kill' && m.side !== 'you').forEach(m => { const k = '(deaths ' + (m.dbeast ? 'beast ' + m.dbeast : 'man') + ')'; const T = table[k] = table[k] || { kind: k, kills: 0, killsHeard: 0, voices: {} };
      T.kills++; const v = [].concat.apply([], m.heard.map(h => h.v)); if (v.length) { T.killsHeard++; v.forEach(c => { T.voices[c] = (T.voices[c] | 0) + 1; }); } });
  });
  out.table = Object.values(table);
  fs.writeFileSync(path.join(OUT, 'probe_' + PROFILE + (ALPHA ? '_alpha' : '') + '.json'), JSON.stringify(out, null, 1));
  log('--- THE READING (' + d.says() + ', ' + PROFILE + ')');
  out.table.forEach(T => log(T.kind, T.hits != null ? 'landed ' + T.hits + ', cried ' + T.cried + ', down ' + T.down : '', T.kills != null ? 'killed ' + T.kills + ', death heard ' + T.killsHeard : '',
    JSON.stringify(T.voices), T.why && Object.keys(T.why).length ? 'SILENT: ' + JSON.stringify(T.why) : ''));
  log('page errors', errs.length, errs.slice(0, 3).join(' | '));
  await d.close();
})().catch(e => { log('THREW', e && e.stack); process.exit(1); });
