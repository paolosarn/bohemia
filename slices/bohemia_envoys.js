/* ==== THE LEADERS' PEOPLE ON THE ROAD (WORLD 27, 12/6/26; VAMILY rule 527(a)(b)(e), 499(h), 495(b), 512) ====
   PAOLO 12/6: 'I wanna see them really interact with each other more, like the leaders of settlements interacting with each other...
   I want the world to feel like it's interacting with each other too'. 527(a): their envoys and caravans walk the map between them, and
   he can meet them on the road. FACTIONS TWO built the web (engine/bohemia_leaders.js, slices/bohemia_leaders_live.js, BUILD 12/6h):
   every deal, marriage, feast, debt, threat, feud and betrayal sends a party (a caravan, an envoy, a patrol) from one town to the
   other for its days (BohemiaLeadersLive.parties()), and nothing drew them. THIS FILE DRAWS THEIR TRAVEL AND THE MEETING, nothing else:
     ON THE ROAD    each party walks the map's own route (cityRoute) from its town's door to the other's, along it by the clock: it
                    leaves at first light of the day the act happened and arrives at dusk of its arrive day; drawn as the map draws
                    its own parties (mapPartyDraw: two of the gang in its clothes under its flag; a caravan pulls its wagon); hidden in
                    the fog, out of his sight, or still inside its own town.
     READ IT        a tap reads its plate: whose, what, where to and why ('MOB ENVOY · TO REDS · A MARRIAGE'); a second tap walks
                    after it.
     MEET IT        catching up with one (his walk after it ends beside it): a caravan or an envoy stops and talks (the road's one
                    card, the gang's own face): LET THEM PASS; ASK THE NEWS (what the leaders did, in a line, the web's own act);
                    ROB THEM (a fight, and the town it came from hears it: attack_them). A web patrol is a gang's patrol and meets
                    him the way every patrol does (BohemiaGangPosts.meet: it reads his standing).
   Morbid realistic (526, 527(e)): a marriage rides with a hostage, a debt is paid in a work gang, a feast is the famine's other side;
   never gore. Words and numbers in records/target/BOHEMIA_ENVOYS.json (draft). Nothing stops him: a meeting is only ever one he went after.
   [bb] Battle Brothers' caravans and noble patrols travel between real places on the world map, and you may attack one (it costs
   relations); its noble houses' deals and wars move the parties. Ours: the leaders' own web sends them.
   [analog horror] a convoy with its lights off at noon; an envoy who will not say what is in the second truck.
   Gate: gates/the_leaders_people_on_the_road_gate.js. Record: records/BOHEMIA_WORLD_TWENTY_SEVEN_THE_LEADERS_PEOPLE_ON_THE_ROAD_12_6_26.md.
   ==== */
(function (root) {
  'use strict';
  var EN = root.BohemiaEnvoys = { on: true, data: null, routes: {}, hits: [], sel: null, chase: null, met: {}, drew: null, log: [] };
  try { fetch('../records/target/BOHEMIA_ENVOYS.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (j && j.words) EN.data = j; }).catch(function () {}); } catch (e) {}
  function W(k) { return (EN.data && EN.data.words && EN.data.words[k]) || ''; }
  function say(t, o) { return root.BohemiaMoneyWords ? root.BohemiaMoneyWords.fill(t, o) : String(t || ''); }
  function cheb(ax, ay, bx, by) { return Math.max(Math.abs(ax - bx), Math.abs(ay - by)); }
  function day() { try { return DAY.day | 0; } catch (e) { return 0; } }
  function LL() { return root.BohemiaLeadersLive || null; }

  /* the web's parties on the road now, each at its place along its route */
  function list() {
    if (!EN.on || !EN.data) return [];
    var L = LL(), ps = []; try { ps = L && L.ready() ? L.parties() : []; } catch (e) { ps = []; }
    var bs = null; try { bs = ctBases(); } catch (e) {} if (!bs) return [];
    var d = day(), wake = 0, night = 0; try { wake = DAY.WAKE_MIN | 0; night = DAY.NIGHT_MIN | 0; } catch (e) { return []; }   /* the map's own waking day */
    var frac = 0; try { frac = Math.max(0, Math.min(1, ((DAY.min | 0) - wake) / Math.max(1, night - wake))); } catch (e) {}
    var out = [];
    ps.forEach(function (p) {
      var a = bs[p.from], b = bs[p.to]; if (!a || !b) return;
      try { if (root.BohemiaHomeMap && root.BohemiaHomeMap.isMine && (root.BohemiaHomeMap.isMine(p.from) || root.BohemiaHomeMap.isMine(p.to))) return; } catch (e) {}   /* __NO_CUSTOM_ON_HIS_SCREEN__ (CUSTOM ONE): no envoy of his outfit's slot walks, none is sent to it by the web */
      var id = 'web:' + p.n + ':' + p.kind + ':' + p.from + '>' + p.to, R = EN.routes[id];
      if (!R) { var da = null, db = null; try { da = townDoor(a.x, a.y); db = townDoor(b.x, b.y); } catch (e) {}
        var r = null; try { r = da && db ? cityRoute(da[0], da[1], db[0], db[1]) : null; } catch (e) { r = null; }
        R = EN.routes[id] = r && r.length > 1 ? r : [[a.x | 0, a.y | 0], [b.x | 0, b.y | 0]]; }
      var span = Math.max(1, (p.arrive | 0) - (p.depart | 0) + 1), u = Math.max(0, Math.min(1, ((d - (p.depart | 0)) + frac) / span));
      var f = u * (R.length - 1), i = Math.min(R.length - 1, Math.floor(f)), t = f - i, c0 = R[i], c1 = R[Math.min(R.length - 1, i + 1)];
      out.push({ id: id, kind: p.kind, from: p.from, to: p.to, act: p.act, word: p.word || null, u: u, x: c0[0] + (c1[0] - c0[0]) * t, y: c0[1] + (c1[1] - c0[1]) * t,
        cell: [Math.round(c0[0] + (c1[0] - c0[0]) * t), Math.round(c0[1] + (c1[1] - c0[1]) * t)], next: c1, home: cheb(c0[0], c0[1], a.x, a.y) < 2 || cheb(c0[0], c0[1], b.x, b.y) < 2 });
    });
    return out;
  }
  /* the map's own party for the drawer: its gang, its kind, the way it faces */
  function asParty(e) { return { id: e.id, agenda: e.kind === 'caravan' ? 'caravan' : e.kind === 'patrol' ? 'patrol' : 'envoy', from: { faction: e.from, x: e.x, y: e.y }, at: { x: e.cell[0], y: e.cell[1] }, to: { x: e.next[0], y: e.next[1] }, toward: e.to, arrived: false }; }
  function plate(e) {
    var A = String(e.from).toUpperCase(), B = String(e.to).toUpperCase(), K = (W('kind_' + e.kind) || e.kind).toUpperCase(), why = W('why_' + e.act);
    return say(W('plate'), { a: A, kind: K, b: B }) + (why ? ' · ' + why.toUpperCase() : '');
  }

  /* ---------- DRAWN, the map's own way ---------- */
  function draw(ox, oy) {
    EN.hits = []; if (!EN.on || !EN.data) return false;
    var L = list(), drew = 0, moving = false, kp = 1; try { kp = MAP_PEOPLE_K; } catch (e) {}
    L.forEach(function (e, idx) {
      if (e.home) return;   /* inside its own town or the one it is going to: part of the town */
      try { if (fogHides(e.cell[0], e.cell[1])) return; } catch (x) {}
      var pp = asParty(e); try { if (typeof mapSeesParty === 'function' && !(typeof mapShows === 'function' ? mapShows('envoy', e.cell[0], e.cell[1], mapSeesParty(pp)) : mapSeesParty(pp))) return; } catch (x) {}   /* WORLD 28 (rule 536(f)): the one sight, counted */
      var q = iso(e.x, e.y, ox, oy); if (q.sx < -40 || q.sx > CVW + 40 || q.sy < -40 || q.sy > CVH + 60) return;
      var fy = q.sy + TH / 2 - mapStandLift(e.cell[0], e.cell[1]);
      try { MAP_DEPTH.ref = mapDepthRef(e.cell[0], e.cell[1]); } catch (x) {}
      try { mapPartyDraw(pp, 40 + idx, q.sx, fy + 2, mapArtBeat() + idx, null); } catch (x) { EN.err = String(x && x.message || x); }
      try { MAP_DEPTH.ref = null; } catch (x) {}
      drew++;
      var box = { x: q.sx - 18 * kp, y: fy - 44 * kp, w: 36 * kp, h: 48 * kp }, h = { id: e.id, e: e, box: box, plate: null, said: null };
      if (EN.sel === e.id) { h.said = plate(e); try { h.plate = partyPlatePush('env:' + e.id, q.sx, box.y, { count: men(e), skulls: partySkulls(men(e)), going: h.said }); } catch (x) {} }
      EN.hits.push(h);
    });
    EN.drew = { on: L.length, drawn: drew };
    try { MAP_DREW.envoys = EN.drew; } catch (x) {}
    return moving;
  }
  function men(e) { var M = (EN.data && EN.data.men && EN.data.men.value) || {}; return M[e.kind] || M.envoy; }

  /* ---------- a finger: read it, then go after it ---------- */
  function tap(sx, sy) {
    for (var i = EN.hits.length - 1; i >= 0; i--) { var h = EN.hits[i], b = h.box, pb = h.plate;
      var inB = sx >= b.x && sx <= b.x + b.w && sy >= b.y && sy <= b.y + b.h, inP = pb && sx >= pb.x && sx <= pb.x + pb.w && sy >= pb.y - 4 && sy <= pb.y + pb.h + 4;
      if (!inB && !inP) continue;
      if (EN.sel !== h.id) { EN.sel = h.id; root.__ENVOY_LOOK = { id: h.id, plate: plate(h.e) }; try { render(); } catch (e) {} return true; }
      EN.sel = null; EN.chase = h.id;
      if (cheb(city.x, city.y, h.e.cell[0], h.e.cell[1]) <= 1) { meetNow(h.e); return true; }
      try { travelTo(0, 0, h.e.cell); } catch (e) {} return true;
    }
    return false;
  }
  /* a block walked: the one he goes after, when he is beside it */
  function step() {
    if (!EN.chase || !EN.on || !EN.data) return false;
    try { if (root.navigator && root.navigator.webdriver && !root.__ENVOYS_ON) return false; } catch (e) {}
    var e = list().filter(function (q) { return q.id === EN.chase; })[0]; if (!e) { EN.chase = null; return false; }
    if (cheb(city.x, city.y, e.cell[0], e.cell[1]) > 1) { try { if (!TRAVEL) travelTo(0, 0, e.cell); } catch (x) {} return false; }
    return meetNow(e);
  }
  function meetNow(e) {
    EN.chase = null; try { travelStop(); } catch (x) {}
    if (EN.met[e.id] === day()) { try { travelSay(say(W('met_today'), { kind: W('kind_' + e.kind) || e.kind })); } catch (x) {} return false; }
    EN.met[e.id] = day();
    if (e.kind === 'patrol') { try { if (root.BohemiaGangPosts && BohemiaGangPosts.meet(asParty(e))) return true; } catch (x) {} return false; }
    return card(e);
  }
  function card(e) {
    var RE = root.BohemiaRoadEvents; if (!RE || !RE.card || !RE.apply) return false;
    var A = String(e.from), B = String(e.to), leader = '', other = '';
    try { var Wb = LL().web(); leader = BohemiaLeaders.leader(Wb, A); leader = leader && (leader.name || leader.title) || ''; other = BohemiaLeaders.leader(Wb, B); other = other && (other.name || other.title) || ''; } catch (x) {}
    var o = { a: A, b: B, A: A.toUpperCase(), B: B.toUpperCase(), kind: W('kind_' + e.kind) || e.kind, leader: leader || W('their_boss'), otherleader: other || W('their_boss'), word: e.word || '' };
    var ctx = { id: 'envoy:' + e.id, name: A, why: 'the ' + A + ' ' + o.kind };
    var done = function (fx, how) { EN.log.push({ id: e.id, how: how, day: day() }); if (EN.log.length > 30) EN.log.shift();
      var out = RE.apply(fx || {}, ctx); if (!out || !out.fight) { RE.close(); if (out && out.say) RE.card({ quiet: true, name: o.A + ' ' + o.kind.toUpperCase(), text: out.say, got: out.got || [], opts: [] }); } return out; };
    var loot = ((EN.data.loot && EN.data.loot.value) || {})[e.kind] || 0, n = men(e) + ((EN.data.guard_more && EN.data.guard_more.value) || 0);
    var text = say(W('stop_' + e.kind) || W('stop_envoy'), o) + '\n\n' + say(W('carry_' + e.act) || W('carry_any'), o);
    var robFx = { fight: { foe: 'brigands', n: n, label: say(W('fight_label'), o), win: { bats: loot, say: say(W('robbed'), o) }, lose: { say: say(W('rob_lost'), o) } },
      mood: { place: 'faction:' + A, act: 'attack_them' } };
    var opts = [
      { t: W('opt_pass'), tag: '', fn: function () { done({ say: say(W('passed'), o) }, 'pass'); } },
      { t: W('opt_news'), tag: W('tag_news'), fn: function () { done({ say: say(W('news_' + e.act) || W('news_any'), o) }, 'news'); } },
      { t: W('opt_rob'), tag: (RE.tagOf ? RE.tagOf({ fx: robFx }) : '') || 'A FIGHT', fn: function () { done(robFx, 'rob'); } }   /* WORLD 28 12/6 (rule 538(b)): the chip says what robbing them costs, the road's one chip maker */
    ];
    EN.last = { id: e.id, kind: e.kind, act: e.act, from: A, to: B, text: text, opts: opts.map(function (x) { return x.t; }) }; root.__ENVOY_LAST = EN.last;
    RE.card({ look: 'faction_' + A.toLowerCase(), name: o.A + ' ' + o.kind.toUpperCase(), from: say(W('from'), o), text: text, head: say(W('head'), o), opts: opts });
    return true;
  }
  /* rule 533(a): where a finger is on a drawn party of the web, how far from its middle */
  function hitAt(sx, sy) { var best = null; EN.hits.forEach(function (h) { var b = h.box; if (sx < b.x || sx > b.x + b.w || sy < b.y || sy > b.y + b.h) return;
      var d = Math.hypot(sx - (b.x + b.w / 2), sy - (b.y + b.h / 2)); if (!best || d < best.d) best = { d: d }; });
    return best ? { d: best.d, go: function () { return tap(sx, sy); } } : null; }
  function status() { var L = list(); return { ready: !!EN.data, on: L.length, drew: EN.drew, sel: EN.sel, chase: EN.chase, last: EN.last || null, log: EN.log.slice(), kinds: L.map(function (e) { return e.kind; }) }; }
  EN.hitAt = hitAt; EN.list = list; EN.draw = draw; EN.tap = tap; EN.step = step; EN.meet = function (id) { var e = list().filter(function (q) { return q.id === id; })[0]; return e ? meetNow(e) : false; }; EN.status = status; EN.plate = plate;
})(typeof window !== 'undefined' ? window : this);
