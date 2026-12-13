#!/usr/bin/env node
/* A STRONG COMPANY NEVER MEETS A LONE WEAK BEAST (WILD ONE 12/13/26, VAMILY rule 637(c); Paolo 12/13: 'I'm still going around killing one
   cheap ass lion or something. Like, bro, like, have it like the strongest lion fucking humanly possible or something, like, or 2 of them or
   3 of them... you're not scaling the fights to like have it be worth it for real'; ask row 1124;
   records/BOHEMIA_WILD_ONE_THE_WILD_FIGHTS_ON_WILD_GROUND_12_13_26.md s3).

   MEASURED BEFORE (the demo at phone size, six men of level 7 on day 45, strength 150): Red Rock and Sandy Valley sent ONE mountain lion
   (110 hitpoints), the Mt Charleston lodge one plain bear, Gypsum Cave one plain sloth, though the job's own math wanted eight men for
   that company and paid for eight.

   C1 THE DATA (records/target/bb/bohemia_enemies.json numbers.wild_scale): on, sourced (Battle Brothers' one budget and its Frenzied beasts,
      his words); its giants are the map's own (records/target/BOHEMIA_JOB_KINDS.json giants.kinds, rule 389: one fact in two files); the
      mountain lion's grown pack is three ('or 2 of them or 3 of them') and over its pack_max; every beast faction of the bestiary has a
      champion's title and five names (champions.by_faction, drafts for WORDS).
   C2 THE BAND (the live fight's own band maker and setup, headless, every beast faction): against six men of level 7 (the job's eight on
      day 45) and against the endgame (thirteen at over 2.5 on day 100), NO BAND IS ONE PLAIN ANIMAL: a lone animal is its kind's champion,
      and a band is never fewer than one animal for every three men the math sends, up to its kind's own cap.
   C2r RED ROCK: the lions asked as the place asks them (the math's eight) are two or three, and the strongest is the champion.
   C3 NOTHING FORCED EARLY: a young company (two and three men, days 5 and 10) still meets the one lion, no champion; a strong company in
      the first week meets more animals but no champion (rule 120(a)).
   C4 THE CHAMPION BEAST: Battle Brothers' champion numbers on its row (hitpoints x1.35), a name from its own faction's list, its title,
      drawn bigger (u.beastChamp, the fight's bodyK), no named weapon or armour on an animal, its prize batteries in the champion's range.
   C5 THE PAY GROWS: the spoils pay a dead beast champion's prize (engine/bohemia_spoils.js), never a live one's; a place's fight pays by the
      math's men (engine/bohemia_locations.js fightPay), so the strong company's fight pays more than the young one's.
   C6 THE DOORS: a place asks a beast at the math's count (slices/bohemia_place_visits.js), a wild band rolls at what the math sent
      (slices/bohemia_wild_bands.js), the map's roll keeps what the math wanted (slices/bohemia_job_danger.js rollInto), the alpha and the
      demo hand it to the fight, the champion's read names no bite as its prize.
   C7 PLANTED: wild_scale off in the fight's memory: the bear against six men of level 7 is one plain bear again, and the place's old ask one plain lion (what C2 refuses).
   Run: node gates/a_strong_company_never_meets_a_lone_weak_beast_gate.js   (about 40 s) */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const T = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
function ok(name, cond, said) { if (cond) pass++; else fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + ' -- ' + said); return !!cond; }

(async () => {
  const NE = J('records/target/bb/bohemia_enemies.json'), JK = J('records/target/BOHEMIA_JOB_KINDS.json');
  const WS = NE.numbers.wild_scale, V = WS && WS.value;
  const beastF = Object.keys(NE.factions).filter(f => NE.factions[f] && NE.factions[f].beast);
  /* C1 */
  const giantsMap = ((JK.giants && JK.giants.kinds) || []).slice().sort().join(','), giantsOurs = ((V && V.giants) || []).slice().sort().join(',');
  const BF = NE.champions.by_faction || {}, noNames = beastF.filter(f => !(BF[f] && BF[f].title && (BF[f].names || []).length >= 5 && BF[f].draft));
  ok('C1 the data', !!(V && V.on) && /Frenzied/.test(WS.source || '') && /cheap ass lion/.test(WS.quote || '') && giantsMap === giantsOurs && (V.pack_grown || {}).lions === 3 && (NE.factions.lions.pack_max | 0) < 3 && !noNames.length && V.men_per_beast > 0 && V.champ_ratio > 0,
    'on ' + !!(V && V.on) + '; giants ours ' + giantsOurs + ' / the map\'s ' + giantsMap + '; the lion grows to ' + ((V && V.pack_grown) || {}).lions + ' over its pair; beast factions without a champion\'s names: ' + (noNames.join(',') || 'none'));
  /* the live fight */
  const G = require('../tools/bohemia_tuning_the_whole_grid.js');
  const ctx = await G.engine(true), F = ctx.FIGHT, DB = ctx.DB;
  const band = (party, seed, men) => { ctx.setSeed(seed); F.setup({ auto: true, formation: null, company: G.companyOf(men || 6, 'middle'), cap: 12, party: party, days: party.days });
    return F.S.units.filter(u => u.side === 'them'); };
  const cap = f => (V.giants || []).indexOf(f) >= 0 ? 1 : ((V.pack_grown || {})[f] != null ? V.pack_grown[f] : ((NE.factions[f] || {}).pack_max || Infinity));
  /* C2 */
  const asks = [{ count: 8, days: 45, difficulty: 1, over: 1, why: 'six of level 7, day 45' }, { count: 13, days: 100, difficulty: 1, over: 2.5, why: 'the endgame' }];
  const lone = [], short = [], seen = [];
  beastF.forEach(f => asks.forEach(a => { for (let s = 1; s <= 3; s++) {
    const u = band({ faction: f, count: a.count, days: a.days, difficulty: a.difficulty, over: a.over }, 300 + s);
    const want = a.count * a.over, need = Math.min(cap(f), Math.ceil(want / V.men_per_beast - 1e-9));
    if (u.length === 1 && !u[0].champion) lone.push(f + ' (' + a.why + ')');
    if (u.length < need && !u.some(x => x.champion)) short.push(f + ' ' + u.length + '<' + need);
    if (s === 1) seen.push(f + ':' + u.length + (u.some(x => x.champion) ? '*' : '')); } }));
  ok('C2 the band', !lone.length && !short.length, 'one plain animal: ' + (lone.join(', ') || 'never') + '; under one a three men with no champion: ' + (short.join(', ') || 'never') + ' | ' + seen.join(' '));
  /* C2r */
  const rr = band({ faction: 'lions', count: 8, days: 45, difficulty: 1, over: 1 }, 41);
  ok('C2r Red Rock', rr.length >= 2 && rr.length <= 3 && rr.some(u => u.champion) && rr.every(u => u.kind === 'mountain_lion'), rr.map(u => u.kind + (u.champion ? '[' + u.name + ']' : '') + ' ' + u.hpMax).join(', '));
  /* C3 */
  const y1 = band({ faction: 'lions', count: 2, days: 5, difficulty: 1 }, 7, 2), y2 = band({ faction: 'lions', count: 3, days: 10, difficulty: 1 }, 7, 3), wk = band({ faction: 'lions', count: 8, days: 3, difficulty: 1 }, 7);
  ok('C3 nothing forced early', y1.length === 1 && !y1[0].champion && y2.length === 1 && !y2[0].champion && wk.length >= 2 && !wk.some(u => u.champion),
    'two men day 5: ' + y1.length + (y1.some(u => u.champion) ? ' with a champion' : ' plain') + '; three men day 10: ' + y2.length + (y2.some(u => u.champion) ? ' with a champion' : ' plain') + '; the eight in the first week: ' + wk.length + (wk.some(u => u.champion) ? ' with a champion' : ' plain'));
  /* C4 */
  const C = NE.numbers.champion.value, rows = DB.enemies.rows;
  const ch = band({ faction: 'bears', count: 8, days: 45, difficulty: 1 }, 11)[0], row = rows.filter(r => r.id === ch.kind)[0];
  const lc = rr.filter(u => u.champion)[0], names = (BF.lions.names || []).map(n => n.toUpperCase());
  const hpOk = ch.champion && Math.abs(ch.hpMax - Math.round(+row.hp * C.hp_x)) <= 1, nameOk = lc && names.indexOf(lc.name) >= 0 && lc.champTitle === BF.lions.title;
  const prizeOk = [ch, lc].every(u => u && u.beastChamp && u.prize && !u.prize.named && !u.prize.weapon && u.prize.batteries >= C.prize_batteries[0] && u.prize.batteries <= C.prize_batteries[1]);
  const FH = T('slices/BOHEMIA_FIGHT.html'), drawn = /const cx = v\.beastChamp && n2\(\) \? n2\(\) : 1;/.test(FH) && V.draw_x > 1;
  ok('C4 the champion beast', hpOk && nameOk && prizeOk && drawn, 'the bear ' + ch.name + ' ' + ch.hpMax + ' hp (row ' + row.hp + ' x ' + C.hp_x + '); the lion ' + (lc && lc.name) + ', ' + (lc && lc.champTitle) + '; prizes ' + [ch, lc].map(u => u && JSON.stringify(u.prize)).join(' ') + '; drawn x' + V.draw_x + ' (' + drawn + ')');
  /* C5 */
  const SP = require('../engine/bohemia_spoils.js'), L = J('records/target/bb/loot.json'); L.tape_income = J('records/target/bb/tape_income.json');
  const body = (dead) => ({ name: 'TAG 9', kind: 'short_faced_bear', beast: true, champion: true, dead: dead, prize: { batteries: 9 } });
  const a = SP.found({ faction: 'bears', bodies: [body(true)] }, L, () => 0.99), b = SP.found({ faction: 'bears', bodies: [body(false)] }, L, () => 0.99);
  const LOC = require('../engine/bohemia_locations.js'); let JP = null; try { JP = require('../engine/bohemia_job_pay.js'); LOC.set(null, JP); } catch (e) {}
  const pYoung = LOC.fightPay({ skulls: 2 }, { blocks: 20, men: 3 }).pay, pStrong = LOC.fightPay({ skulls: 2 }, { blocks: 20, men: 8 }).pay;
  ok('C5 the pay grows', (a.prizeBatteries | 0) === 9 && (b.prizeBatteries | 0) === 0 && (a.champions || []).indexOf('TAG 9') >= 0 && pStrong > pYoung,
    'a dead champion bear pays ' + (a.prizeBatteries | 0) + ', a live one ' + (b.prizeBatteries | 0) + '; a two-skull place fight pays ' + pYoung + ' for the young company\'s three men and ' + pStrong + ' for the strong company\'s eight');
  /* C6 */
  const PV = T('slices/bohemia_place_visits.js'), WB = T('slices/bohemia_wild_bands.js'), JD = T('slices/bohemia_job_danger.js'), SH = T('slices/BOHEMIA_ALPHA_0_9.html'), DM = T('slices/BOHEMIA_DEMO.html'), CH = T('engine/bohemia_champion.js');
  const d6 = [[PV, "if (beastFoe(f.foe || 'brigands') && (party.count | 0) > n) n = party.count | 0;"], [WB, "count: (b.kind === 'beasts' && z.want > z.n) ? z.want : z.n"], [JD, 'msg.party.want = (msg.party.count | 0) * Math.max(1, +msg.party.over || 1);'],
    [SH, 'if(o.party && +q.want > 0) o.party.want = +q.want;'], [DM, 'if(o.party && +q.want > 0) o.party.want = +q.want;'], [CH, 'if (w && !P.part && !(u && u.beast))'], [FH, 'if (beastF) count = beastPack(p.faction, count, want);']].filter(x => x[0].indexOf(x[1]) < 0).map(x => x[1]);
  ok('C6 the doors', !d6.length, 'missing: ' + (d6.join(' | ') || 'none'));
  /* C7 */
  const LV = DB.newEnemies.numbers.wild_scale.value; LV.on = false; const offB = band({ faction: 'bears', count: 8, days: 45, difficulty: 1, over: 1 }, 41), offL = band({ faction: 'lions', count: 1, days: 45, difficulty: 1, over: 1 }, 41); LV.on = true;
  ok('C7 planted: wild_scale off', offB.length === 1 && !offB[0].champion && offL.length === 1 && !offL[0].champion, 'with it off the six men of level 7 meet ' + offB.length + ' ' + (offB[0] && offB[0].champion ? 'champion' : 'plain') + ' bear, and the place\'s old ask (one lion) ' + offL.length + ' ' + (offL[0] && offL[0].champion ? 'champion' : 'plain') + ' lion: what C2 refuses (the leg bites)');
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e.stack || e); process.exit(1); });
