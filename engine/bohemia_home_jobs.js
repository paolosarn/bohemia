/* ============================================================================================================================
   THE WORK AT HIS PLACE (HOME BASE FOURTEEN 12/13/26; VAMILY rule 639(c), ask row 1135; Paolo 12/13: 'When can I get jobs at my
   settlement? Is that a thing? Should I kill a boss, a certain boss first, or what?'; record
   records/BOHEMIA_HOME_BASE_FOURTEEN_THE_BUILD_SCREEN_12_13_26.md).
   His place has its own work from the day he plants: his people and the neighbours bring it to his gate. PURE: who stands at his
   gate with what job, read off records/target/bb/home_jobs.json and what his place has (f). The map hands the offers to his place's
   screen with the rest of its state (BohemiaHomeMap.state().jobs), the screen stands each client on the camera and his tap opens the
   board's own sheet; taking one is the board's own contract (loopTakeContract). Nothing here touches the map, the purse or a clock.
     BohemiaHomeJobs.setData(json)            the table
     BohemiaHomeJobs.facts -> f               { standing: n buildings standing there, ranks: n rank steps bought there, verbs: {boss verbs beaten} }
     BohemiaHomeJobs.deal(f, day, opt)        opt { held: [ids], done: [ids] } -> offers shaped like the board shelf's (id, kind, title,
                                              skulls, pay, client, says, home: true, base: the row's id); never empty while a row is open
     BohemiaHomeJobs.count(f)                 how many stand at his gate now
     BohemiaHomeJobs.next(f)                  the nearest row still shut and what opens it ({ id, need }), for the words
   ============================================================================================================================ */
(function (root) {
  'use strict';
  var D = null;
  function setData(d) { D = d && Array.isArray(d.jobs) ? d : null; return !!D; }
  function data() { return D; }
  function seedOf(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function isOpen(row, f) { var n = (row && row.need) || {}; f = f || {};
    if ((n.standing | 0) > (f.standing | 0)) return false;
    if ((n.ranks | 0) > (f.ranks | 0)) return false;
    if (n.boss && !(f.verbs && f.verbs[n.boss])) return false;
    return true; }
  function count(f) { var C = (D && D.count) || {}, per = Math.max(1, C.per | 0 || 4), base = Math.max(1, C.base | 0 || 1), max = Math.max(base, C.max | 0 || 3);
    return Math.min(max, base + Math.floor(((f && f.standing) | 0) / per)); }
  function windowOf(day) { var r = Math.max(1, (D && D.refresh_days) | 0 || 3); return Math.floor((day | 0) / r); }
  function offer(row, w) { var o = {}; for (var k in row) if (k !== 'need' && k.charAt(0) !== '_') o[k] = row[k];
    o.client = {}; for (var c in (row.client || {})) o.client[c] = row.client[c];
    o.base = row.id; o.id = row.id + '-w' + w; o.home = true; o.tiers = ['camp']; o.when = null; return o; }
  /* who stands at his gate on this window: the open rows, the ones a boss or his place's growth opened first (better work as it grows,
     639(c)), the rest in the window's own order; a job he holds is not offered twice; a row he finished stays done for its window
     (the next window it can come again: the water still has to be walked home every week) */
  function deal(f, day, opt) {
    if (!D) return []; opt = opt || {}; var w = windowOf(day), held = opt.held || [], done = opt.done || [];
    var taken = function (r) { var id = r.id + '-w' + w; return held.indexOf(id) >= 0 || done.indexOf(id) >= 0; };
    var heldBase = {}; held.forEach(function (id) { heldBase[String(id).replace(/-w\d+$/, '')] = 1; });
    var open = D.jobs.filter(function (r) { return r && r.id && r.kind && isOpen(r, f) && !taken(r) && !heldBase[r.id]; });
    var weight = function (r) { var n = r.need || {}; return (n.boss ? 100 : 0) + (n.ranks | 0) * 6 + (n.standing | 0) * 4; };
    open.sort(function (a, b) { return (weight(b) - weight(a)) || ((seedOf(a.id + ':' + w) % 997) - (seedOf(b.id + ':' + w) % 997)); });
    return open.slice(0, count(f)).map(function (r) { return offer(r, w); });
  }
  function next(f) { if (!D) return null; var shut = D.jobs.filter(function (r) { return r && !isOpen(r, f); });
    shut.sort(function (a, b) { var A = a.need || {}, B = b.need || {}; return ((A.boss ? 50 : 0) + (A.standing | 0) + (A.ranks | 0) * 2) - ((B.boss ? 50 : 0) + (B.standing | 0) + (B.ranks | 0) * 2); });
    return shut.length ? { id: shut[0].id, title: shut[0].title, need: shut[0].need || {} } : null; }
  root.BohemiaHomeJobs = { setData: setData, data: data, isOpen: isOpen, count: count, windowOf: windowOf, deal: deal, next: next };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.BohemiaHomeJobs;
})(typeof window !== 'undefined' ? window : this);
