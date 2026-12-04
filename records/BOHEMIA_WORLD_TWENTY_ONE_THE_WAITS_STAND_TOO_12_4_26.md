# THE WAITS STAND TOO (WORLD 21, 12/4/26)

WORLD 20's NEXT (handoffs/WORLD_THIRTEEN.md, its HANDOFF READY block): "THE OTHER WAITS STAND TOO". The coordinator's VAMILY 12/4:
"First, the five job types still to fix." Rules read: 480(b) improve what we have, 482 more cooking and improving, 495 no duct tape,
499(h) Battle Brothers first, 500 to 510 (510: one act; nothing in this lane's Bohemia work changes).

## MEASURED FIRST

- The data (records/target/BOHEMIA_JOB_KINDS.json) names six kinds with a wait on a leg and six with a wait for dark:
  - wait: the-line 60 + 60 (stood since WORLD 20, 12/2), night-watch 'WATCH TILL DAWN' 150 (an 'again' leg on the place he held at dark),
    ambush 'THE CUT' 90 (a road leg), stolen 'READ THE TRACKS' 30, investigate 'LOOK' 20, carcass 'THE KILL' 15 (spot legs);
  - dark: bounty, signal (two masts), follow (a road leg), farm, night-watch's first leg.
- slices/bohemia_job_kinds.js legsArrive: every one of them except the-line jumped the clock in one call (advance(L.wait) and
  advance(NIGHT_FROM - T.min), up to twelve hours) and said a line. Planted in the gate below: the stolen thing's 30 minutes went past
  between two reads with nothing drawn.
- slices/bohemia_job_kinds.js legsDraw drew every road leg with a fight as a toll crew (WORLD 16's tollDraw), the ambush's THE CUT
  too: the convoy's guards stood at a barricade on the cut before he had lain down to wait for them.
- Rule 431(a)(f) (Paolo 11/7): no vultures on the map, nothing circles a kill. The meat's leg is named 'UNDER THE VULTURES' (JOBS'
  words, spoken only); nothing here draws a bird.

## BUILT

One thing, one place (rule 495(b)): the wait (how long, its words) stays JOBS'; the standing of it on the map is
slices/bohemia_gate_stand.js (WORLD 20's module, grown, not a second one).

- **Every kind the data names stands its wait where it is** (a town's gate, a spot, a road): `wants(job, L)` no longer needs a town
  leg. A place out there is the leg's own spot and name; a town's gate opens the town after the hour as before.
- **The dark stands too**: `wantsDark(job, L)` and `stand(job, L, after, { dark: minutes })`; the minutes are the clock's own each
  time he arrives (18:00, the night is played); breaking it keeps nothing but what he stood (the clock is the clock).
- **The pace**: the walk's block a beat where he stands (cityStepMins x the speed pad) as before; a long wait never takes more than
  `beats_most` (12) beats, never faster than the camp's own hour a beat (`camp_mins_a_beat`, campHour's advance(60)); the world takes
  a step for every block of time stood (the camp does six an hour). The hour at a gate (6 beats) and the short waits are untouched.
- **The looks** (data: kinds.<kind>.look / mark; the art the game already has, rule 482):
  - night watch: **fire**: the camp's own fire (camp_two/kit.png fire_0..5 on the beat) at the front-left of his crew, its light at
    night;
  - ambush: **convoy**: from 30% of the wait the escort job's voted truck (slices/fight_rig/map_caravan_truck, mapCaravanSheet) comes
    up the paved road toward the cut (the road's own read, BohemiaTraffic.paved, now shared), two trucks, a block and a half off when
    it is done; and legsDraw draws no toll for a road fight that comes after a wait;
  - stolen: **tracks**: pale boot prints (the dust kicked up) and a dark drag groove read out toward where they went (the next leg),
    further as the minutes run, at his men's size;
  - find-out: **beam**: a torch from his man's hand sweeping the ground in front of the crew on the beat, stronger at night;
  - the meat: **kill** (a mark, not a look): the carcass module's own beast on its side (BohemiaCarcass.heapAt, the same heap, the
    same scale and fade; an ancient bison) beside where his crew stands, drawn from the take until the leg is done;
  - the dark: the ring in the night's blue; the map's own light goes down round him.
- **The one-fight-a-step fuse**: MEASURED on the night watch walked on the phone (tools/bohemia_jobs_the_new_kinds_on_the_phone.js):
  after the watch's first fight CITY_CONTACT_POSTED stays up until his next step, and the small hours broke 'contact' on their first
  beat, 15 times in a row, the job never paid. The fuse is the map's (one step, at most one fight); standing still, the stand now
  clears a stale one each beat by the map's own rule (campStale: nothing up, the fuse cleared), the camp's every hour.
- **Words**: up / back / broke for each kind and for the dark, draft, our voice, no em dash, no Spanish (the player does not speak it).

## GATES (foreground, one browser at a time, timeout 560)

- **THE WAITS STAND TOO 13/0** (new, gates/the_waits_stand_too_gate.js, in the suite): S1 the data, S2 one thing one place, P1
  planted (the stand off is the old jump), W6 the kill from the take, W7 no toll before the ambush's wait, W1 to W5 each kind stood
  in steps with its look drawn and its wait whole and its leg on (the find-out's stranger's card next; the watch's small hours with the
  fuse planted up), W8 the bounty by day to 18:00 in 12 beats, W9 the tracks broken and taken up, W10 nothing threw.
- THE HOUR AT THE GATE 8/0 (unchanged, its H1 and H2 still read the old lines).
- GET IT BACK 6/0: re-aimed one line (its walk waits while he stands: READ THE TRACKS is stood now).
- THE CARD READS THE NIGHT 6/0: its reader (tools/bohemia_jobs_the_card_reads_the_night_on_the_phone.js) walks each job's clock in
  one synchronous call, so it turns the stand off inside that call and back after (the jump is the reader's, never the game's).
- THE NIGHT, THE TURN AND THE BID: the files 7/0; the watch walked alone on the phone with the re-aimed tool (one line: wait while he
  stands, pressing play if a fight left the pad paused): PAID 132 of 132, both fights. The whole gate (eight jobs, two builds, two
  shapes) does not fit a round on this box.
- tools/bohemia_content_drive.js: one line, the next walk waits while he stands.
- THE PATCH LAYERS: mine unchanged (a copy of `paved` caught and folded into BohemiaTraffic.paved); R2 (the fight page's hooks) and
  R5's 'fill' are main's own.

## FOR OTHER LANES

- JOBS: the words when a wait is done are still yours (waitSay, 'You wait for dark: ...'); the stand hands the minutes stood to the
  dark's line. A new kind that waits stands as soon as it has a row in records/target/BOHEMIA_GATE_STAND.json (a look from: fire,
  tracks, beam, convoy; or the mark 'kill').
- SOUNDS THREE: none of the looks has a sound yet (the fire's crackle, the trucks coming, the torch's click).
- DIRECTION: the looks are the game's own art (the camp's fire, the escort truck, the carcass heap) and two drawn marks (the prints,
  the torch's light); golden them or send a better print.

VOTE world21-the-waits-stand-too-12-4 (a picture, stand_in): records/target/WORLD_TWENTY_ONE_THE_WAITS_STAND_TOO.webp
(tools/bohemia_world_twenty_one_the_waits_stand_too_picture.js).
