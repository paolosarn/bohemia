#!/usr/bin/env node
/* ============================================================================
   THE WILD IS FULL OF BANDS GATE (WORLD THIRTY-ONE, 12/11/26; VAMILY rule 604 (a)-(e), 589(c), 536, 499(h)).
   PAOLO 12/11: 'I never just see enemies roaming in the wild, like ever, like raider groups or orc groups, undead groups, nomad,
   brigands. That's what I see in Battle Brothers, and I never see anything ever in our game.'
   Record: records/BOHEMIA_WORLD_THIRTY_ONE_THE_WILD_IS_FULL_OF_BANDS_12_11_26.md.

   THE FILES (no browser):
     F1 THE HOMES ARE THE CODE'S: the same code gives the same homes, another code others; every hostile kind in the data has its
        homes, as many as the table says; every home is walkable, clear of the towns and the places, apart from the rest; the
        valley's own camps and lairs are homes first; the engine has no clock and no dice of the page's
     F2 THE BANDS: a home never has more out than its slots; a band walks only walkable blocks and never past its roam; out half its
        time and the same way home; a band he beat is gone from that minute and its home sends the next only after the wait
     F3 THE DATA: every kind is a family of the roster in our own skin (never Battle Brothers' names on the map), its fight faction
        one the fight deals; every felt number in the one table (party_math.json wild), none typed in the map's file; the words
        draft, plain English, no em dash
     F4 THE HOOKS: the page loads both files, draws them in the parties' pass, moves them on the clock, meets them on his step,
        the sight is one circle (fogRadius from the table, mapSees across open ground), the finger reads their marks
   THE REAL PAGE (the demo, his phone, the stranger's fog):
     W1 THE WILD IS FULL: ten map days walked from town to town and out to the region's places (a seeded walk, every block): on
        open ground he has bands in his sight about as often as Battle Brothers shows them (mean at least 0.75, one or more on at
        least 40 in 100 blocks, two or more on at least 20 in 100, as many as 4 at once; measured 0.88 to 1.61, 45 to 60 and 24 to
        44 in 100 over four valleys), at least 7 of the 9 kinds seen
     P1 PLANTED: the old sight (WILD_SIGHT.on false: his own block on the open desert, 6 past the edge): the same first days show
        less than half as many on open ground
     W2 ONLY IN HIS SIGHT (rule 536): every band drawn this frame is in his sight, and the sight said no to some; a tap mark only
        for a band whose picture stood
     W3 A TAP READS IT, A SECOND GOES AFTER IT, THE MEETING IS THOSE MEN: the first tap names how many in Battle Brothers' words,
        what they are, what they are doing and the skulls; the second goes after it; beside it the meet card comes up with the band
        the map rolled, and ENGAGE stands exactly those men on the board
     W4 THEY SEE HIM: a band much bigger than his crew that sees him comes for him (its plate COMING FOR YOU) and steps toward him;
        a band under his line keeps clear and steps away
     W5 BEATEN: a band he beats is gone and its home is quiet a while; an organized band's cart stays on the road and one tap takes
        its batteries
   node gates/the_wild_is_full_of_bands_gate.js        WILD_FILES=1 the files only. About 6 minutes.
   ============================================================================ */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null ? '  [' + String(w).slice(0, 700) + ']' : '')); };
const done = () => { console.log('\nTHE WILD IS FULL OF BANDS: ' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); };
const rd = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const E = require(path.join(ROOT, 'engine/bohemia_wild_bands.js'));
const D = JSON.parse(rd('records/target/bb/wild_bands.json'));
const PM = JSON.parse(rd('records/target/bb/party_math.json')), M = PM.wild, V = M.value;
const JK = JSON.parse(rd('records/target/BOHEMIA_JOB_KINDS.json'));
const cheb = (ax, ay, bx, by) => Math.max(Math.abs(ax - bx), Math.abs(ay - by));

/* ---------------- F: the files ---------------- */
{
  /* a valley of our own: streets every sixth line, open desert at the rims, houses between; open land and hills out past it */
  const n = 96, walkable = (x, y) => { const inV = x >= 0 && y >= 0 && x < n && y < n; if (!inV) return !((x * 7 + y * 3) % 23 === 0); return x % 6 === 0 || y % 6 === 0 || x < 14 || x > 82 || y < 10; };
  const W = { n, ring: V.ring, walk: walkable,
    ground: (x, y) => { const inV = x >= 0 && y >= 0 && x < n && y < n; if (inV) { if (x % 6 === 0 || y % 6 === 0) return { k: 'road', d: (x % 12 === 0 ? 'freeway' : 'arterial'), g: 'freeway' }; if (x < 14 || x > 82 || y < 10) return { k: 'open', d: (x + y) % 9 === 0 ? 'wash' : 'desert', g: 'open_desert' }; return { k: 'city', d: 'suburb', g: 'suburb_block' }; }
      return { k: (x + y) % 5 === 0 ? 'rough' : 'open', d: null, g: (x + y) % 5 === 0 ? 'hills' : 'open_desert' }; },
    mins: (x, y) => 10.752, towns: [[30, 30], [50, 50], [70, 20], [40, 75], [88, 60]], places: [[120, 90], [-40, 40], [100, -20]], marks: [{ kind: 'camp', x: 5, y: 5, name: 'TARP TOWN' }, { kind: 'lair', x: 90, y: 90, name: 'THE NEST' }] };
  const H1 = E.homes(W, D, M, 'K7QM9X', { beastTable: JK.beasts_by_ground }), H2 = E.homes(W, D, M, 'K7QM9X', { beastTable: JK.beasts_by_ground }), H3 = E.homes(W, D, M, 'Q2ZZ41', { beastTable: JK.beasts_by_ground });
  const same = JSON.stringify(H1) === JSON.stringify(H2), other = JSON.stringify(H1.map(h => [h.x, h.y])) !== JSON.stringify(H3.map(h => [h.x, h.y]));
  const per = {}; H1.forEach(h => { per[h.kind] = (per[h.kind] | 0) + 1; });
  const allKinds = D.order.every(k => per[k] === V.homes[k]);
  const clear = H1.every(h => W.walk(h.x, h.y) && W.towns.every(t => cheb(t[0], t[1], h.x, h.y) >= V.from_towns) && W.places.every(t => cheb(t[0], t[1], h.x, h.y) >= V.from_places));
  const apart = H1.every((h, i) => H1.every((o, j) => i === j || cheb(h.x, h.y, o.x, o.y) >= V.apart));
  const marks = H1.some(h => h.name === 'TARP TOWN' && h.kind !== 'beasts' && h.mark) && H1.some(h => h.name === 'THE NEST' && h.kind === 'beasts' && h.mark);
  const beasts = H1.filter(h => h.kind === 'beasts').every(h => !!h.fac && D.beast_words[h.fac]);
  const src = rd('engine/bohemia_wild_bands.js'), pure = !/Math\.random|Date\.now|performance\.now|localStorage|window\.|document\./.test(src.replace(/\/\*[\s\S]*?\*\//g, ''));
  ok('F1 THE HOMES ARE THE CODE\'S: ' + H1.length + ' homes, the same twice (' + same + '), another code others (' + other + '); every kind as many as the table ' + JSON.stringify(per) + '; walkable and clear of towns and places (' + clear + '), apart (' + apart + '); the valley\'s camp and lair first (' + marks + '); every lair names its beasts (' + beasts + '); no clock, no page dice (' + pure + ')',
     same && other && allKinds && clear && apart && marks && beasts && pure);
  /* F2: ten days of every home's bands */
  const C = { M, dead: {}, t0: 1440, code: 'K7QM9X' };
  let maxOut = 0, leash = 0, unwalk = 0, mirror = 0, samples = 0, outN = 0;
  for (let t = 1440; t < 1440 * 11; t += 97) {
    const perHome = {};
    H1.forEach(h => { for (let s = 0; s < (V.slots[h.kind] || 1); s++) { const b = E.bandAt(h, s, t, C, null); if (!b) continue; outN++;
      perHome[h.id] = (perHome[h.id] | 0) + 1; b.path = E.path(b, W, M, D); const p = E.posAt(b, t);
      if (cheb(p.x, p.y, h.x, h.y) > V.roam[h.kind][1]) leash++; if (!W.walk(p.x, p.y)) unwalk++;
      const q = E.posAt(b, b.L + b.out * 0.25), r = E.posAt(b, b.L + b.out * 0.75); if (q.x !== r.x || q.y !== r.y) mirror++; samples++; } });
    Object.keys(perHome).forEach(k => { const h = H1.find(x => x.id === k); if (perHome[k] > (V.slots[h.kind] || 1)) maxOut++; });
  }
  /* a band he beat: gone from that minute, the next only after the wait */
  const h0 = H1.find(h => h.kind === 'brigands'), t1 = 1440 * 3, b1 = E.bandAt(h0, 0, t1, C, null) || E.bandAt(h0, 0, t1 + 600, C, null);
  let killOk = false, waitOk = false;
  if (b1) { const tk = Math.max(b1.L + 30, t1); const C2 = { M, dead: { [b1.id]: tk }, t0: 1440, code: 'K7QM9X' };
    const after = E.bandAt(h0, 0, tk + 1, C2, null); killOk = !after || after.id !== b1.id;
    const soon = E.bandAt(h0, 0, tk + V.after_loss_days * 1440 - 30, C2, null); waitOk = !soon; }
  ok('F2 THE BANDS: ' + Math.round(outN / ((1440 * 10) / 97)) + ' out at a time on average; never more than its slots (' + maxOut + ' over), never past its roam (' + leash + '), never on a block it cannot walk (' + unwalk + ') in ' + samples + ' looks; out and the same way home (a quarter in and a quarter from the end on the same block: ' + (samples - mirror) + ' of ' + samples + '); a beaten band is gone (' + killOk + ') and its home waits ' + V.after_loss_days + ' days (' + waitOk + ')',
     outN > 0 && maxOut === 0 && leash === 0 && unwalk === 0 && mirror === 0 && killOk && waitOk);
  /* F3 the data */
  const R = JSON.parse(rd('records/target/bb/roster.json')), fam = {}; R.families.forEach(f => { fam[f.family] = f; });
  const famOk = D.order.every(k => { const K = D.kinds[k], f = fam[K.family]; return f && (k === 'beasts' ? true : (f.in_the_fight || []).indexOf(K.fac) >= 0); });
  const BBNAMES = /\b(orc|orcs|goblin|goblins|undead|necromancer|brigand|brigands|nomad|nomads|barbarian|barbarians|zombie|wiederganger)\b/i;
  const shown = []; D.order.forEach(k => { const K = D.kinds[k]; shown.push(K.name, K.names, K.home, K.says); (K.home_names || []).forEach(x => shown.push(x)); });
  Object.keys(D.words).forEach(k => shown.push(D.words[k])); Object.keys(D.beast_words).forEach(k => { if (k.charAt(0) !== '_') shown.push(D.beast_words[k]); });
  const ourSkin = !shown.some(t => BBNAMES.test(String(t)));
  const plain = !shown.some(t => /—|–/.test(String(t))) && D.draft === true;
  const felt = ['homes', 'slots', 'out_days', 'rest_days', 'after_loss_days', 'roam', 'leg', 'pause_min', 'pace', 'size', 'ring', 'from_towns', 'from_places', 'apart', 'hunt', 'cart_from', 'cart_keep_h', 'cart_bats', 'sight'].every(k => V[k] != null) && M.ours === true && /604/.test(M.why);
  const glue = rd('slices/bohemia_wild_bands.js').replace(/\/\*[\s\S]*?\*\//g, '');
  const typed = /\b(slots|homes|roam|pace|size|out_days|rest_days|after_loss_days|from_s|quiet_h|hold_h|share)\b\s*[:=]\s*\d/.test(glue);
  ok('F3 THE DATA: every kind is a roster family in our own skin, its fight faction one the fight deals (' + famOk + '); nothing on the map says a Battle Brothers name (' + ourSkin + '); draft, no em dash (' + plain + '); every felt number in the one table (' + felt + '), none typed in the map\'s file (' + !typed + ')',
     famOk && ourSkin && plain && felt && !typed);
  /* F4 the hooks */
  const MAP = rd('slices/BOHEMIA_CITY_WORLD.html'), FIN = rd('slices/bohemia_map_finger.js');
  const loads = /<script src="\.\.\/engine\/bohemia_wild_bands\.js"><\/script>\s*<script src="bohemia_wild_bands\.js"><\/script>/.test(MAP);
  const drawn = /BohemiaEnvoys\.draw\(ox, oy\)[\s\S]{0,300}BohemiaWild\.draw\(ox, oy\)\) __partyMoving = true/.test(MAP);
  const clock = /partiesAdvance\(mins\); \}catch\(_e\)\{\}\s*try\{ if\(window\.BohemiaWild\) BohemiaWild\.tick\(mins\); \}/.test(MAP);
  const stepH = /BohemiaWild\.step\(walked\)\) return; \}catch\(_e\)\{\}[^\n]*\n  mapContact\(\);/.test(MAP);
  const sight = /var __oc = WILD_SIGHT\.on \? wildSightCircle\(\) : 0;/.test(MAP) && /sightAcrossOpen\(city\.x, city\.y, x, y\)\) return true;/.test(MAP) && /partyV\('wild'\), __wo = __ws && __ws\.sight && \+__ws\.sight\.open/.test(MAP);
  const finger = /root\.BohemiaWild; if \(WBm && WBm\.hits\)/.test(FIN);
  ok('F4 THE HOOKS: both files load (' + loads + '), drawn in the parties\' pass (' + drawn + '), on the clock (' + clock + '), met on his step (' + stepH + '), one circle from the table across open ground (' + sight + '), the finger reads them (' + finger + ')',
     loads && drawn && clock && stepH && sight && finger);
}
if (process.env.WILD_FILES) done();

/* ---------------- THE REAL PAGE ---------------- */
const drive = require(path.join(ROOT, 'tools/bohemia_drive_the_demo.js'));
/* the walk: a seeded tour from town to town and out to the region's places, a block at a time, the map's own clock; every block
   counts the bands in his sight (what the map would draw: in sight, not at home in its camp) */
const WALK = (fr, o) => fr.evaluate((o) => {
  if (o.off) WILD_SIGHT.on = false;
  FOG.all = true; HUNT_T0 = performance.now() - 120000;
  var bs = ctBases(), towns = Object.keys(bs).filter(function (k) { return k !== 'Custom'; }).map(function (k) { return [bs[k].x | 0, bs[k].y | 0]; });
  var places = (BOH_REGION.places || []).map(function (p) { return [p.x | 0, p.y | 0]; }).filter(function (p) { return Math.max(-p[0], -p[1], p[0] - om.n + 1, p[1] - om.n + 1) <= 45; });
  var dests = towns.concat(places), R = BohemiaWildBands.rng(o.seed), t0 = DAY.day * 1440 + DAY.min, endT = t0 + o.days * 1440;
  var S = [], kinds = {}, legs = 0, perDay = [];
  while (DAY.day * 1440 + DAY.min < endT && legs < 500) {
    var dst = dests[Math.floor(R() * dests.length)], door = null; legs++;
    try { door = cityWalkable(dst[0], dst[1]) ? dst : townDoor(dst[0], dst[1]); } catch (e) {} if (!door) continue;
    var p = cityRoute(city.x, city.y, door[0], door[1]); if (!p || p.length < 2) continue;
    for (var i = 1; i < p.length && DAY.day * 1440 + DAY.min < endT; i++) {
      city.x = p[i][0]; city.y = p[i][1];
      advance(cityStepMins(city.x, city.y));
      try { BohemiaWild.step(true); } catch (e) {}
      try { CITY_CONTACT_POSTED = false; if (MEET.up) { var el = MEET.up.el; window.__MEET_LAST = { go: false, why: MEET.up.msg && MEET.up.msg.why }; MEET.up = null; try { el.remove(); } catch (e) {} } } catch (e) {}
      try { LOOP.fighting = null; } catch (e) {}
      var L = BohemiaWild.list(), n = 0;
      L.forEach(function (b) { if (BohemiaWild.heSees(b) && !(b.at.x === b.home.x && b.at.y === b.home.y && !b.at.moving)) { n++; kinds[b.kind] = (kinds[b.kind] | 0) + 1; } });
      var inV = city.x >= 0 && city.y >= 0 && city.x < om.n && city.y < om.n, open = !inV || sightAtOpen(city.x, city.y);
      var dd = Math.floor((DAY.day * 1440 + DAY.min - t0) / 1440);
      S.push({ n: n, open: open, d: dd });
    }
  }
  WILD_SIGHT.on = true; FOG.all = false;
  var f = function (A) { return { n: A.length, mean: +(A.reduce(function (a, b) { return a + b; }, 0) / Math.max(1, A.length)).toFixed(2), one: +(A.filter(function (x) { return x >= 1; }).length / Math.max(1, A.length)).toFixed(2), two: +(A.filter(function (x) { return x >= 2; }).length / Math.max(1, A.length)).toFixed(2), most: Math.max.apply(null, A.concat([0])) }; };
  var open = S.filter(function (s) { return s.open; }), first = function (A, d) { return A.filter(function (s) { return s.d < d; }).map(function (s) { return s.n; }); };
  return { blocks: S.length, legs: legs, open: f(open.map(function (s) { return s.n; })), streets: f(S.filter(function (s) { return !s.open; }).map(function (s) { return s.n; })), all: f(S.map(function (s) { return s.n; })),
    firstOpen: f(first(open, o.firstDays)), kinds: kinds, contacts: BohemiaWild.contacts };
}, o);

(async () => {
  let d; const errs = [];
  try { d = await drive.open({ fog: true }); }
  catch (e) { ok('the demo boots [' + String(e.message).slice(0, 120) + ']', false); return done(); }
  const fr = d.fr, page = d.page; page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  try {
    await fr.waitForFunction(() => window.BohemiaWild && BohemiaWild.ensure && BohemiaWild.ensure() && typeof partyMath === 'function' && window.PARTY_MATH && PARTY_MATH.loaded, null, { timeout: 300000 });
    await fr.evaluate(() => { try { loopClose(); } catch (e) {} });
    const st0 = await fr.evaluate(() => BohemiaWild.status());
    /* W1 the walk, then P1 the planted old sight over the same first days, from the same start */
    const start = await fr.evaluate(() => ({ x: city.x, y: city.y, day: DAY.day, min: DAY.min }));
    const w1 = await WALK(fr, { seed: 1234, days: 10, firstDays: 4 });
    await fr.evaluate((s) => { city.x = s.x; city.y = s.y; DAY.day = s.day; DAY.min = s.min; daySync(); BohemiaWild.react = {}; BohemiaWild.quiet = 0; BohemiaWild.met = {}; }, start);
    const p1 = await WALK(fr, { seed: 1234, days: 4, firstDays: 4, off: true });
    const kinds = Object.keys(w1.kinds);
    ok('W1 THE WILD IS FULL: ' + st0.homes + ' homes of ' + Object.keys(st0.homeKinds).length + ' kinds, ' + st0.out + ' bands out; ten map days, ' + w1.blocks + ' blocks: on open ground ' + JSON.stringify(w1.open) + ' (in the streets ' + JSON.stringify(w1.streets) + '); ' + kinds.length + ' kinds seen ' + JSON.stringify(w1.kinds) + '; ' + w1.contacts + ' meetings',
       w1.open.n >= 200 && w1.open.mean >= 0.75 && w1.open.one >= 0.4 && w1.open.two >= 0.2 && w1.open.most >= 4 && kinds.length >= 7);
    ok('P1 PLANTED, THE OLD SIGHT: the first four days on open ground ' + JSON.stringify(p1.firstOpen) + ' against ' + JSON.stringify(w1.firstOpen) + ' with the one circle',
       p1.firstOpen.n > 50 && w1.firstOpen.mean > 0 && p1.firstOpen.mean <= w1.firstOpen.mean * 0.5);
    /* W2: stand on the busiest open block, draw, read what the frame drew */
    const CLEAR = () => fr.evaluate(() => { try { loopClose(); } catch (e) {} try { LOOP.fighting = null; } catch (e) {} try { CITY_CONTACT_POSTED = false; } catch (e) {} try { if (MEET.up) { MEET.up.el.remove(); MEET.up = null; } } catch (e) {} try { travelStop(); } catch (e) {} });
    await CLEAR();
    /* RE-AIMED 12/13 (ASSETS ONE, rule 634(d), screen law 15): a band now waits, invisible, until all its men are in and appears once as
       itself (never the 10/19 test men that were always loaded first); so he stands on the block, the frame asks for their men, and
       the leg reads the frame once they have landed (the same block: no clock moves in between) */
    const W2F = () => fr.evaluate(() => {
      var L = BohemiaWild.list(), N = om.n, best = null, kx = city.x, ky = city.y;
      for (var y = -24; y < N + 24; y += 2) for (var x = -24; x < N + 24; x += 2) { if (!cityWalkable(x, y)) continue; var inV = x >= 0 && y >= 0 && x < N && y < N; if (inV && !sightAtOpen(x, y)) continue;
        city.x = x; city.y = y; var n = 0; L.forEach(function (b) { if (BohemiaWild.heSees(b) && !(b.at.x === b.home.x && b.at.y === b.home.y)) n++; }); if (!best || n > best.n) best = { x: x, y: y, n: n }; }
      city.x = best.x; city.y = best.y; try { __G.x = best.x; __G.y = best.y; } catch (e) {}
      FOG.all = true; var calls = 0, d0 = BohemiaWild.draw; BohemiaWild.draw = function (ox, oy) { calls++; return d0(ox, oy); }; try { render(); } catch (e) {} BohemiaWild.draw = d0;
      var dr = BohemiaWild.status().drew || {}, liv = (MAP_DREW.living && MAP_DREW.living.wild) || { shown: 0, hid: 0, at: [] };
      var bad = liv.at.filter(function (a) { return !mapSees(a[0], a[1]); }).length;
      return { at: best, drew: dr, shown: liv.shown, hid: liv.hid, bad: bad, hits: BohemiaWild.hits.length, calls: calls, err: BohemiaWild.err };
    });
    await W2F();
    await fr.waitForFunction(() => { try { render(); } catch (e) {} return BohemiaWild.hits.length >= 2; }, null, { timeout: 45000, polling: 1000 }).catch(() => null);
    const w2 = await W2F();
    ok('W2 ONLY IN HIS SIGHT: at the busiest open block ' + JSON.stringify(w2.at) + ' the frame drew ' + w2.shown + ' bands, every one in his sight (' + w2.bad + ' outside), and kept ' + w2.hid + ' out of it; ' + w2.hits + ' to tap',
       w2.calls >= 1 && w2.shown >= 2 && w2.bad === 0 && w2.hid > 0 && w2.hits >= 2 && w2.hits <= w2.shown, 'drawn ' + w2.calls + ' times; a band whose picture is still loading is in sight and not yet a mark' + (w2.err ? ', ' + w2.err : ''));
    /* W3: a tap reads it, a second goes after it; beside it, the card and the fight */
    await fr.evaluate(() => { try { if (window.BohemiaJobDanger && BohemiaJobDanger.engine) BohemiaJobDanger.engine(); } catch (e) {} });
    await fr.waitForFunction(() => window.BohemiaJobDanger && BohemiaJobDanger.ready && BohemiaJobDanger.ready(), null, { timeout: 120000 }).catch(() => null);
    await CLEAR();
    const w3 = await fr.evaluate(() => {
      try { render(); } catch (e) {}
      var h = BohemiaWild.hits.filter(function (q) { return q.b.kind !== 'beasts'; })[0] || BohemiaWild.hits[0]; if (!h) return { none: true };
      var mid = function (bx) { return [bx.x + bx.w / 2, bx.y + bx.h / 2]; }, m = mid(h.box);
      var t1 = BohemiaWild.tap(m[0], m[1]), look = window.__WILD_LOOK || null;
      try { render(); } catch (e) {}
      var plate = null; BohemiaWild.hits.forEach(function (q) { if (q.id === h.id && q.plate) plate = q.plate; });
      var keep = { x: city.x, y: city.y };
      var t2 = BohemiaWild.tap(m[0], m[1]), chase = BohemiaWild.chase || (window.__WILD_MET && window.__WILD_MET.id) || null;
      try { travelStop(); } catch (e) {}
      /* walk him beside it: the card */
      var b = BohemiaWild.byId(h.id); if (!b) return { gone: true, look: look };
      BohemiaWild.react = {}; BohemiaWild.chase = b.id; city.x = b.at.x + (cityWalkable(b.at.x + 1, b.at.y) ? 1 : 0); city.y = b.at.y + (cityWalkable(b.at.x + 1, b.at.y) ? 0 : 1);
      CITY_CONTACT_POSTED = false; try { MEET.up = null; } catch (e) {}
      var stepped = BohemiaWild.step(true), up = MEET.up, msg = up && up.msg;
      return { look: look, plate: !!plate, t1: t1, t2: t2, chase: chase, stepped: stepped, card: !!up, band: msg && msg.party && msg.party.band, faction: msg && msg.party && msg.party.faction, why: msg && msg.why, kind: b.kind, rolled: BohemiaWild.rolls[b.id] ? BohemiaWild.rolls[b.id].band : null };
    });
    let fightBand = null;
    if (w3 && w3.card) {
      await fr.evaluate(() => { var bt = document.querySelector('#meetcard [data-meet="go"]'); if (bt) bt.click(); });
      const t0 = Date.now();
      while (Date.now() - t0 < 120000 && !fightBand) {
        const h = await page.$('#fightFrame'); const c = h && await h.contentFrame();
        if (c) fightBand = await c.evaluate(() => (typeof FIGHT !== 'undefined' && FIGHT.S && FIGHT.S.units && FIGHT.S.units.length) ? FIGHT.S.units.filter(u => u.side === 'them').map(u => u.kind) : null).catch(() => null);
        if (!fightBand) await page.waitForTimeout(500);
      }
    }
    const sorted = (a) => (a || []).slice().sort().join(',');
    const lk = w3 && w3.look;
    ok('W3 A TAP READS IT (' + (lk ? lk.word + ' ' + lk.what + ' · ' + lk.doing + ', ' + lk.skulls + ' skulls, out of ' + lk.home : 'nothing') + ', its plate ' + (w3 && w3.plate) + '), A SECOND GOES AFTER IT (' + (w3 && w3.chase) + '); beside it the card (' + (w3 && w3.card) + ') with the band the map rolled (' + sorted(w3 && w3.band) + '), and ENGAGE stands exactly those men (' + sorted(fightBand) + ')',
       !!lk && !!lk.word && !!lk.what && lk.skulls >= 1 && w3.plate && w3.t1 && w3.t2 && !!w3.chase && w3.card && !!w3.band && w3.band.length > 0 && sorted(w3.band) === sorted(w3.rolled) && sorted(fightBand) === sorted(w3.band));
    /* back to the map: the fight is put away the shell's own way */
    await page.evaluate(() => { try { if (typeof nfHome === 'function') nfHome(); } catch (e) {} }).catch(() => null);
    await page.waitForTimeout(1500);
    await fr.evaluate(() => { try { LOOP.fighting = null; } catch (e) {} try { CITY_CONTACT_POSTED = false; } catch (e) {} try { if (MEET.up) { MEET.up.el.remove(); MEET.up = null; } } catch (e) {} });
    /* W4 they see him: one band made big (it comes), one made small (it keeps clear) */
    const w4 = await fr.evaluate(() => {
      HUNT_T0 = performance.now() - 120000; BohemiaWild.quiet = 0; BohemiaWild.react = {}; BohemiaWild.chase = null;
      /* the busiest open block again (the fight left him wherever it was) */
      var LL = BohemiaWild.list(), N = om.n, best = null;
      for (var yy = -24; yy < N + 24; yy += 2) for (var xx = -24; xx < N + 24; xx += 2) { if (!cityWalkable(xx, yy) || townGround(xx, yy)) continue; var inV = xx >= 0 && yy >= 0 && xx < N && yy < N; if (inV && !sightAtOpen(xx, yy)) continue;
        city.x = xx; city.y = yy; var nn = 0; LL.forEach(function (b) { if (BohemiaWild.heSees(b) && !(b.at.x === b.home.x && b.at.y === b.home.y)) nn++; }); if (!best || nn > best.n) best = { x: xx, y: yy, n: nn }; }
      city.x = best.x; city.y = best.y;
      var me = { x: city.x, y: city.y }, L = BohemiaWild.list().filter(function (b) { return BohemiaWild.heSees(b) && Math.max(Math.abs(b.at.x - me.x), Math.abs(b.at.y - me.y)) >= 2; });
      var share = partyV('wild').hunt.share; partyV('wild').hunt.share = 1;   /* every band a hunter for the look (put back) */
      var big = L[0], small = L[1]; if (!big || !small) { partyV('wild').hunt.share = share; return { none: L.length }; }
      BohemiaWild.sizes[big.id] = { n: 24, pm: BohemiaWild.sizeOf(big).pm }; delete BohemiaWild.rolls[big.id];
      BohemiaWild.sizes[small.id] = { n: 1, pm: BohemiaWild.sizeOf(small).pm }; delete BohemiaWild.rolls[small.id];
      var d0b = Math.max(Math.abs(big.at.x - me.x), Math.abs(big.at.y - me.y)), d0s = Math.max(Math.abs(small.at.x - me.x), Math.abs(small.at.y - me.y));
      LOOP.fighting = null; CITY_CONTACT_POSTED = false; try { if (MEET.up) { MEET.up.el.remove(); MEET.up = null; } } catch (e) {}
      MEET.on = false;   /* no card for the look: the clock runs */
      var cf = window.cityHandOver; window.cityHandOver = function () { return false; };
      BohemiaWild.tick(60); BohemiaWild.tick(60);
      window.cityHandOver = cf; MEET.on = true; partyV('wild').hunt.share = share;
      var rb = BohemiaWild.react[big.id], rs = BohemiaWild.react[small.id], b2 = BohemiaWild.byId(big.id), s2 = BohemiaWild.byId(small.id);
      var d1b = b2 ? Math.max(Math.abs(b2.at.x - me.x), Math.abs(b2.at.y - me.y)) : null, d1s = s2 ? Math.max(Math.abs(s2.at.x - me.x), Math.abs(s2.at.y - me.y)) : null;
      var doing = b2 ? BohemiaWild.doingOf(b2) : null;
      return { big: { mode: rb && rb.mode, d0: d0b, d1: d1b, doing: doing }, small: { mode: rs && rs.mode, d0: d0s, d1: d1s } };
    });
    const WDS = D.words;
    ok('W4 THEY SEE HIM: a band of 24 that sees him comes (' + JSON.stringify(w4.big) + '), one of 1 keeps clear (' + JSON.stringify(w4.small) + ')' + (w4.none != null ? ' [only ' + w4.none + ' in sight]' : ''),
       w4.big && w4.big.mode === 'hunt' && w4.big.doing === WDS.doing_hunt && (w4.big.d1 < w4.big.d0 || w4.big.d1 <= 1) && w4.small && w4.small.mode === 'flee' && (w4.small.d1 > w4.small.d0 || w4.small.d0 >= 30));
    /* W5 beaten: an organized band's fight won; the cart on the road, one tap takes it */
    const w5 = await fr.evaluate(() => {
      BohemiaWild.react = {}; var L = BohemiaWild.list(), b = null;
      for (var i = 0; i < L.length && !b; i++) { var k = L[i].kind; if (['brigands', 'water', 'heavies'].indexOf(k) >= 0) b = L[i]; }
      if (!b) return { none: true };
      BohemiaWild.sizes[b.id] = { n: 6, pm: BohemiaWild.sizeOf(b).pm }; delete BohemiaWild.rolls[b.id];
      var id = b.id, home = b.home, slot = b.slot;
      window.FIGHT_STAMP = 'wild:' + id + '@' + Date.now();
      window.postMessage({ type: 'BOHEMIA_CITY_COMBAT_END', outcome: { victory: true, result: 'win' } }, '*');
      return { id: id, home: home.id, slot: slot, x: b.at.x, y: b.at.y };
    });
    await page.waitForTimeout(800);
    const w5b = await fr.evaluate((o) => {
      var still = BohemiaWild.list().filter(function (q) { return q.id === o.id; }).length, dead = BohemiaWild.dead[o.id] != null;
      var C = { M: partyV('wild'), dead: BohemiaWild.dead, t0: 1440, code: String((typeof WORLD_SEED !== 'undefined' && WORLD_SEED) ? WORLD_SEED : om.seed) };
      var h = BohemiaWild.homes.filter(function (q) { return q.id === o.home; })[0], now0 = DAY.day * 1440 + DAY.min;
      var soon = BohemiaWildBands.bandAt(h, o.slot, now0 + partyV('wild').after_loss_days * 1440 - 60, C, null);
      var cart = BohemiaWild.carts.filter(function (c) { return c.id === 'cart:' + o.id; })[0], bats0 = loopBats();
      city.x = o.x; city.y = o.y; var took = cart ? BohemiaWild.takeCart(cart) : false, bats1 = loopBats();
      var saved = null; try { saved = JSON.parse(localStorage.getItem('bohemia.wild.v1')); } catch (e) {}
      return { still: still, dead: dead, quiet: !soon || soon.id.split('/')[1] !== String(o.slot), cart: !!cart, bats: bats1 - bats0, took: took, kept: !!(saved && saved.dead && saved.dead[o.id] != null) };
    }, w5);
    ok('W5 BEATEN: the band is gone (' + (w5b.still === 0) + ', kept with the game ' + w5b.kept + '), its slot quiet a while (' + w5b.quiet + '); its cart on the road (' + w5b.cart + '), one tap took ' + w5b.bats + ' batteries (' + w5b.took + ')',
       w5b.still === 0 && w5b.dead && w5b.kept && w5b.quiet && w5b.cart && w5b.took && w5b.bats > 0);
  } catch (e) { ok('the run [' + String(e && e.message || e).slice(0, 300) + ']', false); }
  ok('W6 nothing threw (' + errs.length + ')', errs.length === 0, errs.slice(0, 3).join(' | '));
  try { await d.close(); } catch (e) {}
  done();
})();
