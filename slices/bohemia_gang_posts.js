/* ==== EVERY GANG'S SECURITY, SEEN, AT ITS POSTS (WORLD 27, 12/6/26; VAMILY rule 520(b), 499(h), 495(b), 512) ====
   PAOLO 12/6: 'wouldn't it be nice if there would be security groups of whatever faction, could you see them, that you would see
   their post where they ask people and other things bro, like it could be more'. The coordinator's reading (his to correct): each
   faction's guards walk the map as patrols the way Battle Brothers' patrols and militia do, and stand at their POSTS (a checkpoint on
   a road into their ground, a gate at their town) where they stop people, ask who you are and your business, take a toll, warn, post
   who is wanted, and offer work; what they do with you reads your standing with them.
   MEASURED FIRST (the demo, 13 towns, 28 parties): every town already sends a patrol to its own border and back
   (engine/bohemia_parties.js, WORLD 9/11), drawn in its gang's clothes; but MEETING one was always a fight handed as 'brigands'
   (mapContact's chase), whatever he was to them; no gang stood anywhere; his standing with a town (the 0 to 100 bar of
   records/target/bb/relations.json, kept by the town screen and the job system) never reached the road. Only a toll crew as a job's
   target existed (WORLD 16, 11/29).
   BATTLE BROTHERS FIRST (rule 499(h); records/BOHEMIA_BATTLE_BROTHERS_THE_TOWN_MIX_12_1_26.md s5): a settlement's guards are its
   ATTACHED military places, standing beside it on the world map (a wooden watchtower by a village, a stone watchtower and a
   fortified outpost by a fort, a militia camp by a large village), and its patrols and militia walk its ground; a faction's parties
   are friendly while your relations hold and attack at Hostile; attacking a party you are not at war with costs relations
   ('Attacking Them -30', bb_all/1670_Relations.txt). Battle Brothers charges no toll: OURS on top, from his words.
   OURS, ONE MODULE (rule 495(b)); the page only asks:
     THE POSTS      every town rolls its military places once a game (engine/bohemia_town_mix.js posts(), CAMP FIVE / WORLD 24): each
                    one standing is a CHECKPOINT on a road into the town's ground (the paved block of its ground nearest the next
                    town, never on the town's own yard, no two within `spacing`), at most `checkpoints_most`; every town has its GATE
                    GUARDS at its door. Drawn in the gang's own clothes (the rig), its colours on a pole, its post's kit (the fight's
                    cover kit: jersey barriers, sandbags, a pole, tyres), BohemiaTraffic.tollDraw, the one barrier drawer.
     THE READ       his standing with the town (BohemiaJobKinds.standing: the town's bar with what is still on its way to it) in
                    relations.json's nine bands; what the post does is this file's data (band_reads): wave him through (a post on
                    the phone, never a stop), ask and let him by, ask a toll, ask a dearer toll with a warning, put HIS face on the
                    wanted post, or draw on him (relations.json guards.draw_at_or_below, the guard line FACTIONS set).
     THE STOP       his walk through a checkpoint (the post on his way, a block from him), a hostile patrol that reaches him, his
                    walk into a town whose guards would draw, or his chase of a patrol: one mouth card (BohemiaRoadEvents.card, the
                    road's one card: a face from the gang's own heads, two or three choices with what each costs): PAY, WE'RE ON
                    YOUR JOB (free, when he holds one of theirs), ANY WORK? (the board's first job named, and he walks to their
                    town, free), TURN BACK, PUSH THROUGH (a fight, and the town hears: attack_them). What a choice does is the road's
                    own apply() (the purse, the bar, the fight's one door).
     WANTED         the post's sheet names a crew walking at them (a real party, agenda 'crew', toward this gang), or him.
   Never in the first minute (the second votes); a card with one way on is a post on the phone (rule 398(b), the road's quiet card);
   a post he paid, talked or fought past lets him by for the rest of the day; a scripted browser meets a post only when it asks
   (window.__POSTS_ON), the road events' own rule. Nothing is saved: the posts are rolled from the valley, the bar is the town's.
   [bb] the attached watchtower and outpost; the patrol friendly until Hostile; Attacking Them -30.
   [analog horror] a jersey barrier with a flag nobody washed; two men who look at you too long; a wanted sheet in marker on a
   pallet; the toll counted twice in the dark.
   Words are attempts, draft:true (records/target/BOHEMIA_GANG_POSTS.json). Gate: gates/every_gang_at_its_posts_gate.js.
   Record: records/BOHEMIA_WORLD_TWENTY_SEVEN_EVERY_GANG_AT_ITS_POSTS_12_6_26.md.
   ==== */
(function (root) {
  'use strict';
  var GP = root.BohemiaGangPosts = { on: true, data: null, rel: null, key: null, list: null, met: {}, sel: null, hits: [], log: [], stops: 0, waved: 0,
    drew: null, err: null, T0: Date.now() };
  [['../records/target/BOHEMIA_GANG_POSTS.json', 'data', 'band_reads'], ['../records/target/bb/relations.json', 'rel', 'bands']].forEach(function (f) {   /* its words and numbers; FACTIONS' bands and guard line */
    try { fetch(f[0]).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (j && j[f[2]]) GP[f[1]] = j; }).catch(function () {}); } catch (e) {} });

  function cheb(ax, ay, bx, by) { return Math.max(Math.abs(ax - bx), Math.abs(ay - by)); }
  function V(k) { var D = GP.data, v = D && D[k]; return v && typeof v === 'object' && 'value' in v ? v.value : v; }
  function W(k) { var w = GP.data && GP.data.words; return (w && w[k]) || ''; }
  function day() { try { return loopDay() | 0; } catch (e) { return 0; } }

  /* ---------- THE POSTS, PURE (node-testable): where each gang's checkpoints stand ----------
     towns [{ name, x, y }]; q = { n, paved(x,y), walk(x,y), yard(x,y) -> on a town's own ground, posts(name) -> ['stone_watchtower',..],
     door(name) -> [x,y] }; o = { most, spacing, reach, from }.
     Their ground is the blocks nearer this town than any other, within `reach` (Battle Brothers' settlement and its attached places
     stand inside its own influence). A checkpoint is a paved, walkable block of that ground, `from` blocks out at least, off any
     town's yard, a road going on out of it (a paved neighbour farther from the town): the k-th sits on the k-th nearest town's side
     (the ground's block nearest it), never within `spacing` of another. A town with no military place stands its gate only. */
  function lay(towns, q, o) {
    o = o || {}; var out = [], most = o.most == null ? 2 : o.most, sp = o.spacing == null ? 3 : o.spacing, reach = o.reach || 10, from = o.from || 3;
    var T = (towns || []).filter(function (t) { return t && t.name != null; }).slice().sort(function (a, b) { return a.name < b.name ? -1 : a.name > b.name ? 1 : 0; });
    function owner(x, y) { var best = null, bd = 1e9; for (var i = 0; i < T.length; i++) { var d = cheb(x, y, T[i].x, T[i].y); if (d < bd) { bd = d; best = T[i]; } else if (d === bd) best = null; } return best; }
    T.forEach(function (t) {
      var door = q.door ? q.door(t.name) : null;
      out.push({ id: 'gate:' + t.name, kind: 'gate', town: t.name, post: 'gate', x: door ? door[0] : t.x, y: door ? door[1] : t.y });
      var posts = (q.posts ? q.posts(t.name) : null) || []; if (!posts.length) return;
      var cand = [];
      for (var y = t.y - reach; y <= t.y + reach; y++) for (var x = t.x - reach; x <= t.x + reach; x++) {
        if (x < 0 || y < 0 || x >= q.n || y >= q.n) continue;
        var d = cheb(x, y, t.x, t.y); if (d < from || d > reach) continue;
        if (owner(x, y) !== t || !q.paved(x, y) || !q.walk(x, y) || (q.yard && q.yard(x, y))) continue;
        var on = false; for (var dy = -1; dy <= 1 && !on; dy++) for (var dx = -1; dx <= 1 && !on; dx++) { if (!dx && !dy) continue;
          var a = x + dx, b = y + dy; if (a >= 0 && b >= 0 && a < q.n && b < q.n && q.paved(a, b) && cheb(a, b, t.x, t.y) > d) on = true; }
        if (on) cand.push({ x: x, y: y });
      }
      if (!cand.length) return;
      var others = T.filter(function (u) { return u !== t; }).sort(function (a, b) { return cheb(t.x, t.y, a.x, a.y) - cheb(t.x, t.y, b.x, b.y) || (a.name < b.name ? -1 : 1); });
      var mine = [];
      for (var k = 0; k < others.length && mine.length < Math.min(most, posts.length); k++) {
        var u = others[k], best = null, bs = 1e9;
        cand.forEach(function (c) { if (mine.some(function (m) { return cheb(m.x, m.y, c.x, c.y) < sp; })) return;
          var s = cheb(c.x, c.y, u.x, u.y) * 100 + c.y * 0.01 + c.x * 0.0001; if (s < bs) { bs = s; best = c; } });
        if (best) mine.push({ x: best.x, y: best.y, toward: u.name });
      }
      mine.forEach(function (m, i) { out.push({ id: 'check:' + t.name + ':' + m.x + ',' + m.y, kind: 'checkpoint', town: t.name, post: posts[i], x: m.x, y: m.y, toward: m.toward }); });
    });
    return out;
  }

  /* ---------- THE PAGE'S VALLEY, read once a valley ---------- */
  function towns() { var bs = null; try { bs = ctBases(); } catch (e) {} if (!bs) return null; var out = []; for (var n in bs) { var b = bs[n]; if (b) out.push({ name: n, x: b.x | 0, y: b.y | 0 }); } return out; }
  function mixPosts(name) { try { var A = townMixAll(), e = A && A[name]; return e ? (e.posts || []).slice() : null; } catch (e2) { return null; } }
  function all() {
    if (!GP.data || !GP.rel) return null;
    var T = towns(); if (!T || !T.length) return null;
    var mixReady = false; try { mixReady = !!townMixAll(); } catch (e) {}
    if (!mixReady) return null;
    var k = ''; try { k = om.seed + ':' + om.n + ':' + T.map(function (t) { return t.name + t.x + ',' + t.y; }).join('|'); } catch (e) {}
    if (GP.key === k && GP.list) return GP.list;
    var n = 0; try { n = om.n | 0; } catch (e) {}
    GP.list = lay(T, { n: n,
      paved: function (x, y) { try { var t = om.at(x, y); return !!(t && CITY_PAVED[t.district]); } catch (e) { return false; } },
      walk: function (x, y) { try { return !!cityWalkable(x, y); } catch (e) { return false; } },
      yard: function (x, y) { try { return !!townGround(x, y); } catch (e) { return false; } },
      posts: mixPosts,
      door: function (name) { try { var t = null; T.forEach(function (u) { if (u.name === name) t = u; }); return t ? townDoor(t.x, t.y) : null; } catch (e) { return null; } } },
      { most: V('checkpoints_most'), spacing: V('spacing'), reach: V('ground_reach'), from: V('from_town') });
    GP.key = k; return GP.list;
  }

  /* ---------- WHAT HE IS TO THEM: the town's bar, its band, what its guards do ---------- */
  function bandOf(v) {
    var B = (GP.rel && GP.rel.bands && GP.rel.bands.value) || [];
    for (var i = 0; i < B.length; i++) if (v >= B[i].lo && v <= B[i].hi + 0.999) return B[i].id;
    return v < B[0].lo ? B[0].id : B[B.length - 1].id;
  }
  function tierOf(name) { try { return mapTierOf(name) || 'town'; } catch (e) { return 'town'; } }
  function read(name) {
    var v0 = GP.rel.start.value, v = v0; try { if (root.BohemiaJobKinds && BohemiaJobKinds.standing) v = +BohemiaJobKinds.standing(name); } catch (e) {}
    if (!(v >= 0)) v = v0;   /* the town's bar (the job system's read of it), at the wiki's start when it has none */
    var band = bandOf(v), R = GP.data.band_reads[band] || GP.data.band_reads.neutral;
    var drawLine = GP.rel.guards.draw_at_or_below.value;   /* FACTIONS' guard line (relations.json) */
    var does = v <= drawLine ? 'draw' : R.does;
    var tolls = V('toll'), base = tolls[tierOf(name)] || tolls.town;
    var mult = does === 'draw' ? V('bribe_mult') : (R.toll || 0);
    return { v: Math.round(v), band: band, does: does, toll: Math.max(0, Math.round(base * mult)), warn: !!R.warn, wantedHim: !!R.wanted_him };
  }
  function bandWords(b) { return String(b || '').replace(/_/g, ' ').toUpperCase(); }
  /* the plate's few words: what the post will do with him, before he walks into it */
  function plateWord(r) {
    if (r.does === 'wave') return root.BohemiaMoneyWords.fill(W('plate_wave'), { band: bandWords(r.band) });
    if (r.does === 'let') return root.BohemiaMoneyWords.fill(W('plate_let'), { band: bandWords(r.band) });
    if (r.does === 'draw') return W('plate_draw');
    return root.BohemiaMoneyWords.fill(W('plate_toll'), { toll: r.toll, band: bandWords(r.band) });
  }
  /* a patrol's plate (partyGoing): its border, and what it is to him */
  function patrolWord(p) {
    var f = p && p.from && p.from.faction; if (!f || !GP.data || !GP.rel) return null;
    var r = read(f); return r.does === 'draw' ? W('patrol_plate_draw') : (r.does === 'wave' ? W('patrol_plate_friend') : (r.warn ? W('patrol_plate_warn') : null));
  }

  /* ---------- the post's sheet: who they want ---------- */
  function wanted(name, r) {
    if (r && r.wantedHim) return W('wanted_him');
    var ps = null; try { ps = partiesAll(); } catch (e) {}
    var c = (ps || []).filter(function (p) { return p && p.agenda === 'crew' && p.toward === name && p.from && p.from.faction !== name; })[0];
    return c ? root.BohemiaMoneyWords.fill(W('wanted_crew'), { enemy: root.homeSay ? root.homeSay(c.from.faction, 'up') : String(c.from.faction).toUpperCase() }) : '';   /* __NO_CUSTOM_ON_HIS_SCREEN__ (CUSTOM ONE) */
  }
  function heldFor(name) { var j = null; try { (LOOP.held || []).forEach(function (h) { if (!j && h && String(h.from) === String(name)) j = h; }); } catch (e) {} return j; }
  function boardFirst(name) {
    try { var J = townJobsPick(name); if (!J || !J.list || !J.list.length || (J.C && J.C.ranOut)) return null; var o = J.list[0];
      return { n: J.list.length, title: String(o.title || o.name || 'a job'), pay: o.pay | 0 }; } catch (e) { return null; }
  }

  /* ---------- THE STOP: one mouth card, the road's own ---------- */
  function lookOf(name) { var l = 'faction_' + String(name || '').toLowerCase(); try { if (root.BohemiaCrewFaces && !BohemiaCrewFaces.has(l)) return 'cast_shortcoat'; } catch (e) {} return l; }
  function postWords(post) { var w = GP.data && GP.data.post_words; return (w && w[post]) || String(post || '').replace(/_/g, ' '); }
  function menOf(name) { var m = V('fight_men'); return m[tierOf(name)] || m.town; }
  function cardOf(P, why, extra) {
    var RE = root.BohemiaRoadEvents; if (!RE || !RE.card || !RE.apply) return false;
    var name = P.town, r = read(name), td = day(), id = 'posts:' + P.id, men = menOf(name);
    var ctx = { id: id, name: name, why: 'the ' + name + ' ' + (P.kind === 'patrol' ? 'patrol' : 'post') };
    var o = { name: name, gang: name, post: postWords(P.post), toll: r.toll, band: bandWords(r.band) };
    var done = function (fx, how) { GP.met[P.id] = { day: td, how: how }; GP.log.push({ id: P.id, how: how, day: td, band: r.band, toll: r.toll }); if (GP.log.length > 40) GP.log.shift();
      var out = RE.apply(fx || {}, ctx); var said = out && out.say; if (!out || !out.fight) { RE.close(); if (said) RE.card({ quiet: true, name: o.name, text: said, got: out.got || [], opts: [] }); } return out; };
    var head = root.BohemiaMoneyWords.fill(W(P.kind === 'patrol' ? 'head_patrol' : P.kind === 'gate' ? 'head_gate' : 'head_check'), { gang: String(name).toUpperCase() });
    var from = root.BohemiaMoneyWords.fill(W(P.kind === 'patrol' ? 'from_patrol' : P.kind === 'gate' ? 'from_gate' : 'from_check'), o);
    var job = heldFor(name), board = r.does !== 'draw' ? boardFirst(name) : null, sheet = wanted(name, r);
    /* what they say: the read's line, then the sheet on the post */
    var key = r.does === 'draw' ? (P.kind === 'patrol' ? 'patrol_draw' : 'draw') : P.kind === 'patrol' ? (r.warn ? 'patrol_warn' : 'patrol_ask') : (r.wantedHim ? 'ask_wanted' : r.warn ? 'ask_warn' : 'ask');
    var text = root.BohemiaMoneyWords.fill(W(key), o) + (sheet ? '\n\n' + sheet : '');
    var opts = [], bats = 0; try { bats = loopBats() | 0; } catch (e) {}
    var fightFx = { fight: { foe: 'brigands', n: men, label: root.BohemiaMoneyWords.fill(W('fight_label'), o), win: { say: root.BohemiaMoneyWords.fill(W('fight_won'), o) }, lose: { bats: -Math.max(1, r.toll), say: root.BohemiaMoneyWords.fill(W('fight_lost'), o) } },
      mood: { place: 'faction:' + name, act: 'attack_them' } };
    /* WORLD 28 12/6 (VAMILY rule 538(b), EYES 8's note: 'THEY HEAR' is dead): the chip says what the fight costs him, from the road's one
       chip maker (BohemiaRoadEvents.tagOf: the followers it pays and the town that likes him less, the real numbers) */
    var fightTag = (RE.tagOf ? RE.tagOf({ fx: fightFx }) : '') || 'A FIGHT';
    if (r.does === 'draw') {
      if (P.kind !== 'patrol') opts.push({ t: root.BohemiaMoneyWords.fill(W('opt_bribe'), o), tag: '-' + r.toll + ' BAT', off: bats < r.toll, fn: function () { done({ bats: -r.toll, say: root.BohemiaMoneyWords.fill(W('paid_bribe'), o) }, 'bribe'); } });
      opts.push({ t: W('opt_fight'), tag: fightTag, fn: function () { done(fightFx, 'fight'); } });
      opts.push({ t: W('opt_run'), tag: W('tag_turn'), fn: function () { GP.met[P.id] = { day: td, how: 'ran' }; RE.close(false); try { travelStop(); } catch (e) {} try { travelSay(root.BohemiaMoneyWords.fill(W('ran'), o)); } catch (e) {} } });
    } else if (P.kind === 'patrol') {
      opts.push({ t: W('opt_passing'), tag: '', fn: function () { done({ say: root.BohemiaMoneyWords.fill(W(r.warn ? 'passing_warn' : 'passing'), o) }, 'passing'); } });
      if (board) opts.push({ t: W('opt_work'), tag: 'TO ' + String(name).toUpperCase(), fn: function () { done({ say: root.BohemiaMoneyWords.fill(W('work_said'), { gang: name, n: board.n, job: board.title, pay: board.pay }) }, 'work'); toTown(name); } });
      opts.push({ t: W('opt_attack'), tag: fightTag, fn: function () { done(fightFx, 'attack'); } });
    } else {
      /* his three ways at most: free on their job, or the toll; their work; back the long way; and with room left, through them */
      if (job) opts.push({ t: W('opt_job'), tag: 'FREE', fn: function () { done({ say: root.BohemiaMoneyWords.fill(W('job_said'), { gang: name, job: String(job.title || 'job') }) }, 'job'); } });
      else if (r.toll > 0) opts.push({ t: root.BohemiaMoneyWords.fill(W('opt_pay'), o), tag: '-' + r.toll + ' BAT', off: bats < r.toll, fn: function () { done({ bats: -r.toll, say: root.BohemiaMoneyWords.fill(W('paid'), o) }, 'paid'); } });
      if (board && !r.wantedHim) opts.push({ t: W('opt_work'), tag: 'TO ' + String(name).toUpperCase(), fn: function () { done({ say: root.BohemiaMoneyWords.fill(W('work_said'), { gang: name, n: board.n, job: board.title, pay: board.pay }) }, 'work'); toTown(name); } });
      opts.push({ t: W('opt_turn'), tag: W('tag_turn'), fn: function () { GP.met[P.id] = { day: td, how: 'turned' }; RE.close(false); try { travelStop(); } catch (e) {} try { travelSay(root.BohemiaMoneyWords.fill(W('turned'), o)); } catch (e) {} } });
      if (opts.length < 3) opts.push({ t: W('opt_push'), tag: fightTag, fn: function () { done(fightFx, 'push'); } });
    }
    GP.stops++; GP.last = { id: P.id, kind: P.kind, town: name, why: why, band: r.band, v: r.v, does: r.does, toll: r.toll, opts: opts.map(function (x) { return x.t; }), text: text, at: [P.x, P.y] };
    root.__POSTS_LAST = GP.last;
    RE.card({ look: lookOf(name), name: head, from: from, text: text, head: root.BohemiaMoneyWords.fill(W('head_small'), o), opts: opts });
    return true;
  }
  /* ANY WORK?: he walks to their town (their own door), the walk's own way */
  function toTown(name) { try { var b = ctBases()[name]; if (b && typeof townTap === 'function') { var t = { name: name, x: b.x | 0, y: b.y | 0 }; setTimeout(function () { try { travelTo(0, 0, [t.x, t.y]); } catch (e) {} }, 0); } } catch (e) {} }
  /* a wave: a post on the phone (the road's quiet card), never a stop */
  function wave(P, r) {
    var RE = root.BohemiaRoadEvents; GP.met[P.id] = { day: day(), how: 'waved' }; GP.waved++;
    var o = { gang: P.town, post: postWords(P.post), band: bandWords(r.band) };
    if (RE && RE.card) RE.card({ quiet: true, name: root.BohemiaMoneyWords.fill(W(P.kind === 'patrol' ? 'head_patrol' : 'head_check'), { gang: String(P.town).toUpperCase() }), text: root.BohemiaMoneyWords.fill(W(r.does === 'wave' ? 'waved' : 'let_by'), o), opts: [] });
  }

  /* ---------- A BLOCK WALKED: a post on his way, a patrol at his side, a town that would draw ---------- */
  function quietNow() {
    if (!GP.on || !GP.data || !GP.rel) return true;
    try { if (root.navigator && root.navigator.webdriver && !root.__POSTS_ON) return true; } catch (e) {}
    if (Date.now() - GP.T0 < V('first_minute_s') * 1000) return true;
    try { if (typeof MODE !== 'undefined' && MODE !== 'city') return true; } catch (e) {}
    try { var RE = root.BohemiaRoadEvents; if (RE && (RE.up() || RE.fighting())) return true; } catch (e) {}
    try { if (LOOP.fighting || document.getElementById('meetcard')) return true; } catch (e) {}
    try { if (root.CAMP && root.CAMP.on) return true; } catch (e) {}
    return false;
  }
  function onWay(x, y) {
    try { if (city.x === x && city.y === y) return true; if (!TRAVEL || !TRAVEL.path) return false;
      for (var i = Math.max(0, TRAVEL.i - 1); i < TRAVEL.path.length && i <= TRAVEL.i + 2; i++) if (TRAVEL.path[i][0] === x && TRAVEL.path[i][1] === y) return true; } catch (e) {}
    return false;
  }
  function metToday(id) { var m = GP.met[id]; return !!(m && m.day === day()); }
  function step() {
    if (quietNow()) return false;
    var L = all(); if (!L) return false;
    var cx = 0, cy = 0; try { cx = city.x | 0; cy = city.y | 0; } catch (e) { return false; }
    /* a checkpoint on his way */
    for (var i = 0; i < L.length; i++) { var P = L[i]; if (P.kind !== 'checkpoint' || metToday(P.id) || cheb(cx, cy, P.x, P.y) > 1 || !onWay(P.x, P.y)) continue;
      var r = read(P.town); if (r.does === 'wave' || r.does === 'let') { wave(P, r); return false; } return cardOf(P, 'walk'); }
    /* a walk into a town whose gate guards draw */
    try { var tn = TRAVEL && TRAVEL.town, nm = typeof tn === 'string' ? tn : (tn && tn.name);
      if (nm) for (var j = 0; j < L.length; j++) { var G = L[j]; if (G.kind !== 'gate' || G.town !== nm || metToday(G.id) || cheb(cx, cy, G.x, G.y) > 2) continue;
        if (read(nm).does === 'draw') return cardOf(G, 'gate'); } } catch (e) {}
    /* a patrol at his side: at war it comes at him; one that has heard of him warns him on the phone */
    var ps = null; try { ps = partiesAll(); } catch (e) {}
    for (var k = 0; ps && k < ps.length; k++) { var p = ps[k]; if (!p || p.agenda !== 'patrol' || !p.at || !p.from || cheb(cx, cy, p.at.x | 0, p.at.y | 0) > 1) continue;
      var pid = 'patrol:' + p.id; if (metToday(pid)) continue; var rp = read(p.from.faction);
      var PP = { id: pid, kind: 'patrol', town: p.from.faction, post: 'patrol', x: p.at.x | 0, y: p.at.y | 0 };
      if (rp.does === 'draw') return cardOf(PP, 'patrol');
      if (rp.warn) { GP.met[pid] = { day: day(), how: 'warned' }; var RE = root.BohemiaRoadEvents; if (RE && RE.card) RE.card({ quiet: true, name: root.BohemiaMoneyWords.fill(W('head_patrol'), { gang: String(p.from.faction).toUpperCase() }), text: root.BohemiaMoneyWords.fill(W('patrol_warn'), { gang: p.from.faction }), opts: [] }); }
    }
    return false;
  }
  /* his chase of a patrol (the second tap): the patrol talks, it does not run and it does not fight unless he makes it */
  function meet(p) {
    if (!GP.on || !GP.data || !GP.rel || !p || p.agenda !== 'patrol' || !p.from) return false;
    var RE = root.BohemiaRoadEvents; if (!RE || !RE.card) return false;
    if (read(p.from.faction).does === 'draw') return false;   /* at war: the fight he chased, as before */
    try { travelStop(); } catch (e) {}
    return cardOf({ id: 'patrol:' + p.id, kind: 'patrol', town: p.from.faction, post: 'patrol', x: p.at.x | 0, y: p.at.y | 0 }, 'chase');
  }

  /* ---------- DRAWN: the gang's men at each post, its colours, its kit; the plate he taps ----------
     WORLD 28 12/6 (VAMILY rule 545, his screenshot of WHICH ONE? MOB GATE / MOB: 'nobody gives a fuck about the mob gate... I click mob
     gate and like I can't even enter'; record records/BOHEMIA_WORLD_TWENTY_EIGHT_NOTHING_LIVING_WHERE_HE_CANNOT_SEE_12_6_26.md): THE
     GATE IS NOT A THING. A town's gate guards are no longer drawn as a post of their own at its door: no men piled on the town's own
     gate crowd, no name, no tap, no WHICH ONE? between a town and its own door (a finger there is on the town). Their JOB stays: a walk
     into a town whose guards would draw still stops him at its door (step(), below). Only the checkpoints on the roads are drawn, and
     only inside his sight (rule 536: BohemiaTraffic.tollDraw asks the one sight first) */
  function draw(ox, oy) {
    GP.hits = []; if (!GP.on) return false; var L = all(); if (!L || !root.BohemiaTraffic || !BohemiaTraffic.tollDraw) return false;
    var kp = 1, bt = 0; try { kp = MAP_PEOPLE_K; } catch (e) {} try { bt = mapArtBeat(); } catch (e) {}
    var K = (GP.data && GP.data.kits) || {}, drawn = 0, hid = 0, roads = 0;
    for (var i = 0; i < L.length; i++) { var P = L[i];
      if (P.kind === 'gate') continue; roads++;
      var s = BohemiaTraffic.tollDraw({ x: P.x, y: P.y, faction: P.town, kit: K[P.post] || K.gate, post: P.id }, ox, oy, bt, kp, i);   /* sight: tollDraw asks the one sight first (rule 536(f)) */
      if (s && s.hid) hid++;
      if (!s || s.off) continue; drawn++;
      var box = { x: s.sx - 18 * kp, y: s.fy - s.hh - 6 * kp, w: 36 * kp, h: s.hh + 10 * kp };
      var hit = { id: P.id, P: P, box: box, plate: null };
      if (GP.sel === P.id) { var r = read(P.town), men = s.men || 2;
        var going = String(P.town).toUpperCase() + ' POST · ' + plateWord(r);
        try { hit.plate = partyPlatePush('post:' + P.id, s.sx, box.y, { count: men, skulls: partySkulls(menOf(P.town)), going: going }); hit.said = going; } catch (e) {} }
      GP.hits.push(hit);
    }
    GP.drew = { posts: drawn, gates: 0, hid: hid, roads: roads, all: L.length };
    try { MAP_DREW.posts = GP.drew; } catch (e) {}
    return false;
  }
  /* a finger on a post: the first tap reads it (its plate: whose, and what it will do with him), the second walks there */
  function tap(sx, sy) {
    for (var i = GP.hits.length - 1; i >= 0; i--) { var h = GP.hits[i], b = h.box, pb = h.plate;
      var inB = sx >= b.x && sx <= b.x + b.w && sy >= b.y && sy <= b.y + b.h, inP = pb && sx >= pb.x && sx <= pb.x + pb.w && sy >= pb.y - 4 && sy <= pb.y + pb.h + 4;
      if (!inB && !inP) continue;
      if (GP.sel !== h.id) { GP.sel = h.id; GP.looks = (GP.looks | 0) + 1; root.__POSTS_LOOK = { id: h.id, read: read(h.P.town) }; try { render(); } catch (e) {} return true; }
      GP.sel = null; try { travelTo(0, 0, [h.P.x, h.P.y]); } catch (e) {} return true;
    }
    if (GP.sel) { GP.sel = null; }
    return false;
  }
  /* rule 533(a): where a finger is on a drawn post, how far from its middle (the map compares it with a town's building) */
  function hitAt(sx, sy) { var best = null; GP.hits.forEach(function (h) { var b = h.box; if (sx < b.x || sx > b.x + b.w || sy < b.y || sy > b.y + b.h) return;
      var d = Math.hypot(sx - (b.x + b.w / 2), sy - (b.y + b.h / 2)); if (!best || d < best.d) best = { d: d }; });
    return best ? { d: best.d, go: function () { return tap(sx, sy); } } : null; }
  function status() { var L = all(); return { ready: !!(GP.data && GP.rel), posts: L ? L.length : null, checkpoints: L ? L.filter(function (p) { return p.kind === 'checkpoint'; }).length : null,
    stops: GP.stops, waved: GP.waved, last: GP.last || null, met: Object.keys(GP.met).length, drew: GP.drew, log: GP.log.slice(-10) }; }
  GP.hitAt = hitAt; GP.lay = lay; GP.all = all; GP.read = read; GP.step = step; GP.meet = meet; GP.draw = draw; GP.tap = tap; GP.status = status; GP.patrolWord = patrolWord;
  GP.bandOf = bandOf; GP.stop = function (id) { var L = all() || []; for (var i = 0; i < L.length; i++) if (L[i].id === id) return cardOf(L[i], 'drive'); return false; };
  if (typeof module !== 'undefined' && module.exports) module.exports = GP;
})(typeof window !== 'undefined' ? window : this);
