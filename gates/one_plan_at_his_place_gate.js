#!/usr/bin/env node
/* ONE PLAN AT HIS PLACE (HOME BASE THIRTEEN 12/13/26; VAMILY rule 633, Paolo 12/12: 'I need you to find out what makes settlement building
   fun and worth it... it's all so fucking bad. It's like disconfigured. It's like some Frankenstein ugly shit'; the build record
   records/BOHEMIA_HOME_BASE_THIRTEEN_ONE_PLAN_BUILT_12_13_26.md).
   STATIC (the rules, pure):
     S1 ONE homeFill in the town screen (two functions of one name: the last won and every '{WHAT}' at his place went unfilled, measured in
        records/target/home_base_thirteen/before_07, before_08)
     S2 the desk is one list: painDesk scores his own buildings (yard, lookout, forge, grinder) and the kennel and the memorial with the
        builds; a standing thing is never offered; a locked thing never; nextEarn names ONE shut thing with how
     S3 every pain build has its NEXT: a rank row in home_base.json or the screen's top row; the kennel and the memorial are lot builds
        (lotbuild's catalog) with pieces on his camera (HF_PIECE) and are earned (a dog; a death)
     S4 people at the gate: one comes every few days and waits; LET THEM IN makes a resident; TURN THEM AWAY goes on; the mouths eat the
        company's food and the last let in leaves after hungry mornings
     S5 his place is never taken: raidHit holds by stars or burns the cheapest thing; the map's raidSettle answers his place itself
     S6 the look grows: tents, shacks, the house taken back, lit
   PLAY (the demo, a new game, his crew's name typed, real taps on the glass, upright and sideways; tools/bohemia_home_base_thirteen_shots.js):
     L1 the walk in after a raid says what it cost from one of his own; somebody at the gate is mentioned; no 'Custom', no '{word}'
     L2 THE DESK: at most three builds, SOMETHING ELSE, at most one NEXT TO EARN, HOW IT WORKS; none of the old widgets (the chip row, the
        night box, the 16 tiles, N OF 16 OPEN, greyed tiles); SOMETHING ELSE shows a different three
     L3 a built lot says its rank and its NEXT ([data-rank]); no BUILD MORE
     L4 the kennel's TAKE THE DOG puts the towns' own dog item in the bag; the wall of names' LEAVE A BATTERY is left under a name
     L5 the stranger at the gate is on the camera; LET THEM IN: they live there
     L6 a raid that got in left one lot burned on his camera; where they sleep stands on a back lot
   node gates/one_plan_at_his_place_gate.js [--static] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, d) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (d != null ? '  [' + String(d).slice(0, 300) + ']' : '')); };
const scr = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8');
const H = require(path.join(ROOT, 'engine/bohemia_home.js'));
const D = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/home_base.json'), 'utf8')); H.setData(D);
const LBsrc = fs.readFileSync(path.join(ROOT, 'engine/bohemia_lotbuild.js'), 'utf8');
const city = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_CITY_WORLD.html'), 'utf8');

/* ---- S1 ---- */
const fills = (scr.match(/function homeFill\s*\(/g) || []).length;
ok('S1 one homeFill in the town screen (two hoisted: the last won, every {WHAT} at his place went unfilled)', fills === 1, fills + ' found');

/* ---- S2 ---- */
const L0 = H.locks({ verbs: { smelt: 1, look: 1, cook: 1 }, residents: [{ why: 'let go' }], dogs: 1, dead: 1, clout: 0, plays: {}, hired: {} });
const all = H.painDesk(L0, { standing: ['garden', 'wall'], foodDays: 2, bats: 50, dogs: 1, dead: 1, green: 3, rounds: 4 }, true) || [];
const ids = all.map(x => x.id);
ok('S2 the desk scores his own buildings with the builds (yard, lookout, forge on the same list)', ['yard', 'lookout', 'forge'].every(i => ids.includes(i)), ids.join(','));
ok('S2 the kennel and the memorial are on it once earned', ids.includes('kennel') && ids.includes('memorial'), ids.join(','));
ok('S2 never what stands', !ids.includes('garden') && !ids.includes('wall'), ids.join(','));
const L1 = H.locks({ verbs: {}, residents: [], dogs: 0, dead: 0, clout: 0, plays: {}, hired: {} });
const ids1 = (H.painDesk(L1, { standing: [], foodDays: 9 }, true) || []).map(x => x.id);
ok('S2 never what is shut (no kennel without a dog, no wall of names before a death, no pump before THE TAP)', !ids1.includes('kennel') && !ids1.includes('memorial') && !ids1.includes('pump'), ids1.join(','));
ok('S2 the desk shows three at a time', (H.painDesk(L1, { standing: [] }) || []).length <= 3);
const ne = H.nextEarn(L1, { verbs: {}, residents: [], dogs: 0, dead: 0 });
ok('S2 NEXT TO EARN: one shut thing and the line that says how', !!(ne && ne.id && ne.how && L1[ne.id] && !L1[ne.id].open), JSON.stringify(ne));

/* ---- S3 ---- */
const pains = Object.keys(D.pains.rows).filter(k => k[0] !== '_' && D.builds[k] && typeof D.builds[k] === 'object' && 'cost' in D.builds[k]);
const ranked = pains.filter(k => D.ranks.things[k]);
ok('S3 most of the pain builds grow in ranks (the rest say AS BIG AS IT GETS on the screen)', ranked.length >= 8 && /function homeTopRow/.test(scr), ranked.length + ' of ' + pains.length + ': ' + ranked.join(','));
ok('S3 the kennel and the memorial are lot builds', /id: 'kennel'/.test(LBsrc) && /id: 'memorial'/.test(LBsrc));
ok('S3 ...with their own pieces on his camera', /kennel: 'kennel', memorial: 'memorial'/.test(scr));
ok('S3 ...and earned (a dog to breed from; one of his dead)', (D.unlocks.kennel.by || []).some(w => w.kind === 'dogs') && (D.unlocks.memorial.by || []).some(w => w.kind === 'dead'));
ok('S3 the old desk is gone from his place: no MORE grid, no BUILD MORE on a built lot', /return homePlanDesk\(body, acts, line\)/.test(scr) && !/act\('BUILD MORE'/.test(scr));
const rw = D.ranks.words || {};
ok('S3 a rank row fills ({WHAT} {n} {d} {line} all filled by the one homeFill)', /\{WHAT\}/.test(rw.up) && /\{n\}/.test(rw.up_sub));

/* ---- S4 ---- */
const r = H.make('gate'); H.plant(r, { x: 1, y: 1 }, 2, { ok: true }); r.planted.day = 2; let came = null, day;
for (day = 2; day < 20 && !came; day++) { const t = H.gateTick(r, day); if (t && t.came) came = t.came; }
ok('S4 somebody comes to his gate (not in the first days) and waits', !!came && came.until > came.day && came.day >= 2 + (D.one_plan.strangers.first_day | 0), JSON.stringify(came));
const a = H.gateAnswer(r, true, day);
ok('S4 LET THEM IN: they live there', a.ok && r.residents.some(x => x.name === came.name && x.why === 'gate'), JSON.stringify(a));
let c2 = null; for (let d2 = day; d2 < day + 30 && !c2; d2++) { const t = H.gateTick(r, d2); if (t && t.came) c2 = t.came; }
const a2 = H.gateAnswer(r, false, day + 30);
ok('S4 TURN THEM AWAY: they go on, and are remembered', a2.ok && !a2.in && (r.turned || []).some(x => x.name === c2.name), JSON.stringify(a2));
const m1 = H.mouths(r, 0), m2 = H.mouths(r, 0);
ok('S4 too many mouths: hungry mornings running and the last let in leaves', m1.short > 0 && !m1.left && !!m2.left && !r.residents.some(x => x.name === m2.left), JSON.stringify([m1, m2]));
ok('S4 the map feeds them out of the company\'s own food each morning, and the feed says who was turned away', /BohemiaHome\.mouths\(r, food\)/.test(city) && /feed_away/.test(city));

/* ---- S5 ---- */
const r5 = H.make('raid'); H.plant(r5, { x: 1, y: 1 }, 2, { ok: true });
const held = H.raidHit(r5, { guard: 3, lookout: true, residents: 3, standing: [{ key: '0,0', id: 'wall', cost: 2 }] }, { power: 4, day: 5 }, () => 0.9);
const hit = H.raidHit(r5, { guard: 0, residents: 0, standing: [{ key: '0,0', id: 'wall', cost: 2 }, { key: '1,0', id: 'garden', cost: 1 }] }, { power: 20, day: 6 }, () => 0.9);
ok('S5 a strong place holds; a weak one is hit: the cheapest thing burns, the lot stays burned until he rebuilds it', held.held && !hit.held && hit.burn && hit.burn.id === 'garden' && r5.burned['1,0'], JSON.stringify([held, hit]));
ok('S5 the map never writes his place to a crew (raidSettle answers his place itself)', /holds: function\(seat, r\)\{\s*\n?\s*if\(typeof homeIsHis === 'function' && homeIsHis\(r\.base\)\)\{ try\{ homeRaidResolve\(r\); \}catch\(_e\)\{\} return true; \}/.test(city));
ok('S5 ...and he hears it over the radio, never "walking at Custom"', /homeRaidComing\(crew\.from\.faction\)/.test(city) && /homeRadio\(/.test(city));

/* ---- S6 ---- */
ok('S6 tents, shacks, the house taken back, lit', [H.tierOf(0), H.tierOf(3), H.tierOf(6), H.tierOf(6, false, true), H.tierOf(1, true)].join() === '0,1,2,3,2');

if (process.argv.includes('--static')) { console.log('\nONE PLAN AT HIS PLACE (static): ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); }

/* ---- PLAY ---- */
(async () => {
  const { run } = require(path.join(ROOT, 'tools/bohemia_home_base_thirteen_shots.js'));
  const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/home_settlement/manifest.json'), 'utf8'));
  const piecesIn = ['kennel', 'memorial', 'tents', 'shacks', 'reclaimed'].filter(p => M.pieces[p] && M.hi && M.hi.pieces && M.hi.pieces[p]);
  ok('P0 the five new pieces are on his camera at the loading screen\'s size (kennel, memorial, tents, shacks, the house)', piecesIn.length === 5, piecesIn.join(','));
  for (const prof of ['phone_portrait', 'phone_landscape']) {
    const R = await run(prof, { tag: 'gate', raid: true, shots: process.argv.includes('--shots') });
    const tag = ' (' + (prof === 'phone_portrait' ? 'upright' : 'sideways') + ')';
    if (!R || !R.opened) { ok('L0 his place opened' + tag, false); continue; }
    const arr = ((R.arrive && R.arrive.lines) || []).join(' ');
    ok('L1 the walk in after a raid: one of his own says what it cost' + tag, /ash|buried|took/.test(arr) && R.arrive.voice !== 'YOUR MAN', arr + ' | ' + (R.arrive && R.arrive.voice));
    ok('L1 ...and that somebody is at the gate' + tag, /at the gate/i.test(arr), arr);
    ok('L1 no Custom and no unfilled {word} on any screen' + tag, !Object.keys(R.custom).length && !Object.keys(R.braces).length, JSON.stringify([R.custom, R.braces]));
    const A = R.deskA || {}, B = R.deskB || {};
    ok('L2 THE DESK: at most three builds, SOMETHING ELSE at most once, one NEXT TO EARN at most, HOW IT WORKS' + tag, A.tiles && A.tiles.length >= 1 && A.tiles.length <= 3 && A.else <= 1 && A.earn <= 1 && A.how === 1, JSON.stringify(A).slice(0, 300));
    ok('L2 none of the old widgets (chip row, night box, who-lives box, N OF 16, greyed tiles)' + tag, A.old === 0 && !/OF \d+ BUILDINGS OPEN|YOUR PLACE CAN|A NIGHT/.test(A.text || ''), A.old + ' | ' + (A.text || '').slice(0, 120));
    ok('L2 SOMETHING ELSE shows a different three' + tag, !A.else || (B.tiles && B.tiles.length && B.tiles.join() !== A.tiles.join()), (A.tiles || []).join() + ' -> ' + (B.tiles || []).join());
    const sh = R.sheets || {};
    ok('L3 a built lot says its rank and its NEXT (the wall)' + tag, (sh.wall_rank || []).some(x => /^up:NEXT|^top|^going/.test(x)) && /RANK|rank/.test(sh.wall || ''), JSON.stringify(sh.wall_rank) + ' | ' + (sh.wall || '').slice(0, 120));
    ok('L3 no BUILD MORE on a built lot' + tag, !Object.keys(sh).some(k => /BUILD MORE/.test(String(sh[k]))));
    ok('L4 the kennel: TAKE THE DOG puts the towns\' own dog in the bag' + tag, !!(sh.kennelTook && sh.kennelTook.took && sh.kennelTook.took.id === 'guard_dog' && sh.kennelTook.dogs >= 2), JSON.stringify(sh.kennelTook));
    ok('L4 the wall of names says them, and a battery is left under one' + tag, /Manny/.test(sh.memorial || '') && !!(sh.light && sh.light.name), (sh.memorial || '').slice(0, 100) + ' | ' + JSON.stringify(sh.light));
    ok('L5 the stranger at the gate, LET THEM IN: they live there' + tag, !!(R.gateIn && R.gateIn.residents.includes('MARISOL') && !R.gateIn.gate) && /in/.test(R.gateSaid || ''), JSON.stringify(R.gateIn) + ' | ' + R.gateSaid);
    const dr = Object.values(R.drawn || {});
    ok('L6 the burned lot is on his camera, black, and where they sleep stands on a back lot' + tag, dr.some(x => /^burned:/.test(x)) && dr.some(x => /^dwell:(tents|shacks|reclaimed)/.test(x)), JSON.stringify(R.drawn));
    ok('L6 nothing threw' + tag, !(R.errs || []).length, (R.errs || []).join(' | '));
  }
  console.log('\nONE PLAN AT HIS PLACE: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
