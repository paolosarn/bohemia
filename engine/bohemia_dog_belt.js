// BOHEMIA THE DOG ON HIS BELT -- the company's dogs between fights (CAMP FIVE, 12/4/26)
//
// VAMILY rule 499(f) (Paolo 11/30, his note 5: 'I also got a dog that can be my accessory that I can release at any time... if the dog
// dies it is gone for good'), rule 499(h) (Battle Brothers first). Battle Brothers: a hound rides in a brother's accessory slot; once
// let go 'the accessory slot will be filled with a collar until the hound is killed or until the battle ends' (bb_all/1033_Hounds.txt):
// a dog that lives comes back to the slot when the battle ends, a dog that is killed is gone.
// MEASURED BEFORE THIS FILE: the fight sends home every dog it let go and whether it fell (slices/BOHEMIA_FIGHT.html dogsOut, the
// over message's 'dogs'), and nothing read it: a dog killed in a fight stood on its man's belt for the next one and lay by the fire.
//
// ONE THING, ONE PLACE (rule 495(b)): this module takes a fallen dog off its man's belt in every file that holds what a man wears (the
// hand-over bohemia.company.v1 and a hire's card bohemia.hired.v1, ids; the climb bohemia.climb.v1, items; the shop's lines
// bohemia.wear.v1), and the crew screen calls the same offMen on the men it holds. The belt is records/target/bb/hounds.json slot
// ('belt'), the key engine/bohemia_roster.js company() hands the fight. Gate: gates/the_dog_for_sale_gate.js.
// node: require('./bohemia_dog_belt.js')
(function (root) {
  'use strict';
  var SLOT = 'belt';
  function idOf(x) { return x ? (x.id || x) : null; }
  /* the dogs the fight lost: [{id, owner, dead}] -> the dead ones with an owner */
  function fallen(dogs) { return (Array.isArray(dogs) ? dogs : []).filter(function (d) { return d && d.dead && d.owner; }); }
  /* men [{name, gear}] (ids or items): the belt of each man whose dog fell is emptied; returns the names */
  function offMen(men, dogs) {
    var F = fallen(dogs), out = [];
    if (!F.length || !Array.isArray(men)) return out;
    men.forEach(function (m) {
      if (!m || !m.gear || !m.gear[SLOT]) return;
      var b = idOf(m.gear[SLOT]);
      if (F.some(function (d) { return d.owner === m.name && (!d.id || d.id === b); })) { m.gear[SLOT] = null; out.push(m.name); }
    });
    return out;
  }
  function ls() { try { return root.localStorage; } catch (e) { return null; } }
  function read(k, d) { var L = ls(); try { var v = L && JSON.parse(L.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function write(k, v) { var L = ls(); try { if (L) L.setItem(k, JSON.stringify(v)); } catch (e) {} }
  /* the saved files, after a fight (the shell's door calls it with the over message's dogs and crew rows: a row's main flag says the
     owner was YOU, whose shop line is kept by that flag) */
  function fell(dogs, crew) {
    var F = fallen(dogs), done = { company: [], hired: [], climb: [], lines: 0 };
    var mains = (Array.isArray(crew) ? crew : []).filter(function (r) { return r && r.main && r.name; }).map(function (r) { return r.name; });
    if (!F.length) return done;
    var co = read('bohemia.company.v1', null); if (Array.isArray(co)) { done.company = offMen(co, F); if (done.company.length) write('bohemia.company.v1', co); }
    var hd = read('bohemia.hired.v1', null); if (Array.isArray(hd)) { done.hired = offMen(hd, F); if (done.hired.length) write('bohemia.hired.v1', hd); }
    var cl = read('bohemia.climb.v1', null);
    if (cl && typeof cl === 'object') { var men = Object.keys(cl).map(function (n) { return { name: n, gear: cl[n] && cl[n].gear }; });
      done.climb = offMen(men, F); if (done.climb.length) { men.forEach(function (m) { if (cl[m.name] && m.gear) cl[m.name].gear = m.gear; }); write('bohemia.climb.v1', cl); } }
    var W = read('bohemia.wear.v1', null);   /* the shop's line that put it on him would put it back: it goes too */
    if (Array.isArray(W)) { var keep = W.filter(function (l) { return !(l && l.slot === SLOT && F.some(function (d) { return (d.owner === l.name || (l.main && mains.indexOf(d.owner) >= 0)) && (!d.id || !l.item || d.id === l.item.id); })); });
      done.lines = W.length - keep.length; if (done.lines) { var L = ls(); try { if (keep.length) L.setItem('bohemia.wear.v1', JSON.stringify(keep)); else L.removeItem('bohemia.wear.v1'); } catch (e) {} } }
    root.__DOG_FELL = { dogs: F.map(function (d) { return { id: d.id, owner: d.owner }; }), done: done, n: ((root.__DOG_FELL || {}).n | 0) + 1 };
    return done;
  }
  /* ==== THE DOG BREAKS LOOSE, AND COMES HOME (CAMP SIX 12/5, CAMP FIVE's NEXT (1); rule 499(f)(h)). Battle Brothers: 'If a brother is
     killed with the hound still equipped, the hound will be automatically unleashed on top of the dead brother' (bb_all/1033_Hounds);
     the fight lets it loose where he fell (slices/BOHEMIA_FIGHT.html dogLoose). A dog that lived while its man died has nobody's belt
     to go back to: it comes off the dead man in every saved file and waits in the company's stash (bohemia.bag.v1), Battle Brothers'
     way with a fallen brother's kit; a full stash leaves it behind like any piece that does not fit. ==== */
  function orphans(dogs, crew) {
    var dead = {}; (Array.isArray(crew) ? crew : []).forEach(function (r) { if (r && r.name && r.dead) dead[r.name] = 1; });
    return (Array.isArray(dogs) ? dogs : []).filter(function (d) { return d && !d.dead && d.owner && dead[d.owner]; });
  }
  /* the item he wore it as: the shop's line (the bought item, its icon and words), else the climb's belt when it holds an item, else
     the bare dog by its id */
  function itemOf(d, W, cl) {
    var w = (Array.isArray(W) ? W : []).filter(function (l) { return l && l.slot === SLOT && l.name === d.owner && l.item && (!d.id || l.item.id === d.id); })[0];
    if (w) return w.item;
    var g = cl && cl[d.owner] && cl[d.owner].gear && cl[d.owner].gear[SLOT];
    if (g && typeof g === 'object' && g.id) return g;
    return { id: d.id, kind: 'dog', name: String(d.id || 'dog').replace(/_/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); }), keep: true };
  }
  function home(dogs, crew, cap) {
    var O = orphans(dogs, crew), done = { home: [], left: [] };
    if (!O.length) return done;
    var W = read('bohemia.wear.v1', null), cl = read('bohemia.climb.v1', null), bag = read('bohemia.bag.v1', []);
    if (!Array.isArray(bag)) bag = [];
    var C = root.BohemiaCamp, n = cap > 0 ? cap : (C && C.stashSlots ? C.stashSlots() : 36);
    var items = O.map(function (d) { return itemOf(d, W, cl); });
    var off = O.map(function (d) { return { id: d.id, owner: d.owner, dead: true }; });   /* off the dead man's belt, the way a fallen dog is */
    fell(off, crew);
    items.forEach(function (it, i) {
      var k = Object.assign({}, it, { kind: 'dog', keep: true, was: O[i].owner });   /* CAMP SEVEN (rule 519): whose it was, for the fire it lies by alone */
      if (bag.length < n) { bag.push(k); done.home.push({ id: k.id, from: O[i].owner }); } else done.left.push({ id: k.id, from: O[i].owner });
    });
    if (done.home.length) write('bohemia.bag.v1', bag);
    root.__DOG_HOME = { home: done.home, left: done.left, n: ((root.__DOG_HOME || {}).n | 0) + 1 };
    return done;
  }
  /* the door the shell calls after a fight: the dogs that fell come off their men, the dogs whose men fell come home */
  function after(dogs, crew, cap) { var f = fell(dogs, crew); f.home = home(dogs, crew, cap); return f; }
  var API = { SLOT: SLOT, fallen: fallen, offMen: offMen, fell: fell, orphans: orphans, home: home, after: after };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.BohemiaDogBelt = API;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
