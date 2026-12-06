#!/usr/bin/env node
/* WHAT YOU ARE TOLD IS WHAT YOU FIGHT (BESTIARY ELEVEN 12/6/26, VAMILY rule 554(d)).
   Paolo 12/6: 'there's so many times in this game where it'll let you think that you're talking to a human or you're about to fight a
   human, and then you fight animals. Like, what the fuck is going on?' Patched door by door twice (BESTIARY SEVEN, NINE) and it came
   back. Rule 554(d): 'over many seeded games, every door's promised kind equals the kind on the board, every time; a door with no who is
   refused.' records/BOHEMIA_BESTIARY_ELEVEN_WHAT_YOU_ARE_TOLD_IS_WHAT_YOU_FIGHT_12_6_26.md.

   MEASURED BEFORE (main 8989e679e): a party handed as 'brigands' (a crew of people in every door file) dealt animals 1,495 times in 3,132;
   a people card on a cemetery dealt the dead 40 of 40; the casino's security bot dealt a man.

   T1 THE FIGHT'S DEAL (the live rules, headless): every told kind (people, beasts, machines, dead) over every district of the valley, the
      three acts, day and night, his first, second and sixth fight, and every faction told exactly, many seeds: the band fits what was told
      every time (every member the told kind, or a dog men keep, or a man who walks with the machines; at least one of the told kind), a
      kind's faction is of that kind, an exact told is dealt as itself; a party told nothing that the map calls 'brigands' is people
   T1g THE GRAVEYARD: a crew told people on a cemetery is people among the graves; told the dead, the dead
   T1p PLANTED: the cause put back in memory (every faction read as one kind, the old one-table road): the deal reads misfits
   T2 THE DOORS IN THE SOURCE: every hand-over in the map's files (14 doors: the board's job, a job kind's leg, a road event, the road
      card, the hunter, the chase, the raid, taking a seat, the pit, three street crews, a boss, his machines, his riggers, a place's
      fight) says told; the one door stamps it and counts a door that said nothing; the shell's door and the map's roll carry it; the
      old door-by-door guards (party.people, party.who) are gone
   T2d THE DATA: the four kinds and their firsts; every faction the road and the mixes can deal has a kind; the map's foe words equal the
      data's; every foe in the door files (jobs, road events, places, side quests) is a told word; every boss row's band fits its told
   T3 EVERY DOOR PLAYED (the demo on a phone-sized browser, the real map and the real shell): the road card's six, the hunters, the chase
      on the map's own parties, the board's job, the pit, a boss, and every job on every town's board as its card reads it, fired through
      the one door with the fight's own roll, many keys: told set on every one, the rolled band fits it, the shell's door hands it whole,
      and nothing counted who-less
   About 3 minutes. Run: node gates/what_you_are_told_is_what_you_fight_gate.js [--no-browser] */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const { engine } = require(path.join(ROOT, 'tools/bohemia_fight_headless.js'));
let pass = 0, fail = 0;
const ok = (m, g, x) => { g ? pass++ : fail++; console.log((g ? '  ok   ' : '  FAIL ') + m + (x !== undefined ? '  [' + x + ']' : '')); };
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const J = f => JSON.parse(read(f));
const NOBROWSER = process.argv.indexOf('--no-browser') >= 0;

const ctx = engine(), F = ctx.FIGHT, DB = ctx.DB;
ctx.setSeed(1); F.setup({ auto: true, party: ['brigand_thug'], days: 1 });   /* folds the bestiary file in */
const NE = DB.newEnemies, TD = NE.told, ds = DB.boardKinds.districts.map(d => d.district), KINDS = Object.keys(TD.kinds);
const MIXF = Object.keys(DB.ours.enemy_tiers.value.mix);

/* one deal, read */
function deal(party, o) {
  F.setup(Object.assign({ auto: true, formation: null, party }, o));
  return F.S.told;
}
function sweep(list) {
  let n = 0, bad = 0; const eg = [];
  list.forEach(c => {
    ctx.setSeed(7000 + n * 131); n++;
    const t = deal(Object.assign({ count: c.count || 6, faction: c.faction || 'brigands', days: c.days || 30, difficulty: 1, act: c.act }, c.told !== undefined ? { told: c.told } : {}),
      { act: c.act, night: c.night, met: c.met, metKinds: [], roadDistrict: c.d, district: c.d });
    const want = c.kind || F.toldKind(c.told);
    const good = t && t.fits === true && F.toldKind(t.faction) === want && (!c.exact || t.faction === c.exact);
    if (!good) { bad++; if (eg.length < 4) eg.push((c.told || '(none)') + '@' + c.d + ' act' + c.act + ' met' + c.met + ' -> ' + (t && t.faction) + ' ' + JSON.stringify(t && t.kinds)); }
  });
  return { n, bad, eg };
}
const t0 = Date.now();
/* T1 */
{
  const kinds = [], exact = [], none = [];
  KINDS.forEach(k => [1, 2, 3].forEach(act => [false, true].forEach(night => [0, 1, 5].forEach(met => ds.forEach(d => kinds.push({ told: k, kind: k, act, night, met, d }))))));
  MIXF.filter(f => !TD.kinds[f]).forEach((f, i) => [1, 2, 3].forEach(act => [0, 5].forEach(met => ds.filter((d, j) => (j + i) % 9 === 0).forEach(d => exact.push({ told: f, faction: f, exact: f, kind: F.toldKind(f), act, night: (i + act) % 2 === 1, met, d, count: 4 })))));
  [1, 2, 3].forEach(act => [false, true].forEach(night => ds.forEach(d => none.push({ told: undefined, kind: 'people', act, night, met: 5, d }))));
  const a = sweep(kinds), b = sweep(exact), c = sweep(none);
  ok('T1 THE FIGHT\'S DEAL: every told kind, every district, three acts, day and night, fights 0, 1 and 6: ' + a.n + ' deals, misfits ' + a.bad, a.bad === 0 && a.n >= 6000, a.eg.join(' | '));
  ok('T1   every faction told exactly (' + MIXF.filter(f => !TD.kinds[f]).length + ' factions; beasts and machines are kind words): ' + b.n + ' deals, misfits ' + b.bad, b.bad === 0 && b.n >= 500, b.eg.join(' | '));
  ok('T1   a party told nothing that the map calls brigands is a crew of people: ' + c.n + ' deals, misfits ' + c.bad, c.bad === 0, c.eg.join(' | '));
}
/* T1g */
{
  const g = DB.boardKinds.districts.filter(d => F.isGraveyard({ district: d.district })).map(d => d.district);
  const men = sweep(g.length ? [].concat(...[1, 2, 3].map(act => g.map(d => ({ told: 'people', kind: 'people', act, met: 5, d })))) : []);
  const dead = sweep(g.length ? [].concat(...[1, 2, 3].map(act => g.map(d => ({ told: 'dead', kind: 'dead', act, met: 5, d })))) : []);
  ok('T1g THE GRAVEYARD (' + g.join(', ') + '): a crew told people is people among the graves (' + men.n + ', misfits ' + men.bad + '); told the dead, the dead (' + dead.n + ', misfits ' + dead.bad + ')',
    g.length > 0 && men.n > 0 && men.bad === 0 && dead.bad === 0, men.eg.concat(dead.eg).join(' | '));
}
/* T1p */
{
  const was = { factions: TD.factions }, flags = {};
  Object.keys(NE.factions).forEach(f => { flags[f] = NE.factions[f].beast; NE.factions[f].beast = false; });
  TD.factions = {};
  const p = sweep([1, 2, 3].map(act => ds.map(d => ({ told: 'people', kind: 'people', act, met: 5, d }))).flat());
  TD.factions = was.factions; Object.keys(flags).forEach(f => { NE.factions[f].beast = flags[f]; });
  ok('T1p PLANTED: the kinds forgotten (the old one-table road): a road told people reads ' + p.bad + ' misfits in ' + p.n + ' (red)', p.bad > 0);
}
console.log('  (T1: ' + Math.round((Date.now() - t0) / 1000) + ' s)');

/* T2 */
const CW = read('slices/BOHEMIA_CITY_WORLD.html'), JK = read('slices/bohemia_job_kinds.js'), RE = read('slices/bohemia_road_events.js'), PVs = read('slices/bohemia_place_visits.js'),
  BO = read('slices/bohemia_bosses.js'), HM = read('slices/bohemia_his_map.js'), JD = read('slices/bohemia_job_danger.js'), AL = read('slices/BOHEMIA_ALPHA_0_9.html'),
  DE = read('slices/BOHEMIA_DEMO.html'), FH = read('slices/BOHEMIA_FIGHT.html'), TM = read('engine/bohemia_told.js');
{
  /* every hand-over literal in the map's door files, and the reads that are not doors (a camp's look at who is coming, the scavenge
     board) named with why */
  const READS = [['slices/bohemia_camp_map.js', "why: 'camp:' + id, label: 'camp' }"], ['slices/bohemia_camp_look.js', "why: 'camp', at: K.info.block.slice()"], ['slices/BOHEMIA_SETTLEMENT_SCREEN.html', "why:'scavenge'"],
    ['slices/BOHEMIA_CITY_WORLD.html', "why: 'camp:fight', at: CAMP.at.slice()"], ['slices/BOHEMIA_CITY_WORLD.html', "why: 'camp', at: [x, y], __deal:"]];   /* the camp's board asks (a board, never a fight) */
  const files = ['slices/BOHEMIA_CITY_WORLD.html', 'slices/bohemia_job_kinds.js', 'slices/bohemia_road_events.js', 'slices/bohemia_place_visits.js', 'slices/bohemia_bosses.js', 'slices/bohemia_his_map.js',
    'slices/bohemia_camp_map.js', 'slices/bohemia_camp_look.js', 'slices/BOHEMIA_SETTLEMENT_SCREEN.html'];
  const doors = [], who_less = [];
  files.forEach(f => { const s = read(f), re = /type\s*:\s*'BOHEMIA_CITY_ENCOUNTER'/g; let m;
    while ((m = re.exec(s))) {
      const at = m.index, body = s.slice(at, at + 1400), line = s.slice(0, at).split('\n').length;
      if (READS.some(r => r[0] === f && body.slice(0, 400).indexOf(r[1]) >= 0)) continue;
      doors.push(f + ':' + line);
      const before = s.slice(Math.max(0, at - 900), at);
      const told = /told\s*:/.test(body) || (f === 'slices/bohemia_bosses.js' && /told: '(machines|people)'/.test(before)) || /job\.party\.told = /.test(before);
      if (!told) who_less.push(f + ':' + line);
    } });
  ok('T2 THE DOORS IN THE SOURCE: ' + doors.length + ' hand-overs into a fight in the map\'s files, every one says told (14 doors and more)', doors.length >= 14 && !who_less.length, 'who-less: ' + (who_less.join(', ') || 'none'));
  const one = /BohemiaTold\.atTheDoor\(msg\)/.test(CW) && CW.indexOf('BohemiaTold.atTheDoor(msg)') < CW.indexOf('BohemiaJobDanger.rollInto(msg)') && /<script src="\.\.\/engine\/bohemia_told\.js"><\/script>/.test(CW);
  const carried = /told: party\.told \|\| null/.test(JD) && /party\.told = root\.BohemiaTold \? BohemiaTold\.ofFoe\(party\.faction\)/.test(JD) && /o\.party\.told = String\(q\.told \|\| d\.told\)/.test(AL) && /o\.party\.told = String\(q\.told \|\| d\.told\)/.test(DE) && /if\(d\.told\) o\.party\.told = String\(d\.told\)/.test(AL);
  ok('T2   the one door stamps it before the roll and counts who-less doors; the map\'s roll, the card\'s read and the shell\'s door (alpha and demo) carry it', one && carried);
  const old = [[CW, 'party.people'], [CW, 'pm.people'], [CW, 'party.who'], [JD, 'party.people'], [JD, 'party.who'], [AL, 'o.party.people'], [AL, 'o.party.who'], [FH, 'p.people'], [FH, 'if (p.who)']].filter(a => a[0].indexOf(a[1]) >= 0).map(a => a[1]);
  ok('T2   the door-by-door guards are folded (no party.people, no party.who left)', !old.length, old.join(', ') || 'none');
  const fight = /function toldOf\(p\)/.test(FH) && /if \(T\.exact\) return as\(T\.exact\);/.test(FH) && /toldKind\(f\) === T\.kind\) w\[f\] = row\[f\];/.test(FH) && /toldOf\(opts\.party\)\.kind === 'dead'/.test(FH);
  ok('T2   the fight deals inside the told (roadOpts filters by kind, an exact told as itself, the graveyard\'s dead only when told)', fight);
}
/* T2d */
{
  const T = (new Function('window', TM + ';return window.BohemiaTold;'))({});
  const firsts = KINDS.every(k => MIXF.indexOf(TD.kinds[k].first) >= 0 && F.toldKind(TD.kinds[k].first) === k) && ['people', 'beasts', 'machines', 'dead'].every(k => KINDS.indexOf(k) >= 0);
  const roadF = Object.keys(DB.ours.road_factions.value.by_act.reduce((a, r) => Object.assign(a, r), {}));
  const unkinded = roadF.concat(MIXF).filter(f => KINDS.indexOf(F.toldKind(f)) < 0);
  const mixFits = MIXF.filter(f => { const M = DB.ours.enemy_tiers.value.mix[f]; const ks = new Set(); Object.keys(M).forEach(ph => Object.keys(M[ph]).forEach(k => { if (M[ph][k] > 0) ks.add(k); })); const head = (DB.ours.enemy_tiers.value.heads || {})[f];
    return !F.bandFits(F.toldKind(f), [...ks].concat(head ? [head] : [])); });
  ok('T2d THE DATA: four kinds with their firsts; every faction the road (' + roadF.length + ') and the mixes (' + MIXF.length + ') deal has a kind; every faction\'s own mix fits its kind',
    firsts && !unkinded.length && !mixFits.length && TD.draft === true, 'no kind: ' + (unkinded.join(',') || 'none') + '; mix not its kind: ' + (mixFits.join(',') || 'none'));
  ok('T2d   the map\'s foe words are the data\'s (engine/bohemia_told.js ' + JSON.stringify(T && T.FOE_WORDS) + ')', !!T && JSON.stringify(T.FOE_WORDS) === JSON.stringify(TD.foe_words));
  const foes = new Set(); const walk = o => { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') Object.keys(o).forEach(k => { if (k === 'foe' && typeof o[k] === 'string') foes.add(o[k]); else walk(o[k]); }); };
  ['records/target/BOHEMIA_JOB_KINDS.json', 'records/target/BOHEMIA_ROAD_EVENTS.json', 'records/target/bb/real_places.json', 'records/target/BOHEMIA_SIDE_QUESTS.json', 'records/target/BOHEMIA_RAIN_RAFT.json'].filter(f => fs.existsSync(path.join(ROOT, f))).forEach(f => walk(J(f)));
  const badFoe = [...foes].filter(f => { const t = T.ofFoe(f); return !t || (KINDS.indexOf(t) < 0 && MIXF.indexOf(t) < 0); });
  ok('T2d   every foe the door files name (' + foes.size + ': ' + [...foes].sort().join(' ') + ') is a told word', !badFoe.length, 'not a told word: ' + (badFoe.join(',') || 'none'));
  const BA = J('records/target/bb/boss_act_one.json').bosses, badBoss = [];
  BA.forEach(b => { if (!b.boss) return; const band = [b.boss.kind].concat(b.crew || []); if (b.lair && b.lair.guards) b.lair.guards.forEach(g => { for (let i = 0; i < (g.count | 0); i++) band.push(g.kind); });
    if (b.rises && b.rises.guards) band.push.apply(band, b.rises.guards); if (!F.bandFits(F.toldKind(b.told || 'people'), band)) badBoss.push(b.n + ' (' + (b.told || 'people') + ': ' + band.map(F.memberKind).join(',') + ')'); });
  ok('T2d   every boss\'s band fits his told (' + BA.length + ' bosses; the beastmaster and his dogs people, THE FILTER his machines)', !badBoss.length, badBoss.join(' | ') || 'none');
}

if (NOBROWSER) return done();

/* T3 */
(async () => {
  let d = null;
  try {
    const D = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
    d = await D.open({ alpha: false, fog: false, keepCards: true });
    const fr = d.fr;
    await fr.waitForFunction(() => window.BohemiaJobKinds && BohemiaJobKinds.ready() && window.BohemiaBoardShelf && BohemiaBoardShelf.ready() && window.LOOP && LOOP.start && typeof crewCount === 'function', null, { timeout: 240000 });
    /* the fight's rules in the map's own roll (the danger reader's engine, after the door) */
    for (let i = 0; i < 90; i++) { const up = await fr.evaluate(() => { try { BohemiaJobDanger.engine(); } catch (e) {} return !!(window.BohemiaJobDanger && BohemiaJobDanger.ready()); }).catch(() => false); if (up) break; await d.page.waitForTimeout(1000); }
    await fr.evaluate(D.offTheTown).catch(() => null);   /* off a town's safe ground, where a hunter waits (the driver's one way off) */
    const R = await fr.evaluate(async () => {
      const out = { doors: {}, err: [], shell: { n: 0, bad: 0 }, cards: { n: 0, bad: 0, eg: [] } };
      const E = window.BohemiaJobDanger && BohemiaJobDanger.ready() ? BohemiaJobDanger.fresh() : null;
      const real = window.cityHandOver, P = window.parent;
      const read = (msg) => {
        const m = JSON.parse(JSON.stringify(msg)); try { BohemiaTold.atTheDoor(m); } catch (e) {}
        const own = !!(m.party && Array.isArray(m.party.band) && m.party.band.length);   /* a band the door made itself (the pit's, a boss's): the band is the promise's proof */
        try { BohemiaJobDanger.rollInto(m); } catch (e) {}
        const p = m.party || {}, told = p.told || m.told || null, kind = E ? E.F.toldKind(told) : null, band = p.band || [];
        const fits = !!(E && told && band.length && E.F.bandFits(kind, band) && (own || E.F.toldKind(p.faction) === kind));
        let shell = null; try { if (P && typeof P.nfOpts === 'function') { const nfd = P.NF ? P.NF.day : undefined, h = P.__NF_HANDED; const o = P.nfOpts(m); if (P.NF) P.NF.day = nfd; P.__NF_HANDED = h; shell = o && o.party ? o.party.told || null : null; } } catch (e) { shell = 'threw'; }
        return { why: String(m.why || '').split(':').slice(0, 2).join(':'), told, kind, faction: p.faction || null, band, fits, shell };
      };
      const rec = (door, r) => { const o = out.doors[door] = out.doors[door] || { n: 0, bad: 0, shellBad: 0, told: {}, eg: [] }; o.n++; o.told[r.told] = (o.told[r.told] || 0) + 1;
        if (!r.fits) { o.bad++; if (o.eg.length < 3) o.eg.push(r.told + ' -> ' + r.faction + ' ' + r.band.slice(0, 4).join(',')); }
        if (r.shell !== r.told) o.shellBad++; };
      let cur = null;
      window.cityHandOver = function (msg) { try { if (cur) rec(cur, read(msg)); } catch (e) { out.err.push(String(e && e.message || e)); } return true; };
      const near = () => { try { return [city.x, city.y]; } catch (e) { return [0, 0]; } };
      try {
        /* the road card: each of the map's six, many keys */
        cur = 'the road card'; Object.keys(ROAD_PARTY).forEach(id => { for (let s = 1; s <= 8; s++) { try { CITY_CONTACT_POSTED = false; roadContactFight({ id, name: id, seq: s }); } catch (e) { out.err.push('road ' + e.message); } } });
        /* the hunters that catch him */
        cur = 'the hunter'; ['bounty_squad', 'crazed_wanderer', 'casino_security_bot'].forEach(id => { for (let s = 0; s < 6; s++) { const P0 = ROAD_PARTY[id]; HUNT = { id: 'hunt:' + id + ':' + s, name: id, count: (P0.n || 3), arch: P0.arch, at: near(), ev: { id: id + s } }; try { CITY_CONTACT_POSTED = false; mapContact(); } catch (e) { out.err.push('hunt ' + e.message); } } });
        HUNT = null;
        /* the chase, on the map's own parties */
        cur = 'the chase'; const ps = (partiesAll() || []).slice(0, 24); ps.forEach(p => { try { PARTY_CHASE = p.id; delete PARTY_FOUGHT[p.id]; p.at = { x: city.x, y: city.y }; CITY_CONTACT_POSTED = false; mapContact(); } catch (e) { out.err.push('chase ' + e.message); } }); PARTY_CHASE = null;
        /* the board's job (a job no job kind owns) and a rescue */
        cur = 'the board job'; for (let s = 0; s < 8; s++) { const j = { id: 'told-gate-' + s, title: 'Get the cold box back', skulls: 1 + (s % 3), target: { x: city.x, y: city.y }, pay: 10 };
          if (s === 7) { j.rescue = true; j.faction = 'watch'; j.by = 'The Block Watch'; }
          const owns = window.BohemiaJobKinds && BohemiaJobKinds.owns; if (owns) BohemiaJobKinds.owns = function () { return false; };
          LOOP.held.push(j); LOOP.fighting = null; try { const ar = BohemiaJobKinds && BohemiaJobKinds.arrived; if (ar) BohemiaJobKinds.arrived = function () { return false; }; loopArrived(null, null, null); if (ar) BohemiaJobKinds.arrived = ar; } catch (e) { out.err.push('job ' + e.message); }
          if (owns) BohemiaJobKinds.owns = owns; LOOP.held = LOOP.held.filter(h => h.id !== j.id); LOOP.fighting = null; }
        /* the pit (men and beasts) */
        cur = 'the pit'; try { const bs = (typeof ctBases === 'function' ? ctBases() : null) || CT_BASES_BAKED; const place = Object.keys(bs || {})[0];
          [{ band: ['brigand_thug', 'brigand_raider'], beast: false }, { band: ['direwolf', 'direwolf'], beast: true }].forEach(c => { const m = { type: 'BOHEMIA_CITY_ENCOUNTER', label: 'The pit', faction: 'Mob', draft: true, __met: true, told: c.beast ? 'beasts' : 'people', roster: c.band.map(() => ({ arch: c.beast ? 'beast' : 'human' })), party: { count: c.band.length, days: 1, difficulty: 1, faction: 'mob', band: c.band.slice() }, why: 'arena:' + place };
            window.cityHandOver(m); }); } catch (e) { out.err.push('pit ' + e.message); }
        /* a boss: his own band through the bosses' dress, every row */
        cur = 'a boss'; const BD = window.BohemiaBosses && BohemiaBosses.data && BohemiaBosses.data(); ((BD && BD.bosses) || []).forEach(r => { const m = { type: 'BOHEMIA_CITY_ENCOUNTER', label: r.n, faction: null, draft: true, roster: [], party: { count: 6, days: 1, difficulty: 1, faction: 'brigands' }, told: 'people', why: 'boss:' + r.n };
          try { BohemiaBosses.dress(m, { n: r.n }); } catch (e) {} window.cityHandOver(m); });
      } catch (e) { out.err.push(String(e && e.message || e)); }
      window.cityHandOver = real;
      /* every job on every town's board as its card reads it (the danger reader's roll for the job the yes would make) */
      try { const bs = ctBases() || {}, names = Object.keys(bs).filter(n => !/caravan/i.test(n)).slice(0, 6), offers = BohemiaBoardShelf.shelf().offers || [];
        names.forEach(nm => offers.forEach(c => { const t = { name: nm, x: bs[nm].x | 0, y: bs[nm].y | 0 }; let job = null, pre = null, fs = null;
          try { job = BohemiaJobKinds.plan(c, t); pre = job ? BohemiaJobKinds.fightsOf(job, { offer: c, place: nm }) || [] : null; fs = BohemiaJobDanger.fightsFor(c, nm); } catch (e) { fs = null; }
          if (!fs || !pre || pre.length !== fs.length) return;
          fs.forEach((f, i) => { if (!f || !f.band || !f.band.length) return; out.cards.n++;
            const told = BohemiaTold.ofFoe(pre[i].faction || 'brigands'), kind = E ? E.F.toldKind(told) : null;
            const fit = !!E && E.F.bandFits(kind, f.band) && E.F.toldKind(f.faction) === kind && (kind !== told || true) && (E.F.toldKind(told) !== told || true);
            const exact = told !== kind ? f.faction === told : true;
            if (!fit || !exact) { out.cards.bad++; if (out.cards.eg.length < 4) out.cards.eg.push(nm + ' ' + c.id + ' ' + f.what + ': told ' + told + ', dealt ' + f.faction + ' ' + f.band.slice(0, 4).join(',')); } }); })); } catch (e) { out.err.push('cards ' + e.message); }
      out.missing = (window.__TOLD_MISSING || []).length;
      out.engine = !!E;
      return out;
    });
    const doors = Object.keys(R.doors);
    ok('T3 THE ENGINE: the map\'s own roll (the fight\'s rules) is up on the demo', R.engine === true);
    doors.forEach(k => { const o = R.doors[k]; ok('T3 ' + k.toUpperCase() + ': ' + o.n + ' hand-overs, told ' + JSON.stringify(o.told) + '; the board fits ' + (o.n - o.bad) + '/' + o.n + ', the shell hands it ' + (o.n - o.shellBad) + '/' + o.n,
      o.n > 0 && o.bad === 0 && o.shellBad === 0 && !o.told['null'], o.eg.join(' | ') || undefined); });
    ok('T3 every door fired: ' + doors.length + ' of the road card, the hunter, the chase, the board job, the pit, a boss', ['the road card', 'the hunter', 'the chase', 'the board job', 'the pit', 'a boss'].every(k => doors.indexOf(k) >= 0), doors.join(', '));
    ok('T3 EVERY JOB ON THE BOARDS AS ITS CARD READS IT: ' + R.cards.n + ' fights, misfits ' + R.cards.bad, R.cards.n >= 20 && R.cards.bad === 0, R.cards.eg.join(' | ') || undefined);
    ok('T3 NOTHING WHO-LESS: ' + R.missing + ' doors said nothing; nothing threw', R.missing === 0 && !R.err.length && !(d.errs || []).filter(e => !/favicon|net::/i.test(e)).length, R.err.concat(d.errs || []).slice(0, 4).join(' | ') || 'none');
  } catch (e) { ok('T3 the demo opened and the doors ran', false, String(e && e.stack || e).slice(0, 300)); }
  finally { try { if (d) await d.close(); } catch (e) {} }
  done();
})();

function done() { console.log('\nWHAT YOU ARE TOLD IS WHAT YOU FIGHT: ' + pass + ' ok, ' + fail + ' failed'); process.exit(fail ? 1 : 0); }
