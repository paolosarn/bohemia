#!/usr/bin/env node
/* ============================================================================
   BESTIARY 6: FROM HIS SEAT (VAMILY rule 502(c), Paolo 11/30: 'I'm just getting a bunch of killers, racking them up, getting more
   and more, and then I'm still facing like one or two enemies, are you fucking insane?').
   The page he plays (the demo, or the alpha), booted through its front door by the one driver (tools/bohemia_drive_the_demo.js),
   his company swapped for a company of killers made the crew screen's own way (tools/bohemia_eyes_five_killers.js --company-out:
   kept as the crew screen keeps it, bohemia.company.v1) and the map's two clocks set to the day asked. Then, in the map's own
   frame, EVERY DOOR INTO A FIGHT is fired by its own code:
     road    roadContactFight(ev): a road crew that stops him (toll_crew; the shakedown's one man)
     hunt    huntSpawn(forced ev) then the crew walks up to him and mapContact() (bounty_squad; the crazed wanderer's one man)
     chase   he goes after a party on the map: PARTY_CHASE, standing beside it, mapContact() (the nearest parties, every agenda)
     raid    the crew at his place's gate: the raid door's own partyMath('roaming') at a seat
     job     a contract: the job door's partyMath('job') at one, two and three skulls (the place visits, the road events and the
             boss map's door use the same call)
   The map's one door (cityHandOver) is caught AFTER its first step, the roll (BohemiaJobDanger.rollInto: the fight's own setup deals
   the band, so the meet card and the board agree), and nothing goes further: the band caught is what the shell hands the fight
   (nfOpts copies party.band) and what the fight deals (bandOf: a rolled band as is). A door that says the band does not stand
   (it scatters, or it never came) is written as such. Each band met is then read by the game's own AUTO calculator against the
   company (BohemiaJobDanger.readParty/read: the chance he comes home with nobody down) and weighed by the wiki's XP per man.
   node tools/bohemia_bestiary_six_from_his_seat.js --out <dir> [--surface demo,alpha] [--companies a.json,b.json] [--days 20,50]
        [--odds 1] [--wait 150]
   Nothing in the game reads this; every number is the game as it is.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const D = require('./bohemia_drive_the_demo.js');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const OUT = arg('--out', '/tmp/bestiary6_seat');
const SURFACES = arg('--surface', 'demo').split(',');
const COMPANIES = arg('--companies', '').split(',').filter(Boolean);
const DAYS = arg('--days', '20,50').split(',').map(Number);
const ODDS = arg('--odds', '1') === '1', WAIT = +arg('--wait', 150);
const MET = +arg('--met', 40), METKINDS = arg('--metkinds', 'none'), SWEEP = +arg('--sweep', 40);
if (require.main === module) fs.mkdirSync(OUT, { recursive: true });
const LOG = path.join(OUT, 'run.log');
const log = (...a) => { const s = new Date().toISOString().slice(11, 19) + ' ' + a.join(' '); fs.appendFileSync(LOG, s + '\n'); console.log(s); };

/* the wiki's XP per man (the worth the enemy math itself grows by, slices/BOHEMIA_FIGHT.html xpOf), ours riding on their 'from' row */
const W = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/enemies.json'), 'utf8'));
const NE = JSON.parse(fs.readFileSync(path.join(ROOT, 'records/target/bb/bohemia_enemies.json'), 'utf8'));
const XP = {};
(W.rows || []).forEach(r => { const m = String(r.xp == null ? 0 : r.xp).match(/\d+(\.\d+)?/g); XP[r.id] = m ? Math.max.apply(null, m.map(Number)) : 0; });
(NE.rows || []).forEach(o => { if (XP[o.id] == null) XP[o.id] = XP[o.from] || 0; });
const worth = band => (band || []).reduce((t, k) => t + (XP[k] || 0), 0);

/* in the map's frame: the probe (the one door caught after its roll) and every door */
const PROBE = function () {
  if (!window.__SEAT_REAL) window.__SEAT_REAL = cityHandOver;
  window.cityHandOver = function (msg) {
    /* THE SWEEP'S SALT: the roll is keyed on the door's why and the count ('road:toll_crew' and 8 roll one die all day, only the
       district moving the weights), so forty cells on one key are one draw; each sweep cell salts the key so the forty are forty
       draws of the same weights his road draws from over a game. Never on a door's own measurement. */
    if (window.__SEAT_SALT && msg) msg.why = String(msg.why || '') + ':' + window.__SEAT_SALT;
    var asked = msg && msg.party ? msg.party.count : null;   /* the men the door asked for, before the roll thins a tougher faction */
    try { BohemiaJobDanger.rollInto(msg); } catch (e) {}
    var p = msg && msg.party;
    window.__SEAT_CAP = { why: msg && msg.why, label: msg && msg.label, roster: msg && msg.roster ? msg.roster.length : null,
      party: p ? { asked: asked, count: p.count, met: Array.isArray(p.band) ? p.band.length : null, faction: p.faction, days: p.days, over: p.over, band: Array.isArray(p.band) ? p.band.slice() : null, rolled: !!p.rolled,
        weaker: p.weaker != null ? p.weaker : null, line: p.line || null } : null,
      msg: JSON.parse(JSON.stringify({ type: msg.type, why: msg.why, label: msg.label, at: msg.at, party: msg.party })) };
    return true;
  };
  return true;
};
const DOORS = function (ctx) {
  var out = [], clear = function () { try { CITY_CONTACT_POSTED = false; } catch (e) {} try { HUNT = null; HUNT_FLEE = null; } catch (e) {} try { PARTY_CHASE = null; PARTY_SEL = null; } catch (e) {}
    try { for (var k in PARTY_FOUGHT) delete PARTY_FOUGHT[k]; } catch (e) {} try { for (var k2 in PARTY_SIZE) delete PARTY_SIZE[k2]; } catch (e) {} window.__SEAT_CAP = null; };
  var home = [city.x, city.y];
  var take = function (door, what, fn) {
    clear(); city.x = home[0]; city.y = home[1];
    var said = null, ret = null; try { ret = fn(); } catch (e) { said = 'THREW ' + String(e).slice(0, 120); }
    var c = window.__SEAT_CAP;
    out.push({ door: door, what: what, handed: !!c, ret: ret === undefined ? null : ret, said: said, cap: c, hunt: (function () { try { return HUNT ? { count: HUNT.count } : null; } catch (e) { return null; } })(),
      plate: window.__PARTY_PLATE ? { count: window.__PARTY_PLATE.count, skulls: window.__PARTY_PLATE.skulls } : null, scattered: window.__SCATTERED || null, heldOff: window.__HUNT_HELD_OFF || null });
    window.__SCATTERED = null; window.__HUNT_HELD_OFF = null; window.__PARTY_PLATE = null;
  };
  /* the road: a crew that stops him on it */
  [{ id: 'toll_crew', name: 'the toll crew', seq: 1 }, { id: 'scavenger_shakedown', name: 'a shakedown', seq: 2 }, { id: 'patrols_collide', name: 'two crews', seq: 3 }].forEach(function (ev) {
    take('road', ev.id, function () { return roadContactFight(ev); }); });
  /* the hunters: a forced road event is a crew coming for him on the map; it walks up and meets him (out on the road: the first cell
     of the sweep, no town's ground, where a hunter is never held off at a town's edge) */
  var N = om.n | 0, cells = [];
  for (var t = 0; t < 4000 && cells.length < Math.max(1, ctx.sweep); t++) { var gx = (t * 7919) % N, gy = Math.floor((t * 104729) / N) % N;
    try { if (!cityWalkable(gx, gy) || townGround(gx, gy) || townSafeAt(gx, gy)) continue; } catch (e) { continue; }
    if (cells.some(function (c) { return Math.abs(c[0] - gx) + Math.abs(c[1] - gy) < N / 12; })) continue; cells.push([gx, gy]); }
  [{ id: 'bounty_squad', name: 'Bounty squad', seq: 3, kind: 'forced' }, { id: 'crazed_wanderer', name: 'A crazed man', seq: 4, kind: 'forced' }].forEach(function (ev) {
    var save = home; if (cells[0]) home = cells[0];
    take('hunt', ev.id, function () { HUNT_T0 = performance.now() - 120000; var s = huntSpawn(ev); if (!HUNT) return 'no hunter: ' + s; HUNT.at = [city.x + 1, city.y]; return mapContact(); }); home = save; });
  /* the map's parties: he goes after the nearest of each agenda and stands beside it */
  var ps = []; try { ps = (partiesAll() || []).filter(function (p) { return p && p.at; }); } catch (e) {}
  ps.sort(function (a, b) { return (Math.abs(a.at.x - home[0]) + Math.abs(a.at.y - home[1])) - (Math.abs(b.at.x - home[0]) + Math.abs(b.at.y - home[1])); });
  var seen = {}, n = 0;
  ps.forEach(function (p) { var ag = p.agenda || '?'; if ((seen[ag] | 0) >= ctx.perAgenda || n >= ctx.chases) return; seen[ag] = (seen[ag] | 0) + 1; n++;
    take('chase', ag + ' ' + ((p.from && p.from.faction) || ''), function () { PARTY_CHASE = p.id; city.x = p.at.x | 0; city.y = p.at.y | 0; return mapContact(); }); });
  /* the crew at his place's gate: the raid door's own math at a seat */
  var seats = []; try { seats = turfSeats() || []; } catch (e) {}
  var seat = seats[0] || { x: home[0], y: home[1] };
  take('raid', 'at ' + (seat.faction || 'a seat'), function () { var party = partyMath('roaming', { x: seat.x, y: seat.y, comes: true }); var r = []; for (var k = 0; k < party.count; k++) r.push({ arch: 'human' });
    return cityHandOver({ type: 'BOHEMIA_CITY_ENCOUNTER', label: 'The raid', faction: null, draft: true, roster: r, party: party, street: true, why: 'raid:seat', at: { x: seat.x, y: seat.y, gx: seat.x, gy: seat.y } }); });
  /* a contract: the job door's own call (and the place visits', the road events', the boss map's) */
  [1, 2, 3].forEach(function (sk) { take('job', sk + ' skulls', function () { var party = partyMath('job', { skulls: sk }); var r = []; for (var k = 0; k < party.count; k++) r.push({ arch: 'human' });
    return cityHandOver({ type: 'BOHEMIA_CITY_ENCOUNTER', label: 'a job', faction: null, draft: true, roster: r, party: party, street: true, why: 'contract:seat' + sk, at: { gx: home[0], gy: home[1] } }); }); });
  /* THE ROAD ACROSS THE VALLEY: the same road crew at ctx.sweep cells spread over the map (no town's ground), so every district's
     faction and beast is met the way his road meets them */
  cells.slice(0, ctx.sweep).forEach(function (c, i) { var save = home; home = c; take('sweep', 'road at ' + c[0] + ',' + c[1], function () { window.__SEAT_SALT = 'sweep' + i; try { return roadContactFight({ id: 'toll_crew', name: 'the toll crew', seq: 100 + i }); } finally { window.__SEAT_SALT = null; } }); home = save; });
  city.x = home[0]; city.y = home[1]; clear();
  return out;
};

module.exports = { PROBE, DOORS, worth };
if (require.main === module) (async () => {
  const all = { at: new Date().toISOString(), surfaces: {} };
  for (const surf of SURFACES) {
    log('=== the', surf);
    const d = await D.open({ alpha: surf === 'alpha', fog: false });
    const fr = d.fr;
    await fr.evaluate(D.offTheTown).catch(() => null);
    /* the fight's own rules, read into the map's window (the roll needs them) */
    for (let i = 0; i < 120; i++) { const ok = await fr.evaluate(() => { try { if (!BohemiaJobDanger.ready()) BohemiaJobDanger.engine(); return BohemiaJobDanger.ready() && PARTY_MATH.loaded; } catch (e) { return false; } }).catch(() => false); if (ok) break; await d.page.waitForTimeout(1000); }
    await fr.evaluate(PROBE);
    const S = all.surfaces[surf] = [];
    for (const cf of COMPANIES) {
      const co = JSON.parse(fs.readFileSync(cf, 'utf8'));
      await d.page.evaluate((co) => { localStorage.setItem('bohemia.company.v1', JSON.stringify(co)); localStorage.removeItem('bohemia.company.line.v1'); localStorage.setItem('bohemia.hired.v1', '[]'); }, co);
      /* the fights he has fought (the road's factions open after the first) and the kinds he has met (none: every beast he never met walks
         his road road.until_met's times as often; all: none is pushed) */
      await d.page.evaluate(([met, mk]) => { localStorage.setItem('bohemia.fight.met.v1', String(met));
        localStorage.setItem('bohemia.fight.met_kinds.v1', JSON.stringify(mk === 'all' ? ['brigands', 'kids', 'machines', 'heavies', 'house', 'hired', 'takers', 'casino', 'old_order', 'watch', 'keepers', 'water', 'flock', 'bears', 'sloths', 'lions', 'coyotes', 'hogs', 'camels', 'bulls', 'sabres', 'prides', 'bison', 'horses', 'wolves', 'hyenas', 'dogs'] : [])); }, [MET, METKINDS]);
      for (const day of DAYS) {
        await fr.evaluate((D) => { T.day = D; if (typeof DAY !== 'undefined' && DAY) DAY.day = D; try { window.__COMPANY_STRENGTH = null; } catch (e) {} }, day);
        const st = await fr.evaluate(() => { try { var s = BohemiaJobKinds.strength(); return { strength: s.strength, counted: s.counted, crew: crewCount(), roaming: partyMath('roaming', { x: city.x, y: city.y }) }; } catch (e) { return { err: String(e) }; } });
        const doors = await fr.evaluate(DOORS, { perAgenda: 2, chases: 8, sweep: SWEEP });
        /* each band met, read by the game's own AUTO calculator against the company */
        if (ODDS) {
          const t0 = Date.now();
          while (Date.now() - t0 < WAIT * 1000) {
            const left = await fr.evaluate((doors) => { var n = 0; doors.forEach(function (x) { var m = x.cap && x.cap.msg; if (!m || !m.party || !m.party.band) return; var q = BohemiaJobDanger.readParty(m); var r = q ? BohemiaJobDanger.read(q) : null; if (!r || r.state !== 'read') n++; }); return n; }, doors);
            if (!left) break; await d.page.waitForTimeout(3000);
          }
          const odds = await fr.evaluate((doors) => doors.map(function (x) { var m = x.cap && x.cap.msg; if (!m || !m.party || !m.party.band) return null; var q = BohemiaJobDanger.readParty(m); var r = q ? BohemiaJobDanger.read(q) : null; return r && r.state === 'read' && typeof r.clean === 'number' ? Math.round(r.clean * 100) : null; }), doors);
          doors.forEach((x, i) => { x.clean = odds[i]; });
        }
        doors.forEach(x => { const b = x.cap && x.cap.party && x.cap.party.band; x.met = b ? b.length : 0; x.worth = worth(b); x.champ = b ? b.filter(k => /champion/.test(k)).length : 0; x.kinds = b ? b.filter((k, i, a) => a.indexOf(k) === i).slice(0, 5) : []; if (x.cap) delete x.cap.msg; });
        const row = { company: path.basename(cf), men: co.length, levels: co.map(m => m.level), day, met: MET, metKinds: METKINDS, strength: st, doors };
        S.push(row);
        log(surf, path.basename(cf), 'day', day, 'strength', st.strength, 'counted', st.counted, 'roaming here', st.roaming && st.roaming.count);
        /* the sweep in one line a door: how many men stood, by faction, and how many bands were one or two */
        const sw = doors.filter(x => x.door === 'sweep' && x.handed), byF = {};
        sw.forEach(x => { const f = x.cap.party.faction; (byF[f] = byF[f] || []).push(x.met); });
        row.sweep = { n: sw.length, oneOrTwo: sw.filter(x => x.met <= 2).length, three: sw.filter(x => x.met <= 3).length, mean: sw.length ? +(sw.reduce((t, x) => t + x.met, 0) / sw.length).toFixed(1) : null, byFaction: byF };
        log('    SWEEP the road across the valley:', sw.length, 'bands; one or two men', row.sweep.oneOrTwo, '; three or fewer', row.sweep.three, '; mean', row.sweep.mean, JSON.stringify(Object.keys(byF).map(f => f + ' ' + byF[f].join('/'))));
        doors.filter(x => x.door !== 'sweep').forEach(x => log('   ', (x.door + ' ' + x.what).padEnd(32), x.handed ? ('met ' + String(x.met).padStart(2) + ' (asked ' + (x.cap.party ? x.cap.party.asked : '-') + ', ' + (x.cap.party && x.cap.party.faction) + ')  worth ' + String(x.worth).padStart(4) + '  clean ' + (x.clean == null ? '?' : x.clean) + (x.champ ? '  champ ' + x.champ : '')) : ('NO FIGHT ' + JSON.stringify(x.ret) + ' ' + (x.said || '') + (x.scattered ? ' SCATTERED ' + JSON.stringify(x.scattered) : '') + (x.heldOff ? ' HELD OFF ' + JSON.stringify(x.heldOff) : ''))));
        fs.writeFileSync(path.join(OUT, 'seat.json'), JSON.stringify(all, null, 1));
      }
    }
    await d.close();
  }
  fs.writeFileSync(path.join(OUT, 'seat.json'), JSON.stringify(all, null, 1));
  log('written', path.join(OUT, 'seat.json'));
})().catch(e => { console.error(e.stack || e.message); process.exit(1); });
