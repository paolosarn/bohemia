/* ==========================================================================================================
   THE LATE-GAME CRISIS, ON THE MAP  (CRISIS ONE, 12/12/26; VAMILY rule 612, 556, 499(h), 526, 604)

   PAOLO 12/12: 'I'm on day 250. I did two endgame crises and it was just so much fun... I know we don't have endgame crisis.'
   Research and design: records/BOHEMIA_CRISIS_ONE_THE_RESEARCH_FIRST_12_12_26.md. The rules are engine/bohemia_crisis.js (pure);
   every kind and every word is records/target/bb/crises.json; every number is party_math.json 'crisis' (partyV('crisis')).
   This file owns no rule and no word. It walks the crisis on the map's day (DAY.day) with the facts the map already counts
   (the company's strength, Battle Brothers' own formula: BohemiaJobKinds.strength(); its men; the difficulty), and hands what
   the crisis did to the places he meets it:
     THE ROAD          the rumours (Battle Brothers' warnings, ~20 days of them) and every turn of the war, from his best man's
                       mouth on the map's glass and the same line on the phone's FEED (the camp's one voice, BohemiaCampMoments.tell;
                       9/20: nothing pops up, text comes from a mouth with a face)
     THE MAP           a town under siege wears the attackers' camp round it and their flag; a town taken flies the taker's flag;
                       a raided town smokes; each with a plate (UNDER SIEGE, TAKEN BY ..., RAIDED), through the map's own plates
     THE TOWN          visit(name, leaders): the situation card the settlement screen meets (Battle Brothers' Besieged, Conquered,
                       Raided, its prices and stock), laid beside the leaders' cards the map already hands it
     THE BOARD         traitsAt(name, day): the crisis's work asks first on that town's board (offers from crises.json board.rows,
                       each a job kind the map already plays, its fight the right enemy); taking one picks his side (Battle
                       Brothers: the other side turns hostile); doing one moves the war; the last fight ends it at his hand
     THE TEST DOOR     SETTINGS, THE LATE GAME: START IT NOW (TEST). Paolo sees the war without playing 70 days.
   Kept with the campaign (bohemia.crisis.v1, stamped with the campaign's code), so a reload never says a thing twice.
   API: window.BohemiaCrisis = { ready(), status(), tick(), visit(name, leaders), traitsAt(name, day), startNow(kind), draw(ox, oy),
        offers(), log() }. Read hook for a gate: window.__CRISIS_LOG (what it said, newest last).
   [bb] Battle Brothers' late-game crises (bb_all/1146 and their contracts, events, situations). [analog horror] the dam's
   hum on the radio stops for a night; a town's flag changed while nobody watched.
   ========================================================================================================== */
(function () {
  'use strict';
  if (window.BohemiaCrisis) return;
  var KEY = 'bohemia.crisis.v1', D = null, REC = null, CAMP = null, LOG = [], LOADING = false, HITS = [];
  window.__CRISIS_LOG = LOG;
  function E() { return window.BohemiaCrisisEngine || null; }
  function N() { try { return typeof partyV === 'function' ? { value: partyV('crisis') } : null; } catch (e) { return null; } }
  function day() { try { return (typeof DAY !== 'undefined' && DAY && DAY.day) ? DAY.day | 0 : 0; } catch (e) { return 0; } }
  function started() { try { return !!(typeof LOOP !== 'undefined' && LOOP && LOOP.start && LOOP.start.name); } catch (e) { return false; } }
  function campaign() {
    try { if (window.BohemiaTownClock && BohemiaTownClock.campaign) { var c = BohemiaTownClock.campaign(); if (c) return String(c); } } catch (e) {}
    try { if (typeof WORLD_SEED !== 'undefined' && WORLD_SEED) return String(WORLD_SEED); } catch (e) {}
    return 'bohemia';
  }
  function load() {
    if (D || LOADING || typeof fetch === 'undefined') return;
    LOADING = true;
    fetch('../records/target/bb/crises.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { D = j; LOADING = false; offersIn(); }).catch(function () { LOADING = false; });
  }
  load();
  function store() { try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); return s && typeof s === 'object' ? s : null; } catch (e) { return null; } }
  function save() { try { if (REC) localStorage.setItem(KEY, JSON.stringify({ camp: CAMP, rec: REC })); } catch (e) {} }
  function rec() {
    var X = E(); if (!X || !D) return null;
    var c = campaign(); if (REC && CAMP === c) return REC;
    var s = store(); CAMP = c;
    REC = (s && s.camp === c && s.rec && s.rec.v === 1) ? s.rec : X.make(c);
    if (!(s && s.camp === c)) { REC.day = Math.max(0, day() - 1); save(); }   /* a game he is already in: from today, never the whole past at once */
    return REC;
  }

  /* ---------- the facts the map already counts ---------- */
  function mine(name) { try { return typeof hisPlace === 'function' && hisPlace(name); } catch (e) { return false; } }
  function bases() { try { return typeof ctBases === 'function' ? ctBases() : null; } catch (e) { return null; } }
  var GRAPH = null;
  (function () { try { fetch('../engine/BOHEMIA_faction_graph.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { GRAPH = j; }).catch(function () {}); } catch (e) {} })();
  function relOf(a, b) {
    try { var B = window.BohemiaBetween; if (B && B.between) { var r = B.between(a, b); if (r && typeof r.score === 'number') return r.score; if (r && typeof r.init === 'number') return r.init; } } catch (e) {}
    var f = GRAPH && GRAPH.factions && GRAPH.factions[a], l = f && f.relations && f.relations[b];
    if (!l) return 0; return /war|hostile|prey/.test(l) ? -80 : /respect|adjacent|ally|friend/.test(l) ? 30 : 0;
  }
  function houses() {
    var b = bases(); if (!b) return [];
    var F = (GRAPH && GRAPH.factions) || {}, ids = Object.keys(b).filter(function (n) { return n && n !== 'Custom' && !mine(n); });
    return ids.map(function (id) { var f = F[id] || {}, rel = {};
      ids.forEach(function (o) { if (o !== id) rel[o] = relOf(id, o); });
      return { id: id, power: +f.act1_power || 0, seats: [id], x: b[id].x, y: b[id].y, neutral: !!(f.protected_neutral || f.universally_respected || f.politically_neutral), rel: rel }; });
  }
  function strength() { try { var S = window.BohemiaJobKinds && BohemiaJobKinds.strength ? BohemiaJobKinds.strength() : null; return S ? +S.strength || 0 : 0; } catch (e) { return 0; } }
  function men() { try { var P = window.BohemiaPhone && BohemiaPhone.P; if (P && P.company) return P.company().men | 0; } catch (e) {} try { return BohemiaJobKinds.strength().men | 0; } catch (e) { return 0; } }
  function difficulty() { try { var B = window.parent && window.parent !== window ? window.parent.BohemiaDifficulty : window.BohemiaDifficulty; return B && B.get ? B.get().id : null; } catch (e) { return null; } }
  /* how a place and a house are said (the towns are their houses' seats: 'the Mob town'; a house: 'the Mob') */
  function W(k) { return (D && D.words && D.words[k]) || ''; }
  function said(kind, id) {
    if (id == null) return '';
    if (kind === 'town') return mine(id) ? 'our place' : String(W('town') || 'the {name} town').replace('{name}', id);
    return String(W('house') || 'the {name}').replace('{name}', id);
  }
  /* the towns by how far they are from him (the test door's first siege is the nearest, so he sees it; a big house last, since its
     bosses post nothing to a nobody, rule 506(b), and a day-one company is a nobody) */
  function near() { var b = bases(); if (!b) return null; var x = 0, y = 0; try { x = city.x; y = city.y; } catch (e) { return null; }
    var big = function (n) { try { return (typeof mapTierOf === 'function' && mapTierOf(n)) === 'fortress' ? 1 : 0; } catch (e) { return 0; } };
    return Object.keys(b).filter(function (n) { return n !== 'Custom' && !mine(n); }).sort(function (p, q) { return (big(p) - big(q)) || (Math.max(Math.abs(b[p].x - x), Math.abs(b[p].y - y)) - Math.max(Math.abs(b[q].x - x), Math.abs(b[q].y - y))); }); }
  function facts() { return { day: day(), strength: strength(), men: men(), difficulty: difficulty(), houses: houses(), towns: Object.keys(bases() || {}).filter(function (n) { return n !== 'Custom' && !mine(n); }), near: near(), say: said }; }

  /* ---------- the voice: his best man, on the glass and on the FEED ---------- */
  function tell(id, tag, line) {
    if (!line) return false;
    var M = window.BohemiaCampMoments, ok = false;
    try { if (M && M.tell) { M.tell('crisis:' + id, tag, line, 'crisis'); ok = true; } } catch (e) {}
    LOG.push({ id: id, tag: tag, line: line, day: day(), said: ok, at: Date.now() }); if (LOG.length > 60) LOG.splice(0, LOG.length - 60);
    return ok;
  }
  function tagOf(ev) { var T = (D && D.tags) || {}; return T[ev.kind] || T.any || 'THE WAR'; }
  function hear(evs) {
    (evs || []).forEach(function (ev) {
      if (ev.kind === 'warning' || ev.kind === 'calm') return;   /* the warning is heard as its first rumour */
      var line = ev.line;
      if (ev.kind === 'status') { line = String(W('status') || '').replace('{word}', ev.word); }
      if (ev.kind === 'rumour' && line) line = String(W('rumour') || '{line}').replace('{line}', line);
      tell(ev.kind + ':' + (ev.crisis || '') + ':' + ev.day + ':' + (ev.town || ev.n || ev.word || ''), tagOf(ev), line);
    });
  }

  /* ---------- the clock ---------- */
  function tick() {
    if (!started()) return 0;
    var X = E(), r = rec(); if (!X || !r) return 0;
    var d = day(); if (!d) return 0;
    if (r.day > d) r.day = d - 1;   /* an older save loaded: the clock went back */
    if (r.day >= d) return 0;
    var ev = X.step(r, facts(), D, N());
    hear(ev.slice(-6));   /* a long rest: the last few, never a wall */
    save();
    return ev.length;
  }
  setInterval(function () { try { if (!document.hidden) tick(); } catch (e) {} }, 2000);

  /* ---------- the board: the crisis's work asks first ---------- */
  function jobsNow() { var X = E(), r = rec(); if (!X || !r) return []; try { return X.jobs(r, facts(), D, N()); } catch (e) { return []; } }
  function traitsAt(name, d) {
    var out = []; jobsNow().forEach(function (j) { if (j.town === name) out.push('crisis:' + (REC && REC.kind) + ':' + j.kind); });
    return out;
  }
  /* the crisis's offers: the board's loader appends their board half (slices/bohemia_board_shelf.js withMore, crises.json
     board.rows[].offer, so the map, the town's screen and the phone deal one list); their job half is laid into the job kinds' rows
     here, the way a modder adds a row: each a kind the map already plays, with its own legs so the fight is the crisis's enemy */
  var IN = { kinds: false };
  function offersIn() {
    var rows = (D && D.board && D.board.rows) || []; if (!rows.length) return;
    try { var JK = window.BohemiaJobKinds, J = JK && JK.data ? JK.data() : null;
      if (J && J.offers && !IN.kinds) { rows.forEach(function (o) { if (o && o.id && !J.offers[o.id] && o.row) J.offers[o.id] = JSON.parse(JSON.stringify(o.row)); }); IN.kinds = true; } } catch (e) {}
  }
  setInterval(function () { try { if (D && !IN.kinds) offersIn(); } catch (e) {} }, 1500);
  function offers() { return ((D && D.board && D.board.rows) || []).map(function (o) { return o.id; }); }
  function rowOf(id) { var rows = (D && D.board && D.board.rows) || []; for (var i = 0; i < rows.length; i++) if (rows[i].id === id) return rows[i]; return null; }
  /* he takes one: a war job picks his side (Battle Brothers: taking one side makes the other side hostile) */
  function took(job) {
    var row = job && rowOf(job.id), X = E(), r = rec(); if (!row) return;
    /* a crisis job's every fight is the crisis's enemy, its kind's twist too (Battle Brothers' contracts turn; here the worse crowd is
       the other house's, or the invaders', never a road crew that wandered into the war) */
    var kd0 = (D && D.kinds && D.kinds[row.crisis]) || {}, foes = [kd0.foe].concat(kd0.invaders || []);
    (job.legs || []).forEach(function (L) { if (L && L.fight && kd0.foe && foes.indexOf(L.fight.foe) < 0) { L.fight.foe = kd0.foe; if (L.fight.label && !/their|the /i.test(L.fight.label)) L.fight.label = String((D.words && D.words.twist_label) || L.fight.label); } });
    if (!X || !r || r.phase !== 'live') return;
    var town = job.from, owner = X.holder(r, town) || town, s = X.side(r, owner);
    job.crisis = { kind: row.job, town: town, side: owner, target: null };
    var J = jobsNow().filter(function (j) { return j.town === town && j.kind === row.job; })[0]; if (J) job.crisis.target = J.target;
    if (s) {
      var acts = (D && D.side_acts) || [], ally = function (t) { return X.holder(r, t) === s.enemy; };
      (facts().towns || []).filter(ally).forEach(function (t) { acts.forEach(function (a) { try { BohemiaJobKinds.hear(t, a, 'crisis:side:' + t + ':' + a); } catch (e) {} }); });
      var kd = D.kinds[r.kind] || {}; tell('side:' + s.side, tagOf({ kind: 'side' }), String(kd.side_line || '').replace('{side}', said('house', s.side)).replace('{enemy}', said('house', s.enemy)));
    }
    save();
  }
  /* he finished one: the war moves (a relieve breaks its town's siege, a siege turns its town to his side, the last fight ends it) */
  function paidJob(job) {
    var row = job && rowOf(job.id), X = E(), r = rec(); if (!row || !X || !r || r.phase !== 'live' || row.crisis !== r.kind) return;
    var c = job.crisis || {}, f = facts(), ev;
    if (row.climax) ev = X.credit(r, 'climax', { f: f }, D, N());
    else ev = X.credit(r, 'job', { job: row.job, town: row.job === 'siege' ? c.target : c.town, f: f }, D, N());
    hear(ev); save();
  }
  try { window.addEventListener('bohemia-job-paid', function (e) { var d = e && e.detail; if (d && d.job) paidJob(d.job); }); } catch (e) {}
  /* a band of the crisis's own enemy beaten on the road (an invasion's heavies, its kids, its machines): 'every army destroyed'
     (the wild's own fight stamp, read the way the wild reads it, slices/bohemia_wild_bands.js) */
  var CREDITED = {};
  function bandBeaten(id, kind) {
    var X = E(), r = rec(); if (!X || !r || r.phase !== 'live' || CREDITED[id]) return; var kd = D.kinds[r.kind] || {};
    if ((kd.invaders || []).indexOf(kind) < 0) return;
    CREDITED[id] = 1; hear(X.credit(r, 'band', { f: facts() }, D, N())); save();
  }
  try { window.addEventListener('message', function (e) { var m = e && e.data; if (!m || m.type !== 'BOHEMIA_CITY_COMBAT_END') return;
    var st = String(window.FIGHT_STAMP || ''); if (!/^wild:/.test(st)) return;
    var id = st.slice(5).split('@')[0], o = m.outcome || {}, won = !!(o.victory || o.result === 'win') && !o.withdrew && !o.retreated, L = window.__WILD_MET;
    if (won && L && L.id === id) bandBeaten(id, L.kind); }); } catch (e) {}

  /* ---------- the town screen: its situation card ---------- */
  function visit(name, leaders) {
    var X = E(), r = rec(); if (!X || !r || !name) return leaders;
    var t = X.town(r, name, day(), D); if (!t || !t.state) return leaders;
    var S = (D && D.situations && D.situations[t.state]) || null; if (!S) return leaders;
    var card = { id: 'crisis_' + t.state, name: S.name, caused_by: 'crisis', bb: S.source, buy_mult: S.buy_mult, sell_mult: S.sell_mult, stock_mult: S.stock_mult,
      recruits_mult: S.recruits_mult, food_buy_mult: S.food_buy_mult, food_stock_mult: S.food_stock_mult, until: t.until, draft: true, says: {} };
    Object.keys(S.says || {}).forEach(function (k) { card.says[k] = String(S.says[k]).replace('{by}', said('house', t.by)).replace('{holder}', said('house', t.holder)); });
    var out = leaders ? JSON.parse(JSON.stringify(leaders)) : { town: name, day: day(), traits: [], gossip: [], draft: true };
    out.traits = [card].concat(out.traits || []);
    return out;
  }

  /* ---------- the map: the siege's camp and flag, the taker's flag, the raid's smoke ---------- */
  var INK = null;
  (function () { try { fetch('../engine/BOHEMIA_faction_colours.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { INK = j && j.factions; }).catch(function () {}); } catch (e) {} })();
  function ink(id) { var D2 = (D && D.inks) || {}; return (INK && INK[id] && INK[id].hex) || D2[id] || D2.any || '#b8342a'; }
  function plate(t, sx, topY, col) {
    try { g.font = '700 9px ' + (typeof FACE === 'function' ? FACE('casing') : 'monospace'); var w = g.measureText(t).width, box = { x: sx - w / 2 - 3, y: topY - 13, w: w + 6, h: 11 };
      MAP_PLATES.push({ t: t, lx: sx - w / 2 - 3, ly: topY - 13, w: w, col: col, sx: sx, cy: topY, r: 6, box: box, wild: true }); return box; } catch (e) { return null; }
  }
  function draw(ox, oy) {
    HITS = []; var X = E(), r = rec(); if (!X || !r) return false;
    var b = bases(); if (!b) return false;
    var names = {}; Object.keys(r.towns || {}).forEach(function (n) { names[n] = 1; }); Object.keys(r.owner || {}).forEach(function (n) { names[n] = 1; });
    var u = Math.max(1, Math.min(4, Math.round(TW / 9))), kp = 1, ng = false; try { kp = MAP_PEOPLE_K; } catch (e) {} try { ng = isNight(); } catch (e) {}
    var drew = 0;
    Object.keys(names).forEach(function (n) {
      var at = b[n]; if (!at) return;
      try { if (typeof fogHides === 'function' && fogHides(at.x, at.y)) return; } catch (e) {}
      var q = iso(at.x, at.y, ox, oy); if (q.sx < -60 || q.sx > CVW + 60 || q.sy < -80 || q.sy > CVH + 80) return;
      var t = X.town(r, n, day(), D) || {}, fy = q.sy + TH / 2, st = t.state;
      g.save();
      /* __THE_MAP_MARKERS_ARE_REAL__ (MARKERS ONE 12/15, ask row 1229): the attackers' camps round the walls are real camps in their colour,
         the taker's flag a banner on a real pole, a raided town's roofs smoke (slices/bohemia_map_markers_real.js); the painted tarps and
         sticks below are the way before (MARKERS.on = false). Nothing stands in while the sheet loads */
      var RM = window.BohemiaMarkers && window.MARKERS && window.MARKERS.on !== false ? window.BohemiaMarkers : null;
      if (RM) {
        var bt0 = 0; try { bt0 = mapArtBeat(); } catch (e) {}
        if (RM.ready()) {
          if (st === 'besieged') [[-1.6, 0.9], [1.5, 1.1], [0.2, 1.8]].forEach(function (pq, i) {
            var cx = at.x + pq[0], cy = at.y + pq[1], cq = iso(cx, cy, ox, oy); RM.draw(RM.pick('camp', (cx * 3) | 0, (cy * 3 + i) | 0), cq.sx, cq.sy + TH / 2, { tint: ink(t.by), gx: Math.round(cx), gy: Math.round(cy) }); });
          else if (st === 'raided') { RM.smoke(q.sx - 6 * kp, fy - 14 * kp, { dark: true, alpha: 0.75, seed: 3 }); RM.smoke(q.sx + 8 * kp, fy - 10 * kp, { dark: true, alpha: 0.6, seed: 7, lean: 0.6 }); }
          if (t.holder) RM.banner(q.sx - 18 * kp, fy, 40 * kp, ink(t.holder), bt0 >> 1);
        }
        st = '__real';
      }
      if (st === 'besieged') {   /* the attackers' camp round the walls: four tarps and fires, their flag on a pole */
        var col = ink(t.by), ring = [[-14, 4], [12, 5], [-6, 10], [8, -6]];
        ring.forEach(function (p, i) { var x0 = q.sx + p[0] * u * 0.9, y0 = fy + p[1] * u * 0.6;
          g.fillStyle = '#4f463a'; g.beginPath(); g.moveTo(x0 - 4 * u, y0); g.lineTo(x0, y0 - 4 * u); g.lineTo(x0 + 4 * u, y0); g.closePath(); g.fill();
          g.fillStyle = col; g.fillRect(Math.round(x0 - u), Math.round(y0 - 4 * u), u, u);
          g.fillStyle = ng ? '#ffd27a' : '#ff8a2a'; if (i % 2 === 0) g.fillRect(Math.round(x0 + 4 * u), Math.round(y0 - u), u, u); });
        g.fillStyle = '#1f1b19'; g.fillRect(Math.round(q.sx + 16 * u), Math.round(fy - 14 * u), u, 14 * u);
        g.fillStyle = col; g.fillRect(Math.round(q.sx + 17 * u), Math.round(fy - 14 * u), 5 * u, 3 * u);
      } else if (st === 'raided') {   /* smoke off the roofs */
        g.fillStyle = 'rgba(40,36,34,.55)'; [[-4, -10], [3, -14], [-1, -19], [5, -22]].forEach(function (p, i) { g.fillRect(Math.round(q.sx + p[0] * u), Math.round(fy + p[1] * u), (3 + i % 2) * u, (3 + i % 2) * u); });
      }
      if (t.holder && st !== '__real') {   /* the taker's flag over the town, for good (Battle Brothers: 'The board has changed.') */
        g.fillStyle = '#1f1b19'; g.fillRect(Math.round(q.sx - 18 * u), Math.round(fy - 16 * u), u, 16 * u);
        g.fillStyle = ink(t.holder); g.fillRect(Math.round(q.sx - 17 * u), Math.round(fy - 16 * u), 5 * u, 3 * u);
      }
      g.restore();
      st = t.state;
      var word = st === 'besieged' ? String(W('plate_siege') || 'UNDER SIEGE') : st === 'conquered' ? String(W('plate_taken') || 'TAKEN BY {by}').replace('{by}', String(t.holder || t.by || '').toUpperCase())
        : st === 'raided' ? String(W('plate_hit') || 'RAIDED') : null;
      if (word && TW >= 8) { var pb = plate(word, q.sx, fy - 18 * u, st === 'besieged' || st === 'raided' ? '#ff8f7a' : '#efe6d2'); if (pb) HITS.push({ town: n, box: pb }); }
      drew++;
    });
    try { MAP_DREW.crisis = { drew: drew, towns: Object.keys(names).length }; } catch (e) {}
    return false;
  }

  /* ---------- the test door: SETTINGS, THE LATE GAME (Paolo sees it without playing 70 days) ---------- */
  function startNow(kind) {
    var X = E(), r = rec(); if (!X || !r || !started()) return null;
    var ev = X.startNow(r, day(), kind || null, facts(), D, N());
    hear(ev); save(); try { if (typeof render === 'function') render(); } catch (e) {}
    return X.status(r, D, N());
  }
  function door() {
    var P = null; try { P = window.parent && window.parent !== window ? window.parent.document : null; } catch (e) { P = null; }
    if (!P) return;
    /* UI SEVENTEEN 12/13 (HUNT ONE #12, SWEEP ONE #10, rule 607: 'old text... elements that are part of past UI updates'): a test door is
       the workshop's, never the player's. The demo (the game he hands a friend) has no START THE WAR NOW (TEST) in its settings; the
       alpha keeps it. The late game still comes on its own day; a checker starts it with BohemiaCrisis.startNow() */
    try { if (window.parent.__BOHEMIA_DEMO_BUILD || window.__BOHEMIA_DEMO_BUILD) return; } catch (e) {}
    var card = P.getElementById('setcard'); if (!card || P.getElementById('setcrisis')) return;
    var host = P.createElement('div'); host.id = 'setcrisis'; host.className = 'setrow';
    var l = P.createElement('span'); l.className = 'setlab'; l.textContent = String(W('door_label') || 'THE LATE GAME'); host.appendChild(l);
    var bt = P.createElement('button'); bt.id = 'setcrisisgo'; bt.className = 'setbtn'; bt.type = 'button'; bt.style.minHeight = '44px';
    bt.textContent = String(W('door_button') || 'START THE WAR NOW (TEST)'); host.appendChild(bt);
    bt.addEventListener('click', function () {
      var st = null; try { st = startNow(); } catch (e) {}
      bt.textContent = st && st.phase === 'live' ? String(W('door_done') || 'IT STARTED. CLOSE THIS AND LOOK AT THE MAP.') : String(W('door_wait') || 'START A GAME FIRST');
    });
    var close = P.getElementById('setclose'); if (close && close.parentNode === card) card.insertBefore(host, close); else card.appendChild(host);
  }
  setInterval(function () { try { if (D && started()) door(); } catch (e) {} }, 2500);

  function status() { var X = E(), r = rec(); return X && r ? X.status(r, D, N()) : null; }
  window.BohemiaCrisis = { ready: function () { return !!rec(); }, status: status, tick: tick, visit: visit, traitsAt: traitsAt, startNow: startNow, draw: draw,
    offers: offers, took: took, log: function () { return LOG.slice(); }, hits: function () { return HITS.slice(); }, jobs: jobsNow, data: function () { return D; } };
})();
