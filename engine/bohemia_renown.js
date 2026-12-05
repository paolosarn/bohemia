/* BOHEMIA RENOWN -- CLOUT, the company's name in the valley (RUN TWO [the camp and the retinue], rule 151(d), and
   [money teaches], rule 151(b); 10/25/26).
   Battle Brothers keeps one number for how known your company is, Renown: contracts and won fights raise it, a dropped or
   failed job lowers it, and it does two things: it opens the retinue's five slots (250, 750, 1,400, 2,250 and 3,350, the
   wiki's own table) and 'the crowns reward increases with your company's Renown' (the wiki's Contracts page). Bohemia had
   no such number (WORLD, slices/bohemia_job_kinds.js: 'renown has no Bohemia number'). This is it, under our own word,
   CLOUT. Every number is in records/target/bb/renown.json (TUNING's to move; the copy below is the same numbers, so the
   first frame before the file lands reads right).
     BohemiaRenown.score()             the company's clout (0 for a new company; below 0 once it lets people down, JOBS 5)
     BohemiaRenown.add(n, why, key)    raise or lower it; a key is counted once (a job settled, a fight won), for ever
     BohemiaRenown.fromAct(act, id)    a settled job's act (civilian_contract_done, _poor, fail_civilian_contract,
                                       cancel_contract, betray_contract), keyed by the job, the way the towns' bars are moved
     BohemiaRenown.gain(what, key)     one row of the table by its name (ambition, place_destroyed...), keyed once
     BohemiaRenown.fightEnd(o, key, at) what a fight's end is worth, from the map's own end message (o = its outcome):
                                       won +5, won against a place +10 instead (at.place), not won with the company
                                       alive -15, pulled back from the lineup 0; keyed by the fight's stamp
     BohemiaRenown.fightGain(o, at)    the same number, not added (the card and the gates read it)
     BohemiaRenown.fade(n, why)        the name fading a day: n off while the score is above 0, never under it (asset_manager.nut)
     BohemiaRenown.band()              { word, at, next } the band the score is in, in our words
     BohemiaRenown.have()              what a screen says he has: the count, or '0 · FLAKES' for a name in debt (the town's line)
     BohemiaRenown.slots()             how many retinue slots the score opens (0 to 5)
     BohemiaRenown.nextSlot()          { at, n } the score the next slot opens at, or null when all five are open
     BohemiaRenown.payMult()           what a job's pay is multiplied by at this score (x1 at 0 to x4.5 at 4,000)
     BohemiaRenown.WORD                'FOLLOWERS'
   JOBS 2 11/22 __CLOUT_IS_FOLLOWERS__ (rule 470(b), Paolo on jobs-do-less-show-the-clout: 'Put followers, this was an idea at the
   very beginning where it's kind of like your reputation'): the one count is shown as the company's FOLLOWERS (his 7/21 word,
   laws/BOHEMIA_ADDENDUM_CLOUT_RECKLESS_BEATS_QUIET_7_21_26.md, which left 'one number or two' pending: one). Nothing in the math moved.
   JOBS 4 12/4 __RENOWN_AT_BATTLE_BROTHERS_PACE__ (VAMILY rule 506(e), Paolo 12/1: 'do we have a renown, clout, follower
   equivalent, are we scaling it the same way or is it fucked up'): the ranks and the slots were Battle Brothers' own, the gains were
   not (a job done 100 against its 25, five a man beaten against five a fight won, no retreat, no betrayal), so he climbed about 4 to
   10 times too fast and every door a name opens opened early. The gains are now Battle Brothers' table exactly (renown.json gains,
   bb_all/1679_Renown), each paid WHEN Battle Brothers pays it (its own scripts, read 12/4): a fight's end here (tactical_state.nut:
   a won fight +5, +10 in its place when the company attacked a place, a fight not won with the company alive -15), a job's end in
   slices/bohemia_job_kinds.js (settle: done +25, done poorly -25, failed -75, dropped -100, sold out -200), a kept ambition on the
   map (+100), and a day passing (job_kinds fadeName: -3 a day, only while above 0, asset_manager.nut).
   JOBS 5 12/4 __THE_NAME_GOES_BOTH_WAYS__ (EYES 4, ask row 832: 'finish the renown table to Battle Brothers' numbers'; JOBS 4's own
   findings 1 and 2, records/BOHEMIA_JOBS_FOUR_RENOWN_AT_BATTLE_BROTHERS_PACE_12_4_26.md s5). Battle Brothers' renown goes BELOW ZERO
   (the wiki's table, bb_all/1679_Renown: Unreliable -100, Incompetent -250, Treacherous -500; asset_manager.nut's add has no floor) and
   its minstrel raises every change of it, a loss too ('Makes you earn 15% more Renown with every action', bb_all/1966; the script
   multiplies whatever it is handed). Ours floored at 0 and the minstrel raised only gains, so a crew that failed and dropped jobs lost
   nothing past what it had and a nobody who sold out his client stood level with one who never worked. NOW the score keeps its debt
   (the three bands under zero in our words, renown.json), the minstrel's rate is on every change, and only the day's fade stops at
   zero (fade: asset_manager.nut takes the -3 only while above 0, never under it). What reads it (the slots, the pay, the big houses'
   floors) reads a debt as less than nothing: no slot, no pay past x1, no door.
   Kept in localStorage bohemia.renown.v1 (a new game clears it, the start screen's forget list). */
(function (root) {
  'use strict';
  var KEY = 'bohemia.renown.v1';
  var D = {
    word: 'FOLLOWERS',   /* JOBS 2 11/22 __CLOUT_IS_FOLLOWERS__ */
    slots: [[250, 1], [750, 2], [1400, 3], [2250, 4], [3350, 5]],
    bands: [[-500, 'RATS'], [-250, 'A JOKE'], [-100, 'FLAKES'], [0, 'NOBODY'], [250, 'SEEN AROUND'], [500, 'GOOD FOR IT'], [750, 'GETS IT DONE'], [1050, 'PROFESSIONALS'], [1400, 'PEOPLE ASK FOR YOU'],
      [1800, 'A NAME IN THE VALLEY'], [2250, 'THE CREW EVERYBODY KNOWS'], [2750, 'THEY TELL STORIES'], [3350, 'STREET LEGEND'], [4000, 'THE LEGEND'],
      [8000, 'NOBODY TOUCHES YOU'], [14000, 'FOREVER']],
    gains: { civilian_contract_done: 25, civilian_contract_poor: -25, fail_civilian_contract: -75, cancel_contract: -100, betray_contract: -200, fight_won: 5, place_destroyed: 10, retreat: -15, ambition: 100, day: -3 },   /* JOBS 4 __RENOWN_AT_BATTLE_BROTHERS_PACE__ */
    pay: { from: 1, to: 4.5, at: 4000 }
  };
  try {
    if (typeof fetch !== 'undefined') {
      var base = root.BOHEMIA_RENOWN_BASE || '../records/target/bb/';
      fetch(base + 'renown.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        if (!j) return;
        if (j.word && j.word.value) D.word = j.word.value;
        if (j.slots && j.slots.value) D.slots = j.slots.value;
        if (j.bands && j.bands.value) D.bands = j.bands.value.map(function (b) { return [b.at, b.word]; });
        if (j.gains && j.gains.value) D.gains = j.gains.value;
        if (j.pay_mult && j.pay_mult.value) D.pay = j.pay_mult.value;
      }).catch(function () {});
    }
  } catch (e) {}
  function rec() {
    var r = null; try { r = JSON.parse(root.localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!r || typeof r !== 'object') r = { score: 0, keys: [], log: [] };
    if (typeof r.score !== 'number') r.score = 0; if (!Array.isArray(r.keys)) r.keys = []; if (!Array.isArray(r.log)) r.log = [];
    return r;
  }
  function save(r) { try { root.localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) {} }
  function score() { return Math.round(rec().score); }   /* JOBS 5 __THE_NAME_GOES_BOTH_WAYS__: a debt is kept (was floored at 0) */
  function add(n, why, key, plain) {
    n = +n || 0; if (!n) return score();
    try { if (!plain && root.BohemiaCamp && root.BohemiaCamp.mult) n *= root.BohemiaCamp.mult('renown'); } catch (e) {}   /* FINISHER 11/2 (rule 270): the minstrel, 15 percent more name for everything; JOBS 5: a loss too, Battle Brothers' every action */
    var r = rec();
    if (key) { if (r.keys.indexOf(String(key)) >= 0) return score(); r.keys.push(String(key)); r.keys = r.keys.slice(-300); }
    r.score = r.score + n;
    r.log.push({ n: n, why: String(why || ''), at: Date.now() }); r.log = r.log.slice(-40);
    save(r);
    try { root.__RENOWN_LAST = { n: n, why: why, score: r.score }; } catch (e) {}
    return Math.round(r.score);
  }
  function fromAct(act, id) { var g = D.gains[act]; return typeof g === 'number' ? add(g, act, id ? 'job:' + id + ':' + act : null) : score(); }
  function gain(what, key) { var g = D.gains[what]; return typeof g === 'number' ? add(g, what, key || null) : score(); }
  /* the day's fade (asset_manager.nut): only while the name is above 0, never under it, and no minstrel on it (it is time, not a deed) */
  function fade(n, why) { var s = rec().score; n = Math.max(0, +n || 0); if (!(s > 0) || !n) return 0; var t = Math.min(n, s); add(-t, why || 'the name fades', null, true); return t; }
  /* JOBS 4 __RENOWN_AT_BATTLE_BROTHERS_PACE__: a fight's end, the way Battle Brothers' tactical_state.nut reads it. A pull-back from the
     lineup is no fight (rule 253: nothing of it is kept); a won fight is one where nobody of theirs still stands (a walk out by the way
     out with their men up is not); a won fight against a place pays the place's row in place of the fight's; anything else he lives
     through (a run for the edge, a fight lost) is the retreat's row. Returns { what, n }. */
  function fightRow(o, at) {
    o = o || {};
    if (o.withdrew || o.result === 'withdrew') return null;
    var won = !!(o.victory || o.result === 'win') && !((o.alive | 0) > 0);
    var what = won ? (at && at.place ? 'place_destroyed' : 'fight_won') : 'retreat', g = D.gains[what];
    return typeof g === 'number' ? { what: what, n: g } : null;
  }
  function fightGain(o, at) { var r = fightRow(o, at); return r ? r.n : 0; }
  function fightEnd(o, key, at) {
    var r = fightRow(o, at); if (!r) return score();
    /* JOBS 6 12/5 (rule 493(c), Battle Brothers' 'Find and Destroy Location': 'discover a ruin or hostile camp on your own... contracts to
       destroy a location cannot complete this ambition'): a place put down is a deed in the camp book, by whose fight it was (a job's
       hand-over is stamped 'contract:'), counted once by the fight's stamp, where the fight's end is paid */
    if (r.what === 'place_destroyed' && key) { try { var CB = root.BohemiaCamp; if (CB && CB.did) CB.did('razed', key, /^contract:/.test(String(key)) ? 'job' : 'own'); } catch (e) {} }
    return add(r.n, r.what === 'fight_won' ? 'a fight won' : r.what === 'place_destroyed' ? 'a place put down' : 'off the field', key ? 'fight:' + key : null);
  }
  /* the bands under zero are reached going DOWN (Battle Brothers' Unreliable is -100 or worse; -75 is still Unknown), the rest going up */
  function band() {
    var s = score(), B = D.bands, up = B.filter(function (x) { return x[0] >= 0; }), dn = B.filter(function (x) { return x[0] < 0; }).sort(function (a, c) { return c[0] - a[0]; });
    var b = up[0] || B[0], nx = null, i;
    if (s < 0) { for (i = 0; i < dn.length; i++) if (s <= dn[i][0]) { nx = { at: dn[i][0] + 1, word: (i ? dn[i - 1] : b)[1] }; b = dn[i]; } if (b[0] >= 0) nx = up[1] ? { at: up[1][0], word: up[1][1] } : null; return { word: b[1], at: b[0], next: nx, debt: s < 0 }; }
    for (i = 0; i < up.length; i++) { if (s >= up[i][0]) b = up[i]; else { nx = up[i]; break; } }
    return { word: b[1], at: b[0], next: nx ? { at: nx[0], word: nx[1] } : null };
  }
  function have() { var s = score(); return s < 0 ? '0 \u00b7 ' + band().word : s; }   /* JOBS 5: a debt is said by its band, never a count under zero */
  function slots() { var s = score(), n = 0; D.slots.forEach(function (t) { if (s >= t[0]) n = Math.max(n, t[1]); }); return n; }
  function nextSlot() { var s = score(); for (var i = 0; i < D.slots.length; i++) if (s < D.slots[i][0]) return { at: D.slots[i][0], n: D.slots[i][1] }; return null; }
  function payMult() { var s = Math.max(0, score()), P = D.pay;   /* JOBS 5: a debt pays what a nobody is paid (x1), never under it */ return Math.round((P.from + (P.to - P.from) * Math.min(1, s / P.at)) * 100) / 100; }
  root.BohemiaRenown = { score: score, add: add, fromAct: fromAct, gain: gain, fade: fade, have: have, fightEnd: fightEnd, fightGain: fightGain, band: band, slots: slots, nextSlot: nextSlot, payMult: payMult,
    KEY: KEY, get WORD() { return D.word; }, data: function () { return D; } };
})(typeof window !== 'undefined' ? window : this);
