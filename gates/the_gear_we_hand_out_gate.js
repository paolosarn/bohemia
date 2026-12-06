#!/usr/bin/env node
/* THE GEAR WE HAND OUT (ARMORY 7, 12/6; VAMILY rule 517(d)(e), Paolo 12/5: 'even the strongest enemies, if you got a good weapon and you
   got good armor, you can get them down in four or five hits maximum'; the job board's row 927; rule 499(h) Battle Brothers first).
   records/BOHEMIA_ARMORY_SEVEN_THE_GEAR_WE_HAND_OUT_12_6_26.md. The measure: tools/bohemia_armory_the_gear_we_hand_out.js (the blow is
   COMBAT ELEVEN's Battle Brothers formula, proved equal to the live fight by THE HIT IS A TRUCK H1).
   Legs:
     G1 EVERY SHOP KEEPS BATTLE BROTHERS' LIST: armory.json shop_odds holds the weaponsmith's, fletcher's, marketplace's and armorer's
        lists as the scripts print them; every row they name carries those rolls at our shop, no plain row off the lists carries any
        (loot only), and `python3 tools/bohemia_armory.py check` reads every row on disk the same
     G2 THE TENTH HOUR: a town's gun shop holds a weapon that drops a Brigand Leader (middle armour) in his line (5) in at least 95
        deliveries in 100 (MEASURED 12/6 BEFORE, the value band: 83, the best on it 4.17 blows; Battle Brothers' weaponsmith 100, 2.77)
     G3 THE LATE GAME: a fort's gun shop does it at least 95 in 100 on the Leader and 85 on the Marauder (before 96 and 88)
     G4 GOOD ARMOUR: a town's armour shop holds a mail coat (150 and up) and a helmet (140 and up) in at least 95 deliveries in 100
        (before 37 and 44; Battle Brothers' armorer 100)
     G5 THE SHELF FITS: no delivery holds more than its shelf (weapons.json _shop holds: what a phone on its side shows beside his
        36-slot bag, SCROLLING IS ILLEGAL; Battle Brothers' own shelves are bigger) and a delivery is never near empty (half of it)
     G6 THE TOWN SCREEN DEALS IT: restock asks engine/bohemia_shelf_odds.js shelf for every shelf with its size, and no value band is left
     G7 THE TABLE HAS THE GEAR: COMBAT ELEVEN's hits-to-kill table carries the three rows of what we hand out (the door's weapon on the
        first hour's thug; a town's and a fort's most stocked weapon at his line on the Leader), each in his line and each the same as
        Battle Brothers' formula
     G8 NO GUN PROMISES A FREE LOAD (rule 521, Paolo 12/6: 'each bullet that I buy matches that I shoot'): every gun is paid from the
        company's one pool (the fight's pooled(): an entry in ours.gun_rounds), a drone kit apart; no gun's words say it refills; a
        rocket says what it costs (MEASURED 12/6: the tube said 'one use a fight, refilled after', Battle Brothers' Firelance)
   --plant: the measure reads the old value band: G2, G3 and G4 must go red.
   Run: node gates/the_gear_we_hand_out_gate.js [--plant] */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const G = require(path.join(ROOT, 'tools/bohemia_armory_the_gear_we_hand_out.js'));
const SO = require(path.join(ROOT, 'engine/bohemia_shelf_odds.js'));
const J = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };
const pc = x => (100 * x).toFixed(0);
(async () => {
  const plant = process.argv.includes('--plant');
  const WJ = J('records/target/bb/weapons.json'), W = WJ.rows, A = J('records/target/bb/armor.json'), SPEC = J('records/target/bb/armory.json');
  const bb = SPEC.shop_odds.bb, T = bb.translate || {}, shops = SPEC.shop_odds.value.shops;

  /* G1 */
  const rows = {}; W.forEach(r => { rows[r.id] = r; }); ['body', 'head', 'shields'].forEach(k => A[k].forEach(r => { rows[r.id] = r; }));
  const want = {};
  Object.keys(shops).forEach(ours => { if (!Array.isArray(shops[ours])) return; shops[ours].forEach(ln => (bb[ln] || []).forEach(e => { const id = T[e.S] || e.S; if (!rows[id]) return; (want[id] = want[id] || {})[ours] = (want[id][ours] || []).concat([e.R]); })); });
  const off = Object.keys(want).filter(id => Object.keys(want[id]).some(s => JSON.stringify(SO.rollsAt(rows[id], s)) !== JSON.stringify(want[id][s])));
  const loose = Object.keys(rows).filter(id => !want[id] && !(rows[id].armory) && SO.own(rows[id]));
  let check = '';
  try { check = cp.execFileSync('python3', [path.join(ROOT, 'tools/bohemia_armory.py'), 'check'], { cwd: ROOT, encoding: 'utf8', timeout: 180000 }).trim().split('\n').pop(); } catch (e) { check = 'RED: ' + String(e.stdout || e.message).trim().split('\n').pop(); }
  leg(['weaponsmith', 'fletcher', 'marketplace', 'armorsmith'].every(k => (bb[k] || []).length >= 15) && !off.length && !loose.length && /shop rolls/.test(check),
    '*** G1 EVERY SHOP KEEPS BATTLE BROTHERS\' LIST *** (499(h)): ' + Object.keys(want).length + ' rows on the lists carry their rolls; no plain row off them sells',
    'lists ' + ['weaponsmith', 'fletcher', 'marketplace', 'armorsmith'].map(k => k + ' ' + (bb[k] || []).length).join(', ') + (off.length ? '; OFF ' + off.slice(0, 6).join(', ') : '') + (loose.length ? '; LOOSE ' + loose.slice(0, 6).join(', ') : '') + '; the tool: ' + check);

  /* G2, G3: the gun shop at each stage, on the shelf the town screen deals (or the old band, planted) */
  const M = G.measure({ before: plant, deliveries: 300 });
  const at = (stage, en) => M.stages.find(s => s.stage === stage).on[en];
  const t = at('tenth', 'brigand_leader'), lL = at('late', 'brigand_leader'), lM = at('late', 'brigand_marauder');
  leg(t.shelf.withGood >= 0.95, '*** G2 THE TENTH HOUR *** (517(a)): a town\'s gun shop holds a weapon that drops a Brigand Leader in ' + G.HIS_LINE + ' or fewer in ' + pc(t.shelf.withGood) + ' deliveries in 100',
    'the best on it ' + t.shelf.bestMean.toFixed(2) + ' blows; Battle Brothers\' weaponsmith ' + pc(t.bbShelf.withGood) + ', ' + t.bbShelf.bestMean.toFixed(2) + (plant ? ' (PLANTED: the old band)' : ''));
  leg(lL.shelf.withGood >= 0.95 && lM.shelf.withGood >= 0.85, '*** G3 THE LATE GAME ***: a fort\'s gun shop at his line on the Leader ' + pc(lL.shelf.withGood) + ' in 100, on the Marauder ' + pc(lM.shelf.withGood),
    'the best ' + lL.shelf.bestMean.toFixed(2) + ' and ' + lM.shelf.bestMean.toFixed(2) + ' blows; Battle Brothers ' + lL.bbShelf.bestMean.toFixed(2) + ' and ' + lM.bbShelf.bestMean.toFixed(2));

  /* G4 */
  const AR = G.measureArmour(plant), town = AR.find(a => a.tier === 'town');
  leg(town.ours.withMail >= 0.95 && town.ours.withHelm >= 0.95, '*** G4 GOOD ARMOUR *** (517(a)): a town\'s armour shop holds a mail coat in ' + pc(town.ours.withMail) + ' deliveries in 100, a helmet in ' + pc(town.ours.withHelm),
    'the best body ' + town.ours.bodyBest.toFixed(0) + ', head ' + town.ours.headBest.toFixed(0) + '; Battle Brothers\' armorer ' + town.bb.bodyBest.toFixed(0) + ' / ' + town.bb.headBest.toFixed(0));

  /* G5 */
  const H = (WJ._shop || {}).holds || {}, sizes = [];
  [['camp', 'arms'], ['town', 'smith'], ['fortress', 'smith']].forEach(([tier, k]) => { const d = G.shelfDeliveries(tier, k, 200); sizes.push({ tier, k, max: Math.max(...d.map(x => x.length)), mean: d.reduce((s, x) => s + x.length, 0) / d.length, holds: H[k] }); });
  const sum = o => Object.keys(o || {}).reduce((s, k) => s + (o[k] | 0), 0);
  AR.forEach(a => sizes.push({ tier: a.tier, k: a.tier === 'camp' ? 'arms (armour)' : 'armourer', max: null, mean: a.ours.pieces, holds: sum(H[a.tier === 'camp' ? 'arms_armour' : 'armourer']) }));
  leg(H.smith > 0 && sum(H.armourer) > 0 && H.arms > 0 && sum(H.arms_armour) > 0 && sizes.every(s => (s.max == null || s.max <= s.holds) && s.mean >= s.holds / 2),
    'G5 THE SHELF FITS: ' + sizes.map(s => s.tier + ' ' + s.k + ' ' + s.mean.toFixed(1) + ' of ' + s.holds).join(', '));

  /* G6 */
  const SET = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'), 'utf8');
  const rs = SET.slice(SET.indexOf('function restock(){'), SET.indexOf('function shelfOnTheClock()'));
  leg(/SO\.shelf\(/.test(rs) && /holds:holds/.test(rs) && /BB\.holds = \(a\[0\]\._shop && a\[0\]\._shop\.holds\)/.test(SET) && !/band = tier/.test(rs) && !/RARE_W/.test(rs),
    'G6 THE TOWN SCREEN DEALS IT: restock asks the shelf\'s odds for every shelf with its size; the value band and the one-row roll are gone');

  /* G7 */
  const HT = require(path.join(ROOT, 'tools/bohemia_hits_to_kill.js'));
  let tab = [], boot = null; try { tab = (await HT.table()).filter(r => r.gear); } catch (e) { boot = String(e && e.message || e).slice(0, 160); }
  if (boot) console.log('    (the live fight engine would not boot for the table: ' + boot + ')');
  leg(tab.length === 3 && tab.every(r => r.ours <= G.HIS_LINE && Math.abs(r.ours - r.bb) <= 0.05),
    '*** G7 THE TABLE HAS THE GEAR *** (517(d)): ' + tab.map(r => r.stage + ' ' + r.weapon + ' on ' + r.enemy + ' ' + r.ours.toFixed(2)).join(', '));

  /* G8 (rule 521): every gun the fight calls a gun is paid from the company's one pool (an entry in ours.gun_rounds by_id or by_class,
     the fight's pooled()), a drone kit apart (its own charges, AMMO ONE); no gun row's words say it refills (Battle Brothers' quiver,
     refilled free after a fight) */
  const OURS = J('records/target/bb/ours.json'), GR = OURS.gun_rounds.value, GC = OURS.gun_classes.value;
  const guns = W.filter(r => r.value != null && (r.gun || GC.indexOf(r['class']) >= 0));
  const unpaid = guns.filter(r => !(GR.consumable || []).includes(r.id) && GR.by_id[r.id] == null && GR.by_class[r['class']] == null).map(r => r.id);
  const refill = guns.filter(r => /refill/i.test(JSON.stringify([r.skills, r.armory && r.armory.role, r.armory && r.armory.line]))).map(r => r.id);
  const rockets = guns.filter(r => GR.per_shot_by_id[r.id] > 1);
  leg(guns.length >= 40 && !unpaid.length && !refill.length && rockets.every(r => /company's rounds/.test(JSON.stringify(r.skills))),
    '*** G8 NO GUN PROMISES A FREE LOAD *** (521): ' + guns.length + ' guns, every one paid from the company\'s rounds; ' + rockets.length + ' rockets say what each costs; none says it refills',
    (unpaid.length ? 'UNPAID ' + unpaid.slice(0, 6).join(', ') : '') + (refill.length ? ' REFILLS ' + refill.slice(0, 6).join(', ') : ''));

  console.log('=== THE GEAR WE HAND OUT GATE: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
