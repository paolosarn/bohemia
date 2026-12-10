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
   N8 OUR HALF (PERKS 3, 12/4, rule 509(f): 'the 26 number-only perks each get a job'): each perk that was only a number does its
      job on the real page, every number off ours.json perk_*: a READS YOU, b KEEPS YOU OUT, c DOOR MAN, d SEES IT COMING, e MACHETE
      WORK, f CLEAVER WORK, g RIFLE WORK, h SHAKES IT OFF, i THE NAME THEY WHISPER (a button), j BOW WORK, k NOTHING SCARES HIM,
      l SLIPPERY (on moveTo's real zone of control). PERKS 4 (12/4), the last twelve: m BUILT LIKE A DOOR (no push moves him),
      n HEADHUNTER and HARD HEAD (Battle Brothers' Dazed on a head hit, never on a hard head), o LEAVES A MARK (the wound fits the
      man), p FINISHER (the dead man's side checks again), q THREADS THE NEEDLE (the cover on his tile counts nothing), r CARRIES
      THE WEIGHT (the netted friend pulled free), s NO QUIT (the blow with no breath), t BLOOD UP (Battle Brothers' attention, and
      no nerve check while the blood is up), u SLEDGE WORK (the guard broken), v BOTTLE WORK (the ground burns), w AXE WORK (the
      door hooked down).
   N9 the page says each over the man, and lights the men the shout reaches.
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
  /* RE-AIMED PERKS TEN 12/10 (VAMILY rule 601(b)): past its level Street School gives nothing MORE; the level itself may give a point
     (the first veteran level gives every man one now), so a Street School man at top + 1 gets what a plain man does, no more */
  const c0 = man([]); c0.level = top; c0.xp = C.xpFor(top); C.grant(c0, C.xpFor(top + 1) - C.xpFor(top));
  leg(a.points === b.points + 1 && c.points === c0.points && c0.points === C.pointsFor(top + 1), 'N4a STREET SCHOOL: one more point as he reaches ' + top + ', none more past it than any man gets', 'with ' + a.points + ', without ' + b.points + ', at ' + (top + 1) + ': ' + c.points + ' (a plain man ' + c0.points + ')');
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
    say('N7b SWORD WORK: Split and Swing +' + num('sword_mastery').split_swing_hit_bonus_pct, T.onSkill(sw, sk('Split')) === num('sword_mastery').split_swing_hit_bonus_pct && T.onSkill(sw, sk('Swing')) === num('sword_mastery').split_swing_hit_bonus_pct, T.onSkill(sw, sk('Split')) + ' / ' + T.onSkill(sw, sk('Swing')));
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

    /* N8 OUR HALF (PERKS 3, rule 509(f)): each perk that was only a number does its job, on the real board, every number off ours.json */
    const O = k => R('ours.' + k), fresh = (u, o) => Object.assign(u, { fled: false, dead: false, down: false, hp: u.hpMax, perks: [], injuries: [], bleed: [], poison: 0, acid: null, netted: null, stunned: false, asleep: null, flat: false, shookOff: 0, keptOut: 0, shouted: false, missStack: 0, readOn: null, morale: 'Steady', fat: 0, fatTaken: 0, indomitable: false, immune: [], cutRound: null, cutN: 0, onGuard: false, disarmed: false }, o || {});
    S.units.forEach(u => { u.fled = true; });
    const me = fresh(a), it = fresh(t), mate = fresh(S.units.filter(u => u.side === 'you' && u !== a)[0]), foe2 = fresh(S.units.filter(u => u.side === 'them' && u !== t)[0]);
    const free = (x, y) => x >= 0 && y >= 0 && x < S.w && y < S.h && T.passable(x, y) && !T.unitAt(x, y);
    /* a straight run of n free tiles on one row, flat ground (level 0), every tile open (no cover piece) unless asked */
    const run = (n, cover) => { for (let y = 0; y < S.h; y++) for (let x = 0; x + n <= S.w; x++) { let ok = true; for (let i = 0; i < n && ok; i++) ok = free(x + i, y) && T.level(x + i, y) === T.level(x, y) && (cover && i === 0 ? T.hides(x + i, y) : !T.hides(x + i, y)); if (ok) return { x: x, y: y }; } return null; };
    const put = (u, x, y) => { u.x = x; u.y = y; };
    const two = { name: 'T2', class: 'hammer', hands: 2, range: 1, damage_min: 30, damage_max: 30, armor_damage_pct: 100, armor_ignore_pct: 0, skills: [{ name: 'Smite', ap: 6, fatigue: 10 }] };
    const one = { name: 'T1', class: 'mace', hands: 1, range: 1, damage_min: 30, damage_max: 30, armor_damage_pct: 100, armor_ignore_pct: 0, skills: [{ name: 'Bash', ap: 4, fatigue: 10 }] };
    /* N8a READS YOU */
    { me.weapon = one; const s0 = one.skills[0], c0 = T.skillAP(one, s0, me, it); me.perks = ['fast_adaptation']; T.apply(me, it, { hit: false, hp: 0, armour: 0, chance: 50, parts: [] }, {});
      const c1 = T.skillAP(one, s0, me, it), cOther = T.skillAP(one, s0, me, foe2); me.perks = []; const cNo = T.skillAP(one, s0, me, it); me.perks = ['fast_adaptation'];
      T.apply(me, it, { hit: true, hp: 1, armour: 0, head: false, chance: 50, parts: [] }, {}); const c2 = T.skillAP(one, s0, me, it); it.hp = it.hpMax;
      say('N8a READS YOU: after a miss his next blow at that man is ' + O('perk_reads_you').ap_cut + ' AP cheaper, nobody else, until a blow lands', me.readOn === it.id && c1 === c0 - O('perk_reads_you').ap_cut && cOther === c0 && cNo === c0 && c2 === c0, c0 + ' -> ' + c1 + ' (another man ' + cOther + ', no perk ' + cNo + ', after a hit ' + c2 + ')'); }
    /* N8b KEEPS YOU OUT */
    { const r = run(4); fresh(me); fresh(it); put(me, r.x, r.y); put(it, r.x + 1, r.y); me.weapon = two; me.perks = ['reach_advantage'];
      const f0 = it.fat; T.keepOut(me, it, {}); const moved = it.x === r.x + 2 && it.y === r.y, f1 = it.fat; put(it, r.x + 1, r.y); T.keepOut(me, it, {}); const again = it.x !== r.x + 1;
      me.keptOut = 0; me.weapon = one; T.keepOut(me, it, {}); const oneH = it.x !== r.x + 1; me.weapon = two; me.perks = []; T.keepOut(me, it, {}); const noPk = it.x !== r.x + 1;
      me.perks = ['reach_advantage']; me.keptOut = 0; it.netted = { by: 'x', fails: 0 }; T.keepOut(me, it, {}); const rooted = it.x !== r.x + 1; it.netted = null;
      say('N8b KEEPS YOU OUT: his first two-hander hit of the turn drives the man a house back, +' + O('perk_keeps_you_out').target_fatigue + ' breath; once a turn; never a one-hander, never without the perk, never a netted man', moved && f1 - f0 > 0 && !again && !oneH && !noPk && !rooted, 'moved ' + moved + ' (+' + Math.round(f1 - f0) + ' breath), a second ' + again + ', one-hander ' + oneH + ', no perk ' + noPk + ', netted ' + rooted); }
    /* N8c DOOR MAN: shooter, door man, friend in a row; the friend behind the door */
    { const r = run(6); fresh(me); fresh(it); fresh(mate); put(it, r.x, r.y); put(me, r.x + 5, r.y);
      /* the door man beside him and nearer the shooter, off the line of fire where the board allows (the line's own rule already covers a man in it) */
      const side = [r.y + 1, r.y - 1].filter(y => free(r.x + 4, y) && T.level(r.x + 4, y) === T.level(r.x, r.y))[0]; put(mate, r.x + 4, side !== undefined ? side : r.y);
      it.weapon = { name: 'G', class: 'crossbow', hands: 2, range: 7, damage_min: 30, damage_max: 30, armor_damage_pct: 100, armor_ignore_pct: 0, skills: [{ name: 'Shoot Bolt', ap: 4, fatigue: 10 }] }; it.rskill = 150;
      mate.shield = { name: 'door', ranged_defense: 20, melee_defense: 20 }; mate.perks = [];
      for (let k = 0; k < 30 && FIGHT.hitChance(it, me).chance > 70; k++) it.rskill -= 5;   /* off the cap, so a cut shows */
      const c0 = FIGHT.hitChance(it, me).chance; mate.perks = ['shield_expert']; const c1 = FIGHT.hitChance(it, me).chance, dc = T.doorCover(it, me);
      const offLine = mate.y !== r.y; put(mate, r.x + 4, r.y); put(me, r.x + 3, r.y); const behind = T.doorCover(it, me); mate.shield = null; mate.perks = [];
      say('N8c DOOR MAN: the friend at his back takes the door against the shot (' + dc + ' defence' + (offLine ? ', the door off the line of fire' : '') + '), the man in front of the door does not', dc === T.shieldDef(Object.assign({}, mate, { shield: { name: 'door', ranged_defense: 20, melee_defense: 20 }, perks: ['shield_expert'] }), 'ranged_defense') * O('perk_door_man').friend_share && c1 < c0 && behind === 0, c0 + ' -> ' + c1 + ', door ' + dc + ', from behind ' + behind); }
    /* N8d SEES IT COMING */
    { const H = O('perk_sees_it_coming'), r = run(H.from_tiles + 2); fresh(me); fresh(it); put(it, r.x, r.y); put(me, r.x + H.from_tiles, r.y); me.perks = ['anticipation'];
      it.weapon = { name: 'G', class: 'crossbow', hands: 2, range: 7, damage_min: 30, damage_max: 30, armor_damage_pct: 100, armor_ignore_pct: 0, skills: [{ name: 'Shoot Bolt', ap: 4, fatigue: 10 }] }; it.rskill = 90;
      const c0 = FIGHT.hitChance(it, me).chance; T.hitTheDeck(it, me); const flat = me.flat, c1 = FIGHT.hitChance(it, me).chance;
      me.flat = false; put(me, r.x + H.from_tiles - 1, r.y); T.hitTheDeck(it, me); const close = me.flat; me.perks = []; put(me, r.x + H.from_tiles, r.y); T.hitTheDeck(it, me); const noPk = me.flat;
      me.flat = true; me.ap = me.apTurn; T.getUp(me); const up = !me.flat && me.ap === me.apTurn - H.rise_ap;
      say('N8d SEES IT COMING: a shot aimed from ' + H.from_tiles + ' houses, he hits the deck (' + H.hit_cut + ' harder till his turn); from closer no; getting up costs ' + H.rise_ap + ' AP', flat && c0 - c1 === Math.min(H.hit_cut, c0 - R('hit_chance.cap').min) && !close && !noPk && up, c0 + ' -> ' + c1 + ', from ' + (H.from_tiles - 1) + ': ' + close + ', no perk ' + noPk + ', up ' + up); }
    /* N8f SWORD WORK */
    { const r = run(3); fresh(me); fresh(it); put(me, r.x, r.y); put(it, r.x + 1, r.y); me.weapon = { name: 'M', class: 'sword', hands: 1, range: 1, damage_min: 1, damage_max: 1, armor_damage_pct: 100, armor_ignore_pct: 0, skills: [{ name: 'Slash', ap: 4, fatigue: 10 }] }; it.weapon = one;
      const n0 = S.log.length, cut = () => S.log.slice(n0).filter(e => e.t === 'skill' && e.skill === 'cuts_back' && e.id === me.id).length;
      T.riposte(me, it); const without = cut(); me.perks = ['sword_mastery']; T.riposte(me, it); const one1 = cut(); T.riposte(me, it); const two1 = cut();
      say('N8e SWORD WORK: a miss at him from beside him draws a free cut back, ' + O('perk_machete_work').cut_backs_per_round + ' a round, never without the perk', without === 0 && one1 === 1 && two1 === O('perk_machete_work').cut_backs_per_round, 'without ' + without + ', the first ' + one1 + ', the second ' + two1); it.hp = it.hpMax; me.hp = me.hpMax; }
    /* N8g CLEAVER WORK: the same stack, walked and not */
    { fresh(me); const st = () => [{ per: 10, left: 2, walk: O('perk_cleaver_work').walk_mult }];
      me.turnLog = S.log.length; me.bleed = st(); const h0 = me.hp; T.bleedTick(me); const still = h0 - me.hp; me.hp = me.hpMax;
      me.turnLog = S.log.length; S.log.push({ t: 'step', id: me.id, x: me.x, y: me.y }); me.bleed = st(); T.bleedTick(me); const walked = me.hpMax - me.hp; me.hp = me.hpMax;
      me.turnLog = S.log.length; S.log.push({ t: 'step', id: me.id, x: me.x, y: me.y, shoved: true }); me.bleed = st(); T.bleedTick(me); const shoved = me.hpMax - me.hp; me.hp = me.hpMax;
      say('N8f CLEAVER WORK: his cut bleeds ' + O('perk_cleaver_work').walk_mult + 'x on a man who walked; still or shoved, as before', walked === still * O('perk_cleaver_work').walk_mult && shoved === still && still > 0, 'still ' + still + ', walked ' + walked + ', shoved ' + shoved); }
    /* N8h RIFLE WORK */
    { const r = run(2, true); fresh(me); const rifle = { name: 'R', class: 'firearm', hands: 2, range: 7, skills: [{ name: 'Shoot', ap: 4 }] };
      me.weapon = rifle; put(me, r.x, r.y); me.turnFrom = { x: r.x, y: r.y }; const r0 = T.rangeOf(me); me.perks = ['crossbow_mastery']; const r1 = T.rangeOf(me);
      me.turnFrom = { x: r.x + 1, y: r.y }; const r2 = T.rangeOf(me); me.turnFrom = { x: r.x + 1, y: r.y }; put(me, r.x + 1, r.y); const r3 = T.rangeOf(me);
      say('N8g RIFLE WORK: braced in the cover his turn began in, the rifle reaches ' + O('perk_rifle_work').braced_range_bonus + ' farther; walked or in the open, not', r1 === r0 + O('perk_rifle_work').braced_range_bonus && r2 === r0 && r3 === r0, r0 + ' -> ' + r1 + ', walked ' + r2 + ', open ' + r3); }
    /* N8i SHAKES IT OFF */
    { const K = O('perk_shakes_it_off'); fresh(me, { perks: ['resilient'], ap: me.apTurn, netted: { by: 'x', fails: 0 }, bleed: [{ per: 5, left: 1 }] });
      T.shakeOff(me); const netGone = !me.netted && me.bleed.length === 1 && me.ap === me.apTurn - K.ap_cost; me.ap = me.apTurn; T.shakeOff(me); const twice = me.bleed.length === 0;
      fresh(me, { perks: [], ap: me.apTurn, netted: { by: 'x', fails: 0 } }); T.shakeOff(me); const noPk = !me.netted;
      say('N8h SHAKES IT OFF: once a fight, ' + K.ap_cost + ' AP throws off the worst thing on him (the net first)', netGone && !twice && !noPk, 'net gone ' + netGone + ', a second time ' + twice + ', no perk ' + noPk); }
    /* N8j THE NAME THEY WHISPER: a button of his */
    { const N = O('perk_the_name_they_whisper'), r = run(4); fresh(me); fresh(it); fresh(foe2); put(me, r.x + 1, r.y); put(it, r.x, r.y); put(foe2, r.x + 1 + N.range_tiles, r.y);
      S.over = false; S.order = [me.id, it.id, foe2.id]; S.idx = 0; me.ap = me.apTurn; me.fat = 0; me.resolve = 60; it.resolve = 40; foe2.resolve = 40;
      const no = FIGHT.canUse(me, 'fearsome'); me.perks = ['fearsome']; const heard = T.shoutHears(me).length, yes = FIGHT.canUse(me, 'fearsome'), n0 = S.log.length;
      const did = FIGHT.useSkill(me, 'fearsome'), spent = me.apTurn - me.ap, again = FIGHT.canUse(me, 'fearsome'), ev = S.log.slice(n0).some(e => e.t === 'skill' && e.skill === 'fearsome'); S.over = true;
      say('N8i THE NAME THEY WHISPER is a button: ' + N.skill_ap_cost + ' AP, every man of theirs within ' + N.range_tiles + ' houses checks his nerve; once a turn; not without the perk', FIGHT.ACTIVE.indexOf('fearsome') >= 0 && !no && yes && did && heard === 2 && spent === N.skill_ap_cost && !again && ev, 'without ' + no + ', with ' + yes + ', heard ' + heard + ', spent ' + spent + ', again ' + again); }
    /* N8j BOW WORK: the arrow over his own man; a man of theirs in the line still blocks */
    { const r = run(6); fresh(me); fresh(it); fresh(mate); fresh(foe2); put(me, r.x, r.y); put(mate, r.x + 2, r.y); put(it, r.x + 3, r.y); foe2.fled = true;
      me.weapon = { name: 'B', class: 'bow', hands: 2, range: 7, damage_min: 30, damage_max: 30, armor_damage_pct: 100, armor_ignore_pct: 0, skills: [{ name: 'Quick Shot', ap: 4, fatigue: 10 }] }; me.rskill = 90;
      const c0 = FIGHT.hitChance(me, it).chance; me.perks = ['bow_mastery']; const c1 = FIGHT.hitChance(me, it).chance, over = T.arcsOver(me, it);
      mate.fled = true; fresh(foe2); put(foe2, r.x + 2, r.y); const theirs = T.arcsOver(me, it); foe2.fled = true; mate.fled = false;
      say('N8j BOW WORK: his arrow goes over his own man in the line; a man of theirs there still blocks it', over && c1 > c0 && !theirs, c0 + ' -> ' + c1 + ', over theirs ' + theirs); me.perks = []; }
    /* N8k NOTHING SCARES HIM: the man beside him gets a tenth of his resolve on every check */
    { const N = O('perk_nothing_scares_him'), r = run(4); fresh(me); fresh(mate); put(me, r.x, r.y); put(mate, r.x + 1, r.y); me.resolve = 60; me.perks = [];
      const s0 = T.steadyBy(mate); me.perks = ['fortified_mind']; const s1 = T.steadyBy(mate); put(mate, r.x + 1 + N.beside_tiles, r.y); const far = T.steadyBy(mate);
      say('N8k NOTHING SCARES HIM: the man beside him checks his nerve with ' + N.pct_of_his + '% of his resolve added; farther off, none', s0 === 0 && s1 === me.resolve * N.pct_of_his / 100 && far === 0, s0 + ' -> ' + s1 + ', farther ' + far); me.perks = []; }
    /* N8l SLIPPERY: the first step out of reach draws no free swing, on the real walk */
    { const r = run(4); fresh(me); fresh(it); mate.fled = true; foe2.fled = true; put(me, r.x + 1, r.y); put(it, r.x + 2, r.y); it.weapon = one; it.mskill = 200;
      const walk = perks => { fresh(me, { perks: perks, slipped: 0 }); put(me, r.x + 1, r.y); S.over = false; S.order = [me.id, it.id]; S.idx = 0; me.ap = me.apTurn; me.fat = 0; me.walked = 0; me.begun = true;
        const n0 = S.log.length; FIGHT.moveTo(me, r.x, r.y); const L = S.log.slice(n0); S.over = true;
        return { swung: L.some(e => e.t === 'attack' && e.id === it.id), slip: L.some(e => e.t === 'skill' && e.skill === 'slips'), out: me.x === r.x }; };
      const a0 = walk([]), a1 = walk(['dodge']);
      say('N8l SLIPPERY: his step out of a man\'s reach draws no free swing, once a turn; without it, the swing comes', a0.swung && !a1.swung && a1.slip && a1.out && T.slips(Object.assign({}, me, { perks: ['dodge'], slipped: O('perk_slippery').steps_per_turn })) === false, 'without: swung ' + a0.swung + '; with: swung ' + a1.swung + ', slipped ' + a1.slip + ', out ' + a1.out); }

    /* PERKS 4 (12/4): THE LAST TWELVE, each on the real page, every number off ours.json */
    const fresh4 = (u, o) => fresh(u, Object.assign({ dazed: 0, dug: 0, doorDown: false, walled: false, shield: null, netted: null, frenzy: 0 }, o || {}));
    const capRow = DB.rules.morale.check.cap, capKeep = capRow.value, sureFail = () => { capRow.value = Object.assign({}, capKeep, { min: 0, max: 0 }); }, capBack = () => { capRow.value = capKeep; };
    const axe = { name: 'A', class: 'axe', hands: 1, range: 1, damage_min: 30, damage_max: 30, armor_damage_pct: 100, armor_ignore_pct: 0, skills: [{ name: 'Chop', ap: 4, fatigue: 10 }] };
    const hit = (o) => Object.assign({ hit: true, hp: 1, armour: 0, head: false, chance: 50, parts: [] }, o || {});
    /* N8m BUILT LIKE A DOOR: a two-hander's shove does not move him, and the page says so */
    { const r = run(4); fresh4(me); fresh4(it); put(it, r.x, r.y); put(me, r.x + 1, r.y); it.weapon = two; it.perks = ['reach_advantage']; it.keptOut = 0;
      me.perks = ['colossus']; const n0 = S.log.length; T.keepOut(it, me, {}); const held = me.x === r.x + 1, said = S.log.slice(n0).some(e => e.t === 'skill' && e.skill === 'stands' && e.id === me.id), mv = T.movable(me);
      me.perks = []; it.keptOut = 0; T.keepOut(it, me, {}); const moved = me.x === r.x + 2;
      say('N8m BUILT LIKE A DOOR: a shove does not move him (KEEPS YOU OUT\'s, the sweep\'s, the charge\'s, the fling\'s and the drag\'s one test), and he is seen to stand; without it he goes back a house', O('perk_built_like_a_door').immovable && held && said && !mv && moved && T.movable(me), 'held ' + held + ', said ' + said + ', movable ' + mv + ', without: moved ' + moved); }
    /* N8n HEADHUNTER and HARD HEAD: a head hit rings the bell, Battle Brothers' Dazed on him; a hard head never */
    { const D = O('dazed'); fresh4(me); fresh4(it); it.weapon = one; me.weapon = one; me.perks = ['head_hunter']; it.fat = 0;
      const ini0 = T.curIni(it), fm0 = T.fatMax(it), dm0 = T.hitDamage(it, me, 40, false, 0).hp;
      T.apply(me, it, hit({ head: true }), {}); const dz = it.dazed; it.fat = 0;   /* the blow's own breath off, so only the daze moves the numbers */
      const ini1 = T.curIni(it), fm1 = T.fatMax(it), dm1 = T.hitDamage(it, me, 40, false, 0).hp;
      fresh4(it); it.weapon = one; T.apply(me, it, hit(), {}); const body = it.dazed;
      fresh4(it); it.weapon = one; it.perks = ['steel_brow']; T.apply(me, it, hit({ head: true }), {}); const hard = it.dazed;
      fresh4(it); it.weapon = one; me.perks = []; T.apply(me, it, hit({ head: true }), {}); const noPk = it.dazed;
      fresh4(it); it.weapon = one; it.perks = ['resilient']; me.perks = ['head_hunter']; T.apply(me, it, hit({ head: true }), {}); const short = it.dazed; me.perks = [];
      say('N8n HEADHUNTER: his head hit leaves the man dazed ' + D.turns + ' turns (' + D.damage_pct + '% damage, ' + D.initiative_pct + '% initiative, ' + D.max_fatigue_pct + '% breath); a body hit, a HARD HEAD, no perk: none; SHAKES IT OFF holds it to one',
        dz === D.turns && Math.abs(dm1 / dm0 - (1 + D.damage_pct / 100)) < 1e-6 && Math.abs((ini0 - ini1) - it.initiative * -D.initiative_pct / 100) < 1e-6 && fm1 < fm0 && !body && !hard && !noPk && short === 1,
        'dazed ' + dz + ', damage ' + dm0.toFixed(1) + ' -> ' + dm1.toFixed(1) + ', initiative ' + Math.round(ini0) + ' -> ' + Math.round(ini1) + ', breath ' + fm0 + ' -> ' + fm1 + ', body ' + body + ', hard head ' + hard + ', no perk ' + noPk + ', shakes ' + short); }
    /* N8o LEAVES A MARK: the wound fits the man: a shooter's arm, a walker's leg */
    { const L = O('perk_leaves_a_mark'), can = DB.injuries.rows.filter(j => j.kind === 'temporary' && (j.body_part || []).indexOf('body') >= 0 && (j.damage_type || []).indexOf('blunt') >= 0);
      const big = k => Math.max.apply(null, can.map(j => Math.abs((j.effects || {})[k] || 0)));
      fresh4(me); fresh4(it); me.weapon = one; me.perks = ['crippling_strikes'];
      it.weapon = { name: 'G', class: 'crossbow', hands: 2, range: 7, skills: [{ name: 'Shoot Bolt', ap: 4 }] }; const sh = T.pickLimb(me, it, can);
      it.weapon = one; const wk = T.pickLimb(me, it, can); me.perks = []; const none = T.pickLimb(me, it, can); me.perks = ['crippling_strikes'];
      fresh4(it); it.weapon = one; T.injure(it, me, { hp: it.hpMax, head: false }); const real = it.injuries[0] || {}; it.injuries = []; me.perks = [];
      say('N8o LEAVES A MARK: the shooter loses the arm (the wound most off his aim, ' + L.shooter_takes + '), the man on foot the leg (' + L.walker_takes + '), on the real blow too; no perk, the roll',
        sh && Math.abs(sh.effects[L.shooter_takes]) === big(L.shooter_takes) && wk && wk.effects[L.walker_takes] === big(L.walker_takes) && none === null && (real.effects || {})[L.walker_takes] === big(L.walker_takes),
        'shooter: ' + (sh && sh.name) + ', on foot: ' + (wk && wk.name) + ', the real blow: ' + real.name + ', no perk ' + none); }
    /* N8p FINISHER: his kill of a wounded man shakes the dead man's side once more, never his own */
    { fresh4(me); fresh4(it); fresh4(foe2); fresh4(mate); const r = run(5); put(me, r.x, r.y); put(it, r.x + 1, r.y); put(foe2, r.x + 2, r.y); put(mate, r.x + 3, r.y); foe2.resolve = 40; mate.resolve = 40;
      const go = (perk, hurt) => { foe2.morale = 'Steady'; mate.morale = 'Steady'; me.perks = perk ? ['executioner'] : []; it.injuries = hurt ? [DB.injuries.rows.filter(j => j.kind === 'temporary')[0]] : [];
        const n0 = S.log.length; sureFail(); try { T.finish(it, me); } finally { capBack(); } return { foe: foe2.morale, mate: mate.morale, said: S.log.slice(n0).some(e => e.skill === 'finishes') }; };
      const yes = go(true, true), unhurt = go(true, false), noPk = go(false, true);
      say('N8p FINISHER: he kills a man already wounded, and every man of that side checks his nerve ' + O('perk_finisher').extra_checks + ' more time; his own men do not; an unwounded man or no perk, nothing',
        yes.foe === 'Wavering' && yes.mate === 'Steady' && yes.said && unhurt.foe === 'Steady' && !unhurt.said && noPk.foe === 'Steady', 'theirs ' + yes.foe + ', his ' + yes.mate + ', unwounded ' + unhurt.foe + ', no perk ' + noPk.foe); }
    /* N8q THREADS THE NEEDLE: the cover on his own tile counts nothing against the shot */
    { const r = run(5, true); fresh4(me); fresh4(it); put(it, r.x, r.y); put(me, r.x + 4, r.y); foe2.fled = true; mate.fled = true;
      me.weapon = { name: 'R', class: 'crossbow', hands: 2, range: 7, damage_min: 30, damage_max: 30, armor_damage_pct: 100, armor_ignore_pct: 0, skills: [{ name: 'Shoot Bolt', ap: 4, fatigue: 10 }] }; me.rskill = 50;
      const c0 = FIGHT.hitChance(me, it).chance; me.perks = ['bullseye']; const h1 = FIGHT.hitChance(me, it), c1 = h1.chance, cv = T.coverDef(it, 'ranged_defense');
      put(it, r.x + 1, r.y); const o1 = FIGHT.hitChance(me, it).chance; me.perks = []; const o0 = FIGHT.hitChance(me, it).chance;
      say('N8q THREADS THE NEEDLE: the cars on his tile (' + cv + ' defence) count ' + O('perk_threads_the_needle').cover_share + ' against the shot; in the open, nothing changes', cv > 0 && c1 > c0 && h1.parts.indexOf('gap') >= 0 && o1 === o0, c0 + ' -> ' + c1 + ' in cover, ' + o0 + ' / ' + o1 + ' in the open'); }
    /* N8r CARRIES THE WEIGHT: as his turn closes, the netted friend beside him is pulled free */
    { const C = O('perk_carries_the_weight'), r = run(3); fresh4(me); fresh4(mate); put(me, r.x, r.y); put(mate, r.x + C.beside_tiles, r.y);
      mate.netted = { by: it.id, fails: 0 }; me.perks = ['brawny']; T.pullFree(me); const freed = !mate.netted;
      mate.netted = { by: it.id, fails: 0 }; me.perks = []; T.pullFree(me); const noPk = !mate.netted;
      mate.netted = { by: it.id, fails: 0 }; me.perks = ['brawny']; put(mate, r.x + C.beside_tiles + 1, r.y); T.pullFree(me); const far = !mate.netted; mate.netted = null; me.perks = [];
      say('N8r CARRIES THE WEIGHT: the friend beside him in a net or a pin is hauled out as his turn closes; farther off or no perk, not', freed && !noPk && !far && /turnOver\(u\)[^\n]*pullFree\(u\)/.test(document.getElementById('fight-rules').textContent), 'freed ' + freed + ', no perk ' + noPk + ', farther ' + far); }
    /* N8s NO QUIT: the blow he has no breath for, once a turn */
    { fresh4(me); fresh4(it); const r = run(3); put(me, r.x, r.y); put(it, r.x + 1, r.y); me.weapon = one; it.weapon = one;
      S.over = false; S.order = [me.id, it.id]; S.idx = 0; me.ap = me.apTurn; me.fat = T.fatMax(me);
      const no = FIGHT.canStrike(me, it); me.perks = ['relentless']; const yes = FIGHT.canStrike(me, it), n0 = S.log.length;
      FIGHT.strike(me, it, { roll: 100 }); const dug = S.log.slice(n0).some(e => e.skill === 'digs_deep'), top = me.fat === T.fatMax(me);
      me.ap = me.apTurn; const again = FIGHT.canStrike(me, it); S.over = true; me.perks = []; me.fat = 0;
      say('N8s NO QUIT: winded, he swings anyway ' + O('perk_no_quit').blows_per_turn + ' a turn, his breath to the top and no further; not twice; not without it', !no && yes && dug && top && !again, 'without ' + no + ', with ' + yes + ', dug ' + dug + ', breath at the top ' + top + ', again ' + again); }
    /* N8t BLOOD UP: Battle Brothers' attention read at last; ours: while the blood is up a blow makes him check no nerve */
    { const B = O('perk_blood_up'); fresh4(me); fresh4(it); me.weapon = one; it.weapon = one; me.resolve = 40;
      const blow = () => { me.morale = 'Steady'; me.hp = me.hpMax; sureFail(); try { T.apply(it, me, hit({ hp: R('parsed.morale_struck').threshold_hp }), {}); } finally { capBack(); } return me.morale; };
      const plain = blow(); me.perks = ['killing_frenzy']; me.frenzy = 0; const cold = blow(); me.frenzy = 1; const hot = blow();
      const att = [T.attention(Object.assign({}, me, { perks: [] })), T.attention(Object.assign({}, me, { perks: ['killing_frenzy'] })), T.attention(Object.assign({}, me, { perks: ['berserk'] }))]; me.perks = []; me.frenzy = 0; me.hp = me.hpMax;
      const wired = /let s = expected\(u, t\) \* attention\(t\)/.test(document.getElementById('fight-rules').textContent);
      say('N8t BLOOD UP: their brain weighs him x' + B.attention_mult + ' (SEES RED x' + B.berserk_attention_mult + '), Battle Brothers\' own attention; while his frenzy runs a blow makes him check no nerve', plain === 'Wavering' && cold === 'Wavering' && hot === 'Steady' && att[0] === 1 && att[1] === B.attention_mult && att[2] === B.berserk_attention_mult && wired,
        'struck: plain ' + plain + ', perk cold ' + cold + ', blood up ' + hot + '; attention ' + att.join(' / ') + ', in bestTarget ' + wired); }
    /* N8u SLEDGE WORK: his sledge blow ends the wall and the guard */
    { fresh4(me); fresh4(it); it.weapon = one; me.weapon = two; me.perks = ['hammer_mastery']; it.walled = true; it.onGuard = true;
      const n0 = S.log.length; T.apply(me, it, hit(), {}); const broke = !it.walled && !it.onGuard && S.log.slice(n0).some(e => e.skill === 'breaks_guard');
      it.walled = true; it.onGuard = true; me.weapon = one; T.apply(me, it, hit(), {}); const mace = !it.walled; me.weapon = two; me.perks = []; it.walled = true; T.apply(me, it, hit(), {}); const noPk = !it.walled; it.walled = false; it.onGuard = false;
      say('N8u SLEDGE WORK: a sledge blow that lands ends his wall and his guard; a pipe, or no perk, does not', broke && !mace && !noPk, 'broke ' + broke + ', a pipe ' + mace + ', no perk ' + noPk); }
    /* N8v BOTTLE WORK: where his bottle breaks the ground burns; never a sling's stone, never under his own man */
    { const B = O('perk_bottle_work'), r = run(4); fresh4(me); fresh4(it); fresh4(mate); put(me, r.x, r.y); put(it, r.x + 2, r.y); put(mate, r.x + 3, r.y); S.fire = [];
      const bottle = { id: 'bundle_of_javelins', name: 'J', class: 'throwing', hands: 1, range: 3, skills: [{ name: 'Throw', ap: 4 }] };
      me.weapon = bottle; me.perks = ['throwing_mastery']; T.lightRag(me, { x: it.x, y: it.y }); const f = T.fireAt(it.x, it.y), lit = !!f && f.until === S.round + B.burn_rounds - 1 && f.by === me.id;
      S.fire = []; me.weapon = Object.assign({}, bottle, { id: B.not_bottles[0] }); T.lightRag(me, { x: it.x, y: it.y }); const sling = !!T.fireAt(it.x, it.y);
      S.fire = []; me.weapon = bottle; T.lightRag(me, { x: mate.x, y: mate.y }); const own = !!T.fireAt(mate.x, mate.y);
      S.fire = []; me.perks = []; T.lightRag(me, { x: it.x, y: it.y }); const noPk = !!T.fireAt(it.x, it.y); S.fire = [];
      const wired = /lightRag\(a, at\)/.test(document.getElementById('fight-rules').textContent);
      say('N8v BOTTLE WORK: hit or miss, the tile his bottle breaks on burns ' + B.burn_rounds + ' round; a sling\'s stone, his own man\'s tile, no perk: no fire', lit && !sling && !own && !noPk && wired, 'lit ' + lit + ', sling ' + sling + ', his own man ' + own + ', no perk ' + noPk + ', in strike ' + wired); }
    /* N8w AXE WORK: the door hooked down till his turn */
    { fresh4(me); fresh4(it); it.weapon = one; it.shield = { name: 'door', ranged_defense: 20, melee_defense: 20 }; it.walled = true; me.weapon = axe; me.perks = ['axe_mastery'];
      const d0 = T.shieldDef(it, 'melee_defense'); T.apply(me, it, hit(), {}); const down = it.doorDown && T.shieldDef(it, 'melee_defense') === 0 && T.shieldDef(it, 'ranged_defense') === 0 && !it.walled;
      const back = /u\.doorDown = false/.test(document.getElementById('fight-rules').textContent.split('function beginTurn(u)')[1].split('function turnOver')[0]);
      fresh4(it); it.weapon = one; it.shield = { name: 'door', ranged_defense: 20, melee_defense: 20 }; me.weapon = one; T.apply(me, it, hit(), {}); const pipe = !!it.doorDown;
      me.weapon = axe; me.perks = []; T.apply(me, it, hit(), {}); const noPk = !!it.doorDown; it.shield = null;
      say('N8w AXE WORK: his axe hooks the door down (' + d0 + ' -> 0) and ends the wall till that man\'s turn; a pipe, or no perk, does not', d0 > 0 && down && back && !pipe && !noPk, 'down ' + down + ', up again at his turn ' + back + ', a pipe ' + pipe + ', no perk ' + noPk); }
    return res;
  });
  out.forEach(r => leg(r[1], r[0], r[2]));
  /* N9 the page says each one over the man it happens to (the drawing script, not the rules), and the shout's men are lit before it goes */
  const page = HTML.replace(/<script id="fight-rules">[\s\S]*?<\/script>/, '');
  const SAID = ['cuts_back', 'keeps_out', 'hits_the_deck', 'gets_up', 'shakes_off', 'fearsome', 'slips',
    'stands', 'rings_bell', 'picks_limb', 'finishes', 'pulls_free', 'digs_deep', 'breaks_guard', 'lights_the_rag', 'hooks_door'];   /* PERKS 4: the last twelve's */
  const unsaid = SAID.filter(k => page.indexOf("e.skill === '" + k + "'") < 0);
  leg(!unsaid.length && /function selfMarks\(u, id\)[^\n]*'fearsome'/.test(page), 'N9 the fight says each of our halves over the man, and lights the men the shout reaches', unsaid.length ? 'unsaid: ' + unsaid.join(',') : SAID.length + ' said, the shout lit');
  leg(d.errs.length === 0, 'N5 no page errors', d.errs.slice(0, 2).join(' | '));
  await d.close();
}

(async () => {
  try { await engine(); } catch (e) { leg(false, 'N4 the engine ran', e.message); }
  if (!STATIC) { try { await fight(); } catch (e) { leg(false, 'N5 the fight ran', e.message); } }
  console.log('=== NO PERK OFFERED DOES NOTHING: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})();
