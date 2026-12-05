#!/usr/bin/env node
/* ==========================================================================
   THE WEIGHT, HEARD  (SOUNDS FIVE 12/5; VAMILY rule 515(a), Paolo 12/5 NOTE 14: 'it doesn't feel like there's enough weight
   between the weapon types... they don't get their own sound effects that I hear. I don't hear the people like moan and grunt as
   they get hit'; the coordinator: 'a club, a blade, a pistol, a rifle and a shotgun each sound like themselves, plus a heavy hit...
   a grunt or groan when someone is hit... different for a man, a woman and a beast. Make them, never record them.')
   MEASURED BEFORE (main 6c83cf271): a club, a sword and a spear swung the same swing and missed the same scuff; a sword and a spear
   landed the same blade; a blow on one of his was always the blunt one (a knife in him sounded like a pipe); nobody made a sound
   when hit (the real breath under hurt_body was a person's); a shot sounded its gun (the guns heard) but a man it hit said nothing.

   W1 THE SPRITE: slices/fight_punch/ holds the 16 voices of the weight (the swing, hit and miss of a club, a blade and a point; the
      heavy hit; a man's and a woman's grunts and groans; a dog's, a big cat's and a big beast's cries), each with its gain; the
      weapon voices from frozen CC0 recordings; the cries MADE (marked so, their one recording the sea wash their breath is made of,
      never a person or an animal); the 26 voices before them still there, take for take, at the same place
   W2 THE ROUTER (engine/bohemia_punch_heard.js): each kind its swing, hit and miss; a two-handed blade the big sweep, a two-handed
      club its own swing slower; a heavy blow the heavy hit under it and a groan; a man's grunt, a woman's grunt, a beast's cry; no
      cry from a man put down, a machine, or with no voice; a round in a man: the cry and the heavy weight only (the bullets land it)
   W3 THE GAME CARRIES IT: the alpha and the demo inline the player byte for byte; the made voice tool has no person in it
   W4 THE REAL FIGHT (slices/BOHEMIA_FIGHT.html, bare, a phone upright, AUTO): his four (his own arms, a two-handed hammer, a woman
      with a falchion, a spearman) against four club thugs and three coyotes: every swing a blade, a club or a point asks for carries its kind
      and is that kind's swing; every blow that lands on a living thing says who it struck, how hard and whose voice; every kind's
      hit heard; a blow that put a man down draws no cry; heavy blows lay the weight under them; the woman cries as a woman
   W5 THE SHELL PLAYS THEM: the same player, in the page, on a real audio context with the real sprite, heard every message the fight
      sent: the weapons' own voices and the cries played, each cry after its blow, nothing threw
   --plant: the router without kinds or cries is served: W2 and W4 must go red.
   Run: node gates/the_weight_heard_gate.js
   ========================================================================== */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const PLANT = process.argv.includes('--plant');
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined && !ok ? '  [' + String(why).slice(0, 900) + ']' : '')); };
const done = () => { console.log('THE WEIGHT, HEARD' + (PLANT ? ' (PLANTED)' : '') + ': ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

/* ---------------- W1 the sprite ---------------- */
const man = JSON.parse(read('slices/fight_punch/manifest.json')), idx = JSON.parse(read('slices/fight_punch/index.json'));
const SRC = JSON.parse(read('tools/bohemia_from_a_recording_sources.json'));
const NEW = { swing_club: 3, swing_blade: 3, swing_point: 3, club_hit: 3, point_hit: 3, heavy_hit: 3, miss_club: 3, miss_blade: 3, miss_point: 3,
  grunt_man: 6, grunt_woman: 6, groan_man: 3, groan_woman: 3, hurt_canine: 3, hurt_cat: 3, hurt_big: 3 };
const MADE = ['grunt_man', 'grunt_woman', 'groan_man', 'groan_woman', 'hurt_canine', 'hurt_cat', 'hurt_big'];
const bad1 = Object.keys(NEW).filter(v => { const m = man.voices[v], i = idx.voices[v];
  return !m || !i || m.takes.length !== NEW[v] || i.takes.length !== NEW[v] || typeof i.db !== 'number' || m.sources.some(s => !SRC[s] || SRC[s].licence !== 'CC0'); });
const madeBad = MADE.filter(v => !man.voices[v] || !man.voices[v].made || man.voices[v].sources.join() !== '5-208810-A-11' || (SRC['5-208810-A-11'] || {}).category !== 'Sea waves');
leg(!bad1.length && !madeBad.length, '*** W1 THE SPRITE ***: the weight\'s ' + Object.keys(NEW).length + ' voices (' + Object.values(NEW).reduce((a, b) => a + b, 0) + ' takes), each its gain, the weapons from CC0 recordings, the ' + MADE.length + ' cries MADE (their one recording a sea wash: the air, no person, no animal)',
  JSON.stringify({ bad1, madeBad }));
const before = (() => { try { return JSON.parse(read('records/sounds_five_12_05/punch_manifest_before_6c83cf271.json')); } catch (e) { return null; } })();   /* frozen in the repo: a shallow clone keeps no old commit */
const moved = before ? Object.keys(before.voices).filter(v => JSON.stringify(before.voices[v].takes) !== JSON.stringify(man.voices[v] && man.voices[v].takes)) : ['no earlier sprite'];
const order = Object.keys(man.voices), was = before ? Object.keys(before.voices) : [];
leg(before && was.length === 26 && order.slice(0, 26).join() === was.join() && !moved.length, 'W1 the ' + was.length + ' voices before them still there, in order, take for take', moved.join(', '));

/* ---------------- W2 the router ---------------- */
let src = read('engine/bohemia_punch_heard.js');
if (PLANT) src = read('engine/bohemia_punch_heard.js').replace(/function cryOf\(m\) \{/, 'function cryOf(m) { return null;').replace("var sw = m.kind && KIND_SWING[m.kind]", "var sw = false && m.kind && KIND_SWING[m.kind]").replace("return beastOf(m) || (m.kind && KIND_HIT[m.kind]) || blowOf(m);", "return beastOf(m) || blowOf(m);");
const animalOf = k => /coyote|wolf|hyena|dog|hound/.test(k) ? 'canine' : /lion|cat|jaguar/.test(k) ? 'cat' : 'big';
const root = { BOH_DEATH: { animalOf } };
new Function('root', 'window', src + '\n;root.__P = (typeof BOH_PUNCH !== "undefined" ? BOH_PUNCH : root.BOH_PUNCH);')(root, root);
const P = root.__P || root.BOH_PUNCH;
const route = m => { const r = P && P.voicesOf ? P.voicesOf(m, false) : null; return r ? r.map(x => typeof x === 'string' ? x : x.n + (x.rate ? '@' + x.rate : '') + (x.far ? '~far' : '')) : null; };
const want2 = [
  [{ ev: 'swing_air', kind: 'club' }, 'swing_club'], [{ ev: 'swing_air', kind: 'blade' }, 'swing_blade'], [{ ev: 'swing_air', kind: 'point' }, 'swing_point'],
  [{ ev: 'swing_air', kind: 'fist' }, 'swing'], [{ ev: 'swing_air', kind: 'blade', heavy: true }, 'swing_big'], [{ ev: 'swing_air', kind: 'club', heavy: true }, 'swing_club@0.86'],
  [{ ev: 'melee_hit', melee: true, kind: 'club', voice: 'man', who: 'a' }, 'club_hit+grunt_man~far'], [{ ev: 'melee_hit', melee: true, kind: 'blade', voice: 'woman', who: 'a' }, 'blade+grunt_woman~far'],
  [{ ev: 'melee_hit', melee: true, kind: 'point', voice: 'man', heavy: true, who: 'a' }, 'point_hit+heavy_hit+groan_man~far'],
  [{ ev: 'hurt', melee: true, kind: 'club', voice: 'woman', heavy: true, who: 'b' }, 'club_hit+heavy_hit+groan_woman'], [{ ev: 'hurt', melee: true, kind: 'fist', voice: 'man', who: 'b' }, 'blunt+grunt_man'],
  [{ ev: 'melee_hit', melee: true, kind: 'blade', voice: 'beast', beast: 'coyote', who: 'c' }, 'blade+hurt_canine~far'], [{ ev: 'melee_hit', melee: true, kind: 'club', voice: 'beast', beast: 'mountain_lion', who: 'c' }, 'club_hit+hurt_cat~far'],
  [{ ev: 'melee_hit', melee: true, kind: 'club', voice: 'beast', beast: 'short_faced_bear', who: 'c' }, 'club_hit+hurt_big~far'],
  [{ ev: 'melee_hit', melee: true, kind: 'club', voice: 'man', down: true }, 'club_hit'], [{ ev: 'melee_hit', melee: true, kind: 'club', heavy_arm: true, voice: 'man', who: 'z' }, 'club_hit+heavy_hit+grunt_man~far'], [{ ev: 'melee_hit', melee: true, kind: 'club', target_machine: true }, 'machine_hit'],
  [{ ev: 'melee_hit', melee: true, kind: 'club' }, 'club_hit'],
  [{ ev: 'miss', melee: true, kind: 'club' }, 'miss_club'], [{ ev: 'miss', melee: true, kind: 'blade' }, 'miss_blade'], [{ ev: 'miss', melee: true, kind: 'point' }, 'miss_point'], [{ ev: 'miss', melee: true, kind: 'fist' }, 'scuff'],
  [{ ev: 'hit', gun: 'rifle', voice: 'man', who: 'd' }, 'grunt_man~far'], [{ ev: 'hit', gun: 'shotgun', voice: 'man', heavy: true, who: 'd' }, 'heavy_hit~far+groan_man~far'],
  [{ ev: 'hurt', gun: 'pistol', voice: 'woman', who: 'e' }, 'grunt_woman'], [{ ev: 'hit', gun: 'pistol' }, 'null'], [{ ev: 'miss', gun: 'pistol' }, 'null'],
  [{ ev: 'melee_hit', melee: true, blow: 'cutting' }, 'blade'], [{ ev: 'hurt', melee: true, blow: 'blunt' }, 'hurt_body']];   /* a page from before: what it had */
/* ARMORY 6's 'heavy' weapon lays the weight on every blow it lands; the groan stays the heavy blow's (12/5) */
const got2 = want2.map(([m, w]) => { const r = route(m); return { m: JSON.stringify(m), want: w, got: r ? r.join('+') : 'null' }; });
leg(!!P && got2.every(g => g.got === g.want), '*** W2 THE ROUTER ***: ' + got2.length + ' cases (each kind its swing, hit and miss; heavy; a man, a woman, a beast; no cry put down; a round\'s cry)', JSON.stringify(got2.filter(g => g.got !== g.want)));

/* ---------------- W3 the game carries it ---------------- */
const eng = read('engine/bohemia_punch_heard.js');
const inl = ['slices/BOHEMIA_ALPHA_0_9.html', 'slices/BOHEMIA_DEMO.html'].map(f => ({ f, ok: read(f).indexOf(eng) >= 0 }));
const mv = read('tools/bohemia_the_made_voice.py');
const noPerson = !/ljspeech|audiomnist|LJSpeech|AudioMNIST|Breathing|Coughing|Laughing|Snoring/.test(mv.replace(/^[\s\S]*?"""[\s\S]*?"""/, ''));
leg(inl.every(x => x.ok) && noPerson, 'W3 THE GAME CARRIES IT: the alpha and the demo inline the player byte for byte; the made voice reads no person\'s recording', JSON.stringify({ inl, noPerson }));

/* ---------------- W4 + W5 the real fight, and the shell's player in it ---------------- */
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  /* the first row is the main character, who keeps his origin's arms; the fourth carries the company's pistol */
  const BAND = ['brigand_thug', 'brigand_thug', 'brigand_thug', 'brigand_thug', 'coyote', 'coyote', 'coyote'];
  const fo = { seed: 23, kind: 'suburb', night: false, deploy: false, formation: null, auto: true, cap: 4,
    company: [{ gear: { main: 'falchion' } }, { gear: { main: 'militia_spear' } }, { gear: { main: 'two_handed_hammer' } }, { gear: { main: 'falchion' }, sex: 'f' }],
    band: BAND, party: { band: BAND } };
  let d = null;
  try {
    d = await D.open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_portrait', arm: 'window.FIGHT_OPTS=' + JSON.stringify(fo) + ';' });
    const p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
    for (let i = 0; i < 120; i++) { if (await p.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!UI.board && !!UI.t0).catch(() => false)) break; await sleep(300); }
    /* the shell's player, in the page: the real sprite on a real audio context, hearing what the fight sends */
    await p.addScriptTag({ content: src });
    const loaded = await p.evaluate(async () => { const AC = new (window.AudioContext || window.webkitAudioContext)(); try { await AC.resume(); } catch (e) {}
      window.__AC = AC; window.__PL = BOH_PUNCH.make({ dir: 'fight_punch/', out: function () { return { AC: AC, bus: AC.destination }; } });
      await window.__PL.load(); return { ready: window.__PL.ready(), err: window.__PL.err, voices: window.__PL.idx ? Object.keys(window.__PL.idx.voices).length : 0 }; });
    await p.evaluate(() => { const real = window.sfx; window.__ASKED = []; window.__HEARD = [];
      window.sfx = function (ev, facts) { const m = Object.assign({ ev: ev, t: performance.now() }, facts || {}); window.__ASKED.push(m);
        try { window.__HEARD.push({ ev: ev, r: window.__PL.heard(Object.assign({}, m)), n: window.__PL.count }); } catch (e) { window.__HEARD.push({ ev: ev, err: String(e) }); }
        return real.apply(this, arguments); }; });
    for (let i = 0; i < 300; i++) { if (await p.evaluate(() => !!FIGHT.S.over).catch(() => false)) break;
      await p.evaluate(() => { try { if (!UI.auto && typeof autoOn === 'function') autoOn(); else if (!UI.auto) UI.auto = true; } catch (e) {} }).catch(() => {}); await sleep(500); }
    await sleep(1500);
    const R = await p.evaluate(() => { const S = FIGHT.S, his = S.units.filter(v => v.side === 'you'), her = his.filter(v => v.sex === 'f')[0];
      const herNow = her ? SND.struck(her, { hp: 5, armour: 0 }) : null, coy = S.units.filter(v => /coyote/.test(v.kind || ''))[0];
      return { asked: window.__ASKED, heard: window.__HEARD, log: window.__PL.log, over: !!S.over, herId: her && her.id, herNow, coyNow: coy ? SND.struck(coy, { hp: 1, armour: 0 }) : null,
        arms: his.map(v => v.weapon && (v.weapon.id || v.weapon.name)), heavySev: R('ours.punch').heavy_sev }; });
    const A = R.asked || [];
    const swings = A.filter(m => m.ev === 'swing_air' && !m.machine), kinded = swings.filter(m => m.kind);
    const swOk = kinded.every(m => { const r = route(m) || []; return m.kind === 'fist' ? r[0] === 'swing' : (m.heavy ? (m.kind === 'club' ? /^swing_club@/.test(r[0]) : r[0] === 'swing_big') : r[0] === 'swing_' + m.kind); });
    const kindsSwung = [...new Set(kinded.map(m => m.kind))];
    console.log('  the blows\' severity (heavy at ' + R.heavySev + '): ' + A.filter(m => typeof m.sev === 'number').map(m => m.sev + (m.down ? 'd' : '') + (m.melee ? '' : 'r')).join(' '));
    console.log('  the fight: his arms ' + R.arms.join(', ') + '; ' + A.length + ' sounds asked; the swings by kind ' + JSON.stringify(kindsSwung.reduce((o, k) => (o[k] = kinded.filter(m => m.kind === k).length, o), {})) + '; over ' + R.over);
    leg(swings.length >= 4 && kinded.length === swings.length && swOk && ['club', 'blade', 'point'].every(k => kindsSwung.indexOf(k) >= 0),
      '*** W4 EVERY SWING IS ITS WEAPON\'S *** (' + kinded.length + ' of ' + swings.length + ' swings carry a kind; club, blade and point all swung, each its own)', JSON.stringify({ swings: swings.length, kinded: kinded.length, kindsSwung, wrong: kinded.filter(m => !swOk).slice(0, 3) }));
    const hits = A.filter(m => (m.ev === 'melee_hit' || m.ev === 'vital' || m.ev === 'hurt') && m.melee && !m.target_machine);
    const told = hits.filter(m => m.who != null && typeof m.sev === 'number' && typeof m.heavy === 'boolean');
    const hitVoice = { club: 'club_hit', blade: 'blade', point: 'point_hit', fist: 'blunt' };
    const kindHits = [...new Set(hits.filter(m => !m.striker && !m.dog).map(m => m.kind))];
    const hitOk = hits.filter(m => !m.striker && !m.dog).every(m => { const r = route(m) || []; return r[0] === hitVoice[m.kind]; });
    leg(hits.length >= 4 && told.length === hits.length && hitOk && kindHits.filter(k => k === 'club' || k === 'blade' || k === 'point').length >= 2,
      '*** W4 EVERY BLOW SAYS WHO, HOW HARD AND WITH WHAT *** (' + told.length + ' of ' + hits.length + ' landed blows; kinds that landed: ' + kindHits.join(', ') + ')', JSON.stringify({ hits: hits.length, told: told.length, kindHits, wrong: hits.filter(m => !m.striker && !m.dog && (route(m) || [])[0] !== hitVoice[m.kind]).slice(0, 3) }));
    const living = hits.filter(m => m.voice && !m.down), downs = hits.filter(m => m.down);
    const cries = living.map(m => ({ m, r: route(m) || [] })), cryOk = cries.every(x => x.r.some(v => /^(grunt|groan|hurt)_/.test(v)) && (x.m.heavy ? x.r.some(v => /^groan_|^hurt_/.test(v)) && x.r.indexOf('heavy_hit') >= 0 : x.r.indexOf('heavy_hit') < 0));
    const downOk = downs.every(m => !(route(m) || []).some(v => /^(grunt|groan|hurt)_/.test(v)));
    const beastCries = cries.filter(x => x.m.voice === 'beast').map(x => x.r.filter(v => /^hurt_/.test(v))[0]);
    leg(living.length >= 2 && cryOk && downOk, '*** W4 THE STRUCK CRY OUT, THE DOWNED DO NOT *** (' + living.length + ' blows on the living, each a cry; ' + living.filter(m => m.heavy).length + ' heavy, each the weight and a groan; ' + downs.length + ' put a man down, none cried; beasts: ' + ([...new Set(beastCries)].join(', ') || 'none struck') + ')',
      JSON.stringify({ living: living.length, bad: cries.filter(x => !(x.r.some(v => /^(grunt|groan|hurt)_/.test(v)))).slice(0, 3).map(x => [x.m, x.r]), downs: downs.filter(m => (route(m) || []).some(v => /^(grunt|groan|hurt)_/.test(v))).slice(0, 2) }));
    const herHits = hits.filter(m => m.who === R.herId && !m.down);
    leg(R.herNow && R.herNow.voice === 'woman' && herHits.every(m => (route(m) || []).some(v => /_woman$/.test(v))) && R.coyNow && R.coyNow.voice === 'beast',
      'W4 she cries as a woman (' + herHits.length + ' blows on her in the fight, the struck facts read ' + (R.herNow && R.herNow.voice) + '); a coyote as a beast (' + (R.coyNow && R.coyNow.voice + ':' + R.coyNow.beast) + ')', JSON.stringify({ herNow: R.herNow, coy: R.coyNow }));
    const misses = A.filter(m => m.ev === 'miss' && m.melee), missOk = misses.every(m => { const r = route(m) || []; return r[0] === ({ club: 'miss_club', blade: 'miss_blade', point: 'miss_point', fist: 'scuff' })[m.kind || 'fist']; });
    leg(missOk, 'W4 every miss is its weapon\'s miss (' + misses.length + ' misses: ' + [...new Set(misses.map(m => m.kind))].join(', ') + ')', JSON.stringify(misses.slice(0, 3)));
    /* W5 the shell's player played them */
    const L = R.log || [], names = L.map(x => x.voice), has = n => names.indexOf(n) >= 0;
    const playedKinds = ['club_hit', 'blade', 'point_hit'].filter(has), playedSw = ['swing_club', 'swing_big', 'swing_point', 'swing_blade'].filter(has), playedCries = [...new Set(names.filter(n => /^(grunt|groan|hurt)_/.test(n)))];
    const cryLate = L.filter(x => /^(grunt|groan|hurt)_/.test(x.voice)).every(x => x.delay >= 0.03);
    const thrown = (R.heard || []).filter(h => h.err);
    leg(loaded.ready && loaded.voices === 42 && playedKinds.length >= 2 && playedSw.length >= 2 && playedCries.length >= 2 && cryLate && !thrown.length,
      '*** W5 THE SHELL PLAYS THEM *** (the sprite ' + loaded.voices + ' voices in; played: ' + playedKinds.concat(playedSw).join(', ') + '; cries ' + playedCries.join(', ') + ', each ' + (L.find(x => /^(grunt|groan|hurt)_/.test(x.voice)) || {}).delay + ' s after its blow)',
      JSON.stringify({ loaded, playedKinds, playedSw, playedCries, cryLate, thrown: thrown.slice(0, 2), last: names.slice(-12) }));
    leg(!errs.length, 'W4 nothing threw (' + errs.length + ')', errs.slice(0, 2).join(' | '));
  } catch (e) { leg(false, 'the real fight ran', e && e.stack); }
  finally { if (d) await d.close(); done(); }
})();
