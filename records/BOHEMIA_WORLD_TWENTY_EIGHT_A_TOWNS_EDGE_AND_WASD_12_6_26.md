# A TOWN'S EDGE IS PLAIN TO SEE; WASD WALKS THE PARTY (WORLD TWENTY-EIGHT, 12/6/26)
# VAMILY rule 534 (a)(b), with 533 (a)(b) and 545 (c); rule 556 (this page is written BEFORE the build, the build commit cites it);
# 499(h), 495, 512, 480(c).

## HIS WORDS
'all settlements are strange with it, sometimes so weird with the tiles entering the city, you're not quite sure where the territory
of the clickable stuff starts... how come we can't have a game where, if I'm on my mouse or using a keyboard, could I press WASD to
move my team around, or what's up with that?'

## 1. RESEARCH: HOW AWESOME IT CAN BE
BATTLE BROTHERS (the wiki's Keyboard Shortcuts page through Grok ask 105, already in slices/bohemia_ui_materials.js
__BATTLE_BROTHERS_KEYS__; a PC keyboard guide for Blazing Deserts and the Steam forums, searched 12/6: WASD or the arrows move the
CAMERA, the wheel or Page Up/Down zoom, Space pauses; a key reference in the top corner shows the options when hovered):
- The world map has no 'where does the town start' problem because a settlement is ONE icon and the mouse tells you the moment you
  are on it: the icon lights, a tooltip names it, and the cursor itself changes. You never wonder whether a click enters or walks.
- The party is moved by a click, never by the keys; WASD is the camera. His ask is the opposite on purpose (rule 534(b)): ours WALKS
  THE PARTY with WASD and the arrows are the camera. Games that steer a party on a strategy map with the keys (a ship steered on a sea
  map, a caravan on an overland map) work when a held key is a held walk: it keeps going while held, stops a step after the key comes
  up, and walking INTO a place enters it, the way the click would.
- What makes bad versions bad: a hover that only shows a name (a tooltip that is the only clue), a hit area bigger than the picture
  (the old wide invisible ring, rule 533's complaint), and keys that move one tile per press so a crossing is forty presses.
THE REAL WORLD: a town is entered at a gate or a road, so the edge of its ground is a thing you can see (the wall, the last houses);
you know you are at its door when you stand on the road in front of it.

## 2. THE COOKED DESIGN: what he sees and does
- THE EDGE: when the mouse is over anything a click would open as a town (the map's own answer, BohemiaMapFinger.which: the same rule
  the tap uses, so lit means a click enters), the town's ground lights its edge: a one-pixel line in the town's own colour round the
  blocks it is painted on (THE BORDER IS ONE PIXEL WHERE HE SEES IT; COLOUR IS TERRITORY), a dark line under it so it reads on any
  ground, the door it would be entered by marked with a small ring on the ground, and its name plate outlined. The cursor is a hand over
  anything a click does something with, the plain arrow over bare ground (the click only walks).
- On the phone (no mouse): a finger held on a town lights the same edge until it lifts; the tap is the same tap.
- THE PARTY: when his crew stands on or beside a town's ground (where the next step or tap enters it), that town's edge is lit too, so
  he sees the door he is at.
- WASD WALKS THE PARTY on a computer: W up the glass, S down, A left, D right, two held at once the diagonal between; held, the crew
  keeps walking block after block on the map's own walk (its minutes on the clock, roads faster, the camera following him); let go, he
  stops at the next block. A walk into a town's ground enters it (the door he walks into). A key walk opens nothing it only passes
  beside (rule 533's root 2: a walk opens only what it was aimed at).
- THE ARROWS pan the camera, as before; the wheel zooms, Shift centres.
- THE KEYS LIST: in the settings card (Esc opens it with nothing else open, the gear), on a computer only, a short list: WASD walk,
  arrows look, wheel zoom, Space pause, Shift centre, C company, I bag, T camp, F tracks, F5 save, F9 load, and in a fight Space wait,
  F end turn, R end round, Tab next man. The keys and their words in one data file (records/target/bb/keys.json, the mods law).

## 3. THE BUILD
- slices/bohemia_town_edge.js (new, one module): BohemiaTownEdge.draw(ox, oy) from the map's draw; the pointer read on the canvas (a
  mouse's move, a finger's press); the cursor; BohemiaTownEdge.walkKey(key, down) for WASD.
- slices/bohemia_ui_materials.js __BATTLE_BROTHERS_KEYS__ (UI's): WASD hands the walk to BohemiaTownEdge.walkKey; the arrows keep
  the camera.
- slices/bohemia_settings.js (UI's settings rows): the KEYS row from records/target/bb/keys.json, on a computer only.
- Gate: gates/a_towns_edge_and_wasd_gate.js.
[bb] a settlement lights and names itself under the mouse and the cursor says what a click does; WASD is the camera (ours walks).
[analog horror] the edge is a thin scan-line of the town's colour, the way a tracking line crosses a tape: the town is there, the line
says so, nothing glows.
