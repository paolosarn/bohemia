/* HIS STATS COME BACK  (STATS BACK ONE 12/17/26, ask row 1321, a bug under VAMILY rule 670(c))

   PAOLO 12/17, his phone: GARRETT "HEADSMAN" GAINES, one of the two veterans the old highlight fault let go, came back through the
   shelter line at LEVEL 11 with 10 perk points and a level-one man's numbers (BLK 0, OFF 51, HP 59, END 92, MRK 33, INI 104, AVD 1,
   NRV 32): 'Bro, how could you do this to me? The guys don't come back with their stats.'
   The fix (engine/bohemia_shelter_line.js found, levelsTaken, owedLevels; slices/BOHEMIA_ROSTER_SCREEN.html __HIS_LEVELS_BACK__;
   records/BOHEMIA_STATS_BACK_ONE_HIS_NUMBERS_COME_BACK_12_17_26.md).

   HEADLESS, the engine and the roster's own level-up on a store of their own:
     H1 THE SEARCH: a fault's man whose numbers survive in the crew screen's record, the fight's hand-over, its bench or the bell's copy
        comes back with exactly those (level, every stat, perks), never their gear; NEW GAME's copy (another company) is never read
     H2 NOTHING SURVIVED: the fault's man at level 11 comes back with every level-up he missed, the replay of the roster's own levelUp
        and raise on his stars, seeded by his name (two fresh phones: the same man)
     H3 THE FLOOR: his numbers at level 11 are at or over the lowest level-11 numbers the roll can give from his body (the picture's
        numbers are under it: the fault)
     H4 A KEPT MAN (let go after 12/16o): taken back the same night, every number he left with (stats, level, XP, points, perks, stars,
        gear, wounds, marks, tally); four nights later the same less only the hunger on health and endurance
     H5 THE REPAIR: a man already taken back the old way (his hire row says back, no record) is paid his missing level-ups once on the
        numbers he has, his level and his 10 points untouched; a second load pays nothing; his hire row is marked once
     H6 a kept man's hire row (his record rode in it) is never paid twice by the repair
   PLANTED (headless): P1 the levels never paid (__PLANT_NO_LEVELS_BACK): H2 and H5 red; P2 the trip changes a kept man's number
     (__PLANT_KEPT_TRIP_CHANGES): H4 red; P3 the mark ignored (__PLANT_LEVELS_TWICE): H5's second load red.
   LIVE, the demo from his late save (day 52, his company and hired veterans) with GARRETT taken back the old way (hire row back, no
   record, his crew-screen record his picture's numbers), the crew screen pressed open, on the phone upright, on its side and 1920x1080:
     L1 Garrett's numbers on the crew screen are a level-11 man's (over the floor), the engine's replay of his own level-ups
     L2 his level 11 and his 10 perk points stay
     L3 his record holds the numbers and the mark; his hire row is marked
     L4 the crew screen closed and opened again: not one number moves
     L5 nothing thrown
   The before (P1 live, the phone upright) and after pictures: records/target/stats_back_one/.
   node gates/his_stats_come_back_gate.js [profile ...] [--headless] */
'use strict';
const path = require('path'), fs = require('fs'), vm = require('vm');
const ROOT = path.dirname(__dirname);
let pass = 0, fail = 0;
const RED = [];
const ok = (m, g, x) => { g ? pass++ : (fail++, RED.push(m)); console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + String(x).slice(0, 340) + ']' : '')); return g; };
const GAR = 'GARRETT "HEADSMAN" GAINES';
const PIC = { hp: 59, fatigue: 92, resolve: 32, initiative: 104, melee_skill: 51, ranged_skill: 33, melee_defense: 0, ranged_defense: 1 };   /* his picture */
const PIC_STARS = { melee_defense: 1, melee_skill: 1, ranged_skill: 1 };
const sum = s => Object.keys(PIC).reduce((a, k) => a + (s[k] | 0), 0);
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb', f), 'utf8'));

/* the lowest numbers the roll can give from a body at `from` to `to`: each level raises attributes_raised stats, each by at least its
   column's floor on his stars; the lowest total takes the stats whose floors are lowest (rules.json, never a copy) */
function floorTotal(xp, body, stars, from, to) {
  const col = xp.stat_gains_by_stars.value, KEY = { hp: 'HP', fatigue: 'Fatigue', resolve: 'Resolve', initiative: 'Initiative', melee_skill: 'Melee Skill', ranged_skill: 'Ranged Skill', melee_defense: 'Melee Defense', ranged_defense: 'Ranged Defense' };
  const pick = xp.per_level.value.attributes_raised, vet = xp.veteran_level_rules.value.max_per_stat;
  let t = sum(body);
  for (let l = from + 1; l <= to; l++) {
    const mins = Object.keys(KEY).map(k => l > 11 ? vet : +String(col[KEY[k]][Math.max(0, Math.min(3, (stars || {})[k] | 0))]).split('-')[0]).sort((a, b) => a - b);
    t += mins.slice(0, pick).reduce((a, b) => a + b, 0);
  }
  return t;
}

function fresh() {
  const mem = {};
  global.localStorage = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; }, _mem: mem };
  global.window = global;
  ['__PLANT_NO_LEVELS_BACK', '__PLANT_KEPT_TRIP_CHANGES', '__PLANT_LEVELS_TWICE'].forEach(k => { delete global[k]; });
  delete global.BohemiaRoster;
  vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'engine/bohemia_roster.js'), 'utf8'), { filename: 'bohemia_roster.js' });
  const D = global.BohemiaRoster.data, ru = J('rules.json');
  D.ours = J('ours.json'); D.backgrounds = J('backgrounds.json'); D.armor = J('armor.json'); D.weapons = J('weapons.json'); D.xp = ru.experience; D.rules = ru; D.perkRows = J('perk_translation.json').rows;
  delete require.cache[require.resolve(path.join(ROOT, 'engine/bohemia_shelter_line.js'))];
  return { S: require(path.join(ROOT, 'engine/bohemia_shelter_line.js')), C: global.BohemiaRoster, xp: ru.experience };
}
const put = (k, v) => localStorage.setItem(k, JSON.stringify(v)), get = k => JSON.parse(localStorage.getItem(k) || 'null');
/* the replay: the roster's own levelUp and raise, on his stars, his kind's plan, seeded by his name; written here from the roster's
   functions so the engine's copy of the walk is checked against them */
function replay(C, body, stars, from, to, name) {
  const st = Object.assign({}, body), m = { name, level: from, points: 0, stars: Object.assign({}, stars), stats: st, perks: [], rolls: [] };
  const plan = C.ceiling({ stats: st, stars: m.stars, level: from }).plan, R = C.rngOf('shelter:levels:' + String(name).trim().toUpperCase());
  for (let l = from + 1; l <= to; l++) { C.levelUp(m, R); C.raise(m, plan); }
  return st;
}

function headless(plant) {
  const tag = plant ? 'PLANT ' + plant + ' ' : '';
  console.log('\nHEADLESS' + (plant ? '  PLANT ' + plant : '') + ' (engine/bohemia_shelter_line.js on engine/bohemia_roster.js)');
  /* H1 THE SEARCH */
  const SRC = [
    ['bohemia.climb.v1', () => put('bohemia.climb.v1', { ANA: { level: 7, stats: PIC }, [GAR]: { level: 11, xp: 9000, points: 2, perks: ['dodge', 'colossus'], stats: Object.assign({}, PIC, { melee_skill: 88 }), gear: { main: { id: 'x' } }, hurt: { days: 3, of: 5 } } })],
    ['bohemia.company.v1', () => put('bohemia.company.v1', [{ name: 'YOU', main: true }, { name: GAR, level: 10, perks: ['dodge'], stats: Object.assign({}, PIC, { melee_skill: 77 }), gear: { main: 'w1' } }])],
    ['bohemia.company.line.v1', () => put('bohemia.company.line.v1', { bench: [{ man: { name: GAR, level: 9, xp: 5000, points: 1, perks: [], stats: Object.assign({}, PIC, { melee_skill: 71 }) } }] })],
    ['bohemia.fight.start.v1 climb', () => put('bohemia.fight.start.v1', { keys: { 'bohemia.climb.v1': JSON.stringify({ [GAR]: { level: 8, xp: 4000, points: 0, perks: [], stats: Object.assign({}, PIC, { melee_skill: 66 }) } }) } })]];
  for (const [from, plantIt] of SRC) {
    const { S } = fresh(); if (plant) global['__PLANT_' + plant] = true;
    put('bohemia.walked.v1', [{ name: GAR, look: 'person_church_3', dismissed: true, day: 50 }]);
    put('bohemia.lastgame.v1', { keys: { 'bohemia.climb.v1': JSON.stringify({ [GAR]: { level: 20, stats: Object.assign({}, PIC, { melee_skill: 120 }) } }) } });   /* another company: never read */
    plantIt();
    const want = S.found(GAR); S.claim('CHURCH', 52); const tb = S.takeBack(GAR, 52, 'CHURCH'), dc = tb && tb.def && tb.def.climb;
    ok(tag + 'H1 found in ' + from + ': he comes back with exactly those numbers, never their gear', !!want && want.from === from && !!dc && tb.def.found === from && dc.level === want.level && JSON.stringify(dc.stats) === JSON.stringify(want.stats) && JSON.stringify(dc.perks) === JSON.stringify(want.perks) && dc.gear === null && want.stats.melee_skill !== 120, JSON.stringify({ from: want && want.from, level: dc && dc.level, off: dc && dc.stats && dc.stats.melee_skill, gear: dc && dc.gear }));
  }
  { const { S } = fresh(); put('bohemia.climb.v1', { [GAR]: { level: 11, stats: PIC } }); put('bohemia.company.v1', [{ name: GAR, level: 9, stats: Object.assign({}, PIC, { hp: 99 }) }]);
    const f = S.found(GAR); ok(tag + 'H1 two copies: the highest level wins', !!f && f.level === 11 && f.from === 'bohemia.climb.v1', JSON.stringify(f && { level: f.level, from: f.from }));
    put('bohemia.climb.v1', {}); put('bohemia.company.v1', []); localStorage.removeItem('bohemia.company.line.v1');
    put('bohemia.lastgame.v1', { keys: { 'bohemia.climb.v1': JSON.stringify({ [GAR]: { level: 20, stats: PIC } }) } });
    ok(tag + 'H1 NEW GAME\'s copy is another company: never read', S.found(GAR) === null); }

  /* H2 + H3 NOTHING SURVIVED */
  const run = () => {
    const { S, C, xp } = fresh(); if (plant) global['__PLANT_' + plant] = true;
    put('bohemia.walked.v1', [{ name: GAR, look: 'person_church_3', dismissed: true, day: 50 }]);
    put('bohemia.book.v1', { fought: [{ d: 30, n: ['YOU', GAR, 'ANA'] }, { d: 40, n: ['YOU', GAR, 'ANA'] }] });
    put('bohemia.climb.v1', { ANA: { level: 11 } });
    S.claim('CHURCH', 52); const tb = S.takeBack(GAR, 52, 'CHURCH');
    const body = C.manOf({ name: GAR, look: 'person_church_3' }, 0);
    return { S, C, xp, def: tb && tb.def, body };
  };
  const a = run(), b = run();
  const want = replay(a.C, a.body.stats, a.def && a.def.stars || {}, 1, 11, GAR);
  ok(tag + 'H2 nothing survived: level 11 with every level-up he missed, the roster\'s own levelUp and raise on his stars, by his name', !!a.def && a.def.level === 11 && a.def.fault === true && !!a.def.levelsTaken && JSON.stringify(a.def.stats) === JSON.stringify(want) && JSON.stringify(a.def.stars) === JSON.stringify(a.body.stars), JSON.stringify({ level: a.def && a.def.level, stats: a.def && a.def.stats, want, taken: a.def && a.def.levelsTaken }));
  ok(tag + 'H2 the same man on a second phone (seeded by his name, never the clock)', !!b.def && JSON.stringify(a.def.stats) === JSON.stringify(b.def.stats), JSON.stringify([a.def && a.def.stats, b.def && b.def.stats]));
  const fl = floorTotal(a.xp, a.body.stats, a.body.stars, 1, 11), flPic = floorTotal(a.xp, PIC, PIC_STARS, 1, 11);
  ok(tag + 'H3 his numbers at level 11 are at or over the lowest level-11 numbers the roll can give (' + fl + ')', !!a.def && sum(a.def.stats || {}) >= fl, a.def && sum(a.def.stats || {}));
  ok('H3 the check bites: his picture\'s numbers at level 11 are under the floor from that body (' + sum(PIC) + ' < ' + flPic + ')', sum(PIC) < flPic);

  /* H4 A KEPT MAN */
  for (const nights of [0, 4]) {
    const { S } = fresh(); if (plant) global['__PLANT_' + plant] = true;
    const kept = { name: 'THE ROAD KNIGHT', look: 'person_town_5', bgId: 'hedge_knight', level: 9, xp: 6300, points: 1, perks: ['dodge', 'colossus'], stats: { hp: 78, fatigue: 121, resolve: 55, initiative: 101, melee_skill: 83, ranged_skill: 40, melee_defense: 24, ranged_defense: 19 },
      stars: { melee_skill: 2, hp: 1, melee_defense: 1 }, trait: 'tough', gear: { main: { id: 'w_x', kind: 'weapon', name: 'good machete' }, head: { id: 'h_x', kind: 'head', name: 'a riot helmet' } }, hurt: { days: 4, of: 9 }, mark: { id: 'cut', name: 'Cut Arm' },
      marks: [{ id: 'cut', name: 'Cut Arm' }], rolls: [], tally: { fights: 30, kills: 41 }, hired: true };
    put('bohemia.walked.v1', [{ name: 'THE ROAD KNIGHT', look: 'person_town_5', dismissed: true, day: 50, why: 'let go', kept, line: { town: 'CHURCH', since: 50 }, hiredRow: { name: 'THE ROAD KNIGHT', background: 'hedge_knight', level: 9, hid: 'hk' } }]);
    const tb = S.takeBack('THE ROAD KNIGHT', 50 + nights, 'CHURCH'), d = tb && tb.def, c = d && d.climb, R = S.rules(), hu = Math.min(R.hunger.most, R.hunger.per_night.hp * nights), hf = Math.min(R.hunger.most, R.hunger.per_night.fatigue * nights);
    const st = c && c.stats, same = !!st && Object.keys(kept.stats).every(k => st[k] === kept.stats[k] - (k === 'hp' ? hu : k === 'fatigue' ? hf : 0));
    ok(tag + 'H4 a kept man, ' + nights + ' nights: every number he left with' + (nights ? ', less only the hunger (' + hu + ', ' + hf + ')' : ''), !!c && same && c.level === 9 && c.xp === 6300 && c.points === 1 && JSON.stringify(c.perks) === JSON.stringify(kept.perks) && JSON.stringify(d.stars) === JSON.stringify(kept.stars)
      && JSON.stringify(c.gear) === JSON.stringify(kept.gear) && JSON.stringify(c.hurt) === JSON.stringify(kept.hurt) && JSON.stringify(c.marks) === JSON.stringify(kept.marks) && JSON.stringify(c.tally) === JSON.stringify(kept.tally) && d.trait === 'tough' && !d.fault && !d.levelsTaken,
      JSON.stringify({ stats: st, level: c && c.level, xp: c && c.xp, gear: c && c.gear }));
    ok(tag + 'H6 a kept man\'s hire row is never paid by the repair', !S.owedLevels({ name: 'THE ROAD KNIGHT', stats: Object.assign({}, st || {}), stars: kept.stars, level: 9 }, d));
  }

  /* H5 THE REPAIR: Garrett as he is on Paolo's phone */
  { const { S, C, xp } = fresh(); if (plant) global['__PLANT_' + plant] = true;
    const def = { name: GAR, look: 'person_church_3', back: 50, hired: true, hid: 'hg', level: 11 };
    put('bohemia.hired.v1', [def]);
    const m = { name: GAR, hired: true, level: 11, points: 10, perks: [], stats: Object.assign({}, PIC), stars: Object.assign({}, PIC_STARS) };
    const paid = S.owedLevels(m, def), want = replay(C, PIC, PIC_STARS, 1, 11, GAR);
    ok(tag + 'H5 his missing level-ups paid on the numbers he has, the roster\'s own roll; level 11 and 10 points untouched', paid && JSON.stringify(m.stats) === JSON.stringify(want) && m.level === 11 && m.points === 10 && sum(m.stats) >= floorTotal(xp, PIC, PIC_STARS, 1, 11) && m.taken && m.taken.to === 11, JSON.stringify({ paid, stats: m.stats, want }));
    const was = JSON.stringify(m.stats), again = S.owedLevels(m, def);
    ok(tag + 'H5 the same load again: nothing paid twice (his mark)', !again && JSON.stringify(m.stats) === was, JSON.stringify({ again, stats: m.stats }));
    S.markTaken(GAR, m.taken, m.stars); const h1 = get('bohemia.hired.v1')[0];
    ok(tag + 'H5 the stars he was paid on are his from now (his hire row)', JSON.stringify(h1.stars) === JSON.stringify(PIC_STARS), JSON.stringify(h1.stars));
    const m2 = { name: GAR, hired: true, level: 11, points: 10, perks: [], stats: JSON.parse(was), stars: Object.assign({}, PIC_STARS) };   /* the next load: his record read, the hire row marked */
    const again2 = S.owedLevels(m2, h1);
    ok(tag + 'H5 the next load (his hire row marked): nothing paid twice', !!h1.levelsTaken && !again2 && JSON.stringify(m2.stats) === was, JSON.stringify({ mark: h1.levelsTaken, again2, stats: m2.stats }));
    S.markTaken(GAR, { from: 1, to: 99 }); ok(tag + 'H5 his hire row is marked once', get('bohemia.hired.v1')[0].levelsTaken.to === 11); }
  delete global.localStorage; delete global.window; ['__PLANT_NO_LEVELS_BACK', '__PLANT_KEPT_TRIP_CHANGES', '__PLANT_LEVELS_TWICE'].forEach(k => { delete global[k]; });
}

async function live(profile, plant) {
  console.log('\n' + profile + (plant ? '  PLANT ' + plant : ''));
  const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
  const { openCrew } = require(path.join(ROOT, 'tools/bohemia_open_the_crew.js'));
  const OUT = path.join(ROOT, 'records/target/stats_back_one'); fs.mkdirSync(OUT, { recursive: true });
  const HIRES = [['THE ROAD KNIGHT', 'hedge_knight', 9], ['THE BLADE', 'swordmaster', 8], ['THE GUN FOR HIRE', 'sellsword', 9], ['OLD SARGE', 'retired_soldier', 8], ['THE PIT', 'gladiator', 8]];
  const arm = "try { var s = JSON.parse(localStorage.getItem('bohemia.start') || '{}'); s.origin = s.origin || 'church'; localStorage.setItem('bohemia.start', JSON.stringify(s)); } catch (e) {}";
  const tag = profile + (plant ? ' ' + plant : ''), mouse = profile === 'widescreen' || profile === 'laptop';
  let d;
  try { d = await drive.open({ profile, fog: false, engage: false, arm }); } catch (e) { ok(tag + ' the demo opened', false, String(e).slice(0, 160)); return; }
  const fr = d.fr, page = d.page, errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    if (plant) await page.evaluate((p) => { window['__PLANT_' + p] = true; }, plant);
    await fr.waitForFunction(() => window.LOOP && LOOP.start && LOOP.start.company && window.BohemiaRenown && typeof loopSettleBats === 'function', null, { timeout: 180000 });
    await fr.evaluate(([H, G, P]) => {
      const hired = H.map(h => ({ name: h[0], background: h[1], level: h[2] }));
      hired.push({ name: G, look: 'person_church_3', hired: true, level: 11, back: 50, hid: 'hgarrett' });   /* taken back the old way: no record rode in his hire row */
      localStorage.setItem('bohemia.hired.v1', JSON.stringify(hired));
      const c = JSON.parse(localStorage.getItem('bohemia.climb.v1') || '{}') || {};
      c[G] = { xp: 16000, level: 11, points: 10, perks: [], stats: P, gear: { main: null, off: null, body: null, head: null }, hurt: null, mark: null, marks: null, dead: false, rolls: [], tally: null };   /* what the crew screen kept of him: his picture */
      localStorage.setItem('bohemia.climb.v1', JSON.stringify(c));
      try { (LOOP.start.company || []).forEach(m => { m.level = Math.max(m.level | 0, 9); }); } catch (e) {}
      DAY.day = 52; try { const s = BohemiaRenown.score(); BohemiaRenown.add(2700 - s, 'late', 'late-seed'); } catch (e) {}
      loopSettleBats(44000, 'late save');
    }, [HIRES, GAR, PIC]);
    await page.waitForTimeout(2500);
    const openIt = async () => {
      const who = await openCrew(page, fr, { mouse });
      if (!who) await fr.evaluate(() => { if (window.BohemiaCrewDoor && !BohemiaCrewDoor.isOpen()) BohemiaCrewDoor.open(); });
      let rf = null;
      for (let i = 0; i < 160 && !rf; i++) { for (const f of page.frames().filter(f => /ROSTER_SCREEN/.test(f.url()))) { const okk = await f.evaluate((g) => !!(window.BohemiaRosterScreen && BohemiaRosterScreen.state.ready && BohemiaRosterScreen.state.crew.some(m => m.name === g)), GAR).catch(() => false); if (okk) { rf = f; break; } } if (!rf) await page.waitForTimeout(250); }
      return rf;
    };
    const rf = await openIt();
    if (!rf) { ok(tag + ' L1 the crew screen opened with him on it', false); throw new Error('no crew screen'); }
    await page.waitForTimeout(1200);
    const man = await rf.evaluate((g) => { const S = BohemiaRosterScreen.state, i = S.crew.findIndex(x => x.name === g), m = S.crew[i]; S.view = 'man'; BohemiaRosterScreen.choose(i);
      return { i, level: m.level, points: m.points, stats: Object.assign({}, m.stats), stars: Object.assign({}, m.stars || {}), taken: m.taken || null, paid: window.__LEVELS_BACK || null }; }, GAR);
    const want = await rf.evaluate(([g, P, st]) => { const r = BohemiaShelter.levelsTaken({ stats: P, stars: st, level: 1 }, 11, g); return r && r.stats; }, [GAR, PIC, man.stars]);
    const xp = J('rules.json').experience, fl = floorTotal(xp, PIC, man.stars, 1, 11);
    await page.waitForTimeout(900);
    const shot = path.join(OUT, (plant ? 'before_' : 'after_') + profile + '.jpg');
    await page.screenshot({ path: shot, type: 'jpeg', quality: 82 });
    console.log('  picture ' + path.relative(ROOT, shot) + '  ' + JSON.stringify(man.stats));
    ok(tag + ' L1 his numbers on the crew screen are a level-11 man\'s (over ' + fl + ') and the engine\'s replay of his own level-ups', sum(man.stats) >= fl && JSON.stringify(man.stats) === JSON.stringify(want), JSON.stringify({ now: man.stats, sum: sum(man.stats), want }));
    ok(tag + ' L2 his level 11 and his 10 perk points stay', man.level === 11 && man.points === 10, JSON.stringify({ level: man.level, points: man.points }));
    await page.waitForTimeout(800);
    const store = await fr.evaluate((g) => ({ rec: (JSON.parse(localStorage.getItem('bohemia.climb.v1') || '{}') || {})[g] || null, row: (JSON.parse(localStorage.getItem('bohemia.hired.v1') || '[]') || []).find(h => h.name === g) || null }), GAR);
    ok(tag + ' L3 his record holds the numbers and the mark; his hire row is marked, his stars kept', !!store.rec && JSON.stringify(store.rec.stats) === JSON.stringify(man.stats) && !!store.rec.taken && !!store.row && !!store.row.levelsTaken && JSON.stringify(store.row.stars) === JSON.stringify(man.stars), JSON.stringify({ rec: store.rec && { stats: store.rec.stats, taken: store.rec.taken }, row: store.row && store.row.levelsTaken }));
    /* DONE, and the crew screen opened again: a new screen reads his record again */
    await page.evaluate(() => { const b = document.querySelector('#bohphone .crewp .cdone'); if (b) b.click(); }); await page.waitForTimeout(1600);
    await fr.evaluate(() => { try { if (window.BohemiaCrewDoor && BohemiaCrewDoor.isOpen && BohemiaCrewDoor.isOpen()) BohemiaCrewDoor.close && BohemiaCrewDoor.close(); } catch (e) {} });
    await page.waitForTimeout(800);
    const rf2 = await openIt();
    const again = rf2 ? await rf2.evaluate((g) => { const m = BohemiaRosterScreen.state.crew.find(x => x.name === g); return m ? { stats: Object.assign({}, m.stats), stars: Object.assign({}, m.stars || {}) } : null; }, GAR) : null;
    ok(tag + ' L4 the crew screen opened again: not one number moves, nor a star', !!again && JSON.stringify(again.stats) === JSON.stringify(man.stats) && JSON.stringify(again.stars) === JSON.stringify(man.stars), JSON.stringify(again));
    ok(tag + ' L5 nothing thrown', errs.length === 0, JSON.stringify(errs.slice(0, 3)));
  } catch (e) { ok(tag + ' the walk ran', false, String(e.stack || e).slice(0, 300)); }
  await d.close();
}

(async () => {
  const args = process.argv.slice(2), profs = args.filter(a => !a.startsWith('--'));
  headless();
  /* the plants, each must turn its leg red */
  const legs = { NO_LEVELS_BACK: ['H2 nothing', 'H5 his missing'], KEPT_TRIP_CHANGES: ['H4 a kept'], LEVELS_TWICE: ['H5 the same load', 'H5 the next load'] }, bit = {};
  for (const P of Object.keys(legs)) { const pp = pass, ff = fail, r0 = RED.length; headless(P); const reds = RED.slice(r0); pass = pp; fail = ff; RED.length = r0;
    bit[P] = legs[P].every(l => reds.some(m => m.indexOf(l) >= 0)); console.log('  (planted ' + P + ': ' + reds.length + ' red)'); }
  ok('P1 the levels never paid turns H2 and H5 red', bit.NO_LEVELS_BACK);
  ok('P2 a kept man\'s number changed by the trip turns H4 red', bit.KEPT_TRIP_CHANGES);
  ok('P3 the mark ignored turns H5\'s second load red', bit.LEVELS_TWICE);
  if (args.includes('--headless')) { console.log('\n' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); }
  for (const p of (profs.length ? profs : ['phone_portrait', 'phone_landscape', 'widescreen'])) await live(p);
  if (!profs.length || args.includes('--before')) {   /* the before: the repair planted off, the phone upright (his picture) */
    const pp = pass, ff = fail, r0 = RED.length; await live('phone_portrait', 'NO_LEVELS_BACK'); const reds = RED.slice(r0); pass = pp; fail = ff; RED.length = r0;
    ok('P1 live: the levels never paid turns L1 red on the phone (the before picture)', reds.some(m => / L1 /.test(m)));
  }
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
