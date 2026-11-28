# THE POWERED KNEE: THE OLD GUARD CAME BACK ON ONE (CHARACTER 5, 11/28/26; VAMILY rules 486, 482, 495; CHARACTER 4's NEXT (1))

Rule 486 (Paolo 11/27: 'I think it definitely would be possible to get a cybernetic implant. It would just be pretty expensive...
probably one of the most expensive things you can do... it'd be fucked up black market shit though'): (a) real tech only, salvaged,
never chrome; (b) a back-room fit; (c) among the dearest things; (d) 'a man who lost a limb to a debilitating injury can come back
with a powered one; it changes what he can do and how he looks'; (e) a rumour and a status, not a shelf. CHARACTER owns how it looks.

## 1. MEASURED FIRST (CHARACTER 2, 3 and 4's records)
- At the fight's size (57 px a metre, a man about 110 px tall) a head is about ten pixels: the camera eye and the ear did not read in
  three loops (records/BOHEMIA_CHARACTER_TWO_IMPLANTS_HOW_THEY_LOOK_11_27_26.md).
- The powered arm reads only on a bare forearm (records/BOHEMIA_CHARACTER_THREE_THE_POWERED_ARM_11_27_26.md); every one of the
  fourteen rare men a player can hire wears sleeves or a coat (records/BOHEMIA_CHARACTER_FOUR_THE_BRIGAND_IS_ONE_MAN_11_28_26.md s5).
- What reads at 110 px is a SILHOUETTE: a shin is about 7 px wide there, a prosthetic pylon (a 30 mm tube) 2 px. The leg.

## 2. WHAT IT IS, REAL (records/target/bb/implants.json 'powered_knee', ECONOMY THREE, 1,500 batteries)
A microprocessor knee of the C-Leg kind (Ottobock C-Leg about $35,600 each, VA 2006; Ossur's Power Knee 25 hours a charge, 5.5 to
fill) for a man who lost his leg ABOVE the knee: a laminated socket on the residual thigh, a pyramid adapter, the knee unit (an axle
head and a long housing that holds the hydraulics, the sensors and the board), a tube adapter, a bare pylon down to a carbon foot
inside his own boot. In a valley at five percent capitalism it was pulled off a dead man and refitted in a back room:
- THE SOCKET was laminated for ANOTHER man: laminated sockets are commonly laid up in a 'skin' stockinette, and this one is a pale
  man's skin on a deep-skinned one (also loop 2's fix: a carbon socket in dark trousers was one more dark band). Its lip is duct-taped
  where it never fit him.
- THE BATTERY is not its own: the knee's pack is long dead, an outside pack in faded safety orange is taped to the housing, its lead
  run into the charge port (the powered arm's refit, the same black market's hand: the one warm spot).
- HIS TROUSER LEG is cut off a hand above the knee, ragged, so he can get at the knee (dust out of the hydraulics, the pack swapped
  every night). His boot stays on the prosthetic foot; a black rubber sock closes the collar round the pylon.
- NEVER CHROME: pale laminate, graphite housing scuffed to the aluminium at its rails, a dull tube, grey tape.

## 3. WHO WEARS IT: THE OLD GUARD (HIRES' rare_5, rule 486(d))
'a Guard sergeant whose pension died with the dollar; he still stands a line like it is drill' (HIRES' design) now adds 'he lost his
left leg above the knee and walks on a salvaged powered knee a back room fitted'. Battle Brothers' retired soldier is the background
under him; a veteran who came back from the wound is exactly (d), and a rare man at the hall is (e): a rumour you meet one visit in
four or five, never a shelf. His low OLIVE BOOTS (shaft 0.16) leave the pole in view; his own right leg keeps his steel shin guard.

## 4. THE BUILD, THE RULE 495 WAY (one thing, one place)
- tools/bohemia_character_implants.py (NEW, the owning module for an implant on a body): dress(L, implants) runs LAST, after the
  trousers, shoes, kit and outfit, so the implant can take away what it replaces. knee_pieces(): the socket's rings measured off his
  thigh before the leg is taken in; the cup, the adapter, the axle head, the housing, the pylon, two clamps, three tapes, the sock,
  the pack and its lead; each rigid on its bone (the socket and the head on the thigh, the rest on the shin), so the walk bends at the
  knee. WHAT IT REPLACES: his own leg below the socket drawn in to the pylon's axis inside the parts (the body's VERTICES ARE KEPT:
  every later step of the build reads the body by index); every garment and kit face on that leg between the boot's collar and the
  ragged cut removed (a piece wholly under the boot's collar is the boot and keeps every face; loop 3); the cloth over the socket let
  out so the socket never comes through.
- THE DOOR: the barber's build (tools/bohemia_character_the_barber_on_the_skull.py), which every person goes through (the nine
  enemies, the champions, the rare men, RUN TWO's people), dresses a person's roll line 'implants' last. Nobody patches another's
  module for it. (The powered arm moved here the same round: section 8.1.)
- THE DATA: HIRES' design row rare_5 carries implants=['powered_knee'] and resolve() writes it into the roll
  (records/hires/BOHEMIA_HIRES_THE_RARE_ROLL.json; the other thirteen rows re-roll byte for byte, measured).

## 5. THE LOOPS (looked at each, at one to one, x3 and x6)
1. Carbon socket, pylon (138,138,134), the cut at 0.455: the pole and the pack read in the back and side turns; the socket and the
   knee were one more dark band under dark green trousers.
2. The socket a pale laminate made for another man; the pylon a value up; the cut at 0.478: a pale band, a black knee, a grey pole
   into the boot, the orange pack in four turns. A blue sliver of the shin guard stood at the boot's collar on the false leg.
3. The cut tells a boot piece (wholly under its collar) from a leg piece (reaches above it, cut down into the boot): the sliver gone.
   It reads; no fourth loop (STOP PRODUCING's tell).

## 6. INTO THE GAME (each owner's own command, unedited)
HIRES make rare_5 (his eight stills, walk, portrait and four mouths: records/target/character/barber/person_rare_5/), HIRES fight
rare_5 (the six fight clips), HIRES pack (his fight sheet slices/fight_rig/person_rare_5.webp in YOU's cell, his face tile, his row;
then RUN's atlases), HIRES walk (his town walk sheet slices/rig_walk/person_rare_5.png). The people mix (engine/bohemia_people_mix.js)
is not re-written: nothing reads an implant from it.

## 7. THE CARD
VOTE character5-the-powered-knee-11-28: records/target/character/the_powered_knee/CHARACTER_FIVE_THE_POWERED_KNEE.webp (his leg up
close, a plain render of the same model; before and now in every turn at twice the fight's size; the fight's own frames at one to
one). tools/bohemia_character_five_the_powered_knee_card.py close|card.

## 8. NEXT (named)
1. DONE 11/28 (CHARACTER 5, the commit after BUILD 11/28zf): the powered arm's code moved into tools/bohemia_character_implants.py
   (arm_pieces, ARMS: powered_arm, powered_arm_right); its tool keeps its look and card steps; champion_heavy_1's and the two test
   men's roll lines carry it as 'implants' (the nine enemies' roll_more copies a type's implants line). PROVED: champion_heavy_1 rebuilt
   with the same pieces at the same vertex counts, his eight stills within 121 of ~20,700 pixels of the game's (render noise between
   the two passes): his sheets in the game stand as they are.
2. COMBAT FIVE's half of (d): a man of HIS company who lost a leg comes back on one (the injury rule and the price; then this lane
   dresses that man's look, the same module, a roll line).
3. The eye and the ear stay the face's detail (portrait size), never the fight's.

REFERENCE CHECK (the compare law): the twin is the wall's man (records/target/cook3/rig/thug/rig_S.png) at the same cell, and his own
before (main 7c4912407); the real things: an Ottobock C-Leg (a graphite housing on a long shin frame, a pyramid adapter), a laminated
transfemoral socket in a skin stockinette, a 30 mm pylon and its tube clamps, a boot on a prosthetic foot. No reference game.

[bb Battle Brothers' retired soldier is a rare background; its wounds stay on a brother for good. Ours bought one back, from a dead man.]
[analog horror: the knee clicks once when the pack takes, and the socket is the wrong colour for the man who wears it.]
