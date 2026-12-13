# HOME BASE FOURTEEN: THE BUILD SCREEN, THE STALL AND THE BOARD AT HIS PLACE (12/13/26)

Lane HOME BASE FOURTEEN. VAMILY ask rows 1134 and 1135; rule 639 (b) and (c); rules 632, 633, 611, 568, 343, 526, 238;
his standing screen laws (records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md).

His words (Paolo 12/13):
- 'Bro, I pull up to my own settlement and I can't even buy a single thing of food or medicine. Are you insane? Is there a reason
  for that? There better be a big fucking brain reason. Otherwise, it's just very annoying and it doesn't feel rewarding to come home.'
- 'Bro, the settlement building is so broken. It doesn't like recognize that a building's already there. It keeps saying build more,
  and then I click it, and then it gives me things to switch it out to, or I don't see the upgrade button. I don't see nothing.'
- 'When can I get jobs at my settlement? Is that a thing? Should I kill a boss, a certain boss first, or what?'

This page is STEP 1: every case reproduced BY PLAY before any fix, with its cause. STEP 2 (the fix) and STEP 3 (the after shots)
are sections 4 and 5, added when they land.

## 1. HOW IT WAS PLAYED

`node tools/bohemia_home_base_fourteen_shots.js --tag before` (new). The DEMO on a phone held upright (390x844), on its side
(844x390) and his 1920x1080 laptop (standing screen law 17, mouse clicks). A new game, the crew named LOS PERROS at the door (a real
fill), then HIS STATE from ENDGAME ONE's day-52 company: day 52, 40,000 batteries, him and nine hired killers (12 men), 2,700
followers. His place planted next to him through the map's own BohemiaHomeMap.plantAt. Then on his place, BY REAL TAPS on the glass:
the walk round tapped through; the open ground (BUILD); the first desk and a buy off it; MORE and four more buys (a second garden,
the shed, the vendor stall, the training yard); the night passes on the map (lotWake); he walks back in; the desk again; every built
thing's sheet; BUILD MORE off a built thing; a tap on every one of the twelve plots on the camera; the stall. Every visible word is
read back into before_words_<profile>.json. Pictures: records/target/home_base_fourteen/before_*.

## 2. WHAT HE SAW, CASE BY CASE, AND WHY

### CASE A. 'It doesn't recognize that a building's already there. It keeps saying build more.'

SEEN (before_05, before_06, before_19 to before_21): with two garden beds, a shed and a vendor stall standing, the desk the open
ground opens says 'What goes here, boss? These three help most right now.' and shows TWO tiles (a wall, a water tank). Its MORE is
the whole list of sixteen: WALL, WATER TANK, SHED, PUMP HOUSE, GARDEN BED, FIELDS, SEED STORE, THE VAT, THE COLD ROOM, SOLAR PANEL,
VENDOR STALL, ROOF, TRAINING YARD, FORGE, LOOKOUT, GRINDER. The shed, the garden bed and the vendor stall are offered again exactly
as if none stood; nothing on the desk says one stands, what rank it is or what is next for it. A first run bought THREE WALLS in a row
off MORE (each tap took the first tile). The sheet of every built thing ends in BUILD MORE ('the plan, what goes up').

CAUSES:
1. The desk is a list of KINDS, not of HIS BUILDINGS. buildSheet() draws BohemiaLotBuild.list(site) (every kind the lot book knows)
   and homePlaceRows() (his own buildings); neither row reads what stands. Only the old 'Standing: ...' line knew, and at his place
   it is not appended (`if(!(S.home && S.home.planted)) body.appendChild(sl)`). So a built kind is offered as if new, a second and
   a third of it go up, and nothing says what he has.
2. BUILD MORE is on every built thing's sheet and opens the same desk.

### CASE B. 'And then I click it, and then it gives me things to switch it out to.'

SEEN (before_07 then before_08): he taps his garden bed on the camera; its sheet says 'The garden bed, we put it up. It stands.'
with BUILD MORE and CLEAR 1 right under it. He taps BUILD MORE: the sheet turns into 'What goes here, boss? These three help most
right now.' with a wall and a water tank. Read from the garden's own sheet, 'what goes HERE' over two other buildings is a swap: the
garden comes down, one of these goes up. CLEAR (it comes down, nothing back) sits one row under BUILD MORE on the same sheet, which
says the same thing louder.

CAUSES:
1. The desk's line is written for an empty plot (HOME BASE TWELVE's pains.line 'What goes here, boss?') and BUILD MORE opens it from
   a STANDING building's sheet, so the words point at the building he is looking at.
2. CLEAR is a one-tap tear-down sitting on the building's sheet beside BUILD MORE, never asked twice.

### CASE C. 'Or I don't see the upgrade button. I don't see nothing.'

SEEN (before_07, before_09, before_18): the garden bed's sheet has no rank, no NEXT, no upgrade: BUILD MORE, CLEAR 1, MOVE PAINT
SIGN. The same for a wall and a water tank. The SHED is worse: a tap on the built shed on the camera opens GUNS AND PLATE, the gun
shop (SERGIO MERCADO, THEIR SHELF, a 36-cell bag), and the shed's upgrade is the last row under the bag, reading
'MAKE IT {WHAT}   {N} BATTERIES · {D} DAYS · {LINE}' and beside it 'DROP IT OFF   IN THE SHED: {N} OF LOS PERROS''.

CAUSES:
1. ONLY FIVE OF SIXTEEN THINGS HAVE RANKS. home_base.json ranks.things holds yard, forge, lookout, shed, roof (HOME BASE TEN). The
   garden, the wall, the water tank, the pump, the fields, the solar panel, the vendor stall and the rest have no rank at all, so
   their sheets have nothing to show: no upgrade and no 'as big as it gets' either. He cannot tell 'there is no upgrade' from
   'the upgrade button is hidden'.
2. THE UPGRADE'S WORDS ARE BROKEN BY A NAME CLASH. The settlement screen has TWO functions called homeFill: HOME BASE TEN's
   (line ~2829, homeFill(t, o): fills {what} {n} {d} {line} from an object) and HOME BASE TWELVE's (line ~7911, homeFill(line):
   fills {of} {title} {next} from his company). In one script the later declaration wins, so every caller of the first one (the rank
   row, the storehouse, the cool place, the rank's 'paid' and 'short' lines) gets the second: {what}, {n}, {d} and {line} are never
   filled and {of} becomes 'LOS PERROS'' (his company's possessive) where it meant the shed's room. The rank button says
   MAKE IT {WHAT}. Measured: HOME BASE TEN's own gate checked the words before TWELVE's function landed.
3. A BUILDING THAT HOUSES A SHOP IS THE SHOP. At his place the shed's door is GUNS AND PLATE (rule 445(b): the shed's bench opens
   MEND), the roof's is the clinic, the vendor stall's is the stall (VAR.bareShopOf). A tap on the shed opens the shop, and the
   shed's own rank lands at the very bottom of the shop's sheet (homeRankShopRow), under the shelf and the whole bag: off the glass
   on its side, at the bottom of a long scroll upright.
4. THE TRAINING YARD, FORGE AND LOOKOUT (three of the five that rank) are LOCKED on a day-52 save that has not let a man go or met
   their followers (rule 497): before_06 shows them red. So on his save the only thing that ranks at all is the shed, and the shed's
   button is case 3 under case 2.

### CASE D. Front-row plots offer nothing he can press.

SEEN (before_10 to before_13): a tap on any of the four front plots opens the desk with a wall and 'WATER TANK GOES FURTHER BACK'
greyed. Earlier (the first run, before anything bigger stood) a front plot offered two greyed tiles and nothing else.

CAUSE: the camera's rows (rule 354(i): a front plot holds only what is low enough not to hide the plots behind) grey a pick AFTER
the desk is chosen; the three are picked without asking whether they fit the plot he tapped. 'These three' is often two (the third
pick is a kind the lot list does not draw) and sometimes zero he can press.

### CASE E. 'I can't even buy a single thing of food or medicine.'

SEEN (before_04, keys at his place: build, h0 to h3): on his planted place, before he builds a VENDOR STALL, there is NO STALL and NO
CLINIC on the screen at all: the doors are the open ground and his own buildings. A town's stall sells food and water (2), a dose of
meds and six rounds; his place sells nothing. After the vendor stall stands (before_21, before_22) GARRETT HARGROVE AT THE STALL sells
food, meds, rounds and tape, so the machinery works: it is just locked behind a build he has no reason to know is 'the food'.

CAUSES:
1. 'WHAT YOU BUILD OPENS A DOOR' (HOME BASE 11/11, rule 445(b)): at his place the stall stays shut until a vendor stall stands, the
   clinic until a roof. home_base.json opens.stall / opens.clinic.
2. The vendor stall is EARNED (rule 497): 100 CLOUT, or a caravan run, or Memo the trader hired; the roof needs somebody living
   there. A day-52 company has the clout, but the vendor stall is tile eleven of sixteen on MORE, its line is 'people come to trade',
   and nothing anywhere says 'this is where food and medicine come from'.
3. A shut door at his place is not even a door: the camera draws doors only for what stands, so he never meets the stall's 'Nobody
   trades here yet' line either. Rule 639(b) (12/13, newer than 445(b) 11/10 and 497 11/28; newest date wins): his place has its stall
   FROM THE START.

### CASE F. 'When can I get jobs at my settlement?'

SEEN: no board, no client, no job at his place at any point (BohemiaSettlement.campView().boardKey null; no 'board' key in its doors).

CAUSES:
1. His place has no board door. The cork board place was killed with HOME BASE's 'his impact' (rule 466(b), 11/21: 'get this AI slop
   out of my face'), and homeThingsHere() still skips any place called 'board'. Nothing replaced it.
2. The jobs exist only at towns: BohemiaBoardShelf deals each place's board from the act-one shelf by its tier, and the map lists his
   place among the bases, but his place's screen draws no door that opens it. There is no work of his place's own (his people, his
   neighbours) in any data file.
3. Nothing says when or how jobs come: no boss, no rank, no line. Rule 639(c): the first job is there the day he plants.

### Also seen on the way (not his words, named for the fix)

- The top bar reads DAY 1 11:00 while the camera's stamp reads DAY 54 (the bar's clock is the shell's; the save was set through the
  map's DAY). Measured on a set save only; not touched here.

## 2b. HOW THE GAMES HE NAMED DO IT (rule 556: research first; only the games named for this)

- BATTLE BROTHERS' RETINUE (the camp lane's library, reference/library/grok/wiki): five chairs at the fire. An empty chair shows
  it is empty and what could sit there; a filled chair shows WHO sits there and WHAT he does, always; you never 'build' a second
  Quartermaster over the first; replacing one is its own deliberate act ('dismiss', asked). The lesson for us: a built building's
  sheet is the chair with the man in it: what it is, what it does now, what is next; the empty lot is the empty chair.
- BATTLE BROTHERS' TOWNS: every town of any size sells provisions (the marketplace: food, medicine, ammunition, tools) and posts
  contracts at its notice board; a small village has a small shelf and one contract, a city more. There is no town where you
  cannot buy food. Ours: his place is a town of his own (rule 343(a): 'the same real estate as the other settlements'), so it
  has a stall and work from the day it exists, small, and grows.
- STARDEW VALLEY'S OWN PLACE (rule 343, feel only): what you built is what you see, and walking up to a building tells you what it
  is and lets you upgrade it there (Robin's upgrades are bought for a building that already stands, never by placing a second one
  on top). What your place makes waits for you when you come home (the shipping bin, the barn's produce): coming home pays.

## 3. WHAT THE FIX MUST DO (STEP 2, after HOME BASE THIRTEEN lands)

(a) THE BUILD SCREEN TELLS THE TRUTH: a built building's sheet always says it stands, its rank and its NEXT (the upgrade, its price
and time, one tap) or AS BIG AS IT GETS; the one homeFill; a building that houses a shop shows its own sheet first with the shop one
tap away, never the shop with the building buried under it; 'build more' only offers what fits an empty lot and never lands on a
standing building; CLEAR asks once. Battle Brothers' retinue (a seat filled shows who sits there and what he does), Stardew's own
place (rule 343: what stands is what you see).
(b) THE STALL FROM THE START: his place sells food, water and medicine the day he plants (the stall's own code, STORE THREE's lists),
at fair prices, more stock as it ranks up, plus what his own buildings make for free.
(c) THE BOARD FROM THE START: his people and the neighbours bring work to his gate, through the game's own contract machinery; at
least one job the day he plants; more and better as the place ranks and as bosses fall nearby; morbid realistic (rule 526).
