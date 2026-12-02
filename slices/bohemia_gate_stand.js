/* ==== THE HOUR AT THE GATE (WORLD 20, 12/2/26) ====
   WORLD 18's NEXT (1), WORLD 16's before it. JOBS 2's kind 'the-line' (records/target/BOHEMIA_JOB_KINDS.json: Battle Brothers' Patrol,
   'the client's colours walked to two other towns and back: at each gate the crew stands an hour so the town sees whose crew it is').
   MEASURED FIRST (the demo, valley K7QM9X, a new crew, 'Walk our colours through two towns' taken at the Volunteers, the Anarchists'
   job): the walk reached the Caravans' gate and the clock went 1954 -> 2025 in one read (the last block and the hour at once, between
   two 250 ms samples); the line 'You stand an hour at their gate' was said; nothing stood at the gate, no colours, nobody looked. The
   hour was a number, not a thing he saw (slices/bohemia_job_kinds.js legsArrive: advance(L.wait) in one call).
   NOW, for the kinds this file's data names (records/target/BOHEMIA_GATE_STAND.json; today the-line):
     * HE STOPS AT THE GATE: the leg's arrival (the walk's end, or the step onto the town's edge mid-walk) stops the walk; the town's
       screen does not open over it;
     * THE HOUR IS PLAYED, THE CAMP'S WAY: the map's clock runs on the beat at the walk's own pace (one block's minutes a beat where he stands,
       cityStepMins, times the speed pad, so an hour is about six beats, three seconds at 1x), and each of those blocks the world takes its step
       (the parties, the hunters: mapStepWorld, as the camp does six an hour); the pause pad holds it, a road card holds it;
     * WHAT HE SEES: the client's colours on a pole planted at his crew's side toward the town (mapFlagDraw standing, never carried:
       rule 143(f)), the town's own people come out to look, one more every quarter hour, facing his crew, and the hour filling on the
       ground round his men's feet, the next-place amber (no word floats: rule 447(b));
     * HE CAN BREAK IT: a walk elsewhere, a crew that reaches him, the town opened, a camp: the colours come down, the minutes he stood
       are kept on the leg (L.waitLeft) and coming back to that gate stands only the rest;
     * DONE: the job's own words (JOBS' waitSay) and the leg goes on as before; a walk that was going INTO the town opens it then, and a
       PLAY walk runs on to the next place (MAP_PLAY, held while he stands).
   Rule 495: one thing, one place. The wait (how long, its words) is JOBS'; the standing of it on the map is this file's. The job module
   asks wants(job, L) and hands the leg to stand(job, L, after); legsDraw calls draw(j, ...) once a frame. Nothing in the map page.
   [bb] Battle Brothers' Patrol: visit the settlements; the visit is a click. Ours: the visit is an hour the town watches.
   [analog horror] a cloth on a pole in the dead air at a gate, and the people who come out to look do not say anything.
   Words are attempts, draft:true. Gate: gates/the_hour_at_the_gate_gate.js. Record: records/BOHEMIA_WORLD_TWENTY_THE_HOUR_AT_THE_GATE_12_2_26.md.
   ==== */
(function (root) {
  'use strict';
  var GS = root.BohemiaGateStand = { on: true, data: null, S: null, log: [], drew: null, err: null, leftWalk: null };
  try { fetch('../records/target/BOHEMIA_GATE_STAND.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (j && j.kinds) GS.data = j; }).catch(function () {}); } catch (e) {}

  var TIMER = null;
  function beatMs() { try { return typeof BEAT === 'number' ? BEAT : 500; } catch (e) { return 500; } }
  /* one block's minutes where he stands: the map's own walk clock (cityStepMins, the one place it is worked out) */
  function blockMins(x, y) { var m = 0; try { m = cityStepMins(x, y); } catch (e) { m = 0; } return m > 0 ? m : 10; }
  function kindOf(job) { var D = GS.data; return D && job && D.kinds[job.plays] || null; }
  function pick(list, n) { return list && list.length ? list[((n | 0) % list.length + list.length) % list.length] : ''; }
  function mins(m) { m = Math.max(1, Math.round(m)); return m >= 60 ? Math.floor(m / 60) + 'h' + (m % 60 ? ' ' + (m % 60) + ' min' : '') : m + ' min'; }
  function words(key, S) {
    var D = GS.data, w = D && D.words && pick(D.words[key], (S.job.li | 0) + (S.beats | 0));
    var V = { town: String(S.town.name), client: String(S.job.from || 'the client'), left: mins(S.left) };
    return String(w || '').replace(/\{(\w+)\}('s)?/g, function (m, k, s) { var v = V[k]; if (v == null) return m; return s ? (/s$/i.test(v) ? v + "'" : v + "'s") : v; });   /* the Reds' gate, Mob's gate */
  }
  function say(line) { if (!line) return; try { travelSay(line); } catch (e) {} try { LOOP.said = (LOOP.said || []).concat([line]).slice(-12); } catch (e) {} }
  function held(job) { try { return LOOP.held.indexOf(job) >= 0; } catch (e) { return false; } }
  function legNow(job) { return job && job.legs ? job.legs[job.li | 0] || null : null; }
  function frameUp() { try { return !!(LOOP.frame && LOOP.frame.style.display === 'block'); } catch (e) { return false; } }
  function contact() { try { return !!LOOP.fighting || !!(typeof MEET !== 'undefined' && MEET && MEET.up) || !!(typeof CITY_CONTACT_POSTED !== 'undefined' && CITY_CONTACT_POSTED); } catch (e) { return false; } }
  function cardUp() { try { return !!(root.BohemiaRoadEvents && BohemiaRoadEvents.up && BohemiaRoadEvents.up()); } catch (e) { return false; } }
  function paused() { try { return typeof TRAVEL_SPEED === 'number' && TRAVEL_SPEED === 0; } catch (e) { return false; } }
  function speed() { try { return Math.max(1, Math.round(typeof TRAVEL_SPEED === 'number' && TRAVEL_SPEED > 0 ? TRAVEL_SPEED : 1)); } catch (e) { return 1; } }
  function townOf(L) {
    var t = null; try { t = loopTownAt(L.x | 0, L.y | 0, 0); } catch (e) { t = null; }
    return t || { name: L.townName || L.name || 'the town', x: L.x | 0, y: L.y | 0, tier: null };
  }
  function note(o) { GS.log = GS.log.concat([o]).slice(-30); root.__GATE_STAND = GS.log; }

  /* the job module asks: does this leg's wait stand on the map? */
  GS.wants = function (job, L) {
    return !!(GS.on && L && L.wait > 0 && !L.waited && L.town && kindOf(job));
  };
  GS.standing = function () { return !!GS.S; };
  GS.state = function () { var S = GS.S; return S ? { job: S.job.id, leg: S.job.li | 0, town: S.town.name, at: S.at.slice(), left: S.left, stood: S.total - S.left, total: S.total, beats: S.beats, held: S.held, into: S.into ? S.into.name : null, play: S.play } : null; };

  /* the leg is handed over: true = he stands now (the arrival stops here); false = already standing this leg (the world steps on) */
  GS.stand = function (job, L, after) {
    var S = GS.S;
    if (S && S.job === job && S.L === L) return false;
    try { if (GS.leftWalk && typeof TRAVEL !== 'undefined' && TRAVEL === GS.leftWalk) return false; } catch (e) {}   /* the walk he left the gate on never stops him at it again (along the town's edge) */
    if (S) brk('another');
    var left = (L.waitLeft != null && L.waitLeft > 0) ? +L.waitLeft : +L.wait, back = left < +L.wait;
    var town = townOf(L), wa = root.__WALK_ARRIVING || null, into = null, play = null;
    try { var tt = (typeof TRAVEL !== 'undefined' && TRAVEL && TRAVEL.town) || (wa && wa.town) || null; if (tt && tt.name === town.name) into = { name: tt.name, x: tt.x | 0, y: tt.y | 0, tier: tt.tier || town.tier }; } catch (e) {}
    try { if (!into && typeof MEET_INTO_TOWN !== 'undefined' && MEET_INTO_TOWN) into = { name: town.name, x: town.x, y: town.y, tier: town.tier }; } catch (e) {}   /* a tap on the town where he stands is a walk into it too */
    try { if (root.MAP_PLAY && MAP_PLAY.job === job.id) { play = MAP_PLAY.job; MAP_PLAY.job = null; } } catch (e) {}   /* the PLAY chain waits for the hour (it would walk him off the gate) */
    try { travelStop(); } catch (e) {}
    GS.S = S = { job: job, L: L, after: after, left: left, total: +L.wait, at: [city.x | 0, city.y | 0], town: town, into: into, play: play, beats: 0, held: 0, spent: 0, t0: Date.now(), m0: clockNow() };
    L.waitLeft = left;
    say(words(back ? 'back' : 'up', S));
    note({ ev: back ? 'back' : 'up', job: job.id, leg: job.li | 0, town: town.name, left: left, at: S.at.slice(), m: S.m0, into: into ? into.name : null, play: !!play });
    clearInterval(TIMER); TIMER = setInterval(tick, beatMs());
    try { render(); } catch (e) {}
    return true;
  };
  function clockNow() { try { return (T.day | 0) * 1440 + (+T.min || 0); } catch (e) { return null; } }   /* a read for the log only: nightfall turns T.day without taking T.min back, so differences across 22:00 are not minutes (the minutes stood are S.spent) */

  /* one beat at the gate */
  function tick() {
    var S = GS.S; if (!S) { clearInterval(TIMER); TIMER = null; return; }
    try {
      if (!held(S.job) || legNow(S.job) !== S.L) { end('gone'); return; }
      if (contact()) { brk('contact'); return; }
      if (typeof TRAVEL !== 'undefined' && TRAVEL) { GS.leftWalk = TRAVEL; brk('travel'); return; }
      if ((city.x | 0) !== S.at[0] || (city.y | 0) !== S.at[1]) { brk('travel'); return; }
      if (frameUp()) { brk('went in'); return; }
      if (typeof CAMP !== 'undefined' && CAMP && CAMP.on) { brk('camp'); return; }
      if (cardUp() || paused()) { S.held++; return; }   /* a question or the pause pad holds the hour (no minutes, no world) */
      S.beats++;
      for (var k = speed(); k > 0 && S.left > 0.01; k--) {
        var m = Math.min(S.left, blockMins(S.at[0], S.at[1]));
        try { advance(m); } catch (e) {}
        S.left = Math.max(0, S.left - m); S.L.waitLeft = S.left; S.spent += m;
        try { meetWalk(function () { mapStepWorld(); }); } catch (e) {}   /* the world's step for the block he stood (the camp does six an hour) */
        if (contact()) { brk('contact'); return; }
      }
      if (S.left <= 0.01) { done(); return; }
      try { render(); } catch (e) {}
    } catch (e) { GS.err = String(e && e.message || e); }
  }
  function stop() { clearInterval(TIMER); TIMER = null; var S = GS.S; GS.S = null; return S; }
  function done() {
    var S = stop(); if (!S) return;
    S.L.waitLeft = 0;
    note({ ev: 'done', job: S.job.id, leg: S.job.li | 0, town: S.town.name, beats: S.beats, held: S.held, ms: Date.now() - S.t0, mins: Math.round(S.spent * 100) / 100, into: S.into ? S.into.name : null });
    var r = false; try { r = S.after ? S.after() : false; } catch (e) { GS.err = String(e && e.message || e); }
    if (r === true) return;   /* a card or a fight came after the hour: that comes first */
    if (S.into) { try { meetWalk(function () { loopArrived([city.x, city.y], S.into); }); } catch (e) {} return; }   /* he was walking into the town: it opens now */
    if (S.play) { try { MAP_PLAY.job = S.play; mapPlayArrived(S.play); } catch (e) {} }
    try { render(); } catch (e) {}
  }
  function brk(why) {
    var S = stop(); if (!S) return;
    S.L.waitLeft = S.left;
    note({ ev: 'broke', why: why, job: S.job.id, leg: S.job.li | 0, town: S.town.name, left: S.left, stood: S.total - S.left, beats: S.beats });
    if (why !== 'another' && why !== 'contact') say(words('broke', S));
    try { if (typeof saveNow === 'function') saveNow('contract:gate'); } catch (e) {}
  }
  function end(why) { var S = stop(); if (S) note({ ev: 'end', why: why, job: S.job.id }); }
  GS.brk = brk;

  /* ---------------------------------------------------------------- the drawing (legsDraw, once a frame, per legs job) */
  GS.draw = function (j, ox, oy, bt, kp) {
    var S = GS.S; if (!S || S.job !== j || root.__MAP_BARE) return;
    try {
      var x = S.at[0], y = S.at[1], p = iso(x, y, ox, oy);
      if (p.sx < -80 || p.sx > CVW + 80 || p.sy < -100 || p.sy > CVH + 100) return;
      if (typeof fogHides === 'function' && fogHides(x, y)) return;
      var K = kindOf(j) || {}, fy = p.sy + TH / 2 - mapStandLift(x, y) + 2, t = S.town, q = iso(t.x, t.y, ox, oy);
      var man = 56 * (typeof MAP_CREW_K !== 'undefined' ? MAP_CREW_K.body : MAP_PERSON_K * MAP_PEOPLE_K) * 100 / 112;
      var stood = S.total - S.left, side = (q.sx >= p.sx ? 1 : -1), drew = { at: [x, y], folk: 0, pole: null, arc: 0, face: null };
      /* the hour on the ground round his men's feet: a faint ring and the part stood, in the next place's amber */
      var rx = 24 * kp, ry = rx * 0.38, fr = Math.max(0, Math.min(1, stood / (S.total || 1)));
      g.save(); g.lineWidth = Math.max(1.5, 2 * kp);
      g.strokeStyle = 'rgba(16,12,8,0.55)'; g.beginPath(); g.ellipse(p.sx, fy + 1, rx, ry, 0, 0, 7); g.stroke();
      if (fr > 0) { g.strokeStyle = '#f0b44c'; g.globalAlpha = 0.9; g.beginPath(); g.ellipse(p.sx, fy + 1, rx, ry, 0, -Math.PI / 2, -Math.PI / 2 + fr * Math.PI * 2); g.stroke(); }
      g.restore(); drew.arc = Math.round(fr * 100);
      /* the town's own people come out to look: a step out of the town toward his crew, facing him, one more each quarter hour */
      var F = K.townsfolk || null;
      if (F && typeof mapPeopleOf === 'function' && mapPeopleOf('crowd', 0)) {
        var n = Math.min(F.most | 0, (F.first | 0) + Math.floor(stood / Math.max(1, F.every_min | 0)));
        var vx = t.x - x, vy = t.y - y, vl = Math.hypot(vx, vy); if (vl < 0.5) { vx = 1; vy = 1; vl = Math.SQRT2; } vx /= vl; vy /= vl;
        var sg = function (v) { return v > 0.38 ? 1 : v < -0.38 ? -1 : 0; };
        var face = (typeof MAP_FACE_OF !== 'undefined' && MAP_FACE_OF[sg(-vx) + ',' + sg(-vy)]) || 'S';
        /* a step out of the town, and far enough that his men (drawn last, the pin) never stand over the faces of people nearer the camera */
        var dsx = (vx - vy) * TW / 2, dsy = (vx + vy) * TH / 2, D = 1.15;
        if (dsy > 0.5) { var need = Math.min(man * 0.95 / dsy, Math.abs(dsx) > 0.5 ? (44 * (typeof MAP_CREW_K !== 'undefined' ? MAP_CREW_K.space : 1)) / Math.abs(dsx) : 9); D = Math.max(D, Math.min(2.6, need)); }
        var bx = x + vx * D, by = y + vy * D, ex = Math.round(bx), ey = Math.round(by), spots = [];
        for (var i = 0; i < n; i++) { var o = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.34 + (n % 2 ? 0 : 0.17), gx = bx - vy * o, gy = by + vx * o, s = iso(gx, gy, ox, oy);
          spots.push({ sx: s.sx, fy: s.sy + TH / 2 - mapStandLift(ex, ey) + 2 + (i % 3) * kp, i: i }); }
        spots.sort(function (a, b) { return a.fy - b.fy; });
        MAP_DEPTH.ref = mapDepthRef(ex, ey);
        var seed = (t.x * 31 + t.y * 17) | 0;
        spots.forEach(function (s) { if (mapPersonDraw(mapPeopleOf('crowd', seed + s.i), face, bt + s.i * 2, s.sx, s.fy, null)) drew.folk++; });
        MAP_DEPTH.ref = null; drew.face = face; drew.out = Math.round(D * 100) / 100;
      }
      /* the client's colours on a pole planted just off his crew toward the town, the cloth above their heads at their size (the map's
         one flag, mapFlagDraw, standing: rule 143(f) keeps walkers bare; scaled from the town people's size to his men's) */
      if (K.colours) {
        var col = null; try { col = mapFactionColour(j.from); } catch (e) { col = null; }
        var sp = (typeof MAP_CREW_K !== 'undefined' ? MAP_CREW_K.space : 1) * 30, px = p.sx + side * sp, fw = Math.max(5, Math.round(11 * MAP_PEOPLE_K)), sc = Math.max(1, man * 0.34 / fw);
        g.save(); g.translate(px, fy + 2 * kp); g.scale(sc, sc);
        mapFlagDraw(0, 0, man * 1.45 / sc, col || '#8f8672', bt, false);
        g.restore();
        drew.pole = { col: col || '#8f8672', sx: Math.round(px), fy: Math.round(fy), tall: Math.round(man * 1.45), cloth: Math.round(fw * sc), client: j.from || null };
      }
      drew.sx = Math.round(p.sx); drew.fy = Math.round(fy);
      GS.drew = drew; try { MAP_DREW.gateStand = drew; } catch (e) {}
    } catch (e) { GS.err = String(e && e.message || e); MAP_DEPTH && (MAP_DEPTH.ref = null); }
  };
})(typeof window !== 'undefined' ? window : this);
