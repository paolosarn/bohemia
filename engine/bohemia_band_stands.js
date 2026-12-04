/* THE BAND THAT STANDS (BESTIARY 6 12/1/26, VAMILY rules 502(b)(f), 495(b); Paolo 11/30: 'It seems like you don't give a fuck about
   my company's power level every time... I'm just getting a bunch of killers, racking them up, getting more and more, and then I'm
   still facing like one or two enemies, are you fucking insane?').

   ONE MODULE, ONE LINE. The map's party math (slices/BOHEMIA_CITY_WORLD.html partyMath) asks here how his company reads, and every
   door into a fight that sizes a roaming band asks here whether that band stands against him.

   MEASURED FROM HIS SEAT BEFORE (tools/bohemia_bestiary_six_from_his_seat.js; the demo, his company swapped for killers made the crew
   screen's own way, forty fights fought; records/BOHEMIA_BESTIARY_SIX_EVERY_FIGHT_MATCHES_HIS_COMPANY_12_1_26.md): twelve killers of
   level 10 met a patrol he ran down as one ground sloth, a crazed man came at them as two, and a crew that never met a bear met one
   or two animals in 19 road crews of 40: the road's band is days and distance and 0.01 a point of him (Battle Brothers' 'slightly'),
   and every door fed it to him as it came.

   BATTLE BROTHERS FIRST (rule 499(h)): a roaming band scales 'mostly with distance to civilization and time... slightly with player
   strength' (bb_all/0828_Game Mechanics.txt), AND it is not fed to a strong company: its AI avoids stronger parties ('running mindless
   into a fight you will die in is quite counter-intuitive... make it avoid stronger parties', bb_all/0626_Developer Posts.txt L528),
   the map's 'weaker' and 'stronger' are read against the player's own strength (1415_News and Dev Blogs.txt L3048), and a small party
   is the faster one (L2955; 0626 L3438). The strength of a roaming band has 'a significant random factor' (0626 L5399).

   SO ONE LINE, read off his company the contract's way: his strength (10 + 2 a level over the 12 strongest, his kit), a few strong men
   read nearer the company of job_bb.grows.like_men they fight like (the arena's 12 / roster: 'you cannot get around scaling... by
   maintaining a small roster', bb_all/0131_Arena.txt), weighed by Battle Brothers' 0.94 x (strength / 100)^0.89 with no floor (a
   weighing, not a contract's size).
     STANDS: the men Battle Brothers' smallest contract would size for him (job_bb.base_men at roaming.stands.from_skulls). A band
             under it is the 'weaker' party.
     COMES:  a band that comes for him (the road crew that stops him, the crew hunting him, the crew at his gate) is one that thinks it
             can take him: at STANDS or above, up to the men of to_skulls, by its own die (keyed on the door, so the plate, the card
             and the board agree).
     WEAKER: a band he goes after that is under STANDS scatters (the map's chase door); a lone man under it never comes (the hunt
             door); an agenda in roaming.stands.never_runs (a caravan's carts) cannot outrun a company and always stands.
   A company of recruits reads a line under two men, so the first hour is the same. Numbers: records/target/bb/party_math.json
   (job_bb, roaming.stands), TUNING's to move. Pure: no page state, every input handed in. */
(function (root) {
  'use strict';
  /* his company as Battle Brothers reads it for sizing: str (the map's roster strength) and, when the job_bb.grows ramp applies, the
     same men read nearer like_men of them. company: { strength, counted } as the roster's own read (slices/bohemia_job_kinds.js) */
  function read(str, jobBB, company) {
    var G = jobBB && jobBB.grows, out = { strC: str, t: 0 };
    if (G && G.small && company && company.counted > 0 && company.counted < G.like_men && Math.abs(company.strength - str) < 0.5) {
      var sm = G.small; out.t = Math.max(0, Math.min(1, (str / company.counted - sm.from_per_man) / (sm.full_per_man - sm.from_per_man)));
      out.strC = str * Math.pow(G.like_men / company.counted, sm.exp * out.t);
    }
    return out;
  }
  /* o: { str, jobBB, roaming, company, mult, key, day } -> { stands, comes, weigh, strC } */
  function line(o) {
    var B = o.jobBB || {}, S = (o.roaming && o.roaming.stands) || {}, men = B.base_men || {}, R = read(o.str, B, o.company);
    var w = Math.min(B.mult_max || 5, (B.k || 0.94) * Math.pow(Math.max(0, R.strC) / 100, B.exp || 0.89)), m = o.mult || 1;
    var lo = (+men[String(S.from_skulls)] || 0) * w * m, hi = Math.max(lo, (+men[String(S.to_skulls)] || 0) * w * m);   /* no line in the data, no line: never a number of ours */
    var u = 0.5; if (o.key != null) { var h = 2166136261, k = 'stands:' + o.key + ':' + (o.day | 0);   /* the band's own die (FNV-1a), off the door's key and the day */
      for (var i = 0; i < k.length; i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 16777619); } u = (h >>> 0) / 4294967296; }
    return { stands: lo, comes: lo + (hi - lo) * u, weigh: w, strC: R.strC };
  }
  /* a band of n men against the line its party carries (pm.line), Battle Brothers' 'weaker' party */
  function weaker(n, pm, agenda, roaming) {
    var S = (roaming && roaming.stands) || {};
    if (agenda && (S.never_runs || []).indexOf(agenda) >= 0) return false;
    return !!(pm && pm.line && (n | 0) < pm.line.stands);
  }
  /* THE MOST FOLLOWS HIS COMPANY (BESTIARY 6 12/1 second round, the coordinator's routine 'his company's weight, the band's ceiling and
     its rungs', rule 502; Battle Brothers: 'The maximum number and type of enemies is limited by the spawn list used', bb_all/0827_Game
     Guide.txt L238, and its late lists run to 'a plethora', 14 and more, bb_all/0828). MEASURED (the live fight, both sides on AUTO,
     records/BOHEMIA_BESTIARY_SIX_EVERY_FIGHT_MATCHES_HIS_COMPANY_12_1_26.md s7): twelve killers of level 10 beat thirteen marauders 100 in
     100 with one man down, and lose to twenty-four; bodies, not rungs, are what a big company feels. So a band's most is the base (13)
     until his company is big enough to need more: his men x M.per_man, never past M.cap (what a phone's board carries, PLUMBER's to
     measure). M: party_math.json most. counted: the men his strength counted. */
  function most(base, counted, M) {
    if (!M || !(M.per_man > 0) || !(counted > 0)) return base;
    return Math.max(base, Math.min(M.cap || base, Math.round(counted * M.per_man)));
  }
  /* THE DRESS READS HIS MEN, AND THE FLOOR'S MEN ARE THE FLOOR'S KINDS (BESTIARY 8 12/4, ask row 864, VAMILY rules 500(c), 491(b),
     499(h); EYES 4: 'after one lost road card the five-man company is ONE man for a month and loses 4 fights in a row'). The strength a
     job's dress is read at (the map's partyMath hands it to partyDressDay), here once (rule 495(b): it was the page's own line beside
     read()). TWO PARTS:
       THE RAMP (BESTIARY 4, rule 491(a)): a few strong men are dressed for a company of like_men men like theirs (his strength a
       counted man), on read()'s ramp t: five killers meet killers.
       THE FLOOR (Battle Brothers first): a contract is ONE budget, base x max(0.75, 0.94 x (strength / 100)^0.89), and its band is
       bought from the spawn list with it (bb_all/0828_Game Mechanics.txt: 'roster strength has a very significant impact on enemy troop
       size and composition'; bb_all/0131_Arena.txt: 'a min and max scaling from 0.75 to 5'). Ours splits the budget into the count
       (base_men x the multiplier) and the dress. Where the floor holds the count up (the multiplier his strength asks is under
       mult_min), Battle Brothers spends the floor on its cheapest band; ours bought the floor's men at his men's quality, so a man left
       alone met three killers dressed for day 67 on day 40 (35 in 100 won at his full blood) and every job, his own men's rescue
       included, was that. NOW the floor's share comes off the dress the way the top's over rides as better men (rule 491(a), the
       fight's growUp): the dress is read at the ramped strength x (asked / mult_min). A company the floor does not hold (three men of
       level 8 and up, every company of five) is dressed as before.
     company: { strength, counted } as read() takes it. Returns the strength partyDressDay reads. */
  function dress(str, jobBB, company) {
    var B = jobBB || {}, G = B.grows, R = read(str, B, company), s = str;
    if (G && G.small && company && company.counted > 0 && company.counted < G.like_men && Math.abs(company.strength - str) < 0.5) s = str * Math.pow(G.like_men / company.counted, R.t);
    var asked = (B.k || 0.94) * Math.pow(Math.max(0, R.strC) / 100, B.exp || 0.89), lo = +B.mult_min || 0;
    if (lo > 0 && asked < lo) s *= asked / lo;
    return s;
  }
  root.BohemiaBandStands = { read: read, line: line, weaker: weaker, most: most, dress: dress };
})(typeof window !== 'undefined' ? window : this);
