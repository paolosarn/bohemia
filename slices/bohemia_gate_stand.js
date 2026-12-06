/* ==== THE HOUR AT THE GATE (WORLD 20, 12/2/26), AND THE OTHER WAITS STAND TOO (WORLD 21, 12/4/26) ====
   WORLD 18's NEXT (1), WORLD 16's before it. JOBS 2's kind 'the-line' (records/target/BOHEMIA_JOB_KINDS.json: Battle Brothers' Patrol,
   'the client's colours walked to two other towns and back: at each gate the crew stands an hour so the town sees whose crew it is').
   MEASURED FIRST (the demo, valley K7QM9X, a new crew, 'Walk our colours through two towns' taken at the Volunteers, the Anarchists'
   job): the walk reached the Caravans' gate and the clock went 1954 -> 2025 in one read (the last block and the hour at once, between
   two 250 ms samples); the line 'You stand an hour at their gate' was said; nothing stood at the gate, no colours, nobody looked. The
   hour was a number, not a thing he saw (slices/bohemia_job_kinds.js legsArrive: advance(L.wait) in one call).
   WORLD 21 (12/4), WORLD 20's NEXT: the other five kinds that wait still jumped the clock in one call (MEASURED in the data: the
   night watch 'WATCH TILL DAWN' 150 on an 'again' leg at night, the ambush 'THE CUT' 90 on a road leg, the stolen thing's 'READ THE
   TRACKS' 30, the find-out's 'LOOK' 20, the meat's 'THE KILL' 15, all spot legs), and every 'You wait for dark' (bounty, the two masts,
   the courier, the grow house, the watch's first night: L.dark) jumped up to twelve hours in one call. NOW every kind this file's
   data names stands its wait where it is (a town's gate, a spot out there, a road), and the dark waits stand too, each with its own
   look from the art the game already has (rule 482: improve what is there):
     * the night watch: the camp's own fire (camp_two/kit.png, the fire's six keys on the beat, its light at night);
     * the ambush: his crew down in the cut while the convoy's trucks (the escort job's voted truck, slices/fight_rig/map_caravan_truck)
       come up the road toward him as the minutes run; and the convoy's guards are no longer drawn as a toll crew standing at the cut
       before the wait (slices/bohemia_job_kinds.js legsDraw: a road fight that comes after a wait is not on the road yet);
     * the stolen thing: boot prints and a drag mark read out of the dirt toward where the thieves went (the next leg), further as the
       minutes run;
     * the find-out: a torch beam sweeping the back of the place, on the beat;
     * the meat: the kill itself on its side (the carcass module's own picture of a beast, BohemiaCarcass.heapAt), drawn where it lies
       from the moment the job is his until the leg is done; NO VULTURES (rule 431(a)(f): nothing circles a kill);
     * the dark: the hour on the ground in the night's blue, the map's own light going down round him (18:00, the night is played).
   THE PACE: one block's minutes a beat where he stands (the walk's own, cityStepMins), times the speed pad, as before; a long wait
   never takes more than the data's beats_most beats: past that it runs faster, never faster than the camp's own hour a beat (campHour),
   and the world takes a step for every block of time it spends (the camp does six an hour).
   HOW IT GOES (unchanged from the hour at the gate):
     * HE STOPS: the leg's arrival (the walk's end, or the step onto the town's edge mid-walk) stops the walk; a town's screen does not
       open over it;
     * THE HOUR IS PLAYED, THE CAMP'S WAY: the map's clock runs on the beat; the pause pad and a road card hold it;
     * WHAT HE SEES: the kind's look (above); for the line, the client's colours on a pole planted at his crew's side toward the town
       (mapFlagDraw standing, never carried: rule 143(f)), the town's own people come out to look, one more every quarter hour; the
       time stood filling on the ground round his men's feet (no word floats: rule 447(b); no icon: rule 473);
     * HE CAN BREAK IT: a walk elsewhere, a crew that reaches him, a town opened, a camp: the look comes down, the minutes he stood are
       kept on the leg (L.waitLeft; the dark is the clock's own) and coming back stands only the rest;
     * DONE: the job's own words (JOBS' waitSay, 'You wait for dark') and the leg goes on as before; a walk that was going INTO a town
       opens it then, and a PLAY walk runs on to the next place (MAP_PLAY, held while he stands).
   Rule 495: one thing, one place. The wait (how long, its words) is JOBS'; the standing of it on the map is this file's. The job module
   asks wants(job, L) / wantsDark(job, L) and hands the leg to stand(job, L, after[, { dark: minutes }]); legsDraw calls draw(j, ...)
   once a frame. Nothing in the map page.
   [bb] Battle Brothers' Patrol: visit the settlements; the visit is a click. Its contracts that make you wait (the ambush, the watch)
   run the map's clock while the party stands. Ours: the waiting is time he watches pass, and he can walk away from it.
   [analog horror] a cloth on a pole in the dead air at a gate; a fire nobody sits close to; prints in the dirt that go off at a walk;
   a torch on the back of a dead supermarket; trucks coming up a road with their lights off.
   Words are attempts, draft:true. Gates: gates/the_hour_at_the_gate_gate.js, gates/the_waits_stand_too_gate.js.
   Records: records/BOHEMIA_WORLD_TWENTY_THE_HOUR_AT_THE_GATE_12_2_26.md, records/BOHEMIA_WORLD_TWENTY_ONE_THE_WAITS_STAND_TOO_12_4_26.md.
   ==== */
(function (root) {
  'use strict';
  var GS = root.BohemiaGateStand = { on: true, data: null, S: null, log: [], drew: null, err: null, leftWalk: null, marks: 0 };
  try { fetch('../records/target/BOHEMIA_GATE_STAND.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (j && j.kinds) GS.data = j; }).catch(function () {}); } catch (e) {}

  var TIMER = null;
  function beatMs() { try { return typeof BEAT === 'number' ? BEAT : 500; } catch (e) { return 500; } }
  /* one block's minutes where he stands: the map's own walk clock (cityStepMins, the one place it is worked out) */
  function blockMins(x, y) { var m = 0; try { m = cityStepMins(x, y); } catch (e) { m = 0; } return m > 0 ? m : 10; }
  function kindOf(job) { var D = GS.data; return D && job && D.kinds[job.plays] || null; }
  function lookOf(job, mode) { var D = GS.data; return mode === 'dark' ? (D && D.dark) || null : kindOf(job); }
  function pick(list, n) { return list && list.length ? list[((n | 0) % list.length + list.length) % list.length] : ''; }
  function mins(m) { m = Math.max(1, Math.round(m)); return m >= 60 ? Math.floor(m / 60) + 'h' + (m % 60 ? ' ' + (m % 60) + ' min' : '') : m + ' min'; }
  /* a place out there is named in capitals on the job's plate; in a sentence it reads as a name: 'The Back of the Albertsons' */
  function named(s) {
    s = String(s || 'the place'); if (s !== s.toUpperCase()) return s;
    return s.toLowerCase().split(' ').map(function (w, i) { return i && /^(of|the|a|an|at|in|on|to|and)$/.test(w) ? w : w.charAt(0).toUpperCase() + w.slice(1); }).join(' ');
  }
  function words(key, S) {
    var D = GS.data, K = S.K || {}, list = (K.words && K.words[key]) || (D && D.words && D.words[key]), w = pick(list, (S.job.li | 0) + (S.beats | 0));
    var V = { town: String(S.town.name), place: String(S.town.name), client: String(S.job.from || 'the client'), left: mins(S.left) };
    return String(w || '').replace(/\{(\w+)\}('s)?/g, function (m, k, s) { var v = V[k]; if (v == null) return m; return s ? (/s$/i.test(v) ? v + "'" : v + "'s") : v; });   /* the Reds' gate, Mob's gate */
  }
  function say(line) { if (!line) return; try { travelSay(line); } catch (e) {} try { LOOP.said = (LOOP.said || []).concat([line]).slice(-12); } catch (e) {} }
  function held(job) { try { return LOOP.held.indexOf(job) >= 0; } catch (e) { return false; } }
  function legNow(job) { return job && job.legs ? job.legs[job.li | 0] || null : null; }
  function frameUp() { try { return !!(LOOP.frame && LOOP.frame.style.display === 'block'); } catch (e) { return false; } }
  function contact() { try { return !!LOOP.fighting || !!(typeof MEET !== 'undefined' && MEET && MEET.up) || !!(typeof CITY_CONTACT_POSTED !== 'undefined' && CITY_CONTACT_POSTED); } catch (e) { return false; } }
  /* the one-fight-a-step fuse (CITY_CONTACT_POSTED) is cleared by his next step; standing still, a fuse left from the fight before (the
     watch's first fight, then its small hours) is not a contact: the map's own rule, the camp's every hour (campStale: nothing up, the
     fuse cleared). MEASURED WORLD 21 12/4: without it the watch's small hours broke 'contact' on their first beat after the first fight */
  function fuseStale() { try { if (typeof campStale === 'function') campStale(); } catch (e) {} }
  function cardUp() { try { return !!(root.BohemiaRoadEvents && BohemiaRoadEvents.up && BohemiaRoadEvents.up()); } catch (e) { return false; } }
  function paused() { try { return typeof TRAVEL_SPEED === 'number' && TRAVEL_SPEED === 0; } catch (e) { return false; } }
  function speed() { try { return Math.max(1, Math.round(typeof TRAVEL_SPEED === 'number' && TRAVEL_SPEED > 0 ? TRAVEL_SPEED : 1)); } catch (e) { return 1; } }
  function night() { try { return !!isNight(); } catch (e) { return false; } }
  /* where the wait is: a town's gate is the town (loopTownAt); a place out there is the leg's own spot and name */
  function placeOf(L) {
    if (L.town) {
      var t = null; try { t = loopTownAt(L.x | 0, L.y | 0, 0); } catch (e) { t = null; }
      return t || { name: L.townName || L.name || 'the town', x: L.x | 0, y: L.y | 0, tier: null };
    }
    return { name: named(L.name || L.townName), x: L.x | 0, y: L.y | 0, tier: null, spot: true };
  }
  function note(o) { GS.log = GS.log.concat([o]).slice(-30); root.__GATE_STAND = GS.log; }
  /* the minutes a beat: the walk's block where he stands; a long wait no more than beats_most beats, never past the camp's hour a beat */
  function perBeat(total, x, y) {
    var D = GS.data || {}, b = blockMins(x, y), most = +D.beats_most || 0, camp = +D.camp_mins_a_beat || 60;
    return (most > 0 && total / b > most) ? Math.max(b, Math.min(camp, total / most)) : b;
  }

  /* the job module asks: does this leg's wait stand on the map? (any leg of a kind the data names: a town's gate, a spot, a road) */
  GS.wants = function (job, L) {
    return !!(GS.on && L && L.wait > 0 && !L.waited && kindOf(job));
  };
  /* ... and does the wait for dark stand? (any kind: the data's 'dark' block switches it) */
  GS.wantsDark = function (job, L) {
    return !!(GS.on && L && L.dark && !L.darked && GS.data && GS.data.dark);
  };
  GS.standing = function () { return !!GS.S; };
  GS.state = function () { var S = GS.S; return S ? { job: S.job.id, kind: S.job.plays, mode: S.mode, leg: S.job.li | 0, town: S.town.name, at: S.at.slice(), left: S.left, stood: S.total - S.left, total: S.total, per: S.per, beats: S.beats, held: S.held, into: S.into ? S.into.name : null, play: S.play } : null; };

  /* the leg is handed over: true = he stands now (the arrival stops here); false = already standing this leg (the world steps on).
     o.dark: the minutes to dark from now (the job module works it out from the clock, each time he arrives) */
  GS.stand = function (job, L, after, o) {
    var dark = !!(o && o.dark > 0), mode = dark ? 'dark' : 'wait', S = GS.S;
    if (S && S.job === job && S.L === L && S.mode === mode) return false;
    try { if (GS.leftWalk && typeof TRAVEL !== 'undefined' && TRAVEL === GS.leftWalk) return false; } catch (e) {}   /* the walk he left the gate on never stops him at it again (along the town's edge) */
    if (S) brk('another');
    var total = dark ? +o.dark : +L.wait;
    var left = dark ? total : ((L.waitLeft != null && L.waitLeft > 0) ? +L.waitLeft : +L.wait), back = dark ? (L.darkStood | 0) > 0 : left < +L.wait;
    var town = placeOf(L), wa = root.__WALK_ARRIVING || null, into = null, play = null;
    if (L.town) {
      try { var tt = (typeof TRAVEL !== 'undefined' && TRAVEL && TRAVEL.town) || (wa && wa.town) || null; if (tt && tt.name === town.name) into = { name: tt.name, x: tt.x | 0, y: tt.y | 0, tier: tt.tier || town.tier }; } catch (e) {}
      try { if (!into && typeof MEET_INTO_TOWN !== 'undefined' && MEET_INTO_TOWN) into = { name: town.name, x: town.x, y: town.y, tier: town.tier }; } catch (e) {}   /* a tap on the town where he stands is a walk into it too */
    }
    try { if (root.MAP_PLAY && MAP_PLAY.job === job.id) { play = MAP_PLAY.job; MAP_PLAY.job = null; } } catch (e) {}   /* the PLAY chain waits for the hour (it would walk him off the gate) */
    try { travelStop(); } catch (e) {}
    var at = [city.x | 0, city.y | 0];
    GS.S = S = { job: job, L: L, after: after, mode: mode, K: lookOf(job, mode), left: left, total: total, per: perBeat(total, at[0], at[1]), at: at, town: town, into: into, play: play, beats: 0, held: 0, spent: 0, t0: Date.now(), m0: clockNow(), road: null };
    if (!dark) L.waitLeft = left;
    say(words(back ? 'back' : 'up', S));
    note({ ev: back ? 'back' : 'up', mode: mode, kind: job.plays, job: job.id, leg: job.li | 0, town: town.name, left: left, per: Math.round(S.per * 100) / 100, at: S.at.slice(), m: S.m0, into: into ? into.name : null, play: !!play });
    clearInterval(TIMER); TIMER = setInterval(tick, beatMs());
    try { render(); } catch (e) {}
    return true;
  };
  function clockNow() { try { return (T.day | 0) * 1440 + (+T.min || 0); } catch (e) { return null; } }   /* a read for the log only: nightfall turns T.day without taking T.min back, so differences across 22:00 are not minutes (the minutes stood are S.spent) */

  /* one beat where he stands */
  function tick() {
    var S = GS.S; if (!S) { clearInterval(TIMER); TIMER = null; return; }
    try {
      if (!held(S.job) || legNow(S.job) !== S.L) { end('gone'); return; }
      fuseStale();
      if (contact()) { brk('contact'); return; }
      if (typeof TRAVEL !== 'undefined' && TRAVEL) { GS.leftWalk = TRAVEL; brk('travel'); return; }
      if ((city.x | 0) !== S.at[0] || (city.y | 0) !== S.at[1]) { brk('travel'); return; }
      if (frameUp()) { brk('went in'); return; }
      if (typeof CAMP !== 'undefined' && CAMP && CAMP.on) { brk('camp'); return; }
      if (cardUp() || paused()) { S.held++; return; }   /* a question or the pause pad holds the hour (no minutes, no world) */
      S.beats++;
      var blk = blockMins(S.at[0], S.at[1]);
      for (var k = speed(); k > 0 && S.left > 0.01; k--) {
        var m = Math.min(S.left, S.per);
        try { advance(m); } catch (e) {}
        S.left = Math.max(0, S.left - m); if (S.mode === 'wait') S.L.waitLeft = S.left; S.spent += m;
        /* the world's step for every block of time he stood (the camp does six an hour) */
        for (var n = Math.max(1, Math.round(m / blk)); n > 0; n--) {
          try { meetWalk(function () { mapStepWorld(); }); } catch (e) {}
          if (contact()) { brk('contact'); return; }
        }
      }
      if (S.left <= 0.01 || (S.mode === 'dark' && night())) { done(); return; }
      try { render(); } catch (e) {}
    } catch (e) { GS.err = String(e && e.message || e); }
  }
  function stop() { clearInterval(TIMER); TIMER = null; var S = GS.S; GS.S = null; return S; }
  function done() {
    var S = stop(); if (!S) return;
    var stood = S.spent;
    if (S.mode === 'wait') S.L.waitLeft = 0;
    else { stood += S.L.darkStood | 0; S.L.darkStood = 0; }
    note({ ev: 'done', mode: S.mode, kind: S.job.plays, job: S.job.id, leg: S.job.li | 0, town: S.town.name, beats: S.beats, held: S.held, ms: Date.now() - S.t0, mins: Math.round(S.spent * 100) / 100, into: S.into ? S.into.name : null });
    var r = false; try { r = S.after ? S.after(stood) : false; } catch (e) { GS.err = String(e && e.message || e); }
    if (r === true) return;   /* a card or a fight came after the wait: that comes first */
    if (S.into) { try { meetWalk(function () { loopArrived([city.x, city.y], S.into); }); } catch (e) {} return; }   /* he was walking into the town: it opens now */
    if (S.play) { try { MAP_PLAY.job = S.play; mapPlayArrived(S.play); } catch (e) {} }
    try { render(); } catch (e) {}
  }
  function brk(why) {
    var S = stop(); if (!S) return;
    if (S.mode === 'wait') S.L.waitLeft = S.left;
    else { S.L.darkStood = (S.L.darkStood | 0) + Math.round(S.spent); }
    note({ ev: 'broke', mode: S.mode, kind: S.job.plays, why: why, job: S.job.id, leg: S.job.li | 0, town: S.town.name, left: S.left, stood: S.total - S.left, beats: S.beats });
    if (why !== 'another' && why !== 'contact') say(words('broke', S));
    try { if (typeof saveNow === 'function') saveNow('contract:gate'); } catch (e) {}
  }
  function end(why) { var S = stop(); if (S) note({ ev: 'end', why: why, job: S.job.id }); }
  GS.brk = brk;

  /* ---------------------------------------------------------------- the art it borrows (loaded the first time it is drawn) */
  var KIT = { state: 0, j: null, im: null };
  function kit() {   /* the camp's own pieces (CAMP TWO's kit: the fire's six keys) */
    if (!KIT.state) { KIT.state = 1; try { fetch('camp_two/kit.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !j.pieces) { KIT.state = 3; return; } var im = new Image(); im.decoding = 'async';
      im.onload = function () { KIT.j = j; KIT.im = im; KIT.state = 2; try { render(); } catch (e) {} }; im.onerror = function () { KIT.state = 3; }; im.src = 'camp_two/kit.png'; }).catch(function () { KIT.state = 3; }); } catch (e) { KIT.state = 3; } }
    return KIT.state === 2 ? KIT : null;
  }
  function manPx() { return 56 * (typeof MAP_CREW_K !== 'undefined' ? MAP_CREW_K.body : MAP_PERSON_K * MAP_PEOPLE_K) * 100 / 112; }
  function foot(gx, gy, ox, oy) { var s = iso(gx, gy, ox, oy); return { sx: s.sx, fy: s.sy + TH / 2 - mapStandLift(Math.round(gx), Math.round(gy)) + 2 }; }
  function blit(draw, x0, y0, w, h, gx, gy) { MAP_DEPTH.ref = mapDepthRef(gx, gy); try { mapDepthBlit(draw, x0, y0, w, h, true); } finally { MAP_DEPTH.ref = null; } }
  function paved(x, y) { return !!(root.BohemiaTraffic && BohemiaTraffic.paved && BohemiaTraffic.paved(x, y)); }   /* the road's own read (slices/bohemia_map_traffic.js), one place */
  function walkable(x, y) { try { return !!cityWalkable(x, y); } catch (e) { return false; } }
  /* the road through where he lies: the longest straight run of paved blocks out of his block (the convoy comes along it) */
  function roadOut(x, y) {
    var DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]];
    var longest = function (ok) { var best = null; DIRS.forEach(function (d) { var run = 0; for (var k = 1; k <= 6 && ok(x + d[0] * k, y + d[1] * k); k++) run = k; if (run > 0 && (!best || run > best.run)) best = { d: d, run: run }; }); return best; };
    return longest(paved) || longest(walkable) || { d: [1, 0], run: 3 };   /* the paved road first (an ambush leg is put on one), else the way he could walk */
  }
  /* which way from where he stands: the next place the job goes (where the thieves went), else away from the client */
  function wayOn(S) {
    var j = S.job, N = j.legs && j.legs[(j.li | 0) + 1], tx, ty;
    if (N && N.go !== 'client' && N.x != null && (N.x !== S.at[0] || N.y !== S.at[1])) { tx = N.x - S.at[0]; ty = N.y - S.at[1]; }
    else if (j.fromAt) { tx = S.at[0] - j.fromAt.x; ty = S.at[1] - j.fromAt.y; }
    else { tx = 1; ty = 0; }
    var l = Math.hypot(tx, ty) || 1; return { vx: tx / l, vy: ty / l, far: Math.hypot(tx, ty) };
  }

  /* ---------------------------------------------------------------- the looks */
  var LOOKS = {
    /* the camp's own fire at the front-left of his men (toward the camera, so his crew never stands on it), the six keys on the beat, its
       light at night (CAMP TWO's drawAt, the same pieces); placed at his men's size off his feet: the person never grows with the zoom */
    fire: function (S, p, fy, side, bt, kp, drew) {
      var K = kit(); if (!K) { drew.fire = 'loading'; return; }
      var key = 'fire_' + (((bt | 0) % 6) + 6) % 6, e = K.j.pieces[key] || K.j.pieces.fire_0; if (!e) return;
      var man = manPx(), z = man / (K.j.man_px || 98), r = e.rect, fx = p.sx - side * man * 0.66, ffy = fy + man * 0.16;   /* front-left of his crew, clear of the place's plate under his feet */
      var x0 = mapSnap(fx - e.foot[0] * z), y0 = mapSnap(ffy - e.foot[1] * z), w = r[2] * z, h = r[3] * z;
      if (night()) { var fl = 0.85 + 0.15 * Math.sin(bt * Math.PI), R = 140 * z * fl, gr = g.createRadialGradient(fx, ffy - 4 * z, 4, fx, ffy - 4 * z, R);
        gr.addColorStop(0, 'rgba(255,150,60,.30)'); gr.addColorStop(1, 'rgba(255,120,40,0)'); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = gr;
        g.beginPath(); g.ellipse(fx, ffy - 4 * z, R, R * 0.55, 0, 0, 7); g.fill(); g.restore(); drew.glow = true; }
      blit(function () { g.imageSmoothingEnabled = false; g.drawImage(K.im, r[0], r[1], r[2], r[3], x0, y0, w, h); }, x0, y0, w, h, S.at[0] + 0.4, S.at[1] + 0.4);
      drew.fire = key; drew.fireAt = [Math.round(fx), Math.round(ffy)];
    },
    /* boot prints and a drag mark read out of the dirt toward where they went, further as the minutes run: the prints pale (the dust
       kicked up reads on asphalt and on dirt), the drag a dark groove beside them, at his men's size */
    tracks: function (S, p, fy, side, bt, kp, drew, fr) {
      var W = wayOn(S), man = manPx(), reach = Math.min(2.6, Math.max(1, W.far - 0.5)) * (0.3 + 0.7 * fr), step = Math.max(0.08, man * 0.2 / Math.max(8, TW)), n = Math.floor(reach / step), px = -W.vy, py = W.vx;
      var from = Math.max(0.35, man * 0.5 / Math.max(8, TW)), pr = Math.max(1.8, man * 0.068), chunk = 5, prints = 0;
      var at = function (k, o) { return foot(S.at[0] + W.vx * (from + k * step) + px * o, S.at[1] + W.vy * (from + k * step) + py * o, S.ox, S.oy); };
      for (var c0 = 0; c0 < n; c0 += chunk) {
        var c1 = Math.min(n - 1, c0 + chunk - 1), a = at(c0, 0), b = at(c1, 0), pad = pr * 4;
        var x0 = Math.min(a.sx, b.sx) - pad, y0 = Math.min(a.fy, b.fy) - pad, w = Math.abs(a.sx - b.sx) + pad * 2, h = Math.abs(a.fy - b.fy) + pad * 2;
        blit((function (c0, c1) { return function () {
          g.save(); g.lineCap = 'round';
          g.strokeStyle = 'rgba(30,22,14,0.6)'; g.lineWidth = Math.max(1.2, pr * 0.8); g.beginPath();   /* the drag mark: something heavy between them */
          for (var i = c0; i <= c1; i++) { var q = at(i, 0.02); if (i === c0) g.moveTo(q.sx, q.fy); else g.lineTo(q.sx, q.fy); }
          g.stroke();
          for (var k = c0; k <= c1; k++) { var o = (k % 2 ? 1 : -1) * Math.max(0.05, pr * 2.2 / Math.max(8, TW)), t = at(k, o);
            g.fillStyle = 'rgba(20,14,8,0.55)'; g.beginPath(); g.ellipse(t.sx + 0.6, t.fy + 0.6, pr, pr * 0.5, 0, 0, 7); g.fill();
            g.fillStyle = 'rgba(226,208,170,0.85)'; g.beginPath(); g.ellipse(t.sx, t.fy, pr, pr * 0.5, 0, 0, 7); g.fill(); }
          g.restore(); }; })(c0, c1), x0, y0, w, h, S.at[0] + W.vx * (from + c1 * step), S.at[1] + W.vy * (from + c1 * step));
        prints += c1 - c0 + 1;
      }
      drew.tracks = prints; drew.way = [Math.round(W.vx * 100) / 100, Math.round(W.vy * 100) / 100];
    },
    /* a torch beam from his man's hand sweeping the ground in front of the crew (toward the camera, so his men never stand in it), slow,
       on the beat; at his men's size */
    beam: function (S, p, fy, side, bt, kp, drew) {
      var man = manPx(), hx = p.sx + side * man * 0.22, hy = fy - man * 0.5, sw = Math.sin((bt % 8) / 8 * Math.PI * 2), ang = Math.PI / 2 - side * 0.35 + sw * 0.7;
      var len = man * 1.5, gx = hx + Math.cos(ang) * len, gy = fy + Math.sin(ang) * len * 0.45, wide = man * 0.36;
      var nx = -Math.sin(ang), ny = Math.cos(ang) * 0.45, a = night() ? 0.55 : 0.32;
      g.save(); g.globalCompositeOperation = 'lighter';
      var gr = g.createLinearGradient(hx, hy, gx, gy); gr.addColorStop(0, 'rgba(255,236,190,' + a + ')'); gr.addColorStop(1, 'rgba(255,236,190,' + (a * 0.25) + ')');
      g.fillStyle = gr; g.beginPath(); g.moveTo(hx, hy); g.lineTo(gx + nx * wide, gy + ny * wide); g.lineTo(gx - nx * wide, gy - ny * wide); g.closePath(); g.fill();
      var pg = g.createRadialGradient(gx, gy, 2, gx, gy, wide * 1.2); pg.addColorStop(0, 'rgba(255,240,200,' + a + ')'); pg.addColorStop(1, 'rgba(255,240,200,0)');
      g.fillStyle = pg; g.beginPath(); g.ellipse(gx, gy, wide * 1.2, wide * 0.55, 0, 0, 7); g.fill();
      g.restore(); drew.beam = Math.round(sw * 100) / 100; drew.beamAt = [Math.round(gx), Math.round(gy)];
    },
    /* the convoy's trucks coming up the road toward the cut as the minutes run (the escort job's truck, the same sheet) */
    convoy: function (S, p, fy, side, bt, kp, drew, fr) {
      var K = S.K || {}, from = +K.convoy_from || 0.3; if (fr < from) { drew.convoy = 0; return; }
      var C = typeof mapCaravanSheet === 'function' ? mapCaravanSheet() : null; if (!C) { drew.convoy = 'loading'; return; }
      if (!S.road) S.road = roadOut(S.at[0], S.at[1]);
      var R = S.road, d0 = Math.max(3, R.run + 0.5), u = Math.min(1, (fr - from) / Math.max(0.01, 1 - from)), lead = d0 + (1.4 - d0) * u;
      var face = MAP_FACE_OF[(-R.d[0]) + ',' + (-R.d[1])] || 'S', q = C.j.cells[face] || C.j.cells.SW, man = 56 * MAP_PERSON_K * MAP_PEOPLE_K * 100 / 112, z = man / (C.j.man_px || 98), n = 0;
      [lead + 1.15, lead].forEach(function (dd) {
        var gx = S.at[0] + R.d[0] * dd, gy = S.at[1] + R.d[1] * dd;
        try { if (typeof fogHides === 'function' && fogHides(Math.round(gx), Math.round(gy))) return; } catch (e) {}
        var f = foot(gx, gy, S.ox, S.oy), x0 = mapSnap(f.sx - q[4] * z), y0 = mapSnap(f.fy - q[5] * z), w = q[2] * z, h = q[3] * z;
        blit(function () { g.imageSmoothingEnabled = false; g.drawImage(C.im, q[0], q[1], q[2], q[3], x0, y0, w, h); }, x0, y0, w, h, gx, gy); n++;
      });
      drew.convoy = n; drew.lead = Math.round(lead * 100) / 100; drew.road = R.d.slice();
    }
  };
  /* THE KILL, where it lies from the moment the job is his until the leg is done (the carcass module's own picture of a beast on its
     side, at the map's scale, no plate, no words; nothing circles it, rule 431(a)(f)) */
  function killMark(j, L, ox, oy, kp, drew) {
    var C = root.BohemiaCarcass; if (!C || !C.heapAt) return;
    var K = kindOf(j) || {}, man = manPx();
    try { if (typeof fogHides === 'function' && fogHides(L.x | 0, L.y | 0)) return; } catch (e) {}
    var f = foot(L.x, L.y, ox, oy); f.sx -= man * 0.95; f.fy += man * 0.3;   /* off his crew's left and a step toward the camera: his men stand beside it, never on it */
    if (f.sx < -120 || f.sx > CVW + 120 || f.fy < -80 || f.fy > CVH + 120) return;
    var bx = C.heapAt(K.beast || 'bison', f.sx, f.fy); if (bx) { GS.marks++; drew.kill = { beast: K.beast || 'bison', sx: Math.round(f.sx), fy: Math.round(f.fy), w: Math.round(bx.w) }; }
  }

  /* ---------------------------------------------------------------- the drawing (legsDraw, once a frame, per legs job) */
  GS.draw = function (j, ox, oy, bt, kp) {
    if (root.__MAP_BARE) return;
    var S = GS.S, drew = null;
    try {
      /* a mark the kind leaves on the map while its leg is the one he is on (the kill where it lies) */
      var KJ = kindOf(j), Lm = KJ && KJ.mark ? legNow(j) : null;
      if (Lm && !Lm.done && Lm.wait && !Lm.waited && Lm.x != null && KJ.mark === 'kill') { drew = { mark: 'kill' }; killMark(j, Lm, ox, oy, kp, drew); }
    } catch (e) { GS.err = String(e && e.message || e); }
    if (!S || S.job !== j) { if (drew && drew.kill) GS.drew = drew; return; }
    try {
      var x = S.at[0], y = S.at[1], p = iso(x, y, ox, oy);
      if (p.sx < -80 || p.sx > CVW + 80 || p.sy < -100 || p.sy > CVH + 100) return;
      if (typeof fogHides === 'function' && fogHides(x, y)) return;
      S.ox = ox; S.oy = oy;
      var K = S.K || {}, fy = p.sy + TH / 2 - mapStandLift(x, y) + 2, t = S.town, q = iso(t.x, t.y, ox, oy);
      var man = manPx();
      var stood = S.total - S.left, side = (t.spot ? 1 : (q.sx >= p.sx ? 1 : -1)), fr = Math.max(0, Math.min(1, stood / (S.total || 1)));
      drew = drew || {}; drew.at = [x, y]; drew.mode = S.mode; drew.kind = j.plays; drew.folk = 0; drew.pole = null; drew.arc = 0; drew.face = null;
      /* the time stood on the ground round his men's feet: a faint ring and the part stood, in the kind's colour (the next place's amber;
         the night's blue for the dark) */
      var rx = 24 * kp, ry = rx * 0.38;
      g.save(); g.lineWidth = Math.max(1.5, 2 * kp);
      g.strokeStyle = 'rgba(16,12,8,0.55)'; g.beginPath(); g.ellipse(p.sx, fy + 1, rx, ry, 0, 0, 7); g.stroke();
      if (fr > 0) { g.strokeStyle = K.ring || '#f0b44c'; g.globalAlpha = 0.9; g.beginPath(); g.ellipse(p.sx, fy + 1, rx, ry, 0, -Math.PI / 2, -Math.PI / 2 + fr * Math.PI * 2); g.stroke(); }
      g.restore(); drew.arc = Math.round(fr * 100); drew.ring = K.ring || '#f0b44c';
      /* the kind's own look (data: kinds.<kind>.look) */
      (K.look || []).forEach(function (name) { var f = LOOKS[name]; if (f) { try { f(S, p, fy, side, bt, kp, drew, fr); } catch (e) { GS.err = name + ': ' + String(e && e.message || e); } } });
      /* the town's own people come out to look: a step out of the town toward his crew, facing him, one more each quarter hour */
      var F = K.townsfolk || null;
      if (F && !t.spot && typeof mapPeopleOf === 'function' && mapPeopleOf('crowd', 0) && (typeof mapShows !== 'function' || mapShows('townsfolk', x, y))) {   /* WORLD 28 12/6 (rule 536(f)): the one sight (he stands here, so they are in it) */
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
        spots.forEach(function (s) { if (mapPersonDraw(mapPeopleOf('crowd', seed + s.i), face, bt + s.i * 2, s.sx, s.fy, null)) drew.folk++; });   /* sight: asked above, mapShows('townsfolk') (rule 536(f)) */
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
