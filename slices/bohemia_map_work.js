/* ==== THE CITY GOES TO WORK AND THE CARAVAN DRIVES, AS A MODULE (WORLD 18, 11/30/26: WORLD 16's NEXT (3), VAMILY rule 495(c)) ====
   Folded out of slices/BOHEMIA_CITY_WORLD.html word for word: the two patch blocks WORLD 16 wrote into the map page on 11/27 (the map's
   commuters, wagons and collectors; the caravan's truck and its raiders) live here now, and the page loads this file after its own
   script (the patch count only goes down: gates/the_patch_layers_only_go_down_gate.js). Every name stays global as it was (the job kinds,
   the traffic and the gates call them by name); the page's three callers ask whether this file has landed before they use it.
   Its records: records/BOHEMIA_WORLD_SIXTEEN_THE_CITY_GOES_TO_WORK_11_27_26.md, records/BOHEMIA_WORLD_SIXTEEN_THE_CARAVAN_DRIVES_11_27_26.md.
   ==== */
/* ==== __THE_CITY_GOES_TO_WORK__ (WORLD 16, 11/27/26; VAMILY rule 485(b)(c), Paolo 11/26: 'Lets go cyberpunk vibes but their world has
   a running economy vibes!'; ECONOMY THREE's calls for this lane, records/BOHEMIA_ECONOMY_THREE_THE_RUNNING_CITY_11_27_26.md s3; record
   records/BOHEMIA_WORLD_SIXTEEN_THE_CITY_GOES_TO_WORK_11_27_26.md). The money moves where he can see it, built on what already walks on
   this map (rule 480(b)), nothing beside it, nothing that pops up (32a), no icon (473):
   (1) THE CROWD GOES TO WORK. The three people at each of the valley's crowds (where its two hundred live) are two who work and one who
       keeps the house. From about 06:15 the two walk the streets to the nearest town (its stalls open at 06:00, ECONOMY THREE's day), go
       in, and from about 16:00 walk home; by night all three are home. Sarajevo walked hours for work and water; a walk over two and a
       half hours each way is no commute (MAP_WORK.capMin), so a crowd that far from any town works at home.
   (2) THE CARAVAN PULLS ITS WAGON. A caravan (bohemia_parties.js' agenda) pulls STAFF 2's wagon, loaded on the way out with what it
       carries, empty on the way home (Battle Brothers: a caravan carries a town's goods to the next; ours you can see full or empty).
   (3) THE COLLECTOR WALKS HIS BLOCKS. Once the stalls shut (20:00), the gang that holds a crowd's ground sends a man from its seat to
       that crowd's street; he stands at their door a while and walks home (Moscow 1992: the kiosks paid the racket 'kind of like an
       insurance policy'). A seat more than two and a half hours' walk away sends nobody.
   EVERY PLACE IS THE CLOCK'S: where each of them is comes from the map's day and minute and the valley alone, so nothing is saved,
   nothing ticks between draws, the same hour draws the same street on every phone, and when the clock stops they stand. They walk the
   streets at the walked surface's own minutes a block (a paved block at half the open ground's, as he does, without his scout), glide
   as the parties do (partyGlidePos) and walk behind what stands in front of them (the parties' depth). THE FRAME BUDGET (rule 480): the commuters ARE the crowd's people (no man is added: a man on the
   road is one not standing at home, the same picture and seat), a man at work is drawn by nobody, the routes are found once a valley
   a crowd at a time in idle time (MAP_WORK.ms, .slices), and the wagon is a 2.9 MB pack of the wagon's own cells (tools/bohemia_world_sixteen_pack_the_caravan_wagon.py; the
   whole sheet is 6.6 MB, rule 484). MAP_WORK.on / .wagon / .collect = false is the way before, a part at a time. ==== */
var MAP_WORK = { on: true, wagon: true, collect: true, capMin: 150, key: null, plan: null, build: null, ms: 0, slices: 0, built: 0, w: { state: 0, j: null, im: null } };
try { window.MAP_WORK = MAP_WORK; } catch (_e) {}
function mapWorkHash(a, b, c, d){ var h = mapHash(a * 31 + (c | 0), b * 17 + (d | 0) * 7919); h ^= h >>> 16; h = Math.imul(h, 2246822507) >>> 0; return (h ^ (h >>> 13)) >>> 0; }
/* THE GROUND'S MINUTES, once a valley: what a block costs a person on foot by the walked surface's own rule (a paved block at
   PAVED_SPEED, rough going by TERRAIN_GOING; his scout and his job's pace are his, not theirs), Infinity where nobody walks */
function mapWorkGround(n){
  var G = new Float32Array(n * n), base = (typeof MIN_PER_CELL === 'number' ? MIN_PER_CELL : 0.084) * (typeof FN === 'number' ? FN : 128);
  for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
    var k = y * n + x, f = 1, t = null;
    if (!cityWalkable(x, y)) { G[k] = Infinity; continue; }
    try { t = om.at(x, y); } catch (_e) {}
    if (t && CITY_PAVED[t.district]) f = PAVED_SPEED.factor; else if (t && TERRAIN_GOING[t.district] && TERRAIN_GOING.on !== false) f = TERRAIN_GOING[t.district];
    G[k] = base * f;
  }
  return G;
}
/* from a crowd's block, the quickest walk by those minutes (the routes' own rules: N E S W first, never a corner cut) to the edge of
   every town within `cap` minutes: { faction: [path, minutes to each block of it] } */
function mapWorkSearch(G, n, ax, ay, goals, cap){
  var k0 = ay * n + ax, cost = new Map(), from = new Map(), done = new Set(), H = [], found = {};
  var wk = function(x, y){ return x >= 0 && y >= 0 && x < n && y < n && G[y * n + x] < Infinity; };
  var push = function(c, k){ H.push(c, k); var i = (H.length >> 1) - 1; while (i > 0) { var p = (i - 1) >> 1; if (H[p * 2] <= H[i * 2]) break; var a = H[p * 2], b = H[p * 2 + 1]; H[p * 2] = H[i * 2]; H[p * 2 + 1] = H[i * 2 + 1]; H[i * 2] = a; H[i * 2 + 1] = b; i = p; } };
  var pop = function(){ var c = H[0], k = H[1], lc = H[H.length - 2], lk = H[H.length - 1]; H.length -= 2; if (H.length) { H[0] = lc; H[1] = lk; var i = 0, m = H.length >> 1; for (;;) { var l = 2 * i + 1, r = l + 1, s2 = i; if (l < m && H[l * 2] < H[s2 * 2]) s2 = l; if (r < m && H[r * 2] < H[s2 * 2]) s2 = r; if (s2 === i) break; var a = H[s2 * 2], b = H[s2 * 2 + 1]; H[s2 * 2] = H[i * 2]; H[s2 * 2 + 1] = H[i * 2 + 1]; H[i * 2] = a; H[i * 2 + 1] = b; i = s2; } } return [c, k]; };
  cost.set(k0, 0); from.set(k0, -1); push(0, k0);
  while (H.length) {
    var e = pop(), c = e[0], k = e[1]; if (done.has(k)) continue; done.add(k);
    if (c > cap) break;
    var gl = k !== k0 ? goals.get(k) : null;
    if (gl) gl.forEach(function(f){ if (!found[f]) { var path = [], q = k; while (q !== -1) { path.push(q); q = from.get(q); } path.reverse();
      found[f] = path.map(function(i2){ return [i2 % n, (i2 / n) | 0, cost.get(i2)]; }); } });
    var x = k % n, y = (k / n) | 0;
    for (var o = 0; o < ROUTE_ORDER.length; o++) {
      var D = DIRS[ROUTE_ORDER[o]], nx = x + D[0], ny = y + D[1], kk = ny * n + nx;
      if (!wk(nx, ny) || done.has(kk) || routeCutsCorner(x, y, D[0], D[1], wk)) continue;
      var nc = c + G[kk] + (D[0] && D[1] ? ROUTE_DIAG_HAIR : 0);
      if (!(nc < (cost.has(kk) ? cost.get(kk) : Infinity))) continue;
      cost.set(kk, nc); from.set(kk, k); push(nc, kk);
    }
  }
  return found;
}
/* the valley's commutes and rounds, found once a valley (its key is the parties' own), A CROWD AT A TIME IN IDLE TIME so finding them
   never costs a frame (rule 480(d)); until they are found everybody is home, as before */
function mapWorkPlan(){
  var key = seed + ':' + ((om && om.n) | 0) + ':' + (typeof WORLD_SEED !== 'undefined' ? WORLD_SEED : '');
  if (MAP_WORK.key === key && MAP_WORK.plan) return MAP_WORK.plan;
  var B = MAP_WORK.build;
  if (!B || B.key !== key) {
    var pg = null, seats = null; try { pg = pplGrid(); seats = turfSeats(); } catch (_e) {}
    if (!pg || !seats || !seats.length || typeof cityWalkable !== 'function') return null;
    var n = om.n | 0, goals = new Map(), todo = [];
    seats.forEach(function(st){ for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) { var x = st.x + dx, y = st.y + dy; if (x < 0 || y < 0 || x >= n || y >= n) continue; var k = y * n + x; (goals.get(k) || (goals.set(k, []), goals.get(k))).push(st.faction); } });
    for (var py = 0; py < pg.n; py++) for (var px = 0; px < pg.n; px++) if (pg.zone[py * pg.n + px] === 'cluster') { var cx = px * pg.NB + (pg.NB >> 1), cy = py * pg.NB + (pg.NB >> 1); if (cx < n && cy < n) todo.push([px, py, cx, cy]); }
    B = MAP_WORK.build = { key: key, n: n, G: null, goals: goals, todo: todo, i: 0, plan: { homes: [], by: {} }, ms: 0, slices: 0, asked: false };
  }
  if (!B.asked) { B.asked = true; mapWorkBuildLater(B); }
  return null;
}
function mapWorkBuildLater(B){
  var go = function(dl){
    if (MAP_WORK.build !== B) return;
    var t0 = performance.now();
    try {
      if (!B.G) { B.G = mapWorkGround(B.n); B.unit = Math.max(B.unit | 0, performance.now() - t0); }
      else {
        do {
          var tu = performance.now(), c = B.todo[B.i++], H = { px: c[0], py: c[1], cx: c[2], cy: c[3], h0: mapHash(c[0], c[1]), work: null, holder: null, round: null };
          try { var t = turfAt(c[2], c[3]); H.holder = t && t.faction || null; } catch (_e) {}
          var F = mapWorkSearch(B.G, B.n, c[2], c[3], B.goals, MAP_WORK.capMin), best = null;
          for (var f in F) if (!best || F[f][F[f].length - 1][2] < best[best.length - 1][2]) best = F[f];
          H.work = best; H.round = (H.holder && F[H.holder] && F[H.holder].length >= 3) ? F[H.holder] : null;
          B.plan.homes.push(H); B.plan.by[c[0] + ',' + c[1]] = H; B.unit = Math.max(B.unit || 0, performance.now() - tu);
        } while (B.i < B.todo.length && dl && dl.timeRemaining && dl.timeRemaining() > 6);
      }
    } catch (_e) { B.err = String(_e && _e.message || _e); }
    B.ms += performance.now() - t0; B.slices++;
    if (B.i < B.todo.length && !B.err) return mapWorkBuildLater(B);
    MAP_WORK.ms = Math.round(B.ms * 10) / 10; MAP_WORK.slices = B.slices; MAP_WORK.unit = Math.round((B.unit || 0) * 10) / 10;   /* the longest piece of work one slice cannot split (the ground, or one crowd's search) */ MAP_WORK.built++; MAP_WORK.key = B.key; MAP_WORK.plan = B.plan;
    try { mapBarsRepaint(); } catch (_e) {}   /* one draw on the next frame: the crowd steps out if the hour says so */
  };
  try { if (typeof requestIdleCallback === 'function') { requestIdleCallback(go, { timeout: 1500 }); return; } } catch (_e) {}
  setTimeout(go, 30);
}
/* where a walk's walker stands `e` minutes into it (back: from its far end): the block (whole: the glide walks between them) and the
   way he faces */
function mapWorkOn(path, e, back){
  var L = path.length - 1, T0 = path[0][2], tot = path[L][2] - T0, k = 0;
  if (!back) { while (k < L && path[k + 1][2] - T0 <= e) k++; }
  else { k = L; while (k > 0 && tot - (path[k - 1][2] - T0) <= e) k--; }
  var s = back ? -1 : 1, a = k, b = k + s;
  if (b < 0 || b > L) { a = k - s; b = k; }   /* at the end of the walk he still faces the way he came */
  if (a < 0 || a > L) a = b = k;
  var dx = Math.sign(path[b][0] - path[a][0]), dy = Math.sign(path[b][1] - path[a][1]);
  return { x: path[k][0], y: path[k][1], face: MAP_FACE_OF[dx + ',' + dy] || 'S' };
}
function mapWorkClock(){ var d = 1, m = 0; try { d = T.day | 0; m = +T.min || 0; } catch (_e) {} return { d: d, m: m }; }
/* worker i (0 or 1) of a crowd at this clock: 'home', 'work', or where he walks */
function mapWorkerNow(H, i, C){
  if (!MAP_WORK.on || !H || !H.work || i > 1) return 'home';
  var P = H.work, W = P[P.length - 1][2], h = mapWorkHash(H.px, H.py, i + 1, C.d), h2 = mapWorkHash(H.py, H.px, i + 5, C.d);
  var leave = (DAY.WAKE_MIN | 0) + 15 + (h % 75), arrive = leave + W, off = Math.max(arrive + 300, 16 * 60 + (h2 % 90)), home = off + W;
  if (C.m < leave || C.m >= home) return 'home';
  if (C.m < arrive) return mapWorkOn(P, C.m - leave, false);
  if (C.m < off) return 'work';
  return mapWorkOn(P, C.m - off, true);
}
/* the collector of a crowd's ground at this clock: null, or where he walks or stands (at their door: the walk's first block out) */
function mapCollectorNow(H, C){
  if (!MAP_WORK.on || !MAP_WORK.collect || !H || !H.round || !H.holder) return null;
  var R = H.round.slice(1), W = R[R.length - 1][2] - R[0][2], at = 20 * 60 + (mapWorkHash(H.px, H.py, 9, C.d) % 45), stay = 25;   /* seat to door and back; the door is the street outside their block */
  var go = at - W, done = at + stay + W;
  if (C.m < go || C.m >= done) return null;
  if (C.m < at) { var o = mapWorkOn(R, C.m - go, true); o.walk = true; return o; }
  if (C.m < at + stay) { var P = H.round, dx = Math.sign(P[0][0] - P[1][0]), dy = Math.sign(P[0][1] - P[1][1]); return { x: P[1][0], y: P[1][1], face: MAP_FACE_OF[dx + ',' + dy] || 'S', walk: false, door: true }; }
  var o2 = mapWorkOn(R, C.m - at - stay, false); o2.walk = true; return o2;
}
/* is the crowd's spot i out (at work or on the road)? the crowd's own draw asks */
function mapWorkAway(px, py, i){
  if (!MAP_WORK.on || i > 1) return false;
  var P = mapWorkPlan(), H = P && P.by[px + ',' + py]; if (!H || !H.work) return false;
  return mapWorkerNow(H, i, mapWorkClock()) !== 'home';
}
/* the wagon a caravan pulls: STAFF 2's wagon cells, packed for the map */
function mapWagonSheet(){
  var W = MAP_WORK.w;
  if (!W.state) { W.state = 1; try { fetch('fight_rig/map_caravan_wagon.json').then(function(r){ return r.ok ? r.json() : null; }).then(function(j){ if (!j || !j.kinds) { W.state = 3; return; } var im = new Image(); im.decoding = 'async'; im.onload = function(){ W.j = j; W.im = im; W.state = 2; try { mapBarsRepaint(); } catch (_e) {} }; im.onerror = function(){ W.state = 3; }; im.src = 'fight_rig/' + j.kinds.wagon.file; }, function(){ W.state = 3; }); } catch (_e) { W.state = 3; } }
  return W.state === 2 ? W : null;
}
var MAP_WAGON_LOADS = ['food', 'food', 'gear', 'rounds', 'meds'];   /* what a caravan carries out, food first (the trade a collapse runs on); home, the wagon is empty */
function mapWagonOf(p, num){
  if (!MAP_WORK.on || !MAP_WORK.wagon || !p || p.agenda !== 'caravan') return null;
  var back = false; try { back = BohemiaParties.legOf(p) === 'back'; } catch (_e) {}
  return { load: back ? 'empty' : MAP_WAGON_LOADS[(num | 0) % MAP_WAGON_LOADS.length] };
}
function mapWagonPart(wg, f, sx, footY, which){
  var W = mapWagonSheet(); if (!W || !wg) return false;
  var cells = W.j.kinds.wagon.cells, set = cells[wg.load] || cells.empty, q = set && set[f] && set[f][which]; if (!q) return false;
  var man = 56 * MAP_PERSON_K * MAP_PEOPLE_K * 100 / 112, z = man / (W.j.man_px || 98);
  var x0 = mapSnap(sx + (q[4] - W.j.foot[0]) * z), y0 = mapSnap(footY + (q[5] - W.j.foot[1]) * z), w = q[2] * z, h = q[3] * z;
  mapDepthBlit(function(){ g.imageSmoothingEnabled = false; g.drawImage(W.im, q[0], q[1], q[2], q[3], x0, y0, w, h); }, x0, y0, w, h, true);   /* cut where a building stands in front, never outlined: the pale outline is how a MAN behind a wall is found, and a wagon is not looked for */
  if (which === 'back' && MAP_DREW && MAP_DREW.art) { MAP_DREW.art.wagons = (MAP_DREW.art.wagons | 0) + 1; (MAP_DREW.art.wagonLoads = MAP_DREW.art.wagonLoads || []).push(wg.load); }
  return true;
}
/* ---- __THE_CARAVAN_DRIVES__ (WORLD 16, 11/27/26; VAMILY rule 494(d), Paolo 11/27: 'I haven't seen one caravan quest... go from one
   city to another'; the rule: 'the caravan is a truck that follows his party town to town on the clock and raiders come for it on the
   road'; record records/BOHEMIA_WORLD_SIXTEEN_THE_CARAVAN_DRIVES_11_27_26.md). The escort job (slices/bohemia_job_kinds.js, JOBS 2's
   kinds) already walked its cargo a block behind him and sent raiders at it ahead on his road; on the glass the cargo was one small
   picture of the truck always facing south-west, 26 points wide, jumping a block at a time, and the raiders two men frozen mid-stride
   facing the camera, jumping a block at a time. NOW the map's side: the truck he voted UP drives behind his party in all eight
   facings (DIRECTION's master rig render with its contact shadow, packed by tools/bohemia_world_sixteen_the_caravan_truck_bake.py,
   0.86 MB decoded), at 0.6 of its true size beside his men (about one and a half men long), gliding block to block on the clock like
   every party, facing the way it rolls, a pixel of a bounce on the beat while it rolls; in depth with the city (cut where a building
   stands in front, and outlined there as his own men are: it is the thing he guards, so it is always found). The raiders glide toward it and walk, facing him, the job's own men. MAP_CARAVAN.on = false is the
   way before. ---- */
var MAP_CARAVAN = { on: true, state: 0, j: null, im: null, face: {}, drew: 0 };
try { window.MAP_CARAVAN = MAP_CARAVAN; } catch (_e) {}
function mapCaravanSheet(){
  var C = MAP_CARAVAN;
  if (!C.state && typeof mapBehindTheDoor === 'function' && mapBehindTheDoor()) return null;   /* __A_STRANGERS_DOOR_HOLDS_THE_PEOPLE__ (PLUMBER 14 C 12/5, rule 512(c)): the truck (149 KB) is asked when NEW GAME lights, not under the title */
  if (!C.state) { C.state = 1; try { fetch('fight_rig/map_caravan_truck.json').then(function(r){ return r.ok ? r.json() : null; }).then(function(j){ if (!j || !j.cells) { C.state = 3; return; } var im = new Image(); im.decoding = 'async'; im.onload = function(){ C.j = j; C.im = im; C.state = 2; try { mapBarsRepaint(); } catch (_e) {} }; im.onerror = function(){ C.state = 3; }; im.src = 'fight_rig/map_caravan_truck.webp'; }, function(){ C.state = 3; }); } catch (_e) { C.state = 3; } }
  return C.state === 2 ? C : null;
}
/* a glide keeps drawing until it lands (the parties' own rule): the job's draw comes after the parties' ask, so it asks for itself */
function mapCaravanKeepDrawing(gq){ if (gq && gq.u < 1 && !CITY_GLIDE.raf) CITY_GLIDE.raf = requestAnimationFrame(function(){ CITY_GLIDE.raf = 0; try { if (typeof MODE !== 'undefined' && MODE === 'city') render(); } catch (_e) {} }); }
/* the way a glide is going (its last target against where it is), else the way it went last, else toward him */
function mapCaravanFace(key, gx, gy, toX, toY){
  var G = PARTY_GLIDE[key], f = MAP_CARAVAN.face[key];
  if (G) { var dx = G.tx - gx, dy = G.ty - gy; if (Math.abs(dx) > 0.04 || Math.abs(dy) > 0.04) f = MAP_FACE_OF[Math.sign(Math.round(dx * 4)) + ',' + Math.sign(Math.round(dy * 4))] || f; }
  if (!f) f = MAP_FACE_OF[Math.sign(toX - gx) + ',' + Math.sign(toY - gy)] || 'SW';
  return (MAP_CARAVAN.face[key] = f);
}
/* THE TRUCK: the escort's cargo at block `at` (the job's trail, a block behind him). Returns where it stands and how tall, or null (the old
   picture then) */
function mapCaravanDrive(job, at, ox, oy){
  if (!MAP_CARAVAN.on || window.__MAP_BARE || !job || !at) return null;
  var C = mapCaravanSheet(); if (!C) return null;
  var key = 'cargo:' + job.id, gq = partyGlidePos(key, at[0], at[1], performance.now());
  mapCaravanKeepDrawing(gq);
  var f = mapCaravanFace(key, gq.x, gq.y, city.x, city.y), q = C.j.cells[f] || C.j.cells.SW;
  var s = iso(gq.x, gq.y, ox, oy), fy = s.sy + TH / 2 - mapStandLift(gq.x, gq.y) + 2;
  if (s.sx < -60 || s.sx > CVW + 60 || s.sy < -60 || s.sy > CVH + 60) return null;
  var man = 56 * MAP_PERSON_K * MAP_PEOPLE_K * 100 / 112, z = man / (C.j.man_px || 98);   /* the cells are baked at the share of his size they are drawn at */
  var bob = (gq.u < 1 && (mapArtBeat() & 1)) ? 1 : 0;   /* a pixel of a bounce on the beat while it rolls (the road is broken) */
  var x0 = mapSnap(s.sx - q[4] * z), y0 = mapSnap(fy - q[5] * z - bob), w = q[2] * z, h = q[3] * z;
  MAP_DEPTH.ref = mapDepthRef(gq.x, gq.y);
  mapDepthBlit(function(){ g.imageSmoothingEnabled = false; g.drawImage(C.im, q[0], q[1], q[2], q[3], x0, y0, w, h); }, x0, y0, w, h);   /* behind a building it is cut AND outlined, as his own men are: it is the thing he is guarding, so it is always found (MEASURED: through downtown the towers hid all but a sliver of it) */
  MAP_DEPTH.ref = null;
  MAP_CARAVAN.drew++;
  try { MAP_DREW.truck = { face: f, at: [Math.round(gq.x * 10) / 10, Math.round(gq.y * 10) / 10], block: [at[0], at[1]], w: Math.round(w), h: Math.round(h), moving: gq.u < 1 }; } catch (_e) {}
  return { sx: s.sx, fy: fy, h: Math.max(12, fy - y0) };
}
/* THE RAIDERS: the job's band at its block, gliding toward the truck as it closes, two of the job's men walking, facing him */
function mapCaravanRaiders(job, r, ox, oy, bt, kp, n){
  if (!MAP_CARAVAN.on || window.__MAP_BARE || !job || !r || !mapPeopleOf('job', 0)) return null;
  var key = 'raid:' + job.id, now = performance.now();
  /* THEY COME OUT ONTO THE ROAD: a band the job has just put ahead of him starts two blocks further off and runs in to where it waits,
     so the first thing he sees is them coming (the job puts them 2 to 4 blocks up his road; a first draw of them standing read as a
     band that was always there) */
  if (!PARTY_GLIDE[key]) { var ax = Math.sign(r.x - city.x) || 1, ay = Math.sign(r.y - city.y); partyGlidePos(key, r.x + 2 * ax, r.y + 2 * ay, now - BEAT); }
  var gq = partyGlidePos(key, r.x, r.y, now);
  mapCaravanKeepDrawing(gq);
  var s = iso(gq.x, gq.y, ox, oy), fy = s.sy + TH / 2 - mapStandLift(gq.x, gq.y) + 2;
  if (typeof mapShows === 'function' && !mapShows('raiders', gq.x, gq.y)) return { sx: s.sx, fy: fy, hh: 30 * kp, off: true };   /* WORLD 28 12/6 (rule 536(f)): an ambush is not seen before it is in his sight (Battle Brothers) */
  if (s.sx < -40 || s.sx > CVW + 40 || s.sy < -40 || s.sy > CVH + 60) return { sx: s.sx, fy: fy, hh: 30 * kp, off: true };
  var f = MAP_FACE_OF[Math.sign(Math.round(city.x - gq.x)) + ',' + Math.sign(Math.round(city.y - gq.y))] || 'S', wp = strideOf(gq), L = null;
  MAP_DEPTH.ref = mapDepthRef(gq.x, gq.y);
  mapPersonDraw(mapPeopleOf('job', 7 + (n | 0)), f, bt + 1, s.sx + 7 * kp, fy - 2 * kp, wp == null ? null : wp + 0.5);
  L = mapPersonDraw(mapPeopleOf('job', 9 + (n | 0)), f, bt, s.sx - 3 * kp, fy + kp, wp);
  MAP_DEPTH.ref = null;
  try { MAP_DREW.raiders = { face: f, at: [Math.round(gq.x * 10) / 10, Math.round(gq.y * 10) / 10], block: [r.x, r.y], walking: wp != null }; } catch (_e) {}
  return { sx: s.sx, fy: fy, hh: L ? L.h : 30 * kp };
}
/* a gang's man for the collector: his gang's own rolled man. __NO_OLD_ASSET__ (ASSETS ONE 12/13, rule 634(d), screen law 15): the gang's
   10/18 one look off BOHEMIA_RIG_CAST stood in for him until that sheet was in; now his sheet is asked and nobody walks until it is */
function mapCollectorSet(fac, H){
  var g0 = String(fac || '').toLowerCase(), gin = typeof mapPoolIn === 'function' ? mapPoolIn(g0) : null;
  if (gin) return rigMixFor(g0, 'collect:' + H.px + ',' + H.py, H.h0) || null;
  if (gin === null && typeof mapPeopleOf === 'function') return mapPeopleOf('job', H.h0 | 0);   /* no gang of its own: the fight's own men */
  return null;
}
/* THE DRAW: the walkers and the collectors, in the parties' pass (their depth, their glide). Returns true while one is mid-glide */
function mapWorkDraw(ox, oy){
  if (!MAP_WORK.on || window.__MAP_BARE || rigWaiting()) return false;
  var P = mapWorkPlan(); if (!P) return false;
  var C = mapWorkClock(), now = performance.now(), moving = false, beat = mapArtBeat(), A = (MAP_DREW && MAP_DREW.art) || {};
  A.commuting = A.commuting | 0; A.atWork = A.atWork | 0; A.collectors = A.collectors | 0;
  var put = function(key, at, set, walk, b){
    if (fogHides(at.x, at.y)) return false;
    if (typeof mapShows === 'function' && !mapShows(key.charAt(0) === 'c' ? 'collector' : 'commuter', at.x, at.y)) return false;   /* WORLD 28 12/6 (rule 536(f)): only in his sight */
    var gq = partyGlidePos(key, at.x, at.y, now); if (gq.u < 1) moving = true;
    var s = iso(gq.x, gq.y, ox, oy); if (s.sx < -30 || s.sx > CVW + 30 || s.sy < -30 || s.sy > CVH + 40) return false;
    var fy = s.sy + TH / 2 - mapStandLift(gq.x, gq.y) + 2;
    MAP_DEPTH.ref = mapDepthRef(gq.x, gq.y);
    mapPersonDraw(set, at.face, b, s.sx, fy, walk ? strideOf(gq) : null);
    MAP_DEPTH.ref = null;
    try { (MAP_DREW.workAt = MAP_DREW.workAt || {})[key] = [Math.round(gq.x * 10) / 10, Math.round(gq.y * 10) / 10, at.face, at.x, at.y];   /* where he is drawn (the glide) and the block the clock puts him on */ } catch (_e) {}
    return true;
  };
  for (var k = 0; k < P.homes.length; k++) {
    var H = P.homes[k];
    for (var i = 0; i < 2 && H.work; i++) {
      var at = mapWorkerNow(H, i, C);
      if (at === 'home') continue;
      if (at === 'work') { A.atWork++; continue; }
      var set = mapPeopleOf('crowd', H.h0 + i); if (!set) continue;   /* the crowd's own man, the same seat: he is who stood at home */
      if (put('work:' + H.px + ',' + H.py + ':' + i, at, set, true, beat + i + (H.h0 & 3))) A.commuting++;
    }
    var cl = mapCollectorNow(H, C);
    if (cl) { var cs = mapCollectorSet(H.holder, H); if (cs && put('collect:' + H.px + ',' + H.py, cl, cs, cl.walk, beat + 5)) { A.collectors++; if (cl.door) A.collecting = (A.collecting | 0) + 1; } }
  }
  return moving;
}
/* ==== /__THE_CITY_GOES_TO_WORK__ ==== */
