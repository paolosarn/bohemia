NEON ONE (neon-one): session_01GKDyuuhqWgpB834LjgLdVg, 12/15 LATEST. VAMILY rule 651, ask row 1189 (Paolo 12/15: 'give like the
buildings like cyberpunk like accessories... That would make sense in our world... I don't want it to look like steampunk shit... 1 or 2
building accessories or like... floor accessories... each different main settlement').

BUILD 12/15b - THE TOWNS GET A LITTLE CYBERPUNK, SEEN IN PICTURES AT THE THREE SIZES, NOT YET IN HIS HANDS.
Every main town (the thirteen faction seats; Custom is his own place, YOUR PLACE TWO's) wears one piece of 2050 hardware the crash left
half working, in its faction's colour and for its own reason; the Network and the Anarchists two (fifteen):
  Caravans THE CHARGE RACK (batteries on clips, charge climbing, amber digits, solar shingles on the roof) / Cartel THE DRONE DOCK (roof) /
  Remnants THE WATCH UNIT (roof: mast, camera pod, one flood dead, light bar red only) / Network THE EYES (camera cluster, junction box,
  bundle) and THE HOLO-AD (roof: teal static, the eye rolling) / Mob THE STATIC SCREEN (hotel top floor, bulbs, dice in the snow) /
  Church THE CANDLE-LIT SCREEN (gold cross in the snow, candles, a car battery) / Reds THE TICKER (bank entablature, red LED words by id) /
  Blues THE WATER KIOSK / Anarchists THE DEAD CHANNEL WALL (stage) and THE PIRATE MAST (porch house) / Colorful THE NEON HEART /
  Trades THE PATCHED ROOF (shingles, a work drone on its perch) / Homeless THE GRATE (teal leaking up at night) / Volunteers THE COLD BOX.
HOW: modelled in Blender at the towns' own camera and pixel (tools/bohemia_neon_one_the_towns_get_a_little_cyberpunk_12_15_26.py:
render [ids] / place / sheet; bpy 4.2 in a python3.11 venv), day and night, shadows caught; placed off a building's foot per picture
(slices/neon_pieces/neon_pieces.json at[src]); the live parts (ticker, static, cross, holo, dice, eyes, charge, ring, flames, neon, glows)
drawn on the beat by slices/bohemia_neon_pieces.js, called in BOHEMIA_SETTLEMENT_SCREEN.html draw() after drawTraitLooks, before the
people, and in the flip. Measures in records/target/neon_one/measures/.
GATE: THE TOWNS GET A LITTLE CYBERPUNK (gates/the_towns_get_a_little_cyberpunk_gate.js; planted red: a brass gear fails the material and
the pixel test). Record records/BOHEMIA_NEON_ONE_THE_TOWNS_GET_A_LITTLE_CYBERPUNK_12_15_26.md.
FOUND, NOT MINE (for the coordinator): a town never turns to its night picture in play; the map's town-open message carries the hour but
not the night (BOHEMIA_CITY_WORLD.html loopPostOpen), so view.night only changes while he heals there or in a camp. The night pictures
and these pieces' glow exist and draw when the screen is told it is night.
NEXT (only when he asks, rule 651(d)): a second piece for the one-piece towns, ground pieces in the streets, the region's places, camps.
TAB: RUN (any main town).
