# THE LAST POLICE DRONE: THE FIGHT'S OWN LOADING SCREEN (the coordinator, 12/13/26)

VAMILY rule 641 (a NEW RULING over rule 407), ask row 1148. His words:

> 'we have the loading screens right? They look really good but it's kind of like chill vibes a little bit. What if I needed you to
> create the coolest loading screen but this would be the transition from the worlds into the actual combat... right now that
> overworld transition zooming in stuff honestly it just looks so ugly bro. It makes people confused like what's going on... rather
> than a proper just still of a loading screen, maybe even kind of GIF like we have for the loading screens... the coolest combat
> loading screen to really capture the feeling of Bohemia, its combat and its world and the economic apocalypse. What would you do?
> I want to see you take one stab at it and I want you to really try to impress me.'

(On 11/4 he had asked for the zoom instead: 'I don't want even a real loading transition between combat, I low-key just wanna see
it zoom in'. Newest wins; rule 641 says so in its own words.)

## WHAT IT IS

The city stopped paying its police in the crash. One patrol drone still flies its route over the valley, filming for a dispatch
that stopped answering. It finds your fight before you do.

- **The picture:** a thermal camera, white-hot, 17 m up behind your company. A suburb street of the game's own ranch houses behind
  block walls, dead palms, dead streetlights, cars left at the curb when the gas ran out. Your five men in the street below, backs
  to the camera, aiming. The other crew's seven behind a burning car, a concrete barrier, sandbags and a wall of shopping carts, a
  drum fire behind them. A pallet of car batteries in the road between the two (the money they are about to kill each other for).
  Two men already down, one each side, gone grey as they cool (morbid, never gore). One house up the street has warm windows:
  somebody still lives there, hiding.
- **On the beat:** twelve keys a bar at 120 BPM. Their guns flash on keys 0, 1 and 3 (the one), yours on 6, 7 and 9 (the three),
  each with a streak of tracer; the camera's auto gain dips the whole street for a key when a flash fills its window. The drone holds
  station in the wind (a small loop, a little roll), the fire flickers, the loop never shows its seam.
- **The medium, baked in (the feeds' way, analog horror at the source):** every surface an emitter at its own warmth (asphalt and
  walls still giving back the day, roofs cold because they face the night sky, glass showing the cold sky, metal cold, people
  white), the warmth falling off at a grazing angle the way emissivity does; the thermal core's halo round anything hot, its column
  stripes, its grain, the optics' shading, and the downlink's real JPEG blocks.
- **The drone's own screen:** the reticle, the four corner brackets, the heading tape that drifts as it turns in the wind, and boxes
  riding the other crew (one in five dropping a key: the tracker losing and finding them), baked into the picture. The words drawn by
  the page in the game's ROM font, from slices/crashbox/fight_drone.json (draft:true, WORDS' to change): BOHEMIA PD AIR 2, PATROL
  0447 CONTRACT LAPSED, WHT HOT, NFOV 4.0x, the place, the day and the clock, HEAT SIGNATURES over the other crew,
  DISPATCH: 10-71 SHOTS FIRED and NO UNITS AVAILABLE blinking on the beat, BATT 11%, and the UPLINK bar.
- **The sound:** real CC0 recordings only (the feeds' rule): a helicopter recording sped up into a small drone's rotors, the Free
  Firearm Sound Library's far shots laid exactly on the keys the picture flashes on, the slap of the walls off each one, a fire and
  the wind on the mic, at -30 dB (three over the feeds, because this is the fight, still under the music).

## HOW IT PLAYS

The map's zoom into the fight is gone. The moment a fight is handed over, the drone covers the glass and the fight is built under it.
The UPLINK bar is the build's real steps (the fight's page made, its fight running, its board drawn), never a timer. When the board is
up the screen holds to the end of the bar (never less than one whole bar), the last key is the drone losing its signal, and it cuts
into the fight on the one. If a fight never says it is up, the zoom's own 22-second limit shows it anyway. On a phone upright it uses
the tall loop; sideways and on the laptop the wide one, cover-fit, the fight kept in the middle.

## THE FILES

- slices/bohemia_fight_drone.js: the screen (BohemiaFightLoad.show(d, go); window.__FIGHT_DRONE_OFF brings the zoom back)
- slices/crashbox/fight_drone_wide.webp (768 x 432 x 12), fight_drone_tall.webp (432 x 768 x 12), fight_drone.mp3, fight_drone.json
- tools/bohemia_coordinator_the_last_police_drone.py: the render (Blender 4.2, Cycles on the CPU) and the medium (numpy, Pillow)
- tools/bohemia_coordinator_the_last_police_drone_sound.py: the sound
- tools/bohemia_coordinator_the_last_police_drone_card.js: the screen filmed at his three sizes for the VOTE card
- gates/the_fight_has_its_own_loading_screen_gate.js: THE FIGHT HAS ITS OWN LOADING SCREEN (F1 to F5, three planted mutations)
- the hook: slices/BOHEMIA_ALPHA_0_9.html, __THE_FIGHT_HAS_ITS_OWN_LOADING_SCREEN__, before the zoom
- the old zoom's gates (THE ZOOM DOWN INTO THE BOARD, SMOOTH IS A BUDGET) now measure the zoom where it still runs (the drone off for
  their own run); THE FIGHT HOLDS WHAT IT SHOWS waits for the drone to leave; THE UI MORPHS counts the drone as the door's cover

## THE REFERENCE CHECK

Beside the feeds it joins (THE ROAD IN, THE INTAKE): the same craft (the game's own models, the medium baked, twelve keys, tall and
wide, its own quiet sound), harder, because this one is the fight. No reference game.

## THE HD REDRAW (12/14, ask rows 1162 and 1167)

Paolo 12/13 kept the drone ('I do like that loading screen for combat') and asked for it sharper ('not as HD as I would like'), then
threw out THE BOOK's old men ('Wtf is this guy man some old ass asset man'). The drone is redrawn the same way:
- every key 1536 x 864 wide and 864 x 1536 tall (was 768 x 432), laid out 3 x 4 and 4 x 3 so a sheet stays under the WebP limit;
- the cast is the game's people as they are now: PORTRAIT's faction bodies built from CHARACTER's looks
  (tools/bohemia_portrait_the_head_from_the_model.py --faction-body / --crew-body), posed by tools/bohemia_combat_the_fight_poses.py:
  his side crew_you, volunteers, remnants, trades, homeless; theirs the Mob, the Cartel, the Reds and the Network; the dead a Blue and
  a Mob man. None of COOK THREE's October men are left in it;
- the gate holds both reels at HD now (F2: no key under 1536 x 864).
Filmed in the game at his three sizes: records/target/coordinator_eyes/THE_LAST_POLICE_DRONE_{up,side,laptop}.png and the moving
card records/target/coordinator_eyes/THE_LAST_POLICE_DRONE.webp. His verdict (up) stands; the card is not asked again.

## THE LOADING SCREEN LOADS (12/14, ask row 1168, BUILD 12/14a)

Paolo 12/14: 'Yo the combat loading screen dont load frfr.' Two causes, found by THE SITE SERVES WHAT THE GAME LOADS and a slow-phone run:
1. The site never published the reels' words files. tools/bohemia_publish_list.js copies only what a page names; the files sat in
   slices/crashbox/ under names the page built in code, so slices/crashbox/fight_drone.json and fight_book.json were a 404 live. The
   page fell back to the first drone's layout (768 x 432 keys in a 1 x 12 strip): right for the first drone, wrong for both HD sheets.
   The reels now live in slices/fightload/ (<reel>.json, <reel>.mp3, <reel>_<view>_NN.webp); the page names the folder, so it ships
   whole (rule 3 of the list).
2. The HD sheets (4608 x 3456, 15.9 million pixels, 64 MB once decoded, two held at once) were more than a phone holds beside the game.
   Each key is its own file now (1.3 million pixels), the page shows one at a time, the first is decoded before the build starts.
And the screen holds up to 45 s while the fight is still loading (the zoom's 22 s cut into the fight's own LOADING THE GROUND on a
slow phone). Measured on 390 x 844 at a quarter of the CPU and a 1.6 Mbit network: the reel on the glass and moving for the 28 s the
fight took, then the cut into the fight. Gate legs F6 (no picture over 2.5 million pixels, the first key decoded first) and F7 (every
reel file on the deploy's list), each with a planted red. The makers write keys now (tools/bohemia_coordinator_fight_load_keys.py).
