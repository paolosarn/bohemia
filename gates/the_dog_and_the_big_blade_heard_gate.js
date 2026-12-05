#!/usr/bin/env node
/* ==========================================================================
   THE DOG AND THE BIG BLADE, HEARD  (SOUNDS THREE 12/1; VAMILY rule 499 (e)(f) and note 8; the routine 'the dog's bark and bite,
   the big blade's Swing'). Battle Brothers' hound let go with Unleash and the two-handed sword's Swing, built by ARMORY 3 and
   COMBAT SEVEN (11/30). MEASURED BEFORE: letting the dog go asked for 'let_go' and nothing answered it (silence); the dog's bite played
   beast_canine, a dog's bark lowered into a coyote; the longsword's swing was the knife's and the pipe's swing; a Swing that strikes
   three men asked for three swings at once.

   S1 THE SPRITE: slices/fight_punch/ holds swing_big (3 takes, each longer than the swing's), dog_bark (2) and dog_bite (3), each with its
      gain in index.json, every source a frozen CC0 recording; the 23 voices before them still there, take for take, at the same place
   S2 THE ROUTER (engine/bohemia_punch_heard.js): let_go is the bark; swing_air {heavy} is the big sweep (a machine's: its servo under it),
      plain swing_air the swing; a blow {dog} is the dog's bite (and on one of his, his 'that was you' still on top); a coyote's blow
      {striker} still beast_canine; a man's blow still the pipe or the blade
   S3 THE GAME CARRIES IT: the alpha and the demo inline the player byte for byte
   S4 THE REAL FIGHT (slices/BOHEMIA_FIGHT.html, bare, a phone upright): the Lone Wolf with his longsword and the guard dog on his belt
      against three thugs, on AUTO, every sound the fight asks for recorded and routed through the player: the dog let go is one bark;
      every bite of the dog's is the dog's bite; every swing of his longsword is the big sweep, ONE for each blow he throws (a Swing's
      other men take their blows, never another swing); a thug's club is the club's own swing (since 12/5), never the big sweep; nothing threw
   --plant: the router's old swing (no heavy) is served: S2 and S4 must go red.
   Run: node gates/the_dog_and_the_big_blade_heard_gate.js
   ========================================================================== */
'use strict';
const path = require('path');
const fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const PLANT = process.argv.includes('--plant');
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined && !ok ? '  [' + String(why).slice(0, 700) + ']' : '')); };
const done = () => { console.log('THE DOG AND THE BIG BLADE, HEARD' + (PLANT ? ' (PLANTED)' : '') + ': ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

/* ---------------- S1 the sprite ---------------- */
const man = JSON.parse(read('slices/fight_punch/manifest.json')), idx = JSON.parse(read('slices/fight_punch/index.json'));
const SRC = JSON.parse(read('tools/bohemia_from_a_recording_sources.json'));
const NEW = { swing_big: 3, dog_bark: 2, dog_bite: 3 };
const names = Object.keys(man.voices), at3 = names.indexOf('swing_big'), old = names.slice(0, at3);   /* the three sit after the 23 before them; the weight's 16 came after them (SOUNDS FIVE 12/5) */
const swingMax = Math.max(...man.voices.swing.takes.map(t => t.dur_s));
const bad1 = Object.keys(NEW).filter(v => { const m = man.voices[v], i = idx.voices[v];
  return !m || !i || m.takes.length !== NEW[v] || i.takes.length !== NEW[v] || typeof i.db !== 'number' || m.sources.some(s => !SRC[s] || SRC[s].licence !== 'CC0'); });
const longer = man.voices.swing_big && man.voices.swing_big.takes.every(t => t.dur_s > swingMax);
leg(!bad1.length && longer && at3 === 23 && names.slice(at3, at3 + 3).join() === 'swing_big,dog_bark,dog_bite',
  '*** S1 THE SPRITE ***: the big sweep (3 takes, ' + (man.voices.swing_big ? man.voices.swing_big.takes.map(t => t.dur_s).join('/') : '?') + ' s, the swing ' + swingMax + ' s), the bark (2), the bite (3), each its gain, every source CC0',
  JSON.stringify({ bad1, longer, at3, three: names.slice(at3, at3 + 3) }));
/* the sprite before the weight, frozen in the repo (a shallow clone has no 558c5cbae; SOUNDS FIVE 12/5): its first 23 are the 23 before the dog */
const before = (() => { try { const b = JSON.parse(read('records/sounds_five_12_05/punch_manifest_before_6c83cf271.json')); const v = {}; Object.keys(b.voices).slice(0, 23).forEach(k => { v[k] = b.voices[k]; }); return { voices: v }; } catch (e) { return null; } })();
const moved = before ? Object.keys(before.voices).filter(v => JSON.stringify(before.voices[v].takes) !== JSON.stringify(man.voices[v] && man.voices[v].takes)) : ['no earlier sprite'];
leg(before && Object.keys(before.voices).length === old.length && !moved.length, 'S1 the ' + old.length + ' voices before them still there, take for take, at the same place', moved.join(', '));

/* ---------------- S2 the router ---------------- */
let src = read('engine/bohemia_punch_heard.js');
if (PLANT) src = src.replace("var sw = m.heavy ? 'swing_big' : 'swing';", "var sw = 'swing';");
const root = { BOH_DEATH: { animalOf: k => /coyote|wolf|hyena|dog|hound/.test(k) ? 'canine' : /lion|cat|jaguar/.test(k) ? 'cat' : 'big' } };
new Function('root', 'window', src + '\n;root.__P = (typeof BOH_PUNCH !== "undefined" ? BOH_PUNCH : root.BOH_PUNCH);')(root, root);
const P = root.__P || root.BOH_PUNCH;
const route = m => (P && P.voicesOf ? P.voicesOf(m, false) : null);
const want2 = [
  [{ ev: 'let_go', side: 'you' }, 'dog_bark'], [{ ev: 'swing_air', side: 'you', heavy: true }, 'swing_big'], [{ ev: 'swing_air', side: 'them' }, 'swing'],
  [{ ev: 'swing_air', side: 'them', machine: true, heavy: true }, 'servo+swing_big'], [{ ev: 'melee_hit', melee: true, blow: 'blunt', dog: true, striker: 'guard_dog' }, 'dog_bite'],
  [{ ev: 'hurt', melee: true, blow: 'blunt', dog: true }, 'dog_bite'], [{ ev: 'melee_hit', melee: true, blow: 'blunt', striker: 'coyote' }, 'beast_canine'],
  [{ ev: 'melee_hit', melee: true, blow: 'cutting' }, 'blade'], [{ ev: 'melee_hit', melee: true, blow: 'blunt' }, 'blunt']];
const got2 = want2.map(([m, w]) => { const r = route(m); return { m: m.ev + (m.heavy ? '{heavy}' : '') + (m.dog ? '{dog}' : '') + (m.striker && !m.dog ? '{' + m.striker + '}' : ''), want: w, got: r ? r.join('+') : String(r) }; });
leg(!!P && got2.every(g => g.got === g.want), '*** S2 THE ROUTER ***: ' + got2.map(g => g.m + ' -> ' + g.got).join('; '), JSON.stringify(got2.filter(g => g.got !== g.want)));
if (!P || !P.voicesOf) console.log('  (the router: BOH_PUNCH.voicesOf not exported)');

/* ---------------- S3 the game carries it ---------------- */
const eng = read('engine/bohemia_punch_heard.js');
const inl = ['slices/BOHEMIA_ALPHA_0_9.html', 'slices/BOHEMIA_DEMO.html'].map(f => ({ f, ok: read(f).indexOf(eng) >= 0 }));
leg(inl.every(x => x.ok), 'S3 THE GAME CARRIES IT: the alpha and the demo inline the player byte for byte', JSON.stringify(inl));

/* ---------------- S4 the real fight ---------------- */
const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const fo = { seed: 11, kind: 'suburb', night: false, deploy: false, formation: null, auto: true, company: [{ gear: { main: 'longsword', belt: 'guard_dog' } }], cap: 1,
    band: ['brigand_thug', 'brigand_thug', 'brigand_thug'], party: { band: ['brigand_thug', 'brigand_thug', 'brigand_thug'] } };
  let d = null;
  try {
    d = await D.open({ file: 'BOHEMIA_FIGHT.html', bare: true, profile: 'phone_portrait', arm: 'window.FIGHT_OPTS=' + JSON.stringify(fo) + ';' });
    const p = d.page, errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
    for (let i = 0; i < 120; i++) { if (await p.evaluate(() => typeof FIGHT !== 'undefined' && !!FIGHT.S && !!UI.board && !!UI.t0).catch(() => false)) break; await sleep(300); }
    /* every sound the fight asks for, with its facts, as the shell would receive it */
    await p.evaluate(() => { const real = window.sfx; window.__ASKED = []; window.sfx = function (ev, facts) { window.__ASKED.push(Object.assign({ ev: ev, t: performance.now() }, facts || {})); return real.apply(this, arguments); }; });
    /* his turn: ring him with two of them, let the dog go by his own skill (AUTO's way when ringed), then AUTO plays it out */
    for (let i = 0; i < 80; i++) { if (await p.evaluate(() => { const u = FIGHT.current(); return !!u && u.side === 'you' && !UI.anim.length; })) break; await sleep(250); }
    /* let go the way his finger does (the LET GO square, then the tile), so the fight plays the moment as it does for him */
    const let1 = await p.evaluate(() => { const S = FIGHT.S, u = S.units.filter(v => v.side === 'you' && !v.dog)[0], th = S.units.filter(v => v.side === 'them');
      [[1, 0], [0, 1]].forEach((dd, i) => { if (th[i]) { th[i].x = u.x + dd[0]; th[i].y = u.y + dd[1]; } });
      const tiles = FIGHT.skillTargets(u, 'unleash'); if (!tiles.length) return { ok: false, why: 'no free tile' };
      try { skillTap('unleash'); hud(); } catch (e) {} const q = tiles[0]; let ok = false; try { if (typeof tileTap === 'function') { tileTap(q.x, q.y); ok = true; } } catch (e) {}
      if (!ok) { FIGHT.useSkill(u, 'unleash', q); try { take(); } catch (e) {} } return { ok: true, belt: u.belt && u.belt.id, by: ok ? 'tap' : 'skill' }; });
    for (let i = 0; i < 240; i++) { if (await p.evaluate(() => !!FIGHT.S.over).catch(() => false)) break;
      await p.evaluate(() => { try { if (!UI.auto && typeof autoOn === 'function') autoOn(); else if (!UI.auto) UI.auto = true; } catch (e) {} }).catch(() => {}); await sleep(500); }
    await sleep(1500);
    const R = await p.evaluate(() => { const S = FIGHT.S, me = S.units.filter(v => v.side === 'you' && !v.dog)[0], dog = S.units.filter(v => v.dog)[0];
      const atk = S.log.filter(e => e.t === 'attack');
      return { asked: window.__ASKED, over: !!S.over, meId: me && me.id, dogId: dog && dog.id, weapon: me && me.weapon && me.weapon.id, hands: me && me.weapon && me.weapon.hands,
        myBlows: atk.filter(e => me && e.id === me.id && !e.shot && !e.sweep && e.hands === 2).length, mySweepMen: atk.filter(e => me && e.id === me.id && e.sweep).length, myOneHand: atk.filter(e => me && e.id === me.id && !e.shot && !e.sweep && e.hands !== 2).length, arms: [...new Set(atk.filter(e => me && e.id === me.id).map(e => e.arm + '/' + e.hands))],
        dogBites: atk.filter(e => dog && e.id === dog.id && e.hit).length, theirBlows: atk.filter(e => e.id !== (me && me.id) && e.id !== (dog && dog.id) && !e.shot).length }; });
    const A = R.asked || [], rt = A.map(m => ({ m, v: route(m) }));
    const barks = rt.filter(x => x.m.ev === 'let_go'), barkOk = barks.length === 1 && barks[0].v && barks[0].v[0] === 'dog_bark';
    const dogHits = rt.filter(x => (x.m.ev === 'melee_hit' || x.m.ev === 'vital' || x.m.ev === 'hurt') && x.m.dog);
    const bigs = rt.filter(x => x.m.ev === 'swing_air' && x.m.side === 'you' && x.v && x.v.indexOf('swing_big') >= 0);
    const plain = rt.filter(x => x.m.ev === 'swing_air' && x.m.side === 'them' && x.v && x.v[0] === (x.m.kind === 'club' ? 'swing_club' : 'swing'));   /* a club is its own swing since the weight (SOUNDS FIVE 12/5, rule 515(a)); the dog's own legs unchanged */
    console.log('  the fight: his arms ' + R.arms.join(', ') + ' (' + R.myOneHand + ' one-handed blows), ' + R.myBlows + ' two-handed blows thrown and ' + R.mySweepMen + ' more men in his sweeps, the dog bit ' + R.dogBites + ', theirs swung ' + R.theirBlows + ', over ' + R.over + '; ' + A.length + ' sounds asked');
    leg(let1.ok && barkOk, '*** S4 THE DOG LET GO IS ONE BARK *** (' + barks.length + ' asked, routed ' + (barks[0] && barks[0].v ? barks[0].v.join('+') : '-') + ')', JSON.stringify({ let1, barks: barks.map(x => x.v) }));
    leg(R.dogBites >= 1 && dogHits.length >= R.dogBites && dogHits.every(x => x.v && x.v[0] === 'dog_bite'), '*** S4 EVERY BITE OF THE DOG\'S IS THE DOG\'S BITE *** (' + R.dogBites + ' bites landed, ' + dogHits.length + ' heard: ' + [...new Set(dogHits.map(x => x.v && x.v.join('+')))].join(', ') + ')',
      JSON.stringify(dogHits.slice(0, 4).map(x => [x.m, x.v])));
    leg(R.myBlows >= 1 && bigs.length === R.myBlows, '*** S4 HIS LONGSWORD IS THE BIG SWEEP, ONE A BLOW *** (' + R.myBlows + ' blows, ' + bigs.length + ' big sweeps asked; ' + R.mySweepMen + ' more men struck in sweeps, no swing of their own)',
      JSON.stringify({ blows: R.myBlows, bigs: bigs.length, sweepMen: R.mySweepMen }));
    leg(R.theirBlows === 0 || plain.length >= 1, 'S4 a thug\'s club is the club\'s own swing, never the big sweep (' + plain.length + ' of their swings heard plain)', JSON.stringify(rt.filter(x => x.m.ev === 'swing_air' && x.m.side === 'them').slice(0, 3)));
    leg(!errs.length, 'S4 nothing threw (' + errs.length + ')', errs.slice(0, 2).join(' | '));
  } catch (e) { leg(false, 'the real fight ran', e && e.stack); }
  finally { if (d) await d.close(); done(); }
})();
