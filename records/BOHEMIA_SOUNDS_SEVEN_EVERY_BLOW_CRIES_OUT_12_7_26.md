# EVERY BLOW CRIES OUT (SOUNDS SEVEN 12/7/26; VAMILY rule 575, ask row 1001)

## HIS WORDS
"The enemies and the animals that I hit also have to make noise too when I hit them, dumbass."

## 1. MEASURED FIRST (rule 575(a), at a phone's size and a laptop's, in the page he plays)
tools/bohemia_sounds_seven_struck_probe.js: the demo booted through its front door by the one driver, a fight opened by the shell's
own door (nfOpen, a rolled band) against people and against every beast kind (24 kinds in five bands), played on AUTO to the end; in
the SHELL every fight sound caught after the shell's dispatcher heard it, with what each player (DEATH, PUNCH, BULLET) started.
Readings frozen in records/sounds_seven_12_07/ (probe_before_phone_portrait.json, probe_before_laptop.json and their logs), main
95e3c0d6c.

| what | phone (390 x 844) | laptop (1366 x 768) |
|---|---|---|
| landed blows on theirs that did not drop them | 33 | 28 |
| a cry voice STARTED for it | 32 (one held: one cry in 450 ms a man) | 28 |
| the cry each beast got | hurt_canine (wolves, hyena), hurt_cat (lions), hurt_big (hog, bear, camel, llama, horse, goat, mammoth) | the same |
| a beast killed | animal_canine / animal_big (3 of 3) | animal_canine / animal_big (4 of 4) |

So on paper nobody was silent. In his ears everybody was. An offline render of the shell's own punch player (the real sprite, the
real chain) of a club blow and its cry: THE CRY SAT 10.8 dB UNDER WHAT WAS LEFT OF THE BLOW (11.4 for a man), starting 35 ms into the
blow (inside its attack), pushed 'over there' (-4 dB and the top cut at 5.2 kHz, the bullets' far), and all of it under the fight's
music. The cries were also MADE (a model of a throat, tools/bohemia_the_made_voice.py), three throats for 24 kinds of beast: a
mammoth, a goat, a horse, a llama, a hog, a bear and a camel cried the same bellow; a hyena and a coyote the same yelp.
Enemy people: every enemy look in the fight's rig is a man's body (slices/fight_rig/fight_rig.json carries no woman's look for theirs),
so theirs cry as men; a woman of his cries as a woman (SOUNDS FIVE).

## 2. RESEARCH: HOW AWESOME IT CAN BE (rule 556; rule 499(h): Battle Brothers first)
- BATTLE BROTHERS (from its scripts as modders read them; not a page of our library, so UNSURE in the detail): every actor type
  carries its own sound sets by event (DamageReceived, Death, among others), each a handful of takes played at a random pitch
  near 1 at the actor's place on the battlefield; a brother grunts, a direwolf yelps, an unhold roars, a ghoul shrieks. The hit
  (the weapon's SoundOnHit) and the hurt cry are two sounds: the blow, then the voice. A death plays the Death set, never the hurt.
- DIABLO II: every monster its own GetHit and Death sounds; the GetHit plays on a blow big enough to stagger it, not on every
  scratch, so a crowd fight does not turn into a wall of cries (ours: one cry a burst for one, and the take by how hard it landed).
- DARKEST DUNGEON and XCOM 2: each enemy species its own pain vocal, mixed as loud as the impact, never under it; a soldier's pain
  line is heard over gunfire because it comes in the gap after the shot.
- FIGHTING GAMES (Street Fighter, Tekken): the hit spark sound leads, the hurt voice follows a few frames later at the hit's own
  loudness; a heavy hit picks the bigger voice. The ear hears two events only when the second clears the first one's attack.
- THE REAL ANIMALS, hurt: dogs and wolves yelp ('ki-yi'); hyenas giggle under stress and when beaten; pigs squeal, the loudest
  of the farm; cattle and bison bellow and grunt; horses squeal when kicked, donkeys bray, llamas give an alarm call, goats bleat;
  elephants trumpet; pumas scream (they cannot roar), cheetahs chirp and yelp, jaguars 'saw', lions grunt into a roar; vultures and
  condors have no song at all: they hiss and grunt.
- WHAT MADE THE BAD VERSIONS BAD: a hurt voice mixed under the hit (it is there and nobody hears it: ours); one voice for every
  creature (the ear stops believing the animal); a cry on every scratch (noise); cries stepping on each other in a burst.
- THE FINDING THAT PROVED US WRONG: ours had the cries and the gates were green; the router started one for every blow. It was
  never heard: 10.8 dB under the blow's own tail. Started is not heard: the new gate renders the mix and measures it.

## 3. THE DESIGN (what he hears, blow by blow)
He swings at a coyote: the club's swing, the blow lands on the beat, and one sixteenth later (125 ms at 120 BPM, on the grid, past
the blow's attack) the coyote yips, from where it stands on the screen (left, right). The blow's ringing tail steps back 8 dB as
the cry comes, so the voice is the thing he hears. A graze gets a small yip, a solid hit a yelp, a heavy blow a long ki-yi; the
killing blow draws no hurt cry: the coyote's death, its yelp drawn out as the tape under it slows and dies. A burst or a sweep
on one coyote gives one cry, not three. Every kind of animal its own: the dire wolf's ki-yi, the hyena's giggle, the hog's squeal,
the bear's bawl, the bull's rough bellow, the mammoth's trumpet, the teratorn's hiss and croak. A man grunts, groans on a heavy
blow, and the death sounds speak for him when he falls.

## 4. BUILT (main, this round)
- slices/fight_cries/ (tools/bohemia_sounds_the_beasts_cry.py): 22 families x (3 hurt takes by how hard it landed + 1 death), 77.9 s,
  608 KB, every take cut from frozen CC0 recordings of real animals in the repo's bank (ESC-50: dogs, cats, pigs, cows, crows, a
  rooster), shaped the tape way through the same stages as every fight sound (tools/bohemia_sounds_the_punch.py hit/span/glide/mix/
  finish, imported): nothing synthesized, no noise. Levels (loudest 50 ms): a graze -22, a hit -20, a heavy blow -17.5 (the blows
  measure -19 to -21), a death -17.5; lengths held to a graze 0.35 s, a hit 0.6, a heavy blow 1.0, a death 2.2. The kinds -> family
  table is data in index.json (30 kinds: every beast row the fight fields, the war dogs, his dog); a row not listed is guessed by
  name, never silent.
- engine/bohemia_beast_cries.js (BOH_CRIES, one script tag in the alpha's and the demo's head): the bank. Its bytes come with the
  first fight; a family is decoded ALONE when its beast is on the board, through the piece decoder at 22.05 kHz (0.38 MB at most a
  family against 6.55 MB for the whole), eight held at most, all let go between fights (BOH_DECODE.fightOnly).
- engine/bohemia_punch_heard.js: the cry on the next sixteenth (NUM.CRY 0.125, was 0.035), theirs only 1.5 dB over there with its top
  kept (no low-pass), a man's made cry lifted 7 dB, a graze -3 and a heavy blow +1.5; the blow's tail ducked 8 dB from the cry's
  onset (NUM.DUCK_DB); a beast's cry from the bank by how hard it landed (BOH_CRIES.takeK: one line for both), the old made cry while
  its family decodes; {pan}: placed where the one struck stands.
- engine/bohemia_death_sounds.js: a beast killed plays its family's death from the bank, placed; the old three until it is in.
- slices/BOHEMIA_FIGHT.html (the sound block only): SND.struck and SND.death send the struck one's place on the glass (SND.panOf);
  BOHEMIA_COMBAT_STARTED sends the beasts on the board (SND.beastsOn) so the shell decodes their cries before the first blow.
- The shell (tools/bohemia_sounds_the_punch_patch.py, tools/bohemia_death_sounds_patch.py, re-run; the alpha and the demo carry the
  same blocks): window.CRIES made beside PUNCH, loaded at BOHEMIA_COMBAT_STARTED with the board's beasts. The death patch now
  replaces the demo's block too (the punch patch's way).

## 5. GATE: gates/every_blow_cries_out_gate.js, EVERY BLOW CRIES OUT 8/0 (in the suite)
B1 the bank (22 families, 30 kinds named, CC0 animals only, levels and lengths); B2 the router (30 kinds x a graze, a hit and a heavy
blow, each its family's take, 0.125 s after the blow, placed, the blow's tail -8 dB; every kind killed its family's death; a man's cry
lifted; no bank: the old cry, never silence); B3 the game carries it; B4 a family decoded alone is the file (88 takes, envelopes 0.9996);
B5 THE REAL FIGHT, bare, a phone upright, seeded, AUTO, the shell's players in the page with the real sprites: 152 blows landed on the
living over 11 fights (six kinds of men, all 24 kinds of beast struck): 121 its own cry, 31 inside one cry a burst, 0 wrong, 0 silent;
32 of 32 beasts killed cried their own death; B6 HEARD: rendered offline, every family's cry and a man's stands 6.4 to 8.5 dB over
what is left of the blow under it (the player before: 10.8 to 11.4 dB UNDER). --plant (the players from before) goes red.

## 6. SAID OUT LOUD
Nobody's ear is claimed: measured by renders and numbers, never heard here. The bank has no horse, goat, llama, elephant or bird of
prey recording (this box reaches only the package registries; ESC-50's other clips are not in the repo): the horse's squeal is a
pig's pinched nasal and its whinny a rooster's crow slowed with a flutter, the goat's bleat and the llama's call a cat's meow with a
quaver, the mammoth's trumpet a rooster's crow slowed to brass with a cow's rumble under it, the teratorn a crow's caw slowed and a
cat's hiss. Real material, shaped; a better recording of those animals, when one can be fetched, swaps in by its family. The levels
are measured against the blow alone; the fight's music under them is the next measurement (THE FIGHT AS HE HEARS IT's ears).

[bb Battle Brothers gives every actor type its own DamageReceived and Death sets played where the actor stands; ours gives every
beast family its own hurt cries by how hard it landed and its own death, every man a grunt and a groan, placed where he sees them.]
[analog horror: the cries are real animals on worn tape, and the killing blow's cry slows and sinks as the tape under it dies.]
