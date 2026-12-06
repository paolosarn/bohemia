/* ============================================================================
   A TOWN'S YARD IS BATTLE BROTHERS' TRAINING HALL (WORLD 26, 12/5/26; ask row 871, EYES FIVE 3(a): 'the kennel and the yard are
   drawn and cannot be opened'; VAMILY rules 499(h) Battle Brothers first, 503(c) each shop worth the trip, 495(b) one thing, one place).
   MEASURED: COOK EIGHT drew THE YARD at Caravans and the Remnants (12/4zzk) and the town screen gave it no door; its old sheet offered
   'swap a veteran's mastery' to S.veterans, a list the map never hands, so it could never be used.
   BATTLE BROTHERS: the Training Hall's veterans teach a man for crowns, his price by his level (Veteran's Lessons 253 crowns at level
   1, 1106 at level 10), three lessons: Sparring Fight +50% experience for the next battle, Veteran's Lessons +35% for the next 3,
   Rigorous Schooling +20% for the next 5; one training bonus at a time (reference/library/grok/wiki/CORE_WIKITEXT.md).
   NOW the yard's keeper offers the three (records/target/bb/training_hall.json: our names, the wiki's numbers), priced by the man's
   level and the town's own multiplier; one tap on a man says the lesson and its price in the keeper's mouth, a second pays. The
   lesson is kept where his place's own TRAINING YARD keeps one (engine/bohemia_home.js train, with the lesson's numbers), so the crew
   screen's after-fight count pays it out (BOHEMIA_ROSTER_SCREEN, BohemiaHome.trained). Words draft:true.
   The town screen hands what it borrows (slices/BOHEMIA_SETTLEMENT_SCREEN.html TOWN_YARD). Gate: gates/the_kennel_and_the_yard_open_gate.js.
   ============================================================================ */
(function (root) {
  'use strict';
  var Y = null, HOST = null, SEL = { lesson: 'course', man: null, t: 0 }, KEY = 'bohemia.home.trained.v1';   /* the store the roster screen reads */
  try { fetch('../records/target/bb/training_hall.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { Y = j; again(); }).catch(function () {}); } catch (e) {}
  function again() { if (!HOST || !Y) return; try { if (HOST.S().open === 'train') HOST.openB('train'); } catch (e) {} }
  /* the one trainer (his place's and every town's): this page's, else the map's that holds this screen */
  function home() { if (root.BohemiaHome && root.BohemiaHome.train) return root.BohemiaHome; try { var p = root.parent; return p && p !== root && p.BohemiaHome && p.BohemiaHome.train ? p.BohemiaHome : null; } catch (e) { return null; } }
  function store() { try { return JSON.parse(root.localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function lesson(id) { return ((Y && Y.lessons) || []).filter(function (l) { return l.id === id; })[0] || ((Y && Y.lessons) || [])[0] || null; }
  /* Battle Brothers' straight line through its two prices, times the lesson's share of the course, times the town */
  function crowns(level) { var C = (Y && Y.course_crowns) || { l1: 253, l10: 1106 }; return C.l1 + (C.l10 - C.l1) / 9 * (Math.max(1, level | 0) - 1); }
  function price(L, level, mult) { return Math.max(1, Math.round(crowns(level) * (+L.of_course || 1) * (mult > 0 ? mult : 1) / ((Y && Y.crowns_per_battery) || 10))); }
  function fill(t, o) { return root.BohemiaMoneyWords.fill(t, o); }   /* ECONOMY NINE 12/6 (rule 495(b), THE ONE BATTERY D4): the one line filler, never a copy of its body */
  function fightsWord(n) { return n === 1 ? 'fight' : n + ' fights'; }
  function W() { return (Y && Y.words) || {}; }
  function manName(m) { return m.main ? 'YOU' : String(m.name).toUpperCase(); }
  function say(m) { return m.main ? 'you' : String(m.name).charAt(0) + String(m.name).slice(1).toLowerCase(); }
  function whose(m) { return m.main ? 'Your' : String(m.name).charAt(0) + String(m.name).slice(1).toLowerCase() + '\'s'; }

  /* the yard's sheet: the keeper, the three lessons (one picked), and every man of the company with his price or his lessons left */
  function sheet(host, body, acts, line) {
    HOST = host || HOST; var S = HOST.S();
    if (!Y) { body.appendChild(HOST.speak('train', line || W().keeper_none || 'Give me a moment.')); return; }
    var ready = !HOST.load || HOST.load(), crew = ready ? HOST.crew() : [], st = store(), L = lesson(SEL.lesson), mult = HOST.townMult();
    body.appendChild(HOST.speak('train', line || (crew.length || !ready ? W().keeper : W().keeper_none)));
    if (!ready) { var wt = document.createElement('div'); wt.className = 'gridh'; wt.textContent = 'LOOKING YOUR MEN OVER...'; acts.appendChild(wt); }   /* the hall's own wait line (draft:true) */
    (Y.lessons || []).forEach(function (l) {
      var b = HOST.act(l.name, '+' + Math.round((l.mult - 1) * 100) + '% · ' + (l.fights === 1 ? 'NEXT FIGHT' : 'NEXT ' + l.fights + ' FIGHTS'), function () {
        SEL.lesson = l.id; SEL.man = null; HOST.openB('train', l.line); });   /* draft:true */
      b.dataset.lesson = l.id; if (l.id === L.id) b.classList.add('on'); acts.appendChild(b);
    });
    crew.forEach(function (m) {
      var tr = st[m.name], on = !!(tr && tr.left > 0), lv = HOST.level(m.name), pr = price(L, lv, mult);
      var right = on ? fill(W().trained_row, { left: fightsWord(tr.left).toUpperCase() }) : fill(W().level_row, { level: lv }) + ' · ' + HOST.money(pr);
      var b = HOST.act(manName(m), right, function (e) { tap(m, L, pr, lv); }, on);
      b.dataset.train = m.name; b.dataset.price = pr; if (SEL.man === m.name) b.classList.add('on'); acts.appendChild(b);
    });
    root.__TOWN_YARD = { place: S.place && S.place.name, lesson: L.id, mult: mult, men: crew.map(function (m) { var tr = st[m.name]; return { name: m.name, level: HOST.level(m.name), price: price(L, HOST.level(m.name), mult), left: tr && tr.left > 0 ? tr.left : 0 }; }) };
  }
  /* one tap: the lesson and its price in the keeper's mouth; a second on the same man pays (rule 249, the stall's way) */
  function tap(m, L, pr, lv) {
    var now = (root.performance && performance.now()) || Date.now();
    if (SEL.man === m.name && now - SEL.t < 8000) { SEL.man = null; HOST.openB('train', buy(m, L, pr)); return; }
    SEL.man = m.name; SEL.t = now;
    HOST.openB('train', fill(W().pick, { lesson: L.name.toLowerCase().replace(/^\w/, function (c) { return c.toUpperCase(); }), man: say(m), price: HOST.money(pr), line: L.line }));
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
    return fill(W().done, { whose: whose(m), fights: fightsWord(L.fights | 0), counts: (L.fights | 0) === 1 ? 'counts' : 'count' });
  }
  function attach(host) { HOST = host; again(); }
  root.BohemiaTownYard = { attach: attach, sheet: sheet, price: function (id, level, mult) { var L = lesson(id); return L ? price(L, level, mult) : null; }, ready: function () { return !!Y; }, lessons: function () { return Y ? Y.lessons.slice() : null; } };
})(typeof window !== 'undefined' ? window : this);
