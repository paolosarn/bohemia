/* ==== THE MORNING REPORT (SMALL TWO 12/12/26; VAMILY rule 619(i)) ====
   Paolo: 'simple but I want it to feel so good: economic apocalypse, realistic and morbid.' THE RULE: at each map dawn his best man texts
   one line on the phone: food days, who is hurt, what payday is short ('Four days of food. Rafa's limping. We're 200 short for payday.').
   WHEN: the map's clock crossing 06:00 (DAY.WAKE_MIN; the day itself turns at 22:00 since the night is played, so dawn is its own
   moment), once a day, never on the first look at a loaded game (nothing happens in the first second, the 9/23 votes), and a jump of
   many days in one step sends ONE report, for the last dawn crossed (a wait walks the clock, so each dawn it walks through is a morning).
   WHAT IT READS (the map's own counts, nothing new): the wagon's food in man-nights over the men (wagonGet, crewCount), the men with a
   wound (BohemiaCondition.wounded, his best man talks about the men, never about YOU), the next nightfall's bill against the batteries
   (billPerNight, loopBats: the wages and the food the wagon cannot give, the map's PAYDAY at 22:00).
   WHO SAYS IT: his best man (BohemiaYourPlace.who, HOME BASE's one pick; else the camp's speaker), through the camp's one voice
   (BohemiaCampMoments.tell): his face and his line on the map when the map is quiet, and the same line on the phone's FEED, always.
   Words engine/bohemia_small_things.js morning() (draft:true). Read hook: window.__MORNING (every report sent). ==== */
(function (root) {
  'use strict';
  if (typeof document === 'undefined') return;
  var KEY = 'bohemia.morning.v1', DAWN = 360, TIGHT_NIGHTS = 2, LOG = [], PREV = null;
  root.__MORNING = LOG;
  function abs() { try { return DAY.day * 1440 + DAY.min; } catch (e) { return null; } }
  function sentDay() { try { return (JSON.parse(localStorage.getItem(KEY) || '{}') || {}).day; } catch (e) { return null; } }
  function markSent(d) { try { localStorage.setItem(KEY, JSON.stringify({ day: d })); } catch (e) {} }
  /* what the morning holds, read off the map */
  function read() {
    var crew = 1, food = 0, hurt = [], due = 0, have = 0;
    try { crew = Math.max(1, crewCount() | 0); } catch (e) {}
    try { var w = wagonGet(); food = w ? Math.floor((w.food | 0) / crew) : 0; } catch (e) {}
    try { if (root.BohemiaCondition && BohemiaCondition.wounded) hurt = BohemiaCondition.wounded().filter(function (x) { return x && x.name && String(x.name).toUpperCase() !== 'YOU'; }).map(function (x) { return { name: x.name, mark: x.mark }; }); } catch (e) {}
    try { due = Math.max(0, billPerNight() | 0); } catch (e) {}
    try { have = Math.max(0, loopBats() | 0); } catch (e) {}
    return { food: food, hurt: hurt, short: Math.max(0, due - have), tight: due > 0 && have >= due && have < due * TIGHT_NIGHTS, due: due, have: have, crew: crew };
  }
  /* the camp's one voice picks the same man (bohemia_camp_moments.js who()): his best man, else the camp's speaker */
  function speaker() {
    try { var Y = root.BohemiaYourPlace, w = Y && Y.who ? Y.who() : null; if (w && w.name) return w; } catch (e) {}
    try { if (typeof root.campSpeaker === 'function') { var s = root.campSpeaker(); if (s && s.name) return { name: String(s.name).toUpperCase(), look: s.look }; } } catch (e) {}
    return null;
  }
  function send(day, why) {
    var SM = root.BohemiaSmallThings; if (!SM || !SM.morning) return null;
    var who = speaker(), m = read(); m.who = who && who.name || null;
    var line = SM.morning(m);
    if (!line) return null;
    try { if (root.BohemiaCampMoments && BohemiaCampMoments.tell) BohemiaCampMoments.tell('morning:' + day, 'MORNING', line, 'morning'); } catch (e) {}
    var rec = { day: day, line: line, read: m, who: who && who.name || null, why: why, at: Date.now() };
    LOG.push(rec); if (LOG.length > 20) LOG.shift();
    markSent(day);
    return rec;
  }
  /* called from the map's advance(mins), after the clock moved */
  function tick() {
    var now = abs(); if (now == null) return null;
    if (PREV == null || now < PREV) { PREV = now; return null; }   /* the first look at a game (or a load that went back): never a report */
    var d = DAY.day, dawnAbs = (DAY.min >= DAWN ? d : d - 1) * 1440 + DAWN, dawnDay = DAY.min >= DAWN ? d : d - 1, out = null;
    if (PREV < dawnAbs && now >= dawnAbs && sentDay() !== dawnDay) out = send(dawnDay, 'dawn');
    PREV = now;
    return out;
  }
  root.BohemiaMorning = { tick: tick, read: read, send: send, log: function () { return LOG.slice(); }, DAWN: DAWN, TIGHT_NIGHTS: TIGHT_NIGHTS };
})(typeof window !== 'undefined' ? window : this);
