# NEON ONE: THE TOWNS GET A LITTLE CYBERPUNK (12/15/26)

VAMILY rule 651, ask row 1189. TAB: RUN (any main town).

## HIS WORDS (Paolo 12/15)
'I'm fucking with the vibes of everything we've done so far. It really is giving economic apocalypse. I'm getting that. But maybe in all
the settlements... we can just start with the settlements. Maybe like there's like, just give like the buildings like cyberpunk like
accessories. I don't know. That would make sense in our world. You know, I don't want it to look like steampunk shit, but like, you know,
Cyberpunk 2077, like just start off by giving, you know, 1 or 2 building accessories or like, you know, whatever, floor accessories or
something... just each different main settlement'

CYBERPUNK 2077 is named for this one department: the settlements' dressing (how 2050 hardware sits bolted onto an old building), never
its story, names, art or words. Nothing of it was copied; every piece below is real 2020s hardware the crash left half working.

## WHAT SHIPPED (BUILD 12/15b - THE TOWNS GET A LITTLE CYBERPUNK)
Every main town (the thirteen faction seats; Custom is his own place, YOUR PLACE TWO's ground) wears one piece of its own, the Network
and the Anarchists two (fifteen in all; the Anarchists' stage sits low in the upright picture, so their second hangs where the phone
upright opens). Each is in its faction's colour (COLOUR IS TERRITORY, the wardrobe's hex) and has its faction's own reason (rule 651(b)).

| Town | Piece | Where | Why it is there (draft:true) |
|---|---|---|---|
| Caravans | THE CHARGE RACK | against the truck stop's front, a patch of solar shingles on its roof, the cable up the wall | They sell charge by the battery: thirteen car batteries on clips, each one's charge climbing in three green lights, the price per charge in dead-segment amber digits on top. |
| Cartel | THE DRONE DOCK | on the garage roof | Their supply runs over the Caravan routes by drone: a matte black quad with a taped payload on a charcoal pad, a red ring chasing round it, a swap box beside it, an antenna. |
| Remnants | THE WATCH UNIT | on the low block's roof | What is left of the police kept a mobile surveillance unit (the trailers parked in Las Vegas lots now): an olive cabinet, a solar panel, a mast, a camera pod with an IR ring, two floodlights (one dead), a light bar with the blue gone and the red going round. |
| Network | THE EYES | the clinic's corner, up high | Three box cameras and a smoked dome on a bracket, teal rings round the lenses, red eyes recording; a teal junction box low on the wall and the cable bundle up to the cameras and down to the street. |
| Network | THE HOLO-AD | on the tall block's roof | A projector still throws the Network's ad into the air: a teal pane of static and scanlines, the eye rolling through it, dropping out a beat in nine. |
| Mob | THE STATIC SCREEN | over two windows of the hotel's top floor | The Strip's screens were the Mob's: a charcoal frame of bulbs (a third dead, the rest chasing) round a screen gone to warm static, the dice rolling through it, a dead quarter. |
| Church | THE CANDLE-LIT SCREEN | over a boarded window on the barber's block | A dead city screen with a car battery on the plank shelf under it and candles all along: a gold cross nobody sent comes and goes through the snow, and they keep it lit. |
| Reds | THE TICKER | across the bank's entablature, over the columns | The bank's stock ticker still scrolls the rates in red, three sections dead: 'BATTERY 1.00   CHARGE 0.25   LOANS 4% A DAY   WATER 12   BREAD 3   YOUR DEBT IS AN ASSET' to a town with no market. |
| Blues | THE WATER KIOSK | in front of the warehouse dock | They share water: a blue strip-mall water kiosk (the valley's own Watermill boxes), a drop lit on its face, a jug left in the nook, a card reader's green light, shingles on its roof, a hose. |
| Anarchists | THE DEAD CHANNEL WALL | on the stage deck | Mismatched televisions and monitors on brown milk crates between two speakers: static, colour bars, a rolling bar, one dead, whatever the generator can feed. |
| Anarchists | THE PIRATE MAST | clamped to the porch house's corner, up over its roof | They broadcast: a salvaged dish turned to the sky with its feed horn, two whips, a red beacon for no aircraft, a sprayed box half way up with its on-air lamp lit, the rig on a car battery at the foot. |
| Colorful | THE NEON HEART | on the hall's sign band | One heart in bent green tube, its lower right run dead and its broken end hanging, buzzing out a key in eleven. A shape, never a letter or a number. |
| Trades | THE PATCHED ROOF | on the barber shed's roof | The guild builds solar for everyone and its own roof shows it: forty mismatched shingles, two missing, one cracked, cable taped along the seams, a junction box, and an orange work drone charging on its perch. |
| Homeless | THE GRATE | at a pillar of the culvert | A cable bundle goes down a storm grate and up a pillar into a padlocked humming box. At night teal light leaks up through the slats: the Network's servers, under the people who do not know they are there. |
| Volunteers | THE COLD BOX | by the hospital tent's door | A solar vaccine fridge, its panel on a pole, the display holding 4.0 degrees, a car battery at its foot. The one thing they will not let die. |

PROOF: records/target/neon_one/NEON_ONE_EVERY_TOWN_ITS_PIECE_12_15.webp (every piece on its town's side-on picture, by day and by night,
the still pictures before the live parts are drawn over them).

## HOW IT IS MADE
- MODELLED, NOT PAINTED: tools/bohemia_neon_one_the_towns_get_a_little_cyberpunk_12_15_26.py builds every piece in Blender (bpy 4.2)
  from its parts and renders it through the master rig's one sun, film and wear at the source (source_pass, dent_pass), at the TOWN
  pictures' own camera: orthographic, tilted 45, turned 0, 42.9167 pixels a metre, heights stretched 1/cos(tilt), exactly as COOK
  EIGHT's towns. So a piece is the same pixel and the same light as the wall it hangs on. Glass, solar cells and smoked domes keep
  their gloss (the dust pass would turn them to concrete).
- TWICE: by day, and by night (COOK EIGHT's night: the sun x0.045 and blue, the sky x0.08, the lit parts burning, each piece lit by its
  own light). Each piece's shadow is caught on the wall, roof or ground it stands on (a shadow catcher), so only its shadow lands in
  the picture.
- PLACED BY THE BUILDING: each piece hangs off a building of its town's plan (a glide piece of settlement_ground.json), offset in the
  picture's pixels from that building's foot, so the side-on picture (a laptop, a phone on its side) and the three upright ones (a
  phone upright, the phone's corner left or right) each carry it in the right place. A picture that clears that building for the
  phone's corner carries none; none was cleared.
- WHAT MOVES IS LIVE (slices/bohemia_neon_pieces.js, called by the town screen after the picture and the trait looks, before the
  people, and inside the turn when the town glides): the ticker's words scroll in a 5x7 LED face from the words by id (rule 644,
  slices/neon_pieces/neon_pieces.json words.en, draft:true); static at the glass's own pixel with tape streaks and a tracking band;
  the cross through the snow; the holo's eye; the dice; colour bars; red recording eyes; the charge climbing a battery; the pad's
  chasing ring; the police bar; candle flames; the neon buzzing; and every glow at night. 120 BPM, three keys a beat.
- NOTHING UNTIL IT IS ITSELF (standing screen law 15): a piece whose picture is not in is not drawn, and its other light is asked
  at the same moment so a dusk never waits.
- 30 pictures, about 320 KB in all, lossless webp; the json 38 KB, asked only when a town screen loads.

## NEVER STEAMPUNK (rule 651(c))
No gear, cog, show pipe, valve wheel, gauge dial, rivet band, clockwork or anything Victorian in any part. Every material is recorded
with its colour and metalness: no metal reads as brass, bronze or copper (the yellow cable in the Network's bundle was swapped for a
blue one because its pixels read as brass at 4.2%). Everything is powder-coated steel, rubber, plastic, glass, cells and light.

## THE GATE: THE TOWNS GET A LITTLE CYBERPUNK (gates/the_towns_get_a_little_cyberpunk_gate.js)
A every main town carries one or two pieces with both pictures, a name, a reason, its faction's hex, its paint in the faction's hue,
the light-coloured ones carrying their colour, placed inside its side-on and upright pictures, its words by id. S no steampunk part or
material, no brass-coloured metal; *** PLANTED RED *** a piece with a brass gear fails the material test, and a brass gear laid over a
picture fails the pixel test (27.2% against a 1.5% ceiling; the real pieces' worst is 0.05%). B on the real town screen, the phone upright
(390x844) and the laptop (1920x1080) on the screen's own page, and the phone on its side (844x390) IN THE GAME (the screen's own page
frames only the street band sideways, which is not what he sees), by day and by night: every main town draws every piece its picture
carries, live, and the frame with the pieces differs from the frame without them (BohemiaNeonPieces.on = false); no page error. C the screen wiring, law 15, the tool, this record,
the stamp, the suite.

## CHECKED FROM HIS LATE SAVE (day 52, 44,000 batteries, ten killers), ON ALL THREE GLASSES
tools/bohemia_coordinator_late_save_eyes.js widescreen / phone_portrait / phone_landscape: each of the thirteen towns opened off the map
and shot. Every town drew its pieces (__NEON: caravans_rack, cartel_dock, remnants_watch, network_eyes + network_holo, mob_blade,
church_screen, reds_ticker, blues_water, anarchists_wall + anarchists_mast (the mast added after this walk), colorful_neon, trades_roof, homeless_grate, volunteers_cold), no page error.
Looked at by eye: the Reds' ticker is read on the phone upright ('WATER 12 ... BREAD 3 ... YOUR DEB'); the holo's eye reads as light
in the air; the church's cross comes through the snow over the candles; the Caravans' digits and charge lights read on the laptop.
The night pictures were checked on the town screen itself at the three sizes (the gate's B legs and the proofs below).

## FOUND, NOT MINE (routed to the coordinator)
A town never turns to its night picture in play: the map's town-open message carries the hour but not the night (slices/
BOHEMIA_CITY_WORLD.html loopPostOpen, 'the town's night look is not this lane's'), so view.night only changes while he heals there
(townRest) or in a camp. Measured: the late save opened at 23:00 drew every town by day. The night pictures (COOK EIGHT's, and these
pieces' glow) exist and draw when the screen is told it is night. One line for whoever owns the town's clock.

## [bb ...] Battle Brothers' town screens are painted scenes dressed for their trade and their region (the northern towns' furs and
smoke, the southern cities' awnings and lamps), dressing with no tap that tells you where you are before you read a word. These pieces
are the same: dressing, no tap, no word but the ticker's and the digits', each one tells you whose town it is.

## [analog horror ...] The ticker scrolls rates to a town with no market. The camera's red eye records a street nobody walks. The holo-ad
throws an eye into the air for nobody, and drops out. The church's cross is a signal nobody sent. The cold box keeps four degrees for
vaccines nobody makes. And teal light leaks up a storm grate from servers the people sleeping above it do not know are there.

## NEXT (only when he asks, rule 651(d): 'start with the main settlements; more only when he asks')
- A second piece for the towns with one, ground pieces in the street, the region's places and the camps.
- The town's night look in play (above) is the piece that would make the glow land for him.
