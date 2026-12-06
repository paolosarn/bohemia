/* ============================================================================
   A TOWN'S YARD IS BATTLE BROTHERS' TRAINING HALL: ONE LESSON, BY THE MAN (WORLD 26 12/5/26, ask row 871; WORLD 29 12/6/26, VAMILY
   rule 546, Paolo 12/6: 'you can only do it by person. So you click the person... I like the Battle Brothers option for the next 5
   fights... just 5 fights... That's the only option you get'; research and design: records/BOHEMIA_WORLD_29_THE_TRAINING_YARD_RESEARCH_
   AND_DESIGN_12_6_26.md, rule 556).
   MEASURED BEFORE (WORLD 26's): three lessons listed first (+50% next fight, +35% next 3, +20% next 5), the men's prices following the
   lit one: a menu before the man, backwards from Battle Brothers.
   BATTLE BROTHERS: the Training Hall's dialog lists the roster; you click ONE brother and pay for his lesson at his level's price
   (Veteran's Lessons 253 crowns at level 1, 1106 at level 10); one training bonus at a time
   (reference/library/grok/wiki/CORE_WIKITEXT.md).
   NOW: the keeper says the one lesson (+20% XP · NEXT 5 FIGHTS); his company stands in THE ONE PICKER FOR MEN (rule 547, UI ELEVEN's
   slices/bohemia_man_picker.js, the crew screen's cells), one place. TAP 1 on a man: he steps in, the keeper says his name, level and
   price, the button reads THE LONG DRILL · his price. TAP 2 on the button pays. records/target/bb/training_hall.json holds the one lesson and its words (draft:true). The
   lesson is kept where his place's own TRAINING YARD keeps one (engine/bohemia_home.js train), so the crew screen's after-fight count
   pays it out (BOHEMIA_ROSTER_SCREEN, BohemiaHome.trained).
   The town screen hands what it borrows (slices/BOHEMIA_SETTLEMENT_SCREEN.html TOWN_YARD). Gates: gates/the_yard_is_a_building_gate.js,
   gates/the_kennel_and_the_yard_open_gate.js.
   ============================================================================ */
(function (root) {
  'use strict';
  var Y = null, HOST = null, SEL = { man: null }, KEY = 'bohemia.home.trained.v1';   /* the store the roster screen reads */
  try { fetch('../records/target/bb/training_hall.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { Y = j; again(); }).catch(function () {}); } catch (e) {}
  function again() { if (!HOST || !Y) return; try { if (HOST.S().open === 'train') HOST.openB('train'); } catch (e) {} }
  /* the one trainer (his place's and every town's): this page's, else the map's that holds this screen */
  function home() { if (root.BohemiaHome && root.BohemiaHome.train) return root.BohemiaHome; try { var p = root.parent; return p && p !== root && p.BohemiaHome && p.BohemiaHome.train ? p.BohemiaHome : null; } catch (e) { return null; } }
  function store() { try { return JSON.parse(root.localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function lesson() { return ((Y && Y.lessons) || [])[0] || null; }   /* rule 546(b): the one lesson */
  /* Battle Brothers' straight line through its two prices, times the lesson's share of the course, times the town */
  function crowns(level) { var C = (Y && Y.course_crowns) || { l1: 253, l10: 1106 }; return C.l1 + (C.l10 - C.l1) / 9 * (Math.max(1, level | 0) - 1); }
  function price(L, level, mult) { return Math.max(1, Math.round(crowns(level) * (+L.of_course || 1) * (mult > 0 ? mult : 1) / ((Y && Y.crowns_per_battery) || 10))); }
  function fill(t, o) { return root.BohemiaMoneyWords.fill(t, o); }   /* ECONOMY NINE 12/6 (rule 495(b), THE ONE BATTERY D4): the one line filler, never a copy of its body */
  function fightsWord(n) { return n === 1 ? 'fight' : n + ' fights'; }
  function W() { return (Y && Y.words) || {}; }
  function proper(n) { return String(n).toLowerCase().replace(/(^|[\s'-])([a-z])/g, function (x, a, c) { return a + c.toUpperCase(); }); }   /* RAUL BARAJAS -> Raul Barajas, in his mouth */
  function say(m) { return m.main ? 'You' : proper(m.name); }
  function whose(m) { return m.main ? 'Your' : proper(m.name) + '\'s'; }
  function lessonRow(L) { return fill(W().lesson_row, { pct: Math.round((L.mult - 1) * 100), fights: L.fights | 0 }); }

  /* the yard's sheet: the keeper and the one lesson, then his company through THE ONE PICKER FOR MEN (UI ELEVEN 12/6, rule 547(b):
     'the yard's man of rule 546' draws through slices/bohemia_man_picker.js, the crew screen's line cells), one place.
     TAP 1, a man's cell: he steps IN, the keeper says his name, level and price, the button under the rows reads THE LONG DRILL and
     his price; TAP 2, that button: paid. A man already drilling steps in and the button says so; nothing is paid. A fresh visit starts
     with nobody picked; the sheet is drawn again only when something is paid or the company is read in. */
  function sheet(host, body, acts, line) {
    HOST = host || HOST; var S = HOST.S();
    if (!Y) { body.appendChild(HOST.speak('train', line || W().keeper_none || 'Give me a moment.')); return; }
    var ready = !HOST.load || HOST.load(), crew = ready ? HOST.crew() : [], st = store(), L = lesson(), mult = HOST.townMult();
    SEL.man = null;
    var sp = HOST.speak('train', line || (crew.length || !ready ? W().keeper : W().keeper_none)); body.appendChild(sp);
    if (!ready) { var wt = document.createElement('div'); wt.className = 'gridh'; wt.textContent = 'LOOKING YOUR MEN OVER...'; acts.appendChild(wt); }   /* the hall's own wait line (draft:true) */
    var by = {}, men = crew.map(function (m) { var lv = HOST.level(m.name), tr = st[m.name]; by[m.name] = { m: m, lv: lv, pr: price(L, lv, mult), left: tr && tr.left > 0 ? tr.left | 0 : 0 };
      return { name: m.name, look: m.look, level: lv, you: !!m.main }; });
    function right(n) { var r = by[n]; return r.left ? fill(W().trained_row, { left: fightsWord(r.left).toUpperCase() }) : (fill(W().level_row, { level: r.lv }) + ' · ' + HOST.money(r.pr)).toUpperCase(); }   /* the picker's type is capitals (rule 547) */
    var pk = null;
    function button() {   /* the picker's go button: the one lesson and the picked man's price, or why not */
      var n = pk && pk.picked()[0], b = pk && pk.el.querySelector('.mp-go .mp-fight'); if (!b) return;
      var r = n && by[n], s = b.querySelector('span'), t = !r ? W().pick_row : r.left ? fill(W().busy_row, { left: fightsWord(r.left).toUpperCase() }) : (L.name + ' · ' + HOST.money(r.pr)).toUpperCase();
      if (s) s.textContent = t; b.disabled = !r || !!r.left; b.dataset.lesson = L.id; b.dataset.pay = n || ''; b.dataset.price = r ? r.pr : '';
    }
    if (root.BohemiaManPicker) pk = root.BohemiaManPicker.draw(body, {
      id: 'yard-pick', title: W().title, say: lessonRow(L), men: men, places: 1, picked: [], rows: ['IN', 'OUT'],
      none: W().keeper_none, about: function (m) { return right(m.name); }, act: HOST.act,
      go: { label: function () { return W().pick_row; }, empty: W().pick_row, fn: function (names) { var r = by[names[0]]; if (!r || r.left) return; SEL.man = null; HOST.openB('train', buy(r.m, L, r.pr)); } },
      change: function (names) { var n = names[0], r = n && by[n]; SEL.man = n || null; button();
        var p = sp.querySelector('.say p'); if (p && r) p.textContent = r.left ? fill(W().busy, { whose: whose(r.m), left: fightsWord(r.left) }) : fill(W().picked, { man: say(r.m), level: r.lv, price: HOST.money(r.pr), whose: whose(r.m).toLowerCase() === 'your' ? 'your' : whose(r.m) }); }
    });
    button();
    root.__TOWN_YARD = { place: S.place && S.place.name, lesson: L.id, lessons: ((Y && Y.lessons) || []).length, picker: !!pk, mult: mult,
      men: crew.map(function (m) { var r = by[m.name]; return { name: m.name, level: r.lv, price: r.pr, left: r.left }; }) };
  }
  function buy(m, L, pr) {
    var have = HOST.bats(); if (have < pr) return fill(W().short, { price: HOST.money(pr), have: HOST.money(have) });
    var H = home(); if (!H) return 'The yard is shut today.';   /* draft:true: no trainer in this window (the town screen alone) */
    var r = H.train(store(), m.name, HOST.day(), { mult: +L.mult, fights: L.fights | 0 });
    if (!r) { var t = store()[m.name]; return fill(W().busy, { whose: whose(m), left: fightsWord((t && t.left) | 0) }); }
    HOST.pay(pr, 'yard:' + L.id + ':' + m.name);
    try { root.localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) {}
    root.__YARD_TRAINED = { name: m.name, lesson: L.id, price: pr, mult: r[m.name].mult, left: r[m.name].left, n: ((root.__YARD_TRAINED || {}).n | 0) + 1 };
    HOST.post('train', { who: m.name, lesson: L.id, price: pr, mult: +L.mult, fights: L.fights | 0 }); HOST.sfx('equip'); HOST.shelf();
    return fill(W().done, { whose: whose(m), fights: fightsWord(L.fights | 0) });
  }
  function attach(host) { HOST = host; SEL.man = null; again(); }
  root.BohemiaTownYard = { attach: attach, sheet: sheet, price: function (id, level, mult) { var L = lesson(); return L && (!id || id === L.id) ? price(L, level, mult) : null; },
    ready: function () { return !!Y; }, lessons: function () { return Y ? Y.lessons.slice() : null; }, picked: function () { return SEL.man; }, unpick: function () { SEL.man = null; } };
})(typeof window !== 'undefined' ? window : this);
