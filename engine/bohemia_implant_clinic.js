/* ============================================================================
   THE DOCTOR FITS THE PART (PERKS 6, 12/6/26; VAMILY rule 524 with (f) and (g)).
   PAOLO 12/6: 'right off the bat, wherever settlements you think are good enough to have it at, you can buy endgame implants... anyone
   could, you just need the money, you need the batteries'; then, the same hour: 'What do you mean back rooms... the doctor has nothing
   to do with this? We already have doctors and shit, bro'; and the risk: 'have it fair, tough, but not often... let's say a 15-day
   debuff, some calm shit, we have a bunch of debuffs you can be inspired by'.
   MEASURED BEFORE A LINE WAS WRITTEN: five real parts, their prices and their perks were in the game (implants.json, ECONOMY THREE;
   implant_perks.json and BohemiaRoster.fitImplant, PERKS 5), and nothing anywhere fitted one: fitImplant had no caller but a gate, and
   only the men who came with a part (the old guard's knee) ever had a perk of one.
   NOW THE DOCTOR WE ALREADY HAVE (the town screen's clinic) sells and fits them from the first day. No back room, no new place:
     WHERE   a clinic carries the parts of its town's size (records/target/bb/implant_clinic.json carried_at: a camp's none, a town's four,
             a fortress's five with the camera eye), only where the town's mix opened a clinic (rule 503); his own camp is never a town;
     STOCK   one of each; a part fitted is gone from that clinic until the shops' clock brings the next (rule 504(a), the host's period);
     PRICE   implants.json's own number (the one battery table holds it), the only gate: any man of his, a new hire, a veteran or YOU;
     FIT     BohemiaRoster.fitImplant(m, id, day, true): the part goes in the doctor's book by his name, so the crew screen and the fight
             read it, and its perks wake on the part's own days (PERKS 5);
     RISK    ours.json implant_fitting (TUNING's): goes_wrong of the fittings leave a fresh wound for debuff_days, a row of the injury
             table the part names (implant_clinic.json fitting_wounds; BohemiaCondition.operated), fading like any fresh wound and halved
             at any clinic (rule 241); never death, never the part lost. The roll is seeded (the world seed's own hash and stream, rule
             495(b)) by the place, the man, the part, the map's day and how many parts the book holds, so a reload never re-rolls it.
   PRICE (CLINIC ONE 12/6, rule 557): every part is an endgame buy, 3,000 to 17,500 (implants.json floor and ladder; the record
             records/BOHEMIA_CLINIC_ONE_AN_IMPLANT_IS_AN_ENDGAME_PRICE_12_6_26.md).
   THE DOCTOR'S SHELF (CLINIC ONE 12/6, rule 557(c)) draws inside the clinic's own sheet (the town screen hands what it borrows,
   IMPLANT_CLINIC in slices/BOHEMIA_SETTLEMENT_SCREEN.html, its tile the shops' own cell): the parts as the shops' cells with a picture
   and the price; one tap lights a part and fills its card (IN A FIGHT, TO LIVE WITH, THE SURGERY, the price against his purse); when
   he can pay, WHO GETS IT; one tap on a man says his name and the price; a second pays and fits (rule 249, the stall's way). Words
   draft:true, in the data file. Gate: gates/an_implant_is_an_endgame_price_gate.js.
   Gate: gates/the_doctor_fits_the_part_gate.js. Record: records/BOHEMIA_PERKS_SIX_THE_DOCTOR_FITS_THE_PART_12_6_26.md.
   node: require('./bohemia_implant_clinic.js')
   ============================================================================ */
(function (root) {
  'use strict';
  var HASREQ = (typeof module !== 'undefined' && module.exports && typeof require !== 'undefined');
  var D = { clinic: null, implants: null, ours: null }, HOST = null, SEL = { part: null, man: null, t: 0 }, SOLD = 'bohemia.clinic.parts.v1';
  function V(o) { return o && o.value != null ? o.value : null; }
  function WS() { if (root.BohemiaWorldSeed) return root.BohemiaWorldSeed; try { return HASREQ ? require('./bohemia_world_seed.js') : null; } catch (e) { return null; } }
  function RO() { return root.BohemiaRoster || null; }
  function CO() { return root.BohemiaCondition || null; }
  function MW() { return root.BohemiaMoneyWords || null; }
  function fill(t, o) { return MW() ? MW().fill(t, o) : String(t); }
  function set(clinic, implants, ours) { D.clinic = clinic || D.clinic; D.implants = implants || D.implants; D.ours = ours || D.ours; return D; }
  function load(base) {
    base = base || '../records/target/bb/';
    var j = function (u) { return root.fetch(base + u).then(function (r) { return r.ok ? r.json() : null; }); };
    return Promise.all([j('implant_clinic.json'), j('implants.json')]).then(function (a) { set(a[0], a[1]); again(); return D; }).catch(function () { return D; });
  }
  function again() { if (!HOST) return; try { if (HOST.S().open === 'clinic') HOST.openB('clinic'); } catch (e) {} }
  function ready() { return !!(D.clinic && D.implants); }

  /* THE SHELF: the parts this size of town's clinic carries, cheapest first; the price is implants.json's */
  function rows() { return ((D.implants && D.implants.implants) || []).slice().sort(function (a, b) { return a.price - b.price; }); }
  function row(id) { return rows().filter(function (r) { return r.id === id; })[0] || null; }
  function carried(tier) { var L = (V(D.clinic && D.clinic.carried_at) || {})[tier] || []; return rows().filter(function (r) { return L.indexOf(r.id) >= 0; }); }
  function priceOf(id) { var r = row(id); return r ? r.price : null; }
  /* THE DELIVERY: of_each of every part a stock; what was fitted here in this stock's period, by the place and the period */
  function soldBook() { try { return JSON.parse(root.localStorage.getItem(SOLD) || '{}') || {}; } catch (e) { return {}; } }
  function soldHere(place, period) { return soldBook()[place + ':' + period] || []; }
  function inStock(place, period, id) {
    var each = (V(D.clinic && D.clinic.delivery) || {}).of_each || 0;
    return soldHere(place, period).filter(function (x) { return x === id; }).length < each;
  }
  function markSold(place, period, id) {
    var b = soldBook(), k = place + ':' + period;
    Object.keys(b).forEach(function (x) { if (x.indexOf(place + ':') === 0 && x !== k) delete b[x]; });   /* an old stock's sales are the old stock's */
    b[k] = (b[k] || []).concat([id]);
    try { root.localStorage.setItem(SOLD, JSON.stringify(b)); } catch (e) {}
  }

  /* THE TABLE'S ODDS (ours.json implant_fitting, TUNING's) and the wound a part can leave (the injury table's rows it names) */
  function nums() { var O = D.ours || (RO() && RO().data && RO().data.ours); return V(O && O.implant_fitting); }
  function woundsOf(id) { return ((V(D.clinic && D.clinic.fitting_wounds) || {})[id] || []).slice(); }
  /* one fitting's roll: { bad, row, days }; seeded so a reload never re-rolls it (o: place, man, id, day, n) */
  function roll(o) {
    var F = nums(), ws = WS(); if (!F || !ws) return { bad: false, row: null, days: 0 };
    var r = ws.rng(ws.hash(['implant-fit', o.place, o.man, o.id, o.day, o.n].join(':'))), u = r(), w = r(), L = woundsOf(o.id);
    var bad = u < F.goes_wrong && L.length > 0;
    return { bad: bad, row: bad ? L[Math.min(L.length - 1, Math.floor(w * L.length))] : null, days: bad ? F.debuff_days : 0, u: u };
  }
  function hasPart(m, id) { var R = RO(); return !!(R && R.partsOf && R.partsOf(m).some(function (p) { return p.id === id; })); }
  function bookSize() { try { var b = JSON.parse(root.localStorage.getItem('bohemia.implants.v1') || '{}') || {}; return Object.keys(b).reduce(function (n, k) { return n + ((b[k] || []).length | 0); }, 0); } catch (e) { return 0; } }
  /* THE FITTING: the part into the man and the doctor's book, the shelf's one gone, the roll; a bad one a wound, never the part lost.
     ctx: { day, place, period }. Returns { ok, has, bad, row, days, wound } */
  function fit(m, id, ctx) {
    var R = RO(); ctx = ctx || {}; if (!R || !m || !row(id)) return { ok: false };
    if (hasPart(m, id)) return { ok: false, has: true };
    var n = bookSize();
    if (!R.fitImplant(m, id, ctx.day, true)) return { ok: false };
    if (ctx.place != null) markSold(ctx.place, ctx.period, id);
    var r = roll({ place: ctx.place, man: String(m.name).toUpperCase(), id: id, day: ctx.day | 0, n: n });
    var wound = r.bad && CO() && CO().operated ? CO().operated(m.main ? 'YOU' : m.name, !!m.main, r.row, r.days, ctx.day | 0, id) : null;
    return { ok: true, bad: r.bad, row: r.row, days: r.days, wound: wound };
  }

  /* ---------- the clinic's sheet ---------- */
  function W() { return V(D.clinic && D.clinic.words) || {}; }
  function nm(m) { return m.main ? 'YOU' : String(m.name).toUpperCase(); }
  function first(m) { return nm(m).split(/\s+/)[0]; }   /* a man's plate carries his first name, the crew line's receipt tag (UI ELEVEN's picker record s4) */
  function say(m) { return m.main ? 'you' : String(m.name).charAt(0) + String(m.name).slice(1).toLowerCase(); }
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  function partWord(r) { return cap(r.name); }
  function wakesDays(id) { var I = RO() && RO().data && RO().data.implantPerks, P = I && I.parts && I.parts.value[id]; return P ? P.wakes_after_days | 0 : 0; }
  function wakesLine(id) { var d = wakesDays(id); return d > 0 ? fill(W().wakes_after, { days: d }) : W().wakes_now; }
  function oneIn(p) { return p > 0 ? '1 in ' + Math.round(1 / p) : null; }
  function odds() { var F = nums(); return F && F.goes_wrong > 0 ? oneIn(F.goes_wrong) : null; }

  /* ==== THE DOCTOR'S SHELF (CLINIC ONE 12/6; VAMILY rule 557(c), Paolo 12/6: 'the menu sucks. It doesn't describe to me what happens
     in that implant... And that UI looks like horse shit anyway'). MEASURED BEFORE: five cream bars with a name and a price; a tap put a
     13-line medical paragraph in the doctor's mouth; the men repeated the price on every row; the sheet ran off the phone. NOW the
     shops' own shelf (Battle Brothers' market: small cells, the price under each, red over his purse) with a picture of each part, and
     ONE CARD under it, the shops' strip's way (rules 249, 250): IN A FIGHT (the perk in plain English with the game's numbers), TO LIVE
     WITH (what he waits for or gives up), THE SURGERY (1 in 10, 15 days of the part's own wound rows with their numbers, never death)
     and the price against his purse. Every number is read from its table (ours.json, implant_perks.json, injuries.json through
     BohemiaLongInjury, implants.json), never typed into a sentence; the sentences are implant_clinic.json shelf (draft:true). Then WHO
     GETS IT, only when he can pay (the sheet's own buttons, three across, no price on a man). Record:
     records/BOHEMIA_CLINIC_ONE_AN_IMPLANT_IS_AN_ENDGAME_PRICE_12_6_26.md s6. ==== */
  /* the game's own numbers the shelf's sentences name, each read from ours.json (TUNING's one table) */
  function ours() { return D.ours || (RO() && RO().data && RO().data.ours) || null; }
  function numbers() {
    var O = ours() || {}, w = V(O.armour_weight) || {}, cls = function (id) { return ((w.classes || []).filter(function (c) { return c.id === id; })[0] || {}).walk_ap; };
    var fire = V(O.armory_fire) || {}, grip = V(O.perk_steady_grip) || {}, whip = V(O.whip) || {}, flash = V(O.perk_sees_the_flash) || {}, cry = V(O.perk_the_name_they_whisper) || {};
    var death = typeof O.struck_down_death_chance === 'number' ? O.struck_down_death_chance : V(O.struck_down_death_chance);
    return { death_in: oneIn(death), recoil: fire.burst && fire.burst.recoil_per_round, swap_ap: grip.swap_extra_ap, disarm_pct: whip.disarm_pct,
      heavy_ap: cls('heavy'), heaviest_ap: cls('heaviest'), shown_rounds: flash.shown_rounds, shout_tiles: cry.range_tiles };
  }
  function SH() { return V(D.clinic && D.clinic.shelf) || {}; }
  /* the surgery's wound rows a part can leave, said with their numbers: 'an Infected Wound (−25% hitpoints, −25% max fatigue)' */
  function woundWords(id) {
    var L = root.BohemiaLongInjury || (HASREQ ? (function () { try { return require('./bohemia_long_injury.js'); } catch (e) { return null; } })() : null);
    return woundsOf(id).map(function (k) {
      var f = L && L.freshOf ? L.freshOf(k) : null, nm = f ? f.name : String(k).replace(/_/g, ' ');
      var fx = f && f.effects_text ? f.effects_text.map(function (t) { return String(t).charAt(0) + String(t).slice(1).toLowerCase(); }).join(', ') : '';
      return (/^[aeiou]/i.test(nm) ? 'an ' : 'a ') + nm + (fx ? ' (' + fx + ')' : '');
    }).join(W().or || ' or ');
  }
  /* THE CARD'S FOUR LINES for one part, filled from the tables: { title, fight, live, surgery } (the gate reads the same call) */
  function card(id) {
    var r = row(id), s = SH()[id] || {}, F = nums() || {}, n = numbers(); if (!r) return null;
    var o = Object.assign({ days: F.debuff_days, odds: odds(), wounds: woundWords(id), wakes: wakesLine(id) }, n);
    return { id: id, title: partWord(r).replace(/^(A|An) /, '').toUpperCase(), short: s.short || partWord(r).toUpperCase(), price: r.price,
      fight: s.fight ? fill(s.fight, o) : '', live: s.live ? fill(s.live, o) + ' ' + o.wakes : o.wakes, surgery: fill(W().surgery, o) };
  }
  /* each part's picture, drawn a pixel at a time on a 12 by 12 grid: steel, dark steel, dried blood (analog horror, never chrome) */
  var PX = {
    pacemaker: ['............', '..######....', '.#oooooo#...', '.#o####o#...', '.#o#..#o#...', '.#o####o#...', '.#oooooo#...', '..######....', '.....r......', '......r.....', '.......rr...', '.........rr.'],
    cochlear: ['...#####....', '..#.....#...', '.#..###..#..', '.#.#...#.#..', '....#..#.#..', '...#..#..#..', '...#.#..#...', '...#...#....', '....###.....', '.oo.........', 'o##o........', '.oo.........'],
    powered_arm: ['..#.#.#.....', '..#.#.#.#...', '..#.#.#.#...', '..#######...', '.#oooooo#...', '.#oooooo#...', '..#oooo#....', '...#oo#.....', '...#oo#.....', '...#rr#.....', '...#oo#.....', '...####.....'],
    powered_knee: ['...####.....', '...#oo#.....', '...#oo#.....', '...#oo#.....', '..######....', '..#rrrr#....', '..######....', '....##......', '....##......', '....##......', '...####.....', '..######....'],
    camera_eye: ['............', '...######...', '..#......#..', '.#..####..#.', '#..#oooo#..#', '#..#orro#..#', '#..#oooo#..#', '.#..####..#.', '..#......#..', '...######...', '............', '............']
  };
  var INK = { '#': '#b9bdbf', 'o': '#5c6266', 'r': '#b8281c' };
  function glyph(id) {
    var c = document.createElement('canvas'); c.width = 12; c.height = 12; c.className = 'imppx'; c.dataset.px = id;
    var g = c.getContext && c.getContext('2d'), P = PX[id]; if (!g || !P) return c;
    P.forEach(function (rw, y) { for (var x = 0; x < rw.length; x++) { var k = INK[rw[x]]; if (k) { g.fillStyle = k; g.fillRect(x, y, 1, 1); } } });
    return c;
  }
  var CSS = '#sheet .grid.parts{grid-template-columns:repeat(5,minmax(0,1fr));max-width:420px}'
    + '#sheet .grid.parts .slot canvas.imppx{width:24px;height:24px;image-rendering:pixelated;flex:0 0 auto}'
    + '#sheet .grid.parts .slot .nm2{font-size:11px;line-height:12px;letter-spacing:0}'
    + '#sheet .grid.parts .slot em.money{font-size:11px}'
    + '.impc{margin:6px 0 2px;padding:6px 8px;border:1px solid var(--line,#4a3b2c);border-radius:3px;background:linear-gradient(160deg,#2e241a,#1d1610);'
    + 'box-shadow:inset 1px 1px 0 rgba(255,232,205,.12),0 1px 0 #000;color:var(--ink,#e9dccb);font-size:12px;line-height:15px;min-height:60px}'
    + '.impc .imph{display:flex;align-items:center;gap:6px;font-weight:bold;letter-spacing:1px;color:#f0d9c4}'
    + '.impc .imph canvas.imppx{width:24px;height:24px;image-rendering:pixelated}.impc .imph b{flex:1 1 auto;min-width:0}'
    + '.impc .imph .impp{color:var(--gold,#f1d38a);white-space:nowrap}'
    + '.impc .imphave{font-size:11px;letter-spacing:1px;color:#9fc38f;margin:1px 0 3px 30px}.impc .imphave.short{color:#ff6a4d}'
    + '.impc p{margin:3px 0 0}.impc p i{font-style:normal;font-size:11px;letter-spacing:1px;color:var(--gold,#f1d38a);margin-right:5px}'
    + '#sheet #partmen{grid-template-columns:repeat(auto-fill,minmax(48px,1fr))}#sheet #partmen .act{min-height:44px;padding:2px 3px;letter-spacing:0}#sheet #partmen .act>span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;font-size:11px}';
  function style() { if (document.getElementById('impc-css')) return; var s = document.createElement('style'); s.id = 'impc-css'; s.textContent = CSS; (document.head || document.documentElement).appendChild(s); }
  function cardEl(id, have) {
    var el = document.createElement('div'); el.className = 'impc'; el.id = 'impcard';
    if (!id) return null;   /* SAY LESS ONE (rule 643(b)): no part picked, no card and no sentence telling him how to tap */
    var c = card(id), short = Math.max(0, c.price - have); el.dataset.part = id; el.dataset.price = c.price; el.dataset.short = short;
    var h = document.createElement('div'); h.className = 'imph'; h.appendChild(glyph(id));
    var t = document.createElement('b'); t.textContent = c.title; h.appendChild(t);
    var p = document.createElement('span'); p.className = 'impp'; p.textContent = HOST.money(c.price); h.appendChild(p); el.appendChild(h);
    if (short) { var hv = document.createElement('div'); hv.className = 'imphave short'; hv.textContent = fill(W().have, { have: HOST.money(have) }) + ' ' + fill(W().short_by, { short: HOST.money(short) }); el.appendChild(hv); }   /* his purse is on the top bar; the card says it only when he is short */
    [['fight', W().fight_label, c.fight], ['live', W().live_label, c.live], ['surgery', W().surgery_label, c.surgery]].forEach(function (x) {
      var l = document.createElement('p'); l.dataset.line = x[0]; var i = document.createElement('i'); i.textContent = x[1]; l.appendChild(i); l.appendChild(document.createTextNode(x[2])); el.appendChild(l); });
    return el;
  }
  /* does this town's clinic carry parts? (the sheet's own line and the clinic's nobody-hurt line ask it) */
  function carries(host) { var S = host && host.S(); return !!(ready() && S && S.place && !S.camp && carried(S.place.tier).length); }
  function idleLine() { return W().idle; }
  function sheet(host, body, acts) {
    HOST = host || HOST; var S = HOST.S(); if (!ready() || !S || !S.place || S.camp) return 0;
    var list = carried(S.place.tier), place = S.place.name, period = HOST.period(), have = HOST.bats();
    if (!list.length) return 0;   /* SAY LESS ONE (his vote 12/13, ask row 1154: 'tells me a service isnt there'): a clinic with no parts shows no shelf and no sign saying so */
    var h = document.createElement('div'); h.className = 'gridh'; h.textContent = W().head;
    style();
    if (SEL.part && !list.some(function (r) { return r.id === SEL.part; })) SEL.part = null;
    /* the sheet stands on the screen's foot and grows upward, so the shelf is laid LAST: the card and the men above it change, the
       boxes never move while he combs through them (rule 250), and they sit under his thumb */
    var grid = document.createElement('div'); grid.className = 'grid parts'; grid.id = 'partsgrid';
    list.forEach(function (r) {
      var stock = inStock(place, period, r.id), c = card(r.id) || {};
      var b = HOST.tile({ name: c.short, kind: 'implant', id: r.id }, function () {
        SEL.part = SEL.part === r.id ? null : r.id; SEL.man = null; HOST.openB('clinic'); }, stock ? r.price : W().sold_short, stock);   /* browsing never changes the doctor's line, so nothing on the sheet moves (rules 249, 250): the card says it all */
      var gi = b.querySelector('i'); if (gi) b.replaceChild(glyph(r.id), gi); else b.insertBefore(glyph(r.id), b.firstChild);
      b.dataset.part = r.id; b.dataset.price = r.price; b.dataset.stock = stock ? '1' : '0';
      if (!stock) { b.classList.add('gone'); b.disabled = true; } else if (r.price > have) b.classList.add('dear');
      if (SEL.part === r.id) b.classList.add('sel');
      grid.appendChild(b);
    });
    var ce = cardEl(SEL.part, have); if (ce) acts.appendChild(ce);
    var men = [], pr = SEL.part ? row(SEL.part) : null, open = pr && inStock(place, period, pr.id) && have >= pr.price;
    if (open) {
      var ok = !HOST.load || HOST.load(), crew = ok ? HOST.crew() : [];
      if (!ok) { var mh = document.createElement('div'); mh.className = 'gridh'; mh.textContent = '...'; acts.appendChild(mh); }   /* the doctor's own line asks who gets it; the plates follow the card */
      var row3 = document.createElement('div'); row3.className = 'acts two three'; row3.id = 'partmen'; acts.appendChild(row3);
      crew.forEach(function (m) {
        var has = hasPart(m, pr.id), bm = HOST.act(first(m), has ? W().has_short : '', function () { tap(m, pr); }, has); bm.title = nm(m); bm.setAttribute('aria-label', nm(m));
        bm.dataset.fit = m.name; bm.dataset.has = has ? '1' : '0'; if (SEL.man === m.name) bm.classList.add('on'); row3.appendChild(bm);
        men.push({ name: m.name, main: !!m.main, has: has });
      });
    }
    acts.appendChild(h); acts.appendChild(grid);
    root.__IMPLANT_CLINIC = { place: place, tier: S.place.tier, period: period, parts: list.map(function (r) { return { id: r.id, price: r.price, stock: inStock(place, period, r.id) }; }),
      picked: SEL.part, card: SEL.part ? card(SEL.part) : null, men: men, n: ((root.__IMPLANT_CLINIC || {}).n | 0) + 1, last: (root.__IMPLANT_CLINIC || {}).last || null };
    return list.length;
  }
  /* one tap on a man: his name and the price in the doctor's mouth; a second on the same man pays and fits */
  function tap(m, r) {
    var now = (root.performance && root.performance.now()) || Date.now();
    if (SEL.man === m.name && now - SEL.t < 8000) { SEL.man = null; HOST.openB('clinic', buy(m, r)); return; }
    SEL.man = m.name; SEL.t = now; HOST.openB('clinic', fill(W().man, { part: partWord(r), man: say(m), price: HOST.money(r.price) }));
  }
  function buy(m, r) {
    var S = HOST.S(), place = S.place.name, period = HOST.period();
    if (hasPart(m, r.id)) return fill(W().has, { man: cap(say(m)) });
    if (!inStock(place, period, r.id)) return fill(W().sold, { when: HOST.clockWords() });
    var have = HOST.bats(); if (have < r.price) return fill(W().short, { price: HOST.money(r.price), have: HOST.money(have) });
    HOST.pay(r.price, 'clinic:part:' + r.id + ':' + m.name);
    var res = fit(m, r.id, { day: HOST.day(), place: place, period: period });
    root.__IMPLANT_CLINIC = Object.assign(root.__IMPLANT_CLINIC || {}, { last: { man: m.name, id: r.id, price: r.price, bad: !!res.bad, row: res.row, days: res.days, kept: !!(res.wound && res.wound.kept), ok: !!res.ok } });
    HOST.post('implant', { who: m.name, part: r.id, price: r.price, bad: !!res.bad, wound: res.row, days: res.days });
    HOST.sfx('equip'); HOST.shelf(); SEL.part = null;
    if (!res.ok) return fill(W().has, { man: cap(say(m)) });
    var wn = res.wound && res.wound.injury && res.wound.injury.fresh ? res.wound.injury.fresh.name : String(res.row || '').replace(/_/g, ' ');
    if (res.bad) return res.wound && res.wound.kept ? fill(W().bad_kept, { man: say(m) }) : fill(W().bad, { man: say(m), wound: String(wn), days: res.days });
    return fill(W().done, { man: say(m), wakes: wakesLine(r.id) });
  }
  function attach(host) { HOST = host; if (!ready() && root.fetch && root.document) load(); else again(); }

  var API = { load: load, set: set, ready: ready, attach: attach, sheet: sheet, carries: carries, idleLine: idleLine, carried: carried, priceOf: priceOf, card: card, numbers: numbers, rows: rows,
    inStock: inStock, markSold: markSold, roll: roll, fit: fit, woundsOf: woundsOf, nums: nums, data: D, SOLD: SOLD };
  if (HASREQ) module.exports = API;
  root.BohemiaImplantClinic = API;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
