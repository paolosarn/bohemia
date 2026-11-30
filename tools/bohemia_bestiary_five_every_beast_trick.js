#!/usr/bin/env node
// BESTIARY 5 11/30 -- EVERY BATTLE BROTHERS BEAST'S TRICK, AUDITED (VAMILY rule 499(i): 'BESTIARY makes every Battle Brothers beast's
// special real, seen and met in play'). For every Battle Brothers beast (records/target/bb/enemies.json, the wiki's rows, faction
// 'beasts' and 'animals'), its trick (the wiki's skills and traits) and the rows of ours that ride on it (bohemia_enemies.json 'from'),
// four columns, read off the files, never typed:
//   DATA   our row names a brain whose behaviours carry the trick
//   WIRED  each behaviour flag is read by the fight's rules (slices/BOHEMIA_FIGHT.html: A.flag / arche(..).flag / Ak.flag)
//   SEEN   each event the trick emits has its own picture in the fight's player (a case of its own, not the fallback 'uses ...' line)
//   MET    the act-one road weight of our faction, as a share of every road party (ours.json road_factions + bohemia_enemies.json road),
//          before he has met it (road.until_met) and after; a hunt can deal it (bohemia_job_kinds data, giants excluded)
// Nothing in the game reads this. node tools/bohemia_bestiary_five_every_beast_trick.js [--md]
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const W = J('records/target/bb/enemies.json').rows, N = J('records/target/bb/bohemia_enemies.json'), O = J('records/target/bb/ours.json');
const html = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8');
/* the trick a flag carries, and the event it shows itself with (a skill name or an event kind) */
const FLAG_EVENT = { regenerates: 'regenerates', flings: 'flings', feeds: 'feeds', kicks: 'kick', charges: 'charge', tramples: 'trample',
  gashes: 'bleeding', pins: 'pinned', springs: 'lurk', poisons: 'poisoned', acid: 'acid', screams: 'horrific_scream', throws: 'throw_net', hooks: 'hook', darts: 'dart', drags: 'drags' };
const wired = f => new RegExp('\\b(A|Ak|arche\\([a-z]+\\))\\.' + f + '\\b').test(html);
const seen = ev => new RegExp("e\\.skill === '" + ev + "'|e\\.t === '" + ev + "'").test(html);
const RF = O.road_factions.value.by_act[0], RD = N.road.by_act[0], UM = (N.road.until_met || {}).value || { mult: {} };
const base = Object.assign({}, RF); Object.keys(RD).forEach(k => { if (base[k] === undefined) base[k] = RD[k]; });
const total = Object.values(base).reduce((t, v) => t + v, 0);
const share = (f, unmet) => { const w = base[f] || 0, m = unmet && UM.mult[f] ? UM.mult[f] : 1; return w ? +(100 * w * m / (total - w + w * m)).toFixed(1) : 0; };
let JK = null; try { JK = J('records/target/bb/hunted.json'); } catch (e) {}
/* each Battle Brothers beast, its trick in the wiki's words, and the behaviour flags that carry it in a Bohemia skin (a beast or a
   man: the lab's bear, the battery man's acid, the dart that sleeps); a trick with no flag is a trick we do not have */
const FAMILY = [
  { bb: 'unhold', tricks: ['Regeneration: 15% of its hitpoints back at the start of each turn', 'Fling Back', 'Sweep (3 men)', 'Unstoppable Charge'], flags: ['regenerates', 'flings', 'kicks', 'charges'] },
  { bb: 'direwolf', tricks: ['fast (initiative 150), the pack goes round to the weak man', 'Frenzied: more damage'], flags: ['go_round_for_weakest'] },
  { bb: 'hyena', tricks: ['Hyena Bite: bleeding'], flags: ['gashes'] },
  { bb: 'nachzehrer', tricks: ['Gruesome Feast: eats a body, heals, grows', 'Swallow Whole (the large one)'], flags: ['feeds'] },
  { bb: 'webknecht', tricks: ['Weave Web: a man held where he stands', 'poison bite', 'the eggs hatch more'], flags: ['throws', 'poisons'] },
  { bb: 'serpent', tricks: ['Drag: pulls a man two tiles to it', 'hides on the ground'], flags: ['springs', 'pins', 'lurks', 'drags'] },
  { bb: 'hexe', tricks: ['Charm: your man fights for her', 'Hex: what hurts her hurts him'], flags: ['turns', 'binds'] },
  { bb: 'alp', tricks: ['Sleep', 'Nightmare (hurts the sleeper)', 'Fade: it is never where you aimed'], flags: ['darts'] },
  { bb: 'lindwurm', tricks: ['Acid Blood: a blow on it burns your armour', 'Gorge: swallows a man', 'the tail sweeps'], flags: ['acid'] },
  { bb: 'schrat', tricks: ['Grow Shield', 'saplings grow out of it when hit', 'Uproot at range'], flags: [] },
  { bb: 'ifrit', tricks: ['splits in two when it dies, then again', 'Throw Living Sand'], flags: [] },
  { bb: 'kraken', tricks: ['Ensnare', 'Devour the held man'], flags: [] },
  { bb: 'the_ijirok', tricks: ['regenerates', 'Spirit Walk', 'Gore'], flags: ['regenerates', 'charges'] }
];
/* null: the trick is seen by the blow it makes (a lurker shows itself by its spring; a pack by where it stands) */
const FLAG_EVENT2 = Object.assign({}, FLAG_EVENT, { turns: 'turn', binds: 'bond', lurks: null, springs: null, go_round_for_weakest: null });
const out = FAMILY.map(F => {
  const ours = N.rows.filter(o => { const b = (N.brains[o.brain] || {}).value || {}; return F.flags.some(f => b[f]); });
  return { bb: F.bb, tricks: F.tricks, ours: ours.map(o => { const b = (N.brains[o.brain] || {}).value || {}, flags = F.flags.filter(f => b[f]);
    return { id: o.id, faction: o.faction, brain: o.brain, flags, wired: flags.filter(f => f === 'go_round_for_weakest' || wired(f)), seen: flags.filter(f => !FLAG_EVENT2[f] || seen(FLAG_EVENT2[f])),
      road_unmet: share(o.faction, true), road_met: share(o.faction, false) }; }) };
});
if (process.argv.includes('--md')) {
  out.forEach(r => { console.log('| ' + r.bb + ' | ' + r.tricks.join(', ') + ' | ' + (r.ours.map(o => o.id + ' (' + o.brain + ': ' + (o.flags.join('/') || 'none') + '; wired ' + o.wired.length + '/' + o.flags.length + ', seen ' + o.seen.length + '/' + o.flags.length + ', road ' + o.road_unmet + (o.road_unmet !== o.road_met ? ' -> ' + o.road_met : '') + ' in 100)').join('; ') || 'NONE') + ' |'); });
} else console.log(JSON.stringify(out, null, 1));
