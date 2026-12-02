# CAMP FOUR: THE DOG BY THE FIRE (BUILD 12/1zv)

The routine 12/1 23:31 UTC: "Carry on your NEXT list (camp at night smooth), and the dog at camp (the guard dog he carries, ARMORY's
records/target/bb/hounds.json) lying by the fire. Register a VOTE card for what he can see." VAMILY rule 499(f) (Paolo 11/30, note 5:
'I also got a dog that can be my accessory that I can release at any time'); rule 495 (the owning module); 461(c) amended.

## What was there (measured on main 429cee016)

- hounds.json (ARMORY 3 11/30): one dog, the Guard Dog (a working-line German Shepherd), slot 'belt' (Battle Brothers' accessory
  slot), its fight look the Shepherd the fight already draws (slices/fight_rig/beast_feral_dog_shepherd.webp; fight_rig.json: 104 x 107
  frames, 8 directions S SE E NE N NW W SW, clips stand, walk, bite, hit, fall 15-17).
- The fight reads a man's dog from his gear's belt (BOHEMIA_FIGHT.html G[hound('slot')], COMBAT SIX's Unleash).
- NOTHING ELSE: no shop sells it, nothing puts it on a man (rule 499(f): 'We have no dog he carries; it goes out in the batch'), and
  the company's save (engine/bohemia_roster.js company()) handed main, off, body, head and the bags, never the belt: a dog he carried
  would never have reached the fight or the camp.
- No lying pose in the sheet: the fall's middle frame (16) on the W row reads as a dog flat on its belly, head forward; the last (17)
  is legs up, a dead dog, never used.

## What changed (each with its switch back)

1. THE DOG BY THE FIRE (slices/bohemia_camp_look.js __THE_DOG_BY_THE_FIRE__; window.__CAMP_NO_DOG): when a man of the saved company
   (bohemia.company.v1, not dead) carries a hounds.json dog on his belt (its id or its item), the camp lays it by the fire once the camp
   is set up: frame 16 on the W row, mirrored on the fire's left so it faces the fire, at the fight's size (a man 98 px on the rig's
   ruler, ZK), breathing about 20 a minute, the night's dusk on it (duskOf, kept by the picture), on the side of the fire farthest from
   every man's place (seven spots round it, weighed once a layout). It slides with a turn of the phone like every piece. In the screen's
   depth order by its feet. BohemiaCampLook.dogNow() reads it (for the gate).
2. THE SAVE CARRIES THE BELT (engine/bohemia_roster.js company(): belt: id(g.belt)): the one line the fight's Unleash and the camp both
   read; null for every man with none.

## Seen (the demo upright, a new valley PTBTDN, the start's three men saved with the dog on DESI's belt)

By day at 12:00 the dog lies left of the fire facing it, 98 px from it at a man of 134; by night at 21:00 it lies right of the fire in its
glow, two men asleep by the tents. On its side the same.

## Gates (each alone, in the foreground, with a timeout)

THE DOG BY THE FIRE (new, in the suite) 5/0 upright, 4/0 on its side (D1 by the fire, owner DESI, frame 16, facing it; D2 off his men;
D3 at night with the dusk; D4 no belt, no dog; D5 the save carries the belt). THE CAMP READS AT A GLANCE 15/0, CAMP HOLDS UNTIL HE ENDS IT
14/0, THE CAMP COMES ALIVE 7/0. THE CAMP RESTS ON THE KEY (last round's) still 5/0 both ways on the tree before this. THE VOTE TAB GATE 66/0. PAGES PUBLISH 29/1 ON PLAIN MAIN 0e6980aa9 TOO: the published surface 902 MB against its
900 MB cap before this build's two pictures (0.12 MB); not this lane's, named for whoever keeps the cap. VOTE camp4-the-dog-by-the-fire-12-1
names 619a7a096.

## Camp at night smooth (the NEXT the routine named first)

Done last round (BUILD 11/28zg, records/BOHEMIA_CAMP_FOUR_THE_CAMP_AT_NIGHT_SMOOTH_11_28_26.md): the night camp on a slowed phone 15-17 ->
39-47 fps. What is left is not this lane's own: the phone over the camp (UI TWO, UI) and the key frames on a GPU (PLUMBER 8).

## Named, not done

1. The dog sold and carried (ARMORY's batch, RUN TWO's stash): until then no game shows it; the camp is ready.
2. The dog's own camp acts (raising its head when a man walks by, sleeping at night): the sheet has no such frames; DIRECTION/BEASTS
   would render a 'lie' and a 'rest' clip through the rig.
3. A dog killed in a fight leaves the belt (the fight's): then it is gone from the fire too, as built.

[bb Battle Brothers: the wardog rides in the accessory slot and is let go in a fight; between fights it is the company's.]
[analog horror: the night camera finds the dog by the fire first; it does not lift its head.]
