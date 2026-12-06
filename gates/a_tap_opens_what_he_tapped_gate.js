#!/usr/bin/env node
/* A TAP OPENS WHAT HE TAPPED (FIXES TEN, 12/6/26; VAMILY rule 533 (a) (b) (c) (e), 534 (a), 495 (a) (b)).
   PAOLO 12/6: 'the Mob Museum, the pot and the kitchen and an animal shelter are too close to each other, so when I'm trying to click
   on the pot people or the animal shelter or the kitchen, it registers my click to enter the not-customized settlement of the Mob
   Museum, it's so creepy'. EYES SIX: a finger on the raft opened the town under it. Same root.
   slices/bohemia_map_finger.js is the one answer to 'what is the finger on': every drawn thing is a mark, the nearest mark under the
   finger wins, a strip asks when two are too close to tell; a walk remembers what it was aimed at and opens nothing it ends beside;
   the placers keep a thumb between places (engine/bohemia_overmap.js restampRealPlaces, bohemia_his_map.js crowded).
     STATIC
     S1 THE NUMBERS: records/target/bb/map_finger.json is the module's DEF (a thumb 44, a tie 12, the play zoom a block 18 px: the zoom the game opens on)
     S2 ONE ANSWER: the map's tap and its held finger ask the module (mapTapWhat, mapTapWhich), the page keeps no second order of its
        own; the bare ground's tap walks through it; the arrival's one-block reach is only for a walk nothing aimed
     S3 THE PLACER, IN NODE: with apart, no two real places of a restamped valley are within a thumb; without it (the old rule) some
        are (the test bites), on 12 valleys
     ON THE PAGE (the demo, a stranger's game, upright and sideways)
     P1 THE PLACES STAND APART: every two real places, and every place and town seat, a thumb apart at the play zoom; three bosses
        placed by the map's own placer stand a thumb from all of them
     P2 EVERY PLACE, TAPPED, with a real finger, at a block 24, 36 and 48 px, on its picture's middle and its name's middle: the walk
        sets out for that place, or the strip asks with it among the choices; never another thing
     P3 HIS PILE, PLANTED: THE POT found on the block beside THE MOB MUSEUM (the old placer's spot): a finger on THE POT walks to THE
        POT; arriving at his door opens nothing (with no aim, the old reach, the museum opens: the test bites); the old order of the
        page (plates first, then buildings, then the rest) sends the same fingers to the wrong place
     P4 THE STRIP: a finger between two marks too close to tell asks, each choice with its picture (not blank) and its name; a real
        tap on a choice sets out for it; a tap anywhere else closes it and goes nowhere
     P5 nothing threw
   Run: node gates/a_tap_opens_what_he_tapped_gate.js [static|up|side]   About 4 minutes. */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, w) => { if (c) pass++; else fail++; console.log((c ? '  ok   ' : '  FAIL ') + n + (w != null && w !== '' ? '  [' + String(w).slice(0, 600) + ']' : '')); };
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

function statics() {
  console.log('\n-- static --');
  const J = JSON.parse(rd('records/target/bb/map_finger.json')), M = rd('slices/bohemia_map_finger.js');
  const m = M.match(/var DEF = (\{[^}]*\});/), DEF = m ? Function('return ' + m[1])() : null;
  const same = !!DEF && Object.keys(DEF).every(k => J[k] === DEF[k]);
  ok('S1 the numbers: the file is the module\'s DEF (' + (DEF ? Object.keys(DEF).map(k => k + ' ' + DEF[k]).join(', ') : 'none') + ')', same && J.thumb_css === 44 && J.tie_css > 0 && J.play_tw_css >= 18 && J.draft === true);
  const P = rd('slices/BOHEMIA_CITY_WORLD.html');
  const what = /function mapTapWhat\(sx, sy\)\{\n  if\(typeof LOOK !== 'undefined' && LOOK\.on\) return false;\n  return BohemiaMapFinger\.tap\(sx, sy\);\n\}/.test(P);
  const which = /function mapTapWhich\(sx, sy\)\{ return BohemiaMapFinger\.which\(sx, sy\); \}/.test(P);
  const tag = /<script src="bohemia_map_finger\.js"><\/script>/.test(P);
  const ground = /BohemiaMapFinger\.walk\(CB\._tapStart\.x,CB\._tapStart\.y\)/.test(P) && !/else \{ travelTo\(CB\._tapStart\.x,CB\._tapStart\.y\); \}/.test(P);
  const arrive = /\|\| \(aim \? null : loopTownAt\(x, y, 1\)\)/.test(P) && /TRAVEL=\{[^}]*aim:aim \};/.test(P) && /loopArrived\(to, town, aim\)/.test(P);
  const noOld = !/for\(i = MAP_TOWN_HIT\.length - 1; i >= 0; i--\)\{ t = MAP_TOWN_HIT\[i\]; if\(mapIn\(t\.plate/.test(P);
  ok('S2 one answer: the tap (' + what + ') and the held finger (' + which + ') ask the module, loaded (' + tag + '); the ground walks through it (' + ground + '); the arrival\'s reach only for a walk nothing aimed (' + arrive + '); the old order gone (' + noOld + ')',
     what && which && tag && ground && arrive && noOld);
  /* S3: the placer in node, 12 valleys, with the page's own keep-out ignored (no towns): only the places' own spacing is asked */
  global.window = global;
  const OM = require(path.join(ROOT, 'engine', 'bohemia_overmap.js'));
  const MFsrc = M; const sandbox = {}; Function('window', MFsrc)(sandbox); const MF = sandbox.BohemiaMapFinger;
  let tightOld = 0, tightNew = 0, lost = 0, valleys = 0;
  for (let s = 1; s <= 12; s++) {
    const om = (OM.buildOvermap || OM.generate || OM.build)(1000 + s * 7919); if (!om || !om.layout) continue; valleys++;
    const pairs = L => { let n = 0; const P2 = L.filter(R => R.x != null); for (let i = 0; i < P2.length; i++) for (let j = i + 1; j < P2.length; j++) if (!MF.apart(P2[i].x, P2[i].y, P2[j].x, P2[j].y)) n++; return n; };
    tightOld += pairs(om.layout.realPlaces || []);
    OM.restampRealPlaces(om, () => false, MF.apart);
    tightNew += pairs(om.layout.realPlaces || []); lost += (om.layout.realPlaces || []).filter(R => R.x == null).length;
  }
  ok('S3 the placer: on ' + valleys + ' valleys, places within a thumb of each other ' + tightOld + ' by the old rule, ' + tightNew + ' with the thumb; none lost (' + lost + ')', valleys >= 10 && tightOld > 0 && tightNew === 0 && lost === 0);
}

async function page(profile) {
  const W = 'the demo, ' + (profile === 'phone_landscape' ? 'sideways' : 'upright');
  console.log('\n-- ' + W + ' --');
  const { open } = require(path.join(ROOT, 'tools', 'bohemia_drive_the_demo.js'));
  const d = await open({ profile, fog: true });
  const fr = d.fr, pg = d.page, errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  try {
    for (let i = 0; i < 180; i++) { if (await fr.evaluate(() => !!(typeof om !== 'undefined' && om.n && typeof MODE !== 'undefined' && MODE === 'city' && window.BOH_REAL_PLACES && BOH_REAL_PLACES.loaded && window.BohemiaBosses && BohemiaBosses.data && BohemiaBosses.data() && window.BohemiaMapFinger && BohemiaHisMap.state()))) break; await pg.waitForTimeout(500); }
    try { await d.toMap(); } catch (e) {}
    await pg.waitForTimeout(1500);
    /* P1, and three bosses placed by the map's own placer, found (so they are drawn) */
    const P1 = await fr.evaluate(() => {
      try { loopClose(); } catch (e) {} try { travelStop(); } catch (e) {}
      TRAVEL_SPEED = 0;   /* a walk set out is held where it starts (PAUSE): the camera stays, the next finger meets the same glass */
      const MF = BohemiaMapFinger, RP = BOH_REAL_PLACES, cells = RP.cellsNow(), bs = ctBases(), seats = Object.keys(bs).map(n => ({ n, x: bs[n].x | 0, y: bs[n].y | 0 }));
      const near = []; for (let i = 0; i < cells.length; i++) { for (let j = i + 1; j < cells.length; j++) if (!MF.apart(cells[i].x, cells[i].y, cells[j].x, cells[j].y)) near.push(cells[i].id + '~' + cells[j].id);
        for (const s of seats) if (!MF.apart(s.x, s.y, cells[i].x, cells[i].y)) near.push(cells[i].id + '~' + s.n); }
      const H = BohemiaHisMap, S = H.state(), keep = [city.x, city.y], placed = [], crowd = [];
      const all = cells.map(c => [c.x, c.y, c.id]).concat(seats.map(s => [s.x, s.y, s.n]));
      for (const i of [0, 4, 9]) { S.boss.i = i; S.boss.sign = null; let got = false;
        for (let t = 0; t < 400 && !got; t++) { const x = 8 + Math.floor(Math.random() * (om.n - 16)), y = 8 + Math.floor(Math.random() * (om.n - 16)); if (!cityWalkable(x, y)) continue;
          city.x = x; city.y = y; try { fogReveal(x, y, fogRadius()); } catch (e) {}
          if (H.placeSign()) { const sg = S.boss.sign, b = sg.boss; S.boss.found[sg.n] = b; S.boss.sign = null; got = true; placed.push(sg.n);
            try { fogReveal(b.x, b.y, 3); } catch (e) {}
            all.filter(p => !MF.apart(p[0], p[1], b.x, b.y) || (b.bx != null && !MF.apart(p[0], p[1], b.bx, b.by))).forEach(p => crowd.push(sg.n + '~' + p[2])); } } }
      city.x = keep[0]; city.y = keep[1]; S.boss.sign = null;
      const quiet = () => { const BS = BohemiaBosses.state(), F = BohemiaHisMap.state().boss.found; if (BS) { BS.lead = BS.lead || {}; Object.keys(F).forEach(n => { const L = BS.lead[n] = BS.lead[n] || {}; L.thingDue = false; L.asked = L.asked || 'read first'; }); } }; quiet();   /* the bosses' own card about the found man is not under this check (it sits over the glass) */
      return { places: cells.length, seats: seats.length, near, placed, crowd };
    });
    ok(W + ' P1 the places stand apart: ' + P1.places + ' places and ' + P1.seats + ' town seats, ' + P1.near.length + ' pairs within a thumb; ' + P1.placed.length + ' bosses placed by the map (' + P1.placed.join(', ') + '), ' + P1.crowd.length + ' within a thumb of a place',
       P1.places >= 10 && P1.near.length === 0 && P1.placed.length === 3 && P1.crowd.length === 0, P1.near.concat(P1.crowd).slice(0, 8).join(', '));

    /* P2: every place, every zoom, a real finger */
    const where = await fr.evaluate(() => {
      const out = []; BOH_REAL_PLACES.cellsNow().forEach(c => out.push({ key: 'place:' + c.id, x: c.x, y: c.y }));
      const bs = ctBases(); Object.keys(bs).forEach(n => out.push({ key: 'town:' + n.toUpperCase(), x: bs[n].x | 0, y: bs[n].y | 0 }));
      const S = BohemiaHisMap.state(); Object.keys(S.boss.found).forEach(n => { const f = S.boss.found[n]; out.push({ key: 'boss:' + n, x: f.bx != null ? f.bx : f.x, y: f.by != null ? f.by : f.y }); });
      return out;
    });
    const rows = [], wrong = [], unreached = [];
    for (const tw of [24, 36, 48]) {
      for (const P of where) for (const want of ['picture', 'name', 'skull']) {
        if (P.key.startsWith('boss:') ? want === 'name' : want === 'skull') continue;
        const marks = await fr.evaluate(async ({ P, tw, want }) => {
          try { loopClose(); } catch (e) {} try { travelStop(); } catch (e) {} BohemiaMapFinger.close();
          /* he stands four blocks below the place, on a block he can stand on */
          let me = null; for (const [a, b] of [[4, 4], [5, 3], [3, 5], [4, 2], [2, 4], [5, 5], [3, 3], [6, 4], [4, 6]]) if (cityWalkable(P.x + a, P.y + b)) { me = [P.x + a, P.y + b]; break; }
          if (!me) return { skip: 'no block to stand on' };
          city.x = me[0]; city.y = me[1]; try { fogReveal(P.x, P.y, 4); } catch (e) {}
          setZoomAt(tw / 18, CVW / 2, CVH / 2); panX = 0; panY = 0;
          for (let w = 0, last = ''; w < 40; w++) { await new Promise(r => setTimeout(r, 100)); render(); const now = MAP_DEPTH.ox + ',' + MAP_DEPTH.oy; if (now === last && w > 3) break; last = now; }
          const C = BohemiaMapFinger, ms = [], push = (b, kind) => { if (b && b.w > 0 && b.x + b.w / 2 > 4 && b.x + b.w / 2 < CVW - 4 && b.y + b.h / 2 > 4 && b.y + b.h / 2 < CVH - 4) ms.push({ kind, x: b.x + b.w / 2, y: b.y + b.h / 2 }); };
          if (P.key.startsWith('boss:')) { const n = P.key.slice(5);
            ((BohemiaBosses.last().drew || {}).places || []).forEach(q => { if (q.n === n) push(q, 'picture'); });
            (((BohemiaHisMap.last().drew || {}).boss) || []).forEach(q => { if (q.n === n && q.box) push(q.box, 'skull'); }); }
          else MAP_TOWN_HIT.forEach(h => { const k = h.real ? 'place:' + h.real : 'town:' + String(h.name).toUpperCase(); if (k !== P.key) return; push(h.bld, 'picture'); push(h.plate, 'name'); });
          /* what stands over the glass (the phone, the bar): a finger there is the phone's, not the map's */
          const R = g.canvas.getBoundingClientRect(), sc = R.width / CVW;
          return { tw: Math.round(TW), marks: ms.filter(q => q.kind === want && document.elementFromPoint(R.left + q.x * sc, R.top + q.y * sc) === g.canvas).map(q => ({ kind: q.kind, x: q.x, y: q.y, fx: R.left + q.x * sc, fy: R.top + q.y * sc })) };
        }, { P, tw, want });
        if (marks.skip || !marks.marks.length) { if (want === 'picture') unreached.push(P.key + '@' + tw); continue; }
        for (const q of marks.marks) {
          const seq0 = await fr.evaluate(() => { try { travelStop(); } catch (e) {} BohemiaMapFinger.close(); return (typeof MAP_ARRIVAL !== 'undefined' && MAP_ARRIVAL) ? MAP_ARRIVAL.seq : 0; });
          await d.tapAt(q.fx, q.fy);
          await pg.waitForTimeout(60);
          const got = await fr.evaluate(({ key, seq0 }) => {
            const MF = BohemiaMapFinger, T = (typeof TRAVEL !== 'undefined' && TRAVEL) ? TRAVEL : null, open = MF.open;
            /* standing at its door already, the place opens at once (the map's own record of the arrival, MAP_ARRIVAL) */
            const A = (typeof MAP_ARRIVAL !== 'undefined' && MAP_ARRIVAL && MAP_ARRIVAL.seq !== seq0) ? String(MAP_ARRIVAL.name).toUpperCase() : null;
            const r = { asked: open ? open.keys : null, walk: T && T.aim ? T.aim.key : null, opened: A, last: MF.last };
            try { travelStop(); } catch (e) {} MF.close(); try { loopClose(); } catch (e) {}
            const named = MF.last && MF.last.cands && MF.last.cands[0] ? String(MF.last.cands[0].name).toUpperCase() : null;
            r.okay = (r.walk === key) || (!!r.asked && r.asked.indexOf(key) >= 0) || (!!A && !T && !open && MF.last && MF.last.cands[0] && MF.last.cands[0].key === key && A === named);
            return r;
          }, { key: P.key, seq0 });
          rows.push({ key: P.key, tw, kind: q.kind, ok: got.okay, how: got.asked ? 'asked' : got.opened ? 'opened' : 'walk' });
          if (!got.okay) wrong.push(P.key + ' ' + q.kind + '@' + tw + ' -> ' + (got.walk || (got.asked && 'asked ' + got.asked.join('|')) || (got.last && got.last.how + ' ' + (got.last.cands || []).map(c => c.key).join('|')) || 'nothing'));
        }
      }
    }
    const asked = rows.filter(r => r.how === 'asked').length, keys = new Set(rows.map(r => r.key)).size;
    ok(W + ' P2 every place tapped with a real finger at a block 24, 36 and 48 px: ' + rows.length + ' fingers on ' + keys + ' of ' + where.length + ' places, ' + (rows.length - wrong.length) + ' went to what they touched (' + asked + ' asked first), ' + wrong.length + ' to something else',
       rows.length >= 60 && keys >= where.length - 2 && wrong.length === 0, wrong.slice(0, 6).join('; ') + (unreached.length ? ' | not on the glass: ' + unreached.slice(0, 6).join(', ') : ''));

    /* P3: his pile, planted: THE POT on the block beside THE MOB MUSEUM */
    const P3 = await fr.evaluate(async () => {
      const MF = BohemiaMapFinger, RP = BOH_REAL_PLACES, mm = RP.cellsNow().find(c => c.id === 'the_mob_museum'); if (!mm) return { none: true };
      try { loopClose(); } catch (e) {} try { travelStop(); } catch (e) {} MF.close();
      const S = BohemiaHisMap.state(); let door = null;
      for (const [a, b] of [[1, 1], [1, 0], [0, 1], [-1, 1], [1, -1], [-1, 0], [0, -1]]) if (cityWalkable(mm.x + a, mm.y + b)) { door = [mm.x + a, mm.y + b]; break; }
      if (!door) return { none: 'no door' };
      S.boss.found['THE POT'] = { x: door[0], y: door[1], dk: 'commercial', bx: mm.x, by: mm.y, armed: false };   /* the old placer's pile: his painting on the museum's block (never armed: his fight is not under this check) */
      const quiet = () => { const BS = BohemiaBosses.state(), F = BohemiaHisMap.state().boss.found; if (BS) { BS.lead = BS.lead || {}; Object.keys(F).forEach(n => { const L = BS.lead[n] = BS.lead[n] || {}; L.thingDue = false; L.asked = L.asked || 'read first'; }); } }; quiet();
      { const st = [[4, 4], [5, 3], [3, 5], [4, 2], [2, 4], [5, 5], [3, 3], [6, 4], [4, 6]].map(([a, b]) => [mm.x + a, mm.y + b]).find(q => cityWalkable(q[0], q[1]) && cityRoute(q[0], q[1], door[0], door[1])) || [mm.x + 4, mm.y + 4]; city.x = st[0]; city.y = st[1]; } try { fogReveal(mm.x, mm.y, 5); } catch (e) {}
      setZoomAt(36 / 18, CVW / 2, CVH / 2); panX = 0; panY = 0;
      for (let w = 0, last = ''; w < 40; w++) { await new Promise(r => setTimeout(r, 100)); render(); const now = MAP_DEPTH.ox + ',' + MAP_DEPTH.oy; if (now === last && w > 3) break; last = now; }
      const sk = (((BohemiaHisMap.last().drew || {}).boss) || []).find(q => q.n === 'THE POT' && q.box), mh = MAP_TOWN_HIT.find(h => h.real === 'the_mob_museum');
      const pic = ((BohemiaBosses.last().drew || {}).places || []).find(q => q.n === 'THE POT');
      const mid = b => [b.x + b.w / 2, b.y + b.h / 2];
      /* the old order of the page, as it was (plates first, newest drawn first; then the buildings; never a boss): the plant */
      const oldWhich = (sx, sy) => { let i, t; const cell = CBcellAt(sx, sy);
        for (i = MAP_TOWN_HIT.length - 1; i >= 0; i--) { t = MAP_TOWN_HIT[i]; if (mapIn(t.plate, sx, sy, 4)) return t.real ? 'place:' + t.real : 'town:' + String(t.name).toUpperCase(); }
        for (i = MAP_TOWN_HIT.length - 1; i >= 0; i--) { t = MAP_TOWN_HIT[i]; if (!mapIn(t.bld, sx, sy, 2)) continue; if (cell && Math.max(Math.abs(cell[0] - t.x), Math.abs(cell[1] - t.y)) > 2) continue; return t.real ? 'place:' + t.real : 'town:' + String(t.name).toUpperCase(); }
        return 'ground'; };
      const fingers = [];
      if (sk) fingers.push({ on: 'THE POT\'s skull', want: 'boss:THE POT', at: mid(sk.box) });
      if (pic) fingers.push({ on: 'THE POT\'s painting', want: 'boss:THE POT', at: mid(pic) });
      if (mh && mh.plate) fingers.push({ on: 'the museum\'s name', want: 'place:the_mob_museum', at: mid(mh.plate) });
      const res = fingers.map(F => { MF.close(); try { travelStop(); } catch (e) {}
        MF.tap(F.at[0], F.at[1]); const T = typeof TRAVEL !== 'undefined' ? TRAVEL : null, a = MF.open ? MF.open.keys : null;
        const r = { on: F.on, want: F.want, now: T && T.aim ? T.aim.key : (a ? 'asked ' + a.join('|') : 'nothing'), old: oldWhich(F.at[0], F.at[1]) };
        r.good = (T && T.aim && T.aim.key === F.want) || (!!a && a.indexOf(F.want) >= 0);
        MF.close(); try { travelStop(); } catch (e) {} return r; });
      return { res };
    });
    if (P3.none) ok(W + ' P3 his pile', false, 'no museum on this valley: ' + P3.none);
    else {
      const R3 = P3.res, oldWrong = R3.filter(r => r.old !== r.want).length;
      ok(W + ' P3 his pile, planted (THE POT beside THE MOB MUSEUM, his painting on its block): ' + R3.map(r => r.on + ' -> ' + r.now).join('; ') + '; the old order sent ' + oldWrong + ' of ' + R3.length + ' fingers elsewhere (' + R3.map(r => r.old).join(', ') + ')',
         R3.length >= 2 && R3.every(r => r.good) && oldWrong >= 1);
    }

    /* P4: the strip, with a real finger */
    const P4a = await fr.evaluate(async () => {
      const MF = BohemiaMapFinger, RP = BOH_REAL_PLACES, mm = RP.cellsNow().find(c => c.id === 'the_mob_museum'); if (!mm) return null;
      try { loopClose(); } catch (e) {} try { travelStop(); } catch (e) {} MF.close();
      const S = BohemiaHisMap.state(); let door = null;
      for (const [a, b] of [[1, 1], [1, 0], [0, 1], [-1, 1], [1, -1], [-1, 0], [0, -1]]) if (cityWalkable(mm.x + a, mm.y + b)) { door = [mm.x + a, mm.y + b]; break; }
 S.boss.found['THE POT'] = { x: door[0], y: door[1], dk: 'commercial', bx: mm.x, by: mm.y, armed: false };
      const quiet = () => { const BS = BohemiaBosses.state(), F = BohemiaHisMap.state().boss.found; if (BS) { BS.lead = BS.lead || {}; Object.keys(F).forEach(n => { const L = BS.lead[n] = BS.lead[n] || {}; L.thingDue = false; L.asked = L.asked || 'read first'; }); } }; quiet();
      { const st = [[4, 4], [5, 3], [3, 5], [4, 2], [2, 4], [5, 5], [3, 3], [6, 4], [4, 6]].map(([a, b]) => [mm.x + a, mm.y + b]).find(q => cityWalkable(q[0], q[1]) && cityRoute(q[0], q[1], door[0], door[1])) || [mm.x + 4, mm.y + 4]; city.x = st[0]; city.y = st[1]; } setZoomAt(36 / 18, CVW / 2, CVH / 2); panX = 0; panY = 0;
      for (let w = 0, last = ''; w < 40; w++) { await new Promise(r => setTimeout(r, 100)); render(); const now = MAP_DEPTH.ox + ',' + MAP_DEPTH.oy; if (now === last && w > 3) break; last = now; }
      const pic = ((BohemiaBosses.last().drew || {}).places || []).find(q => q.n === 'THE POT'), mh = MAP_TOWN_HIT.find(h => h.real === 'the_mob_museum');
      if (!pic || !mh) return null;
      /* the point between the two middles, where neither is nearer by a tie */
      const a = [pic.x + pic.w / 2, pic.y + pic.h / 2], b = [mh.bld.x + mh.bld.w / 2, mh.bld.y + mh.bld.h / 2], p = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const R = g.canvas.getBoundingClientRect(), sc = R.width / CVW;
      /* the finger goes down on the map, never on a screen still closing over it (P3's museum) */
      for (let w = 0; w < 40 && document.elementFromPoint(R.left + p[0] * sc, R.top + p[1] * sc) !== g.canvas; w++) { try { loopClose(); } catch (e) {} await new Promise(r => setTimeout(r, 100)); }
      const top = document.elementFromPoint(R.left + p[0] * sc, R.top + p[1] * sc);
      return { fx: R.left + p[0] * sc, fy: R.top + p[1] * sc, onMap: top === g.canvas, top: top ? (top.id || top.className || top.tagName) + ' ' + String(top.textContent || '').slice(0, 60) : null };
    });
    if (!P4a) ok(W + ' P4 the strip', false, 'no pile to ask on this valley');
    else {
      const taps0 = await fr.evaluate(() => BohemiaMapFinger.taps + '/' + BohemiaMapFinger.walked);
      await d.tapAt(P4a.fx, P4a.fy); await pg.waitForTimeout(120);
      console.log('    (P4 taps before ' + taps0 + ', on the map ' + P4a.onMap + ' (' + P4a.top + ') at ' + Math.round(P4a.fx) + ',' + Math.round(P4a.fy) + ')');
      const s1 = await fr.evaluate(() => { const MF = BohemiaMapFinger, el = document.getElementById('mapfinger'); if (!MF.open || !el) return { open: false, last: JSON.stringify(MF.last) + ' closed by: ' + MF.closedWhy + ' (' + MF.closed + '), picked ' + MF.picked + ' ' + JSON.stringify(MF.lastPick || null) + ' strip ' + (el ? el.style.cssText.match(/left:[^;]*;\s*top:[^;]*/) : 'none') + ' T ' + (typeof TRAVEL !== 'undefined' && TRAVEL ? JSON.stringify(TRAVEL.aim) : null) + ' mode ' + MODE + ' look ' + (typeof LOOK !== 'undefined' && LOOK.on) + ' fz ' + (typeof FZOOMING !== 'undefined' && FZOOMING) + ' taps ' + MF.taps + ' walked ' + MF.walked + ' frame ' + (LOOP.frame && LOOP.frame.style.display) + ' top ' + (document.elementFromPoint(100, 300) || {}).id };
        const bs = [...el.querySelectorAll('button')].map(b => { const c = b.querySelector('canvas'), x = c.getContext('2d'), D = x.getImageData(0, 0, c.width, c.height).data; let lit = 0; for (let i = 0; i < D.length; i += 16) if (D[i] + D[i + 1] + D[i + 2] > 60) lit++;
          const r = b.getBoundingClientRect(); return { key: b.dataset.key, name: b.textContent, lit, x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
        return { open: true, keys: MF.open.keys, bs }; });
      let picked = null, closed = null;
      if (s1.open) {
        const ch = s1.bs.find(b => b.key === 'boss:THE POT') || s1.bs[0];
        await d.tapAt(ch.x, ch.y); await pg.waitForTimeout(120);
        picked = await fr.evaluate(() => { const T = typeof TRAVEL !== 'undefined' ? TRAVEL : null, r = { aim: T && T.aim ? T.aim.key : null, open: !!BohemiaMapFinger.open }; try { travelStop(); } catch (e) {} return r; });
        await d.tapAt(P4a.fx, P4a.fy); await pg.waitForTimeout(120);
        const again = await fr.evaluate(() => !!BohemiaMapFinger.open);
        await d.tapAt(20, 140); await pg.waitForTimeout(120);
        closed = await fr.evaluate(() => { const T = typeof TRAVEL !== 'undefined' ? TRAVEL : null; return { open: !!BohemiaMapFinger.open, walk: !!T }; });
        closed.again = again;
        picked.want = ch.key;
      }
      ok(W + ' P4 the strip: a finger between THE POT and THE MOB MUSEUM asks (' + (s1.open ? s1.bs.map(b => b.name + ' ' + b.lit + ' lit').join(', ') : 'nothing asked: ' + s1.last) + '); a real tap on ' + (picked ? picked.want + ' set out for ' + picked.aim : '-') + '; a tap elsewhere closed it (' + (closed ? !closed.open : '-') + ') and walked nowhere (' + (closed ? !closed.walk : '-') + ')',
         P4a.onMap && s1.open && s1.bs.length >= 2 && s1.bs.every(b => b.lit > 20 && b.name.length > 2) && picked && picked.aim === picked.want && !picked.open && closed && closed.again && !closed.open && !closed.walk);
    }
    /* P3 (the arrival): standing on his door after a walk the finger aimed at him, nothing opens; with no aim (the old reach), the museum */
    const P3b = await fr.evaluate(async () => {
      const RP = BOH_REAL_PLACES, mm = RP.cellsNow().find(c => c.id === 'the_mob_museum'); if (!mm) return null;
      try { loopClose(); } catch (e) {} try { travelStop(); } catch (e) {} BohemiaMapFinger.close();
      const S = BohemiaHisMap.state(); let door = null;
      for (const [a, b] of [[1, 1], [1, 0], [0, 1], [-1, 1], [1, -1], [-1, 0], [0, -1]]) if (cityWalkable(mm.x + a, mm.y + b)) { door = [mm.x + a, mm.y + b]; break; }
      S.boss.found['THE POT'] = { x: door[0], y: door[1], dk: 'commercial', bx: mm.x, by: mm.y, armed: false };
      city.x = door[0]; city.y = door[1]; try { loopClose(); } catch (e) {}
      let arrivedAimed = null, arrivedOld = null;
      /* what the arrival chose is the map's own record of it (MAP_ARRIVAL, set the moment a town is chosen), read before any screen */
      const seq = () => (typeof MAP_ARRIVAL !== 'undefined' && MAP_ARRIVAL) ? MAP_ARRIVAL.seq : 0;
      let s0 = seq(); loopArrived([door[0], door[1]], null, { kind: 'boss', key: 'boss:THE POT', name: 'THE POT' });
      arrivedAimed = seq() !== s0 ? MAP_ARRIVAL.name : 'nothing';
      s0 = seq(); loopArrived([door[0], door[1]], null, null);
      arrivedOld = seq() !== s0 ? MAP_ARRIVAL.name : 'nothing';
      await new Promise(r => setTimeout(r, 400)); try { loopClose(); } catch (e) {}
      delete S.boss.found['THE POT'];
      return { arrivedAimed, arrivedOld };
    });
    ok(W + ' P3 the arrival: a walk the finger aimed at THE POT ends at his door, a block from THE MOB MUSEUM, and opens ' + (P3b ? P3b.arrivedAimed : '-') + ' (a walk nothing aimed, the old reach: ' + (P3b ? P3b.arrivedOld : '-') + ')',
       !!P3b && P3b.arrivedAimed === 'nothing' && P3b.arrivedOld === 'THE MOB MUSEUM');
    const err = await fr.evaluate(() => BohemiaMapFinger.err);
    ok(W + ' P5 nothing threw', !errs.length && !err, errs.slice(0, 2).join(' | ') + (err ? ' ' + err : ''));
  } finally { await d.close(); }
}

(async () => {
  const only = process.argv[2];
  if (!only || only === 'static') statics();
  if (only !== 'static') {
    for (const prof of ['phone_portrait', 'phone_landscape']) {
      const tag = prof === 'phone_landscape' ? 'side' : 'up';
      if (only && only !== tag) continue;
      try { await page(prof); } catch (e) { ok('the demo ' + prof + ' ran', false, String(e.stack || e.message).slice(0, 400)); }
    }
  }
  console.log('\nA TAP OPENS WHAT HE TAPPED: ' + (fail ? 'RED' : 'GREEN') + '  ' + pass + '/' + fail);
  process.exit(fail ? 1 : 0);
})();
