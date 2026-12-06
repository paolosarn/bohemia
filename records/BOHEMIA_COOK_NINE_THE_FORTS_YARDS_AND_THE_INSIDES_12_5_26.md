# COOK NINE: THE FORTS GET THEIR YARDS, THE SAME-TOWN FRAME WALK, AND SEVEN STAND-IN INSIDES FINISHED (12/5/26)

COOK EIGHT's NEXT (handoffs/COOK_FIVE.md, its 12/4 block), in order, at full effort: (1) the Cartel, Mob and Network uprights re-laid so a
yard fits, then their yards; (2) a same-town paired frame walk; (3) COOK SEVEN's list, finished art where a stand-in stands. VAMILY rules
480(b)(c), 482, 495, 499(h), 503, 510(g), 512 (every picture inside the site's and the first download's budgets), 441, 461(c).
Builds: 12/5v THE MOB AND THE NETWORK GET THEIR YARDS (18f0412fc); 12/5x THE CARTEL'S YARD AND THREE INSIDES FINISHED (the battery
farm, the campus, city hall; 36936fb88); 12/5y THE FUEL DEPOT, THE GRANARY AND THE HANGAR FINISHED (f4dd2acb8); 12/6a THE JOBS OFFICE FINISHED.

## (1) THE FORT UPRIGHTS RE-LAID, AND THEIR YARDS
WHY THERE WAS NO ROOM (measured on the scene as the render lays it, every candidate and what blocked it): in the upright picture a yard's
box must stay out of both phone corners (below row 1262 only the strip x 410..614 px, 27.6..32.4 m, is free of them) and out of every
tap's ground; the band between the shop row and the corners is all taps (the stall, the board, the hiring posts, the bar's fire, the lot,
the build ground). So the only ground is the strip, under the bar's fire, and in it:
- the CARTEL's front wall: its middle segment (25.6..32.8 m) stood across it, and the wall was ONE thing measured across its whole run;
- the MOB's casino plaza fountain (6.4 m wide, 26.8..33.2 m), which also stood across BOTH phone corners, so both phone-side pictures
  (what he sees upright) cleared it and showed an empty plaza;
- the NETWORK's container (29.9..36.1 m).
THE RE-LAY, AT THE ROOT (tools/bohemia_cook_every_town_tall_and_wide_10_26_26.py lay_fortress and plan_tall, the one place the fort upright
is laid): the Cartel's wall opens a mouth (26.0..32.8 m), laid as two runs, each its own thing; the Mob's fountain 4.4 m wide and forward
to y 4.4 m, its plaza reaching forward with it (so it now stays on the phone's pictures); the Network's container 3 m right.
THE SPOTS (records/target/cook_town_screens/cook8/spots.json, every check of both compositions green): upright, the training corner (3.3
by 2.4 m) at x 28.17, y 10.0 in all three (the Cartel's in place of its sandbags, the Network's of its cable reels); sideways, the full
yard at the Mob (12.1, 15.5) and the Network (41.6, 17.5) and the 4.6 m yard at the Cartel (25.6, 31.0).
SHIPPED: Mob and Network in 12/5v (16 pictures, every night rendered); the Cartel in 12/5x (its renders are 11.7 GB each on RUN
FIVE's --simplify --no-denoise, alone on the box under a lock). records/target/bb/town_mix.json stations.pictured.train (WORLD 26's list
of the towns whose pictures draw the door) lists them; gates/the_kennel_and_the_yard_open_gate.js S1 is re-aimed to the rule pictured()
keeps: a pictured door opens in every game its town ROLLED the shop (the Network rolls a training hall in 194 games of 500, 39%).
WORLD 26's dead-sign patches stand: the shops' fronts did not move in the re-lay (its check: 104 pictures, 104 atlases, OK).

## (2) THE SAME-TOWN PAIRED FRAME WALK
tools/bohemia_freeze_census.js and tools/bohemia_frame_walk.js take --town Name: the town the walk goes into, pinned (a pinned town not
on the map is said and the map's first walked, never a silent swap). The census took its town from the new game, so COOK EIGHT's before
and after walked Reds and Blues: not a pair. The instrument is the same both ways (the two tools copied into the before tree).
Mob, main b3edb1c6f against 12/5v, two runs each, the demo upright, the CPU slowed four times, nothing else drawing:
                       before                                   now
  map > town           10.3, 6.2 fps (worst 250, 1017 ms)        7.6, 7.8 fps (worst 600, 500 ms)     level inside the box's spread
  town > shop          17.7, 15.9 fps (22, 23 frames over 50)     22.3, 23.1 fps (22, 23 over 50)      better
The box is choppy at every step on both trees (the boot 7 to 10 fps, the map's travel 2 fps): PLUMBER's line, not this picture's.

## (3) SEVEN STAND-IN INSIDES, FINISHED
Tools (one each, ON the chain: tools/bohemia_cook9_the_battery_farm_finished_12_5_26.py ON the ballpark's, the campus ON the battery
farm's, city hall ON the campus's, the fuel depot ON city hall's, the granary ON the fuel depot's, the hangar ON the granary's, the jobs office ON the hangar's), each through the inside kit
(tools/bohemia_cook7_inside_kit.py, which now names the lane that drew a sheet: lane_tag, lane). Every kit is COMBAT FOUR's data file's
own names, laid with no code changed; floors laid from twenty cells; ceilings 'joist' at his 10%.

THE BATTERY FARM (slices/fight_ground/battery/, 430,408 bytes): the hall's sealed concrete with a yellow keep-clear box painted inside every
tile, the tide lines where the sprinklers' water stood, the black scorch of a cell that burned, cable offcuts. Racks a tile long (two runs
back to back, eight shelves of modules, the crews' gaps, one bay burned black up its face, ONE AMBER LIGHT STILL ON), a cooling unit a tile
long with four fan shrouds, an inverter skid, control cabinets with their doors hanging, six pallets of pulled modules with a jack and a
shelf cart, coolant drums and two IBC totes; switchgear a tile long (thirteen sections, the mimic bus, a breaker racked out, a lockout tag),
a transformer with its radiator fins, bushings and conservator, the operators' desk with ONE SCREEN STILL LIT AMBER; the ceiling the truck
stop's roof with ladder cable trays and the sprinkler main. 191 + 193 pieces, 0 stand-ins (was 384), both ways.
THE CAMPUS (slices/fight_ground/campus/, 606,462 bytes): the halls' vinyl tile laid in a checker of 1.5 m blocks (a 30 cm square is one
point on his phone: the first render read as plain slab), half a block off the tile's edge (laid on it, the join read 24.8 against 11.8
allowed). Rows of seats a tile long (22 with tablet arms), the demonstration bench a tile long with its glassware and the projection
screen on its own frame, the lectern with the instructor's table and a rolling whiteboard, AV and lab carts, the bags left where they were
dropped, three vending machines (ONE STILL LIT), two racks of gas cylinders and a hand truck; fume hoods a tile long (ONE SASH HALF DOWN
OVER A FLASK), the stockroom's shelves, an island lab bench a tile wide; the drop ceiling grimed, tiles fallen and water-stained. 186 + 222
pieces, 0 stand-ins (was 408).
CITY HALL (slices/fight_ground/cityhall/, 528,570 bytes): terrazzo with a brass strip inside every tile. The dais a tile long (its
nameplates BLANK, the goosenecks, the council's chairs), the public's seats a tile long, the staff tables and the clerk's cart, the podium
on its riser with the sign-in table and the stanchions, the broadcast cameras (ONE TALLY LIGHT STILL ON), light stands and the AV rack, a
trough of dead ficus; the service counter's glass a tile long, cubicles a tile long, the information desk, the counter's end with the
take-a-number and the queue's belts, five waiting benches and a dry water cooler, two copiers (THE LAST PAGE STILL ON THE GLASS) and a
pallet of paper, two runs of file cabinets with their drawers out; the chamber's acoustic panels, their reveals dark. 170 + 182 pieces,
0 stand-ins (was 352).
THE FUEL DEPOT (slices/fight_ground/fueldepot/, 462,548 bytes; build 12/5y): the terminal's oil-dark concrete, the fuel that never dried in
black pools, trench grates. Mainline pumps on their skids (motor, coupling guard, casing, the valves), a day tank STITCHED WITH BULLET HOLES,
a stain run down from each, the manifold a tile long (its handwheels), valve stands, meter skids, the control desk with its dead screens,
pipes underfoot on sleepers, drums red and olive, one leaking into the slick; at the loading rack tanker trucks a tile long nose to tail,
the loading arm on its gantry with ONE DROP TUBE STILL DOWN A HATCH, jerry cans, the berm; the ceiling the truck stop's roof with the crane
rail and two pipe racks. 180 + 178 pieces, 0 stand-ins both ways. Cover 9.6% (the cans) to 48.4% (the tanker).
THE GRANARY (slices/fight_ground/granary/, 458,014 bytes; build 12/5y): the distribution center's slab with grain trodden into its joints.
Pallet racking a tile long (orange beams on blue uprights, three levels of sacks, the gaps where they were taken), a grain bin with its
auger, seed crates, a forklift with a pallet still on its forks, spilled grain, sandbags with grain sacks among them, THE GUARDS' CAMP
WITH THE TALLY OF THE DAYS SCRATCHED ON A PALLET, AND WHERE IT STOPS; in the cold rooms THE MEDICINE VAULT'S DOOR WITH ITS TEMPERATURE LIGHT
STILL ON, a cold wall with its strip curtain, the refrigeration plant, medicine carts, the dispensing counter behind its grille; the ceiling
the roof with the unit coolers' duct across every bay. 213 + 188 pieces, 0 stand-ins both ways. Cover 9.2% (the sandbags) to 43.4%.
THE HANGAR (slices/fight_ground/hangar/, 678,742 bytes; build 12/5y; tools/bohemia_cook9_the_hangar_finished_12_5_26.py ON the granary's):
the hangar's grey epoxy, tie-down rings on a 6 m grid with their yellow grounding marks, oil and hydraulic fluid dripped, the tug's tyre
arcs, the epoxy lifted in flakes. THE CARGO JET, nose to tail as COMBAT FOUR laid it (N F F F F F F T, seven tiles): a tile of fuselage is
the white skin and the grey belly with ONE BAY'S PANELS OFF (the green-primed frames and stringers, the cargo deck, a container still on
it), two jacks under the belly, the panels stacked beside; the nose with its row of cockpit panes, the forward door open and dark, THE
RADOME SWUNG UP ON ITS HINGE OVER THE DEAD RADAR DISH, the nose gear and its tow bar; the tail with the fin and rudder 13.6 m over the floor,
the stabilizers to the tile's edges, the APU's exhaust, the tail stand. THE WING (w, E) is the wing's bare structure at four metres, its
skin taken off: two spars and four ribs a tile (the first cut's four by six read as a cage on his phone, and its shadow doubled it: the
shadow is kept at 0.3), a jack under each spar, the bowser's hose (the same height at both edges, so it runs on under the next tile), a
drip tray, a work stand, skin panels stacked; an engine tile carries the same structure over a turbofan with ITS FAN COWL DOORS PROPPED
OPEN on their rods. Round it: a tow tractor and its tow bar, a power cart and an air start cart with their cable and duct coiled, towable
boarding stairs, parts carts, a train of three cargo dollies (a container, an empty bed, a netted pallet), the red roll cabinet with a
drawer out and aircraft tyres stacked, a spare engine on its stand under a tarp, its intake capped red, a caged tool crib a tile long, a
munitions trailer of bombs with no stencils and a rack of two missiles; corrugated siding over a curb; the ceiling the roof with banks of
dead high-bay lamps. 162 pieces round the jet, 157 round the two fighters, 0 stand-ins. Cover 10.4% (the carts) and up.
THE JOBS OFFICE (slices/fight_ground/jobsoffice/, 349,034 bytes; build 12/6a; tools/bohemia_cook9_the_jobs_office_finished_12_6_26.py ON the
hangar's): the public floor's grey vinyl, the line's path worn dull, gum, heel scuffs, and THE 2020 STICKERS STILL ON THE FLOOR, yellow
circles six feet apart, worn to their edges; tickets dropped everywhere. The claims hall: city hall's counter glass a tile long (called,
not copied) with A CLOSED PLACARD IN EVERY WINDOW, the counter between the windows on the same line (its flap up, the dead NOW SERVING
board), a bank of twenty blue plastic chairs a tile long facing the windows (a shell broken off), the queue's belts in a switchback (one
post down), three ticket kiosks with THE LAST TICKET STILL IN A SLOT and the NOW SERVING board dead behind them, two caseworkers' desks,
city hall's file cabinets and dead ficus, bins and the bags they overflowed into, the vending machines smashed and one pulled on its
face, and THE LINE THAT NEVER WENT HOME: bedrolls on cardboard, bags, a camp stove, water jugs, shoes set side by side. The resource room:
the job boards a tile long, cork on legs, the postings torn down to their pins and corners; four job-search carrels a tile long with ONE
SCREEN STILL LIT; a printer station with its supply cabinet open and empty; the workshop's folding tables, a coffee urn. The ceiling: the
campus's drop ceiling (ceil_campus now takes what else hangs in a bay; the campus's own projector unchanged) with a NOW SERVING sign hanging
dead in every bay. 173 + 174 pieces, 0 stand-ins both ways. Cover: the first cut's kiosks painted 7.6% and the printers 8.2%: a third
kiosk and the NOW SERVING stand, a supply cabinet and a second printer: 13.2% and 11.8%; every cover piece 9.0% (the vending) and up.
A PIECE THAT FACES A WAY: hangar.json lets the board mirror the layout (flip.cols) and the page never mirrors a picture, so in half the
fights the nose would have pointed into the fuselage. The nose, the tail and the engines are each modelled the other way round too
(hg_nose_m, hg_tail_m, hg_engine_m: rendered, not a flipped picture, so the light stays where it is), and slices/bohemia_big_inside.js
draws the mirror on a mirrored layout (kit() takes an art's '<name>_m' as the same piece, put() picks it when the layout is flipped; a kit
with no '_m' entries is untouched). COMBAT FOUR's file, two lines, said here and in the handoff.
THE WEIGHT: the first hangar cut weighed 1,308,532 bytes against the kit's 900,000: a fin 13.6 m high throws a shadow over a tile and a
half, and the path tracer's grain in a webp's lossless alpha paid for every grain. tools/bohemia_cook7_inside_kit.py calm_shadow (a kit
asks for it): the shadow alone (no colour under it) softened and set in steps, every pixel of the thing itself kept: 678,742 bytes.

COVER YOU CAN SEE (rule 480(b), COMBAT FOUR's 9% line, gates/the_big_insides_gate.js I13): the first cuts measured cover pieces at 1.5% (the
cameras), 2.2% (the podium), 2.5% (the lectern), 6% (the modules and drums): a tile the table calls cover read as bare floor. Every cover
and low-cover piece was rebuilt with more of its own things (more drums and totes, more bags, a queue of stanchions, the gantry under the
loading arm) until it paints a tenth of its tile: battery 12.3 to 51.2%, campus 9.4 (the bags) to 39.1%, city hall 10.4 to 32.7%.
CEILINGS YOU CAN READ AT A TENTH (C3: 60 steps of tone, a tenth of it lines): the campus's clean drop ceiling measured 40 steps and 6%,
city hall's 58: the grid grimed dark, tiles fallen and stained, the panels' reveals widened: 90 steps 23% and 86 steps 19%.

WHAT IT COSTS IN FRAMES (rule 480(c); tools/bohemia_cook6_the_insides_hold_their_frames_11_26_26.js, the real fight page, 390 x 844, the CPU
slowed four times, nothing else drawing; the stand-ins on main b3edb1c6f against the art, three runs each, all at night):
                  LOAD fps                 OPEN fps                PAN fps            AUTO fps
  battery  stand  29.2 30.6 30.6           12.8 16.7 16.8          4.3 5.4 5.1        37.4 44.7 48.4
           art    30.9 31.6 30.5           17.2 18.8 14.6          4.2 4.4 4.7        45.7 39.9 47.1
  campus   stand  31.0 30.6 30.4           19.8 21.1 18.7          4.4 4.7 4.2        43.8 47.6 51.7
           art    29.8 32.3 30.5           20.9 17.2 21.3          4.4 4.7 4.5        46.5 46.3 48.7
  cityhall stand  30.2 30.4 32.1           17.1 18.1 19.8          4.5 5.3 4.8        46.4 53.7 46.4
           art    30.9 28.3 32.1           23.2 16.0 20.3          4.8 4.7 4.3        50.5 52.5 54.0
Level or better in every phase (battery's pan 4.4 against 4.9 sits inside the stand-ins' own spread of 4.3 to 5.4).
Build 12/5y, the same instrument (the stand-ins on b3edb1c6f against the art, three runs each, at night):
  fueldepot stand 29.2 29.0 31.0           11.7 16.7 18.8          3.4 4.2 4.5        30.0 37.8 43.0
            art   27.8 31.0 30.6           16.9 18.0 17.6          4.0 4.4 4.3        36.4 41.7 48.4
  granary   stand 27.2 29.1 32.3           11.6 16.5 18.4          4.2 4.3 4.2        29.9 39.9 42.4
            art   28.5 30.3 30.6           13.7 16.3 16.8          4.3 3.7 4.2        35.9 37.2 46.4
  hangar    stand 29.2 27.7 31.0           13.4 14.1 16.0          3.9 4.3 4.8        31.4 42.4 47.5
            art   29.5 30.4 30.2           15.5 16.9 20.1          4.5 4.2 4.5        38.6 37.8 48.4
Level or better (the granary's pan, middle 4.2 against 4.2; the hangar's 19 pictures, mirrors and the tallest sprite in the kits, open
faster than its stand-ins).
Build 12/6a, the same instrument (the stand-ins on 62c9e90cb against the art, three runs each, at night):
  jobsoffice stand 32.4 30.6 31.1          18.3 15.9 15.7          4.2 4.3 5.0        45.4 47.6 44.5
             art   30.4 30.3 30.7          16.0 19.6 18.1          4.7 4.4 4.2        45.2 46.0 49.1
Level (the load's middle 30.4 against 31.1 inside the stand-ins' own spread of 30.6 to 32.4; the opening better).

PROOF on the page (tools/bohemia_a_big_inside_on_the_page_11_17_26.js, a phone both ways): every layout 0 stand-ins, the ceiling's picture
drawn, 0 page errors, no file of the kit lost. GATES: THE INSIDES WEAR FINISHED ART 203/0 (A3 joins: battery 3.1 of 6.1, city hall 3.7
of 7.0, campus 8.2 of 20.8; A5 every kit under 900,000 bytes); THE BIG INSIDES campus 22/0, city hall 22/0, battery 22/1: its I8 (both
sides use cover on AUTO, 25% on bare floor against 30% with the rule off) fails the same on main without the art, COMBAT FOUR's.
Build 12/5y: THE INSIDES WEAR FINISHED ART 224/0 (A3 joins: fuel depot 5.0 of 6.9, granary 4.3 of 5.9, hangar 3.3 of 5.9; A5 462,548,
458,014 and 678,742 bytes); THE BIG INSIDES fuel depot 23/0, granary 23/0, hangar 22/0, and across every inside 775/8: the 8 are I8
(warehouse, homecenter, hospital, courthouse, natmuseum, firehouse, battery, boneyard), red the same on main 62c9e90cb without this build
(the warehouse measured: 84 of 249 men on bare floor both ways), COMBAT FOUR's. A mirrored hangar draws hg_nose_m, hg_tail_m and two
hg_engine_m, an unmirrored one the pieces as laid, the granary the same both ways (a headless deal of each).

## FOR THE OTHER LANES
- RUN TWO / WORLD: the yards at the Cartel, the Mob and the Network open through WORLD 26's pictured list (town_mix.json); the Network's only
  in the games it rolls a training hall (39%). The Mob's plaza fountain is smaller and forward, and now shows on the phone's pictures.
- COMBAT FOUR: the battery farm's I8 (AUTO's cover use) is red on main without any art: yours. The six insides' cover pieces now paint
  a tenth of a tile or more; if a piece reads wrong in a fight, its picture is this lane's to change. TWO LINES IN YOUR
  slices/bohemia_big_inside.js (kit() and put()): an art's '<name>_m' is the same piece modelled the other way round, drawn on a mirrored
  layout; only the hangar has any. If you would rather the hangar never mirror, set its flip.cols false and the mirrors are never drawn.
- WORLD (dead signs): the shops' fronts did not move, so tools/bohemia_world26_the_dead_signs.py's atlases stand (its check OK). If a
  later re-lay moves a shop, the tool's 'before' is the parent of COOK EIGHT's commits and will not match: render the undressed scene.

[bb Battle Brothers' town screen: the training hall reads at a glance from its yard; its fortified towns keep one]
[analog horror: a fountain gone dry on a casino plaza nobody crosses; an amber light still on in a rack of dead cells; one camera's tally
still lit over an empty council chamber]
