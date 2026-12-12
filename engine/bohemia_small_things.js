/* ============================================================================
   THE SMALL THINGS (SMALL TWO, 12/12/26; VAMILY rule 619 (h) to (n)).
   Paolo: 'the most token efficient friendly things that don't require a lot but would drastically improve the game... I don't need
   overhauls... simple but I want it to feel so good: economic apocalypse, realistic and morbid.' Rule 526: MORBID REALISTIC, never gore,
   never a lecture. Every word here is an attempt (draft:true, the 8/11 rule): his to rewrite, one file, a modder's to edit.
   NPCs may say a word of Spanglish from the declared lexicon (engine/bohemia_people.js ES_LEX); the player never does; a line that
   carries what he needs to know (food, pay, terms) stays plain English (the language gate's hard rule).

   ONE FILE, FOUR SMALL JOBS, NO SCREEN OF ITS OWN:
     (h) owner(f, faction)  ->  "a lineman's", "a dead courier's", "El Tuerto's"     gear off a body, named for who wore it
         lootName(name, owner) -> "a lineman's work boots"                           (slices/BOHEMIA_SPOILS_SCREEN.html itemFor)
     (j) why(r)             ->  "My kid needs insulin."                              a recruit's one line of why (the hire hall)
     (k) fine(o)            ->  "Pays 300. Paid when you get back. No burial."        a job card's terms, only what is true
     (i) morning(m)         ->  "Four days of food. Rafa's limping. We're 200 short for payday."   the best man's dawn text
   No dice: every pick is a hash of what it names, so the fight's own rolls never move and the same man says the same thing twice.
   ============================================================================ */
(function (root) {
  'use strict';
  var DRAFT = true;

  function hash(s) { s = String(s == null ? '' : s); var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function pick(list, key) { return list && list.length ? list[hash(key) % list.length] : ''; }
  function art(w) { return /^[aeiou]/i.test(w) && !/^(u[nsr]i|eu|one)/i.test(w) ? 'an ' : 'a '; }
  function title(s) { return String(s || '').toLowerCase().replace(/(^|[\s'-])([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }); }

  /* ---------- (h) WHO WORE IT ----------
     What they were before the dollar died, by the band that killed for it now (records/target/bb/bohemia_enemies.json factions).
     Never their board name: 'a house shield's' reads like a part. A champion or a boss keeps his own name. A beast wears nothing. */
  var WAS = {
    house: ['pit boss', 'valet', 'card dealer', 'bouncer', 'cage cashier'],
    watch: ['mailman', 'school janitor', 'bus driver', 'lineman', 'crossing guard'],
    keepers: ['ranch hand', 'trucker', 'well digger', 'roofer'],
    water: ['pool cleaner', 'ditch rider', 'lineman', 'meter reader'],
    kids: ['kid'],
    heavies: ['bouncer', 'mover', 'bodybuilder'],
    flock: ['deacon', 'choir singer', 'night nurse'],
    hired: ['courier', 'security guard', 'repo man', 'process server'],
    takers: ['butcher', 'tow driver', 'meat cutter'],
    casino: ['card dealer', 'doorman', 'cage cashier', 'cocktail waiter'],
    old_order: ['cop', 'deputy', 'parole officer'],
    machines: ['lineman', 'meter reader'],
    _: ['courier', 'lineman', 'line cook', 'roofer', 'cab driver', 'card dealer', 'pool cleaner']
  };
  var NO_DEAD = { kid: 1 };   /* a child's jacket is enough said; never 'a dead kid's' */
  var DEAD_ONE_IN = 3;         /* one in three is 'a dead courier's' (the felt number, in the tuning table: small.loot_dead_one_in) */
  function factionOf(kind, faction) {
    if (faction && WAS[faction]) return faction;
    var k = String(kind || '');
    if (/^house_/.test(k)) return 'house'; if (/^watch_/.test(k)) return 'watch'; if (/^keeper_/.test(k)) return 'keepers';
    if (/^water_/.test(k)) return 'water'; if (/^kids_/.test(k)) return 'kids'; if (/^heavy_/.test(k)) return 'heavies';
    if (/^flock_/.test(k)) return 'flock'; if (/^hired_/.test(k)) return 'hired'; if (/^(taker_|head_taker)/.test(k)) return 'takers';
    if (/^(casino_|drone_)/.test(k)) return 'casino'; if (/^oo_/.test(k)) return 'old_order'; if (/^machine_/.test(k)) return 'machines';
    return '_';
  }
  /* f: the loot row (engine/bohemia_spoils.js found(): {from, who (the man's index), fromKind, fromChamp, fromBoss, id, kind}); faction: the fight's band */
  function owner(f, faction) {
    if (!f || !f.from || f.fromBeast) return '';
    if (f.fromChamp || f.fromBoss) return title(f.from) + '’s';
    var fa = factionOf(f.fromKind, faction), key = [f.from, f.fromKind, f.who == null ? f.id + '|' + f.kind : 'man' + f.who].join('|');   /* one man, one past: his hat and his vest agree */
    var was = pick(WAS[fa] || WAS._, key);
    var dead = !NO_DEAD[was] && hash(key + ':dead') % DEAD_ONE_IN === 0;
    var w = (dead ? 'dead ' : '') + was;
    return art(w) + w + '’s';
  }
  function bare(name) { return String(name || '').replace(/^(a|an|the) /i, ''); }
  function lootName(name, own) { if (!own || !name) return name; return own + ' ' + bare(name); }
  /* a name this file made, read back (the shops' and the gates' way to know a looted piece) */
  function isWorn(name) { return /’s /.test(String(name || '')); }

  /* ---------- (j) WHY THEY NEED THE JOB ----------
     One line, said like a person, drawn from his trade (the hall's six, engine/bohemia_goodbros.js CANDIDATES); a trade without
     its own lines draws from the common ones. Never a sob story longer than a breath. */
  var WHY = {
    farmhand: ['The well went salt. My girls still eat.', 'Bank took the farm. I kept the hoe.', 'Nothing grows. I still get hungry.'],
    messenger: ['My kid needs insulin.', 'Nobody pays a runner any more.', 'My mother’s oxygen runs on batteries.'],
    butcher: ['The shop’s empty. The hooks aren’t.', 'Three kids, one stove, no meat.', 'I cut meat for thirty years. There’s no meat.'],
    brawler: ['I owe the wrong people.', 'Fighting pays better than begging. Barely.', 'My brother’s in a cage. I’m buying him out.'],
    thief: ['Every market in the valley knows my face.', 'I’m done robbing people who have nothing.', 'Bank took the house. I took it back. It didn’t last.'],
    militia: ['The block I watched is gone.', 'Our captain sold us for a case of cells.', 'My wife’s under the old school. I need to leave.'],
    _: ['Bank took the house.', 'My kid needs insulin.', 'I haven’t eaten since the rain.', 'Rent’s still due. There’s no rent any more. Still due.', 'I just need somewhere with walls.', 'My daughter’s sick, mano. Medicine costs.']
  };
  function why(r) {
    if (!r) return '';
    var id = r.backgroundId || r.background || '_', key = (r.name || '') + '|' + (r.id || '') + '|' + id;
    return pick(WHY[id] || WHY._, key);
  }

  /* ---------- (k) THE FINE PRINT ----------
     A real deal in a few words, and only what is TRUE in this build (the job-tells-the-truth gate's line): the pay the card pays,
     when it pays (comesBack(): paid when you get back, or paid out there), and one term by its danger. No advance exists in the live
     game, so no card ever says 'half up front'. A term is a thing nobody gives you (no burial, no medicine, no pay for turning back). */
  var TERMS = {
    hi: ['No burial.', 'Nobody comes looking.', 'No burial. No questions.'],
    mid: ['Bring your own medicine.', 'No burial.', 'Your wounded are yours.'],
    lo: ['No questions.', 'Nothing if you turn back.', 'Cash on the barrel.']
  };
  /* o: the offer; pay: the pay the card shows; back: true = paid when you get back; skulls: its danger (0 to 5) */
  function fine(o, pay, back, skulls) {
    if (!o) return '';
    var s = skulls == null ? (o.skulls | 0) : skulls | 0, tier = s >= 3 ? 'hi' : s === 2 ? 'mid' : 'lo';
    var p = Math.max(0, Math.round(+pay || +o.pay || 0));
    var out = [];
    if (p > 0) out.push('Pays ' + p + '.');
    out.push(back ? 'Paid when you get back.' : 'Paid out there.');
    out.push(pick(TERMS[tier], (o.id || o.title || '') + '|' + tier));
    return out.join(' ');
  }

  /* ---------- (i) THE MORNING REPORT ----------
     m: {food: days of food (a whole number), hurt: [{name, mark}], short: batteries short of the next payday (0 = covered), who: the
         man saying it (his own wound is 'I'm limping.'),
         tight: true when the purse covers the next payday and little more}. Three short sentences at most, the worst first never;
     always in the same order he learns to read: the food, the hurt, the money. */
  var NUM = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
  /* the wound's mark (records/target/bb/condition.json, injuries.json ids), read by what it hurts: the first word that fits */
  /* each pair: said of another man, said by the man himself (his best man may be the one hurt) */
  var MARK = [[/knee|foot|leg|ankle|hip/, '\u2019s limping.', 'I\u2019m limping.'], [/elbow|arm|shoulder|wrist/, '\u2019s arm is in a sling.', 'My arm\u2019s in a sling.'],
    [/finger|hand/, '\u2019s hand is wrapped.', 'My hand\u2019s wrapped.'], [/lung|rib|chest/, ' can\u2019t breathe deep.', 'I can\u2019t breathe deep.'],
    [/eye/, '\u2019s patched over one eye.', 'I\u2019m down an eye.'], [/ear|nose|cut|face|scalp/, '\u2019s bleeding through the wrap.', 'I\u2019m bleeding through the wrap.'],
    [/brain|concuss|head|skull/, '\u2019s seeing double.', 'I\u2019m seeing double.'], [/heart/, '\u2019s chest won\u2019t settle.', 'My chest won\u2019t settle.'],
    [/trauma|nerve|shake/, ' won\u2019t talk.', 'I\u2019m not right.'], [/./, '\u2019s hurt bad.', 'I\u2019m hurt bad.']];
  function rowOf(mark) { var mk = String(mark || 'x').toLowerCase(); for (var i = 0; i < MARK.length; i++) if (MARK[i][0].test(mk)) return MARK[i]; return MARK[MARK.length - 1]; }
  function tailOf(mark) { return rowOf(mark)[1]; }
  function first(name) { var n = String(name || '').trim().split(/\s+/)[0] || ''; return n ? n.charAt(0).toUpperCase() + n.slice(1).toLowerCase() : ''; }
  function morning(m) {
    if (!m) return '';
    var out = [], d = Math.max(0, Math.floor(+m.food || 0));
    out.push(d === 0 ? 'No food left.' : d === 1 ? 'One day of food.' : (d < NUM.length ? NUM[d] : String(d)) + ' days of food.');
    var h = (m.hurt || []).filter(function (x) { return x && x.name && String(x.name).toUpperCase() !== 'YOU'; });   /* his best man talks about the men, never to him about himself */
    var me = m.who ? String(m.who).toUpperCase() : null, self = function (x) { return !!me && String(x.name).toUpperCase() === me; };
    h.sort(function (a, b) { return self(a) - self(b); });   /* the other man first, then 'I' */
    if (h.length === 1) out.push(self(h[0]) ? rowOf(h[0].mark)[2] : first(h[0].name) + tailOf(h[0].mark));
    else if (h.length === 2) out.push(first(h[0].name) + ' and ' + (self(h[1]) ? 'I' : first(h[1].name)) + ' are hurt.');
    else if (h.length > 2) out.push((h.length < NUM.length ? NUM[h.length] : String(h.length)) + ' of us are hurt.');
    var sh = Math.max(0, Math.round(+m.short || 0));
    if (sh > 0) out.push('We’re ' + sh + ' short for payday.');
    else if (m.tight) out.push('Payday’s covered. Barely.');
    return out.join(' ');
  }

  var API = { draft: DRAFT, owner: owner, lootName: lootName, isWorn: isWorn, why: why, fine: fine, morning: morning,
    WAS: WAS, WHY: WHY, TERMS: TERMS, tailOf: tailOf, DEAD_ONE_IN: DEAD_ONE_IN, hash: hash };
  root.BohemiaSmallThings = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : this);
