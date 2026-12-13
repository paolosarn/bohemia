/* BOHEMIA SPOILS -- what a won fight leaves you, and who grew (RUN TWO [the end of the fight, the loot, the stash], 10/24/26).
   PAOLO 10/24 (VAMILY rule 156): 'I've been killing enemies all this time, winning battles, but there isn't an end of battle
   quick summary of who got experience, who leveled up, and what loot I'm able to take, with a loot button; and if my
   inventory is full it loots as much as it can and stops, similar to Battle Brothers.'
   Pure functions, no screen (the screen is slices/BOHEMIA_SPOILS_SCREEN.html):
     found(spoils, L, rnd)            (L.tape_income: ECONOMY's tape numbers, optional: two rolls a wrecked piece, two or three in a
                                      dead man's kit) the fight's report (BOHEMIA_FIGHT_OVER .spoils) through Battle Brothers' drop conditions
                                      (records/target/bb/loot.json): {items:[{kind,id,cond,max,from}], counts:{batteries,rounds,tape}}
     grew(rows, climb, xpFor, levelOf) each man's XP and level before and after, the way the crew screen will climb him
     take(stash, ground, i, cap)      one piece from the ground into the stash, if there is room
     takeAll(stash, ground, cap)      as many as fit, in order, then stop: {took, left}
   OPTIMIZE LOOT (RUN FOUR [optimize loot], rule 244, Paolo 10/26: 'if my inventory is full but there are ten more things that
   could be taken... it takes the things in your inventory that are sellable at the lowest price and replaces them with the more
   expensive loot'):
     sellBack(it, at)                 what a town pays for it: the shop's own sum (slices/BOHEMIA_SETTLEMENT_SCREEN.html sellBack:
                                      its worth, what is left of it, the cut, the standing, the place's trait); at = {add, mult}
     fixed(it)                        a piece optimize never moves: KEEP (the shop's mark: bought or kept, never let go), worn,
                                      held, bagged, a job's
     optimize(stash, ground, cap, at) the best stash that fits: {stash, ground, took, left, gain, before, after}; pure, nothing moved
   node: require('./bohemia_spoils.js')   Gates: gates/the_spoils_gate.js, gates/optimize_loot_gate.js */
(function (root) {
  'use strict';
  function pct(now, max) { return max > 0 ? 100 * now / max : 0; }
  /* one part of one body: is it found, and at what wear (school.drop_conditions, school.armour_wear_on_loot) */
  function partFound(part, now, max, D, rnd) {
    var r = D.drop[part]; if (!r) return { found: false, wrecked: false };
    if (!(now > r.min_durability_over) || pct(now, max) < r.min_pct) return { found: false, wrecked: true };
    /* __EACH_ORIGIN_ITS_OWN__ (ORIGINS, rule 427(c)): the raiders strip the dead twice: a piece the roll missed gets one more look (Battle
       Brothers' Northern Raiders: 'a higher chance to get items from slain enemies as loot'); D.way is the origin's rule (the spoils screen
       hands engine/bohemia_origin_ways.js does()); the second die is thrown only then, so nobody else's dice move */
    if (rnd() * 100 >= r.roll_pct && !(D.way && D.way.loot_second_look && rnd() * 100 < r.roll_pct)) return { found: false, wrecked: false };
    var cond = now, w = D.drop.wear;
    if (w && w.parts.indexOf(part) >= 0 && pct(now, max) > w.above_pct && rnd() * 100 < w.chance_pct) {
      var lo = Math.round(max * w.down_to_pct / 100); cond = lo + Math.floor(rnd() * (Math.max(lo, now) - lo + 1));
    }
    return { found: true, wrecked: false, cond: cond };
  }
  /* __EVERY_WEAPON_DROPS__: a piece with no wear to read (a bundle of throwing weapons) is found on the part's roll alone, the same die and the
     same second look as partFound, never wrecked */
  function rollOnly(part, D, rnd) {
    var r = D.drop[part]; if (!r) return { found: false, wrecked: false };
    if (rnd() * 100 >= r.roll_pct && !(D.way && D.way.loot_second_look && rnd() * 100 < r.roll_pct)) return { found: false, wrecked: false };
    return { found: true, wrecked: false, cond: null };
  }
  /* the rolls of tape a wrecked piece leaves: ECONOMY's number when the loot file came with tape_income (D.tape_income), else the
     loot file's own count (an old data file's scrap row reads the same) */
  function tapePerWreck(D) {
    var T = D && D.tape_income, v = T && T.salvage && T.salvage.tape_per_scrap && T.salvage.tape_per_scrap.value;
    if (typeof v === 'number') return v;
    var C = (D && D.counts) || {}, c = C.tape || C.scrap || {};
    return typeof c.per_wrecked_piece === 'number' ? c.per_wrecked_piece : 0;   /* rule 284(b): nothing past the fight's one */
  }
  /* the rolls of tape in a dead man's kit, [least, most]: ECONOMY's number (D.tape_income.loot_tape.per_kill), else none */
  function kitTape(D) {
    var T = D && D.tape_income, v = T && T.loot_tape && T.loot_tape.per_kill && T.loot_tape.per_kill.value;
    if (Array.isArray(v) && v.length === 2 && v[1] >= v[0] && v[0] >= 0) return [v[0] | 0, v[1] | 0];
    if (typeof v === 'number' && v >= 0) return [v | 0, v | 0];
    return null;
  }
  /* ONE ROLL OF TAPE A FIGHT, NOT A PILE (RUN FOUR [one roll a fight], rule 284, Paolo 10/26: 'you're about to crash my economy...
     I'm winning way too much duct tape after each fight... make it so I get one duct tape or something like that as a baseline'):
     a won fight leaves ECONOMY's per_won_fight (one), whatever the kills and the wrecked pieces; found() is the won fight's loot
     (the screen asks it of a won fight only: a lost or fled fight leaves none) */
  function winTape(D) {
    var T = D && D.tape_income, v = T && T.loot_tape && T.loot_tape.per_won_fight && T.loot_tape.per_won_fight.value;
    return typeof v === 'number' && v > 0 ? Math.floor(v) : 0;
  }
  function found(spoils, D, rnd) {
    rnd = rnd || Math.random;
    var out = { items: [], counts: { batteries: 0, rounds: 0, tape: 0 }, from: 0, faction: spoils && spoils.faction || null };
    out.winTape = winTape(D); out.counts.tape = out.winTape;
    if (!spoils || !Array.isArray(spoils.bodies) || !D) return out;
    var no = D.drop.nothing_from || [], C = D.counts;
    /* SCRAP IS TAPE (RUN FOUR [scrap is tape], rule 276(a), Paolo 10/26: 'at the end of the fight it says I won scrap, what is scrap,
       why am I not getting more duct tape for my armour'): what is left of a wrecked piece is tape, ECONOMY's rolls a piece
       (records/target/bb/tape_income.json salvage.tape_per_scrap, handed in as D.tape_income) */
    var wreck = tapePerWreck(D), kit = [];
    spoils.bodies.forEach(function (b, bi) {
      var i0 = out.items.length;   /* SMALL TWO (rule 619(h)): which man each piece came off, below */
      if (!b || (D.drop.only_the_dead && !b.dead)) return;
      if (no.some(function (k) { return b[k]; })) return;   /* school.beasts_carry_nothing, school.ghosts_carry_nothing */
      out.from++; kit.push(b);
      var w = b.weapon;
      if (w) {
        var thrown = (D.drop.thrown_classes || []).indexOf(w.cls) >= 0;
        /* __EVERY_WEAPON_DROPS__ (FIGHT SCREEN THREE 11/26, ask row 742, BESTIARY TWO's find: the kids' bolas, the keepers' throwing axes and the
           water people's sling left nothing, 10 fights in 10): SPENT only when the weapon carries a count and it is at none (a sling carries no
           count: 'spent' read it as gone); a bundle with uses left and no wear in weapons.json (durability null) is found on the weapon's roll,
           never read as wrecked (partFound took a null wear as wrecked, tape). Battle Brothers drops a throwing weapon with uses left, and a sling
           like any weapon */
        var spent = thrown && D.drop.weapon.thrown_needs_ammo && w.ammoMax != null && !(w.ammo > 0);   /* a thrown weapon spent is not there: nothing, not tape */
        /* ARMORY 3 (rule 493(c)): a NAMED prize always drops, its roll never taken (Battle Brothers, bb_all/0363_Champions.txt: 'Named
           weapons, armors and helmets always drop, even with zero durability'); the fight's report marks it (w.named) */
        if (!spent) { var f = w.named ? { found: true } : w.durability == null ? rollOnly('weapon', D, rnd) : partFound('weapon', w.durability, w.durability, D, rnd);
          if (f.found) out.items.push({ kind: 'weapon', id: w.id, cond: w.durability, max: w.durability, from: b.name });
          else if (f.wrecked) out.counts.tape += wreck; }
        if (w.gun && w.ammo > 0) out.counts.rounds += w.ammo | 0;   /* counts.rounds: the rounds left in his gun */
      }
      if (b.shield) { var s = partFound('shield', b.shield.durability, b.shield.durability, D, rnd);
        if (s.found) out.items.push({ kind: 'shield', id: b.shield.id, cond: b.shield.durability, max: b.shield.durability, from: b.name });
        else if (s.wrecked) out.counts.tape += wreck; }
      ['body', 'head'].forEach(function (part) {
        var a = b[part]; if (!a) return;
        var g = partFound(part, a.now, a.max, D, rnd);
        if (g.found) out.items.push({ kind: part, id: a.id, cond: g.cond, max: a.max, from: b.name });
        else if (g.wrecked) out.counts.tape += wreck;
      });
      if (b.machine) out.counts.batteries += C.batteries.machine_cell;
      else if (rnd() * 100 < C.batteries.pocket_chance_pct) out.counts.batteries += C.batteries.pocket;
      for (var q = i0; q < out.items.length; q++) out.items[q].who = bi;
    });
    /* THE DEAD CARRY TAPE (RUN FOUR [tape in the loot], rule 271(a), Paolo 10/26: 'there's not enough duct tape to be bought or
       looted in the world... when my armour runs out my run's over'): every man of theirs killed (the same men whose gear is looted;
       a beast or a ghost carries none) had ECONOMY's rolls in his kit (records/target/bb/tape_income.json loot_tape.per_kill, two or
       three, rolled even), so a fight drops tape scaled to the kills; rolled after his gear, so the gear's own dice do not move */
    var K = kitTape(D);
    if (K && K[1] > 0) kit.forEach(function () { var n = K[0] + Math.floor(rnd() * (K[1] - K[0] + 1)); out.counts.tape += n; out.kitTape = (out.kitTape | 0) + n; });
    /* __EVERYBODY_IS_STRAPPED__ (BESTIARY 3 11/27, VAMILY rule 489(a)): the pistol in a dead man's waistband (the fight's sidearmOf) is found
       on the weapon's roll like the weapon in his hand, and the rounds left in it are his rounds; rolled after everything else, so no
       other die moves. A pistol at full wear is never wrecked, so it leaves no tape */
    kit.forEach(function (b) {
      var s = b.sidearm; if (!s) return;
      var f = partFound('weapon', s.durability, s.durability, D, rnd);
      if (f.found) out.items.push({ kind: 'weapon', id: s.id, cond: s.durability, max: s.durability, from: b.name, sidearm: true });
      if (s.ammo > 0) out.counts.rounds += s.ammo | 0;
    });
    /* BESTIARY 4 11/27, VAMILY rule 493(c): 'a prize on him'; Battle Brothers: a champion 'always [has] a named
       item' and it always drops, even broken, bb_all/0363_Champions.txt): a dead champion's weapon, shield and armour are found whatever
       their dice said, whole pieces at the wear they ended at (never tape), and his pockets' batteries (the fight's prize, rolled off the
       band). After every other die, so nobody else's loot moves */
    kit.forEach(function (b) {
      if (!b.champion) return;
      var has = function (kind, id) { return out.items.some(function (it) { return it.kind === kind && it.id === id && it.from === b.name; }); };
      var put = function (kind, id, cond, max) { if (!id || has(kind, id)) return; out.items.push({ kind: kind, id: id, cond: Math.max(1, Math.round(cond || max || 1)), max: max, from: b.name, prize: true }); };
      if (b.weapon) put('weapon', b.weapon.id, b.weapon.durability, b.weapon.durability);
      if (b.shield) put('shield', b.shield.id, b.shield.durability, b.shield.durability);
      ['body', 'head'].forEach(function (part) { var a = b[part]; if (a) put(part, a.id, a.now, a.max); });
      if (b.prize && b.prize.batteries > 0) { out.counts.batteries += b.prize.batteries | 0; out.prizeBatteries = (out.prizeBatteries | 0) + (b.prize.batteries | 0); }
      out.champions = (out.champions || []).concat([b.name]);
    });
    /* __THE_BEAST_GROWS_WITH_YOU__ (WILD ONE 12/13, VAMILY rule 637(c): 'have it like the strongest lion... worth it for real'): a beast carries
       no kit, so it is never in the list above, but the champion of its kind (the fight's beastChamp) carries its prize like any champion:
       its batteries, paid when it is dead. After every other die, so nothing else moves */
    spoils.bodies.forEach(function (b) {
      if (!b || !b.beast || !b.champion || (D.drop.only_the_dead && !b.dead)) return;
      if (b.prize && b.prize.batteries > 0) { out.counts.batteries += b.prize.batteries | 0; out.prizeBatteries = (out.prizeBatteries | 0) + (b.prize.batteries | 0); }
      out.champions = (out.champions || []).concat([b.name]);
    });
    out.wreckTape = out.counts.tape - (out.kitTape | 0) - out.winTape;
    /* __LOOT_NAMED_FOR_WHO_WORE_IT__ (SMALL TWO 12/12, VAMILY rule 619(h)): each piece keeps who it came off (his kind, a champion, a
       boss), read after every die so no roll moves; the spoils screen names it 'a lineman's boots' (engine/bohemia_small_things.js) */
    var byName = {}; kit.forEach(function (b) { if (b && b.name && !byName[b.name]) byName[b.name] = b; });
    out.items.forEach(function (it) { var b = typeof it.who === 'number' ? spoils.bodies[it.who] : byName[it.from]; if (!b) return; if (typeof it.who !== 'number') it.who = spoils.bodies.indexOf(b);
      it.fromKind = b.kind || null; if (b.champion) it.fromChamp = true; if (b.boss) it.fromBoss = true; if (b.beast) it.fromBeast = true; });
    return out;
  }
  /* each man's climb, read the way the crew screen climbs him (engine/bohemia_roster.js grant: his kept XP plus the fight's,
     the wiki's level table); a man the crew screen has never kept starts at his fight level's XP */
  function grew(rows, climb, xpFor, levelOf) {
    climb = climb || {};
    return (rows || []).map(function (r) {
      var c = climb[r.name], lv0 = c && c.level ? c.level : Math.max(1, r.level | 0), xp0 = c && c.xp != null ? c.xp : xpFor(lv0);
      var gained = Math.max(0, r.xpGained | 0), xp1 = xp0 + (r.dead ? 0 : gained), lv1 = r.dead ? lv0 : Math.max(lv0, levelOf(xp1));
      return { name: r.name, main: !!r.main, gained: r.dead ? 0 : gained, xpFrom: xp0, xpTo: xp1, from: lv0, to: lv1, up: lv1 > lv0,
        base: xpFor(lv1), next: xpFor(lv1 + 1), dead: !!r.dead && !r.main, down: !!r.down, days: r.laidUpDays | 0, injury: r.injury || null };
    });
  }
  function take(stash, ground, i, cap) {
    if (!ground[i]) return { ok: false, why: 'gone' };
    if (stash.length >= cap) return { ok: false, why: 'full' };
    stash.push(ground.splice(i, 1)[0]); return { ok: true };
  }
  function takeAll(stash, ground, cap) {
    var took = 0;
    while (ground.length && stash.length < cap) { stash.push(ground.shift()); took++; }
    return { took: took, left: ground.length };
  }
  /* ---------- OPTIMIZE LOOT (rule 244) ----------
     THE PRICE is the shop's (the gate holds the two equal): a piece is worth its price times what is left of it, and a town pays
     the cut of that (Battle Brothers' seventh, TUNING 10/10), moved by the standing (add) and the place's trait (mult), floor 1.
     WHY ONE ORDER IS RIGHT AT EVERY TOWN: a town moves every piece's price by the same cut and the same trait, and the floor is
     never a reversal, so the piece worth more is never paid less anywhere; the swap is the same whichever town is nearest, only
     the batteries it is worth there change. THE SWAP is Battle Brothers' drag done for him: the cheapest piece he did not choose
     goes back on the ground for the most valuable piece left, until nothing left beats the cheapest kept (a tie never swaps). */
  var SELL_CUT = 1 / 7;
  function cond01(it) { return it && it.condMax > 0 ? Math.max(0, Math.min(1, it.cond / it.condMax)) : 1; }
  function worth(it) { return it ? (it.base || it.price || 0) * cond01(it) : 0; }
  /* at.town: the place's own multiplier (rule 503, Battle Brothers' settlement size: a camp 95%, a town 102%, a fortress 110%,
     records/target/bb/stall_prices.json size_mult; BohemiaStallPrices.townMult), the factor the shop's sellBack multiplies in since
     ECONOMY SIX 12/1 (townSellMult). FIXES EIGHT 12/4: this copy never took it, so the two prices parted at every town but a medium
     one with no attached places; one factor, the same everywhere, so the swap's order still holds at every town */
  function sellBack(it, at) {
    at = at || {};
    return Math.max(1, Math.floor(worth(it) * (SELL_CUT + (at.add || 0)) * (at.town != null ? at.town : 1) * (at.mult != null ? at.mult : 1)));
  }
  /* the shop's KEEP (isJunk's other side): a piece he bought or took off his own men is his until he lets it go; a looted one is
     junk until he marks it KEEP; anything worn, held, in a man's bag or a job's never moves */
  function junk(it) { return !!it && (it.keep === false || (it.keep !== true && !!it.looted)); }
  function fixed(it) { return !it || !junk(it) || !!(it.worn || it.held || it.bagged || it.equipped || it.job || it.quest); }
  function optimize(stash, ground, cap, at) {
    var pool = [], keep = 0, sum = function (a) { return a.reduce(function (s, it) { return s + sellBack(it, at); }, 0); };
    stash.forEach(function (it, i) { if (fixed(it)) keep++; else pool.push({ it: it, s: 1, i: i }); });
    ground.forEach(function (it, i) { pool.push({ it: it, s: 0, i: i }); });
    pool.sort(function (a, b) { return worth(b.it) - worth(a.it) || b.s - a.s || a.i - b.i; });
    var room = Math.max(0, cap - keep), stay = pool.slice(0, room), go = pool.slice(room);
    var took = stay.filter(function (p) { return !p.s; }).map(function (p) { return p.it; });
    var left = go.filter(function (p) { return p.s; }).sort(function (a, b) { return a.i - b.i; }).map(function (p) { return p.it; });
    /* nothing he keeps changes its slot: a piece that left gives its slot to the best piece taken; the rest after */
    var inn = took.slice(), out = [];
    stash.forEach(function (it) { if (left.indexOf(it) < 0) out.push(it); else if (inn.length) out.push(inn.shift()); });
    out = out.concat(inn);
    var g = ground.filter(function (it) { return took.indexOf(it) < 0; }).concat(left);
    return { stash: out, ground: g, took: took, left: left, gain: sum(took) - sum(left), before: sum(stash), after: sum(out) };
  }
  var API = { found: found, grew: grew, take: take, takeAll: takeAll, partFound: partFound,
    tapePerWreck: tapePerWreck, kitTape: kitTape, winTape: winTape, SELL_CUT: SELL_CUT, worth: worth, sellBack: sellBack, junk: junk, fixed: fixed, optimize: optimize };
  root.BohemiaSpoils = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : this);
