# CARS ONE: THE REAL CAR (12/14/26, ask row 1173)

Paolo 12/14, his zoom on the burned-out car beside a camp's dumpster (records/paolo_screens/PAOLO_THE_2D_COVER_CAR_12_14_26.png):
'this car doesnt fit the worlds aesthetic old ass 2d asset you want to keep pushing on the game swap this out or fucking something make a
3d model of it like you have everything else man'.

## 1. WHAT WAS WRONG

- The five cover cars of the fight's kit (slices/fight_ground/kit_cover/cover_car_{lane,kerb,drive,suv,burned}.webp) were cut by COOK 2
  on 10/10 from a bought 2-D pack ('9. Abandoned cards'): the only cars in the game not made from our models. The burned one is the car he
  zoomed on: the lot at a camp, his home or a raided town (slices/bohemia_place_spots.js), and the map's roadside wreck
  (slices/bohemia_map_traffic.js).
- Every car that WAS made from a model wore the 10/20 wreck.glb (and the 10/18 patrol.glb): a car of boxes. A slab body, a block cabin,
  windows as black stickers, rust as flat red stickers. It was the fight board's three dead cars (slices/fight_ground/cover_car_*.webp),
  the street board's wrecks and patrol cars (street_board/kit/sb_wreck_{S,E}, sb_patrol_{S,E}: the freeway, the garage, the stadium, the
  police station, eleven boards), the parking garage's cars, the drone reel's wrecks. The coordinator ran the kit cars through it on 12/14
  and did not ship: it read worse than the sprite. So the model came first.

## 2. THE REAL CAR (tools/bohemia_cars_one_the_real_car_12_14_26.py)

Modelled at the source in real metres, in Blender 4.2, the way a clay buck is made, not out of boxes:
- THE BODY is lofted from its sections: a side profile (bumper, bonnet, cowl, belt, deck, tail), a plan (corners rounded, the tail
  narrower), and a section every 1.6 cm (the tuck-under, the widest line at the waist, the shoulder rolled to the top). The wheel arches
  are in the section: the side panel's lower edge follows the arch and the wheelhouse is a dark ceiling behind it. Door shut lines are real
  gaps at the A, B and C lines. The bonnet and the boot lid are their own panels over a real engine bay (block, cover, radiator, battery,
  strut towers) and a real boot, so a bonnet can go missing or spring up and a boot can stand open. Every panel has its thickness (2 cm),
  dark inside, so a hole shows metal, not paper.
- THE GLASSHOUSE is its own loft over the belt: the roof narrower than the waist (tumblehome), a raked screen and back glass, the screen
  as wide as the cowl at its foot. The openings are cut through it in ONE pass (cut one after another, the third cut took the SUV's roof
  with it): a thin A pillar, a blacked-out B pillar, a thick C. Each pane is its own piece, so glass is there, crazed, or gone, and where
  it is gone you see in: the seats and headrests, the dash, the steering wheel, the rear bench, the parcel shelf.
- THE DETAIL a car is read by: wrap-round headlamps over their sockets, turn lamps, the grille and its chrome surround, the lower intake,
  rub strips, blank plates (no words: screen law 18), tail lamps, mirrors on their arms, door handles, wipers, an aerial. Wheels: tyres
  turned on a lathe (round shoulders, sidewalls down to the bead, a ring so the rim shows in it), five-spoke steel rims, hub caps.
- THE DAMAGE IS IN THE METAL: dents pushed into the panels with a crumple in them (a crushed corner, a caved door, a sagging roof); rust
  where a car rusts (the sills, the arch lips, the door bottoms and shut lines, the window's foot, a little on the sun-baked tops), rust
  THROUGH the sills and arch lips as real holes; flat tyres spread on the road; a corner down on a bare rim, the body tilted to the four
  axles; glass gone. Every colour a step of one role of records/target/BOHEMIA_STYLE_PALETTE.json. Measured on the way: rust and sun
  fade assigned per face on a coarse mesh read as DIGITAL CAMO (his 'camouflage' NO), so the mesh was cut finer, the sun fade dropped (the
  rig bleaches what faces up anyway) and rust concentrated where cars rust.

THE FIVE CARS (reference/models/bohemia/):
| car | file | what it is |
|---|---|---|
| lane | wreck.glb | DEAD CAR, IN THE LANE: the sedan in teal, a front corner crushed, a headlamp gone, a flat, the near side glass gone, the screen crazed |
| kerb | cars_one_kerb.glb | DEAD CAR, AT THE KERB: bone white, down on a bare rim at the back, the bonnet gone, the engine in the open, the battery taken |
| patrol | patrol.glb | DEAD PATROL CAR: black and white, the light bar dead on the roof, a push bar, a pillar spotlight, a flat, the driver's door open |
| suv | cars_one_suv.glb | DEAD SUV: the same builder on a taller, longer-roofed section set, 245/70 R17s, three side windows, a tailgate, roof rails, faded mustard |
| burned | cars_one_burned.glb | BURNED-OUT CAR: no glass, no tyres (their steel belts in rings on the road), down on its rims, rust and soot, seats burned to their frames, the bonnet sprung, a front door open, ash on the ground |

wreck.glb and patrol.glb ARE the lane and the patrol car (the same part names the old ones had: bonnet, window_*, screen_*, tyre_*, hub_*,
rim_*, lamp_*, the paint as paint_teal / paint_teal_low), so every tool that imports them (the garage, the drone reel, the towns, the
street board) takes the real car with no other change. The box car is in graveyard/the_box_car_12_14_26/ with its post-mortem.
Real sizes: a 2000s mid-size sedan 4.85 x 1.82 x 1.45 m on a 2.78 m wheelbase and 215/60 R16s; the SUV 4.9 x 1.92 x 1.82 m.

## 3. EVERY CAR PICTURE IN THE GAME, FROM IT

Through the master rig and the 10/20 grime pass at the fight's 42.9 px a metre, the same camera and sun as every fight piece, then laid
into the OLD file at the OLD canvas size (no page that reads one changes: the fight draws a cover top-left at its own pixel size, the
map draws the wreck at its natural size, the lot lays the car at a fixed spot). The board's dead cars stand at the 10/20 wreck's 4.7 m so
every footprint on every board holds.

| picture | car | facing | where he meets it |
|---|---|---|---|
| kit_cover/cover_car_burned.webp | burned, turned 5 degrees | S | the lot at a camp, his home, a raided town; the map's roadside wrecks |
| kit_cover/cover_car_lane / kerb / drive / suv | lane / kerb / patrol / suv, turned 4.5 to 12 degrees | S, N, N, S | the kit (the map's toll crews read the kit) |
| fight_ground/cover_car_lane / kerb / drive.webp | lane / kerb / patrol | N, S, W (the old facings) | every street fight's dead cars (car_lane under the freeway deck, car_kerb at the walk) |
| street_board/kit/sb_wreck_S / E, sb_patrol_S / E | lane / patrol | S, E | the freeway, the garage, the stadium, the police station, the tunnels and seven more boards |
| garage_cars/garage_cars_a / b / c | wreck.glb through the garage's own tool | S | the parking garage (the open boot is now the car's own lid; the car on blocks lifted to sit on them) |

The skew (the kit cars only) is the largest turn up to 12 degrees that keeps the whole car inside its old canvas at the board's scale, so
a car left in a lot is left at an angle. Where a real sedan's roof would leave an old canvas (the box car was lower), the car slides down
or across just enough to stand whole: 17 px on fight_ground/cover_car_kerb (whose old car was cut off at the top-left too), 3 to 5 px on
two street-board wrecks, nothing elsewhere; no picture lost a pixel of its car (records/target/cars_one/cut.json).

## 4. SEEN IN THE GAME (his late save, never a fresh game)

- THE LOT, where he zoomed (a camp, Colorful): the new burned car behind the dumpster, in the same light, grime and render as the tents,
  people and dumpster round it; on his laptop, his phone upright and sideways (records/target/cars_one/eyes/).
- A FIGHT (the road fight off his town: a freeway underpass): the new dead cars under the deck at the three sizes. This board zooms the
  ground far out and the men keep their size (THE GROUND MAY ZOOM, THE PERSON MAY NOT), so a car is a small silhouette there; the close
  crops beside the old box car are on the card.
- The old pictures, the coordinator's first 3-D pass and the new ones side by side: records/target/cars_one/CARS_ONE_THE_REAL_CAR.webp
  (the VOTE card's picture).

## 5. GATES (BUILD 12/14f - THE REAL CAR; pre-push pass, the full suite unmeasured since the last SUITE LINE)

THE PARKING GARAGE 16/0 (G5: every piece its picture and its model, the new garage cars and sb_wreck_S / sb_patrol_S among them), THE
FLOOD TUNNELS 16/0 (it reads sb_wreck_S), THE FIGHT KEEPS ITS COLOUR 5/0 (no fight picture lost half its colour; the new cars keep theirs),
COOK2 STREET KIT 423/0 (every kit cover file there; the pack keys cleared from the five cars), DEMO BUILD 25/0, PAGES PUBLISH 31/0,
HANDOFF 10/0. THE VOTE TAB SHOWS ONLY HIS LOOKS 14/2: this card is sorted, true and shown; the two reds name other lanes' 12/12 cards
(home-base-ten, home-base-twelve, stats-one and others), red on main before this build. THE PIXEL FLOOR 11/2 and REFERENCE CHECK /
REUSE-FIRST: the same reds on main with and without this diff (other tools), none names a CARS ONE file.

## 6. THE DRONE REEL, AND WHAT IS LEFT (in the handoff, handoffs/CARS.md)

- DONE in BUILD 12/14i - THE DRONE SEES THE REAL CAR: THE LAST POLICE DRONE re-rendered whole (24 HD keys, wide and tall) with the real car:
  the burning car in the barricade and the five cold wrecks at the curb are the real sedan, standing on their wheels (the tool lifted the
  box car 0.17 m). Its posed people were never kept, so they were rebuilt first the record's way (PORTRAIT's --crew-body YOU and
  --faction-body for volunteers, remnants, trades, homeless, mob, cartel, reds, network, blues; COMBAT's fight poses): the same people, the
  same aim and the same boxes (slices/fightload/drone.json did not move a pixel). The scene takes 13 minutes to build and a key 30 seconds.
  Gate THE FIGHT HAS ITS OWN LOADING SCREEN 40/0. His drone card is judged (up) and stays closed.
- The towns' baked pictures that used wreck.glb before 12/14 (the settlement renders, e.g. the church town's car at its bottom left) and
  the loading screens' camera feeds (tools/bohemia_ui_the_camera_feeds.py) keep the box car until their own lanes re-render them; the
  source is fixed, so the next render of each is the real car.
