# THE BANDS KEEP CLEAR (WORLD 23, 12/4/26; BUILD 12/4zzm)

VAMILY rules 502(b), 499(h), 480(b), 495; WORLD 21's NEXT (1): "the roaming parties stepping away from a far stronger company
(Battle Brothers: weak parties flee a strong company on the world map)".

Paolo 11/30 (rule 502): "I'm just getting a bunch of killers, racking them up, getting more and more, and then I'm still facing like
one or two enemies, are you fucking insane?"

## Battle Brothers first (rule 499(h))
- Its roaming parties avoid a stronger party on the world map: the developers, "We have to advance the AI some more to make it avoid
  stronger parties but not under certain circumstances" (bb_all/0626_Developer Posts.txt L528; reference/library/grok/wiki/PAGES_ALL.tar.gz).
- No enemy sees farther than you by day; at night most see less (records/BOHEMIA_FACTIONS_HOW_FAR_A_COMPANY_SEES_ON_BATTLE_BROTHERS_MAP_10_18_26.md).
- "Enemy parties should not be faster than the player on the worldmap"; a small party gets away more easily (Developer Posts; News and
  Dev Blogs).
- Battle Brothers prints no number for how long a fleeing party keeps fleeing. Ours: three steps (about half an hour of his travel)
  after it loses sight of him, draft, TUNING's to move.

## Measured before (the demo, a phone, twelve killers of level 10, day 20, no fog)
- 18 of the valley's 28 roaming bands read under his company's line (BESTIARY 6's line: stands 12.52 men; the bands are 8 to 10).
- A band under the line walked straight at him and through him: closest 0 blocks, three bands of three. It only "scattered" at the
  touch of a chase (BESTIARY 6's contact check). The glass and the touch disagreed: on the map it came at him, at the touch it ran.

## Built (one thing, one place, rule 495(b))
- engine/bohemia_parties.js `shy(parties, him, opts)`: WHERE a band steps. A band that sees him and fears him steps one block farther
  from him each step, straight before slanted, nearest its own way among the outward steps; out of sight it keeps clear
  `opts.after` more steps from where it last saw him, then goes back to its way; cornered at the valley's edge it stands; with no
  company out (him null) every side step is gone. `advance()` honours the side step (`p.flee`) and reads arriving against where the
  band was going, never the side step.
- engine/bohemia_livingmap.js `targetOf`: the living map's settle (nobody stands on anybody) reads the side step too. The map page
  carries the module byte for byte.
- slices/BOHEMIA_CITY_WORLD.html `partiesKeepClear` / `partiesKeepClearStep`, called inside `livingMapSteps` before each step: the
  three reads only the page has: his cell; what a band there can see (`mapSees`, the map's own sight: no farther than his, shorter at
  night, along the streets); whether it fears him (`BohemiaBandStands.weaker`, the same read the chase's scatter makes at the touch).
  A band on a town's ground is inside its walls and does not run. In a fight nobody fears anybody. Caravans never run
  (`roaming.stands.never_runs`, BESTIARY's).
- The plate of a band keeping clear says KEEPING CLEAR OF YOU; the first band that turns in a day says so on the road line; his man
  says it with his face when it is the band he is chasing. Words: records/target/BOHEMIA_THE_BANDS_KEEP_CLEAR.json (draft).
  Number: records/target/bb/party_math.json `roaming.stands.keeps_clear_steps` = 3 (TUNING's table).

## Measured after (gates/the_bands_keep_clear_gate.js, 10/0)
- Twelve killers: three of the valley's bands set walking at him down 13 blocks of open ground: each turned before it reached him
  (closest 5, 5, 4 blocks), plate KEEPING CLEAR OF YOU, the road line "Mob patrol: they have seen you. They keep their distance."
- Planted (the step count out of the table): the same bands walk to him (closest 0, 0, 0).
- A caravan walks on (closest 0, 0). The recruits the demo starts with frighten nobody (line 1.62 men; closest 0, 0, 0; none turned).
- The band he chases: his man says "They clocked us. Nobody that size wants a piece of this crew." with his face.
- Picture (the VOTE card): tools/bohemia_world_twenty_three_the_bands_keep_clear_picture.js, records/target/WORLD_TWENTY_THREE_THE_BANDS_KEEP_CLEAR.webp:
  the same Anarchists patrol (9 men), the same 50 minutes: before, it walks up to twelve killers and past them (1 block off); now it
  turns away and is 8 blocks off, its plate KEEPING CLEAR OF YOU.

## What it does not do (stated)
- It does not change who comes FOR him (the road crews, the hunters: BESTIARY 6's `comes` line) or the scatter at the touch.
- Fog on, the band sees him as he sees it: along the streets and one block round. So in the city a band mostly turns when it comes
  into his sight; that is the point (no enemy sees farther than you).
- Battle Brothers' stronger parties CHASE a weaker company; ours already has the hunters (HUNT) for that.

[bb Battle Brothers' weaker parties avoid a stronger one on the world map and none sees farther than you by day: ours turns the band
 that sees a company too big for it, and the plate says so]
[analog horror: a band at the edge of his sight stops, looks, and walks back into the dark it came from; no music cue, no pop-up]
