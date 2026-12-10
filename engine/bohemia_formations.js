/* BOHEMIA -- THE SAVED LINES (FORMATIONS TWO, 12/10/26; VAMILY rule 600, rules 495(b), 499(h), 556, 569, 589).
   Paolo 12/9: 'one thing I hate about Battle Brothers is that you can't have a template of your formations, or different
   formations, or the amount of people that are out... I think it should be at the very beginning, you can choose a template...
   if I just want to send out 3 people and it take less time, then that's what I want to do'.
   The research and the design: records/BOHEMIA_FORMATIONS_ONE_PICK_A_LINE_WHEN_THE_FIGHT_OPENS_12_10_26.md (sections 1 to 4).

   ONE PLACE keeps his saved lines. A LINE is who goes and where each stands, by name, in the fight's own memory shape
   ({ name, line: 0 front | 1 back, off: rows from the line's middle }, slices/BOHEMIA_FIGHT.html formationNow), so the fight
   stands it with the code that already stands a kept line. No gear rides in a line (the Legends mod's presets swapped gear and
   lost it into a full stash: section 1.5). EVERYONE is not a saved line: it is the whole company as the crew screen set it, the
   way every fight opened before this file, and it can never be deleted. The last line used is the one picked, so a routine fight
   is one tap. Six saved lines at most (Legends' six), plus EVERYONE. The main man always goes (Fire Emblem's lord; ours: every
   fight is played as him); the fight's cap stands.

   Stored in the browser under KEY (the fight and the alpha share the origin, so the demo, the alpha and every fight read one list).
   Pure apart from the store, which is handed in (a node test hands a plain object with getItem/setItem).

     BohemiaFormations.read(store)              -> { pick: 'everyone' | id, lines: [{ id, name, placed:[{name,line,off}] }], next }
     BohemiaFormations.write(state, store)      -> state (written)
     BohemiaFormations.picked(state)            -> the picked line, or null for EVERYONE
     BohemiaFormations.pick(state, id)          -> state ('everyone' or a line's id; an unknown id picks EVERYONE)
     BohemiaFormations.make(state, placed, nm)  -> the new line (picked), or null when six are kept already
     BohemiaFormations.rename(state, id, nm)    -> the line, its name cleaned (capitals, at most NAME_MAX letters), or null
     BohemiaFormations.remove(state, id)        -> true when it was there (a removed picked line picks EVERYONE)
     BohemiaFormations.setPlaced(state, id, p)  -> the line, its men and places replaced
     BohemiaFormations.stand(roster, line, cap) -> { stand:[roster index], camp:[roster index] } the men who go and the men who stay
                                                   at camp; null for EVERYONE (the caller's own line, as before)
     BohemiaFormations.cleanName(s)             -> the name as a card shows it
   node: require('./bohemia_formations.js')   Gate: gates/pick_a_line_when_the_fight_opens_gate.js */
(function (root) {
  'use strict';
  var KEY = 'bohemia.lines.v1', EVERYONE = 'everyone', MAX = 6, NAME_MAX = 14;
  function storeOf(store) { if (store) return store; try { return root && root.localStorage ? root.localStorage : null; } catch (_e) { return null; } }
  function fresh() { return { pick: EVERYONE, lines: [], next: 1 }; }
  function cleanPlaced(p) {
    if (!Array.isArray(p)) return [];
    var seen = {};
    return p.filter(function (m) { if (!m || typeof m.name !== 'string' || !m.name || seen[m.name]) return false; seen[m.name] = true; return true; })
      .map(function (m) { return { name: m.name, line: m.line === 1 ? 1 : 0, off: (m.off | 0) }; });
  }
  function cleanName(s) {
    var t = String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().toUpperCase();
    return t.slice(0, NAME_MAX);
  }
  function read(store) {
    var st = storeOf(store), s = fresh();
    try { var j = st ? JSON.parse(st.getItem(KEY) || 'null') : null;
      if (j && Array.isArray(j.lines)) {
        s.lines = j.lines.filter(function (l) { return l && typeof l.id === 'string' && l.id !== EVERYONE; }).slice(0, MAX)
          .map(function (l) { return { id: l.id, name: cleanName(l.name) || 'LINE', placed: cleanPlaced(l.placed) }; });
        s.next = Math.max(1, j.next | 0);
        s.pick = typeof j.pick === 'string' && (j.pick === EVERYONE || s.lines.some(function (l) { return l.id === j.pick; })) ? j.pick : EVERYONE;
      }
    } catch (_e) { return fresh(); }
    return s;
  }
  function write(state, store) {
    var st = storeOf(store);
    try { if (st) st.setItem(KEY, JSON.stringify({ pick: state.pick, lines: state.lines, next: state.next })); } catch (_e) {}
    return state;
  }
  function byId(state, id) { return (state && state.lines || []).filter(function (l) { return l.id === id; })[0] || null; }
  function picked(state) { return state && state.pick !== EVERYONE ? byId(state, state.pick) : null; }
  function pick(state, id) { state.pick = id !== EVERYONE && byId(state, id) ? id : EVERYONE; return state; }
  /* the next free name LINE N: N counts up past the highest LINE N kept, so two cards never share a name */
  function nextName(state) {
    var n = state.lines.length + 1;
    state.lines.forEach(function (l) { var m = /^LINE (\d+)$/.exec(l.name); if (m && +m[1] >= n) n = +m[1] + 1; });
    return 'LINE ' + n;
  }
  function make(state, placed, name) {
    if (state.lines.length >= MAX) return null;
    var id = 'l' + (state.next++), l = { id: id, name: cleanName(name) || nextName(state), placed: cleanPlaced(placed) };
    state.lines.push(l); state.pick = id; return l;
  }
  function rename(state, id, name) { var l = byId(state, id), n = cleanName(name); if (!l || !n) return null; l.name = n; return l; }
  function remove(state, id) {
    var i = state.lines.findIndex(function (l) { return l.id === id; }); if (i < 0) return false;
    state.lines.splice(i, 1); if (state.pick === id) state.pick = EVERYONE; return true;
  }
  function setPlaced(state, id, placed) { var l = byId(state, id); if (!l) return null; l.placed = cleanPlaced(placed); return l; }
  /* WHO GOES: the main man always, then the line's men in the line's order, as many as the cap takes; every other man of the
     company stays at camp. A man the line names who is not in the company (dead, let go) is skipped; a new hire the line does
     not know stays at camp (he is not in this line until he is put in it) */
  function stand(roster, line, cap) {
    if (!line) return null;
    var R = Array.isArray(roster) ? roster : [], n = Math.max(1, cap | 0), out = [];
    var mainI = R.findIndex(function (c) { return c && c.main; }); if (mainI < 0 && R.length) mainI = 0;
    if (mainI >= 0) out.push(mainI);
    (line.placed || []).forEach(function (p) {
      if (out.length >= n) return;
      var i = R.findIndex(function (c, k) { return c && c.name === p.name && out.indexOf(k) < 0; });
      if (i >= 0) out.push(i);
    });
    return { stand: out, camp: R.map(function (c, i) { return i; }).filter(function (i) { return out.indexOf(i) < 0; }) };
  }
  var api = { KEY: KEY, EVERYONE: EVERYONE, MAX: MAX, NAME_MAX: NAME_MAX, read: read, write: write, picked: picked, pick: pick, make: make,
    rename: rename, remove: remove, setPlaced: setPlaced, stand: stand, cleanName: cleanName, nextName: nextName, byId: byId };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.BohemiaFormations = api;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
