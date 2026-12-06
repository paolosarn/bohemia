#!/usr/bin/env node
/* THE HIT IS A TRUCK (COMBAT ELEVEN, VAMILY rule 517, Paolo 12/5: 'in Battle Brothers you're not seeing like a -12 damage done...
   even the strongest enemies, if you got a good weapon and good armor, you can get them down in four or five hits maximum... I'm
   confused why the damage is the way it is compared to the health and the armor... getting hit feels like you're getting hit by a
   truck'). records/BOHEMIA_COMBAT_ELEVEN_THE_GANG_AND_THE_TRUCK_12_6_26.md.
   The measure is the HITS-TO-KILL table (tools/bohemia_hits_to_kill.js): ten of our matchups and two of Battle Brothers' own, each
   played 4000 times on the same rolls through the live fight's hitDamage and through Battle Brothers' formula written from the
   library alone.
   Legs:
     H1 THE FORMULA IS BATTLE BROTHERS': on every matchup ours takes the same hits as Battle Brothers' (within 0.05) and the first
        blow tears off the same armour and takes the same health (MEASURED 12/6 before: ours took 5 to 16 in 100 more blows, the first
        blow's health 3 where Battle Brothers says 18, because the tenth of the armour that holds the health back was read BEFORE the
        blow took its part; his '-6, -12');
     H2 HIS LINE: a good weapon on the strongest man of its stage (the marked matchups: the two-handed hammer on the Brigand Leader,
        Battle Brothers' greataxe on him) drops him in at most HIS_LINE hits;
     H3 A HIT SAYS BOTH: a blow that lands carries what it tore off the armour AND what it took off the health, so the screen can
        say both, never a lone -6 (the data; how it looks is FIGHT SCREEN's, the job board's row);
   --plant: Battle Brothers' column read the old way (the armour before the blow): H1 must go red.
   Run: node gates/the_hit_is_a_truck_gate.js [--plant] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const T = require(path.join(ROOT, 'tools/bohemia_hits_to_kill.js'));
const HIS_LINE = 5;
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };
(async () => {
  const plant = process.argv.includes('--plant');
  const rows = await T.table({ plant: plant });
  rows.forEach(r => console.log('    ' + (r.stage + ' ' + r.job).padEnd(14) + (r.weapon + ' vs ' + r.enemy).padEnd(44) + 'ours ' + r.ours.toFixed(2) + '  Battle Brothers ' + r.bb.toFixed(2)
    + '   first blow: -' + r.firstOurs.armour + ' armour, -' + r.firstOurs.hp + ' health' + (r.his ? '   [his line]' : '') + (r.ref ? '   [Battle Brothers\' own weapon]' : '')));
  const off = rows.filter(r => Math.abs(r.ours - r.bb) > 0.05 || r.firstOurs.hp !== r.firstBB.hp || r.firstOurs.armour !== r.firstBB.armour);
  leg(rows.length >= 10 && !off.length, '*** H1 THE FORMULA IS BATTLE BROTHERS\' *** (517(d)): every matchup the same hits to kill and the same first blow as Battle Brothers\' formula',
    rows.length + ' matchups' + (off.length ? '; OFF: ' + off.map(r => r.weapon + ' vs ' + r.enemy + ' ours ' + r.ours.toFixed(2) + ' BB ' + r.bb.toFixed(2) + ' (first -' + r.firstOurs.hp + ' vs -' + r.firstBB.hp + ')').join('; ') : ''));
  const his = rows.filter(r => r.his || (r.ref && r.enemyId === 'brigand_leader'));
  const over = his.filter(r => r.ours > HIS_LINE);
  leg(his.length >= 2 && !over.length, '*** H2 HIS LINE *** (517(a)): a good weapon drops the strongest man of its stage in at most ' + HIS_LINE + ' hits',
    his.map(r => r.weapon + ' vs ' + r.enemy + ' ' + r.ours.toFixed(2)).join(', '));
  /* H3: read off the fight's own event (the rules emit it; the gate reads the text the page plays, never a copy) */
  const html = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8');
  const ev = html.match(/emit\(\{ t: 'attack', id: a\.id, to: t\.id, hit: r\.hit, head: r\.head, hp: r\.hp, armour: r\.armour,/);
  leg(!!ev && rows.every(r => r.firstOurs.armour >= 0 && r.firstOurs.hp >= 1), '*** H3 A HIT SAYS BOTH *** (517(a)): the blow that lands carries the armour it tore off and the health it took (the screen\'s two numbers)',
    ev ? 'the attack event carries hp and armour; the first blows: ' + rows.slice(0, 3).map(r => '-' + r.firstOurs.armour + ' armour -' + r.firstOurs.hp + ' health').join(', ') : 'the attack event lost its armour number');
  console.log('=== THE HIT IS A TRUCK GATE: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
