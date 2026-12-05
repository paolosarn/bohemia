#!/usr/bin/env node
/* THE PART BRINGS ITS PERK (PERKS 5, 12/5; VAMILY rule 509(e)(f), Paolo 12/3: 'battle brothers has good pers too dont get me wrong. but i
   feel like were also going to have cyberware shit going on so we can add a perk or 2 to that type shit'; the card
   perks2-the-implant-perks-12-3's default D, built so he meets it in play; rule 486 real tech only). Every implant perk does what it says,
   no level point, and changes how a fight plays, not a number.
   P1 THE BRANCH IS WHOLE: records/target/bb/implant_perks.json says way D; every part of implants.json has its row (the brain chip none:
      never sold); each part one or two perks, each perk one part; and its worn_by is the rolls' own (the tool's check).
   P2 EVERY IMPLANT PERK IS READ: by IMP(..., '<id>') inside the fight's rules, and every ours.json perk row it names is read there.
   P3 THE ENGINE (no browser): a part's perks wake only after its days, never spend a point or a perk slot; a part his body wears is
      awake; company() hands the awake ones; fitImplant takes a part once; the crew screen's walk words say the knee carries plate.
   P4 THE FIGHT, on his phone's profile through the one driver: a MARCHES ON IT (plate costs no walk), b CAUGHT STUMBLE (no stagger, and
      the charge and the trample ask), c STEADY GRIP (no recoil, the swap a tile slower, the aim line reads his), d WON'T LET GO (the
      whip takes, the hand holds), e SEES THE FLASH (a gun in the dark shows through the eye; a bow, the day, no eye: not), f SWITCHED
      OFF (no shout, no taunt, no ON ME reaches him), g KEEPS TIME (no roll where he falls; won he lives, lost the roll), h theirs: the
      heavies' champion's arm is his, i the company's implants come in with the man.
   P5 the page says each over the man, and nothing threw.
   PLANT (--plant): a perk on a part nobody's IMP reads, P2 red.
   Run: node gates/the_part_brings_its_perk_gate.js [--plant] [--static] */
'use strict';
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const BB = path.join(ROOT, 'records/target/bb');
const PLANT = process.argv.includes('--plant'), STATIC = process.argv.includes('--static');
const IP = JSON.parse(fs.readFileSync(path.join(BB, 'implant_perks.json'), 'utf8'));
const IMPL = JSON.parse(fs.readFileSync(path.join(BB, 'implants.json'), 'utf8'));
const OURS = JSON.parse(fs.readFileSync(path.join(BB, 'ours.json'), 'utf8'));
const HTML = fs.readFileSync(path.join(ROOT, 'slices/BOHEMIA_FIGHT.html'), 'utf8');
let pass = 0, fail = 0;
const leg = (ok, what, why) => { if (ok) pass++; else fail++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (why !== undefined ? '  [' + why + ']' : '')); };

/* P1 */
const parts = IP.parts.value, perks = IP.perks.value.slice();
if (PLANT) { perks.push({ id: 'planted_dead_part_perk', part: 'pacemaker', name: 'PLANTED' }); parts.pacemaker = Object.assign({}, parts.pacemaker, { perks: parts.pacemaker.perks.concat(['planted_dead_part_perk']) }); }
const sold = IMPL.implants.map(r => r.id), noRow = sold.filter(id => !parts[id]), extra = Object.keys(parts).filter(id => sold.indexOf(id) < 0);
const counts = Object.keys(parts).map(k => parts[k].perks.length), owner = {};
Object.keys(parts).forEach(k => parts[k].perks.forEach(p => { owner[p] = (owner[p] || []).concat([k]); }));
const orphan = perks.filter(p => !owner[p.id] || owner[p.id].length !== 1 || owner[p.id][0] !== p.part).map(p => p.id);
leg(IP.way.value === 'D' && !noRow.length && !extra.length && counts.every(n => n >= 1 && n <= 2) && !orphan.length && typeof parts.pacemaker.wakes_after_days === 'number',
  'P1 the branch is the card\'s D: every part sold has one or two perks, each perk one part, the brain chip none',
  'way ' + IP.way.value + ', ' + Object.keys(parts).length + ' parts, ' + perks.length + ' perks' + (noRow.length ? ', no row: ' + noRow : '') + (extra.length ? ', not sold: ' + extra : '') + (orphan.length ? ', orphan: ' + orphan : ''));
const tc = spawnSync('python3', [path.join(ROOT, 'tools/bohemia_perks5_the_part_brings_its_perk.py'), 'check'], { encoding: 'utf8' });
leg(tc.status === 0, 'P1b who wears a part is read off the rolls (CHARACTER\'s implant module)', (tc.stdout || tc.stderr || '').trim().split('\n').pop());

/* P2 */
const rules = (HTML.match(/<script id="fight-rules">([\s\S]*?)<\/script>/) || [])[1] || '';
const unread = perks.filter(p => rules.indexOf("IMP(") < 0 || !new RegExp("IMP\\([a-z]+, '" + p.id + "'\\)").test(rules)).map(p => p.id);
const rowsUnread = perks.filter(p => !OURS['perk_' + p.id] || rules.indexOf("R('ours.perk_" + p.id + "')") < 0).map(p => p.id);
leg(!unread.length && !rowsUnread.length, 'P2 every implant perk is read by the fight, its ours.json row with it', unread.length || rowsUnread.length ? 'unread: ' + unread.join(',') + ' rows: ' + rowsUnread.join(',') : perks.length + ' read');
if (PLANT) console.log('=== PLANTED: P2 must be red on planted_dead_part_perk ===');

/* P3: the engine, read the way the crew screen reads it */
async function engine() {
  global.window = global;
  global.fetch = u => { const p = /^fight_people/.test(u) ? path.join(ROOT, 'slices', u) : path.join(BB, path.basename(u));
    return Promise.resolve({ json: () => Promise.resolve(JSON.parse(fs.readFileSync(p, 'utf8'))) }); };
  delete require.cache[require.resolve('../engine/bohemia_roster.js')];
  require('../engine/bohemia_roster.js');
  const C = global.BohemiaRoster; await C.load('x/');
  const man = o => Object.assign({ name: 'P3', level: 3, xp: 0, points: 1, perks: ['colossus'], look: 'cast_poncho', stats: { hp: 50, fatigue: 90, resolve: 40, initiative: 100, melee_skill: 50, ranged_skill: 40, melee_defense: 5, ranged_defense: 5 }, stars: {}, gear: {} }, o || {});
  const K = parts.powered_knee.wakes_after_days, m = man();
  const fit = C.fitImplant(m, 'powered_knee', 10), again = C.fitImplant(m, 'powered_knee', 11), junk = C.fitImplant(m, 'a_brain_chip', 10);
  const early = C.implantPerks(m, 10 + K - 1), on = C.implantPerks(m, 10 + K), noDay = C.implantPerks(m);
  leg(fit && !again && !junk && early.length === 0 && on.join() === parts.powered_knee.perks.join() && noDay.length === 0 && m.points === 1 && m.perks.join() === 'colossus',
    'P3a a fitted knee wakes after ' + K + ' days, no point spent, no perk slot taken; once only; no unknown part', 'day ' + (10 + K - 1) + ': ' + early.length + ', day ' + (10 + K) + ': ' + on.join('+') + ', points ' + m.points);
  const look = Object.keys(IP.worn_by.value).filter(l => /^person_/.test(l))[0], born = man({ look: look });
  const bp = C.implantPerks(born), co = C.company([born, m], 10 + K), co0 = C.company([m], 10);
  leg(look && bp.length > 0 && co[0].implants.join() === bp.join() && co[1].implants.join() === on.join() && co0[0].implants.length === 0,
    'P3b a man whose body wears a part (' + look + ') has its perks awake; company() hands the awake ones by the map\'s day', bp.join('+') + '; company ' + co.map(c => c.implants.join('+')).join(' / '));
  const plate = (C.data.armor.body || []).slice().sort((a, b) => a.fatigue - b.fatigue)[0], heavy = man({ gear: { body: C.itemOf('body', plate.id) } });
  const w0 = C.worn(heavy).weight, kh = man({ look: look, gear: heavy.gear }), w1 = C.worn(kh).weight;
  leg(w0.walk_ap > 0 && w1.walk_ap === 0 && w1.less === 0 && /NO TILE LESS/.test(w1.say), 'P3c the crew screen: plate costs ' + w0.walk_ap + ' walk AP; with the knee none, and it says so', w0.say + ' -> ' + w1.say);
}

/* P4: the fight */
async function fight() {
  const { open } = require('../tools/bohemia_drive_the_demo.js');
  const d = await open({ file: 'BOHEMIA_FIGHT.html', bare: true, arm: 'window.FIGHT_OPTS={seed:21,speed:1,board:"freeway"}' });
  const p = d.page, t0 = Date.now();
  while (Date.now() - t0 < 30000 && !(await p.evaluate(() => typeof FIGHT_UI !== 'undefined' && !!FIGHT_UI.board))) await p.waitForTimeout(100);
  const out = await p.evaluate(() => {
    const T = FIGHT._t, S = FIGHT.S, res = [], say = (n, ok, why) => res.push([n, !!ok, why]);
    FIGHT.setup({ board: 'freeway' }); S.over = true;
    const O = k => R('ours.' + k), rulesTxt = document.getElementById('fight-rules').textContent;
    const ours = S.units.filter(u => u.side === 'you'), theirs = S.units.filter(u => u.side === 'them');
    const me = ours[0], mate = ours[1], it = theirs[0];
    const fresh = (u, o) => Object.assign(u, { fled: false, dead: false, down: false, hp: u.hpMax, perks: [], implants: [], injuries: [], immune: [], stunned: false, disarmed: false, heartHeld: false, flashAt: null, morale: 'Steady', walked: 0, fat: 0, ap: u.apTurn, decoy: false, beast: false }, o || {});
    S.units.forEach(u => { u.fled = true; });
    fresh(me); fresh(mate); fresh(it);
    const said = (n0, sk, id) => S.log.slice(n0).some(e => e.t === 'skill' && e.skill === sk && (!id || e.id === id));
    /* a: MARCHES ON IT */
    { const heavy = DB.armor.body.slice().sort((a, b) => a.fatigue - b.fatigue)[0]; me.bodyRow = heavy; me.headRow = null; me._worn = null;
      const wc = T.weightClass(me), c0 = T.walkCap(me); me.implants = ['marches_on_it']; const c1 = T.walkCap(me); me.implants = [];
      say('P4a MARCHES ON IT: in ' + heavy.name + ' (' + wc.name + ') he walks ' + c0 + ' AP; with the knee ' + c1 + ', the light man\'s', wc.walk_ap > 0 && c0 === me.apTurn - wc.walk_ap && c1 === me.apTurn && O('perk_marches_on_it').armour_walk_free, c0 + ' -> ' + c1); me.bodyRow = null; }
    /* b: CAUGHT STUMBLE */
    { const s0 = T.staggers(me, it); me.implants = ['caught_stumble']; const n0 = S.log.length, s1 = T.staggers(me, it), sd = said(n0, 'catches_stumble', me.id); me.implants = [];
      const asks = (rulesTxt.match(/if \(staggers\((o|f), u\)\)/g) || []).length;
      say('P4b CAUGHT STUMBLE: the stagger takes a man\'s turn, never his, and the page says so; the charge and the trample both ask', s0 && !s1 && sd && asks === 2, 'without ' + s0 + ', with ' + s1 + ', said ' + sd + ', askers ' + asks); }
    /* c: STEADY GRIP */
    { const r0 = T.recoilOf ? T.recoilOf(me) : FIGHT.recoilOf(me), sw0 = T.swapCost(me); me.implants = ['steady_grip']; const r1 = FIGHT.recoilOf(me), sw1 = T.swapCost(me); me.implants = [];
      const aim = /rec = FIGHT\.recoilOf\(u\)/.test(document.body.innerHTML.length ? Array.from(document.scripts).map(s => s.textContent).join('\n') : '');
      say('P4c STEADY GRIP: a burst\'s later rounds keep ' + O('perk_steady_grip').recoil_kept_pct + '% of the recoil (' + r0 + ' -> ' + r1 + '); a swap ' + O('perk_steady_grip').swap_extra_ap + ' AP more; the aim line reads his', r0 > 0 && r1 === r0 * O('perk_steady_grip').recoil_kept_pct / 100 && sw1 === sw0 + O('perk_steady_grip').swap_extra_ap && aim, 'recoil ' + r0 + ' -> ' + r1 + ', swap ' + sw0 + ' -> ' + sw1 + ', aim line ' + aim); }
    /* d: WON'T LET GO (the whip's disarm made sure for the leg, then put back) */
    { const W = DB.ours.whip.value, keep = W.disarm_pct; W.disarm_pct = 100;
      const lash = { name: 'whip', class: 'cleaver', whip: {}, skills: [{ name: 'Lash' }] }, a = Object.assign({}, it, { weapon: lash, perks: [] });
      try { fresh(me); T.whipLanded(a, me, { hp: 0 }); const plain = me.disarmed; fresh(me, { implants: ['wont_let_go'] }); const n0 = S.log.length; T.whipLanded(a, me, { hp: 0 }); const held = !me.disarmed && said(n0, 'holds_on', me.id);
        say('P4d WON\'T LET GO: the whip that takes another man\'s weapon only pulls on his', plain && held, 'plain ' + plain + ', with the arm held ' + held); }
      finally { W.disarm_pct = keep; fresh(me); } }
    /* e: SEES THE FLASH: their gunman far off in the dark, a clear line */
    { const was = S.night, gun = { name: 'G', class: 'firearm', gun: true, hands: 2, range: 9, skills: [{ name: 'Shoot', ap: 4 }] }, bow = { name: 'B', class: 'bow', hands: 2, range: 7, skills: [{ name: 'Shoot', ap: 4 }] };
      let spot = null;
      for (let y = 0; y < S.h && !spot; y++) for (let x = 0; x + 9 < S.w && !spot; x++) { let ok = true; for (let i = 0; i <= 9 && ok; i++) ok = T.passable(x + i, y) && !T.unitAt(x + i, y) && !T.sightBlock(x + i, y) && !T.litAt(x + i, y); if (ok) spot = { x: x, y: y }; }
      S.night = true; S.lit = S.lit || [];
      me.x = spot.x; me.y = spot.y; it.x = spot.x + 9; it.y = spot.y; it.weapon = gun; it.rounds = null; it.flashAt = null; mate.fled = true;
      const far = T.vision(me, it) < 9, s0 = T.sideSees('you', it);
      me.implants = ['sees_the_flash']; const n0 = S.log.length; T.spendRound(it); const s1 = T.sideSees('you', it), sd = said(n0, 'sees_flash', me.id);
      S.round += O('perk_sees_the_flash').shown_rounds + 1; const stale = T.sideSees('you', it); S.round -= O('perk_sees_the_flash').shown_rounds + 1;
      me.implants = []; const noEye = T.sideSees('you', it);
      me.implants = ['sees_the_flash']; it.flashAt = null; it.weapon = bow; T.spendRound(it); const bowSeen = T.sideSees('you', it);
      it.weapon = gun; it.flashAt = null; S.night = false; T.spendRound(it); const day = it.flashAt != null; S.night = was; me.implants = []; it.flashAt = null;
      say('P4e SEES THE FLASH: at night their gun 9 houses off in the dark shows through his eye, and the page says so; gone after ' + O('perk_sees_the_flash').shown_rounds + ' round; no eye, a bow, the day: not', far && !s0 && s1 && sd && !stale && !noEye && !bowSeen && !day,
        'unseen first ' + !s0 + ', after the flash ' + s1 + ', said ' + sd + ', later ' + stale + ', no eye ' + noEye + ', a bow ' + bowSeen + ', by day ' + day); }
    /* f: SWITCHED OFF */
    { fresh(me); fresh(mate); fresh(it); me.x = 2; me.y = 2; it.x = 3; it.y = 2; mate.x = 2; mate.y = 3; it.resolve = 60; me.resolve = 40; mate.resolve = 40;
      it.perks = ['fearsome', 'taunt']; const h0 = T.shoutHears(it).indexOf(me) >= 0, tt0 = T.skillTargets(it, 'taunt').some(q => q.id === me.id);
      me.implants = ['switched_off']; const h1 = T.shoutHears(it).indexOf(me) >= 0, tt1 = T.skillTargets(it, 'taunt').some(q => q.id === me.id);
      const n0 = S.log.length; T.shout(it); const ev = said(n0, 'switched_off', me.id); it.shouted = false; me.morale = 'Steady';
      mate.perks = ['rally_the_troops']; me.morale = 'Wavering'; const r1 = T.rallyable(mate).indexOf(me) >= 0; me.implants = []; const r0 = T.rallyable(mate).indexOf(me) >= 0; mate.perks = []; it.perks = []; me.morale = 'Steady';
      say('P4f SWITCHED OFF: their shout and their COME AT ME never reach him, nor your ON ME; without the part they do', h0 && !h1 && tt0 && !tt1 && r0 && !r1 && ev, 'shout ' + h0 + ' -> ' + h1 + ', taunt ' + tt0 + ' -> ' + tt1 + ', ON ME ' + r0 + ' -> ' + r1 + ', the page says he never heard it ' + ev); }
    /* g: KEEPS TIME: the death roll made sure for the leg, then put back */
    { const DC = DB.ours.struck_down_death_chance, keep = DC.value; DC.value = 1;
      try { fresh(me); fresh(mate); me.main = false; mate.main = false;
        T.fall(mate, it); const plain = mate.dead;
        me.implants = ['keeps_time']; const n0 = S.log.length; T.fall(me, it); const lives = me.down && !me.dead && me.heartHeld && said(n0, 'keeps_time', me.id);
        T.heartsSettle('won'); const won = me.down && !me.dead;
        fresh(me, { implants: ['keeps_time'] }); T.fall(me, it); T.heartsSettle('lost'); const lost = me.dead && !me.down;
        const hook = /function emit\(e\) \{ if \(e\.t === 'over'\) heartsSettle\(e\.result\);/.test(rulesTxt);
        say('P4g KEEPS TIME: struck down where any man dies, he lies alive and the page says so; won, he lives; lost, the fall\'s roll comes then; the end asks first', plain && lives && won && lost && hook, 'plain dead ' + plain + ', his fall ' + lives + ', won ' + won + ', lost ' + lost + ', at the end ' + hook); }
      finally { DC.value = keep; fresh(me); fresh(mate); } }
    /* h: theirs: a body that wears a part is the part's man */
    { const look = Object.keys(DB.implantPerks.worn_by.value).filter(l => /^enemy_/.test(l))[0], part = DB.implantPerks.worn_by.value[look][0], pk = DB.implantPerks.parts.value[part].perks[0];
      const champ = { look: look }, plain = { look: 'cast_poncho' }, crew = { look: look, implants: [] };
      say('P4h theirs: ' + look + ' wears the ' + part + ', so he fights with ' + pk + '; another body, or a man of yours handed none, not', T.IMP(champ, pk) && !T.IMP(plain, pk) && !T.IMP(crew, pk), look + ' -> ' + pk); }
    /* i: the company's implants come in with the man */
    { const hand = /implants: Array\.isArray\(c\.implants\) \? c\.implants\.slice\(\) : undefined/.test(rulesTxt);
      say('P4i the company\'s awake implant perks come in with the man (crewUnit)', hand, String(hand)); }
    return res;
  });
  out.forEach(r => leg(r[1], r[0], r[2]));
  /* P5 */
  const page = HTML.replace(/<script id="fight-rules">[\s\S]*?<\/script>/, '');
  const SAID = ['catches_stumble', 'steady_grip', 'holds_on', 'sees_flash', 'switched_off', 'keeps_time'];
  const unsaid = SAID.filter(k => page.indexOf("e.skill === '" + k + "'") < 0);
  leg(!unsaid.length && /function implantName\(id\)/.test(page), 'P5 the fight says each over the man, under the perk\'s own name', unsaid.length ? 'unsaid: ' + unsaid.join(',') : SAID.length + ' said');
  leg(d.errs.length === 0, 'P5b no page errors', d.errs.slice(0, 2).join(' | '));
  await d.close();
}

(async () => {
  try { await engine(); } catch (e) { leg(false, 'P3 the engine ran', e.message); }
  if (!STATIC) { try { await fight(); } catch (e) { leg(false, 'P4 the fight ran', e.message); } }
  console.log('=== THE PART BRINGS ITS PERK: ' + pass + ' passed, ' + fail + ' failed ===');
  process.exit(fail ? 1 : 0);
})();
