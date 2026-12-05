#!/usr/bin/env node
/* EVERY WEAPON SAYS WHAT HIT (ARMORY 6, 12/5; VAMILY rule 515(a), Paolo playing Battle Brothers' fight: 'it doesn't feel like there's
   enough weight between the weapon types. Like they don't get their own sound effects that I hear... The screen doesn't shake a little
   bit.' The coordinator's order: every weapon in the armory says which kind it is, club, blade, pistol, rifle, shotgun or heavy, so
   SOUNDS' sounds and FIGHT SCREEN's shake know what hit). records/BOHEMIA_ARMORY_SIX_EVERY_WEAPON_SAYS_WHAT_HIT_12_5_26.md.

   Holds:
     K1  THE SIX: armory.json 'hits_as' names exactly club, blade, pistol, rifle, shotgun, heavy, each with what it sounds like and its
         shake; 'big' is the heavy one's alone (his words: 'a small screen shake on a hit, bigger on a heavy one')
     K2  EVERY ROW: every weapons.json row, Battle Brothers' and ours, carries one of the six (PLANTED: a row with none is caught)
     K3  THE TOOL AGREES: `python3 tools/bohemia_armory.py check` finds no row on disk stale against armory.json's rule
     K4  THE RULES HOLD: every row ours.pistol_shot fires is a pistol; the belt, the rockets and the drones heavy; a two-handed melee row
         heavy; a whip a club; no gun a club or a blade; a one-handed pipe a club, a one-handed sword a blade (PLANTED: a pistol called a
         club, a maul called a club, a rocket called a shotgun, each caught)
     K5  THE PISTOL'S SHOT IS A PISTOL: the fight's pistolShot rides a javelin row for its shot and still says 'pistol' on the shot
         itself (PLANTED: the fight with the carry taken out says 'club', caught)
     K6  IN THE FIGHT: real fights on AUTO through the fight's own rules (tools/bohemia_fight_headless.js), bands from day 1 to day 60
         with champions: every man's weapon in hand reads one of the six by THE ONE READ, (w.of && w.of.hits_as) || w.hits_as, his bare
         fists too (ours.weapon_kinds.bare_hands, the fight's fistsRow)
   AND THE SAME BUILD'S OTHER HALF (ARMORY FIVE B's NEXT):
     K7  THE CHAMPION WEARS HIS PRIZE: engine/bohemia_wear.js of() reads a man of theirs' seenWearing (his own rows win), and every
         champion's named coat or helmet is what he is seen wearing (PLANTED: none set, nothing worn)
     K8  THE NINE ARE THEIR OWN: the Keepers' champions roll their six (Battle Brothers' Barbarian Chosen), the Heavies' the Push Bar
         (the Orc Warrior's), a road crew's none
   node gates/every_weapon_says_what_hit_gate.js */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
let pass = 0, fail = 0;
const leg = (c, n, why) => { c ? pass++ : fail++; console.log('  ' + (c ? 'ok  ' : 'FAIL') + ' ' + n + (why ? '  [' + why + ']' : '')); };
const t0 = Date.now();
const SIX = ['club', 'blade', 'pistol', 'rifle', 'shotgun', 'heavy'];
const BB = p => JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb', p), 'utf8'));
const SPEC = BB('armory.json'), W = BB('weapons.json'), OURS = BB('ours.json');
const H = SPEC.hits_as && SPEC.hits_as.value, PS = OURS.pistol_shot.value;
const readOf = w => w ? ((w.of && w.of.hits_as) || w.hits_as) : null;   /* THE ONE READ (armory.json hits_as.read) */

/* ---------------- K1 the six ---------------- */
const kinds = H ? Object.keys(H.kinds) : [];
leg(!!H && kinds.length === 6 && SIX.every(k => kinds.indexOf(k) >= 0) && SIX.every(k => H.kinds[k].says && /^(small|big)$/.test(H.kinds[k].shake))
  && SIX.filter(k => H.kinds[k].shake === 'big').join() === 'heavy' && SPEC.hits_as.draft === true,
  "K1 THE SIX: club, blade, pistol, rifle, shotgun, heavy, each what it sounds like and its shake; 'big' the heavy one's alone",
  kinds.map(k => k + ' ' + H.kinds[k].shake).join(', '));

/* ---------------- K2 every row ---------------- */
const unkinded = rows => rows.filter(r => SIX.indexOf(r.hits_as) < 0).map(r => r.id);
const bad2 = unkinded(W.rows), tally = {};
W.rows.forEach(r => { tally[r.hits_as] = (tally[r.hits_as] || 0) + 1; });
const plant2 = unkinded(W.rows.map((r, i) => i === 7 ? Object.assign({}, r, { hits_as: undefined }) : r));
leg(W.rows.length >= 229 && !bad2.length && W.rows.filter(r => r.armory).length >= 103,
  'K2 EVERY ROW: every weapons.json row (Battle Brothers\' and ours) carries one of the six', W.rows.length + ' rows: ' + SIX.map(k => k + ' ' + (tally[k] || 0)).join(', ') + (bad2.length ? '; NONE: ' + bad2.join(', ') : ''));
leg(plant2.length === 1 && plant2[0] === W.rows[7].id, 'K2 PLANTED: a row with its kind taken off is caught by name', plant2.join(', '));

/* ---------------- K3 the tool agrees ---------------- */
let tool = '', code = 0;
try { tool = cp.execFileSync('python3', [path.join(ROOT, 'tools/bohemia_armory.py'), 'check'], { cwd: ROOT, encoding: 'utf8', timeout: 120000 }); }
catch (e) { code = e.status || 1; tool = String(e.stdout || '') + String(e.stderr || ''); }
const tl = tool.split('\n').filter(l => /^ARMORY/.test(l));
leg(code === 0 && tl.some(l => /^ARMORY: hits_as /.test(l)) && !tl.some(l => /STALE|REFUSED/.test(l)),
  "K3 THE TOOL AGREES: tools/bohemia_armory.py check finds every row's kind on disk as armory.json's rule writes it", tl.join(' | ').slice(0, 300));

/* ---------------- K4 the rules hold ---------------- */
const MELEE = H.two_hands_heavy, isWhip = r => !!r.whip || (r.skills || []).some(k => k.name === 'Whip' || k.name === 'Lash');
function broken(rows) {
  const out = [];
  rows.forEach(r => {
    const k = r.hits_as, two = (r.hands || 1) === 2, byRow = H.by_row[r.id];
    if (byRow) { if (k !== byRow.as) out.push(r.id + ' by_row ' + byRow.as + ' but ' + k); return; }
    if (H.by_fire[r.fire] && k !== H.by_fire[r.fire]) out.push(r.id + ' fires ' + r.fire + ' but ' + k);
    else if (!H.by_fire[r.fire] && (PS.by_row[r.id] || r.class === PS.class) && k !== 'pistol') out.push(r.id + ' a pistol in our hands but ' + k);
    else if (!H.by_fire[r.fire] && r.class !== PS.class && isWhip(r) && k !== 'club') out.push(r.id + ' a whip but ' + k);
    else if (!H.by_fire[r.fire] && !isWhip(r) && MELEE.indexOf(r.class) >= 0 && two && k !== 'heavy') out.push(r.id + ' two-handed ' + r.class + ' but ' + k);
    if (/^(crossbow|firearm|bow|dagger)$/.test(r.class) && /^(club|blade)$/.test(k)) out.push(r.id + ' a gun (' + r.class + ') called ' + k);
    if (!two && !isWhip(r) && r.class === 'mace' && k !== 'club') out.push(r.id + ' a one-handed pipe but ' + k);
    if (!two && r.class === 'sword' && k !== 'blade') out.push(r.id + ' a one-handed sword but ' + k);
  });
  return out;
}
const bad4 = broken(W.rows);
const pick = (pred) => W.rows.find(pred);
const pistol = pick(r => PS.by_row[r.id]), maul = pick(r => r.id === 'splitting_maul'), rocket = pick(r => r.fire === 'rocket');
const planted = [Object.assign({}, pistol, { hits_as: 'club' }), Object.assign({}, maul, { hits_as: 'club' }), Object.assign({}, rocket, { hits_as: 'shotgun' })];
const bad4p = broken(planted);
leg(!bad4.length && W.rows.filter(r => PS.by_row[r.id]).every(r => r.hits_as === 'pistol') && W.rows.filter(r => /^(belt|rocket|tube|drone|spot)$/.test(r.fire)).every(r => r.hits_as === 'heavy'),
  'K4 THE RULES HOLD: the pistols pistols, the belt, rockets and drones heavy, two-handed melee heavy, whips clubs, no gun a club or a blade',
  bad4.length ? bad4.slice(0, 8).join('; ') : 'pistols ' + W.rows.filter(r => r.hits_as === 'pistol').length + ', heavy ' + W.rows.filter(r => r.hits_as === 'heavy').length);
leg(new Set(bad4p.map(s => s.split(' ')[0])).size === 3, 'K4 PLANTED: a pistol called a club, a maul called a club and a rocket called a shotgun are each caught', bad4p.join('; '));

/* ---------------- K5 the pistol's shot is a pistol ---------------- */
const ctx = engine(), F = ctx.FIGHT, DB = ctx.DB, T = F._t;
const shots = W.rows.filter(r => PS.by_row[r.id]).map(r => T.pistolShot(DB.weapons.rows.find(x => x.id === r.id))).filter(Boolean);
leg(shots.length >= 18 && shots.every(s => s.hits_as === 'pistol' && readOf(s) === 'pistol' && s.rides),
  "K5 THE PISTOL'S SHOT IS A PISTOL: every pistol's shot rides a javelin row and still says 'pistol' on itself", shots.length + ' shots: ' + shots.slice(0, 4).map(s => s.id + ' rides ' + s.rides + ' = ' + s.hits_as).join(', '));
const cut = engine({ patch: rules => rules.replace(', hits_as: w.hits_as,', ',') });
const cs = cut.FIGHT._t.pistolShot(cut.DB.weapons.rows.find(x => x.id === pistol.id));
leg(cs && cs.hits_as !== 'pistol', "K5 PLANTED: the fight with the carry taken out says the javelin's kind on the shot itself, caught", cs ? pistol.id + ' -> ' + cs.hits_as : 'no shot');

/* ---------------- K6 in the fight ---------------- */
const seen = {}, none = [], errs = []; let men = 0, fights = 0;
const bands = [{ count: 5, days: 1 }, { count: 6, days: 20 }, { count: 7, days: 40, skulls: 2 }, { count: 8, days: 60, skulls: 3 }];
bands.forEach((b, i) => [1, 2, 3].forEach(s => {
  const seed = 11 + i * 7 + s;
  try {
    ctx.setSeed(seed);
    F.setup({ seed, kind: 'strip', auto: true, formation: null, party: Object.assign({ faction: 'brigands' }, b) });
    const look = () => F.S.units.forEach(u => { if (!u.weapon || u.beast) return; men++; const k = readOf(u.weapon); if (SIX.indexOf(k) < 0) none.push(u.kind + ':' + u.weapon.id); else seen[k] = (seen[k] || 0) + 1; });
    look();
    let g = 0; while (!F.S.over && g < 6000) { const u = F.current(); if (!u) break; F.aiStep(u); g++; }
    look(); fights++;
  } catch (e) { errs.push(seed + ': ' + String(e.message).slice(0, 100)); }
}));
leg(!errs.length && fights === 12 && men > 100 && !none.length && Object.keys(seen).length >= 4,
  "K6 IN THE FIGHT: twelve real fights on AUTO, day 1 to day 60 with champions; every man's weapon in hand reads one of the six",
  errs.length ? errs.join('; ') : men + ' looks at a weapon in hand: ' + Object.keys(seen).map(k => k + ' ' + seen[k]).join(', ') + (none.length ? '; NONE: ' + none.slice(0, 6).join(', ') : ''));

/* ---------------- ARMORY 6's round, the same build: the champion wears his prize; the nine kept pieces ---------------- */
const vm = require('vm'), wctx = { console, fetch: undefined, localStorage: { getItem: () => null } }; wctx.window = wctx; vm.createContext(wctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'engine/bohemia_wear.js'), 'utf8'), wctx);
const BW = wctx.BohemiaWear, ofU = u => BW.of(u);
const w1 = ofU({ headRow: null, bodyRow: null, seenWearing: { head: 'champ_head_sloth_claw' } }), w2 = ofU({ headRow: { id: 'riot_helmet' }, bodyRow: null, seenWearing: { head: 'champ_head_sloth_claw' } });
const KEPT = /short_face|dire_chain|containment|dire_skull|sloth_claw|latifrons|push_bar|server_door|hatchback/, seenBad = [], tallyK = {};
['keepers', 'heavies', 'brigands'].forEach(fac => { tallyK[fac] = { champs: 0, kept: 0 };
  for (let d = 1; d <= 40; d++) for (const c of [5, 7]) { const seed = d * 13 + c; ctx.setSeed(seed);
    F.setup({ seed, kind: 'strip', auto: false, formation: null, party: { faction: fac, count: c, days: d * 4, skulls: 3 } });
    F.S.units.filter(u => u.champion).forEach(u => { const p = u.prize && u.prize.named; tallyK[fac].champs++; if (p && KEPT.test(p.id)) tallyK[fac].kept++;
      if (p && (p.part === 'body' || p.part === 'head') && (BW.of(u) || {})[p.part] !== p.id) seenBad.push(u.kind + ' ' + p.id); }); } });
leg(w1.head === 'champ_head_sloth_claw' && w2.head === 'riot_helmet' && !seenBad.length && tallyK.keepers.champs > 10,
  "K7 THE CHAMPION WEARS HIS PRIZE: BohemiaWear.of reads a man of theirs' seenWearing (his own rows win), and every champion's named coat or helmet is what he is seen wearing",
  'of() ' + w1.head + ' / ' + w2.head + '; ' + (seenBad.length ? 'NOT WORN: ' + seenBad.slice(0, 5).join(', ') : 'every named coat and helmet worn'));
const planted7 = BW.of({ headRow: null, bodyRow: null });
leg(!planted7.head, 'K7 PLANTED: a champion with no seenWearing is seen wearing nothing (the before)', JSON.stringify(planted7));
leg(tallyK.keepers.kept > tallyK.keepers.champs / 3 && tallyK.heavies.kept > 0 && tallyK.brigands.kept === 0,
  "K8 THE NINE ARE THEIR OWN: the Keepers' champions roll their six (Battle Brothers' Barbarian Chosen), the Heavies' the Push Bar (the Orc Warrior's), a road crew's none",
  JSON.stringify(tallyK));

console.log('\nEVERY WEAPON SAYS WHAT HIT: ' + pass + '/' + fail + '  (' + ((Date.now() - t0) / 1000).toFixed(1) + ' s)');
process.exit(fail ? 1 : 0);
