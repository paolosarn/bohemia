# CAMP TEN: BACK ON THEIR FEET (12/7/26)

VAMILY rule 572 (Paolo 12/6): 'The camp shit is stupid now, I don't give a fuck about healing and staying in camp until the debuffs go
away. Just the hp is what matters.' Amends rule 567(b) as CAMP NINE built it (BUILD 12/6zzzs, records/BOHEMIA_CAMP_NINE_THE_WAIT_12_6_26.md).
Rules 564 (no healing without medicine), 565(d) (no claim without a real picture), 495 (the fix at the root), 552 (correct English),
569 (no dev text), 499(h) (Battle Brothers first).

## 1. WHAT WAS WRONG, MEASURED ON MAIN (c51f13e94, CAMP NINE's build)

The same company both ways, run through the real modules (engine/bohemia_wait.js and engine/bohemia_condition.js, the camped rate from
records/target/bb/condition.json): YOU down 30 hit points, DESI down 45 with a two-day ear, RAUL down 15, 20 doses in the bag.

| | TILL HEALED's tag | hours in camp | doses used | the ear when it stopped |
|---|---|---|---|---|
| BEFORE (main) | ABOUT 2 DAYS · 7 MEDS | **48** | 6 | closed |
| NOW | 5 H · 5 MEDS | **5** | 4 | 1.79 days, still closing |

Every man's hit points were full at hour 5. The camp then sat 43 more hours for the ear alone, because CAMP NINE's `healed` meant
'blood, armour AND every wound' (engine/bohemia_condition.js company()), its estimate counted wound days and armour hours
(engine/bohemia_wait.js estimate), and its stop lines said 'Everybody's healed up, wounds and all.' An empty TAPE count could also stop
the camp ('Out of tape') with every man's hit points full.

## 2. BATTLE BROTHERS FIRST (rule 499(h))

Hit points come back by the hour (1 marching, 2 camped; bb_all/0160). An injury heals by DAYS on one medical supply a day
(bb_all/1253, 1936), and those days run on the world's clock wherever the company is: marching, camped, in a town. The camp makes the
hit points come back faster; it is never what closes an injury. His ruling lines us up with that: the camp is for hit points, the
injury runs on the calendar.

## 3. WHAT CHANGED, EACH AT ITS ROOT (rule 495)

- **engine/bohemia_condition.js company()**: a new field, `hpFull` (every man's hit points at rule 278's line, camp_done_at). It is the
  only thing TILL HEALED waits for. `stuck` is now 'hit points down and the bag empty' (stuckOn is only ever ['meds']): armour and tape
  never hold the camp and never stop it. CAMP NINE's `healed` (wounds and all) is retired with the rule it served; `done` keeps rule
  278's meaning for the bars and the HEAL warm-up.
- **engine/bohemia_wait.js**: check() stops TILL HEALED on `hpFull`. estimate(): the hours are the slowest man's hit points at the camped
  rate, never a wound's days or armour; the doses are what those hours take from the bag (the hit points' doses, and the wound days
  that close in the same hours, rule 564), so 'YOU HAVE n' in red is still the truth. The words (draft:true, correct English, rule
  552): his man says 'Everybody's back on their feet.' (or '... Road's waiting, jefe.'); the strip reads 'STOPPED · ALL ON THEIR FEET';
  the tape's dead 'NO TAPE' word is gone.
- **slices/BOHEMIA_CITY_WORLD.html** (the camp's own block): campMake, campWaitPick and campDone read `hpFull`; the strip's message
  carries `hpFull`; the empty-bag stop has one line ('Bag's empty, jefe. Nobody heals till we buy meds.'), the tape lines that could
  no longer fire are gone. A rest with a man carrying an injury and his hit points full is not 'Nobody's hurt': his man says
  'Everybody's back on their feet.' instead.
- **slices/bohemia_wait_strip.js**: with every man's hit points back, TILL HEALED is grey and reads ON THEIR FEET (the first try, ALL ON
  THEIR FEET, was clipped on the phone's key: seen in the picture, shortened). Each man's line keeps his injury's days ('EAR 2D').
- **NOT CHANGED, because it already did what he asked**: an injury closes by the day on the map's clock wherever he is
  (BohemiaCondition.elapse, called from the map's advance(), camped or marching), drawing a dose a day from the bag (CAMP EIGHT, rule
  564); the crew card shows its days left (BohemiaCondition.injuryOf daysLeft). The gate below proves both after the camp ends.

## 4. THE GATE (rule 572(c)): gates/the_wait_works_gate.js, re-aimed

N2, W1, W2 and W8 were written for 'wounds and all' and now hold rule 572; W4 keeps rule 567(d)'s day on the clock.
Phone 390 x 844 and laptop 1366 x 768, the demo, his real taps (the phone's HEAL, the strip's keys, the phone's HIT THE ROAD):

- **W1**: three men down 30, 45 and 15 with a two-day ear, 20 doses, in a town: TILL HEALED lit with '5 H' (hours, not days), ran
  exactly 5 hours (the slowest man, 45 at 10 an hour), the clock 300 minutes, every man's hit points back, **the ear still open at
  1.79 days**, the bag 20 -> 16 (4.71 doses owed by the table, 4 whole taken, the module's count 4), healed counted once (90), then
  the clock stood.
- **W2**: DESI, with her face at the top: 'Everybody's back on their feet.'; the strip 'STOPPED · ALL ON THEIR FEET'.
- **W3**: 1 HOUR ran 60 minutes; TILL HEALED grey (ON THEIR FEET) with the ear still open.
- **W4**: TILL MORNING from 12:17 to 06:00 across the night: 1,063 minutes in 18 beats, one night billed, **the ear kept closing
  1.750 -> 1.012 days (0.738 by the clock)**, the bag down by the table.
- **W8**: off the town, hit points full and a two-day ear: TILL HEALED stopped at once (0 hours; it used to sit two days), his man
  said it; he tapped HIT THE ROAD; a day on the map's clock: **the ear 2 -> 1 days, the bag 10 -> 9, the crew card 2 -> 1 days**.
- --plant (the old stop: the wounds hold the camp): N2, W1, W4 and W8 red, 4 of 4 (W1 ran 48 hours). --plant-tail (CAMP NINE's
  dropped nightfall tail, alone): W4 red (the ear closed 0.750 days while the clock moved 0.738) and W8 red (a day on the map's clock came
  to 1,435 minutes); W1, which crosses no night, green.

Re-aimed to the new stop word, the same truth: THE CAMP READS AT A GLANCE G3 and THE CAMP COMES ALIVE C1 read 'EVERYONE WHOLE' on the
camp's tape at the stop; it reads 'ALL ON THEIR FEET' now.

## 5. PICTURES (rule 565(d)), from the demo on this build

records/target/camp10/CAMP_TEN_BACK_ON_THEIR_FEET.webp (the phone: before, CAMP NINE's own picture of the camp that sat a full day for
one ear; now, TILL HEALED running '2 H · 1 MED'; now, stopped at 11:17 with everyone's hit points full, DESI's ear still 2 days, her
line at the top), CAMP_TEN_BACK_ON_THEIR_FEET_LAPTOP.webp (the same stop at 1366 x 768), AFTER_ROAD_STOPS_AT_ONCE.webp (off the town,
hit points full and a two-day ear: it stops at once). All three from the gate's own final run on this build (BOHEMIA_SHOT_DIR).

Seen in the pictures and fixed before shipping: the grey key's 'ALL ON THEIR FEET' was clipped on the phone; it reads ON THEIR FEET.
Seen and NOT this lane's: in the running picture the top bar's clock reads 08:17 while the strip reads 09:17 (the bar draws a beat
behind the camp's hour); for UI.

## 6. THE OTHER CAMP GATES ON THIS BUILD (pre-push pass, rule 13(a))

THE WAIT WORKS 21/0 (phone and laptop, the final run); NO HEALING WITHOUT MEDICINE 16/0; HEALING STOPS ITSELF AT FULL 8/0; THE CAMP
WAITS FOR HIM 18/0; THE CAMP READS AT A GLANCE 15/0 (G3 re-aimed); THE CAMP COMES ALIVE 7/0 (C1 re-aimed; its C4 went red twice with
three and four browsers running at once and green alone); THE HEAL BUTTON 16/0; CAMP HOLDS UNTIL HE ENDS IT 14/0; HIT THE ROAD 13/0;
A TOWN IS SAFE 12/0; THE COOK AT CAMP 9/0; STRUCK DOWN 36/0; HEAL IS WARM OFF A FIGHT 4/0; THE CLOCK UP TOP 22/0 (alone; its alpha K2 went red once with three browsers at once); DEMO BUILD,
VOTE TAB and PAGES PUBLISH in the ship commit's message.

[bb Battle Brothers: hit points come back by the hour, faster camped; an injury heals by days on a medical supply a day, wherever the company is]
[analog horror: a camcorder's STOP stamp burned over three men getting up off the mattresses, one still holding a rag to his ear]
