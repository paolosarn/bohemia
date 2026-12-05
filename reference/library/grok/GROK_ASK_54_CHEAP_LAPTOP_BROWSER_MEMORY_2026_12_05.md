source: Grok, unverified, written 2026-12-05
COORDINATOR FILTER 12/5: PASSED WITH A WARNING. No reference game outside its department. WRONG ON ONE RULING: it says no rule sets a 400 MB budget; rule 512 (12/4) does (memory about 400 MB, first download under 10 MB, the site well under 900 MB). NO LINK ON ANY NUMBER (the 30 MB song, the 80 MB tab, width x height x 4) and 2.4 KB against the round-six depth bar. WHAT HOLDS, AS JOBS: stream the songs (row 869, SOUNDS FIVE already owns it); free decoded pictures off screen and pack sheets into atlases, pool objects (PLUMBER SIXTEEN, rows 868 and 870). Canvas against WebGL: PLUMBER SIXTEEN reads the code and says which the map uses before anything changes.

# ASK 54: The Cheap Laptop and Browser Memory

## PAOLO SAID IN THIS CHAT:

https://raw.githubusercontent.com/paolosarn/bohemia/main/reference/BOHEMIA_GROK_PASTE.md

## MY PROPOSAL:

The master locks Bohemia as one act. Rule 510 wins. The studio's own playtest found the game uses 1.5 to 2.2 GB in a browser tab after ten towns, against about 400 MB for a cheap laptop, and crosses the map at under 5 frames a second there.

Light browser games keep memory and frames down by:

- Streaming music instead of decoding a whole song. A three-minute track at 44.1 kHz stereo uncompressed is about 30 MB in RAM. Streaming load type decodes on demand.
- Freeing decoded pictures, sprite sheets and atlases when they leave the screen. Decoded image memory is width times height times 4 bytes plus metadata. One atlas replaces dozens of separate images and cuts the overhead.
- Choosing Canvas 2D against WebGL by scene size. Canvas is lighter and faster for a few hundred sprites. WebGL carries extra buffers and anti-aliasing overhead and uses more memory even for small scenes.
- Chrome counts a tab's memory as the process plus shared GPU process. A static page sits around 80 MB. A canvas or WebGL game can reach hundreds of megabytes. Close background tabs and turn on hardware acceleration.

Sprite sheets and atlases reduce texture binds and draw calls. One sheet instead of many individual images lowers both download size and resident memory. Object pools avoid creating and destroying objects every frame so the garbage collector does not hitch.

Bohemia has no locked rule that says the game must stay under 400 MB or that it must use Canvas instead of WebGL. The master does not say which assets can be streamed or unloaded while the analog-horror look stays.

A LITTLE THING FROM the memory guides that already show a decoded image costs width times height times 4 bytes and that streaming audio avoids the full track in RAM.

WHAT IS CERTAIN: 1.5 to 2.2 GB after ten towns is too high for a 400 MB laptop. Streaming audio, atlases, and unloading off-screen assets cut memory. Canvas is lighter for small scenes. One act.
WHAT IS NOT: Exact current asset sizes in Bohemia. Whether the game uses WebGL or Canvas today. Target frame rate on the cheap laptop.
WHAT WE SHOULD ASK NEXT: Whether the next sweep should measure the live game's memory by system or by asset type.
