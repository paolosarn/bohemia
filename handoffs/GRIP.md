# GRIP (ask row 1225) -- written only by this lane, newest first

GRIP TWO: 12/16 -- BUILD 12/16n - THE FLASH LEAVES THE BARREL (ask row 1302, SHIPPED; VAMILY rule 663). Paolo 12/16: 'you have no idea
what the end hole of a gun is you keep having muzzle flash not at the end of the gun its insane ur breaking my fucking heart'. Record:
records/BOHEMIA_GRIP_TWO_THE_END_OF_THE_BARREL_12_16_26.md.
THE RULER: tools/bohemia_grip_two_the_muzzle.py -> slices/rig_hold/gun_muzzles.json (the end of the barrel on all 5,055 gun pictures a shot
is drawn on: grid Aim, held PAim / CoverPistolAim / CoverLongAim, shield SAim; class, held, own and props guns; the art's farthest gun pixel
from the gun's middle on the side he faces, the hidden ones from a 3-D fit through the master rig's camera; `check` re-measures; `sheet`
draws contact sheets). Re-run it whenever a gun sheet is re-rendered (the gate's T1 goes red until you do).
THE FIGHT (__THE_END_OF_THE_BARREL__): muzNote at every gun draw (grid, held via CELLS.pairI, own, the shield arm's pistol), the flash from
v._muz along the bore, hidden ones under him (muzUnder in blitMan), wFlareGround under the muzzle. Cost at phone speed: 0.09 ms a frame.
MEASURED (tools/bohemia_grip_two_the_muzzle_in_the_fight.js <profile> <out> [fights] [secs] [--old] [--pictures]): the guess 21.8 / 20.2
/ 20.7 art px off on average, now 0.24 / 0.25 / 0.30 (phone upright, sideways, laptop; 3 fights each).
GATE: THE FLASH LEAVES THE BARREL (gates/the_flash_leaves_the_barrel_gate.js, in the suite; --quick the laptop): T1, B1 x3 glasses (the
bench, tools/bohemia_grip_two_the_bench.js, the gun's own pixels on the glass against the flash), F1 a real fight, P1 to P3 planted reds.
NEXT (ask row 1301, IN PROGRESS): THE SHIELD ON HIS ARM. The 162 looks with no shield keys get the shield laid at a hanging left fist (24 to
29 art px off the shield arm); the patch (stand -> carry, walk -> carrywalk, hit and a braced wall -> aim, the kneeling pistol shot plants
the shield by his feet) is written and being proved on the bench. Then GRIP ONE's open line (the overhead swing on the 152 kinds).
TAB: RUN (any fight with guns).

GRIP ONE: 12/15 -- BUILD 12/15zm - THE WEAPON IS IN HIS HANDS, LIVE (pages run for b3d725d08 success), NOT YET SEEN BY HIM. Ask row 1225 (a bug of VAMILY rule 149 TWO HANDS and
rule 177; Paolo 12/15: 'just like all the weapons arent connected to hands and stuff and the two handed weapons m not seeing two handed
animations man its atrocious'). Record: records/BOHEMIA_GRIP_ONE_THE_WEAPON_IN_HIS_HANDS_12_15_26.md.
THE RULER: tools/bohemia_grip_one_the_hands.py -> slices/rig_hold/grip_hands.json (both fists of the rig's man on every key of the 34
clips the fight draws, eight facings, through the master rig's camera; Blender 4.2's Python: python3.11 -m venv v && v/bin/pip install
bpy==4.2.0 numpy pillow; `pose <dir>` then `hands <posed.glb>`; 5 s).
MEASURED from his late save (his killers' kit, the road's men in the enemy types, AUTO): two-handers on the 152 kinds of man with no
two-handed keys of their own were laid over the bare stance by the feet (15 to 40 art px off, 0 of 64 keys in both hands on the bench);
bare idles (scratch, smoke) played under a thing in the fist; in cover a bare duck with the axe floating; the caravans' ten looks cut their
gun in the wrong cell size; every gang gun sat by the reference man's height.
DONE (slices/BOHEMIA_FIGHT.html __GRIP_ONE__ + hooks): every borrowed layer laid by the difference of the FISTS on the two keys
(gripShift), never the feet; a two-hander on a man with no keys of his own takes his fight sheet's long-gun keys (carry, carrywalk, aim,
the knee) with the thing on those keys (gripTwoClip; YOU's render as the last donor, in his kit); no bare idle with a thing in his fist;
a standing body never gets the kneel's keys; the gang's gun cut in its own cell. Everything within 1 art px mean, 2.4 worst, on all three
glasses; both hands on every two-handed key but the hurt's.
GATE: THE WEAPON IS IN HIS HANDS (gates/the_weapon_is_in_his_hands_gate.js; --quick the laptop only): H1 grip within 3 art px on the bench
(tools/bohemia_grip_one_the_bench.js, the fight's own draw, 16 cases x 8 moves x 8 facings) at three glasses, H2 two hands, H3 the pixels
touch, H4 a real fight; P1 __GRIP_OLD red, P2 __GRIP_PLANT_PX red. Tools: tools/bohemia_grip_one_the_grip_in_his_hands.js (the measure,
--old), tools/bohemia_grip_one_close_pictures.py.
NEXT (named in the record s7): (1) a two-handed HURT (a new body key, the rock with both hands kept, rendered on every look; the things on
YOU's); (2) the overhead SWING of a sledge, an axe, a long blade for the 152 kinds with no T2Swing of their own (now a two-handed step in):
build their bodies (RUN TWO's and CHARACTER's build-one) and render T2Swing, pack into their melee sheets; (3) a gun's club at one tile
is one-handed by COMBAT's art. SMOOTH ONE owns the clocks and in-betweens: none of this changes a key count or a timing.
TAB: RUN (any fight).
ROUND TWO, MEASURED (not started): the overhead swing for one rolled man (person_church_0) in this box's Blender: build-one 37 s,
pose (COMBAT's then ANIMATION's) 38 s, render Stand + T2Swing (3 keys x 8 facings) 60 s = 2.3 min a man; the keys look right (the wind
over his head in both hands, the blow, the follow through). 152 kinds = about 6 hours on one worker; the enemy types build with
CHARACTER's tools (bohemia_character_the_three_enemies.py, the nine enemies), the bosses with theirs; each needs a small pack of its own
(the melee tool's pack() needs every render on disk, which nobody has) into slices/rig_melee/<look>.json clips.T2Swing + sheets.t, then
meleeDraw's twoFight swing reads his own T2Swing. Script that timed it: the session scratch t2try.py (build-one, pose, render_model).
