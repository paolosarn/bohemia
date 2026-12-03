#!/usr/bin/env node
/* NO PERK OFFERED DOES NOTHING (PERKS 2, 12/3, VAMILY rule 509(e)(f); Paolo 12/3 on the tree card: 'battle brothers has good
   perks too dont get me wrong'; the study records/BOHEMIA_PERKS_EVERY_PERK_CHANGES_HOW_YOU_PLAY_12_2_26.md s6 measured 4 of 51
   perks ON HIS PHONE that did nothing: STREET SCHOOL and NATURAL read nowhere, SHAKES IT OFF and LIGHT ON HIS FEET held 'waiting'
   yet offered; and DECOY, his own perk (rule 367), never offered because the level-up lists the translation and it had no row).
   A PERK THAT DOES NOTHING IS WORSE THAN A PERCENT. This gate holds the whole list, not the four:

   N1 THE LIST IS WHOLE: every row of perks.json is a row the level-up can offer (the translation, one for one), and nothing the
      level-up offers is missing from perks.json.
   N2 NOTHING HELD: no offered perk is marked held or 'waiting' in the translation; one outside the fight names where it is wired.
   N3 EVERY OFFERED PERK IS READ: by id, inside the fight's rules script (slices/BOHEMIA_FIGHT.html fight-rules) or the level-up's
      own module (engine/bohemia_roster.js, ON_TAKE or perkNums). A row nobody reads is red by name.
   N4 THE FOUR DO WHAT THEY SAY (the engine, no browser): STREET SCHOOL gives the extra point at its level and not past it; NATURAL
      lays one waiting raise at the top of every no-star roll, his level and points unmoved.
   N5 THE FOUR DO WHAT THEY SAY (the fight, on his phone's profile through the one driver): SHAKES IT OFF sets the bleeding, the
      needle and the acid to one turn; LIGHT ON HIS FEET takes 60% off a blow's health in no armour and nothing in plate;
      STREET SCHOOL's fifth more under level 11 and none at 11; DECOY is a button of his.
   N6 EVERY NUMBER A PERK CARRIES IS READ (PERKS 2's second cut, 12/3: 22 rows carried Battle Brothers numbers the fight never read,
      AXE WORK's Round Swing, BOW WORK's tile, CLEAVER WORK's whip bleed, POLE WORK's 5 AP, ALLEY CAT's initiative): each key of a
      row's numbers is read by the fight's rules or the roster, or named in the row's on_skills, or the row's unread says why
      (NOTE: read another way; WAITS (owner): a Battle Brothers move the fight does not have yet). The WAITS may only go down.
   N7 THE BATTLE BROTHERS HALVES (the fight): the sweep bonus on its own skill and on no other, the bow's extra tile, the whip's
      doubled bleed, the pole at 5 AP, ALLEY CAT's +15 initiative while he is up.
   PLANT (--plant): a perk row nobody reads joins the list in memory, N3 red; a number nobody reads, N6 red.
   Run: node gates/no_perk_offered_does_nothing_gate.js [--plant] [--static] */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const BB = path.join(ROOT, 'records/target/bb');
const PLANT = process.argv.includes('--plant'), STATIC = process.argv.includes('--static');
const PERKS = JSON.parse(fs.readFileSync(path.join(BB, 'perks.json'), 'utf8'));
const TR = JSON.parse(fs.readFileSync(path.join(BB, 'perk_translation.json'), 'utf8'));
const HTML = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8');
const ROSTER = fs.readFileSync(path.join(ROOT, 'engine/bohemia_roster.js'), 'utf8');
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };

const offered = TR.rows.slice();
if (PLANT) offered.push({ id: 'planted_dead_perk', name: 'PLANTED', tier: 1, in_the_fight: 'live', draft: true, skin: 'does nothing' });
const ids = PERKS.rows.map(r => r.id);

/* N1 */
const missing = ids.filter(id => !offered.some(r => r.id === id)), extra = TR.rows.filter(r => ids.indexOf(r.id) < 0).map(r => r.id);
leg(!missing.length && !extra.length, 'N1 every perk in perks.json is on the list the level-up offers, and nothing else is',
  offered.length + ' offered, ' + ids.length + ' rows' + (missing.length ? ', never offered: ' + missing.join(',') : '') + (extra.length ? ', no row: ' + extra.join(',') : ''));

/* N2 */
const held = offered.filter(r => !(r.in_the_fight === 'live' || (/^outside the fight/.test(r.in_the_fight || '') && r.wired)));
leg(!held.length && !(TR.count && TR.count.held && TR.count.held.length), 'N2 nothing offered is held or waiting; one outside the fight says where it is wired',
  held.length ? held.map(r => r.id + ': ' + r.in_the_fight).join('; ') : offered.length + ' clean');

/* N3 */
const rules = (HTML.match(/<script id="fight-rules">([\s\S]*?)<\/script>/) || [])[1] || '';
const onTake = (ROSTER.match(/var ON_TAKE = \{([\s\S]*?)\n  \};/) || [])[1] || '';
const readBy = id => rules.indexOf("'" + id + "'") >= 0 ? 'fight' : (new RegExp("perkNums\\([^)]*'" + id + "'\\)").test(ROSTER) || new RegExp('\\b' + id + ':\\s*function').test(onTake)) ? 'roster' : null;
const unread = offered.filter(r => !readBy(r.id)).map(r => r.id);
leg(!unread.length, 'N3 every offered perk is read by the fight or by the level-up', unread.length ? 'read nowhere: ' + unread.join(',') :
  offered.filter(r => readBy(r.id) === 'fight').length + ' by the fight, ' + offered.filter(r => readBy(r.id) === 'roster').length + ' by the level-up only');
if (PLANT) { console.log('=== PLANTED: N3 must be red on planted_dead_perk ==='); }

/* N6 */
const WAITS_CEILING = 11;   /* 12/3: the Battle Brothers moves the fight lacks; may only go down (lower it when one is built) */
const rows = PERKS.rows.slice();
if (PLANT) rows.push({ id: 'planted_number', numbers: { planted_unread_pct: 10 } });
const silent = [], waits = [];
rows.forEach(r => Object.keys(r.numbers || {}).forEach(k => {
  const why = (r.unread || {})[k];
  if (rules.indexOf(k) >= 0 || ROSTER.indexOf(k) >= 0 || (r.on_skills && r.on_skills[k])) return;
  if (!why || !/^(NOTE|WAITS)/.test(why)) silent.push(r.id + '.' + k); else if (/^WAITS/.test(why)) waits.push(r.id + '.' + k);
}));
leg(!silent.length, 'N6 every number a perk carries is read, or its row says why', silent.length ? 'read nowhere, no why: ' + silent.join(', ') : waits.length + ' wait on a Battle Brothers move the fight lacks');
leg(waits.length <= WAITS_CEILING, 'N6b the numbers waiting on a move may only go down', waits.length + ' of ' + WAITS_CEILING + (waits.length < WAITS_CEILING ? '; LOWER WAITS_CEILING' : ''));
if (PLANT) console.log('=== PLANTED: N6 must be red on planted_number ===');

/* N4: the engine, read the way the crew screen reads it */
async function engine() {
  global.window = global;
  global.fetch = u => { const p = /^fight_people/.test(u) ? path.join(ROOT, 'slices', u) : path.join(BB, path.basename(u));
    return Promise.resolve({ json: () => Promise.resolve(JSON.parse(fs.readFileSync(p, 'utf8'))) }); };
  delete require.cache[require.resolve('../engine/bohemia_roster.js')];
  require('../engine/bohemia_roster.js');
  const C = global.BohemiaRoster; await C.load('x/');
  const st = PERKS.rows.filter(r => r.id === 'student')[0].numbers, top = st.inert_at_level;
  const man = perks => ({ name: 'N4', level: top - 1, xp: C.xpFor(top - 1), points: 0, perks: perks, stats: { hp: 50, fatigue: 90, resolve: 40, initiative: 100,
    melee_skill: 50, ranged_skill: 40, melee_defense: 5, ranged_defense: 5 }, stars: {} });
  const a = man(['student']), b = man([]); C.grant(a, C.xpFor(top) - C.xpFor(top - 1)); C.grant(b, C.xpFor(top) - C.xpFor(top - 1));
  const c = man(['student']); c.level = top; c.xp = C.xpFor(top); C.grant(c, C.xpFor(top + 1) - C.xpFor(top));
  leg(a.points === b.points + 1 && c.points === 0, 'N4a STREET SCHOOL: one more point as he reaches ' + top + ', none past it', 'with ' + a.points + ', without ' + b.points + ', at ' + (top + 1) + ': ' + c.points);
  const g = man([]); g.level = 3; g.points = 2; g.perks = ['colossus'];
  const took = C.takePerk(g, 'gifted'), r0 = (g.rolls || [])[0] || {};
  const cols = C.data.xp.stat_gains_by_stars.value, best = k => Number(String(cols[C.STAT_KEY[k]][0]).split('-').pop());
  const allBest = r0.gains && C.STATS.every(k => r0.gains[k] === best(k));
  leg(took && allBest && r0.pick === C.data.xp.per_level.value.attributes_raised && g.level === 3 && g.points === 1,
    'N4b NATURAL: one raise waits at the top of every no-star roll, his level unmoved', took ? JSON.stringify(r0.gains) + ' pick ' + r0.pick + ', level ' + g.level + ', points ' + g.points : 'not taken');
}

/* N5: the fight */
async function fight() {
  const { open } = require('../tools/bohemia_drive_the_demo.js');
  const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, arm: 'window.FIGHT_OPTS={seed:21,speed:1,board:"freeway"}' });
  const p = d.page, t0 = Date.now();
  while (Date.now() - t0 < 30000 && !(await p.evaluate(() => typeof FIGHT_UI !== 'undefined' && !!FIGHT_UI.board))) await p.waitForTimeout(100);
  const out = await p.evaluate(() => {
    const T = FIGHT._t, S = FIGHT.S, res = [], say = (n, ok, why) => res.push([n, !!ok, why]);
    FIGHT.setup({ board: 'freeway' }); S.over = true;
    const a = S.units.filter(u => u.side === 'you')[0], t = S.units.filter(u => u.side === 'them')[0];
    const num = id => T.perkRow(id).numbers;
    /* SHAKES IT OFF */
    t.perks = []; const plain = [T.lasts(t, 2), T.lasts(t, 3)]; t.perks = ['resilient']; const rs = [T.lasts(t, 2), T.lasts(t, 3)];
    say('N5a SHAKES IT OFF: a two-turn bleed and a three-turn needle last ' + num('resilient').negative_status_duration_turns + ' on him', plain[0] === 2 && plain[1] === 3 && rs[0] === 1 && rs[1] === 1, 'without ' + plain + ', with ' + rs);
    /* the rule reaches the real setters: the tusk's gash through beastLanded's own code path is the same lasts() call; read it */
    /* LIGHT ON HIS FEET: the same blow, the same roll, no armour on him */
    t.armH = 0; t.armB = 0; t.injuries = []; t.perks = []; t.bodyRow = null; t.headRow = null; t.gearNames = null; t._worn = null;
    const raw = 50, h0 = T.hitDamage(a, t, raw, false, 0).hp; t.perks = ['nimble']; const h1 = T.hitDamage(a, t, raw, false, 0).hp;
    const nb = num('nimble'), want = 1 - nb.hitpoint_damage_reduction_max_pct / 100;
    say('N5b LIGHT ON HIS FEET, nothing on him: ' + nb.hitpoint_damage_reduction_max_pct + '% of the health comes off', Math.abs(h1 - Math.max(R('ours.hit_floor_hp'), h0 * want)) < 1e-6 && h1 < h0, h0.toFixed(1) + ' -> ' + h1.toFixed(1));
    /* in plate (a weight far past the curve's top) it does nothing */
    t.bodyRow = { fatigue: -40 }; t.headRow = { fatigue: -20 };
    const h2 = T.hitDamage(a, t, raw, false, 0).hp; t.perks = []; const h3 = T.hitDamage(a, t, raw, false, 0).hp;
    const share = T.nimbleShare(Object.assign({}, t, { perks: ['nimble'] }));
    say('N5c LIGHT ON HIS FEET in plate (weight ' + T.wornRaw(t) + '): it gives nothing, and Brawny does not move it', Math.abs(h2 - h3) < 1e-6 && share === 1 &&
      T.nimbleShare(Object.assign({}, t, { perks: ['nimble', 'brawny'] })) === 1, h3.toFixed(1) + ' / ' + h2.toFixed(1) + ', share ' + share);
    /* STREET SCHOOL in the fight */
    const st = num('student'); a.perks = ['student']; a.level = st.inert_at_level - 1; const x1 = T.xpShare(a, 100); a.level = st.inert_at_level; const x2 = T.xpShare(a, 100); a.perks = []; a.level = 1; const x0 = T.xpShare(a, 100);
    say('N5d STREET SCHOOL in the fight: +' + st.experience_bonus_pct + '% of a kill under level ' + st.inert_at_level + ', none at it', x0 === 100 && Math.abs(x1 - 100 * (1 + st.experience_bonus_pct / 100)) < 1e-6 && x2 === 100, x0 + ' / ' + x1 + ' / ' + x2);
    /* and it reaches xpGained through experience() */
    const pals = S.units.filter(u => u.side === 'you'); pals.forEach(u => { u.xpGained = 0; u.perks = []; u.level = 1; });
    a.perks = ['student']; T.experience(Object.assign({}, t, { xp: 100 }), pals[1] || a);
    const b = pals.filter(u => u !== a && u.xpGained > 0 && u !== pals[1])[0] || pals.filter(u => u !== a)[0];
    say('N5e STREET SCHOOL: the shared fifth reaches his xpGained, not his mates\'', a.xpGained > 0 && b && Math.abs(a.xpGained - b.xpGained * (1 + st.experience_bonus_pct / 100)) < 1e-6, (a.xpGained || 0).toFixed(2) + ' against ' + (b ? b.xpGained.toFixed(2) : '-'));
    /* DECOY: his button */
    S.units.forEach(u => { if (u !== a && u !== t) u.fled = true; });
    S.over = false; S.order = [a.id, t.id]; S.idx = 0; a.ap = a.apTurn; a.fat = 0; a.decoysSet = 0; a.morale = 'Steady';
    a.perks = []; const no = FIGHT.canUse(a, 'decoy'); a.perks = ['decoy']; const yes = FIGHT.canUse(a, 'decoy');
    const set = yes && FIGHT.useSkill(a, 'decoy', FIGHT.skillTargets(a, 'decoy')[0]); S.over = true;
    say('N5f DECOY is a button of his once he takes it, and not before, and the cutout stands', FIGHT.ACTIVE.indexOf('decoy') >= 0 && yes && !no && !!set && S.units.some(u => u.decoy && u.owner === a.id), 'without ' + no + ', with ' + yes + ', set ' + !!set);
    /* N7: Battle Brothers' halves */
    const mk = (cls, skills, perk) => Object.assign({}, a, { perks: perk ? [perk] : [], weapon: { name: 'T', class: cls, hands: 2, range: 1, skills: skills.map(n => ({ name: n, ap: 6, fatigue: 10 })) } });
    const sk = n => ({ name: n });
    const ax = mk('axe', ['Chop', 'Round Swing'], 'axe_mastery'), ax0 = mk('axe', ['Chop', 'Round Swing']);
    say('N7a AXE WORK: Round Swing +' + num('axe_mastery').round_swing_hit_bonus_pct + ', the plain chop nothing, no perk nothing', T.onSkill(ax, sk('Round Swing')) === num('axe_mastery').round_swing_hit_bonus_pct && T.onSkill(ax, sk('Chop')) === 0 && T.onSkill(ax0, sk('Round Swing')) === 0, T.onSkill(ax, sk('Round Swing')) + ' / ' + T.onSkill(ax, sk('Chop')) + ' / ' + T.onSkill(ax0, sk('Round Swing')));
    { const rs = ax.weapon.skills[1], tt = Object.assign({}, t, { x: ax.x + 1, y: ax.y, mdef: 0, shield: null, perks: [], injuries: [] });
      ax.mskill = 50; ax0.mskill = 50; ax0.weapon = ax.weapon; const c1 = FIGHT.hitChance(ax, tt, rs).chance, c0 = FIGHT.hitChance(ax0, tt, rs).chance;
      say('N7a2 AXE WORK in the real chance: Round Swing ' + c0 + ' -> ' + c1, c1 - c0 === num('axe_mastery').round_swing_hit_bonus_pct, c0 + ' -> ' + c1); }
    const sw = mk('sword', ['Slash', 'Split', 'Swing'], 'sword_mastery');
    say('N7b MACHETE WORK: Split and Swing +' + num('sword_mastery').split_swing_hit_bonus_pct, T.onSkill(sw, sk('Split')) === num('sword_mastery').split_swing_hit_bonus_pct && T.onSkill(sw, sk('Swing')) === num('sword_mastery').split_swing_hit_bonus_pct, T.onSkill(sw, sk('Split')) + ' / ' + T.onSkill(sw, sk('Swing')));
    const hm = T.onSkill(mk('hammer', ['Smite', 'Shatter'], 'hammer_mastery'), sk('Shatter')), fl = T.onSkill(mk('flail', ['Flail', 'Thresh'], 'flail_mastery'), sk('Thresh'));
    say('N7c SLEDGE WORK Shatter +' + num('hammer_mastery').shatter_hit_bonus_pct + ', CHAIN WORK Thresh +' + num('flail_mastery').thresh_hit_bonus_pct, hm === num('hammer_mastery').shatter_hit_bonus_pct && fl === num('flail_mastery').thresh_hit_bonus_pct, hm + ' / ' + fl);
    const bow = Object.assign({}, a, { perks: [], weapon: { name: 'B', class: 'bow', range: 7, skills: [{ name: 'Quick Shot', ap: 4 }] } });
    const r0 = T.rangeOf(bow); bow.perks = ['bow_mastery']; const r1 = T.rangeOf(bow), rg = T.rangeOf(Object.assign({}, bow, { weapon: { class: 'firearm', range: 7 } }));
    say('N7d BOW WORK: a bow shoots one tile farther; a gun does not', r1 === r0 + num('bow_mastery').bow_range_bonus && rg === r0, r0 + ' -> ' + r1 + ', a gun ' + rg);
    const pole = mk('polearm', ['Impale'], 'polearm_mastery'), pole0 = mk('polearm', ['Impale']);
    const p1 = T.skillAP(pole.weapon, pole.weapon.skills[0], pole), p0 = T.skillAP(pole0.weapon, pole0.weapon.skills[0], pole0);
    say('N7e POLE WORK: a pole\'s blow costs ' + num('polearm_mastery').polearm_skill_ap_cost + ' AP, not 6', p1 === num('polearm_mastery').polearm_skill_ap_cost && p0 === 6, p0 + ' -> ' + p1);
    const al = Object.assign({}, a, { perks: ['nine_lives'], nineUp: false, fat: 0, poison: 0 }); const i0 = T.curIni(al); al.nineUp = true; const i1 = T.curIni(al);
    say('N7f ALLEY CAT: up from the killing blow, +' + num('nine_lives').initiative_bonus + ' initiative till his turn', Math.abs(i1 - i0 - num('nine_lives').initiative_bonus) < 1e-6, Math.round(i0) + ' -> ' + Math.round(i1));
    const W = R('ours.whip'), vic = Object.assign({}, t, { perks: [], bleed: [], immune: [], beast: false, disarmed: true }), vic0 = Object.assign({}, vic, { bleed: [] });
    const lash = { name: 'whip', class: 'cleaver', whip: {}, skills: [{ name: 'Lash' }] };
    T.whipLanded(Object.assign({}, a, { perks: ['cleaver_mastery'], weapon: lash }), vic, { hp: W.bleed.min_hp_lost });
    T.whipLanded(Object.assign({}, a, { perks: [], weapon: lash }), vic0, { hp: W.bleed.min_hp_lost });
    say('N7g CLEAVER WORK: the whip\'s bleeding ' + num('cleaver_mastery').bleed_per_stack_after + ' a stack, not ' + W.bleed.per_turn, vic.bleed.length > 0 && vic.bleed.every(b => b.per === num('cleaver_mastery').bleed_per_stack_after) && vic0.bleed.every(b => b.per === W.bleed.per_turn), vic0.bleed.map(b => b.per).join(',') + ' -> ' + vic.bleed.map(b => b.per).join(','));
    return res;
  });
  out.forEach(r => leg(r[1], r[0], r[2]));
  leg(d.errs.length === 0, 'N5 no page errors', d.errs.slice(0, 2).join(' | '));
  await d.close();
}

(async () => {
  try { await engine(); } catch (e) { leg(false, 'N4 the engine ran', e.message); }
  if (!STATIC) { try { await fight(); } catch (e) { leg(false, 'N5 the fight ran', e.message); } }
  console.log('=== NO PERK OFFERED DOES NOTHING: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})();
