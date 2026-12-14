# CARS (ask row 1173) -- written only by this lane, newest first

CARS ONE (session_01GKDyuwCSzQqKL7t27ACWJB): 12/14 LATEST (BUILD 12/14i, the drone reel, after 12/14f) -- ask row 1173 (Paolo 12/14, his zoom on the burned car beside a camp's
dumpster: 'this car doesnt fit the worlds aesthetic old ass 2d asset ... make a 3d model of it like you have everything else man').
BUILD 12/14f - THE REAL CAR, ON MAIN, SEEN IN THE GAME AT THE THREE SIZES (his late save: a camp's lot, a road
fight), NOT YET IN HIS HANDS. VOTE card: cars-one-the-real-car-12-14 (his look).
Record: records/BOHEMIA_CARS_ONE_THE_REAL_CAR_12_14_26.md. Pictures: records/target/cars_one/ (CARS_ONE_THE_REAL_CAR.webp the card,
eyes/ the game at the three sizes, <run>/rig_*.png every facing, orig/ the pictures as they were, cut.json how each was laid in).
DONE:
- tools/bohemia_cars_one_the_real_car_12_14_26.py: a real lofted sedan in Blender (arches in the section, a cut glasshouse with A, B, C
  pillars, panels with thickness, a real engine bay and boot, lathe tyres, five-spoke rims, lamps, grille, mirrors, handles; dents, rust
  where cars rust, rust-through holes, flats, a bare rim, glass gone) and from it the SUV, the patrol car, the burned car. Five cars:
  wreck.glb (lane), cars_one_kerb.glb, patrol.glb, cars_one_suv.glb, cars_one_burned.glb (wreck and patrol keep the old part and paint
  names, so every importer takes the real car). The box car: graveyard/the_box_car_12_14_26/ (the two old builders refuse to remake it).
- `renders` + `cut`: every car picture through the master rig and the 10/20 grime at 42.9 px/m into its OLD file, OLD canvas, OLD foot
  (a car slides down at most 17 px where a real roof would leave the canvas): kit_cover/cover_car_{lane,kerb,drive,suv,burned} (the lot
  and the map's wreck read cover_car_burned), fight_ground/cover_car_{lane,kerb,drive}, street_board/kit/sb_{wreck,patrol}_{S,E}.
- tools/bohemia_combat_three_the_parking_garage_11_11_26.py re-run on the real wreck (its open boot is the car's own lid now; the car on
  blocks lifted to sit on them; the tarp raised over a real roof): garage_cars_{a,b,c}.webp and garage.json sizes.
- BUILD 12/14i - THE DRONE SEES THE REAL CAR: THE LAST POLICE DRONE re-rendered whole with the real car (its wrecks stand on their wheels;
  the box car sat 0.17 m up). The posed people rebuilt first: tools/bohemia_portrait_the_head_from_the_model.py --crew-body YOU <dir> and
  --faction-body <gang> <dir> for volunteers remnants trades homeless mob cartel reds network blues, then tools/bohemia_combat_the_fight_poses.py
  <dir>/<m>.glb <out>/posed/<m>.glb; then FD_THREADS=2 `render wide|tall <out> --samples 16` (13 min to build, 30 s a key) and
  `post wide|tall <out> slices/fightload/drone_<view>.webp`. Gate THE FIGHT HAS ITS OWN LOADING SCREEN 40/0.
NEXT:
1. (none of this lane's left from ask row 1173)
2. The towns' baked pictures and the loading screens' camera feeds made with the box wreck before 12/14 (e.g. the church town's car at
   the bottom left) keep it until their lanes re-render; the source is fixed.
3. Rule 580: his VOTE on the card decides the paint and the damage mix; the model and the cut stay.
TAB: RUN (a camp's lot, his home, a raided town; any street or freeway fight; the parking garage; the map's roadside wrecks).
