# COOK SEVEN: THE ARSENAL, FINISHED, ITS FIRING RANGE, ITS VEHICLE HALL AND ITS BAFFLED ROOF (11/28/26)

COMBAT FOUR's arsenal asked 'FOR COOK (SIX)' (Paolo 7/5: 'the range that houses tanks + helicopters, one block off the strip on the rail
side'); VAMILY rule 480(b) (the ninth of the 27 stand-in insides); rule 480(c) (three paired runs, below); rule 482; rule 495 (built on the
inside kit); rules 461, 441, 416, 451(a). BUILD 11/28q - THE ARSENAL.

## WHAT THIS IS
COMBAT FOUR's arsenal: its firing range or its vehicle hall. Every one of its 16 pieces was a stand-in (the garage's core and booth, the street
board's sign, bales, heap, barrier, dozer, container, wreck and rubble, the casino's bar, screens and seats) on the mall's floor, and its roof
was drawn by the page. They are in the folder now under its names, and the arsenal lays them with no code changed:
- THE FLOOR (arsenal_floor_0.webp, floor.floor and floor.ring, both rooms): the hall's sealed slab, the lanes walked grey, heel scuffs, old oil
  where a vehicle stood, and THE BRASS: spent casings in drifts where men stood and fired (thousands of them, each a few centimetres, laid by
  the floor's own scatter), every drift inside its tile. Laid from twenty of its cells (the aquarium's measure).
- THE PIECES (arsenal_art.json's kit, COMBAT FOUR's 14 names): THE BACKSTOP (ar_backstop: a bank of sand to the west and its face to the line
  under lapped steel plates, pitted, the trap's lip, sand spilled out; north to south a tile long, so the column of K is one backstop). A
  SHOOTING BOOTH (ar_booths: nine booths north to south a tile long, their baffled partitions, the shelf and the deflector over it, ear muffs
  and ammo cans left; a run of B is the firing line). TARGET STANDS (ar_targets: nine stands turned to the line, the paper shot to rags, two
  down, a rack of steel plates). A DRILL BARRICADE (ar_barricade: plywood on frames with their ports, a tall one, a low one, one blown over).
  SANDBAGS (ar_sandbags: two walls waist high, the top course slumped, split bags). THE COUNTER (ar_counter: an L of glass cases smashed and
  empty, the register, the pegboard with its hooks bare). GUN RACKS (ar_racks: three double runs to the ceiling a tile long, EVERY SLOT EMPTY,
  a broken stock left in two). AMMO CRATES (ar_ammo: crates stacked, two opened empty, the steel cans out with their lids up). DRUMS (ar_drums:
  oil drums standing and two on their sides, one spilled, jerry cans in a row). A TANK (ar_tank: east to west, its gun west, its tracks up on
  wooden blocks, its skirts and road wheels, the angled turret and its hatch, dust on it; the rope round it and its placard; MMM is three on
  display nose to tail). A HELICOPTER (ar_helicopter: the fuselage, its cabin door slid open, the windscreen, the engine housing, the boom and
  its fin, the skids, the rotor's blades tied down fore and aft; the rope round it). A HUMVEE (ar_humvee: two side by side, tan, their tyres
  flat, dust on them). THE ARSENAL'S WALL (ar_wall_ew, _ns: grey block, a red safety stripe at a metre, the marks of rounds that went wide).
- THE CEILING (arsenal_ceiling.webp, rule 451(a), 'joist'): the truck stop's steel roof, and across every bay two of the range's overhead
  baffles on their hangers. arsenal.json's ceiling entry: "have": true, "tile": [10, 10] (the one agreed edit in COMBAT FOUR's file).

## WHAT IT COSTS IN FRAMES (rule 480(c); the frame tool, the real fight page, 390 x 844, the CPU slowed four times; three runs each way,
## the stand-ins timed before the art went into the folder)
                 LOAD fps              OPEN fps            PAN fps            AUTO fps
  stand-ins      26.0, 24.8, 25.5      9.4, 8.1, 8.2       2.9, 3.0, 2.6      28.2, 28.4, 21.9
  the art        25.0, 25.1, 26.0      6.9, 7.8, 9.2       2.9, 2.8, 2.7      26.3, 29.4, 28.2
Loading level (25.4 against 25.4), panning level (2.8 against 2.8), the fight on AUTO level or better (28.0 against 26.2); the opening 8.0
against 8.6, inside the stand-ins' own spread (8.1 to 9.4). Every run opened AT NIGHT (the page's night path, PAN about 3 fps).

## PROOF (rule 441: on the real surface, a phone both ways)
tools/bohemia_a_big_inside_on_the_page_11_17_26.js (now taking 'arsenal', spots for both rooms):
- BEFORE (main): the_firing_range upright: THE ARSENAL, 156 pieces, 156 of them stand-ins, the ceiling drawn by the page ('joist'), 0 page
  errors; the_vehicle_hall 184, 184 stand-ins.
- NOW: the_firing_range 156 pieces, 0 stand-ins, the ceiling's picture drawn, 0 page errors, upright and on its side; the_vehicle_hall 184, 0
  stand-ins, both ways, 0 page errors. No arsenal file lost.
Gate THE INSIDES WEAR FINISHED ART 175/0 with twenty-five kits (A3 worst 3.2 against 6.0; A4 the racks and the backstop a tile long; A5
660,180 bytes of 900,000; A6 no purple; C3 131 steps, 35% lines). THE BIG INSIDES arsenal 22/0.
Every piece 10.8% (the drums) to 102% (the backstop) of its tile; the tank 44.6%, the helicopter 43.6%, the Humvees 33.5%.

## REFERENCE CHECK (compared to the world before calling it done)
The valley's indoor ranges (a firing line of booths with baffled partitions and shelves, lanes to a steel trap over sand, target stands, drill
barricades with ports, overhead safety baffles, the counter with its glass cases, racks) and a display hall of vehicles (a main battle tank
about 10 m long and 2.4 high on blocks, a utility helicopter's fuselage with its rotor tied down, Humvees about 4.6 m long, roped off with
placards). The twins: this lane's fire station (vehicles on flat tires, the roof) and aquarium kits. Generic shapes: no maker's markings.

[analog horror: the brass in drifts on the floor where the last men fired and nobody swept; the racks to the ceiling, every slot empty]
[bb Battle Brothers' boulders: the tank and the helicopter on display, nobody stands on them and nobody sees through them; the sandbags its
palisade, waist high]

## THE TOOLS
tools/bohemia_cook7_the_arsenal_finished_11_28_26.py   render ar_floor | ar_range | ar_hall | ceil_arsenal; cut; sheet (ON the aquarium tool,
through the inside kit).

## NOT DONE, SAID PLAINLY
1. One floor serves both rooms (the data has one kind): the hall wears the range's brass too.
2. The booths' partitions are drawn north to south as the line runs; at the opening zoom they read as one strip.
3. No night versions.

VOTE: cook7-the-arsenal-11-28 (MADE FROM arena2-the-pit-is-a-pit-11-7).
