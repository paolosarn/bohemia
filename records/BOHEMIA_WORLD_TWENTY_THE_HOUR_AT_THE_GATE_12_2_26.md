# THE HOUR AT THE GATE (WORLD 20, 12/2/26)

WORLD 18's NEXT (1), WORLD 16's before it. JOBS 2's kind `the-line` (records/target/BOHEMIA_JOB_KINDS.json, Battle Brothers'
Patrol, bb_all/1529: 'Patrol two settlements, then come back to where the contract was accepted'): 'the client's colours walked to
two other towns and back: at each gate the crew stands an hour so the town sees whose crew it is'.

## 1. Measured first

The demo, valley K7QM9X, a new crew, 'Walk our colours through two towns' taken off the Volunteers' board (that run: the Anarchists'
job), walked to its first gate with the map read every 250 ms:

| read | clock | leg | what was on the glass |
|---|---|---|---|
| the last block before the gate | 1954 | 0 | walking |
| the next read | 2025 | 1 | standing, nothing at the gate |

71 minutes in one read: the last block and the whole hour at once (slices/bohemia_job_kinds.js legsArrive: `advance(L.wait)` in
one call, then the line 'You stand an hour at their gate'). No colours, nobody looked, the hour was a number. The crew that hates
the colours (the twist's road leg) was already drawn by WORLD 16's tollDraw; the hour was the part never seen.

## 2. Built

- **slices/bohemia_gate_stand.js** (new, BohemiaGateStand): owns standing a job's wait on the map. The job module asks
  `wants(job, L)` and hands the leg to `stand(job, L, after)`; legsDraw calls `draw(j, ...)` once a frame. The map page only loads
  it (one script tag, no hook, the patch counts unchanged: CITY_WORLD 160/1761/16).
- **records/target/BOHEMIA_GATE_STAND.json** (new): which kinds stand (today the-line), what is drawn (the colours, the townsfolk
  1 to 4, one more each 15 minutes), the words (up, back, broke; draft, in our voice). No felt number: the pace is the map's own walk.
- **slices/bohemia_job_kinds.js** (JOBS' file, two lines): the wait's jump stays for every kind the data does not name; the trip
  estimate counts what is left of a broken-off wait (L.waitLeft).
- What he sees and does:
  - he stops at the gate (the walk's end, or the step onto the town's edge mid-walk); the town's screen stays shut;
  - the hour is played the camp's way: the clock on the beat at one block's minutes where he stands (cityStepMins), times the speed
    pad, each block the world's step (mapStepWorld: the parties, the hunters); the pause pad and a road card hold it;
  - the client's colours on a pole planted just off his crew toward the town (mapFlagDraw standing, scaled to his men; walkers
    stay bare, rule 143(f)); the town's people come out a step toward him and look, one more every quarter hour; the hour fills
    as an amber arc on the ground round his men's feet (no word floats, rule 447(b));
  - a walk away, a crew that reaches him, the town opened, a camp: the colours come down, the minutes stood are kept, the line
    says how much is left; the walk he left on never stops him at that gate again; coming back stands only the rest;
  - done: JOBS' own words, the leg goes on; a walk that was into the town (a tap on it) opens it; a PLAY walk runs on.
- **gates/the_hour_at_the_gate_gate.js** (new, in the suite): THE HOUR AT THE GATE 8/0.
- **gates/the_road_and_the_line_gate.js** (JOBS 2's, re-aimed one line): its walk waits for the stand to end (a few beats, not
  one jump). 7/0.
- **tools/bohemia_world_twenty_the_hour_at_the_gate_picture.js**: the VOTE picture (records/target/WORLD_TWENTY_THE_HOUR_AT_THE_GATE.webp).

## 3. Measured after (the gate, the demo upright, 1x)

- planted (the stand off): the old jump, 66 minutes between two reads, nothing drawn;
- on: stopped at Reds' gate, the town shut; five clock times read while standing, the biggest step 6 minutes (a block there is
  5.38: paved); the Volunteers' own colour on the pole, two of the town looking at 22 minutes, the arc 36%;
- a walk away: 'Colours down at Reds with 38 min still to stand', the leg still open; a tap on Reds: 38 minutes taken up, paused
  1.5 s with not a minute passing, done, 60.0 minutes stood in all, the leg on, Reds open;
- at 1x an hour on a paved edge is about 11 beats (5.5 s); at the demo's 2x about 3 s.

## 4. A clock note for every lane (found here, not fixed: not this lane's clock)

`T.day * 1440 + T.min` is NOT a minute count across nightfall: the night is played (RUN 10/25), so at 22:00 T.day turns and T.min
stays at 1320. THE ROAD AND THE LINE's R4 prints 'minutes a leg 92/1514/49': the 1514 is a stand that crossed 22:00, really 60
minutes (its check is '>= 60', so it is green and right). This module counts what it stood (S.spent); this gate normalises its reads.
retreatNow() reads the same way (DAY.day * 1440 + DAY.min).

## 5. Not done, named

- The other kinds with a wait (ambush 90, investigate 20, carcass 15, stolen 30, night-watch 150) still jump: a line in the data
  file each makes them stand (their own look: no colours, no townsfolk), once their gates are re-aimed like the line's.
- The dark waits ('You wait for dark') still jump the hours at once.
- SOUNDS: nothing plays while the colours are up (a pole into dirt, the cloth, the crowd's murmur): for SOUNDS THREE.

[bb] Battle Brothers' Patrol: the visit is a click on the town. Ours: the visit is an hour the town watches, and it can be broken.
[analog horror] a cloth on a pole in the dead air at a gate, and the people who come out to look do not say anything.
