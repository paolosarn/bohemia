/* ==========================================================================
   THE MAP'S CARDS (HOVER ONE, 12/12/26; VAMILY rule 618, ask row 1086; research records/BOHEMIA_HOVER_ONE_THE_CARD_UNDER_THE_FINGER_12_12_26.md).
   PAOLO 12/12: 'when I'm on mouse and keyboard and I hover my mouse over one of my crew members or over a settlement, it will show me
   shit'. The one card (slices/bohemia_hover_card.js) on the map: this file only says WHAT IS UNDER THE POINTER, in the game's own
   words and numbers, asking the map's own answer to 'what is the finger on' (BohemiaMapFinger.gather: the tap's rule, so the card
   is always about what a click would open) and the map's own readers. Nothing here draws on the map or decides anything.
     A TOWN       its name and kind; who holds it and how they stand with him (the phone's RELATIONS word and number, 'NEVER MET');
                  its trouble now (Battle Brothers' situations: SICKNESS, MARKET DAY...) and what that leaves it short of; what it
                  sells (the shops he saw; 'NEVER BEEN IN' keeps a town's secrets, rule 504); what is new since he was there, else
                  when the next comes (the town clock); a big house's bosses
     HIS COMPANY  its name, his men, food and medicine in DAYS (the top bar's own days: engine/bohemia_burn.js), its strength
                  (BohemiaJobKinds.strength, Battle Brothers' roster strength)
     A BAND       what it is, how many (Battle Brothers' words), what it is doing, its skulls against him; its home; its cart
     A PARTY      the same for a roaming party and the hunters coming for him
     A BOSS       his name and place, how many stand there, his skulls, beaten or not
   THE HOLD AND HIS MAP'S PIN MENU (the research's s5): a finger held on a THING is the card's; his map's held finger (550 ms, the pin
   menu) waits for the bare ground, where pins go, and for the computer's right button everywhere (slices/bohemia_his_map.js held()
   asks BohemiaHover.holding()). The hold that showed a card never walks him anywhere (CB._tapStart let go, took()).
   Words draft:true.
   ========================================================================== */
(function (root) {
  'use strict';
  var HM = root.BohemiaHoverMap = { asks: 0, cards: 0, last: null, err: null, bound: false };
  var TIER = { camp: 'CAMP', town: 'TOWN', fortress: 'FORTRESS' };
  var BAND = [['HOSTILE', 9], ['THREATENING', 19], ['UNFRIENDLY', 29], ['COLD', 39], ['NEUTRAL', 59], ['OPEN', 69], ['FRIENDLY', 79], ['VERY FRIENDLY', 89], ['ALLIED', 100]];   /* the phone's RELATIONS bands (slices/bohemia_phone.js BANDS) */
  function up(s) { return String(s == null ? '' : s).toUpperCase(); }
  function inBox(b, x, y, pad) { pad = pad || 0; return !!b && b.w > 0 && b.h > 0 && x >= b.x - pad && x <= b.x + b.w + pad && y >= b.y - pad && y <= b.y + b.h + pad; }
  function cv() { return document.getElementById('cv'); }
  function geo() { var c = cv(); if (!c) return null; var r = c.getBoundingClientRect(); if (!r.width || !r.height) return null; try { return { r: r, kx: CVW / r.width, ky: CVH / r.height }; } catch (e) { return null; } }
  function client(g, b) { return b ? { left: g.r.left + b.x / g.kx, top: g.r.top + b.y / g.ky, right: g.r.left + (b.x + b.w) / g.kx, bottom: g.r.top + (b.y + b.h) / g.ky } : null; }
  function onMap() {
    try { if (MODE !== 'city' || SKY) return false; } catch (e) { return false; }
    try { if (LOOP && LOOP.frame && LOOP.frame.style.display === 'block') return false; } catch (e) {}
    try { if (typeof LOOK !== 'undefined' && LOOK.on) return false; } catch (e) {}
    try { if (root.BohemiaMapFinger && BohemiaMapFinger.open) return false; } catch (e) {}
    try { if (root.__HIS_MAP_MENU && root.__HIS_MAP_MENU.open) return false; } catch (e) {}
    try { if (root.MEET && MEET.up) return false; } catch (e) {}
    return true;
  }
  function day() { try { return loopDay(); } catch (e) { return 0; } }
  function ls(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }

  /* ---------------- A TOWN ---------------- */
  function standing(name) {
    var bars = ((ls('bohemia.relations.v1') || {}).bars) || {};
    var k = Object.keys(bars).filter(function (n) { return up(n) === up(name); })[0];
    if (k == null) return { word: 'NEVER MET', tone: 'dim' };
    var v = +bars[k], w = 'ALLIED'; for (var i = 0; i < BAND.length; i++) if (v <= BAND[i][1] + 0.999) { w = BAND[i][0]; break; }
    return { word: w + ' ' + Math.round(v), tone: v < 30 ? 'bad' : v >= 70 ? 'good' : '' };
  }
  function visited(name) { try { return townLastVisit(name) != null; } catch (e) { return false; } }
  function sells(name) {
    try { var S = root.BohemiaHisMap && BohemiaHisMap.state ? BohemiaHisMap.state() : null, e = S && S.shops ? S.shops[name] : null;
      if (!e || !e.open) return null;
      var W = root.BohemiaTownMix && BohemiaTownMix.words ? BohemiaTownMix.words(e.open) : e.open.map(up);
      return W.length ? W.join(' · ') : 'NOTHING TO BUY'; } catch (e) { return null; }
  }
  /* its trouble now (the living map's situations, the town screen's own roll) and what that leaves it short of */
  function trouble(name) {
    var out = { now: [], short: [] };
    try { var tr = BohemiaLivingMap.traitsFor(LIVING_MAP.traits, name, day()) || [];
      tr.forEach(function (t) { if (!t) return; out.now.push(up(t.name || t.id));
        if ((+t.medicine_buy_mult || 0) > 1) out.short.push('MEDICINE');
        if ((+t.food_buy_mult || 0) > 1 || (t.food_stock_mult != null && +t.food_stock_mult < 1)) out.short.push('FOOD');
        if (t.stock_mult != null && +t.stock_mult < 1) out.short.push('STOCK'); }); } catch (e) {}
    out.short = out.short.filter(function (s, i) { return out.short.indexOf(s) === i; });
    return out;
  }
  function newWords(name) {
    try { var n = townNewSince(name) || []; if (n.length) return { t: n.map(function (k) { return 'NEW ' + up(k === 'work' ? 'work' : k); }).join(' · '), tone: 'gold' }; } catch (e) {}
    try { var cl = townClockLine(name); if (cl) return { t: cl, tone: 'dim' }; } catch (e) {}
    return null;
  }
  /* HOME BASE TWELVE 12/13 (VAMILY rule 632(a)(b)): HIS OWN PLACE is never a town of somebody's: the faction slot's id ('Custom') never
     reaches the card, it says his company's name, HELD BY his company and TO YOU: YOURS, and who lives there (draft:true) */
  function homeCard(t, key, box) {
    var HM = root.BohemiaHomeMap, T = HM && HM.title ? HM.title() : null, st = HM && HM.state ? HM.state() : null, rows = [], lines = [];
    var Y = (st && st.yours) || {};
    var co = (T && T.company) || 'THE CREW';
    rows.push(['HELD BY', co, 'gold', true]); rows.push(['TO YOU', Y.held_by || 'YOURS', 'gold', true]);
    var n = st && st.residents ? st.residents.length : 0; if (n) rows.push(['LIVING HERE', String(n), '', true]);
    try { var bk = root.lotBookFor(root.BohemiaBetween.mine()), b = 0; for (var k in bk.lots) if (bk.lots[k].done) b++; if (b) rows.push(['STANDING', b + (b === 1 ? ' BUILDING' : ' BUILDINGS'), '', true]); } catch (e) {}
    if (T && T.named) lines.push({ t: up(T.of) + ' PLACE', tone: 'dim' });
    return { key: key, kind: 'town', title: (T && T.title) || co, tag: (T && T.under && !T.named) ? T.under : 'HOME', rows: rows, lines: lines, box: box, gold: true };
  }
  function homeIs(name) {
    try { var m = root.BohemiaBetween && BohemiaBetween.mine(); if (m && String(name).toUpperCase().replace(/[\s_]/g, '') === String(m).toUpperCase().replace(/[\s_]/g, '')) return true; } catch (e) {}
    try { return typeof root.lotIsMine === 'function' && !!root.lotIsMine(name); } catch (e) { return false; }
  }
  function townCard(t, key, box) {
    if (homeIs(t && t.name)) return homeCard(t, key, box);
    var name = String(t.name || ''), tier = t.tier || null; if (!tier) { try { tier = mapTierOf(name); } catch (e) { tier = null; } }
    var seen = visited(name), rows = [], lines = [], tr = trouble(name);
    var holder = t.faction || t.owner || t.by || (t.real ? null : name);
    if (holder) rows.push(['HELD BY', up(holder), '', true]);
    if (holder) { var st = standing(holder); rows.push(['TO YOU', st.word, st.tone, true]); }
    if (tr.now.length) rows.push(['NOW', tr.now.join(' · '), 'bad', true]);
    if (tr.short.length) rows.push(['SHORT OF', tr.short.join(' · '), 'bad', true]);
    if (seen) { var s = sells(name); if (s) rows.push(['SELLS', s, '', true]);
      try { var jn = townJobsCount(name); if (jn != null) rows.push(['WORK', jn ? jn + (jn === 1 ? ' JOB' : ' JOBS') : 'NONE UP', jn ? '' : 'dim', true]); } catch (e) {}
      var nw = newWords(name); if (nw) lines.push(nw); }
    else lines.push({ t: 'Never been in. What it sells is a secret until you walk in.', tone: 'dim' });   /* draft:true */
    try { var bl = townBossesLine(name); if (bl) lines.push({ t: bl, tone: 'dim' }); } catch (e) {}
    return { key: key, kind: 'town', title: name, tag: TIER[tier] || (t.real ? 'PLACE' : ''), rows: rows, lines: lines, box: box, gold: false };
  }

  /* ---------------- HIS COMPANY ---------------- */
  function bar(f) {
    var docs = [document]; try { if (root.top && root.top.document !== document) docs.unshift(root.top.document); } catch (e) {}
    for (var i = 0; i < docs.length; i++) { try { var e = docs[i].querySelector('[data-f="' + f + '"]'); if (!e) continue;
      var b = e.querySelector('b'), dl = e.querySelector('i.dl'), n = b ? String(b.textContent).trim() : String(e.textContent || '').trim();
      return { n: n, days: dl ? (dl.getAttribute('data-days') != null ? +dl.getAttribute('data-days') : null) : null, said: dl ? String(dl.textContent).trim() : '', low: !!(dl && dl.classList.contains('low')) }; } catch (e2) {} }
    return null;
  }
  function daysWord(r) { if (!r) return null; if (r.said) return r.said; if (r.days != null) return r.days + (r.days === 1 ? ' DAY' : ' DAYS'); return r.n ? r.n + ' ON HAND' : null; }
  function companyCard(box) {
    var name = 'THE CREW'; try { name = localStorage.getItem('bohemia.company.name.v1') || ((root.BOH_START && BOH_START.picks && BOH_START.picks()) || {}).name || name; } catch (e) {}
    var men = null; try { men = crewCount(); } catch (e) {}
    var cr = bar('crew'), cap = cr && /\/\s*(\d+)/.test(cr.n) ? +cr.n.match(/\/\s*(\d+)/)[1] : null;
    var food = bar('food'), meds = bar('meds'), rows = [];
    if (men != null) rows.push(['MEN', men + (cap ? ' OF ' + cap : ''), '', true]);
    if (food) rows.push(['FOOD', daysWord(food) || food.n, food.low ? 'bad' : '', true]);
    if (meds) rows.push(['MEDICINE', daysWord(meds) || meds.n, meds.low ? 'bad' : '', true]);
    try { var S = root.BohemiaJobKinds && BohemiaJobKinds.strength ? BohemiaJobKinds.strength() : null; if (S && S.strength != null) rows.push(['STRENGTH', String(Math.round(S.strength)), 'gold']); } catch (e) {}
    var lines = []; try { if (typeof TRAVEL !== 'undefined' && TRAVEL && TRAVEL.to && TRAVEL.i < TRAVEL.path.length) lines.push({ t: 'On the road.', tone: 'dim' }); } catch (e) {}   /* draft:true */
    return { key: 'company', kind: 'company', title: up(name), tag: 'YOUR COMPANY', rows: rows, lines: lines, box: box, gold: true };
  }
  function companyBox() {
    try { var Y = MAP_DREW && MAP_DREW.you; if (!Y || !isFinite(Y.x) || !isFinite(Y.y)) return null;
      var w = Math.max(28, (Y.w | 0) || 0), h = Math.max(30, (Y.h | 0) || 0);
      return { x: Y.x - w / 2, y: Y.y - h, w: w, h: h * 0.78 }; } catch (e) { return null; }   /* his body, head to knees: the block under his feet is the ground, where a held finger pins (his map) */
  }

  /* ---------------- A BAND, A PARTY, THE HUNTERS ---------------- */
  function countWord(n) { try { return up(partyWord(n)); } catch (e) { return n + (n === 1 ? ' MAN' : ' MEN'); } }
  function skullsOf(n) { try { return partySkulls(n); } catch (e) { return 2; } }
  var SKULL_WORD = { 1: 'FEWER THAN YOUR MEN', 2: 'ABOUT YOUR MEN', 3: 'MORE THAN YOUR MEN' };   /* draft:true: the map's own line (partySkulls) */
  function wildCard(c, key, box) {
    var WB = root.BohemiaWild; if (!WB) return null;
    var id = String(key).replace(/^wild(cart|home)?:/, ''), cart = /^wildcart:/.test(key), home = /^wildhome:/.test(key);
    if (cart) return { key: key, kind: 'cart', title: 'THEIR CART', tag: 'LEFT ON THE ROAD', lines: [{ t: 'What they carried. A tap takes it.', tone: 'dim' }], box: box };   /* draft:true */
    if (home) return { key: key, kind: 'home', title: up(c.name), tag: 'A CAMP OF THEIRS', lines: [{ t: 'They send bands out from here.', tone: 'dim' }], box: box };   /* draft:true */
    var b = null; try { b = WB.byId(id); } catch (e) {} if (!b) { try { (WB.hits || []).forEach(function (h) { if (h && String(h.id) === id) b = h.b; }); } catch (e) {} } if (!b) return null;
    var n = 3; try { n = WB.menOf(b); } catch (e) {}
    var what = up(c.name); try { what = up(WB.kindWord(b, n)); } catch (e) {}
    var doing = ''; try { doing = up(WB.doingOf(b)); } catch (e) {}
    var sk = skullsOf(n), rows = [['HOW MANY', countWord(n), '', true], ['AGAINST YOU', SKULL_WORD[sk] || '', sk >= 3 ? 'bad' : sk === 1 ? 'good' : '', true]];
    if (doing) rows.push(['DOING', doing, '', true]);
    try { if (b.home && b.home.name) rows.push(['FROM', up(b.home.name), 'dim', true]); } catch (e) {}
    return { key: key, kind: 'band', title: what, tag: 'IN THE WILD', skulls: sk, rows: rows, box: box };
  }
  function partyCard(c, key, box) {
    var h = c.h || {}, info = null;
    try { if (h.hunt && typeof HUNT !== 'undefined' && HUNT) info = { count: HUNT.count, going: HUNT.hold ? 'HOLDING THE FIELD' : 'COMING FOR YOU', name: HUNT.name || c.name, hunt: true };
      else { var p = h.p || partyById(h.id); if (p) { var n = partySizeOf(p); info = { count: n, going: partyGoing(p), name: (p.from && p.from.faction ? (root.homeSay ? root.homeSay(p.from.faction) : p.from.faction) : c.name) };   /* __NO_CUSTOM_ON_HIS_SCREEN__ (CUSTOM ONE) */ } } } catch (e) {}
    if (!info) return null;
    var sk = skullsOf(info.count), rows = [['HOW MANY', countWord(info.count), '', true], ['AGAINST YOU', SKULL_WORD[sk] || '', sk >= 3 ? 'bad' : sk === 1 ? 'good' : '', true]];
    if (info.going) rows.push(['DOING', up(info.going), info.hunt ? 'bad' : '', true]);
    if (!info.hunt) { var st = standing(info.name); rows.push(['TO YOU', st.word, st.tone, true]); }
    return { key: key, kind: 'party', title: up(info.name), tag: info.hunt ? 'COMING FOR YOU' : 'ON THE ROAD', skulls: sk, rows: rows, box: box };
  }

  /* ---------------- A BOSS ---------------- */
  function bossCard(c, key, box) {
    var n = String(key).replace(/^boss:/, ''), B = root.BohemiaBosses, r = null;
    try { var Dd = B && B.data ? B.data() : null; ((Dd && Dd.bosses) || []).forEach(function (x) { if (x && x.n === n) r = x; }); } catch (e) {}
    var wn = null; try { wn = B && B.warn ? B.warn(n) : null; } catch (e) {}
    var men = wn && wn.men ? wn.men : null; if (men == null) { try { var mm = B && B.men ? B.men(n) : null; men = mm ? mm.length : null; } catch (e) {} }
    var S = null; try { S = root.BohemiaHisMap && BohemiaHisMap.state ? BohemiaHisMap.state() : null; } catch (e) {}
    var down = false; try { down = !!(S && S.boss && ((S.boss.down && S.boss.down[n]) || (S.boss.beaten && S.boss.beaten[n]))); } catch (e) {}
    if (!down && /^THE /.test(up(c.name)) && r && r.place && up(c.name) === up(r.place.name)) down = true;   /* his map names a fallen place by its place alone */
    var rows = [];
    if (r && r.place && r.place.name) rows.push(['WHERE', up(r.place.name), '', true]);
    if (men != null && !down) rows.push(['HOW MANY', men + (men === 1 ? ' STANDS THERE' : ' STAND THERE'), '', true]);
    var lines = []; if (down) lines.push({ t: 'Beaten. What he guarded is yours.', tone: 'good' });   /* draft:true */
    else if (r && r.line) lines.push({ t: String(r.line), tone: 'dim' });
    return { key: key, kind: 'boss', title: up(n), tag: down ? 'BEATEN' : 'A BOSS', skulls: down ? 0 : (wn && wn.skulls) || 0, rows: rows, lines: lines, box: box };
  }

  /* ---------------- WHAT IS UNDER THE POINTER ---------------- */
  function plain(c, key, box) {   /* the map's other marks: a road post, an envoy, a kill, a job, the raft: their name and what they are */
    var TAG = { post: 'A ROAD POST', envoy: 'AN ENVOY', kill: 'A KILL', job: 'YOUR JOB', raft: 'ON THE WATER', news: 'NEWS' };   /* draft:true */
    return { key: key, kind: c.kind, title: up(c.name || TAG[c.kind] || ''), tag: TAG[c.kind] || '', box: box };
  }
  function ask(x, y) {
    HM.asks++;
    if (!onMap()) return null;
    var g = geo(); if (!g) return null;
    var p = { x: (x - g.r.left) * g.kx, y: (y - g.r.top) * g.ky };
    if (p.x < 0 || p.y < 0 || p.x > CVW || p.y > CVH) return null;
    var out = null;
    try {
      /* a town's one news mark (WORLD THIRTY-TWO): the town's card */
      var ML = root.BohemiaMapLess, nh = ML && ML.hitAt ? ML.hitAt(p.x, p.y) : null;
      if (nh && nh.name) { var tt = null; (MAP_TOWN_HIT || []).forEach(function (q) { if (q && up(q.name) === up(nh.name)) tt = tt || q; });
        out = townCard(tt || { name: nh.name }, 'town:' + up(nh.name), client(g, nh.box || (tt && tt.plate) || null)); }
      /* his own crew: drawn over everything under it */
      if (!out) { var yb = companyBox(); if (yb && inBox(yb, p.x, p.y, 2)) out = companyCard(client(g, yb)); }
      if (!out) {
        var C = root.BohemiaMapFinger && BohemiaMapFinger.gather ? BohemiaMapFinger.gather(p.x, p.y) : [];
        var named = C.filter(function (c) { return c.onName; }), c = named.length === 1 ? named[0] : C[0];
        if (c) { var box = client(g, c.box);
          if (c.kind === 'town') out = townCard(c.t || { name: c.name }, c.key, box);
          else if (c.kind === 'wild') out = wildCard(c, c.key, box);
          else if (c.kind === 'party') out = partyCard(c, c.key, box);
          else if (c.kind === 'boss') out = bossCard(c, c.key, box);
          else out = plain(c, c.key, box); }
      }
    } catch (e) { HM.err = String(e && e.message || e); out = null; }
    if (out) { out.sig = out.key + '|' + JSON.stringify([out.rows, out.lines, out.skulls]); HM.cards++; HM.last = { key: out.key, kind: out.kind, title: out.title }; }
    return out;
  }
  /* the hold that showed a card is not a walk: the map's tap lets go of it (his map's pin menu asks BohemiaHover.holding()) */
  function took() { try { CB._tapStart = null; } catch (e) {} }
  function bind() {
    if (HM.bound) return true; var c = cv(); if (!c || !root.BohemiaHover) return false;
    HM.bound = BohemiaHover.bind(c, ask, { took: took });
    return HM.bound;
  }
  if (!bind()) { var n = 0, t = setInterval(function () { if (bind() || ++n > 120) clearInterval(t); }, 500); }
  HM.ask = ask; HM.bind = bind; HM.townCard = townCard; HM.companyCard = companyCard; HM.wildCard = wildCard; HM.partyCard = partyCard; HM.bossCard = bossCard;
})(typeof window !== 'undefined' ? window : this);
