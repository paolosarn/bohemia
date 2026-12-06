#!/usr/bin/env node
/* ============================================================================
   EYES 7: AUTO IN HIS FIGHTS, COUNTED (12/6/26; the coordinator: 'AUTO (516): play 10 AUTO fights of a melee crew and 10 mixed after
   COMBAT ELEVEN lands. Count the enemies hurt but standing after each round, the leader's rounds alive, and men walking past an enemy.
   Rule 517: count hits to kill with good gear against the strongest enemy. His number is 4 to 5.')
   VAMILY rule 516(c): 'MEASURED IN HIS FIGHTS, NOT CLAIMED... the gate passing is the bug'. So this is not the gate's sim: it is the demo
   he plays, a new game through the door (the kit), his company SEEDED (said so) as five level-8 killers (EYES 2's crew5_L8_late, the
   crew screen's own climb), EYES_CREW=melee swaps the two crossbows for a two-handed hammer and a mace with a shield (every man a melee
   man), EYES_CREW=mixed keeps them. Each fight is a door the map hands over through its OWN code (the kit's FIRE_DOOR), ENGAGE on the
   meet card, FIGHT on the lineup tapped, AUTO tapped on his phone; his fight speed is 4x (his own setting, SEEDED). The company is
   re-seeded whole before every fight, so ten fights are ten of the same crew.
   READ FROM THE FIGHT'S OWN LOG (S.log, every event: 'turn', 'round', 'step' with where from, 'attack' with hit, hp and armour, 'dead',
   'fled', 'morale'), at the fight's end, positions rewound step by step to each turn's start (checked against a live snapshot):
     HURT AND STANDING at each 'round': theirs who lost health and are on the field, not dead, not gone, not fleeing (COMBAT ELEVEN's
       and the coordinator's number: the bar 0.90 on the old rules, COMBAT ELEVEN's 1.50 on its sim); also TOUCHED (armour only).
     SPREAD: how many different men of theirs our blows landed on in a round.
     THE LEADER: the champion or boss if the band has one (the brain's own kill_him_first: champion, boss, the champion kinds), else
       the strongest hitter at the bell (the brain's own threatOf against our men): the round he fell, the rounds he stood, the turns a
       man of ours had him in reach at the start and struck another.
     WALKED PAST: a melee man of ours who at his turn's start had a man of theirs in reach, walked, and struck a man who was NOT in
       his reach at the start (Paolo: 'nobody walks past one enemy to hit another'); also WALKED AWAY (walked with one in reach at all).
     HITS TO KILL (rule 517): for every man of theirs who died, the blows of ours that landed on him, the health and armour they took,
       his health and armour at the bell, and the arms that struck; the strongest (most health and armour) named.
   node tools/bohemia_eyes_seven_auto.js <outdir>     EYES_CREW=melee|mixed EYES_N=10 EYES_DOORS=... EYES_DAY=40 EYES_CPU=1
   ========================================================================== */
'use strict';
const K = require('./bohemia_eyes_stranger_kit.js');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const OUT = process.argv[2] || '/tmp/eyes_seven_auto';
const CREW = process.env.EYES_CREW || 'melee', N = +(process.env.EYES_N || 10), DAY = +(process.env.EYES_DAY || 40), CLOUT = +(process.env.EYES_CLOUT || 500);
const DOORS = (process.env.EYES_DOORS || 'band:patrol,card:scavenger_shakedown,band:crew,card:toll_crew,hunt:bounty_squad,band:caravan,card:patrols_collide').split(',');
const LEADER_KINDS = (() => { const o = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/ours.json'), 'utf8')).lessons; const L = o.value || o;
  return Object.keys(L.kinds).filter(k => (L.kinds[k] || []).indexOf('kill_him_first') >= 0); })();
/* MEASURED ON THE FIRST TRY: crew5's 'qatal_dagger' is the PISTOL man's arm in our table (hits_as pistol, the fight reads it ranged),
   so crew5 as it is is two pistols, two crossbows and one hammer. melee: every man a melee arm (two maces with shields, three
   two-handed hammers); mixed: three melee (a mace with a shield, two hammers) and two ranged (YOU's pistol and shield, DESI's crossbow) */
const ARMS = { melee: { YOU: ['winged_mace', 'heater_shield'], DESI: ['two_handed_hammer', null], RAUL: ['winged_mace', 'heater_shield'], TITO: ['two_handed_hammer', null], BOOKIE: ['two_handed_hammer', null] },
  mixed: { YOU: ['qatal_dagger', 'heater_shield'], DESI: ['heavy_crossbow', null], RAUL: ['winged_mace', 'heater_shield'], TITO: ['two_handed_hammer', null], BOOKIE: ['two_handed_hammer', null] } };
const company = () => { const c = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/eyes_every_door_12_01/crew5_L8_late.json'), 'utf8'));
  const A = ARMS[CREW] || {}; c.forEach(m => { const a = A[m.name]; if (a) { m.gear.main = a[0]; m.gear.off = a[1]; } });
  /* EYES_CROSSBAGS=1 (rule 530, Paolo 12/6: 'if my melee person has a gun in their bag, and my gun person has a melee in their bag,
     they shouldn't use it'): every melee man carries a pistol in his bag, every gunman a mace */
  if (process.env.EYES_CROSSBAGS) c.forEach(m => { const gun = /qatal_dagger|crossbow|handgonne|throwing/.test(m.gear.main); m.gear.bag = [gun ? 'winged_mace' : 'qatal_dagger', null]; });
  return c; };

/* in the fight frame from the first frame: where every man stands the first frame after the lineup, and the named and kept man per round */
const SAMPLER = () => { if (window.__EYES7) return; const E = window.__EYES7 = { snap: null, named: {}, live: {} };
  const f = function () { try { const S = FIGHT.S; if (S && S.units && S.units.length) {
      if (!E.snap && !S.deploy && S.round >= 1) E.snap = { idx: S.log.length, round: S.round, pos: S.units.map(u => [u.id, u.x, u.y]) };
      const r = S.round; E.named[r] = { keep: S.keep || null, focus: S.focus && S.focus.id || null };
      if (E.lastR !== undefined && r !== E.lastR) E.live[E.lastR] = S.units.filter(u => u.side === 'them' && FIGHT.onField(u) && u.morale !== 'Fleeing' && u.hp < u.hpMax).length;
      E.lastR = r; if (S.over) return; } } catch (e) { E.err = String(e).slice(0, 120); } requestAnimationFrame(f); }; requestAnimationFrame(f); };

/* at the bell (before the lineup's FIGHT): his men, theirs, and the leader picked the brain's own way */
const BELL = (LK) => { const F = FIGHT, S = F.S, T = F._t; const mine = S.units.filter(u => u.side === 'you' && !u.staff && !u.dog), them = S.units.filter(u => u.side === 'them');
  const thr = them.map(t => { let th = 0; try { th = T.threatOf(t); } catch (e) {} return { id: t.id, kind: t.kind, name: t.name, champion: !!t.champion, boss: !!t.boss, lead: !!(t.champion || t.boss || LK.indexOf(t.kind) >= 0), threat: +(+th).toFixed(2),
    hp: t.hpMax, arm: (t.armBMax || 0) + (t.armHMax || 0), weapon: t.weapon && t.weapon.id }; });
  const named = thr.filter(t => t.lead); const leader = named.length ? named.sort((a, b) => b.threat - a.threat)[0] : thr.slice().sort((a, b) => b.threat - a.threat)[0];
  return { round: S.round, deploy: !!S.deploy, mine: mine.map(u => ({ id: u.id, name: u.name, weapon: u.weapon && u.weapon.id, ranged: T.isRanged(u.weapon), hp: u.hp, hpMax: u.hpMax, arm: (u.armB || 0) + (u.armH || 0) })),
    them: thr, leader: leader ? Object.assign({ how: named.length ? 'champion or boss' : 'the strongest hitter (threatOf)' }, leader) : null,
    party: (typeof FIGHT_OPTS !== 'undefined' && FIGHT_OPTS.party && !Array.isArray(FIGHT_OPTS.party)) ? { faction: FIGHT_OPTS.party.faction, days: FIGHT_OPTS.party.days, skulls: FIGHT_OPTS.party.skulls } : null }; };

/* at the end: everything read from S.log */
const ANALYZE = (leadId) => { const F = FIGHT, S = F.S, T = F._t, L = S.log, E = window.__EYES7 || {};
  const U = {}; S.units.forEach(u => { U[u.id] = u; });
  const ours = id => U[id] && U[id].side === 'you' && !U[id].staff && !U[id].dog, theirs = id => U[id] && U[id].side === 'them';
  /* positions rewound: walk the log backwards undoing every step; a turn's snapshot is where every man stood when it began */
  const pos = {}; S.units.forEach(u => { pos[u.id] = [u.x, u.y]; });
  const at = {}; let check = null;
  for (let i = L.length - 1; i >= 0; i--) { const e = L[i]; if (e.t === 'step' && pos[e.id]) pos[e.id] = [e.fx, e.fy];
    if (e.t === 'turn') at[i] = JSON.parse(JSON.stringify(pos)); if (E.snap && i === E.snap.idx) check = JSON.parse(JSON.stringify(pos)); }
  if (E.snap && E.snap.idx >= L.length) check = JSON.parse(JSON.stringify(pos));
  let mismatch = null; if (E.snap && check) mismatch = E.snap.pos.filter(p => check[p[0]] && (check[p[0]][0] !== p[1] || check[p[0]][1] !== p[2])).length;
  /* forward: who is gone (dead, fled, down) and who is fleeing, and how much health each of theirs has lost, at every index */
  const gone = {}, flee = {}, lost = {}, armLost = {};
  const rounds = [], turns = [], kills = {}, onHim = {}, spread = {}, blows = { ours: 0, oursHit: 0, onLeader: 0 };
  let cur = null;
  const closeTurn = (endIdx) => { if (!cur) return; const v = U[cur.id]; if (!ours(cur.id) || !v || T.isRanged(v.weapon)) { cur = null; return; }
    const P = at[cur.i] || {}; const save = S.units.map(u => [u, u.x, u.y]);
    let inReach = []; try { S.units.forEach(u => { if (P[u.id]) { u.x = P[u.id][0]; u.y = P[u.id][1]; } });
      inReach = S.units.filter(t => theirs(t.id) && !cur.gone0[t.id] && !cur.flee0[t.id] && T.inRange(v, t)).map(t => t.id); } catch (e) { inReach = ['ERR ' + String(e).slice(0, 60)]; }
    save.forEach(s => { s[0].x = s[1]; s[0].y = s[2]; });
    const evs = L.slice(cur.i + 1, endIdx), walked = evs.some(e => e.t === 'step' && e.id === cur.id && !e.shoved);
    const struck = evs.filter(e => e.t === 'attack' && e.id === cur.id && !e.free && !e.sweep).map(e => e.to);
    const past = walked && inReach.length > 0 && struck.some(t => inReach.indexOf(t) < 0);
    const leadInReachNotStruck = leadId && inReach.indexOf(leadId) >= 0 && struck.length && struck.indexOf(leadId) < 0;
    turns.push({ id: cur.id, round: cur.round, inReach: inReach.length, walked, struck: struck.length, past, away: walked && inReach.length > 0, leadLetGo: !!leadInReachNotStruck,
      eg: past ? (v.name + ' r' + cur.round + ': in reach ' + inReach.map(id => U[id] && U[id].kind).join('/') + ', struck ' + struck.map(id => U[id] && U[id].kind).join('/')) : null });
    cur = null; };
  for (let i = 0; i < L.length; i++) { const e = L[i];
    if (e.t === 'turn') { closeTurn(i); cur = { id: e.id, i, round: e.round, gone0: Object.assign({}, gone), flee0: Object.assign({}, flee) }; }
    if (e.t === 'round') { closeTurn(i);
      const st = S.units.filter(u => theirs(u.id) && !gone[u.id]);
      rounds.push({ round: e.round, standing: st.filter(u => !flee[u.id]).length, hurt: st.filter(u => !flee[u.id] && (lost[u.id] || 0) > 0).length, touched: st.filter(u => !flee[u.id] && ((lost[u.id] || 0) > 0 || (armLost[u.id] || 0) > 0)).length,
        fleeing: st.filter(u => flee[u.id]).length, leaderStands: leadId ? !gone[leadId] : null, named: E.named ? E.named[e.round - 1] || null : null }); }
    if (e.t === 'attack' && ours(e.id) && theirs(e.to)) { blows.ours++; if (e.hit) { blows.oursHit++; const r = e.round; (spread[r] = spread[r] || {})[e.to] = 1; if (e.to === leadId) blows.onLeader++;
        const o = onHim[e.to] || (onHim[e.to] = { hits: 0, hp: 0, arm: 0, arms: {} }); o.hits++; o.hp += +e.hp || 0; o.arm += +e.armour || 0; o.arms[e.arm] = (o.arms[e.arm] || 0) + 1; } }
    if (e.t === 'attack' && theirs(e.to) && e.hit) { lost[e.to] = (lost[e.to] || 0) + (+e.hp || 0); armLost[e.to] = (armLost[e.to] || 0) + (+e.armour || 0); }
    if ((e.t === 'dead' || e.t === 'fled' || e.t === 'down') && U[e.id]) { if (!gone[e.id]) gone[e.id] = { i, round: e.round, how: e.t, by: e.by || null };
      if (e.t === 'dead' && theirs(e.id)) kills[e.id] = { round: e.round, by: e.by && U[e.by] ? (ours(e.by) ? 'ours' : U[e.by].side) : null }; }
    if (e.t === 'morale' && U[e.id]) { if (e.to === 'Fleeing') flee[e.id] = 1; else delete flee[e.id]; }
  }
  closeTurn(L.length);
  /* rule 530: every weapon swap of ours, its man, what came out and what went in, and whether a man of theirs stood in reach of the
     weapon he put away (melee: the next tile; a gun: rounds left in the pool) */
  const rangedName = {}; S.units.forEach(u => { [u.weapon].concat(u.bag || []).filter(Boolean).forEach(w => { try { rangedName[w.name] = !!T.isRanged(w); } catch (e) {} }); if (u.startWeapon) rangedName[u.startWeapon.name] = !!T.isRanged(u.startWeapon); });
  const swaps = L.filter(e => e.t === 'swap' && e.slot != null && ours(e.id)).map(e => ({ who: U[e.id].name, round: e.round, from: e.from, to: e.to, fromGun: rangedName[e.from], toGun: rangedName[e.to], slung: e.slung || null, strapped: e.strapped || null, shield: !!e.shield }));
  const dead = Object.keys(kills).map(id => { const u = U[id], o = onHim[id] || { hits: 0, hp: 0, arm: 0, arms: {} };
    return { kind: u.kind, name: u.name, champion: !!u.champion, hp: u.hpMax, arm: (u.armBMax || 0) + (u.armHMax || 0), hits: o.hits, tookHp: o.hp, tookArm: o.arm, arms: o.arms, round: kills[id].round, by: kills[id].by }; });
  const lr = leadId ? (gone[leadId] ? gone[leadId].round : null) : null;
  return { result: S.result || null, over: !!S.over, rounds: S.round, logLen: L.length, check: E.snap ? { idx: E.snap.idx, mismatch } : 'no live snapshot', liveHurt: E.live || null,
    perRound: rounds, spread: Object.keys(spread).map(r => [+r, Object.keys(spread[r]).length]), turns, blows,
    leader: leadId ? { id: leadId, kind: U[leadId] && U[leadId].kind, fellRound: lr, how: gone[leadId] ? gone[leadId].how : 'stood to the end', roundsStood: lr || S.round,
      letGoInReach: turns.filter(t => t.leadLetGo).length } : null,
    swaps, dead, oursLost: S.units.filter(u => ours(u.id)).map(u => ({ name: u.name, dead: !!u.dead, down: !!u.down, fled: !!u.fled, hp: u.hp, hpMax: u.hpMax })) }; };

(async () => {
  const k = await K.open({ out: OUT, page: process.env.EYES_PAGE === 'alpha' ? 'alpha' : 'demo', cpu: +(process.env.EYES_CPU || 1), world: process.env.EYES_WORLD || 'K7QM9X' });
  await k.ctx.addInitScript({ content: K.ENGAGE_ALWAYS });
  await k.ctx.addInitScript({ content: "try { localStorage.setItem('bohemia.fight.speed', '4'); } catch (e) {}" });
  const { page, log, wait, until, city, findText, tap } = k;
  const note = { crew: CREW, n: N, day: DAY, doors: DOORS, leaderKinds: LEADER_KINDS, fights: [] };
  const save = () => fs.writeFileSync(path.join(OUT, 'auto.json'), JSON.stringify(note, null, 1));
  const seed = async () => page.evaluate(([co, clout]) => { localStorage.setItem('bohemia.company.v1', JSON.stringify(co)); localStorage.removeItem('bohemia.company.line.v1'); localStorage.setItem('bohemia.hired.v1', '[]');
    localStorage.setItem('bohemia.renown.v1', JSON.stringify({ score: clout, keys: [], log: [] })); localStorage.setItem('bohemia.fight.speed', '4'); }, [company(), CLOUT]);
  const leaveAll = async () => { for (let i = 0; i < 12; i++) { const sp = k.spoils(); const f = await k.fightNow(); if (!sp && !f) break; const b = await findText('button', '^LEAVE$'); if (b) await tap(b); await wait(2500); }
    await until(async () => !(await k.fightNow()) && !k.spoils() && await city().evaluate(() => !LOOP.fighting).catch(() => false), 40000);
    try { if (await city().evaluate(() => !!LOOP.open)) { const b = await findText('button', '^LEAVE$'); if (b) await tap(b); await wait(2500); } } catch (e) {} };
  try {
    const d = await k.door(); note.door = d.times; if (!d.inGame) throw new Error('the door never reached the first town');
    await wait(3000); await seed();
    await city().evaluate((D) => { T.day = D; if (typeof DAY !== 'undefined' && DAY) DAY.day = D; }, DAY).catch(() => null);
    const lb = await findText('button', '^LEAVE$'); if (lb) await tap(lb); await until(async () => city().evaluate(() => !LOOP.open), 30000); await wait(2000);
    note.company = await city().evaluate(() => ({ strength: BohemiaJobKinds.strength(), men: BohemiaJobKinds.roster().men.map(m => m.name + ' L' + m.level) })).catch(e => 'THREW ' + e);
    log('the company', JSON.stringify(note.company).slice(0, 300), CREW);
    for (let i = 0; i < N; i++) {
      const door = DOORS[i % DOORS.length], [how, what] = door.split(':');
      await seed();
      for (const f of page.frames()) { if (!/BOHEMIA_FIGHT\.html/.test(f.url())) continue; await f.evaluate(() => { try { if (FIGHT.S) FIGHT.S.__eyesOld = 1; } catch (e) {} }).catch(() => {}); }
      await city().evaluate((D) => { T.day = D; if (typeof DAY !== 'undefined' && DAY) DAY.day = D; }, DAY).catch(() => null);
      const fired = await city().evaluate(K.FIRE_DOOR, [how, what]).catch(e => 'THREW ' + e);
      let ff = null; const t0 = Date.now();
      let card = null;
      while (Date.now() - t0 < 60000 && !ff) { const f = await k.fightNow(); if (f && await f.evaluate(() => typeof FIGHT !== 'undefined' && FIGHT.S && !FIGHT.S.__eyesOld && FIGHT.S.units && FIGHT.S.units.length > 0).catch(() => false)) { ff = f; break; }
        /* a road card that asks first (the shakedown, the toll): his finger on its fight */
        const rc = await city().evaluate(() => { const rc = document.getElementById('roadcard'); return rc && rc.offsetParent !== null ? rc.innerText.replace(/\s+/g, ' ').slice(0, 240) : null; }).catch(() => null);
        if (rc) { card = rc; const b = (await k.where(city(), '#roadcard button', 'FIGHT|ENGAGE|STAND|TAKE|ATTACK|NO')) || await k.where(city(), '#roadcard button'); if (b) { log('  the road card:', rc.slice(0, 160), '| tapped', b.t); await tap(b); } }
        await wait(900); }
      if (!ff) { log('FIGHT', i + 1, door, '| fired', JSON.stringify(fired), '| NO FIGHT CAME'); note.fights.push({ door, fired, fight: null }); save(); await leaveAll(); continue; }
      await ff.evaluate(SAMPLER).catch(() => null);
      await wait(1200);
      const bell = await ff.evaluate(BELL, LEADER_KINDS).catch(e => ({ err: String(e).slice(0, 200) }));
      const go = await findText('button,div', '^FIGHT$'); if (go) { await tap(go); await wait(1500); }
      const au = await k.where(page.mainFrame(), '[aria-label=auto]'); const on = await page.evaluate(() => { const b = document.querySelector('[aria-label=auto]'); return b ? b.classList.contains('on') : null; }).catch(() => null);
      let autoHow = 'already on';
      if (!on && au) { await tap(au); autoHow = 'his phone\'s AUTO tapped'; } else if (!au) { const a2 = await ff.$('#bauto'); const bb = a2 && await a2.boundingBox(); if (bb) { await tap({ x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 }); autoHow = 'the fight\'s AUTO tapped'; } else autoHow = 'NO AUTO FOUND'; }
      await wait(2000);
      const autoOn = await ff.evaluate(() => !!UI.auto).catch(() => null);
      if (!autoOn) { await ff.evaluate(() => { try { UI.auto = true; } catch (e) {} }).catch(() => null); autoHow += ' (did not take: UI.auto SEEDED)'; }
      const T0 = Date.now();
      const over = await until(async () => { const f = await k.fightNow(); if (!f) return 'closed'; return await f.evaluate(() => FIGHT.S.over ? (FIGHT.S.result || 'over') : null).catch(() => null); }, 300000);
      const secs = Math.round((Date.now() - T0) / 1000);
      const A = await ff.evaluate(ANALYZE, bell && bell.leader ? bell.leader.id : null).catch(e => ({ err: String(e).slice(0, 300) }));
      const row = { door, fired, card, autoHow, secs, over, bell, A };
      note.fights.push(row); save();
      const hr = (A.perRound || []).map(r => r.hurt), mean = hr.length ? (hr.reduce((a, b) => a + b, 0) / hr.length).toFixed(2) : null;
      log('FIGHT', i + 1, door, '|', (bell.them || []).length, 'of theirs vs', (bell.mine || []).length, '|', A.result, 'in', A.rounds, 'rounds,', secs, 's | hurt and standing a round', mean, JSON.stringify(hr),
        '| leader', JSON.stringify(A.leader), '| walked past', (A.turns || []).filter(t => t.past).length, 'of', (A.turns || []).length, 'melee turns | check', JSON.stringify(A.check), A.err || '');
      await leaveAll(); await wait(1500);
    }
  } catch (e) { log('STOPPED:', String(e.stack || e).slice(0, 400)); note.stopped = String(e).slice(0, 300); }
  /* the totals */
  const F = note.fights.filter(f => f.A && f.A.perRound), R = [].concat(...F.map(f => f.A.perRound));
  const T = [].concat(...F.map(f => f.A.turns || []));
  note.totals = { fights: F.length, won: F.filter(f => f.A.result === 'won').length, rounds: R.length, hurtStandingPerRound: R.length ? +(R.reduce((a, r) => a + r.hurt, 0) / R.length).toFixed(2) : null,
    touchedPerRound: R.length ? +(R.reduce((a, r) => a + r.touched, 0) / R.length).toFixed(2) : null,
    spreadPerRound: (() => { const s = [].concat(...F.map(f => f.A.spread || [])); return s.length ? +(s.reduce((a, x) => a + x[1], 0) / s.length).toFixed(2) : null; })(),
    meleeTurns: T.length, walkedPast: T.filter(t => t.past).length, walkedWithOneInReach: T.filter(t => t.away).length, leaderLetGoInReach: T.filter(t => t.leadLetGo).length,
    leaders: F.map(f => f.A.leader && { kind: f.A.leader.kind, how: f.bell.leader && f.bell.leader.how, fell: f.A.leader.fellRound, stood: f.A.leader.roundsStood, fightRounds: f.A.rounds }),
    oursDown: F.reduce((a, f) => a + (f.A.oursLost || []).filter(m => m.dead || m.down).length, 0), checksOff: F.filter(f => f.A.check && f.A.check.mismatch).length,
    pastEg: T.filter(t => t.eg).map(t => t.eg).slice(0, 8), errs: k.errs.length,
    swaps: (() => { const W = [].concat(...F.map(f => f.A.swaps || [])); return { all: W.length, meleeToGun: W.filter(w => w.fromGun === false && w.toGun === true).length, gunToMelee: W.filter(w => w.fromGun === true && w.toGun === false && !w.strapped).length, dryToMelee: W.filter(w => w.strapped).length, eg: W.slice(0, 6) }; })() };
  save(); log('TOTALS', JSON.stringify(note.totals));
  await k.finish();
})().catch(e => { console.error(e.stack || e.message); process.exit(1); });
