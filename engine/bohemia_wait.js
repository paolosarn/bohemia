/* BOHEMIA WAIT -- THE ONE DOOR FOR TIME PASSING (CAMP NINE, 12/6/26; VAMILY rule 567(b), Paolo 12/6: 'The mechanic of having time
   pass and camping in a town and healing in a town is just completely broken, bro. So fix that.').
   Record: records/BOHEMIA_CAMP_NINE_THE_WAIT_12_6_26.md (s1 what was broken, s2 Battle Brothers, s3 the design).
   MEASURED BEFORE: the camp's clock stopped the hour blood and armour were full (a 4-day wound left at 3.79 days), and stood still
   from its first second when nobody was hurt; HEAL was the only control and it meant 'until the blood is back'.
   THIS FILE DECIDES WHAT A WAIT IS AND WHEN IT STOPS, for the town's rest and the road's camp alike. The map's camp hour
   (slices/BOHEMIA_CITY_WORLD.html campHour/campDone) asks it every hour; nothing else decides when the clock stops. The clock it reads
   is the day loop's own, made continuous (day x 1440 + its minute, which runs from 22:00 of the night before: the night is played).
     BohemiaWait.KINDS                      'healed', 'morning' (SAY LESS ONE, rule 642: 1 HOUR went with the menu)
     BohemiaWait.plan(kind, now, sum)       a wait: { kind, from, until (a clock minute, or null for 'healed'), meds0 }
     BohemiaWait.check(plan, now, sum)      null while it runs; else { why: 'hour'|'morning'|'healed'|'empty', on } (on: what the
                                            bag is empty of, from the company's stuck list)
     BohemiaWait.estimate(sum, rates)       TILL HEALED's own math: { hours, doses, short } from the condition's rates
                                            (BohemiaCondition.rates({camped:true})): the slowest man's HIT POINTS (rule 572: nothing
                                            else holds the camp), and the doses those hours take from the bag (a dose for every
                                            hp_per_dose hit points, and the wound days that close in the same hours, wound_dose_per_day
                                            each: the bag pays for both while the clock runs, rule 564)
     BohemiaWait.morning(now)               the next 06:00 after now
     BohemiaWait.word(why) / line(why, n)   the strip's word and one of his men's line for a stop (words are attempts, draft:true)
   Battle Brothers first (rule 499(h)): the camp runs until you break it or something needs you; hit points come back by the hour,
   an injury by the day on one medicine a day (bb_all/0160, 1253, 1936). Ours stops on the target he picked.
   CAMP TEN 12/6 (VAMILY rule 572, Paolo 12/6: 'The camp shit is stupid now, I don't give a fuck about healing and staying in camp until
   the debuffs go away. Just the hp is what matters'): TILL HEALED stops the moment every man's hit points are back (the condition's
   hpFull). An injury never holds the camp: it closes by the day wherever he is, on medicine (BohemiaCondition.elapse), and its days
   stay on the man's card; armour never holds it either. CAMP NINE's 'wounds and all' (a two-day injury kept the company two days) is
   gone with the rule it served.
   SAY LESS ONE 12/13 (VAMILY rule 642, Paolo 12/13 in the VOTE tab: 'I dont like the additional camp ui bro remove that 1 hour til morning
   til healed' and 'it will stop time when ur fully healed. Click the heal button at the bottom right again and it goes until next morning
   ... it only stops every morning'): ONE REST BUTTON, NO WAIT MENU. The strip (slices/bohemia_wait_strip.js) is deleted and 1 HOUR with
   it. Two waits are left and his one heal button picks them (BOHEMIA_CITY_WORLD.html campHealPress): the first tap waits TILL HEALED,
   a tap after it has stopped waits TILL MORNING. LEFT ALONE, EVERY WAIT STOPS AT THE MORNING: TILL HEALED stops when the hit points are
   back or at the next 06:00, whichever comes first. */
(function (root) {
  'use strict';
  var KINDS = ['healed', 'morning'];   /* SAY LESS ONE (rule 642): 1 HOUR is gone with the menu */
  var DAY = 1440, MORNING = 6 * 60;
  /* draft:true: what the strip says on a stopped wait, and the line one of his men says with his face */
  var WORDS = { morning: 'MORNING', healed: 'ALL ON THEIR FEET', rest: 'NOBODY HURT', empty: 'NO MEDS', held: 'PAUSED' };
  var LINES = {
    morning: ['Morning, jefe. Sun\'s up.', 'Sun\'s coming up. Let\'s move.'],
    healed: ['Everybody\'s back on their feet.', 'Everybody\'s back on their feet. Road\'s waiting, jefe.']   /* rule 572(b), correct English (552) */
  };
  function morning(now) { now = +now || 0; var m = ((now % DAY) + DAY) % DAY, base = now - m; return m < MORNING ? base + MORNING : base + DAY + MORNING; }
  function plan(kind, now, sum) {
    if (KINDS.indexOf(kind) < 0) kind = 'healed';
    now = +now || 0;
    return { kind: kind, from: now, until: morning(now), meds0: sum && sum.meds != null ? sum.meds | 0 : null };   /* rule 642(d): every wait, TILL HEALED too, ends at the next morning at the latest */
  }
  function check(p, now, sum) {
    if (!p) return null;
    if (p.kind === 'healed') {
      if (!sum) return null;
      if (sum.hpFull) return { why: 'healed' };   /* rule 572: the hit points, nothing else */
      if (sum.stuck) return { why: 'empty', on: (sum.stuckOn || []).slice() };
      if (p.until != null && (+now || 0) >= p.until) return { why: 'morning' };   /* rule 642(d): left alone, it stops at the morning */
      return null;
    }
    if ((+now || 0) >= p.until) return { why: p.kind };
    /* the bag ran dry DURING this wait, with men still hurt: that needs him (rule 567(b) 'medicine out'). A wait he started on an empty
       bag runs: he asked for the hour, not the healing */
    if (sum && sum.stuck && (p.meds0 | 0) > 0 && (sum.meds | 0) <= 0) return { why: 'empty', on: (sum.stuckOn || []).slice() };
    return null;
  }
  function estimate(sum, R) {
    if (!sum || !sum.list || !R) return null;
    var hours = 0, doses = 0;
    /* rule 572: how long is the slowest man's hit points, nothing else (no wound days, no armour) */
    sum.list.forEach(function (m) { var lost = Math.max(0, (m.hpMax || 0) - (m.hp || 0)), h = R.hp > 0 ? lost / R.hp : 0; if (h > hours) hours = h; doses += lost * (R.dosePerHp || 0); });
    hours = Math.ceil(hours - 1e-9);
    /* the bag pays for what those hours heal (rule 564): the hit points, and a fresh wound's days closing in the same hours */
    sum.list.forEach(function (m) { var wd = m.wound ? Math.max(0, m.wound.left || 0) : 0; if (wd > 0) doses += Math.min(wd, hours / 24) * (R.dosePerWoundDay || 0); });
    var need = Math.ceil(doses - 1e-9), have = sum.meds == null ? null : sum.meds | 0;
    return { hours: hours, doses: need, have: have, short: have != null && need > have };
  }
  function word(why) { return WORDS[why] || WORDS.held; }
  function line(why, n) { var L = LINES[why]; return L ? L[Math.abs(n | 0) % L.length] : null; }
  var API = { KINDS: KINDS, plan: plan, check: check, estimate: estimate, morning: morning, word: word, line: line, WORDS: WORDS, LINES: LINES, VERSION: 'sayless1-12/13/26' };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.BohemiaWait = API;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
