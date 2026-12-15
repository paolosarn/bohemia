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
     BohemiaRenown.fromAct(act, id, o) a settled job's act (civilian_contract_done, _poor, fail_civilian_contract,
                                       cancel_contract, betray_contract), keyed by the job, the way the towns' bars are moved;
                                       o = { skulls, town, title } (JOBS 7: a done job pays more for its skulls, and the feed says it)
     BohemiaRenown.jobGain(act, skulls) what that act pays, not added (the card reads it)
     BohemiaRenown.gain(what, key)     one row of the table by its name (ambition, place_destroyed...), keyed once
     BohemiaRenown.fightEnd(o, key, at) what a fight's end is worth, from the map's own end message (o = its outcome):
                                       won: by what stood against him (o.foes, wonFight), a place +10 on top (at.place),
                                       not won with the company alive -15, pulled back from the lineup 0; keyed by the
                                       fight's stamp; at.where names the place for the feed
     BohemiaRenown.fightGain(o, at)    the same number, not added (the card and the gates read it)
     BohemiaRenown.fightSays(o, at)    { n, what, line }: what the end screen says the fight earned, the minstrel's rate on it
     BohemiaRenown.wonFight(foes)      { n, xp, champions, bosses }: a won fight's followers by its men's Battle Brothers worth
     BohemiaRenown.paidOf(n)           n as the company is paid it (the minstrel's rate, a whole number)
     BohemiaRenown.heard(act, key, o)  a choice a town hears of: renown.json heard by its act, keyed once a press; returns what it added
                                       (JOBS 8, rule 538); heardGain(act, o) / heardPaid(act, o) say it before the press (the chip)
     BohemiaRenown.fade(n, why)        the name fading a day: n off while the score is past the first rank, never under it
     BohemiaRenown.band()              { word, at, next } the band the score is in, in our words
     BohemiaRenown.have()              what a screen says he has: the count, or '0 · FLAKES' for a name in debt (the town's line)
     BohemiaRenown.slots()             how many retinue slots the score opens (0 to 5)
     BohemiaRenown.nextSlot()          { at, n } the score the next slot opens at, or null when all five are open
     BohemiaRenown.payMult()           what a job's pay is multiplied by at this score (x1 at 0, x1.35 at 720, Battle Brothers' curve to x2.7 at 4,256)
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
   JOBS 7 12/6 __MORE_FOLLOWERS__ (VAMILY rule 523, Paolo 12/6, a fresh game: 'I appreciate the new gameplay mechanic and I appreciate
   the thought of the thresholds. I think you should probably get more followers at this rate... I feel like I could have more followers
   based on the stuff that I did'). THE THRESHOLDS STAY (the ranks, the slots, the big houses' doors); THE GAINS GROW, the coordinator's
   default A (about three times; B about two is his to say). MEASURED BEFORE: a three-day job with two fights netted 25 + 5 + 5 - 9 = 26,
   so the first 450 took 17 jobs and 1,500 took 58. NOW (every number in renown.json, TUNING's): (a) a won fight pays by WHAT STOOD
   AGAINST HIM, the Battle Brothers worth of every man of theirs (the wiki's XPValue, the number the fight already gives each of them:
   a thug 150, a raider 250, a champion 675): one follower for each won_fight.worth_per_follower of it, never under gains.fight_won (10,
   an easy fight) nor over won_fight.most (40, a hard one), and on top won_fight.champion for each champion and won_fight.boss for each
   boss; a place put down pays the fight's own worth and gains.place_destroyed on top (Battle Brothers' place pays more than a fight);
   an end message that names no men pays the least. (b) a job done gains.civilian_contract_done (50), and job_skulls more for each skull
   past the first (65, 80). (c) the day's fade (-3) only while the name is past the rank fade_from_rank names (the first: SEEN AROUND,
   250), and never under it: a nobody has nothing to lose. (d) every gain and loss of a deed SAYS ITSELF: the feed hears '+30 FOLLOWERS'
   with what earned it and where (renown.json said, draft; the map's BohemiaFeed.mouth), and the end screen says the fight's own
   (fightSays). (e) the losses stay Battle Brothers' (a job done poorly -25, failed -75, dropped -100, sold out -200, a run -15); a
   follower is a whole person: the minstrel's rate is rounded where it is paid. On the default a three-day job with an easy and a
   middling fight is 50 + 10 + 25 = 85 before the first rank, 76 after it: the first 450 in 6 jobs.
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
    gains: { civilian_contract_done: 50, civilian_contract_poor: -25, fail_civilian_contract: -75, cancel_contract: -100, betray_contract: -200, fight_won: 10, place_destroyed: 10, retreat: -15, ambition: 100, day: -3 },   /* JOBS 7 __MORE_FOLLOWERS__ (was JOBS 4's Battle Brothers table) */
    won: { worth_per_follower: 60, most: 40, champion: 15, boss: 50 },   /* JOBS 7 __MORE_FOLLOWERS__ (a) */
    skull: 15,   /* JOBS 7 (b): a done job's more for each skull past the first */
    fadeRank: 1,   /* JOBS 7 (c): the rank the day's fade starts past */
    said: null,   /* JOBS 7 (d): the feed's words, renown.json said (draft) */
    heard: { favor: 12, civilian_contract_done: 8, civilian_contract_poor: 4, negotiation_fail: 0, minor_offensive_action: -8, offensive_action: -16, attack_them: 0 },   /* JOBS 8 __A_KIND_CHOICE_GIVES_FOLLOWERS__ */
    pay: { from: 1, to: 2.7, at: 4256 },
    payCurve: { k: 0.003, exp: 0.39, lo: 1.35, hi: 2.7, ramp_to: 720 }   /* ENDGAME ONE 12/13: Battle Brothers' own curve (renown.json pay_mult.value.curve) */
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
        if (j.won_fight && j.won_fight.value) D.won = j.won_fight.value;
        if (j.job_skulls && typeof j.job_skulls.value === 'number') D.skull = j.job_skulls.value;
        if (j.fade_from_rank && typeof j.fade_from_rank.value === 'number') D.fadeRank = j.fade_from_rank.value;
        if (j.said && j.said.value) D.said = j.said.value;
        if (j.heard && j.heard.value) D.heard = j.heard.value;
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
  /* JOBS 7 __MORE_FOLLOWERS__ (d): a deed's gain or loss SAYS ITSELF on the phone's feed, '+30 FOLLOWERS' with what earned it and where
     (renown.json said, draft), through the map's feed mouth (this frame's, or the map's above a town's screen); never the day's fade */
  function feed() { try { var F = root.BohemiaFeed || (root.parent && root.parent !== root && root.parent.BohemiaFeed); return F && F.mouth ? F : null; } catch (e) { return null; } }
  function signed(n) { return (n > 0 ? '+' : '') + n; }
  function fill(t, v) { return String(t || '').replace(/\{(\w+)\}/g, function (m, k) { return v[k] == null ? '' : String(v[k]); }); }
  function lineOf(row, n, v) {
    var W = D.said || {}, t = W[row]; if (!t) return null; v = v || {};
    var F = feed(), wh = v.where; if (wh == null && F && F.where) { try { wh = F.where(); } catch (e) { wh = null; } }
    var o = {}; for (var k in v) o[k] = v[k]; o.n = signed(n); o.word = D.word; o.at = wh ? ' ' + fill(W.at || 'at {where}', { where: wh }) : ''; o.town = v.town || wh || fill(W.a_town || 'the town', {});
    return fill(t, o).replace(/\s+([.,])/g, '$1').replace(/\s{2,}/g, ' ').trim();
  }
  function tell(row, n, v) {
    var line = lineOf(row, n, v); if (!line) return null;
    var F = feed(); try { if (F) F.mouth({ who: (D.said && D.said.who) || '@thecrew', txt: line, kind: 'mine' }); } catch (e) {}
    try { root.__RENOWN_SAID = (root.__RENOWN_SAID || []).concat([{ row: row, n: n, line: line, fed: !!F }]).slice(-20); } catch (e) {}
    return line;
  }
  function mult(plain) { var m = 1; try { if (!plain && root.BohemiaCamp && root.BohemiaCamp.mult) m = +root.BohemiaCamp.mult('renown') || 1; } catch (e) {} return m; }
  /* JOBS 7 (e): a follower is a whole person: the minstrel's rate is rounded where it is paid, so what a screen says is what is added */
  function paidOf(n, plain) { n = +n || 0; return Math.round(n * mult(plain)); }
  function add(n, why, key, plain, say) {
    n = +n || 0; if (!n) return score();
    n = paidOf(n, plain);   /* FINISHER 11/2 (rule 270): the minstrel, 15 percent more name for everything; JOBS 5: a loss too, Battle Brothers' every action */
    var r = rec();
    if (key) { if (r.keys.indexOf(String(key)) >= 0) return score(); r.keys.push(String(key)); r.keys = r.keys.slice(-300); }
    r.score = r.score + n;
    r.log.push({ n: n, why: String(why || ''), at: Date.now() }); r.log = r.log.slice(-40);
    save(r);
    try { root.__RENOWN_LAST = { n: n, why: why, score: r.score }; } catch (e) {}
    if (say && say.row) tell(say.row, n, say);   /* JOBS 7 (d) */
    return Math.round(r.score);
  }
  /* JOBS 7 (b): a job done pays more for each skull past the first (the contract's own size, 1 to 3); every other act is the table's */
  function jobGain(act, skulls) {
    var g = D.gains[act]; if (typeof g !== 'number') return null;
    if (act === 'civilian_contract_done') g += (+D.skull || 0) * Math.max(0, Math.min(3, (skulls | 0) || 1) - 1);
    return g;
  }
  function fromAct(act, id, o) {
    o = o || {}; var g = jobGain(act, o.skulls); if (typeof g !== 'number') return score();
    return add(g, act, id ? 'job:' + id + ':' + act : null, false, { row: act, town: o.town || null, title: o.title || null, where: o.town || null });
  }
  function gain(what, key) { var g = D.gains[what]; return typeof g === 'number' ? add(g, what, key || null) : score(); }
  /* JOBS 8 12/6 __A_KIND_CHOICE_GIVES_FOLLOWERS__ (VAMILY rule 538, Paolo 12/6: 'when it's they will hear it, and then I click it, I don't
     get more followers... I thought that was the whole fucking point'). A choice a town hears of (its mood: the act the road, a place, a
     quest or a job's talk already names) pays FOLLOWERS by renown.json heard (Battle Brothers' relation acts x0.8: a favor +12, a cruel
     act -8 or -16, walking on 0). o.ending: a side quest's good ending is a finished job for that town (gains.civilian_contract_done).
     heardGain says what it pays before the press (the chip reads heardPaid, the minstrel's rate on it, the number that is added);
     heard() adds it, keyed once a press, and returns what it added (0 when the key was already paid). No feed line of its own: the
     choice's result line carries the same words to the feed (slices/bohemia_road_events.js quiet). Before: the road settled a town's
     mood as a JOB (BohemiaJobKinds.settleJob), so a favor paid 0 and carrying the sick man to town cost a poorly done job's -25. */
  function heardGain(act, o) {
    var H = D.heard || {}, g = H[act]; if (typeof g !== 'number') return 0;
    if (o && o.ending && g > 0) { var j = jobGain('civilian_contract_done', 1); if (typeof j === 'number') g = j; }
    return g;
  }
  function heardPaid(act, o) { return paidOf(heardGain(act, o)); }
  function heard(act, key, o) {
    var g = heardGain(act, o); if (!g) return 0;
    var k = key ? 'heard:' + key : null; if (k && rec().keys.indexOf(k) >= 0) return 0;
    var n = paidOf(g); add(g, 'heard: ' + act + (o && o.town ? ' (' + o.town + ')' : ''), k);
    return n;
  }
  /* the day's fade (asset_manager.nut takes it while above 0). JOBS 7 (c): only while the name is past the rank fade_from_rank names (the
     first, 250), never under it, and no minstrel on it (it is time, not a deed) */
  function fadeFloor() { var up = D.bands.filter(function (x) { return x[0] > 0; }).map(function (x) { return x[0]; }).sort(function (a, c) { return a - c; }), k = (D.fadeRank | 0); return k > 0 ? (up[k - 1] != null ? up[k - 1] : 0) : 0; }
  function fade(n, why) { var s = rec().score, fl = fadeFloor(); n = Math.max(0, +n || 0); if (!(s > fl) || !n) return 0; var t = Math.min(n, s - fl); add(-t, why || 'the name fades', null, true); return t; }
  /* JOBS 7 __MORE_FOLLOWERS__ (a): a won fight's followers by what stood against him. foes: every man of theirs as the fight reports him
     ({ xp, champion, boss, name }: his Battle Brothers worth, the wiki's XPValue the fight gives him). One follower for each
     worth_per_follower of the whole band, never under gains.fight_won (an easy fight) nor over most (a hard one); a champion and a boss
     each pay their own on top. No men named: the least. */
  function wonFight(foes) {
    var W = D.won || {}, least = +D.gains.fight_won || 0, xp = 0, ch = [], bo = [];
    (Array.isArray(foes) ? foes : []).forEach(function (f) { if (!f) return; xp += Math.max(0, +f.xp || 0); if (f.boss) bo.push(f.name || null); else if (f.champion) ch.push(f.name || null); });
    var per = +W.worth_per_follower || 0, base = per > 0 ? Math.round(xp / per) : least;
    var n = Math.max(least, Math.min(+W.most || least, base)) + ch.length * (+W.champion || 0) + bo.length * (+W.boss || 0);
    return { n: n, xp: xp, champions: ch.length, bosses: bo.length, champ: ch[0] || null, boss: bo[0] || null };
  }
  /* JOBS 4 __RENOWN_AT_BATTLE_BROTHERS_PACE__: a fight's end, the way Battle Brothers' tactical_state.nut reads it. A pull-back from the
     lineup is no fight (rule 253: nothing of it is kept); a won fight is one where nobody of theirs still stands (a walk out by the way
     out with their men up is not); anything else he lives through (a run for the edge, a fight lost) is the retreat's row.
     JOBS 7 __MORE_FOLLOWERS__ (a): a won fight pays wonFight(o.foes); a won fight against a place pays that and the place's row on top.
     Returns { what, n, w }. */
  function fightRow(o, at) {
    o = o || {};
    if (o.withdrew || o.result === 'withdrew') return null;
    var won = !!(o.victory || o.result === 'win') && !((o.alive | 0) > 0);
    if (!won) { var g = D.gains.retreat; return typeof g === 'number' ? { what: 'retreat', n: g } : null; }
    var w = wonFight(o.foes), place = !!(at && at.place), n = w.n + (place ? (+D.gains.place_destroyed || 0) : 0);
    return { what: place ? 'place_destroyed' : 'fight_won', n: n, w: w };
  }
  function fightGain(o, at) { var r = fightRow(o, at); return r ? r.n : 0; }
  /* what a fight's end says: the feed's row and its words' values */
  function fightSay(r, o, at) {
    var row = r.what === 'retreat' ? ((o && (o.wipe || o.reason === 'wipe')) && (D.said || {}).wiped ? 'wiped' : 'retreat') :   /* SLOP HUNT FIGHT 12/15 (ask row 1226): a company put down to the last man never 'ran'; the same loss, its own true words */ r.what === 'place_destroyed' ? 'place_destroyed' : r.w && r.w.bosses ? 'fight_won_boss' : r.w && r.w.champions ? 'fight_won_champion' : 'fight_won';
    var count = (o && (o.dead | 0)) || (o && Array.isArray(o.foes) ? o.foes.length : 0) || null;
    return { row: row, count: count, champ: r.w && r.w.champ ? r.w.champ : null, boss: r.w && r.w.boss ? r.w.boss : null, where: at && at.where != null ? at.where : (o && o.arena) || root.ARENA_FIGHTING ? 'the pit' : undefined };   /* SLOP HUNT FIGHT: a pit fight happened in the pit, never at the town the party stood nearest */
  }
  /* JOBS 7 (d): the end screen's own: what this fight earns, as it will be paid (the minstrel's rate on it), and the feed's sentence */
  function fightSays(o, at) {
    var r = fightRow(o, at); if (!r) return null;
    var n = paidOf(r.n), v = fightSay(r, o, at), line = lineOf(v.row, n, v), head = signed(n) + ' ' + D.word;
    return { n: n, what: r.what, head: head, line: line ? line.replace(head, '').replace(/^[\s.:]+/, '') : null, xp: r.w ? r.w.xp : 0 };
  }
  function fightEnd(o, key, at) {
    var r = fightRow(o, at); if (!r) return score();
    /* JOBS 6 12/5 (rule 493(c), Battle Brothers' 'Find and Destroy Location': 'discover a ruin or hostile camp on your own... contracts to
       destroy a location cannot complete this ambition'): a place put down is a deed in the camp book, by whose fight it was (a job's
       hand-over is stamped 'contract:'), counted once by the fight's stamp, where the fight's end is paid */
    if (r.what === 'place_destroyed' && key) { try { var CB = root.BohemiaCamp; if (CB && CB.did) CB.did('razed', key, /^contract:/.test(String(key)) ? 'job' : 'own'); } catch (e) {} }
    return add(r.n, r.what === 'fight_won' ? 'a fight won' : r.what === 'place_destroyed' ? 'a place put down' : 'off the field', key ? 'fight:' + key : null, false, fightSay(r, o, at));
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
  function payMult() { var s = Math.max(0, score()), P = D.pay;   /* JOBS 5: a debt pays what a nobody is paid (x1), never under it */
    /* ENDGAME ONE 12/13 (ask row 1128, '40K batteries at day 52'): Battle Brothers' own curve (renown.json pay_mult.curve, the Game Guide's
       '(Renown x 0.3%) ^ 0.39, never under 1.35 nor over 2.7'), a straight ramp from x1 to its floor under ramp_to; the straight line only
       for a table with no curve */
    var C = (P && P.curve) || D.payCurve;
    if (C && C.k > 0 && C.exp > 0) { var lo = +C.lo || 1, hi = +C.hi || lo, r = +C.ramp_to || 0, m;
      if (r > 0 && s < r) m = (+P.from || 1) + (lo - (+P.from || 1)) * s / r;
      else m = Math.min(hi, Math.max(lo, Math.pow(s * C.k, C.exp)));
      return Math.round(m * 100) / 100; }
    return Math.round((P.from + (P.to - P.from) * Math.min(1, s / P.at)) * 100) / 100; }
  root.BohemiaRenown = { score: score, add: add, fromAct: fromAct, jobGain: jobGain, gain: gain, fade: fade, fadeFloor: fadeFloor, have: have, fightEnd: fightEnd, fightGain: fightGain, fightSays: fightSays,
    wonFight: wonFight, paidOf: paidOf, said: lineOf, heard: heard, heardGain: heardGain, heardPaid: heardPaid, band: band, slots: slots, nextSlot: nextSlot, payMult: payMult,
    KEY: KEY, get WORD() { return D.word; }, data: function () { return D; } };
})(typeof window !== 'undefined' ? window : this);
