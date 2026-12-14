# COORDINATOR, the live queue (12/13, read before opening lanes)

RUNNING: YOUR PLACE ONE session_01GKDyute8jispZGDYWzcpah (opened 12/13 21:11): VAMILY rule 645 (his place plays like a cozy game on the
phone, Stardew the feel), and 639 (b)(c) food, medicine and jobs at his place; it replaced HOME BASE FOURTEEN (stopped and archived 21:11,
mid-edit on the text build screen 645 throws out). Ask row 1166.
RUNNING: SAY LESS ONE session_01GKDyuveU93wgMH9Hx9vtXg (opened 12/13 21:04): VAMILY rules 643 (say less, let him scroll, every store
and settlement screen; the clinic first) and 642 (one rest button), the yards back outdoors, no floating garages; ask rows 1153, 1154, 1160.

LIVE FROM THE COORDINATOR (12/14): the fight's own loading screens (VAMILY rule 641), two reels that take turns: THE LAST POLICE DRONE
(BUILD 12/13ze, redrawn in HD with the game's current people as 12/13zi; his verdict up) and THE BOOK (12/13zh, the dead casino's
sportsbook; its VOTE card open). Records: records/BOHEMIA_COORDINATOR_THE_LAST_POLICE_DRONE_12_13_26.md and
records/BOHEMIA_COORDINATOR_THE_BOOK_12_13_26.md. Rendered by tools/bohemia_coordinator_the_last_police_drone.py and
tools/bohemia_coordinator_the_book.py (Blender 4.2 in a python3.11 venv: python3.11 -m venv v && v/bin/pip install bpy==4.2.0 numpy
pillow; bodies from tools/bohemia_portrait_the_head_from_the_model.py --faction-body / --crew-body, posed by
tools/bohemia_combat_the_fight_poses.py; never COOK THREE's old men), filmed by tools/bohemia_coordinator_the_last_police_drone_card.js
(FD_REEL=drone|book, FD_PY=<the venv python>). A third reel goes in REELS in slices/bohemia_fight_drone.js and the gate's reel list.

QUEUED, open in a turn where Paolo is present (create_session needs his approval):
- CARS ONE: ask row 1173. A real wrecked sedan model (and SUV, patrol car) to replace the box-built wreck.glb; then the five fight cover
  cars (kit_cover/cover_car_*.webp, same canvas and bottom-centre foot), the garage's cars, the drone reel's wrecks. Starting flow:
  tools/bohemia_coordinator_the_cover_cars_3d.py.
- SCAVENGE TWO: ask row 1174(b). SEARCH THE LOT in Homeless opened and closed the scavenge game with no turn; an empty lot says so.
- MEMORY ONE: ask row 1170 (Paolo 12/14: 'when i use the formation that people like showed up invisible'). Not reproduced off his
  iPhone; measured: a twelve-man road fight loads 28 people sheets (slices/fight_rig/person_*.webp, you.webp, about 3600 x 1288 each),
  about 436 MB decoded, over the map's own ~450 MB; an iPhone short of memory drops pictures and the man draws as nothing (the class of
  ask row 1168). Make every people sheet the size the fight draws it, only the moves a man uses, and gate the decoded MB of a full
  company's fight on a phone. Open after FIGHT SCREEN SEVENTEEN and COMBAT FIFTEEN are archived (no two lanes in the fight).
- FONT ONE: ask row 1165, rule 644 (f): the three game fonts (slices/fonts/BohemiaROM, BohemiaCasing, BohemiaBody: 116 letters, English
  only) get the Latin accents the Spanglish already uses (á é í ó ú ñ ü ¿ ¡, then the rest of Latin-1), drawn in each font's own pixel
  style; find where the fonts are made (tools/) and extend that, never a fallback font.
- VOTES ONE: his 12/13 VOTE export (records/BOHEMIA_PAOLO_VOTES_12_13_26.txt), ask rows 1150 and 1155 to 1159: the church clock song
  out; the original perk icons back and a real perk tree designed; the fight song harder; the VHS UI as 'copy of the copy' with unimportant
  elements lower; the fauxhawk wolf cut wider in the middle; the green pool song out, the families line rewritten. (The settlement half of
  his votes, rule 642 and the yards, went to SAY LESS ONE.) Avoid the fight screen while AUTO ONE runs.
- AUTO ONE: VAMILY rule 640 (a) AUTO and END TURN share the big button, a tap stops auto; (b) while auto runs, a tap on a man marks
  him and auto stops at his turn; (c) auto sends the strongest man forward first, Battle Brothers' way (the main character who can
  take anything leads). Ask rows 1142 to 1144. Open it once COMBAT FIFTEEN (639(a), the same auto brain) and FIGHT SCREEN SEVENTEEN
  (the fight screen) have landed and are archived, so no two lanes edit the fight at once.
- WIDE ONE: ask row 1172 too (12/14c made the barber's man big on the laptop, 8 to 1 on 1920 x 1080 and chunky because his body art is 28 x 108: render the barber's body at four times for the mirror, and fill the empty right half of the barber screen on a laptop). Standing screen law 17, his 1920x1080 laptop. records/BOHEMIA_COORDINATOR_EYES_12_13_26.md round three (L1 the phone is
  phone-sized on the laptop, about 6 px words; L2 the shop's black band, re-check after STORE THREE's 12/13o; L3 the narrow shop
  column). Open once UI SEVENTEEN and STORE THREE are archived.

The coordinator checks from his late save: node tools/bohemia_coordinator_late_save_eyes.js <profile> <outdir> <steps.json>.
