# HARVEST SOUNDS ONE: THE RESEARCH AND THE DESIGN, BEFORE THE BUILD (12/15/26)

VAMILY rule 648(f), ask row 1207; rule 556 (research how awesome it can be before you build his idea). Lane HARVEST SOUNDS ONE (session_01GKDyusHHq8GCEqZVp8M4Wc).
Written and committed BEFORE the first build commit; the build commit cites this file.

## His words

Paolo 12/15: 'during the harvesting shit i need 2 hear like 2 of the uglist most uncomfortable meat harvesting sounds possible please'.

Rule 648(f): two sounds, the ugliest and most uncomfortable the studio can make, from real material (the foley way: wet cloth and raw
meat for the opening, snapped celery and green wood for a joint giving, fruit and a wet sponge for the cavity; never the dead noise
recipe, never a real person's recording), placed on the harvest scene's beats (the knife's first opening, a joint parting), analog
horror at the source, never gore on the glass; both also go to the VOTE tab so he can keep or kill each (rule 580).

## 1. HOW FILM AND GAMES MAKE THIS SOUND (the school)

Nobody records a real animal being opened for a film or a game. Every butchering and gore sound people remember is FOLEY: real
material standing in for the body, close-miked, layered, often pitched down.
- FLESH SPLITTING: celery cracked, then a bell pepper crushed for a hollow tone (Adrian Medhurst, Mortal Kombat 2021, Yahoo/Insider
  'How the gory sounds in the Mortal Kombat movie were made'). A hammer into a melon for a sharp break (same).
- WET: a soaked leather chamois, squeezed, for gushing and squishing (No Film School, 'tips how record gory stabby sound effects');
  Gary Hecker layers a wet chamois with his own mouth for bones cracking and blood spraying, then pitches it DOWN so it reads thick
  (Mental Floss, 'How Foley Artists Make Horror Movie Sound Effects'). (His mouth is the one thing we cannot use: never a real
  person's recording. Our 'thick' comes from viscosity and size in the model instead.)
- BODY OPENING: watermelon: crunch, cut and rip the peel for dismemberment and body-opening; a knife through the pulp for flesh
  slices (No Film School, 'Want the perfect gory sound').
- INSIDES: chocolate pudding and latex hoses squeezed for intestinal movement (V/H/S/2, same source).
- BONE: lamb rib bones and a whole chicken bought for a new bone break (A Sound Effect, Asbjoern Andersen).
- GAMES: The Last of Us Part II's team stacked 'throaty, wet' layers on the Rat King (GamesRadar, 'The making of a Rat King'):
  wetness is what the ear reads as body.

What makes the good ones good: (1) a REAL material with a body's physics in it (water held in fibres, a skin under tension, a stiff
fibre that fails); (2) CLOSE: the mic an inch away, no room, the low end swollen by proximity; (3) LAYERED as events, not textures:
a stick, a give, a release, a settle; (4) SLOW: pitched down, held, the ear made to wait. What makes the bad ones bad: one generic
'splat' (a single texture with no events inside it), too bright (fruit at its own pitch reads as salad), a reverb tail (it puts the
sound in a movie, not in front of your face), and a sound that tells you it is a sound effect by repeating the same take.

## 2. WHAT MAKES A SOUND UNCOMFORTABLE (the real world)

- The sounds people find hardest to sit through are BODY sounds made close: wet mouth sounds, chewing, slurping (misophonia work:
  the triggers are mostly oral and nasal sounds of another body; disgust, not plain irritation, is what separates the strong
  reactions; pathogen disgust is linked to them; BPS Research Digest, American Journal of Audiology 2026, APA 'Speaking of
  Psychology: misophonia'). A field-dressing sound is that family: wet, slow, a body, close.
- CONTEXT carries it: the same sound is worse when you see what made it (the research above: triggers are only partly acoustic). So
  the sound must land exactly on the knife on the tape: on the beat, synced to the picture, or it is a sound effect over a cartoon.
- THE PAUSE BEFORE THE GIVE: tension is built by holding a strain and making the listener wait for the release (the creak of a
  joint under load before it pops; a skin dimpling before it parts). We hold it for exactly one beat (500 ms at 120 BPM), the
  scene's own grid: the ear can count it and dreads the next beat.
- WRONG SPEED: a cut that does not run smoothly but sticks and jerks (stick-slip) reads as effort and resistance, which reads as
  something that does not want to come apart.
- STRAGGLERS: the sound does not end when you expect it to. A last fibre ticks, a drip lands after the silence. The ear is told it is
  over and then told it is not.

## 3. THE MATERIAL: PHYSICS, NOT NOISE (NO SAND)

This container cannot reach a foley library (freesound, archive.org: refused by the network). The CC0 bank on disk (ESC-50's CC0
clips, tools/bohemia_from_a_recording_sources.json) has no meat, no celery, no fruit. So both sounds are RENDERED FROM PHYSICAL
MODELS OF THE REAL MATERIAL, each event a physical thing with its own numbers, and NO noise generator anywhere (the dead recipe,
second votes 32e: white noise through a filter is the sound of sand):
- WET = BUBBLES. A liquid's sound is the acoustic emission of bubbles (van den Doel, 'Physically based models for liquid sounds',
  ACM TAP 2005; used as-is by Zheng and James' Harmonic Fluids). Each bubble is a damped sine at its Minnaert frequency (f x d =
  6.52 kHz mm for a bubble of diameter d at STP), its pitch rising as it nears the surface (xi about 0.1, van den Doel's listening
  study). Blood, fat and the fluid in a body are thicker than water: viscous damping is raised and the bubbles are big (3 to 12 mm:
  540 Hz to 2.2 kHz down to 270 Hz), which is what Hecker gets by pitching his wet layer down.
- TEARING = FRACTURE. Hide and connective tissue part fibre by fibre: a fibre-bundle model (fibres with random strengths, the load
  shared out as each one fails, so breaks come in avalanches, the crackling of real fracture). Each break is an impulse that rings
  the tissue's body: soft, heavily damped low modes (meat) or stiff, brighter, short modes (cartilage, green celery-like fibre).
- THE BLADE = FRICTION. Steel dragged through wet skin sticks and slips (a stick-slip oscillator: the blade holds until the force
  passes static friction, jumps, holds again): an irregular, pitched rasp whose rate follows the hand's speed, the squeak of a wet
  chamois.
- THE OPENING = A CAVITY. When the belly wall opens, the air pocket inside is a Helmholtz resonator whose neck widens: a low
  'schlup' falling in pitch as the opening grows (a wet sponge or a melon's inside, the foley stand-in).
- THE JOINT = CAVITATION. A joint popping is a cavity forming in the joint's fluid (the knuckle-crack physics): one sharp, low pop.
  Before it, the ligament under load creaks (stick-slip in a tough fibre: green wood); at the give, the cartilage snaps like
  celery (a dense fracture avalanche in a few milliseconds, bright stiff modes plus the cells' water bursting in tiny bubbles); then
  the ball comes out of its socket (suction: the cavity resonance with a rising then cut pitch).

## 4. THE DESIGN: WHAT HE HEARS, BEAT BY BEAT

The scene (slices/bohemia_harvest_scene.js) is BLEED, OPEN, SKIN, QUARTER, COOL, two beats each at 120 BPM: OPEN starts on beat 2
(1.0 s), QUARTER on beat 6 (3.0 s). Each sound is posted the moment its step starts and carries how late the post is, so the
give lands exactly on the next beat.

THE FIRST OPENING (harvest_open, about 2.3 s), from OPEN's first beat:
- 0.00 the knife's point sets on the hide: a small wet contact (a few tiny bubbles where the steel meets the wet hair).
- 0.00 to 0.50 THE PAUSE: the hide resists. A low stick-slip creak of skin dragging on steel, slow and uneven, getting tighter. The
  camcorder's automatic gain, hearing almost nothing, leans in: its own mains hum swells under the creak (analog horror at the
  source: the machine listening harder in the quiet).
- 0.50 (beat 3, on the beat) THE GIVE: the point goes through. A wet pop (the tissue's low body struck once), the gain slammed down
  by its own AGC, and the release: a burst of thick bubbles.
- 0.50 to 1.00 the knife runs: a fibre-by-fibre unzip, sticking and slipping, wet the whole way, each fibre's break ringing the meat.
- 1.00 (beat 4, SKIN's first beat) the belly wall falls open: the cavity's low schlup, its pitch falling, and the heavy settle.
- 1.00 to 2.30 the drip: big slow drops into the open body, spaced out, the last one late.

A JOINT PARTING (harvest_joint, about 2.2 s), from QUARTER's first beat:
- 0.00 to 0.50 THE PAUSE: the blade works into the hip, a stiff scrape on cartilage (short bright stick-slip), and the ligament
  creaks under the lever: green wood bending, slower and slower. The gain leans in again.
- 0.50 (beat 7, on the beat, the first quarter coming free on the tape) THE GIVE: the snap (a celery-fast fracture of stiff fibre,
  the cells' water bursting), the cavitation pop under it, the limb's weight dropping (a low thud of the body).
- 0.50 to 1.00 the ball leaves the socket: suction, the cavity's pitch rising, cut off with a wet release.
- 1.00 to 2.20 stragglers: the last tendon fibres tick, two or three, apart; a drip.

Both are recorded the way the scene is filmed: one camcorder mic close on the work. At the source, never a filter laid over a
clean sound: the mic's band (a cheap electret capsule, about 80 Hz to 9 kHz), proximity's swollen low end, the automatic gain
riding the level (leaning in on the pause, slammed on the give), the tape transport's slow wow (0.5 Hz) and fast flutter (about 8
Hz) bending every pitch a hair, and the tape's soft saturation on the peaks. No reverb: there is no room, only the dark and the mic.

Never gore on the glass: the picture is untouched (silhouette, the knife, the steam). The ugliness is all in the ear.

## 5. HOW IT PLAYS AND HOW LOUD (mixed under the music)

The shell plays both from one small bank (slices/harvest_heard/), decoded with the fight's other sounds when a fight starts, on the
effects bus like the blows (the music keeps going under the end screen, nothing ducks it). The loudest 400 ms of each sits with the
fight's blows (the punch's levels: a blow -15, a bite -15, a big sweep -19), so it is heard and sits in the mix, not on top of it.
Until the bank is in, the moment is silent and counted (SOUND SWEEP ONE s.2: no stand-in). SKIP stops them with the tape.

## 6. ONE FINDING THAT PROVES US WRONG (measured against the repo)

The harvest was never silent by design: it was silent by accident. The end screen posts the shell's 'equip' on the bag (HARVEST
ONE's hvStep on QUARTER and COOL, and on the press), and SOUND SWEEP ONE measured that 'equip' has NO TAKE: never judged, never
made, silent (its s.1 row 10). So the one sound the harvest asked for was a sound that does not exist. This build gives the scene its
two sounds on its own beats; 'equip' stays as it is (the end screen's bag, not this lane's).

[bb Battle Brothers has no harvest and no harvest sound: its loot screen hands the trophy over in silence. Its fights' gore is heard
in the blows (a meaty impact layer under every hit). Ours puts the meat sound where he does the work, on the tape.]

[analog horror: a camcorder left running by a lantern, its mic an inch from the work, its automatic gain leaning in during the quiet
and slammed by the give. The tape hears it; nothing is added after.]

## Sources

- Mortal Kombat (2021) foley, Adrian Medhurst: https://news.yahoo.com/gory-sounds-mortal-kombat-movie-153538232.html
- Horror foley (Gary Hecker): https://www.mentalfloss.com/article/69844/how-foley-artists-make-horror-movie-sound-effects
- Recording gory stab sounds: https://nofilmschool.com/2016/11/tips-how-record-gory-stabby-sound-effects-your-horror-film
- The perfect gory sound: https://nofilmschool.com/want-perfect-gory-sound-how-you-create-it
- Bone break foley (A Sound Effect): https://www.asoundeffect.com/?p=23831
- The Last of Us Part II, the Rat King: https://gamesradar.com/the-last-of-us-2-rat-king-making-of
- van den Doel 2005, liquid sounds: https://repository.gatech.edu/entities/publication/dcc121b6-5fdb-42db-b758-971522f01c70
- Bubble sound (Minnaert, f = 6.52 kHz / d mm; xi about 0.1): https://research.cs.cornell.edu/Sound/bubbles/bubbles.pdf
- Harmonic Fluids (Zheng and James): https://research.cs.cornell.edu/HarmonicFluids/harmonicfluids-lowres.pdf
- Misophonia triggers and disgust: https://bps.org.uk/research-digest/mapping-misophonia-sound-aversion-profiles-differentiate-between-similar-conditions ,
  https://pubs.asha.org/doi/full/10.1044/2026_AJA-25-00333 , https://www.apa.org/news/podcasts/speaking-of-psychology/misophonia
