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
   The sheet draws inside the clinic's own sheet (the town screen hands what it borrows, IMPLANT_CLINIC in
   slices/BOHEMIA_SETTLEMENT_SCREEN.html): one tap on a part says the whole trade in the doctor's mouth and lists the men; one tap on a
   man says his name and the price; a second pays and fits (rule 249, the stall's way). Words draft:true, in the data file.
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
  function say(m) { return m.main ? 'you' : String(m.name).charAt(0) + String(m.name).slice(1).toLowerCase(); }
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  function partWord(r) { return cap(r.name); }
  function wakesDays(id) { var I = RO() && RO().data && RO().data.implantPerks, P = I && I.parts && I.parts.value[id]; return P ? P.wakes_after_days | 0 : 0; }
  function wakesLine(id) { var d = wakesDays(id); return d > 0 ? fill(W().wakes_after, { days: d }) : W().wakes_now; }
  function perksLine(id) {
    var I = RO() && RO().data && RO().data.implantPerks, P = I && I.parts && I.parts.value[id]; if (!P) return '';
    return P.perks.map(function (k) { var x = I.perks.value.filter(function (p) { return p.id === k; })[0]; return x ? x.name + ': ' + x.does : k; }).join('  ');
  }
  function odds() { var F = nums(); return F && F.goes_wrong > 0 ? (MW() ? MW().count(Math.round(1 / F.goes_wrong)) : Math.round(1 / F.goes_wrong)) : null; }
  function pickLine(r) {
    var F = nums() || {};
    return fill(W().pick, { part: partWord(r), price: HOST.money(r.price), what: cap(r.what) + '.', wakes: wakesLine(r.id), days: F.debuff_days, in: odds() });
  }
  /* does this town's clinic carry parts? (the sheet's own line and the clinic's nobody-hurt line ask it) */
  function carries(host) { var S = host && host.S(); return !!(ready() && S && S.place && !S.camp && carried(S.place.tier).length); }
  function idleLine() { return W().idle; }
  function sheet(host, body, acts) {
    HOST = host || HOST; var S = HOST.S(); if (!ready() || !S || !S.place || S.camp) return 0;
    var list = carried(S.place.tier), place = S.place.name, period = HOST.period();
    var h = document.createElement('div'); h.className = 'gridh'; h.textContent = list.length ? W().head : W().head_none; acts.appendChild(h);
    var men = [];
    list.forEach(function (r) {
      var stock = inStock(place, period, r.id);
      var b = HOST.act(partWord(r).toUpperCase(), stock ? fill(W().in_stock, { price: HOST.money(r.price) }) : fill(W().sold, { when: HOST.clockWords() }), function () {
        SEL.part = SEL.part === r.id ? null : r.id; SEL.man = null; HOST.openB('clinic', SEL.part ? pickLine(r) : W().idle); }, !stock);
      b.dataset.part = r.id; b.dataset.price = r.price; b.dataset.stock = stock ? '1' : '0'; if (SEL.part === r.id) b.classList.add('on'); acts.appendChild(b);
      if (SEL.part !== r.id || !stock) return;
      var pl = document.createElement('div'); pl.className = 'slots'; pl.dataset.perks = r.id; pl.textContent = perksLine(r.id); acts.appendChild(pl);
      var ok = !HOST.load || HOST.load(), crew = ok ? HOST.crew() : [];
      var mh = document.createElement('div'); mh.className = 'gridh'; mh.textContent = ok ? W().pick_man : '...'; acts.appendChild(mh);
      crew.forEach(function (m) {
        var has = hasPart(m, r.id), bm = HOST.act(nm(m), has ? W().has_short : HOST.money(r.price), function () { tap(m, r); }, has);
        bm.dataset.fit = m.name; bm.dataset.has = has ? '1' : '0'; if (SEL.man === m.name) bm.classList.add('on'); acts.appendChild(bm);
        men.push({ name: m.name, main: !!m.main, has: has });
      });
    });
    root.__IMPLANT_CLINIC = { place: place, tier: S.place.tier, period: period, parts: list.map(function (r) { return { id: r.id, price: r.price, stock: inStock(place, period, r.id) }; }),
      picked: SEL.part, men: men, n: ((root.__IMPLANT_CLINIC || {}).n | 0) + 1, last: (root.__IMPLANT_CLINIC || {}).last || null };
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

  var API = { load: load, set: set, ready: ready, attach: attach, sheet: sheet, carries: carries, idleLine: idleLine, carried: carried, priceOf: priceOf,
    inStock: inStock, markSold: markSold, roll: roll, fit: fit, woundsOf: woundsOf, nums: nums, data: D, SOLD: SOLD };
  if (HASREQ) module.exports = API;
  root.BohemiaImplantClinic = API;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
