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

  /* ==== EVERY DOG HE OWNS IS IN HIS STASH, IN A GAME SAVED BEFORE 12/7i (FIXES THIRTEEN 12/7/26; VAMILY rule 581(c), Paolo 12/7, after
     BUILD 12/7i was live: 'Bro, how are dogs in my inventory not fixed [in] the update, what the fuck';
     records/BOHEMIA_FIXES_THIRTEEN_EVERY_DOG_IN_AN_OLD_SAVE_12_7_26.md).
     MEASURED on an old save made by BUILD 12/7g's own kennel (gates/fixtures/old_save_12_7g_five_dogs.json, a crew of three, five dogs):
     12/7i fixed only a NEW buy (slices/bohemia_dog_stall.js). The five bought before it stayed where the old buy put them: three on
     YOU, DESI and RAUL's ACCESSORY (the hand-over and the climb), two in the stash; his phone read STASH 2/36, his CREW opened on STATS,
     and the inventory showed two dog tiles and YOU's dog, the other two only on DESI's and RAUL's own cards.
     THE CAUSE: the old buy's dogs live in the saved files, and nothing that loads a game ever read them again.
     NOW, ONCE A PHONE (bohemia.dogs.stash.v1, which NEW GAME keeps, so a dog he puts on a man himself after it stays put), when the game
     loads: every dog on a man's ACCESSORY comes off him in every file that holds what a man wears (fell's own: the hand-over, a hire's
     card, the climb, the shop's lines) and goes into the stash as ONE item; a man has one ACCESSORY, so one dog a man however many
     files name it (nothing doubles); a stash with no room keeps the dog on him (nothing vanishes). A dead man's record is left as it is.
     The first crew door after it (engine/bohemia_crew_door.js) opens on INVENTORY on YOU, his ACCESSORY lit, with the line a buy says
     (stashLine): '5 dogs are in your stash now. Tap one to put it in your ACCESSORY.' Gate: gates/every_dog_in_an_old_save_gate.js. ==== */
  var ONCE = 'bohemia.dogs.stash.v1';
  function up(n) { return String(n == null ? '' : n).trim().toUpperCase(); }
  function nameOfDog(id) { return String(id || 'dog').replace(/_/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); }); }
  /* the line the inventory says over the dogs in the stash, the buy's and the mending's alike (moved here from the kennel's tell, rule
     495(b): one line, one place). dog: the dog's name (one dog), n: the dogs in the stash, m: the man ONE TAP gives one to ({main, name,
     gear}) or none. draft:true */
  function whose(m) { return m.main ? 'your' : String(m.name).charAt(0) + String(m.name).slice(1).toLowerCase() + '\'s'; }
  function stashLine(dog, n, m) {
    var where = n > 1 ? n + ' dogs are in your stash now.' : 'The ' + (dog || 'dog') + ' is in your stash.';
    if (!m) return where + ' Tap one to put it in a man\'s ACCESSORY.';
    return where + (m.gear && m.gear[SLOT] ? ' Every ACCESSORY has one: tap a dog to swap it into ' + whose(m) + '.' : ' Tap ' + (n > 1 ? 'one' : 'it') + ' to put it in ' + whose(m) + ' ACCESSORY.');
  }
  /* the mending, once: returns what it moved ({moved: [{id, from}], left: [...]}), or null when it ran on this phone before */
  function stashOnce(cap) {
    var L = ls(); if (!L) return null;
    try { if (L.getItem(ONCE) != null) return null; } catch (e) { return null; }
    var co = read('bohemia.company.v1', null), hd = read('bohemia.hired.v1', null), cl = read('bohemia.climb.v1', null), W = read('bohemia.wear.v1', null);
    var bag = read('bohemia.bag.v1', []); if (!Array.isArray(bag)) bag = [];
    var flagged = Array.isArray(co) && co.some(function (m) { return m && m.main; });
    var mainName = Array.isArray(co) ? up(((flagged ? co.filter(function (m) { return m && m.main; })[0] : co[0]) || {}).name) : '';
    var me = read('bohemia.main.v1', null); if (!mainName && me && me.name) mainName = up(me.name);
    /* every man, by one key (YOU by his flag or his place first in the hand-over), his dog as the richest record any file holds */
    var men = {}, order = [];
    var key = function (name, main) { return main || (mainName && up(name) === mainName) ? '\u0001YOU' : up(name); };
    var see = function (name, main, belt, dead) {
      if (!belt) return; var k = key(name, main); if (!k) return;
      var m = men[k]; if (!m) { m = men[k] = { key: k, name: main ? (name || 'YOU') : name, dog: null, dead: false }; order.push(k); }
      if (dead) m.dead = true;
      if (!m.dog || (typeof m.dog !== 'object' && typeof belt === 'object')) m.dog = belt;
    };
    if (Array.isArray(co)) co.forEach(function (m, i) { if (m && m.gear) see(m.name, flagged ? !!m.main : i === 0, m.gear[SLOT], m.dead); });
    if (cl && typeof cl === 'object') Object.keys(cl).forEach(function (n) { var c = cl[n]; if (c && c.gear) see(n, false, c.gear[SLOT], c.dead); });
    if (Array.isArray(hd)) hd.forEach(function (m) { if (m && m.gear) see(m.name, false, m.gear[SLOT], m.dead); });
    if (Array.isArray(W)) W.forEach(function (l) { if (l && l.slot === SLOT && l.item) see(l.name, !!l.main, l.item, false); });
    var C = root.BohemiaCamp, n = cap > 0 ? cap : (C && C.stashSlots ? C.stashSlots() : 36), done = { moved: [], left: [] }, off = {};
    order.forEach(function (k) {
      var m = men[k]; if (m.dead) return;
      var d = m.dog, it = typeof d === 'object' ? Object.assign({}, d) : { id: d, name: nameOfDog(d) };
      it.kind = 'dog'; it.keep = true; if (!it.name) it.name = nameOfDog(it.id);
      if (bag.length < n) { bag.push(it); off[k] = 1; done.moved.push({ id: it.id, from: k === '\u0001YOU' ? 'YOU' : m.name }); }
      else done.left.push({ id: it.id, from: k === '\u0001YOU' ? 'YOU' : m.name });
    });
    if (done.moved.length) {
      var offOf = function (name, main) { return !!off[key(name, main)]; };
      if (Array.isArray(co)) { co.forEach(function (m, i) { if (m && m.gear && m.gear[SLOT] && offOf(m.name, flagged ? !!m.main : i === 0)) m.gear[SLOT] = null; }); write('bohemia.company.v1', co); }
      if (Array.isArray(hd)) { hd.forEach(function (m) { if (m && m.gear && m.gear[SLOT] && offOf(m.name, false)) m.gear[SLOT] = null; }); write('bohemia.hired.v1', hd); }
      if (cl && typeof cl === 'object') { Object.keys(cl).forEach(function (nm) { var c = cl[nm]; if (c && c.gear && c.gear[SLOT] && offOf(nm, false)) c.gear[SLOT] = null; }); write('bohemia.climb.v1', cl); }
      if (Array.isArray(W)) { var keep = W.filter(function (l) { return !(l && l.slot === SLOT && offOf(l.name, !!l.main)); });
        try { if (keep.length) L.setItem('bohemia.wear.v1', JSON.stringify(keep)); else L.removeItem('bohemia.wear.v1'); } catch (e) {} }
      write('bohemia.bag.v1', bag);
    }
    write(ONCE, { v: 1, at: Date.now(), moved: done.moved, left: done.left, you: mainName || null, told: !done.moved.length });
    root.__DOGS_STASHED = { moved: done.moved, left: done.left, n: ((root.__DOGS_STASHED || {}).n | 0) + 1 };
    return done;
  }
  /* the crew door asks: a mending not yet shown, and the dogs in the stash now, as the door's {select, say, slot} (YOU, his ACCESSORY
     lit, the line); told() once the door has said it. Nothing while the mending moved nothing or the stash holds no dog */
  function pending() {
    var o = read(ONCE, null); if (!o || o.told || !Array.isArray(o.moved) || !o.moved.length) return null;
    var bag = read('bohemia.bag.v1', []), dogs = (Array.isArray(bag) ? bag : []).filter(function (x) { return x && x.kind === 'dog'; });
    if (!dogs.length) { told(); return null; }
    return { select: o.you || 'YOU', slot: SLOT, view: 'bag', say: stashLine(dogs[0].name, dogs.length, { main: true, gear: {} }), dogs: dogs.length };
  }
  function told() { var o = read(ONCE, null); if (!o || o.told) return; o.told = true; write(ONCE, o); }
  var API = { SLOT: SLOT, fallen: fallen, offMen: offMen, fell: fell, orphans: orphans, home: home, after: after, stashLine: stashLine, stashOnce: stashOnce, pending: pending, told: told, ONCE: ONCE };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.BohemiaDogBelt = API;
  /* an old game mended where it is read (A HIRE IS LOCKED IN's way, engine/bohemia_hire_lock.js): the shell loads this file before any
     screen reads the crew, so the first page of a game does it, once a phone */
  try { stashOnce(); } catch (e) {}
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
