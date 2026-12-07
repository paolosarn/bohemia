# CHARACTER (05) -- the lane's own handoff block (newest first)

HAIR FOUR (the CHARACTER lane's hair; the coordinator's VAMILY 12/7, rules 595 and 596, ask rows 1034-1036; rules 30, 556, 565, 580): 12/7 LATEST -- *** SHIPPED BUILD 12/7n THE FAUXHAWK WOLF CUT (465a68bdb, da0fa257d; rule 595) AND BUILD 12/7o HER CUTS: THE EMO SIDE PART AND THREE MORE (b5fc5535c; rule 596: EMO SIDE PART, SIDE SWOOP, SCENE CHOP, STRAIGHT CURTAIN): at the barber's mirror and NEW GAME's chair, the first five tiles after his own; five VOTE cards, the takes on each. *** ***
TAB: RUN (any town's barber: Sit in the chair, The mirror, HAIR: the new cuts stand first after his own; or NEW GAME's chair: HAIR).
VOTE: one card a cut, its takes as the options (character-hair-four-<cut>-12-7), the first take worn meanwhile.
Research first (rule 556): records/BOHEMIA_CHARACTER_HAIR_FOUR_RESEARCH_12_7_26.md (1b2d4bacf, before any build). Ship record:
records/BOHEMIA_CHARACTER_HAIR_FOUR_THE_FAUXHAWK_WOLF_CUT_AND_HER_CUTS_12_7_26.md (s1 the cuts, s2 the looking, s3 the kit, s4 the VOTE, s5 the graveyard, s6 NOT DONE).
WHAT: tools/bohemia_character_hair_four.py: FAUXHAWK WOLF CUT (takes A peak, B low ridge, C shag), EMO SIDE PART (A shoulders, B past),
SIDE SWOOP, SCENE CHOP, STRAIGHT CURTAIN (A and B each); one new hand, blade() (a lock told which way its thin side faces: the
fauxhawk's fins thin across the head; the bangs lie flat on the head and face). Hooked into the barber (HAIR4 build arg), the book
(38 cuts in the roll), the kit: tools/bohemia_character_the_kit.py `hair` (stills+face for cuts and takes, then fight and idle),
`layers <run> <layer> <clips>` (one job of a split render: one cut's clips over several cores), `verify` (a cut already in the kit
re-rendered by the chain must land on the kit's pixels: SHAG 1.000 x7, 0.998, shift 0,0), `pack-hair [tags]` (only a WHOLE cut goes
in; grows the face box up when a cut stands over it and moves every face cell already there down by the same: nothing moves on
screen), `pack-takes <copy>` (the takes into a COPY of the kit for the cards only). Cards: tools/bohemia_character_hair_four_card.js
(the game's compositor on the made man), tools/bohemia_character_hair_four_register.py, tools/bohemia_character_hair_four_photos.js
(the real alpha: a town, the barber, the chair, The mirror, HAIR, one tap; phone 390x844).
NUMBERS: each of the five in the kit 440 body frames + 7 face, none missing; the shelf 7.60 -> 8.66 MB; THE MAN IS PARTS P6 re-read as CHARACTER ELEVEN named it: one made man under 2 MB measured on the HEAVIEST man (was one light man), the whole shelf under 10 MB (was 8). The HAIR row: own, the five, the 33. 41 tiles fit a phone. 4 of 440 frames lose 1-4 px of the ridge tip over the body box; the fight's YOU cell is lower, so nothing to gain.
PROOF: pictures from the real alpha on a phone, records/target/character/hair_four/IN_THE_GAME_fauxhawk_wolf_cut.webp; the card sheets HAIR_FOUR_<cut>.webp (+ _TWIN).
NOT DONE, MEASURED: the valley's people wear none yet (record s6): a rolled person is four surfaces from four render chains (RUN TWO's
street and walk, ANIMATION's idles, COMBAT's fight sheets), none of their raw renders in the repo; about 25 minutes of four cores a
person here. NEXT: a re-cut tool in HAIR 3's recut shape (her cuts on the four women first, the fauxhawk on the young of the
Colorful, Anarchists, Volunteers and Blues), then RUN TWO batch, ANIMATION people, RUN TWO fight-batch, the packs and the index.
TRAPS: the takes NEVER go into slices/man_kit (pack-takes writes a copy under records/character/kit_renders, gitignored); a layers-only
run writes no rig.json, so prove the frame with `verify`; `--help` on tools/bohemia_run2_first_picture.py RUNS it and rewrites the
registry's firstAt lines (git checkout the registry after); render one heavy layer per worker (two on one worker ran 10x slower
with eight processes on four cores); SIGSTOP/SIGCONT pauses a render without losing it.
SETUP: python3.11 -m venv <scratch>/v && <scratch>/v/bin/pip install bpy==4.2.0 numpy pillow; BOHEMIA_BPY=<scratch>/v/bin/python.
NEVER send_later or anything that waits on a tap (461(c)); gates in the foreground with a timeout.
[bb Battle Brothers' barber changes a brother's head from fixed lists; ours puts the new cut on the man you made, turning in the mirror, before the road.]
[analog horror: the ridge is held with candle wax and spit because the gel ran out with the dollar; the bang over one eye hides the eye that does not open right any more.]

CHARACTER ELEVEN (character-eleven-01gkdyur, the coordinator's VAMILY 12/6, the successor of CHARACTER TEN; rules 480, 482, 495, 499(h), 510-512, 518, 542, 552, 556): 12/6 (bn) LATEST -- *** SHIPPED BUILD 12/6zzq THE CLOTHES ARE PARTS (5e5958fa0; rule 518(a)(c)(e)): CLOTHES first in the chair, five outfits on the man he makes, UNDO, and the three marks TEN could not keep. ***
AND BUILD 12/6zzz HIS FIGURE ON THE CREW SCREEN (81e2e826d): played on the real demo after the ship, the crew screen showed an empty box where the made
man stands (it asked has('main') a second before his sheets were composed and never asked again); fixed in this lane's hooks (rig_bodies, crew_faces:
he is here once on the record, his picture handed over the moment it is made). Record s5b. VOTE character11-his-figure-on-the-crew-screen-12-6.
TAB: RUN (NEW GAME, pick an origin: the barber's chair opens on CLOTHES; any town's barber: sit, then The mirror). VOTE character11-the-clothes-are-parts-12-6 (sha named, 781369163).
Research first (rule 556): records/BOHEMIA_CHARACTER_ELEVEN_THE_MAKER_PLAYERS_LOVE_RESEARCH_12_6_26.md (b27affcda, before the build). Ship record:
records/BOHEMIA_CHARACTER_ELEVEN_THE_CLOTHES_ARE_PARTS_12_6_26.md (s2 the clothes, s3 the marks, s4 the chair, s5 proof, s6 NOT DONE measured).
WHAT: (1) THE RAIL, a data file: records/target/character/BOHEMIA_THE_MAKERS_RAIL.json (LEATHER JACKET his own = the kit's base; LONG COAT, WORK SHIRT,
BONE TEE, TANK TOP). tools/bohemia_character_the_kit.py `outfits` builds each on HIS body (PORTRAIT's crew_body, a crew entry in memory, dials 0),
the barber's head with a buzz, COMBAT's + ANIMATION's poses, merges YOU's own posed base beside it as kit_frame__ (the master rig reads the frame off
it and his own hair, then drops it) and renders base + skin + buzz masks, fight run then idle run, one outfit a worker (18 min for four on 4 cores).
`pack-more` packs them into the kit's OWN boxes and frames (refuses a run not at res 210, ground 105, 154.02) as base_<id>.webp + _face, and rail.webp
(every outfit's front still for the maker's tiles); NO re-pack of the parts (their raw renders are gone with the box). (2) THE MARKS: the merge keeps
a part drawn on the base's own pieces (DRAWN_ON head and eyes) by its own material kinds (KEEP_KINDS: scar, stubble, bruise, milk) and by the faces it
MOVED (_moved: a nearest-surface test against the base's head, not an index: the two heads do not share an order); the render hides only the base
piece a part brings a copy of. `marks 1 <layers> <tag>` renders them; LAYER_TINT clouded_eye 'none'. (3) engine/bohemia_man_kit.js baseOf(parts),
still(parts), rows().outfit, tint 'none'; engine/bohemia_main_man.js CLOTHES tab first (tiles = HIM whole, one line, whole pixels; up to 168 px on a
laptop), UNDO (history, dimmed when empty), dice dresses him, the line in whole words ('NO BEARD', 'NO MARK', 'HIS OWN CUT', '... SKIN', '... HAIR'),
the barber's line whole English (rule 552).
NUMBERS: the kit 5.56 -> 7.57 MB (its gate's budget 8); one made man 0.65 MB; the site 817 -> 820 MB (cap 900).
PROOF on the pushed tree: THE MAN IS PARTS 18/0 (P8 clothes, P9 marks new), THE MAKER PLAYERS LOVE 18/0 (new gate: phone 390x844 touch + laptop
1366x768: clothes first, one tap dresses, UNDO + plant, fits the glass + plant, plain words, the marks), THE BARBER'S DOOR 8/0 (re-aimed), MAKE YOUR
MAIN GUY 13/2 (M2 re-aimed and dressed; M4 truck crew screen and M3 computer 'named:false' are MAIN'S OWN, measured the same on clean main:
the crew screen is UI TEN's this round), TRENCHCOAT 12/0, VOTE TAB 66/0, CHARACTER IN THE VOTE TAB 9/0, DEMO BUILD 25/0, PAGES PUBLISH 31/0.
NOT MINE, NAMED: EYES' THE FOURTEEN EYES FOUND leg F528 reads the old chair's '.strip' rows (gone since CHARACTER TEN; red on main before this round).
NEXT (in order): (1) FACE SHAPES for the face he talks with: all 20 of the book's shapes move the hairline AND the jawline (measured, record s6), so a
shape needs its own face-frame layers (7 a layer, ~400 renders, ~3 min a shape on 4 cores, ~1 MB a shape) and the kit must load only the shape he
wears (as an outfit does) before 20 fit the 8 MB budget; the body keeps his own head (a shape is ~1 px at 112). (2) BODY BUILDS: the shoulders dial
moves his arm skin ~3 cm (1.8 px) off the bones the fight's guns are drawn at; belly and hips keep the hands but double the outfits: guns per build,
or a build its own look. (3) HIM AT THE ROAD'S SIZE beside the mirror: measure the size the real fight draws a man first (its s scales with the
board), never guess. (4) More outfits on the rail (the book's 80 tops and 74 coats through BASE_ONE/OUTER_ONE on his body, or more crew specs): one
`outfits 4 <id>` + `pack-more` each, ~0.5 MB each: the kit's 8 MB budget holds about one more, so the kit must load per-outfit only (it does) and the
budget in P6 re-read as 'what one made man loads' before the rail grows past six.
TRAPS NEW: lanes take build letters within seconds: restamp on the newest main and push at once (scratchpad restamp.sh did: reset the four stamp
files, rebase, ship.py, the demo cut, amend), then re-run the gates on the pushed tree. A comment in engine/ that names a folder ending in '/' makes the
publish list publish the whole folder (mine named records/target/character/ and the list grew 4,195 files, 97 MB): PAGES PUBLISH caught it.
The marks and outfits need the parts built locally first: `build 4` (2.3 min, every part) then `outfits 4` and `marks 1`.
SETUP: python3.11 -m venv /tmp/v && /tmp/v/bin/pip install bpy==4.2.0 numpy pillow (5 minutes).
NEVER send_later or anything that waits on a tap (461(c)); gates in the foreground with a timeout.
[bb Battle Brothers' brother is his gear: the paper doll and the sprite change the moment a coat goes on. Ours puts the coat on the man you made, in the chair, before the road.]
[analog horror: the rail behind the barber's chair holds what the last men left; the tee still has another man's creases in it.]

CHARACTER TEN (character-ten-01gkdyuv, the coordinator's VAMILY 12/6, the successor of CHARACTER 9; rules 480, 482, 495, 499(h), 263, 510-512, 518, 526): 12/6 (bm) LATEST -- *** SHIPPED BUILD 12/6zm THE MAN IS PARTS (rule 518 (a)(b)(c)(d)(e)): the chair is a maker now, not a picker of strangers. AND 12/6zu YOUR MAN BREATHES (the idle on every part). ***
TAB: RUN (NEW GAME, pick an origin: the barber's chair; any town's barber: sit, then The mirror). VOTE character10-the-man-is-parts-12-6.
Record: records/BOHEMIA_CHARACTER_TEN_THE_MAN_IS_PARTS_12_6_26.md (s2 the kit, s3 the tint, s4 the hooks, s5 the chair, s7 NOT DONE).
WHAT: tools/bohemia_character_the_kit.py builds YOU's own body (PORTRAIT's crew YOU) and, through the barber's own build() pointed at YOU in memory,
every part on his skull (his own hair, 33 cuts, 11 beards, 5 marks); poses the small base once (COMBAT's fight poses, ANIMATION's IdleBare: bones
only); renders through DIRECTION's master rig patched in memory: ONE RENDER CALL, EVERY LAYER (the base, a SKIN mask, a BUZZ mask, each part alone
with the base a holdout), YOU's framing (base + his own hair: the pack's REGISTER 0.9997 at shift 0,0, so YOU's gun sheet fits), THE HEAD HOLDS AS
ONE; packs slices/man_kit (2.8 MB, 64-colour lossless). engine/bohemia_man_kit.js lays and tints the parts in the game (linear-light multiply,
the guide's surfaces are diffuse only): the made man is the look 'main' (bohemia.main.v1 {look:'main', name, parts}), composed per page in small
slices (rule 480) into YOU's fight sheet format, the idles', the stills', the map's and his talking face; one-line hooks in crew_faces, idles,
rig_bodies, bohemia_sheets, the fight (look table, packed loader, face cell), the town (rigIndex, both index loads) and the map (mapYouSet).
engine/bohemia_main_man.js rewritten: the mirror (his own body breathing, turning by itself once, drag/tap/arrows), five tabs SKIN HAIR COLOUR
BEARD MARK, every tile HIS face in his colours, one tap puts it on, THE DICE, NAME + GO; the barber's 'The mirror' opens the same screen (DONE).
THEN BUILD 12/6zu YOUR MAN BREATHES: the idle pass (ANIMATION's 29 poses x 8 on every part, records/character/kit_renders/idle, 81 min) packed with the
fight pass (kit 5.5 MB, one made man 0.65 MB); the mirror, the crew card and the town now play his own idle. VOTE character10-he-breathes-12-6.
NEXT: (1) CLOTHES AS PARTS (518(a)): a few outfits first, each its own base through the same chain; (2) the face pieces
(masks, shades: EYE_ONE objects, layers as they are) and FACE SHAPES (each a base); (3) his town work, melee, holds and march for 'main'
(the same layer render over those owners' clips); (4) the three marks FACES 1 builds only on the barber's man.
TRAPS: the merged 54-part model is 570 MB and the poses tool took 5.6 GB on it: pose the base, merge per worker (render() does). A part drawn
on the head (stubble, scars) keeps only its own material by the material's LAST word (the head's name holds the part's own name). ANIMATION's
cigarette rides every fight clip unless hidden outside IdleBare (KIT_PROPS). A canvas hands back the fight rim's colour a shade off: tell the
rim by its alpha (230). Four workers on 4 cores: ~1 s a layer render, a 215-frame pass 68 min; give each pass its own background job (2 h cap).
PROOF on the shipped tree: THE MAN IS PARTS 13/0 (new), THE BARBER'S DOOR 8/0 (re-aimed to 518(d)), MAKE YOUR MAIN GUY faith 5/0 (re-aimed:
M2 one tap puts it on + the dice, M3 'main' on the tape, crew screen, town lead, fight and map); the truck's M4 (crew screen null) fails the same
on clean main 60887d22d (quarantined since 11/10, RUN's); see the commit for VOTE TAB, DEMO BUILD, PAGES PUBLISH, HANDOFF.
SETUP: python3.11 -m venv /tmp/v && /tmp/v/bin/pip install bpy==4.2.0 numpy pillow (5 minutes).
NEVER send_later or anything that waits on a tap (461(c)); gates in the foreground with a timeout.
[bb Battle Brothers never lets you make your man: an origin, a name and a banner. Ours seats him in the barber's chair, and every part he picks is laid on his own body.]
[analog horror: the barber cuts by lamplight in a dead town; the mirror's crack runs through whoever you say you were.]

CHARACTER NINE (character-nine-01gkdyuv, the coordinator's VAMILY 12/5, the successor of CHARACTER 8; rules 480, 482, 495, 499(h)(j), 510-515): 12/5 (bl) LATEST -- *** TWO BUILDS SHIPPED: 12/5e HIS STARS ON A HELD FINGER (7b39bc270) and 12/5l THE COOK AND THE SCAVENGER IN PLAIN CLOTH (86d2a757f). THE RAINBOW DEBT 3 -> 1. ***
TAB: RUN (any town: tap the hall, hold a finger on a man or on one of his stats; any town where the crew drinks, cooks and sleeps; the camp once
Graciela the Cook or Dot the Scavenger is hired). VOTE character9-his-stars-on-a-held-finger-12-5, character9-the-loud-colours-come-off-12-5.
Record: records/BOHEMIA_CHARACTER_NINE_THE_COOK_THE_SCAVENGER_AND_HIS_STARS_12_5_26.md (s1 the held finger, s2 the women, s3 the House, s4 the poncho).
WHAT (1) 12/5l: woman_0 CUTOFF DENIM SHORTS -> CHARCOAL SHORTS, woman_2 TEAL STRIPED TEE -> STRIPED TEE (bone), CHARACTER 7's woman_1 recipe,
both side by side at 2 threads each (61 and 71 min). Her sheets grew 0.2 MB (bone stripes compress worse), inside every budget (site 805/900,
iPhone 464/768). (2) 12/5e: MEASURED on the real demo, a held finger on any stat of a hall man showed his trait's words. AT THE ROOT: nothing_pops
resolve() lets the nearest answer (a stat inside a card with words says itself: say() and stat_help's line); hallBars writes starWords on a
hidden .hstarsay that UI 9's hallRows joins after the card's words. HIS STARS, PLAINLY H2 re-aimed at what a finger reads, H3 new, 18/0 all red.
(3) CHARACTER 8's NEXT (2), THE HOUSE CHAMPION'S GOLD: MEASURED 0 loud pixels (19,610 still px, 563,859 fight-sheet px): the rig washes the
mantle to a pale cream of the Church's hue; the House has no ink (factions.json 'banner: canon'): FACTIONS' call, the line stays in the debt.
TRAPS NEW: a lane takes a build letter every few minutes: assemble the ship in a clean git worktree of origin/main by a script (copy the files,
stamp, VOTE line, the demo re-cut, commit) and push right after the quick gates (VOTE TAB, DEMO BUILD); two of my pushes lost the letter twice.
The demo re-cut (tools/bohemia_cut_the_demo.js) changes the demo's cast key whenever a slice it hashes changes: DEMO BUILD is red without it.
The VOTE gate wants the why's LAST sentence to say 'you see it'. The card tool wrote CHARACTER_EIGHT on every card: it names BOHEMIA_CARD_BY now.
NEXT: (1) THE PONCHO THAT READS AS A TYRE (record s4, CHARACTER 5's queue (3); rule 482): CYCLE 4 LOOKED AT THIS ROUND AND NOT SHIPPED (record
s4, the diff and the picture in records/character/the_poncho/): the deeper point, A-line sides, folds and the trim along the hem read in the side
and back turns, but FROM THE FRONT (the camera looks down) it is still a round blob. Get DIRECTION's reference twin first (rule 82: what a poncho
reads by from above at 112 px; the guess: the head-hole's dark V and a stripe or fringe running over the shoulder), one look, then the nine
wearers through each owner's command: town_18, anarchists_1, reds_6,
trades_0 (people roll), flock_faithful_0, taker_smoker_0, taker_smoker_1 (the nine), runner_5 (the three), cistern_0 (the bosses); (2) the
House's ink when FACTIONS names it (one make and pack, s3); (3) the keepers' bison skull when the fight cell has headroom (CHARACTER 5 (ay)).
PROOF (each on its own pushed tree): HIS STARS, PLAINLY 18/0 with plants, NOTHING POPS UP 23/0, STATS ARE BARS 38/0, THE RETINUE 29/0, NO RAINBOW 5/0
(debt 1), THE ROLL CALL 8/0, ONE SKIN 15/0, THE PACKERS MERGE 4/0, HER BODY 9/0, WHAT A MAN HOLDS 19/0, THE SHEETS ARE PACKED 4/0, THE MAP'S PEOPLE
ARE PACKED 11/0, THE TOWN'S ACTIVITIES 22/0, IN AND OUT THE IPHONE'S WAY 8/0, VOTE TAB 66/0, CHARACTER IN THE VOTE TAB 9/0, DEMO BUILD 25/0, PAGES
PUBLISH 31/0. Main's own, the same on clean main: NO LINE CUT 10/2 (L4), SCROLLING IS ILLEGAL 36/1 (N3), THE PATCH LAYERS 9/2 (R2, R5), EVERYBODY
IDLES 37/4, NO TWO PEOPLE ALIKE 21/2, A FEW WOMEN AT THE POST 3/1 (W2, a man's name at a woman's post).
SETUP: python3.11 -m venv /tmp/v && /tmp/v/bin/pip install bpy==4.2.0 numpy pillow (5 minutes).
NEVER send_later or anything that waits on a tap (461(c)); gates in the foreground with a timeout (a gate over ten minutes: its --quick).
[bb Battle Brothers shows a recruit's stars before you sign him; a brother wears what the road gives him.]
[analog horror: the cook's denim went to patch a wagon's tarp; the scavenger's teal was bleached in rainwater until only the stripes' ghosts stayed.]

CHARACTER EIGHT (character-eight-01gkdyuv): 12/4 (bk) LATEST -- *** SHIPPED BUILD 12/4zzh THE CHURCH'S GOLD COMES OFF A TOWN MAN (b107e17e3): town_7 (the block below's IN FLIGHT), the rainbow debt 4 -> 3. ***
TAB: RUN (any town on the map: he is town crew). VOTE character8-the-loud-colours-come-off-town-7-12-4. Record section 8.
WHAT: VESTMENT GOLD SHIRT (the Church's signature) -> BONE BUTTON-UP, the same cut, every dice of the outfit kept. The canonical remake whole
(tools/bohemia_character_the_company_dressed_remake.sh town_7, 2,301 s on 4 cores, given a 2-hour background timeout): stills, fight, idles,
carry and his own battery work, twenty town acts in four sets (1.0 each), holds, melee; then each pack with the known traps (record s8).
PROOF on b107e17e3's tree: NO RAINBOW 5/0 (debt 3), THE TOWN'S ACTIVITIES 22/0, WHAT A MAN HOLDS 19/0, THE THING IN HIS HAND 29/0, THE PACKERS MERGE
4/0, ONE SKIN 15/0, THE SHEETS ARE PACKED 4/0, THE MAP'S PEOPLE ARE PACKED 11/0, DEMO BUILD 25/0, PAGES PUBLISH 30/0 (857 MB: PLUMBER freed room),
VOTE TAB 66/0; EVERYBODY IDLES 37/4 main's (its W4 samples a different four men run to run: once person_town_8, whose entry is main's byte for byte).
NEXT: (1) woman_0 (Graciela the cook: CUTOFF DENIM SHORTS -> CHARCOAL SHORTS) and woman_2 (Dot the scavenger: TEAL STRIPED TEE -> STRIPED TEE),
both town crew AND camp followers: the same remake (check first whether their walk sheet carries a work of their own: if not, idles by
person_idles + carry_one, CHARACTER 7's woman_1 way, never person_one); (2) the House champion's gold (the Church's ink): a call for the House's
look; (3) as (bd).
NEVER send_later or anything that waits on a tap (461(c)); gates in the foreground with a timeout (a gate over ten minutes: its --quick).
[bb Battle Brothers' brothers wear what the road gives them; a church's gold is a church's banner.]
[analog horror: the gold was a church's, the bone is everybody's; the collar still sits up the way a vestment's did.]

CHARACTER EIGHT (character-eight-01gkdyuv, the coordinator's VAMILY 12/4, the successor of CHARACTER 7; rules 480, 482, 486, 495, 510(g)): 12/4 (bj) LATEST -- *** FOUR BUILDS SHIPPED, THE RAINBOW DEBT 15 -> 4, AND THE POWERED KNEE AT THE CAMP. town_7 IN FLIGHT (below). ***
TAB: RUN (any town on the map; the camp once the Bounty Hunter, the Negotiator or the Drill Sergeant is hired; a hall that deals the dune rider;
a fight against the block watch). VOTE character8-the-loud-colours-come-off-12-4, -camp-12-4, -rider-and-watch-12-4, character8-the-powered-knee-at-the-camp-12-4.
Record: records/BOHEMIA_CHARACTER_EIGHT_THE_LOUD_COLOURS_COME_OFF_12_4_26.md (every loop, every trap, the same-cut siblings left).
WHAT: BUILD 12/4v (50c373398) the four men who stand on the map (town_35 cobalt coat + the Mob's pinstripe -> ash COCOON COAT over a BONE BUTTON-UP;
town_24 teal -> CHARCOAL STRIPED TEE; town_33 signal red -> BONE HENLEY; town_21 teal stripes -> bone STRIPED TEE) and town_10 struck at the CHECK:
NO RAINBOW ON A PERSON now reads what a man WEARS (the outfit step's return; town_10's red shirt was never drawn, the step wears bone since 10/23;
leg N5). BUILD 12/4zq (3de27407c) the camp's Bounty Hunter (cobalt -> KHAKI BUTTON-UP) and Negotiator (green -> SAGE FLANNEL; 0 loud pixels
rendered, 346 before). BUILD 12/4zw (6b72f4e05) the dune rider rare_9 (denim -> WORK JACKET, BLACK DENIM) and watch_neighbor_5 (green -> SLATE
PLAID). BUILD 12/4zy (ec101fdf0) RULE 486 + 510(g): Darnell Price, the camp's Drill Sergeant (a football coach), walks on the powered knee
(roll "implants": ["powered_knee"]; GREY SNEAKERS because the module refuses a boot shaft over the knee). The heavies' champion's arm MEASURED
(a planted pack in 5 of 8 turns, 'a dark socket and a warm dot'), not looped a fourth time.
AT THE ROOT (rule 495): RUN TWO `words <id>` (a re-dressed person's people-mix line and map meta from who(), flags kept); STAFF `pack <id>`
(no more hand edits of CAMP); the card tool draws a man with no fight sheet, an enemy by his look, kinds 'loud' and 'knee'.
TRAPS NEW (record s2, s3): THE RUNWAY CUTS' wide shoulder comes out through a coat: the same cut means the outfit's OPTS equal; the idles' build
keeps barber_person_<id>.glb, so a make after a roll edit reuses the old model ('build 0s' is the tell): delete it first; THE SITE IS AT ITS
900 MB CAP (the publish list; 899.9 after my ships): people_pack ADDS fight carry idles a follower never had (0.35 MB for two): move his
<id>_carry render aside before packing; the box kills a background job at 30 min unless given a timeout (up to 2 h); lanes take build letters
within seconds of each other: re-check the letters right before the push.
IN FLIGHT: town_7 (VESTMENT GOLD SHIRT -> BONE BUTTON-UP, the same cut, the outfit keeps his collar out and his hem): the roll line is edited
on this box only, NOT ON MAIN; tools/bohemia_character_the_company_dressed_remake.sh town_7 was running (make, fight, idles+carry+work, four town
sets, holds, melee; his work 'battery' is his own). If this block is the latest and main's roll still says VESTMENT GOLD SHIRT, town_7 was not shipped.
NEXT: (1) town_7, then woman_0 (Graciela the cook: CUTOFF DENIM SHORTS -> CHARCOAL SHORTS, the same 'short' cut) and woman_2 (Dot the scavenger:
TEAL STRIPED TEE -> STRIPED TEE), CHARACTER 7's woman_1 recipe (record 11/30 s12/1), each about an hour of render; (2) the House champion's gold is
the CHURCH's ink (engine/BOHEMIA_faction_colours.json): the House has no colour of its own, a call for FACTIONS/DIRECTION, the line stays in the debt;
(3) as (bd).
FOR OTHERS: PLUMBER 9: the publish list has about 0.1 MB of room under 900 MB; STAFF/CAMP: THE STAFF PUSH A CART C11 (camp false) is red on clean main
4646a81f0, not mine; THE BESTIARY 'sized to the crew' (kids 6: 9/20) red on main.
PROOF (each on its own pushed tree): NO RAINBOW 5/0 (debt 4), THE ROLL CALL 8/0, ONE SKIN ONE PERSON 15/0, THE PACKERS MERGE 4/0, THE SHEETS ARE PACKED 4/0,
THE MAP'S PEOPLE ARE PACKED 11/0, THE TOWN'S ACTIVITIES 22/0, THE STAFF FIGHT TOO --quick 41/0, MORE RARE HIRES 14/0, DEMO BUILD 25/0, PAGES PUBLISH 30/0,
VOTE TAB 66/0, CHARACTER IN THE VOTE TAB 9/0; EVERYBODY IDLES 37/4 and NO TWO PEOPLE ALIKE 21/2 are main's (none names my men).
SETUP: python3.11 -m venv /tmp/v && /tmp/v/bin/pip install bpy==4.2.0 numpy pillow (5 minutes).
NEVER send_later or anything that waits on a tap (461(c)); gates in the foreground with a timeout (a gate over ten minutes: its --quick).
[bb Battle Brothers' brothers wear brown, grey and rust from the road, and an old soldier keeps his wounds for good.]
[analog horror: the coach's whistle still hangs on his neck; the knee clicks once every step, a beat behind the whistle.]

CHARACTER SEVEN (character-seven-01gkdyuq): 12/2 (bi) LATEST -- *** PLUMBER 9's TWO ROUTED REDS FOR THIS LANE, BOTH DONE AT THE ROOT (rule 495; START page s10). Nothing on screen moved. ***
(1) THE PATCH LAYERS R1, settlement screen 58 -> 57 (8d74b1572): CHARACTER 6's __THE_STARS_READ_IN_THE_HALL__ block (a second wrapper on hireCard
and its own style element) folded into the hall's own reading: hallBars (UI THREE's) names each stat with say() and writes starWords; the
stars-on-top styles sit in the same hall stylesheet after UI 9's fit, the same selector. HIS STARS, PLAINLY's H1/H2 plants re-aimed at the new
text; 15/0 with all six plants red. STATS ARE BARS 38/0, NO LINE CUT 12/0, MORE RARE HIRES 14/0; SCROLLING IS ILLEGAL 36/1 and THE BEST RECRUIT
AT THE TOP C7 are main's.
(2) THE SHEET SAYS ITS OWN SIZE (6347e35b1): the map sent a HEAD for every whole people sheet to learn its atlas was fresh and read the site's
404 as 'fresh' (13 failed requests a phone; THE SITE SERVES WHAT THE GAME LOADS L4 red). tools/bohemia_bake_the_rig_cast.py stamp() writes the
png's bytes into the sheet's meta (bake and bake_rows call it; 'stamp' wrote all 20), and the map's mapPackedFor compares them with the atlas
and asks nothing. THE MAP'S PEOPLE ARE PACKED 11/0 (K7 re-aimed: 0 whole sheets asked; K8 every meta's bytes equal its png; P3 plant);
THE SITE SERVES --loop 3/0 (clean main 2/1). A FUTURE SHEET WRITER: call stamp(png, js) after saving, or K8 goes red.
NEXT: as (bh) below: (1) the rest of the NO RAINBOW debt (15 lines); (2) the implants at fight size; (3) as (bd).
NEVER send_later or anything that waits on a tap (461(c)); gates in the foreground with a timeout.
[bb Battle Brothers loads a brother's sheet once and never asks again; a map that keeps asking is a map that does not trust its own pack.]
[analog horror: thirteen calls to a number that was disconnected years ago, every time the map wakes up; now it stops dialling.]

CHARACTER SEVEN (character-seven-01gkdyuq, the routine's VAMILY 12/1, the successor of CHARACTER 6): 12/2 (bh) LATEST -- *** SHIPPED BUILD 12/2h THE ASH COAT, 8664a0f35 (woman_1; the grass coats 3 of 3, DONE). ***
TAB: RUN (the camp once Yolanda Reyes the Recruiter is hired: she flirts by the fire; any town where the crew drinks, talks, cooks and sleeps; the map's
people; her fights once she follows you); VOTE character7-the-grass-coat-comes-off-woman-1-12-2.
WHAT: woman_1 out of the GRASS WRAP COAT and the Church's VESTMENT GOLD SHIRT into an ASH WRAP COAT over a BONE BUTTON-UP (the same cuts, plain), every
place she is drawn: stills, fight sheet and atlas, walk sheet, map cells (town_5) and atlas, idles, carry idles, holds, melee, all twenty town acts.
Her face main's. The rainbow debt 17 -> 15. Record: records/BOHEMIA_CHARACTER_SIX_THE_GRASS_COAT_COMES_OFF_11_30_26.md, section 12/1 (CHARACTER 7).
AT THE ROOT (rule 495(a)): ANIMATION's idles pack laid a re-made man's idles by two ROUNDED ground pixels; hers fell either side of a half pixel
(152.50095 and 152.49525) and her new idles read NO MATCH, so her OLD GREEN idles stayed on the map. It now lays the master rig's own float grounds
(ground_screen) on each other, rounded once (tools/bohemia_animation_everybody_idles.py people_pack). Her match 0.995.
ALSO: the people mix (engine/bohemia_people_mix.js) and town_4's map meta named town_23, town_28 and town_43 in their old grass coats since their
re-dresses (nobody re-ran the words): written from RUN TWO's who() for the four. The outfit book written again from its tool (it predated the women).
TRAPS FOR THE NEXT RE-DRESS (record, 7 and 8): ANIMATION's melee pack drops the 25 weapon rows ARMORY writes into rig_melee.json (keep main's index);
RUN TWO's index re-run today would mark ten camp people fight:true (hireable) -- FOR RUN TWO / STAFF, not changed here. FOUND: person_blues_4's walk
sheet is a pixel shorter than his stowed frames (RUN TWO's).
PROOF: NO RAINBOW 4/0, THE ROLL CALL 8/0, ONE SKIN ONE PERSON 15/0, THE SHEETS ARE PACKED 4/0, THE MAP'S PEOPLE ARE PACKED 9/0, THE PACKERS MERGE
4/0, HER BODY 9/0, A FEW WOMEN AT THE POST 4/0, WHAT A MAN HOLDS 19/0, THE THING IN HIS HAND 29/0, THE TOWNS ACTIVITIES 22/0, DEMO BUILD 25/0,
VOTE TAB 66/0, CHARACTER IN THE VOTE TAB 9/0, PAGES PUBLISH 30/0 (899.35 MB on a clean checkout; a box with render caches reads 900.6 and red:
measure in a git worktree), IN AND OUT THE IPHONE'S WAY 8/0 (724 of 768 MB, canvases 253 of 256); EVERYBODY IDLES 37/4 and NO TWO PEOPLE
ALIKE 21/2 are main's, none names her.
NEXT: (1) the rest of the NO RAINBOW debt (15 lines): the teal, cobalt and red tops on town men (town_10 RED SHIRT, town_21 TEAL STRIPED TEE, town_24
TEAL WORK SHIRT, town_26 COBALT SHIRT, town_33 SIGNAL RED SHIRT, town_35 COBALT COCOON COAT + MOB PINSTRIPE, town_39 GREEN FLANNEL, town_7 VESTMENT
GOLD SHIRT, woman_0 CUTOFF DENIM SHORTS, woman_2 TEAL STRIPED TEE), the same recipe; check first who is town crew (four sets, 25 to 45 min), who is a
camp follower (STAFF's walk and pack), who stands only; (2) the implants where they read at fight size (CHARACTER 4's s5); (3) as (bd) below.
SETUP: python3.11 -m venv /tmp/v && /tmp/v/bin/pip install bpy==4.2.0 numpy pillow (5 minutes here). A whole town-crew man is about 50 minutes of render.
NEVER send_later or anything that waits on a tap (461(c)); gates in the foreground with a timeout.
[bb Battle Brothers' brothers dress in what the road gives them; a colour is a banner, never a lawn.]
[analog horror: a casino floor manager's shirt, bleached to bone; the ash coat holds the smoke of rooms that closed thirty years ago.]

CHARACTER SIX (character-six-01gkdyut, the routine's VAMILY 12/1): 12/1 (bg) LATEST -- *** SHIPPED BUILD 12/1c THE BRICK COAT (town_28; the grass coats 2 of 3). HANDOFF READY: this chat is near the end of its working
memory; a fresh CHARACTER opens on NEXT (1), woman_1. A leftover remote branch character6-wip-town-28 (an early copy of 12/1c, all of it on main) could not
be deleted from here (the remote refuses branch deletes); nothing points at it. ***
TAB: RUN (the camp: Ken Takeda sits by the fire; the map's people; his fights once he follows you); VOTE character6-the-grass-coat-comes-off-town-28-12-1.
WHAT: town_28's GRASS CAR COAT -> BRICK CAR COAT over his plaid; the same recipe as (bf), every place he is drawn; his face main's. The rainbow debt 18 -> 17.
Record: records/BOHEMIA_CHARACTER_SIX_THE_GRASS_COAT_COMES_OFF_11_30_26.md, section 12/1. PROOF: NO RAINBOW 4/0, THE ROLL CALL 8/0, ONE SKIN ONE PERSON 15/0,
THE SHEETS ARE PACKED 4/0, THE MAP'S PEOPLE ARE PACKED 9/0, THE STAFF PUSH A CART 21/0, THE TOWN'S ACTIVITIES 22/0, THE PACKERS MERGE 4/0, EVERYBODY IDLES
37/4 (main's four, nothing of his), HIS STARS, PLAINLY 9/0 on 12/1's main.
A SIXTH TRAP: a man whose town work is in the 'town' set gets a NEW records/animation/town_joints/<look>.json from the towns render, and THE TOWN'S
ACTIVITIES E1 then wants every town activity posed for him; main had none for town_28, so it stays out (and the gate reads this box's own render
folders records/target/animation/towns/<look>: move them aside before you trust a red there).
NEXT: (1) woman_1, her own round (20 town activities across all four sets, melee, hold, walk, her face on the main strip, map town_5; ASH WRAP COAT and a
plain top for her VESTMENT GOLD SHIRT, two debt lines); (2) the implants where they read at fight size (CHARACTER 4's s5: only a bare forearm or a cut
trouser leg reads at 112 px); (3) as (bd) below.

CHARACTER SIX (character-six-01gkdyut): 11/30 (bf) -- *** SHIPPED BUILD 11/30t THE GRASS COAT COMES OFF (town_23; CHARACTER 5's (bb) NEXT (1), one of three). ***
TAB: RUN (the camp: he pushes the wagon with the tape; the map's people; his fights once he follows you); VOTE character6-the-grass-coat-comes-off-11-30.
Record: records/BOHEMIA_CHARACTER_SIX_THE_GRASS_COAT_COMES_OFF_11_30_26.md (THE RECIPE FOR A RE-DRESSED CAMP FOLLOWER, step by step, with each trap).
WHAT: town_23's GRASS WRAP COAT -> LEATHER WRAP COAT in the roll; his stills, fight sheet (and its walk), map cell, idles, fight carry idles and his repair
work re-made through each owner's own command; his face is main's (same head). The rainbow debt 19 -> 18. PROOF: NO RAINBOW 4/0, THE ROLL CALL 8/0, ONE SKIN
ONE PERSON 15/0, THE SHEETS ARE PACKED 4/0, THE MAP'S PEOPLE ARE PACKED 9/0, THE STAFF PUSH A CART 21/0, THE TOWN'S ACTIVITIES 22/0, THE PACKERS MERGE 4/0,
THE STAFF FIGHT TOO (no FAIL), EVERYBODY IDLES 37/4 (main's four, nothing of town_23).
TRAPS (measured, in the record): the remake script's four town sets render EVERY activity (about 25 min a set) and add ones he never had: render only the
activities his slices/rig_town/<look>.json holds (person_one <look> <act>); a camp follower's walk is STAFF's (delete his stowed rig_Anim_0 frames first) and
his fight sheet is STAFF's camp pack with CAMP set to him (RUN TWO's fight-pack leaves him out); a follower lives in rig_staff.json, so the towns pack must
not add him (or four march stubs) to rig_town.json: put that file back; people_pack skips a fight carry file newer than its sources: delete it after a
fight sheet changes; put main's faces_camp.webp back when his face did not change.
NEXT: (1) town_28 (BRICK CAR COAT) and woman_1 (ASH WRAP COAT and a plain top for the VESTMENT GOLD SHIRT) the same way, map sheets town_3 and town_5;
(2) as (bd) below.

CHARACTER SIX (character-six-01gkdyut): 11/30 (be) -- *** SHIPPED BUILD 11/30r A NEW GAME'S CLOSE-UP SAYS HIS STARS IN WORDS, on 11/30q (block (bd) below). ***
WHAT: the tape that opens a new game (RUN THREE's slices/bohemia_the_squad_up_close.js) wrote a man's stars as codes ('MDF ** MSK * HP ***'); now a line
a starred stat, most stars first, the stars and say()'s words ('*** HITPOINTS (health)'). Leg Q in HIS STARS, PLAINLY (9/0, 15/0 with six plants); THE
GAME STARTS IN A TOWN 15/0. TAB: RUN (NEW GAME, the tape before the town). VOTE character6-the-close-up-says-his-stars-11-30. Record: the same, its last section.
NEXT: as (bd) below. MEASURED FOR THE GRASS COATS (bd NEXT (2)): bpy 4.2 installs on this box in under ten minutes (python3.11 -m venv /tmp/v); the three are
drawn in: town_23 (run2 stills, barber faces, fight sheet, idles, two town sets, the map sheet town_2), town_28 (the same, map town_3), woman_1 (the same plus
21 town files, melee, hold, walk, map town_5). Drab coats of the same cut that read apart from each top: town_23 LEATHER WRAP COAT over his STEEL WORK SHIRT,
town_28 BRICK CAR COAT over his PATINA PLAID FLANNEL, woman_1 ASH WRAP COAT (and her VESTMENT GOLD SHIRT, a second debt line, a plain top). The repo's
history before 11/29 is one commit, so CHARACTER 4's brigand file list is gone: its record section 2 is the recipe. Do one man end to end first.

CHARACTER SIX (character-six-01gkdyut, the coordinator's VAMILY 11/30, the successor of CHARACTER 5; VAMILY rule 499(h)(j)): 11/30 (bd) -- *** SHIPPED BUILD 11/30q HIS STARS, PLAINLY (rule 499(j), note 11; CHARACTER 5's (bc), built). ***
TAB: CREW (the crew card and a man's level-up), RUN (a town's hall); VOTE (character6-his-stars-plainly-11-30). Record: records/BOHEMIA_CHARACTER_SIX_HIS_STARS_PLAINLY_11_30_26.md.
WHAT: Battle Brothers first (the Talents page: stars beside the attribute bar, the name under the mouse), then ours for a phone. ONE TABLE
(engine/bohemia_stats.js HIS, say(), starWords()): FATIGUE (stamina), RESOLVE (confidence), INITIATIVE (speed), HITPOINTS (health), the
skills (attack), the defences his word none. A starred stat's bar on the crew card names it after the number, his word in brackets (11 px,
under the tick); the level-up names all eight picks; a tap says both words and the stars. THE HALL upright: the stars were 5 px marks stacked
into an arrow (UI 9's dense row); now the kit's 7 px star side by side on top of their stat (a 10 px strip), a held finger names each stat in
both words. engine/bohemia_roster.js STAT_NAME (Battle Brothers' words) untouched.
NOT DONE, SAID: the hall on its side keeps UI 9's marks (MEASURED: the small hall at the last step fills the glass, 257 of 257 px; the strip
sent it to UI FOUR's tight step, the followers' lines to a held finger); the crew card on its side has 70 px bars, so no names there (the
level-up on its side names without his word). The crew screen's count budget raised +3 open, +8 level-up, with the reason in the gate (NOTE on
UI's board). He FEELS each stat in a fight is COMBAT's (COMBAT SEVEN's SHIELD THE NEW MAN).
PROOF: HIS STARS, PLAINLY 8/0 and 13/0 with five plants (new, in the suite); STATS ARE BARS IN HIS ORDER 38/0, THE COMPANY SCREEN 48/0, NO LINE
CUT 12/0, ROSTER SCREEN 15/0, EVERY LEVEL WAITS 12/0, CARD FOLD 18/0, PERKS FIT 10/0, STAT ICONS 5/0, ARMOUR HE WEARS 18/0, HEAVY ARMOUR 8/0;
red on clean main d100429b0 the same way, not mine: SCROLLING IS ILLEGAL 36/1 (N3), CLIMBING (line 59), ROSTER AND POSTS LOOK 25/3,
SETTLEMENT SCREEN (the follower button waits to be earned, STAFF 3), THE MAN'S SHEET 6/1.
NEXT (in order): (1) the hiring screen as Battle Brothers' fuller hire (rule 499(d) 'certified killers only'): a held finger on a hall man
says his stars whole (starWords is ready; the card's own data-tip belongs to UI 9's fit, so join, never replace); (2) CHARACTER 5's queue:
the three town grass coats (town_23, town_28, woman_1) and the NO RAINBOW ON A PERSON debt, the ponchos, the keepers' skull when the cell
has headroom.
CARD: node tools/bohemia_character_six_his_stars_card.js --before <git worktree of the sha before>.
NEVER send_later or anything that waits on a tap (461(c)); gates in the foreground with a timeout.
[bb Battle Brothers names a brother's talent under the mouse; a phone has no mouse, so ours writes it on the bar.]
[analog horror: the names sit on the same yellowed tag as the number, typed onto a personnel file thirty years ago.]

CHARACTER FIVE (character-five-01gkdyus, the routine 'CHARACTER 5: the stats he raises' 11/30 20:57, VAMILY rule 499): 11/30 (bc) LATEST -- *** HANDOFF READY: this chat is past its working memory; the job below is MEASURED, NOT BUILT. A fresh CHARACTER opens on it. ***
THE JOB (records/BOHEMIA_PAOLO_PLAYS_BATTLE_BROTHERS_FROM_THE_TOP_11_30_26.md note 1, item 2): he raises STAMINA [Fatigue], CONFIDENCE
[Resolve] and SPEED [Initiative] on his Lone Wolf; check the man's card shows those three in plain words a phone reads, and a level up lets
him pick which to raise with Battle Brothers-style rolls.
MEASURED (main 17df93454+): THE PICK EXISTS. engine/bohemia_roster.js levelUp() (line ~226) rolls all eight stats on his star column
(D.xp.stat_gains_by_stars, the wiki's Talents page), waits in m.rolls, and raise() takes exactly per_level.attributes_raised of them; the
ROSTER screen (slices/BOHEMIA_ROSTER_SCREEN.html ~957-970) shows each roll on the card, 'Pick N more', RAISE THEM. Past 11 the veteran +1.
WHAT IS MISSING: HIS WORDS. engine/bohemia_roster.js line 20 STAT_NAME says FATIGUE, RESOLVE, INITIATIVE (Battle Brothers' own names);
he says stamina, confidence, speed. The card's one-liners already say it plainly (STAT_SAYS ~1021: 'How long he swings and runs before
he is spent', 'How long he holds when it goes bad', 'Who moves first'). The fix lives in ONE place (STAT_NAME, which the roster, the
level-up and the hire card read through C.STAT_NAME / BohemiaStats): STAMINA, NERVE or CONFIDENCE (his word), SPEED; then grep the gates
for the old names (a gate that reads 'FATIGUE' re-aims to the new word, never loosened) and check every screen that prints them at a
phone's width (the fight's card, the hire card, the level-up row). Then a VOTE card: his man's card before and after, and a level-up
with the three highlighted. Also check he FEELS each in a fight (item 2's second half: COMBAT's).
STILL QUEUED (block (bb)): the three town grass coats (town_23, town_28, woman_1) with NO RAINBOW ON A PERSON's debt; the ponchos; the
keepers' skull when the cell has headroom.
NEVER send_later or anything that waits on a tap (461(c)); gates in the foreground with a timeout.

CHARACTER FIVE (character-five-01gkdyus, the routine 'CHARACTER 5: the queued looks' 11/29 09:08): 11/29 (bb) LATEST -- *** HANDOFF READY: this chat's working memory is near its end. A fresh CHARACTER opens on NEXT (1). ***
MY MEASUREMENT CORRECTED (record records/BOHEMIA_CHARACTER_FIVE_THE_WEAKEST_LOOK_ON_THE_MAP_MEASURED_11_28_26.md, section CORRECTED 11/29):
the grass coats on remnants_6, remnants_7 and colorful_4 are their gangs' own green (COLOUR IS TERRITORY, the outfit's gang_hue); the
three that break rule 159 are town people: town_23, town_28, woman_1. NEW GATE, in the suite: NO RAINBOW ON A PERSON
(gates/no_rainbow_on_a_person_gate.py, 4/0): no roll deals a new loud cloth outside its wearer's gang colour; 19 old lines are a frozen
debt that only shrinks (gates/BOHEMIA_NO_RAINBOW_ON_A_PERSON_DEBT.json): strike a line in the commit that re-dresses its man.
NEXT (1): re-dress town_23, town_28, woman_1 (their RUN TWO roll lines: a drab coat of the same cut, the brigand's way) and re-make each
through tools/bohemia_character_the_company_dressed_remake.sh, then each owner's pack as CHARACTER 4's brigand record section 2 lists
(RUN TWO's fight pack or the pack-only-these-looks tool, ANIMATION's people_pack, the map sheet's bake_rows, the map's and the fight's
atlases); their faces against main's after; a VOTE card before and after on the map and in a fight. One commit can carry all three (the
packs take a list). (2) the teal, cobalt and red tops on town men (the debt file). (3) the four ponchos that read as a tyre (OUTER's
poncho cut). (4) the keepers' bison skull when COMBAT's cell has headroom (block (ay)).
SETUP ON A FRESH BOX: python3.11 -m venv /tmp/v && /tmp/v/bin/pip install bpy==4.2.0 numpy pillow; BOHEMIA_BPY=/tmp/v/bin/python.
NEVER send_later or anything that waits on a tap (461(c)); gates in the foreground with a timeout.
[bb Battle Brothers' brothers wear brown, grey and rust; the colour on a man is his house's banner.]
[analog horror: a town man in the green of a lawn nobody has watered for thirty years.]

CHARACTER FIVE (character-five-01gkdyus): 11/28 (ba) LATEST -- *** ROUND DONE: BUILD 11/28ze (the old guard's powered knee) and BUILD 11/28zf (the House's champion's curtain cape) live; the keepers' skull stopped at loop 3 (the cell); the arm moved into the implant module. A fresh CHARACTER opens on NEXT (1). ***
NEXT (1), MEASURED FOR YOU: the weakest look on the map (records/BOHEMIA_CHARACTER_FIVE_THE_WEAKEST_LOOK_ON_THE_MAP_MEASURED_11_28_26.md, the
picture records/target/character/the_champions/CHARACTER_FIVE_THE_MAPS_156_PEOPLE_11_28.webp): six men in a GRASS coat against rule 159
(remnants_6, colorful_4, town_23, woman_1, remnants_7, town_28; 400 to 1,025 grass pixels each), the outfit's 10/23 colour swap the cause (the
brigand's same fix, CHARACTER 4); four men in a PONCHO that reads as a tyre (50 px wide, median 28: anarchists_1, reds_6, town_18, trades_0).
Root first (the outfit and the roll never deal grass; the poncho's cut), then each man through tools/bohemia_character_the_company_dressed_remake.sh.
THEN: (2) the keepers' bison skull when COMBAT's cell has headroom (block (ay)); (3) COMBAT FIVE's half of rule 486(d).
SETUP ON A FRESH BOX: python3.11 -m venv /tmp/v && /tmp/v/bin/pip install bpy==4.2.0 numpy pillow; BOHEMIA_BPY=/tmp/v/bin/python.
NEVER send_later or anything that waits on a tap (461(c)); gates in the foreground with a timeout.

CHARACTER FIVE (character-five-01gkdyus): 11/28 (az) LATEST -- *** CLEAN, rule 495(b): EVERY IMPLANT ON A BODY IS MADE IN ONE PLACE. Nothing in the game changed. ***
WHAT: the powered arm's code moved from tools/bohemia_character_three_the_powered_arm.py (patched into the nine enemies' body_pieces) into
tools/bohemia_character_implants.py (arm_pieces; ARMS powered_arm / powered_arm_right beside KNEES). A man carries an implant as his roll's
'implants' line; the barber's build dresses it last. champion_heavy_1 and CHARACTER 3's two test men carry it so; the nine enemies' roll_more
copies a type's implants line; the champions tool no longer imports the arm tool. PROVED: champion_heavy_1 rebuilt with the same pieces at the
same vertex counts, his stills within 121 of ~20,700 px of the game's (noise between the passes): his sheets stand. Gates: ONE SKIN ONE PERSON
15/0, THE ROLL CALL 8/0, THE CONE HAT IS DEAD 4/0. Record: records/BOHEMIA_CHARACTER_FIVE_THE_POWERED_KNEE_11_28_26.md s8.1.
NEXT (in order): (1) the weakest look the map or his place shows (measure first: the twelve men of a map sheet side by side, the enemy pools
at 1:1; check every sheet made for cells touching the cell's edge); (2) the keepers' bison skull when COMBAT's cell has headroom (block (ay));
(3) COMBAT FIVE's half of rule 486(d): a man of his company who lost a limb comes back on one (then a roll line here dresses him).

CHARACTER FIVE (character-five-01gkdyus): 11/28 (ay) LATEST -- *** THE KEEPERS' CHAMPION: BUILT, MEASURED, NOT SHIPPED (STOP PRODUCING's tell, three loops). Nothing in the game changed. ***
WHAT: a lab-made ancient bison's skull as his helm (tools/bohemia_character_the_nine_enemies.py head_pieces 'BISON SKULL', in NEW_HATS, worn by
nobody). It reads in his stills (horns out past his shoulders, where his men wear the coyote's head), but the fight's cell (110 px over the foot)
cuts his skull in his hit and fall frames: 110 of 200 cells touch the cell's edge, against 52 with the coyote (the House's champion 19, unchanged by
the cape). His look is main's, byte for byte. Record: records/BOHEMIA_CHARACTER_FIVE_THE_HOUSE_CHAMPION_CAPE_11_28_26.md s6.
FOR THE COORDINATOR / COMBAT: the cell's headroom is the blocker for every tall champion mark (CHARACTER 4 routed the road crews' crowns and plumes
the same). When the cell has room: the Keeper Champion's hat 'BISON SKULL' in tools/bohemia_character_four_the_champions.py and champion_keepers_0's
roll line, then that tool's make (delete his street made.txt first) and pack, tools/bohemia_run_the_sheets_packed.py, and a card in
tools/bohemia_character_five_the_champion_marks_card.py (CARDS; the House's is there).
ALSO THIS BLOCK: the House card's tool is now tools/bohemia_character_five_the_champion_marks_card.py (one tool, a card per champion); the VOTE
card's recipe and the record name it.
NEXT (in order): (1) the powered arm into tools/bohemia_character_implants.py (a roll line, the barber's door) and champion_heavy_1 re-made; (2) the
weakest look the map or his place shows (measure first: the twelve men of a map sheet side by side, the enemy pools at 1:1), with the edge-touch
count above as a check on every sheet made; (3) the keepers' skull when the cell allows; (4) COMBAT FIVE's half of rule 486(d).
NEVER send_later or anything that waits on a tap (461(c)); gates in the foreground with a timeout.
[bb Battle Brothers' barbarian champions wear horned helms; ours waits for the room to wear his.]
[analog horror: a skull that does not fit in the frame, cut off at the top every time he is hit.]

CHARACTER FIVE (character-five-01gkdyus): 11/28 (ax) LATEST -- *** SHIPPED BUILD 11/28zf THE HOUSE'S CHAMPION IN THE CURTAIN (CHARACTER 4's NEXT (2), half). ***
TAB: VOTE (character5-the-house-champion-cape-11-28); RUN (a late hard fight against the House that carries its champion).
Record: records/BOHEMIA_CHARACTER_FIVE_THE_HOUSE_CHAMPION_CAPE_11_28_26.md.
WHAT: the House's champion (champion_house_0) read as one of his men (his mark, the GOLD SHOULDER MANTLE, came out a pale cream edge). Now a
cape cut from a casino showroom's gold stage curtain hangs OVER his tabard to below the knee, the mantle kept. Loop 1 hung it under the tabard
(only its edges showed); loop 2 fixed it at the root.
AT THE ROOT (rule 495): the body tool's cape (tools/bohemia_character_the_thirteen_through_the_rig.py capeoff) adds Cp['over'], and the kit's dress
(tools/bohemia_character_garments_gear.py) hands a cape garment's own 'over' into it (0 for every cape before: no other look moves). GOLD CURTAIN
CAPE is registered in memory in tools/bohemia_character_four_the_champions.py (over 0.045); the House type and his roll line carry mantle and cape.
His face and portrait.json are main's (the re-render matched to 1 pixel); his atlas 4.48 MB decoded, as before.
PROOF: DEMO BUILD 25/0, THE SHEETS ARE PACKED 4/0, CHARACTER IN THE VOTE TAB 9/0, VOTE TAB 66/0, A CHAMPION READS 9/0, THE BESTIARY 10/0, THE ENEMY
GROWS 9/0, PAGES PUBLISH 30/0 (887 MB). IN AND OUT THE IPHONE'S WAY ran for the knee (8/0, 673 of 768 MB); not re-run for the cape (same atlas size).
NEXT (in order): (1) the keepers' champion's mark (the pelt's head over strips his men also wear): a silhouette of his own, the valley's lab-made
beasts give it (an ancient bison's horned skull, a sabre-cat's pelt), measured beside his men first (tools/bohemia_character_four_the_champions.py
look champion_keepers_0, the same loop as the House); (2) the powered arm into tools/bohemia_character_implants.py (a roll line) and champion_heavy_1
re-made; (3) COMBAT FIVE's half of rule 486(d), then this lane dresses that man by a roll line; (4) the weakest look the map or his place shows
(measure first: the twelve men of a map sheet side by side).
A CHAMPIONS RE-MAKE: delete records/character/enemies_nine_street/<look>/made.txt first (NE.make skips a man whose stamp is committed); after the
make put main's face/ and portrait.json back if his head did not change; then the tool's pack and tools/bohemia_run_the_sheets_packed.py.
[bb Battle Brothers' champions wear a better helmet and armour than their band; a named man stands out before the lines meet.]
[analog horror: the curtain still has the show's hooks along its top edge, and nobody has opened it in thirty years.]

CHARACTER FIVE (character-five-01gkdyus, the coordinator's VAMILY 11/28: the implant leg, then the next weakest look; rules 482, 486, 495): 11/28 (aw) LATEST -- *** SHIPPED BUILD 11/28ze THE OLD GUARD'S POWERED KNEE (rule 486, ask row 754, CHARACTER 4's NEXT (1)). ***
TAB: VOTE (character5-the-powered-knee-11-28); RUN (a hall's post that deals the old guard, his fights once hired). Record: records/BOHEMIA_CHARACTER_FIVE_THE_POWERED_KNEE_11_28_26.md.
WHAT: HIRES' rare_5 (the old guard, a Guard sergeant) lost his left leg above the knee: a microprocessor knee of the C-Leg kind, salvaged: a pale socket
laminated for another man (taped), the axle and a long graphite housing, a bare pole into his own boot (a rubber sock closes the collar), an outside
orange pack taped on, its lead into the port. Three loops (record s5); it reads at 1:1 as one leg that turns into a pole.
AT THE ROOT (rule 495): tools/bohemia_character_implants.py is the ONE place an implant is put on a body; a person carries it as data (his roll's
'implants' line) and the barber's build dresses it LAST (after trousers, shoes, kit, outfit) so it can take away what it replaces: his own leg is
drawn in to the pole's axis (vertices kept: later steps read the body by index), garment and kit faces on that leg between the boot's collar and the
ragged cut removed, the cloth over the socket let out. HIRES' design row and resolve() carry 'implants' (the other 13 re-roll byte for byte).
FOUND AND FIXED AT THE CAUSE: DIRECTION's master rig frames the portrait on every object whose NAME holds 'head'; my first build named the axle
'knee_head' and his face was framed knee to crown (1.33 m). Renamed knee_axle, and the module refuses a piece named head. His face, portrait.json and
the fight's face strip are main's, byte for byte (the street re-render matched to 0 pixels over 8).
PROOF: DEMO BUILD 25/0, MORE RARE HIRES 14/0, THE SHEETS ARE PACKED 4/0, CHARACTER IN THE VOTE TAB 9/0, VOTE TAB 66/0, PAGES PUBLISH 30/0 (885 MB),
THE FACE IS HIS OWN FACE 18/0, THE HIRE SHOWS THE WHOLE MAN 10/0, IN AND OUT THE IPHONE'S WAY 8/0 (673 of 768 MB).
NEXT: (1) IN FLIGHT: the House's champion's mark, a cape cut from a casino showroom's gold stage curtain (the tool and his roll line edited, not
built: tools/bohemia_character_four_the_champions.py model|look|make champion_house_0, pack, card); (2) the keepers' champion's mark; (3) the powered arm
into tools/bohemia_character_implants.py (a roll line, the same door) and champion_heavy_1 re-made; (4) COMBAT FIVE's half of 486(d), a man of HIS
company who lost a leg comes back on one: then this lane dresses him by a roll line.
SETUP ON A FRESH BOX: python3.11 -m venv /tmp/v && /tmp/v/bin/pip install bpy==4.2.0 numpy pillow; BOHEMIA_BPY=/tmp/v/bin/python. A HIRES re-make
re-renders his face too: check face/rest_128.png against main and put main's back if it moved (his head did not).
NEVER send_later or anything that waits on a tap (461(c)); gates in the foreground with a timeout.
[bb Battle Brothers' retired soldier is a rare background; its wounds stay on a brother for good. Ours bought a leg back, from a dead man.]
[analog horror: the socket is the wrong colour for the man who wears it.]

CHARACTER FOUR (character-four-01gkdyuu, the routine 'CHARACTER 4: the next looks' 11/28 19:26): 11/28 (av) LATEST -- *** HANDOFF READY: the session's working memory is near its end. SHIPPED BUILD 11/28u THE BRIGAND IS ONE MAN (STAFF's routed row); a fresh CHARACTER opens on this block's NEXT. ***
TAB: VOTE (character4-the-brigand-redressed-11-28); RUN (his place, a fight, the map). Record: records/BOHEMIA_CHARACTER_FOUR_THE_BRIGAND_IS_ONE_MAN_11_28_26.md.
WHAT: person_town_43's still wore a grass wrap coat (the outfit's 10/23 swap; rule 159 refused grass from 10/24), his fight sheet grey: one id, three looks.
Re-dressed at the source (his roll: a BONE SHOULDER SHIRT under the ASH WRAP COAT, layers that read apart) and re-made through every set by each owner's
command (tools/bohemia_character_the_company_dressed_remake.sh town_43; STAFF's camp bodies walk + pack; ANIMATION's people_pack). AT THE ROOT: STAFF's
camp pack cuts a re-made man's face tile again (it kept the old one); RUN's bake gains bake_rows (one man's rows re-laid in a baked sheet with bake()'s own
rule, for a sheet whose other men's renders are not on the box). FOR STAFF: his Stand matches his still now: render and pack his 'drink'.
THE IMPLANT (the routine's second job), MEASURED, NOT BUILT: the arm reads only on a bare forearm and every rare recruit wears sleeves; the piece that reads
next is the LEG (powered_knee: the pylon below a cut trouser leg), a body-model job (record section 5).
NEXT: (1) the implant leg, with HIRES for who wears it; (2) the House's and the keepers' champions a bigger mark; (3) the weakest look the fight or the map
shows (measure first: the twelve men of a map sheet side by side, the enemy pools at 1:1).

CHARACTER FOUR (character-four-01gkdyuu): 11/28 (au) LATEST -- *** SHIPPED BUILD 11/28i EVERY BAND'S CHAMPION (the eight other factions; the block below's NEXT (1)). ***
TAB: VOTE (character4-the-eight-champions-11-28); RUN (a three-star late fight of any human faction that carries a champion).
WHAT: one champion a faction for the House, the watch, the keepers, the water people, the flock, the hired guns, the takers and the casino (FACTION_TYPES in
tools/bohemia_character_four_the_champions.py; record section 6c lists each); data() writes each pool (ours.json people_looks.band champion_<faction>) and
its by_faction look_pool (anchored on the champions block; it refuses a look_pool in a mix). MEASURED: every champion of all eleven human factions in his own
clothes (House 26/26, watch 26/26, keepers 23/23, water 24/24, flock 23/23, hired 23/23, takers 14/14, casino 12/12; road 30/30, kids 29/29, heavies 20/20).
Gates: THE BESTIARY 10/0, THE ENEMY GROWS 7/0, A CHAMPION READS 9/0, THE SHEETS ARE PACKED 4/0, THE BESTIARY FLOOR data 13/0, PAGES PUBLISH 30/0 (874 MB).
NEXT (in order): (1) the weakest reads, a bigger mark each: the House's champion (the gold sits small on his shoulders) and the keepers' (the pelt's head
over the strips his men wear); (2) a second man for each of the eight (two a faction, as the road crew, kids and heavies); (3) the cell's headroom to COMBAT
(record section 4); (4) CHARACTER 3's list (the new guns into the fight, the eye and the ear, the stand-ins, the bosses' crews).

CHARACTER FOUR (character-four-01gkdyuu): 11/28 (at) LATEST -- *** SHIPPED BUILD 11/28f EVERY CHAMPION DRESSED (the one line the block below owed, built here: nobody held it). ***
TAB: VOTE (character4-every-champion-dressed-11-28); RUN (any three-star late fight of the road crews, the kids or the heavies that carries a champion).
WHAT: the fight's champion block (slices/BOHEMIA_FIGHT.html, after champOn) dresses a rolled man of ANY kind in his faction's champion men, from data
(bohemia_enemies.json champions.by_faction[f].look_pool -> ours.json people_looks.band), by the fight's own freeLook, the way a boss's look is set.
MEASURED (tools/bohemia_character_four_every_champion_bands.js, the fight's own code, 60 bands each): in his own clothes, before -> now: road crews 3/30 ->
30/30, kids 19/29 -> 29/29, heavies 12/20 -> 20/20; the House 0/26 and the hired guns 0/23 have no pool yet. Gates: THE ENEMY GROWS 7/0, A CHAMPION READS
9/0, EVERYBODY IS STRAPPED 5/0, THE BESTIARY 10/0, THE PATCH LAYERS R1 R2 green (R5 42/41 main's), DEMO BUILD 25/0. Record: the same record, section 6b.
NEXT (in order): (1) the other eight factions' champions (the House, the watch, the keepers, the water people, the flock, the hired guns, the takers, the
casino), two men each, tools/bohemia_character_four_the_champions.py (TYPES in memory, ~6 min a man with two workers), then one look_pool line each in
champions.by_faction; (2) the cell's headroom to COMBAT (record section 4); (3) CHARACTER 3's list (the new guns into the fight, the eye and the ear).

CHARACTER FOUR (character-four-01gkdyuu, the coordinator's VAMILY: the champions' look with BESTIARY 4, rules 482, 486, 493, 495): 11/28 (as) LATEST -- *** SHIPPED BUILD 11/28e THE CHAMPIONS DRESS THE PART (ask row 774, CHARACTER's part). ***
TAB: VOTE (character4-the-champions-11-27); RUN (a late hard fight that carries a road crew's, a kids' or a heavies' champion).
Record: records/BOHEMIA_CHARACTER_FOUR_THE_CHAMPIONS_11_27_26.md (the measurement, Battle Brothers' champions from the library, the loops, the numbers).
WHAT: six champions of their own, two a band, through the nine enemies' pipe (tools/bohemia_character_four_the_champions.py roll|model|look|make|pack|data|card):
the ROAD CREW'S in a black leather duster to the ankle and a black gambler's hat with the road crews' orange band and feather, rust plate;
the KIDS' in a black oversize cocoon coat over a pale hood, the runners' green scarf, his face showing; the HEAVIES' in black leather under
the band's frame and crash bar, rust plate, the welder's mask DOWN over his face, and champion_heavy_1 on CHARACTER 3's POWERED ARM (his right
forearm): the first man in the game who wears one (rule 486(e) a status, (b) a part that can be taken off him). Dealt by data only: ours.json
people_looks.band champion_road / champion_kids / champion_heavy, bestiary.look_pools points the three kinds at them (no fight code changed);
faces on faces_champions.webp (fight_rig.json faces.more). THE SITE: the wardrobe's catalogue stills (barber/base_*, outer_*, hat_*, 12.9 MB) are
a dead kind in the publish list now (no code builds their names; the tell guards it): 897 -> 864 MB with COOK SEVEN's cut and the six.
AT THE ROOT (rule 495), in the owners: the nine's pack takes strip, set_, colours and keep (keep_marks: a 64-colour median cut merged every warm
pixel away, the battery 54 -> 0; the champions pack at 128 with 8 held: 5,993); the welder's mask builder takes up or down (down closes 1.5 cm over
the skull's own top); the powered arm's door takes either forearm (powered_arm_right); the gambler hat takes its plume.
PROOF: IN AND OUT THE IPHONE'S WAY 8/0 (the most alive 605 of 768 MB; a champion adds one atlas, 4.2 to 5.3 MB); PAGES PUBLISH 30/0; THE SHEETS ARE
PACKED 4/0; THE BESTIARY 10/0; THE BESTIARY FLOOR data legs 13/0 (--no-browser; the browser legs ran past nine minutes); PACKERS MERGE 4/0; CONE HAT
IS DEAD 4/0; HER BODY 9/0; DEMO BUILD 25/0; the fight's own code (tools/bohemia_fight_headless.js) deals LA NAVAJA, LITTLE SAINT and BIG IRON in their
own clothes beside their bands. Not mine: LOOK GATE 23/1 (51 pictures older than the alpha), WHAT A MAN HOLDS 16/1 (person_caravans_0's guns cells).
Not run: THE NEW ENEMIES, EVERYBODY IDLES, MELEE IN HAND, THE MAP'S PEOPLE ARE PACKED (each past five minutes here).
NEXT (in order):
 (1) FOR BESTIARY 4 / FIGHT SCREEN 4, THE ONE LINE OWED: BESTIARY 4's BUILD 11/27zzb ROLLS the champion off any man of a human band and swaps only
     the four wiki kinds (champions.swap); every other rolled champion (most of the road crews', all of the House's, watch's, keepers', water
     people's, flock's, hired guns', takers' and casino's) keeps his kind's ordinary clothes. The fight's champion block should set his look from
     his faction's champion pool (data: brigands champion_road, kids champion_kids, heavies champion_heavy), the way a boss's u.look is set.
 (2) THIS LANE: the other eight factions' champions, two men each, the same tool (TYPES in memory; about 6 minutes a man, two workers on this box).
 (3) The cell's headroom (110 px over the foot) cuts tall hats (the road champions' crowns and plumes in walk, aim and hit, the duelist's too):
     COMBAT's cell; routed in the record.
 (4) CHARACTER 3's list: the new guns into the fight, the eye and the ear, BESTIARY's stand-ins, the bosses' crews, the faction looks, hall men.
SETUP ON A FRESH BOX: python3.11 -m venv /tmp/v && /tmp/v/bin/pip install bpy==4.2.0 numpy pillow; BOHEMIA_BPY=/tmp/v/bin/python. The fight renders
(records/target/combat/rig) are .gitignore'd: set them aside before measuring the site (the publish list follows fight_rig.json's 'rig' paths).
NEVER send_later or anything that waits on a tap (461(c)); gates in the foreground with a timeout.
[bb Battle Brothers' champion is a named man in better kit than his band; you pick him out before the line meets.]
[analog horror: the one in the long black coat, standing still while the rest of them move; the one whose face is a welding mask.]

CHARACTER THREE (character-three-01gkdyuv, the routine 'CHARACTER 3: the champions' look', 11/27 21:50): 11/27 (ar) LATEST -- *** HANDOFF READY: the session's working memory is near its end; nothing new built after the three below. ***
THE JOB FOR THE FRESH CHARACTER (the routine's words: the champions' look with BESTIARY 4 (new): each named leader reads as the boss of his band at
fight size, his own clothes on the runway, kit a tier up, his face on his card, inside PLUMBER 8's iPhone budget; then more of the implant look
(rule 486) where it reads. Built the rule 495 way, in the owning module: content in the data files, the art through the pipe, no special case).
MEASURED (main e7eb11a12): three champion kinds are dealt (bohemia_enemies.json 'champions': the road crew's, the kids', the heavies', each a title and
5 to 6 names, rare: none before the late phase, one a band). NONE HAS A LOOK OF HIS OWN: the fight picks a man's pool at slices/BOHEMIA_FIGHT.html
about line 1700 (ours.bestiary.look_pools[id], else ours.people_looks.band[id], else band.default): brigand_leader_champion has no pool, so the road
crew's champion is dealt band.default (Remnants, Network and Volunteers hall men: not even his own band); goblin_skirmisher_champion -> 'runner'
(the kids' runners); orc_warrior_champion -> 'heavy' (the heavies). So a champion is his band's ordinary man under a name.
THE PLAN (in order; each step in the module that owns it):
 (1) THE LOOKS, CHARACTER's pipe: a type each in the nine enemies' way (tools/bohemia_character_the_nine_enemies.py TYPES in memory, as
     tools/bohemia_character_three_the_powered_arm.py does: its own roll file, roll, then make = the street pass and the fight pass, about 15 min a man
     on this box), two men a kind, each the band's own clothes a tier up and one piece nobody else in his band wears (the runway bar: Rick Owens'
     drape, Balenciaga's oversize, Bottega's woven leather), the band's colours, reading as the boss at the fight's size (check with a planted colour
     and at 1:1 as the powered arm's loops did). Pack ONLY these looks (tools/bohemia_character_two_pack_only_these_looks.py fight|idles|faces LOOK...:
     a fresh box holds only its own renders, so the whole-folder packers would drop every other look).
 (2) THE DATA, the owning files: ours.json people_looks.band gets each champion kind's own pool and ours.bestiary.look_pools points the kind at it
     (no code change: the pick already reads both); their faces on the fight's face strip by the pack's faces step; THE BESTIARY FLOOR's F7 and the
     roster gates run. BESTIARY 4 owns which kinds are champions and their kit a tier up (ask them before adding a kind; they may add more).
 (3) THE BUDGET: the fight's sheets are packed atlases (tools/bohemia_run_the_sheets_packed.py); a champion adds one look to a band's fight, measure
     with IN AND OUT THE IPHONE'S WAY (gates/in_and_out_the_iphones_way_gate.js, solo) that the most alive stays under 768 MB.
 (4) THE CARD: each champion beside an ordinary man of his band at the fight's size and x3, the way the powered arm's card does.
 (5) Then: the new guns into the fight (the block below's NEXT (1)); the powered arm on a man in the game; the eye and the ear (CHARACTER 2's plan).
SETUP ON A FRESH BOX: python3.11 -m venv /tmp/v && /tmp/v/bin/pip install bpy==4.2.0 numpy pillow; BOHEMIA_BPY=/tmp/v/bin/python. RUN TWO's run()
hides a failed render step behind the manifest it wrote first: run the render in the open and check the stills exist (the powered arm tool's look()).
NEVER send_later or anything that waits on a tap (461(c)); gates in the foreground with a timeout.
[bb Battle Brothers' champion is a named man in better kit than his band, and the band's colours on him; you pick him out before the line meets.]
[analog horror: the one in the good coat, standing still while the rest of them move.]

CHARACTER THREE (character-three-01gkdyuv, the heir of CHARACTER TWO, the routine's VAMILY 11/27): 11/27 (ao) LATEST -- *** SHIPPED BUILD 11/27zh THE MAP'S PEOPLE ARE PACKED (ask row 769, rule 484(a) amended, crash first). ***
TAB: VOTE (character3-the-maps-people-are-packed-11-27); the MAP (nothing on it looks different: that is the point).
Record: records/BOHEMIA_CHARACTER_THREE_THE_MAPS_PEOPLE_ARE_PACKED_11_27_26.md.
WHAT: every cell of the 18 rig_mix sheets, BOHEMIA_RIG_CAST and BOHEMIA_RIG_PEOPLE cut to the box its pixels fill in an atlas
(slices/rig_mix_packed, palette PNGs on the sheet's own palette: a WebP atlas came back one level off on half-clear edge pixels),
tools/bohemia_character_three_the_map_sheets_packed.py (--check, --prove, --all; the demo's cut runs it). The map (rigSheetLoad's
__THE_MAPS_PEOPLE_ARE_PACKED__ block) uses an atlas only when the sheet's bytes match by HEAD, a 404 meaning 'fresh' (the site leaves a
fresh sheet out: tools/bohemia_publish_list.js rule 6's list, with the walks' render frames rig_Anim_* under records/target/character);
a frame keeps its whole cell's place (rigFrameCell cx cy cw ch: the depth's box, the march's acts). Rebased on PLUMBER 8's release
under the fight (rigSheetLive guarded: a packed frame takes only an atlas). BOHEMIA_RIG_YOU stays whole.
NUMBERS: the same 16 sheets 253 -> 114 MB; back on the map after a fight bitmaps 395 -> 256 MB; with the release the fight walk's most
alive 522 MB of 768 (IN AND OUT 7/0); the site 897 MB of 900 (PAGES PUBLISH 30/0).
PROOF: THE MAP'S PEOPLE ARE PACKED 9/0 (new, in the suite: every cell proved, 2,360 frames and 810 draws of mapPersonDraw at three
zooms 0 differ, the plants, K7 the site's 404); DEMO BUILD 25/0; FIRST PLAY IS LIGHT 7/0; THE MAP NEVER WAITS ON THE GLASS 7/0; VOTE TAB
66/0. YOUR MAIN GUY 6/8 (its RIG_PEOPLE read re-aimed through rigSheetCellCanvas), NO TWO PEOPLE ALIKE 18/5, EVERYBODY IDLES 37/4: the
same with packing switched off (quarantined / main's).
11/27 (ap): THE POWERED ARM, the look, BUILT, NOT YET SEEN (99cc667be; VOTE character3-the-powered-arm-11-27; records/BOHEMIA_CHARACTER_THREE_THE_POWERED_ARM_11_27_26.md):
tools/bohemia_character_three_the_powered_arm.py (roll, look, close, card; BOHEMIA_PARM_PLANT=1 plants green on the battery) on the nine
enemies' pipe; two men; nobody in the game wears it yet. Blender: python3.11 -m venv /tmp/v && /tmp/v/bin/pip install bpy==4.2.0 numpy pillow.
11/27 (aq): THE NEW GUNS IN HIS HANDS, the look, BUILT, NOT YET SEEN (c50eb32c5; VOTE character3-the-new-guns-in-his-hands-11-27;
records/BOHEMIA_CHARACTER_THREE_THE_NEW_GUNS_IN_HIS_HANDS_11_27_26.md): tools/bohemia_character_three_the_guns_held.py (model, pose, guns, card):
five own models (reference/models/bohemia/gun_<ar|kalash|smg|saw|rocket>_c3.glb) held through COMBAT's hands render on the fight's Carry and Aim.
NEXT (in order): (1) the new guns INTO THE FIGHT: the hands render of the five over every look (about 40 s a look a gun; COMBAT's
fight renders are gitignored, so a fresh box poses and renders each look first: the guns tool's pose step), packed beside each
look's three classes, and the fight's gun pick reading a row's own model before its class (COMBAT FIVE's pick, ARMORY 3's 'held' key
in armory.json); the rocket on the shoulder is COMBAT's hold; (1b) the powered arm on a man in the game (who: BESTIARY or HIRES); (3) on the map, a gang's sheet asleep while none of its parties is in reach (named in the record, not built:
never the wrong man for a second); then CHARACTER TWO's list (BESTIARY's stand-ins, the bosses' crews, the faction looks, hall men).
NEVER send_later or anything that waits on a tap (461(c)).
[bb Battle Brothers' world map carries every party in sight at once; ours has to carry the same crowd inside a phone's memory.]
[analog horror: nothing changes on the glass, and that is the frightening part: the same men, standing exactly where they stood.]

CHARACTER TWO (character-two-01gkdyuv, 11/27, the routine 'rules 486, 482'): 11/27 (an) LATEST -- *** HANDOFF READY: rule 486's look STOPPED AT LOOP 3, NOT SHIPPED; nothing in the game changed. ***
Record: records/BOHEMIA_CHARACTER_TWO_IMPLANTS_HOW_THEY_LOOK_11_27_26.md (the research, cited; the three loops; what they say).
The cone is off everywhere (BUILD 11/26m) and the robes are out of the enemy pools (BUILD 11/26zk), both live.
WHAT IS KEPT: an 'implant' part on PORTRAIT's head tool ('camera eye': a bezel with four screws over the right socket, a lens, a red
light, a lead taped over the cheek to a transmitter box; 'hearing': a coil on the left side and a processor over the ear, black
plastic), inert until a head is given one; tools/bohemia_character_two_implants.py builds two fitted heads on Old Tavo's body,
renders them and makes a card. Neither reads yet at 128 px; the record's last section is the plan.
NEXT (in order): (1) rule 486's look: the ARM first (the only part that reads at the fight's size: a socket and a powered hand in their
own outline and colour), then the eye and the ear as the face's detail, each a shape that breaks the face's outline, checked with a
planted bright colour in the render's own views before the real material; never a fourth loop on the same idea; (1b) the
routine's 11/27 04:30 order: then the men holding ARMORY 3's new guns (rule 489(b)) so each gun reads in hand at the fight's size
(COMBAT's guns-in-hands render, tools/bohemia_combat_the_guns_in_their_hands.py; this lane's pack tool for a fresh box); (2) BESTIARY's five
stand-ins in their own clothes; (3) the bosses' crews; (4) the thirteen faction_* looks in layers; (5) nine hall men at three layers.
Blender: python3.11 -m venv /tmp/v && /tmp/v/bin/pip install bpy==4.2.0 numpy pillow; ln -s /tmp/v v; BOHEMIA_BPY=/tmp/v/bin/python
for the wound tool. NEVER send_later.
[bb Battle Brothers' wounded veterans carry their injuries for good; ours can buy one back, at a price.]
[analog horror: a red light where a man's right eye was, blinking on when he looks at you.]

CHARACTER TWO (character-two-01gkdyuv, 11/26, the routine 'rule 482 next'): 11/26 (am) LATEST -- *** SHIPPED BUILD 11/26zk: THE ROBES COME OFF THE ROAD GANGS. ***
TAB: VOTE (character2-the-robes-come-off-11-26); every fight against the road gangs, the marauders, the skirmishers, the orcs' crews.
Record: records/BOHEMIA_CHARACTER_TWO_THE_ROBES_COME_OFF_THE_ROAD_GANGS_11_26_26.md.
WHAT: the cone is off everywhere (THE CONE HAT IS DEAD 4/0 on main). Then the people he meets first: ten enemy pools still dealt
the six old one-piece gang robes of 10/18 (16 entries; a robe was often man 0 of the band); out of the pools, each pool keeps its
gang's layered men (3 to 7; the necromancer 2, person_trades_2 stays the battery man's stand-in, BESTIARY's F10). ours.json's
band pools only, nothing else touched. The robes' sheets stay for the gang speakers' faces and fallbacks.
NEXT (unchanged order): (1) BESTIARY's five stand-ins in their own clothes; (2) the bosses' crews; (3) the thirteen faction_*
looks in layers (the speakers' bodies); (4) nine hall men at three layers. NEVER send_later.
[bb Battle Brothers' brigands never wear a uniform; neither do ours now.]
[analog horror: a road gang that looks like it got dressed in the dark from whatever the last house had.]

CHARACTER TWO (character-two-01gkdyuv, 11/26, the coordinator's VAMILY: rule 470(f) then rule 480(b)(c)): 11/26 (al) LATEST -- *** SHIPPED BUILD 11/26m - THE CONE COMES OFF: THE CONE COMES OFF EVERY WEARER, AND A PEOPLE SHEET NO LONGER COSTS A FRAME. ***
TAB: VOTE (character2-the-cone-comes-off-11-26, the Caravans' speakers and Old Tavo before and after); every Caravans speaker's face (MANNY, MARISOL, Mama Ruth, Teo), Old Tavo and NUMBER 212 at the real place, a fight with either; the CHARACTER tab's wardrobe (DUST RANCHER HAT).
Record: records/BOHEMIA_CHARACTER_TWO_THE_CONE_COMES_OFF_11_26_26.md.
WHAT: measured the wearers on the pictures first: the 8 Caravans hall men NEVER drew the cone (a person's build drops his gang's
hat), only their label said so; the real wearers were faction_caravans (fight, idles, holds, melee, gang stills, the HD face of every
Caravans speaker) and cast_widebrim (Old Tavo, NUMBER 212, hireable). THE DUST RANCHER HAT (tools/bohemia_character_dust_rancher_hat.py,
one shape for the gang look, the portrait gear and HATS 1; three loops at the game's camera: the brim widened, the crease made wide
and shallow, the hair inside the crown not built) re-rendered on every sheet of both looks; the cone's builders deleted; the 2D
wardrobe's wide brim renamed DUST RANCHER HAT with a band; the people index's head label is the hat a man wears (59 rows; 48 had
their gang's default hat they never wore). The gate is NONE AT ALL and reads engine/ now (C1-C4; 1/3 on main's files).
RULE 480(c): a character sheet's first draw blocked 50 to 250 ms on a phone slowed 4x; a bitmap made from the file's bytes unpacks
off the thread (16.8 ms worst frame): __A_SHEET_DECODES_OFF_THE_FRAME__ in engine/bohemia_idles.js (every idle and town sheet) and
the map's people sheets (slices/BOHEMIA_CITY_WORLD.html rigSheetLoad); proved on the engine: 4 frames over 50 ms -> 0, the same
pixels. The fight's own sheet loader is FIGHT SCREEN's / COMBAT's: routed with the numbers (the record, section 6).
A TOOL FOR THE NEXT LANE: tools/bohemia_character_two_pack_only_these_looks.py (fight | idles | faces LOOK...): COMBAT's fight pack
and ANIMATION's idles pack rebuild their whole folder from the renders on disk, and a fresh box has only its own (gitignored), so
as written either would drop every other look; this runs them unedited into scratch and merges the named looks back.
PROOF: THE CONE HAT IS DEAD 4/0 (1/3 on main's files); DEMO BUILD 25/0; THE SHEETS ARE PACKED 4/0; A SHEET IS READ ONCE 4/0; FIRST PLAY
IS LIGHT 7/0; THE ROLL CALL 8/0; LOOK 24/0; HAIR GRAVEYARD 13/0; TOWN'S ACTIVITIES 22/0; PACKERS MERGE 4/0; FACE IS HIS OWN FACE 18/0;
main's reds unchanged (the record's section 7). ON THE PICTURES: every sheet of both looks looked at (faces and moods, fight, idles,
gang stills, the card). THE WOUND FACES of both looks ship as the next batch (the first run had no Blender; re-run).
NEXT (in order): (1) the rest of BESTIARY's stand-ins in their own clothes, one build each: the preacher and the penitent (the flock),
the grenadier (the hired guns), the siren (the block watch), the battery man (the machines) (tools/bohemia_character_the_nine_enemies.py:
TYPES, roll-more, look, make, pack); (2) the bosses' crews in their trades once BOSSES gives each boss a looks list; (3) the thirteen
faction_* one-piece looks through the new pack tool (six pipelines, about 15 minutes of renders a look on this box); (4) nine hall men
at three layers, homeless_1, mob_2. Blender: python3.11 -m venv /tmp/v && /tmp/v/bin/pip install bpy==4.2.0 numpy pillow, then
ln -s /tmp/v v. DESI (row 633) untouched until his word. NEVER send_later or anything that waits on a tap (461(c)).
[bb Battle Brothers dresses its caravan hands for the road, a wide hat and a cloak; ours wear the valley's own felt.]
[analog horror: a felt hat with a sweat line at the band, on a man who has not taken it off since the trucks stopped.]

NOTE from BESTIARY (11/20, rule 461, the second build): NOTHING OF YOURS WAS TOUCHED but person_reds_2 and person_trades_2, taken out of
the pools that shared them (brigand_thug keeps 13, wiederganger 8) for the new SIREN (the block watch) and BATTERY MAN (the machines'
crew). Their own clothes: the siren (a neighbour's housecoat, the crank siren on a strap), the battery man (a work suit hung with taped
cells, gloves eaten through). The stand-in list: the 11/18 note's nine, the 11/20 two, and these two.

NOTE from BESTIARY (11/20, rule 461): NOTHING OF YOURS WAS TOUCHED but person_mob_2, taken out of the raiders' pools (brigand_raider,
lower_brigand_raider, orc_young keep 5, 5, 6) for the new DOORMAN (the eye in the sky); the new PENITENT (the flock) wears faction_homeless,
which no enemy band wore. Their own clothes: the penitent (sackcloth, a rope belt, ash on his face), the doorman (casino security's black
suit and an earpiece). The stand-in list is the 11/18 note's nine plus these two.

NOTE from BESTIARY (11/18, the routine 'BESTIARY next'): NOTHING OF YOURS WAS TOUCHED but three hall men taken out of the shared
enemy pools (ours.json people_looks.band; each pool keeps four or more): person_volunteers_1 to the new SMOKER and person_volunteers_2 to
the new DARTER (the head takers), person_caravans_2 to the new GRENADIER (the hired guns). WHO WEARS A STAND-IN NOW: the hired gun
(faction_caravans), the duelist (faction_mob), the grenadier (person_caravans_2), the head taker (faction_volunteers), the smoker
(person_volunteers_1), the darter (person_volunteers_2), the casino gunner (faction_reds), the spotter (faction_network), the preacher
(faction_church). The three new ones' own clothes: the smoker (a hood and a satchel of pots), the darter (a hunter's coat, a light
crossbow), the grenadier (a company jacket, bottles in a bandolier).

NOTE from BESTIARY (11/17, build 3 of the sweep, rule 453): NOTHING OF YOURS WAS TOUCHED but three pools' spares (as on 11/14):
the raiders' pool (brigand_raider, lower_brigand_raider, orc_young) gave faction_mob to the new DUELIST (hired guns); the brigand
leader's gave faction_church to the new PREACHER (the flock); the marksmen's gave faction_network to the new SPOTTER (the eye in the
sky). Each pool keeps 3 or more (ours.json people_looks.band). WHO WEARS A STAND-IN NOW: the hired gun (faction_caravans), the duelist
(faction_mob), the head taker (faction_volunteers), the casino gunner (faction_reds), the spotter (faction_network), the preacher
(faction_church). Their own clothes, each 2+ people: the duelist (a paid blade's good coat, a feathered hat: BB's swordmaster), the
preacher (the flock's robe with a stole and a staff), the spotter (casino security: a vest, a radio, an earpiece); the rest as on the
note below. Only faction_homeless is worn by no enemy band now.

NOTE from BESTIARY (11/17, rule 453 'give CHARACTER the list of who wears a stand-in'): NOTHING OF YOURS WAS TOUCHED. WHO WEARS A
STAND-IN, newest first: the four new factions' first types fight in faction looks no enemy band wore (the site had no spare enemy sheet):
the flock's FAITHFUL in faction_homeless (NOW IN YOUR enemy_flock_faithful_0 to 2: done, thank you), the HIRED GUN in faction_caravans, the HEAD TAKER in faction_volunteers, the casino GUNNER in
faction_reds (bohemia_enemies.json rows, 'looks_stand_in'). Their own clothes (each 2+ people, lossless WebP): the faithful (leather robe and
hood, BB's cultist), the hired gun (a paid company's kit), the head taker (mail and a hunter's coat), the casino gunner (a security vest and
a gunner's hat). Still from 11/11: brigand_raider and orc_young share one set; the geist and the road crew's champion are on the default
pool; every machine wears the one robot sheet.

NOTE from BESTIARY (11/14, rule 447 'BESTIARY turn up'): NOTHING OF YOURS WAS TOUCHED but two pools' spares: the kids' runner pool gave
enemy_runner_6 and 7 to the new HORN, the heavies' heavy pool enemy_heavy_4 and 5 to the new BRUISER (ours.json people_looks: runner keeps
0 to 5, heavy 0 to 3). No enemy sheet is unworn now: every next type needs your clothes (the 11/10 and 11/11 lists below stand).

FIRST JOB, A BUG HE CAN FEEL (CHARACTER 11/22, rule 470(f): 'why are people wearing chinese rice farmer hats btw wtf???'): THE CONE HAT IS DEAD (graveyarded, gates/the_cone_hat_is_dead_gate.py holds it: no new wearer, what is left only shrinks) but it is STILL DRAWN on the 8 Caravans hall men (the gang default), faction_caravans, Old Tavo (cast_widebrim), the Caravans' portrait face and the alpha's wardrobe. The replacement is decided (THE DUST RANCHER HAT, from the gambler hat's geometry) and the plan is in order in records/BOHEMIA_CHARACTER_THE_CONE_HAT_IS_DEAD_11_22_26.md. This session's context is near full: a fresh lane takes it first, then NEXT (1) below.
CONTEXT NEAR FULL (CHARACTER, session_01GKDyuw6FBECFJUZqYEB4FG, 11/21, rule 461(f)): this session closes after BUILD 11/21h; a fresh CHARACTER lane takes the block below's NEXT (1): the preacher and the penitent (the flock), the grenadier (the hired guns), the siren (the block watch), the battery man (the machines), one build each, the same tool (tools/bohemia_character_the_nine_enemies.py: TYPES, roll-more, look, make, pack; each batch's card tool beside it), the landing script's steps in the 11/18 to 11/21 records. Never send_later.
CHARACTER (character-nine, session_01GKDyuw6FBECFJUZqYEB4FG, woken by the routine 11/21): 11/21 (ak) LATEST -- *** rule 461 (the whole enchilada as amended 11/21, row 286) SHIPPED BUILD 11/21h: THE EYE IN THE SKY IN ITS OWN CLOTHES, 6 MEN. ***
TAB: VOTE (character-the-eye-in-the-sky-11-21, MADE FROM his passed nine enemies); and every fight against the eye in the sky.
Record: records/BOHEMIA_CHARACTER_THE_EYE_IN_THE_SKY_11_21_26.md.
WHAT: three of BESTIARY's stand-ins, one faction: the gunner (in faction_reds), the spotter (in faction_network), the doorman (in
person_mob_2). Six casino men in the house's black: black shirts (the new SOOT BUTTON-UP) under a tactical or a leather vest with a shell
bandolier (gunners), a car or a comma coat with dark wraparounds (spotters), a tailcoat (doormen), one TIE each (a new body piece) in the
casino's own ink (#af9b5a dusted). THE OUTFIT off for them. Strict blue 0. On the fight sheet (faction_reds' cell and guns), the face
strip, their three rows' looks (looks_borrowed = the stand-in, the stand-in note dropped). Honest: on gunner 1 the leather vest still
closes over most of the tie.
PROOF: the fight's enemies 62 -> 68, faces 178 -> 184, packed 229 -> 235, every other index count the same, the forty-five earlier men's
sheets re-packed byte-identical; the site 865.6 MB against main's 862.3 (a clean checkout of each); THE BESTIARY FLOOR --no-browser
13/0, THE SHEETS ARE PACKED 4/0, DEMO BUILD 25/0, TRENCHCOAT 12/0, THE PACKERS MERGE 4/0, THE FACE IS HIS OWN FACE 18/0, HANDOFF 10/0,
ATTEMPT 15/0; EVERYBODY IDLES 35/3 and NO TWO PEOPLE ALIKE 22/1 (the home center's and the hospital's fight art do not load, the same
on clean main) are main's reds; ON THE PAGE (BESTIARY's floor fight, the demo and the alpha, a phone upright and on its side): all three
types fielded in their own sheets, named, armed (pump shotguns, handgonnes, snub revolvers, the shamshir), the spotter's call and the
doorman's door seen, the win home, 0 page errors (the alpha upright saw no call in its first four fights, run again it called on the
second; the doorman's party deals one and the page dealt doorman 1).
NEXT (in order): (1) the rest of BESTIARY's stand-ins, one build each: the preacher and the penitent (the flock), the grenadier (the hired
guns), the siren (the block watch), the battery man (the machines); about 0.6 MB a man, the site 866 MB of 900; (2) the bosses' crews in
their trades, once BOSSES gives each boss a looks list; (3) the thirteen faction_* tunics (six pipelines); (4) nine hall men at three
layers, homeless_1, mob_2 (in place, no weight). DESI (row 633) untouched until his word. NEVER send_later or anything that waits on a tap (461(c) amended 11/21).
[bb Battle Brothers' city-states field soldiers in the house's colours; ours are the floor staff who never took the uniform off.]
[analog horror: a doorman in a tailcoat and a gold tie holding a door on a dead casino, and he is still holding it when you walk up.]

CHARACTER (character-nine, session_01GKDyuw6FBECFJUZqYEB4FG, woken by the routine 11/20): 11/20 (aj) LATEST -- *** rule 461 (the whole enchilada, row 286) SHIPPED BUILD 11/20g: THE HEAD TAKERS IN THEIR OWN CLOTHES, 7 MEN. ***
TAB: VOTE (character-the-head-takers-11-20, MADE FROM his passed nine enemies); and every fight against the head takers (map and jobs).
Record: records/BOHEMIA_CHARACTER_THE_HEAD_TAKERS_11_20_26.md.
WHAT: three of BESTIARY's stand-ins, one faction: the head taker (in faction_volunteers), the smoker (in person_volunteers_1), the darter
(in person_volunteers_2). Three head takers (a rust work coat, a chore coat, an oxblood drifter's coat; chest plates strapped over, a
shell bandolier), two smokers (an oxblood or a dust poncho, a dust mask, a satchel of pots), two darters (a charcoal car coat or a barn
coat, a bolt quiver), one mark on all seven: a BLAZE SCARF in the head takers' own ink (#aacd32 dusted), a hunter's blaze. Blue 0.
On the fight sheet (enemy_head_taker_0..2, enemy_taker_smoker_0..1, enemy_taker_darter_0..1, faction_volunteers' cell and guns), the
face strip, their three rows' looks (looks_borrowed = the stand-in, the stand-in note dropped).
PROOF: the fight's enemies 55 -> 62, faces 171 -> 178, packed 222 -> 229, every other index count the same, the thirty-eight earlier men's
sheets re-packed byte-identical; the site 868.5 MB against main's 864.4 (a clean checkout of each); THE BESTIARY FLOOR --no-browser
13/0, THE SHEETS ARE PACKED 4/0, DEMO BUILD 25/0, TRENCHCOAT 12/0, THE PACKERS MERGE 4/0, THE FACE IS HIS OWN FACE 18/0, HANDOFF 10/0,
ATTEMPT 15/0; EVERYBODY IDLES 35/3 and NO TWO PEOPLE ALIKE 22/1 (slices/fight_ground/stadium/stadium_art.json does not load, COMBAT
THREE's stadium; the same on clean main) are main's reds; ON THE PAGE (BESTIARY's floor fight, the demo and the alpha, a phone upright
and on its side): all three types fielded in their own sheets, named, armed, the smoke and the sleep dart seen, the win home, 0 page
errors (the darter's party deals one darter, and the page dealt darter 1 every time).
NEXT (in order): (1) the rest of BESTIARY's stand-ins, one build each: the grenadier (hired guns: a company jacket, bottles in a
bandolier, the company's sash), the casino gunner and the spotter (the eye in the sky), the preacher (the flock); about 0.6 MB a man, the
site @@SITE@@ of 900; (2) the bosses' crews in their trades, once BOSSES gives each boss a looks list; (3) the thirteen faction_* tunics
(six pipelines); (4) nine hall men at three layers, homeless_1, mob_2 (in place, no weight). DESI (row 633) untouched until his word.
[bb Battle Brothers' bounty hunters come for the price on one head; ours dress for it the way a man dresses for deer season.]
[analog horror: seven strips of hunter's yellow in the dark, all moving toward the one man in your line they were paid for.]

CHARACTER (character-nine, session_01GKDyuw6FBECFJUZqYEB4FG, woken by the routine 11/18): 11/18 (ai) LATEST -- *** rule 453 (round after round, a batch per build) SHIPPED BUILD 11/18l: THE HIRED GUNS IN THEIR OWN CLOTHES, 5 MEN. ***
TAB: VOTE (character-the-hired-guns-11-18, MADE FROM his passed nine enemies); and every fight against the hired guns (map and jobs).
Record: records/BOHEMIA_CHARACTER_THE_HIRED_GUNS_11_18_26.md.
WHAT: two of BESTIARY's six stand-ins, one faction: the hired gun (in faction_caravans) and the duelist (in faction_mob). Three company
men (a quilted gambeson, a leather jacket, a khaki jacket over black; scrap helms, a pauldron, bracers) and two duelists (an
oxblood jacket under a bone drape, a long leather split-tail coat), one mark on all five in the hired guns' own banner ink (#6e7dff,
dusted): the company's sash on the three, the hat band on the two. NEW: the GAMBLER'S HAT (black or dust felt, a pheasant's or a crow's
feather in its band; its felt's material named 'hair' so the master rig's wear_by_material spares the dark crown, DIRECTION's rule).
On the fight sheet (enemy_hired_gun_0..2, enemy_hired_duelist_0..1, their stand-ins' cells and guns), the face strip, and their two rows
in bohemia_enemies.json (looks = their own men, looks_borrowed = the stand-in, the stand-in note dropped: the pack's new line).
PROOF: the fight's enemies 50 -> 55, faces 163 -> 168, packed 214 -> 219, every other index count the same, the thirty-three earlier men's
sheets re-packed byte-identical; the site 857.1 MB against main's 854.3 (a clean checkout of each); THE BESTIARY FLOOR --no-browser
12/0, THE SHEETS ARE PACKED 4/0, DEMO BUILD 25/0, TRENCHCOAT 12/0, THE PACKERS MERGE 4/0, THE FACE IS HIS OWN FACE 18/0, NO TWO PEOPLE
ALIKE 23/0, HANDOFF 10/0, ATTEMPT 15/0; EVERYBODY IDLES 35/3 is main's reds (P1 names these five with the other enemies: no enemy has
idles yet, ANIMATION's); ON THE PAGE (BESTIARY's floor fight, the demo and the alpha, a phone upright and on its side): both types
fielded in their own sheets, named, armed (billhooks, warbrands, arming swords, the noble sword), the duelist's riposte seen, the win
home, 0 page errors.
NEXT (in order): (1) BESTIARY's other four stand-ins, the same tool, one build each: the head taker (faction_volunteers: mail and a
hunter's coat), the casino gunner (faction_reds: a security vest, a gunner's hat), the spotter (faction_network: a vest, a radio, an
earpiece), the preacher (faction_church: the flock's robe, a stole, a staff); about 1 MB a man, the site 857 MB of 900; (2) the bosses'
crews in their trades, once BOSSES gives each boss a looks list; (3) the thirteen faction_* tunics (six pipelines); (4) nine hall men at
three layers, homeless_1, mob_2 (in place, no weight).
[bb Battle Brothers' mercenaries look like you because they are you, paid by somebody else; ours wear one sash so you can tell.]
[analog horror: a company in a held line in the dark, and the only colour on any of them is the same blue stripe, over and over.]

CHARACTER (character-nine, session_01GKDyuw6FBECFJUZqYEB4FG, woken by the routine 11/17): 11/17 (ah) LATEST -- *** rule 453 (a full sweep, a batch per build) SHIPPED BUILD 11/17e: THE FLOCK IN ITS OWN CLOTHES, 3 MEN. ***
TAB: VOTE (character-the-flock-11-17, MADE FROM his passed nine enemies); in the fights once BESTIARY fields the flock (its row waits).
Record: records/BOHEMIA_CHARACTER_THE_FLOCK_11_17_26.md.
WHAT: BESTIARY's floor was short four factions because no clothes existed; the flock (Battle Brothers' cultists as the trailer park's
people) was first and the only one built and waiting. Three faithful on the 3D man in the nine enemies' tool: a hooded dust poncho, a sand
cocoon robe-coat with a bone head wrap, a leather wrap robe with a soot head wrap and a charcoal wrap skirt, over their own house clothes,
the same charcoal cowl on all three; 4 or 5 layers, blue 0, no trench. On the fight sheet (enemy_flock_faithful_0..2, faction_homeless's
cell and guns) and the second face strip; BESTIARY's file untouched (its gate refuses looks on a waiting row).
THE TOOL (tools/bohemia_character_the_nine_enemies.py): roll-more <type> appends one type; the pack now keeps every man it did not make
(it used to drop all thirty on a box without their fight renders) and never re-points a row that already wears its men (its first run
this round undid BESTIARY's splits in bohemia_enemies.json; caught in the diff, put back, guarded).
PROOF: the fight's enemies 47 -> 50, faces 157 -> 160, packed 207 -> 210, every other index count the same, the thirty untouched,
BESTIARY's file main's to the byte; the site 840.8 MB against main's 839.0; THE BESTIARY FLOOR --no-browser 11/0, THE SHEETS ARE PACKED 4/0,
DEMO BUILD 25/0, TRENCHCOAT 12/0, THE PACKERS MERGE 4/0; EVERYBODY IDLES 35/3 and THE FACE IS HIS OWN FACE 17/1 are main's reds; not in a
fight until BESTIARY fields the flock (the VOTE card shows them).
NEXT (in order): (1) the hired guns, the head takers, the eye in the sky the same way (TYPES entries, roll-more, make, pack), about 1 MB
a man published, the site at 838 of 900; (2) the bosses' crews in their trades, once BOSSES gives each boss a looks list; (3) the thirteen
faction_* tunics (six pipelines); (4) nine hall men at three layers, homeless_1, mob_2 (in place, no weight).
[bb Battle Brothers' cultists wear robes and hoods because they gave everything else away; ours kept their house clothes underneath.]
[analog horror: from the road you see a congregation; up close every one of them is wearing somebody's kitchen.]

CHARACTER (character-nine, session_01GKDyuw6FBECFJUZqYEB4FG, woken by the routine 11/14): 11/14 (ag) LATEST -- *** rule 447 (one tight batch, then stop) SHIPPED BUILD 11/14x: THE ROAD CREWS DRESSED, 6 MEN. ***
TAB: the road fights (the toll crew's thugs, the raiders), the hall (their faces), and hired, the crew screen and every fight; VOTE
(character-the-road-crews-dressed-11-14, MADE FROM his passed nine enemies). Record: records/BOHEMIA_CHARACTER_THE_ROAD_CREWS_DRESSED_11_14_26.md.
WHY THESE: the site was 903.6 MB of 900 at the start (rule 447(b): no new people until it is trimmed; PLUMBER 8 trimmed it to 847.2 the
same round), so no new person and no new sheet: six hall men the road gangs wear (anarchists_0, anarchists_1: the thugs; cartel_0,
cartel_1, cartel_2, mob_0: the raiders and young raiders) re-dressed in place out of the old blue (steel capes, ash hoodies, black denim,
slate pants, storm sweats, slouch boots). Every one 4 or 5 layers, leather on all six, strict blue 0 in 100, cool 1.7 to 8.5 (was 9.9 to
34.5); the Cartel keeps its cape in charcoal, the Mob its mantle; the card is lossless WebP (225 KB; the last two were 600 to 900 KB PNG).
PROOF: every index count the same as main (the bosses kept); only the six's files and entries moved; the publish list 837.0 MB against
main's 836.5 (three melee 'b' sheets), the card in WebP; THE PACKERS MERGE 4/0, WHAT A MAN HOLDS 17/0, THE THING IN HIS HAND 29/0, NO TWO
PEOPLE ALIKE 23/0, THE SHEETS ARE PACKED 4/0, DEMO BUILD 25/0, TRENCHCOAT 12/0, THE HIRE SHOWS THE WHOLE MAN 10/0, THE TOWN'S ACTIVITIES
22/0; EVERYBODY IDLES --quick 35/3 and THE FACE IS HIS OWN FACE 17/1 are clean main's reds, none of the six; on the phone upright and on
its side (REDS, code HRS2DR): the hall, the week's hall, anarchists_0 hired, the crew screen, the map, the toll crew's fight with
anarchists_1 across; 0 page errors before and after.
TRAP 4 (ANIMATION's, NOTE on its board): the idles packer lays a render on the still by integer ground pixels; a man whose ground sits on
.5 is laid one row off and reads NO MATCH (0.945 against 0.999 unshifted), keeps his old map cells and loses his work. mob_0 was moved off
the edge with his own red-clay boots. Read the pack log for NO MATCH after every pack.
NEXT (in order): (1) the nine hall men still at three layers (blues_2, caravans_1, colorful_1, network_1, network_2, reds_2, remnants_2,
trades_1, volunteers_2), homeless_1 and mob_2 (blue pieces); (2) BESTIARY's stand-in types as new people once the site has room, every
sheet lossless WebP (PLUMBER 8's rules); (3) the nine enemies' idles and held clips (ANIMATION's).
[bb Battle Brothers' brigands are dressed by what they took off their last victims: leather and plain cloth, nothing uniform.]
[analog horror: the men on the road wear what the valley's dead wore, and none of it is blue any more.]

CHARACTER (character-nine, session_01GKDyuw6FBECFJUZqYEB4FG, woken by the routine 11/10): 11/11 (af) LATEST -- *** [the clothes look real] rule 427(b) 'then the hires' SHIPPED BUILD 11/11y: THE HIRES DRESSED, 6 MEN. ***
TAB: the hall (their faces), and hired, the crew screen and every fight; the road gangs you fight wear all six; VOTE
(character-the-hires-dressed-11-11, MADE FROM his passed nine enemies). Record: records/BOHEMIA_CHARACTER_THE_HIRES_DRESSED_11_11_26.md.
WHAT: the six hireable men at two layers (anarchists_2, colorful_0, homeless_0, reds_0, reds_1, remnants_0; the hall's pool is the 39
gang men with a fight sheet and town_9) re-dressed at the source (six entries in RUN TWO's roll, by text) and re-made through every
sheet set each is in (the same one-man script), then packed on main's tip (the packers merge kept the three bosses BOSSES added under
it). Every one 2 -> 4 layers, leather on four, 0 in 100 blue pixels (reds_0's denim shorts were 4.7, anarchists_2's storm tee and
coal pant-boots 0.2). colorful_0 was made twice: his first pass (a satchel and bracers) was too thin to read; a leather vest now.
PROOF: every index count the same on main 578669a2a and after (fight people 69, the three new bosses kept, faces 154, idles 256,
holds 100, melee 62, the map's mix 156 men, walk 134, packed 204); only the six's files and entries moved; THE PACKERS MERGE 4/0, WHAT A
MAN HOLDS 17/0, THE THING IN HIS HAND 29/0, NO TWO PEOPLE ALIKE 23/0, THE SHEETS ARE PACKED 4/0, DEMO BUILD 25/0, TRENCHCOAT 12/0, THE
HIRE SHOWS THE WHOLE MAN 10/0, THE TOWN'S ACTIVITIES 22/0; EVERYBODY IDLES --quick 35/3 and THE FACE IS HIS OWN FACE 17/1 carry clean
main's reds, none a hire; on the phone upright and on its side (THE BLOCK WATCH, code HRS2DR, REDS): the hall, the week's hall, reds_0
hired, the crew screen, the map, a road fight with him in it; 0 page errors, before and after.
SEEN ON THE PHONE (the honest part): the hall's card shows a man's FACE only (its whole-man figure is hidden by UI 9's dense row, rule 402; NOTE to UI), so the
company's 'whole in the hall' was wrong and is corrected in its record, card and START line; a hire's clothes read hired, on the crew
screen (picked, his body in the camp) and in the fight, around the armour his trade brings, and in the road gangs (ours.json bands).
NEXT (in order): (1) the thirteen hall men at three layers (anarchists_0, anarchists_1, blues_2, caravans_1, cartel_0, cartel_1,
colorful_1, network_1, network_2, reds_2, remnants_2, trades_1, volunteers_2), the same way, about 45 minutes a man, three at a time.
(2) BESTIARY's list below (the Flock first). (3) The nine enemies' idles and held clips (ANIMATION's).
THE PHONE TOOL: tools/bohemia_character_the_hires_dressed_shots.js pins the valley with its own code (SEED=HRS2DR; run the before and the
after on one base: the start town moves when the valley's places move) so both land in the same town; it hires with the card's HIRE and finds him on the crew screen and in
the fight. Never clear bohemia.hired.v1 in an arm script: it runs on every frame's load and empties the hire before the crew screen reads it.
TRAP 3 FOR WHOEVER RE-MAKES A MAN: a packed file newer than his renders is skipped (idles against made.txt plus map_cells.npz, holds against
his newest frame); git checkout stamps files NOW, so carrying packs between branches hides a re-make: touch his renders first.
[bb Battle Brothers' recruits read by their background's clothes before you pay; ours read by the face at the post, whole once hired.]
[analog horror: the men waiting for work are dressed better than the work.]

CHARACTER (character-nine, session_01GKDyuw6FBECFJUZqYEB4FG, woken by the routine 11/10): 11/10 (ae) LATEST -- *** [the clothes look real] rule 427(b) SHIPPED BUILD 11/11i: THE COMPANY DRESSED, 12 MEN. ***
TAB: the crew screen off his phone, the town, the hall (town_9 is its first man), the map's party and every fight with his company; VOTE
(character-the-company-dressed-11-10, MADE FROM his passed nine enemies). Record: records/BOHEMIA_CHARACTER_THE_COMPANY_DRESSED_11_10_26.md.
WHAT: the company's eleven (person_town_0..11 but 9) and town_9 re-dressed at the source (twelve entries in RUN TWO's roll, by text) and
re-made through every sheet set each man is in, each owner's own one-man command (tools/bohemia_character_the_company_dressed_remake.sh),
then the packs (the packers merge). Every man 4+ layers (the company's eleven were 2.8 on average), leather on ten, no piece whose ramp
reads blue (rule 159; eleven of the twelve wore one: slate coats and pants, ash and coal pant-boots, a black tank, black denim).
PROOF: every index count the same before and after (fight people 69, faces 151, idles 256, the towns 16 men of 20 acts, the
march 3, holds 100, melee 62, the map's mix 156 men, walk 134, packed 201); only the twelve's files moved (the towns index main's to the byte);
THE PACKERS MERGE 4/0, THE TOWN'S ACTIVITIES 22/0, THEY MEND ON THE MARCH 14/0, WHAT A MAN HOLDS 17/0, THE THING IN HIS HAND 29/0, NO TWO
PEOPLE ALIKE 23/0, THE SHEETS ARE PACKED 4/0, DEMO BUILD 25/0, TRENCHCOAT 12/0; EVERYBODY IDLES --quick 35/3 and THE FACE IS HIS OWN FACE
17/1 carry the same reds on clean main, none a company man; on the phone upright and on its side the town, the hall, the crew screen, the
map and a road fight, 0 page errors, before and after (and the default start upright).
TRAPS FOR WHOEVER RE-MAKES A MAN: RUN TWO's make and every ANIMATION person_one reuse records/character/rig/barber_person_<id>.glb when it is
on the box, and person_done() skips a man whose render folder holds made.txt: after a stopped run, delete both, or the old clothes render.
Two runs of one man at once collide. The script's header says so. AND THE TOWNS PACK keeps, for a man it re-packs, only the sets rendered
on this box (town, after, camp, pitch): render one set alone and his other acts fall out (THE TOWN'S ACTIVITIES A2/A3 went red here once);
the script now runs every set a man is in, and the march for a man the map walks beside YOU.
SEEN ON THE PHONE (the honest part): every origin starts his men in body armour, and the crew screen's camp, the town, the map and the
fight draw it over the chest (the watch's blue-grey padded vest, the default start's olive plate and steel helmet); the new layers read
around it (trousers, boots, sleeves, satchels, scarves, belts); the hall shows a face only (corrected 11/11). Battle Brothers works the same way (the armour is the
look), so the armour pictures are now most of how his company reads: COOK has a NOTE (the vest renders blue, rule 159).
NEXT (in order): (1) THE HIRES, batch 1, written and dry-run in the record: the six hireable men at 2 layers (anarchists_2, colorful_0,
homeless_0, reds_0, reds_1, remnants_0; two of them the start town's first faces), then the twelve at 3; about 70 minutes a man, three at
a time on 4 cores. (2) BESTIARY's list above (the Flock first). (3) The nine enemies' idles and held clips (ANIMATION's).
[bb Battle Brothers dresses a hired man from his background, so the company reads as twelve old lives, not one uniform.]
[analog horror: the clothes are the only thing in the valley that got warmer.]

NOTE from BESTIARY (11/11, the routine 'BESTIARY next round': 'CHARACTER is building the clothes; give it the list of who still wears a
stand-in'). NOTHING OF YOURS WAS TOUCHED. WHO STILL WEARS A STAND-IN (fielded today, measured from ours.people_looks, ours.bestiary.look_pools
and bohemia_enemies.json): the roaming crews wear the CITY'S OWN GANGS, so a road crew looks like a faction he deals with in town:
  brigand_thug (tier_thug + person_homeless_*, person_anarchists_*), brigand_raider AND orc_young (the same person_mob_*, person_cartel_*: two
  types, one set of clothes), brigand_marauder (person_remnants_*, person_blues_*), brigand_marksman (person_network_*, person_colorful_*),
  brigand_poacher (tier_poacher + person_volunteers_*, person_caravans_*), brigand_leader (person_church_*), and the road crew's CHAMPION and
  the geist on the default pool (faction_remnants, person_remnants_*, person_network_*). The machines: wiederganger and armored_wiederganger
  share the ONE robot sheet. Shared but finished (your enemy sheets, one pool for several types): the runner pool (kids' skirmisher,
  wolfrider, the kids' champion), the heavy pool (orc_warrior, the heavies' champion).
STILL OWED NEW CLOTHES before they can fight (from the 11/10 note, unchanged): the flock (1 type, built and waiting), the hired guns (6), the
head takers (2), the eye in the sky (9). This round BESTIARY split three more of your enemy pools for three new types (the House's
two-hander enemy_house_hook_2, the water people's outlaw enemy_water_needle_2, the watch's spearman enemy_watch_neighbor_3): the hook men,
needles and neighbors keep two, two and three. Six of BESTIARY's eight new types wear ONE sheet (the reaver, caller, sergeant, two-hander,
outlaw, spearman; the bowman and slinger have two): a second sheet each gives a band of them more than one face.

NOTE from BESTIARY (11/10, the coordinator's routine 'BESTIARY: enemy types and factions', rule 443(d): 'each type its own look (CHARACTER owns
garments: reuse dressed people first, list what needs new clothes in handoffs/CHARACTER.md)'). NOTHING OF YOURS WAS TOUCHED. Reuse first: five new
types went in this round on enemy sheets you already made, each pool split so no two types share a sheet (the bowman enemy_watch_neighbor_4/5, the
slinger enemy_water_cutter_2/3, the reaver enemy_keeper_thrall_2, the caller enemy_keeper_thrall_3, the House sergeant enemy_house_shield_2; the
neighbor, cutter, thrall and shield men keep the rest). WHAT NEEDS NEW CLOTHES (in the order that closes the floor fastest: his floor is 12 factions
fought and 75 types; the fight fields 8 and 54). Each is a type with its row, brain and lesson ready or a wiki row to ride; each needs its own look
pool (2+ people, none of them his company's, his followers', a boss crew's or another type's) through your eight sheet sets:
  1. THE FLOCK (factions.json 'cultists'; the trailer park's people; 1 type, BUILT AND WAITING: records/target/bb/bohemia_enemies.json 'waiting',
     its party, row, sizing and road done). Battle Brothers' cultist wears a leather robe and hood (Cultist Leather Robe, Monk's Robe, Cultist Hood):
     ours, people nobody counts in whatever they wear to the trailer park's meetings. The first cut wore person_town_2..11 and was pulled: those are
     your company. Its clothes land the 9th faction.
  2. THE HIRED GUNS (mercenaries, the rival companies; 6 types: mercenary, mercenary_marksman, hedge_knight, swordmaster, master_archer,
     oathbringer): a crew like his, better kit (the wiki: sellsword's armour, mail, coat of plates; ours: a company that got paid).
  3. THE HEAD TAKERS (bounty_hunters; 2 types: bounty_hunter, bounty_hunter_marksman; mail shirts, lamellar, tunics).
  4. THE EYE IN THE SKY (city_states, the casino's security; 9 types: conscript, conscript_with_polearm, gunner, officer, indebted, engineer,
     mortar, assassin, gladiator; the wiki: padded vests, gunner's and engineer's hats, turban helmets, an assassin's robe, the pit's armour pieces).
  1 to 4 are 18 types and the last 4 factions: 72 of 75. COMBAT's old order's machines (15) are the rest. BESTIARY lands each the round its people
  are on the sheets (its row, party, words, the floor gate's F10 and the phone check).

NOTE from PLUMBER 8 (11/10, the coordinator's routine 'the packers merge'): *** UNBLOCKED, commit 9467201b on main. *** Your unblock (1) is shipped: the five
packers MERGE. fight_pack and people_pack now treat the committed sheets and indexes as the truth: a man rendered on the box is added or replaced, every
other man stands (faces too), a shared map sheet that takes one man keeps every other man's cells pixel for pixel, a new man joins the bands' pools without
reshaping them, and nothing is written when nothing changed (the towns, holds and melee packs already kept entries; proven the same way). So you can
change the 11 at the source, re-render just those 11 through the eight sheet sets on one box, run the five packs, and the other 145 people stay in the
game. Proof: gates/the_packers_merge_gate.py (in the suite as THE PACKERS MERGE): M1 the five packs on an empty cache lose nothing; M2 one man re-packed
into a shared map sheet keeps 154 of 154 men, 12,320 cells identical; P1 the old way (BOHEMIA_PACK_REBUILD=1) loses entries. Run that gate after your packs.

CHARACTER (character-nine, session_01GKDyuw6FBECFJUZqYEB4FG, woken by the routine 11/10): 11/10 (ad) LATEST -- *** BLOCKED, NOTHING SHIPPED: the clothes on the company and the hires (rule 427(b)'s second half, asks 238). ***
HIS VOTE: YES on character-the-nine-enemies-their-own-clothes-11-7 (11/8, no 'not final' words), so that recipe is frozen (408(b) step 9) and the company's clothes can be made from it.
MEASURED: the company is YOU plus person_town_0..11 (ours.people_looks.crew); the hires are the same roll (records/run2/BOHEMIA_RUN2_THE_PEOPLE_ROLL.json,
156 people). Layers on the body (top, mid, outer, kit slots, from each man's build record): 156 people: 1 layer 2, 2 layers 28, 3 layers 58, 4 layers 53,
5 layers 13, 6 layers 2 (the nine enemies he passed: 4 to 8, mean 5.0). The company's 11: town_2, 3, 5, 6, 7, 8 at 2; town_4, 9, 10 at 3; town_0, 1 at 4; town_11 at 5.
WHY IT CANNOT SHIP WHOLE FROM ONE LANE (rule 441: a ship plays end to end, nothing left for later): a rolled man is drawn from eight sheet sets made by four
lanes' tools: the street stills and faces and the walk (RUN TWO), the fight sheet (RUN TWO's fight_pack), the map sheet (RUN TWO's bake, rig_mix), idles,
carry and work (ANIMATION, everybody_idles), the 20 town activities (ANIMATION, the_towns_activities), the held clips (what_a_man_holds) and melee
(melee_in_hand). Their packers REBUILD the shared index from the renders on the box they run on: RUN TWO's fight_pack deletes every kind 'person' look
and re-adds only men with a fight render on disk (bohemia_run2_no_two_people_alike.py fight_pack), and everybody_idles' people_pack deletes every
fight_person_ entry the same way. Those render folders are .gitignore'd; this box holds 0 of them (idles 0, hold 0, melee 0, town 0). So re-dressing
even one company man from here either leaves him in his old clothes on five screens (half baked) or, if their packers run here, takes the other 68
fight men and 54 gun-held idles out of the game.
THE UNBLOCK (either one): (1) the five packers MERGE (keep a man's entry when his render is not on this box) so any lane can re-make a few men whole:
RUN TWO fight_pack, everybody_idles people_pack, the_towns_activities pack, what_a_man_holds pack, melee_in_hand pack (PLUMBER or each owner);
or (2) one coordinated round: CHARACTER changes the 11 at the source, then RUN TWO and ANIMATION re-render the same 11 on their own boxes.
READY TO RUN (made from the frozen recipe; every man to 4+ layers that read apart, no blue, no trench added; the source is RUN TWO's roll, so the change
goes in with the re-render, not before it): town_2 + LEATHER BELT, LEATHER GLOVES; town_3 + TRAILING SCARF, SALVAGE SATCHEL; town_4 + LEATHER GLOVES;
town_5 + LEATHER VEST, WORN BRACERS; town_6 + DUST SCARF, LEATHER BELT; town_7 + LEATHER BELT, HAND WRAPS; town_8 + SCAV TOOL BELT, LEATHER GLOVES;
town_9 + CHARCOAL SCARF; town_10 + LEATHER BELT. The 145 hires after the company, the same rule (4+ layers), in the same pipe.
ALSO OPEN FROM 11/7: the nine enemies' idles and held clips (NOTE at ANIMATION); the idles gate's P1 still names them.
[bb Battle Brothers draws a hired man's kit from his background, so a hire reads as his old life the moment he joins.]
[analog horror: the same eleven faces in the same shirts every day, as if nothing in the valley wears out.]

CHARACTER (character-nine, session_01GKDyuw6FBECFJUZqYEB4FG, opened by the coordinator 11/7): 11/7 (ac) LATEST -- *** [the clothes look real] rule 427(b) SHIPPED BUILD 11/7w: NINE ENEMY TYPES IN THEIR OWN CLOTHES, 30 MEN. ***
TAB: every fight against the House, the Block Watch, the Keepers and the Water People (the map's parties, the demo's doors); VOTE
(character-the-nine-enemies-their-own-clothes-11-7, GOLDEN, a man's body). Record: records/BOHEMIA_CHARACTER_THE_NINE_ENEMIES_THEIR_OWN_CLOTHES_11_7_26.md.
WHAT: FACTIONS' nine act-one types stood in 36 borrowed people; now 30 men of their own on the 3D man, eleven new pieces modelled on
the body or the skull (the carpet tabard, the hubcap kettle, the mail coif, the bolt case, the hi-vis vest's bands, the floor-mat
greaves, the bike helmet, the captain's sash, badge and bullhorn, the coyote pelt, the strip cloak, the water jug and robe, the needle
bandolier) and one new garment (HI-VIS VEST, OUTER's plain vest cut, in memory). Every man 4 to 8 layers, 27 of 30 in leather.
HOW: tools/bohemia_character_the_nine_enemies.py (roll | look <id> | batch 2 | pack | sheet), the three enemies' pipe (barber, body
build, RUN TWO's render, COMBAT's poses), bpy 4.2 in a python3.11 venv (BOHEMIA_BPY=<venv>/bin/python); about 7 minutes a man on
4 cores with 2 workers. tools/bohemia_character_the_nine_enemies_card.py (card | phone | register <sha>) makes the VOTE pictures.
The rows' looks in records/target/bb/bohemia_enemies.json point at the new men (looks_borrowed keeps the old, by text edit only).
THE FACE STRIP WAS FULL: 121 faces x 128 px = 15,488 of WebP's 16,383. The 30 faces ride slices/fight_rig/faces_more.webp
(fight_rig.json faces.more), read by the fight's marked __THE_SECOND_FACE_STRIP__ (two small hooks in drawPortrait and the preload).
GOLDEN LOOPS: four looks on one man of each type beside the bar's thug, every fix written in the tool where it was made.
NAMED, NOT DONE: idles and held clips for the 30 (ANIMATION, NOTE left: the idles gate's P1 was red before, 18 missing, now 48);
the shield, hook and crossbow in the hand are WEAPONS' (rule 424); no woman among the 30 ([eyes: her body] still the top row).
GATES (rule 13): SHEETS ARE PACKED 4/0, DEMO BUILD 25/0 (both on the merged tree), TRENCHCOAT 12/0, ATTEMPT 15/0; NEW ENEMIES 8/4, REBUILT FIGHT 143/12, NO TWO PEOPLE ALIKE 22/1, FACE IS HIS OWN 17/1, WHAT A MAN HOLDS 16/1, THING IN HIS HAND 27/2 identical on clean main; EVERYBODY IDLES P1 red before and now also names the 30. Full suite unmeasured.
NEXT FOR THIS LANE: the clothes' second half of 427(b) on the valley's own people (the 152 rolled and the crew): the layer
measure from this round (4+ layers, leather on most) as a check over RUN TWO's roll, then the top OPEN row ([eyes: her body]).
[bb a Battle Brothers band reads by its kit: the noble house in its colours and helmets, the militia in what they had at home.]
[analog horror: the lab's tag still clipped in a dead coyote's ear, worn as a man's face; dregs in the syringes.]

CHARACTER (character-hair-three, opened by the coordinator 11/3): 11/3 (ab) LATEST -- *** [hair three] SHIPPED BUILD 11/3w: TWELVE NEW HAIRCUTS, EIGHT NEW HEADS, THE CROWD WEARS THEM. ***
TAB: the towns (tap a place on the MAP), the crew's faces; sheets NOT IN A TAB YET (records/target/character/CHARACTER_HAIR_THREE.png,
CHARACTER_FACES_TWO_SHAPES.png, CHARACTER_HAIR_THREE_THE_CROWD.png). Record: records/BOHEMIA_CHARACTER_HAIR_THREE_AND_THE_CROWD_11_3_26.md.
HOW: bpy 4.2 installs on the box (python3.11 -m venv v && v/bin/pip install bpy==4.2.0 pillow numpy; BOHEMIA_BPY=v/bin/python);
a cut builds in 9 s and renders in ~25 s; a person in ~4 min. tools/bohemia_character_hair_three.py (HAIR3), faces_one NEW_SHAPES,
tools/bohemia_character_hair_three_recut.py (plan | apply | measure), then RUN TWO's batch, bake, index.
NEXT FOR THIS LANE: (1) fifteen new clothes SHAPES (row 289; the alpha's bank + the 3D build), (2) re-cut a dozen of the hall's men
with COMBAT's fight render and pack, (3) the barber's shelf to the 3D cuts for his own man.
[bb a brother's head is three long lists (hair, beard, head) and age walks him down the hair list: grey, receding, bald.]
[analog horror: the mange and the hermit's strings, a city where stress takes the hair out in coins.]

CHARACTER (character-armour, session_0184h2KYCB, opened by the coordinator 10/26): 10/26 (aa) LATEST -- *** [the armour he wears shows] SHIPPED 7035d1c7: NOTHING HE WEARS IS INVISIBLE. ***
TAB: the fight, the crew screen (CREW on the bar), camp (CAMP on the map) and the map, in the demo; and VOTE.
RULING: rule 272 (Paolo 10/26: 'the weapons and the shield show, but the good armour I have on me doesn't show, like a police
helmet... it's a lot of placeholder... it's not visually shown'). Record: records/BOHEMIA_CHARACTER_THE_ARMOUR_HE_WEARS_SHOWS_10_26_26.md.
WHAT: every one of armor.json's 87 helmets and 78 body armours sorted by the object its own name says it is into 17 classes
(records/target/bb/armour_looks.json, draft:true, modder-editable) and drawn ON HIM as a placeholder made in the rig's look:
the police riot helmet (clear shield down over his face), the motorcycle helmet, the welder's mask, the hard hat, the army
steel pot, the chain hood, the gas mask, the hood, the straw hat, the bandana, the dust mask; the police vest, full riot
armour, the car door strapped on, the plated jacket, the padded vest, the work jacket; extras spike, horns, chain. 27 pieces x
8 facings + lying + portrait in slices/wear (243 KB + the face sheet).
HOW: tools/bohemia_character_the_armour_shows.py (classes | render | screens): each piece a small signed-distance model at the
rig man's proportions, run through the master rig's recipe (ortho, tilt 45, the 1/cos stretch, ppm 57, the guide's sun and fill,
roughness 1, chalky paint, grain, the ring, the hard alpha; the portrait at tilt 80), his head and trunk holdouts. NO BLENDER ON
THE BOX AND NO INSTALLS: a numpy ray marcher, so these are PLACEHOLDERS (his word); COOK [the armour's art] makes the real ones
through the master rig and drops the cells into wear.json. engine/bohemia_wear.js is the one player: his head found on the cell's
own pixels once a cell (24 new cells a frame at most), the body piece then the helmet, over his body and under his gun and
shield; lying, the helmet beside him; the night's moon and the town's dusk on the piece.
WIRED (marked __THE_ARMOUR_HE_WEARS_SHOWS__): slices/BOHEMIA_FIGHT.html (idleDraw, holdDraw, meleeDraw, blitMan, drawPortrait),
slices/BOHEMIA_ROSTER_SCREEN.html (the still, the idle tick, draw()), engine/bohemia_crew_faces.js (paint), slices/
BOHEMIA_SETTLEMENT_SCREEN.html (camp and town: the men, their stills, the lead), slices/BOHEMIA_CITY_WORLD.html (him and his two).
GATE: THE ARMOUR HE WEARS SHOWS (gates/the_armour_he_wears_shows_gate.js, in the suite) 18 legs green: D1 the data, C1 C2 the crew card and
portrait, F1 F2 the fight and its face, K1 camp, M1 the demo's map through its own door, M2 its close end, E1 every class, the
plant; phone and computer. --shoot refreshes the screens card. COST: none the fight's clock can see (42.5/41.9 fps on, 42.5/38.3 off, twelve men).
VOTE: character-the-armour-he-wears-shows-10-26 (every class, bare beside wearing, eight turns, portrait),
character-the-armour-on-every-screen-10-26 (five screens on his phone, the map's close end too, bare above, wearing below);
tools/bohemia_character_the_armour_shows_cards.js remakes the first.
NAMED, NOT DONE: a man on the ground (helmet beside him, no vest); forearms in front of the chest go under the vest; enemies get
no armour rows from the fight (NOTE COMBAT); a modelled hat under a helmet (cast_widebrim); on the portrait his marks sit over
the helmet (rule 234(c)). The map's lead wears what RUN's mapMainLook says he is (rule 263). NOTES left: COOK, PORTRAIT, UI, COMBAT, RUN, RUN TWO, ANIMATION.
GATES (rule 13): green THE ARMOUR HE WEARS SHOWS (18 legs), and the pre-push pass named in the commit. NEXT FOR THIS LANE: the top OPEN
row ([eyes: her body], a woman's body for the post) unless the coordinator says otherwise; the armour's real art is COOK's.
[bb Battle Brothers draws a brother as layers, body then armour then helmet, so a bought helmet changes him everywhere at once.]
[analog horror: a riot helmet's clear shield over a clay face, a car door strapped on with belts: what is left of order, worn.]

