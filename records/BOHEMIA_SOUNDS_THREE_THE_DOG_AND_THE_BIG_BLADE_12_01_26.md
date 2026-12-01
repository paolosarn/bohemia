# THE DOG AND THE BIG BLADE, HEARD (SOUNDS THREE, 12/1/26; VAMILY rule 499 (e)(f) and note 8)

BUILD 12/1zs - THE DOG AND THE BIG BLADE, 9c3cdfe96. VOTE card sounds3-the-dog-and-the-big-blade-12-01 (TAB: VOTE).
The routine (12/1): 'the new things' sounds: ... the dog's bark and bite (499), the big blade's Swing. Analog horror first, real material,
no sand.' What they sound for: Battle Brothers' hound on the belt, let go with Unleash (ARMORY 3 11/30c, COMBAT SEVEN 11/30i), and the
two-handed sword's Swing (3 around) and Split (2 in a line) on the Lone Wolf's longsword.

## MEASURED BEFORE
The fight page bare (tools/bohemia_drive_the_demo.js, a phone upright), the Lone Wolf with the longsword and the guard dog against three
thugs, every sound the fight asked for recorded with its facts and routed through the shell's punch player:
- letting the dog go asked for NOTHING: 0 let_go. Cause: the fight's take() turns an event into a note only when NOTE_BEATS names it, and
  'dog' was not there, so the let-go line (the LET GO words over the dog, sfx('let_go')) never ran. Nobody answered let_go either.
- the dog's bites: beast_canine (a dog's bark LOWERED, the coyote's and the wolf's bite).
- the longsword: swing (the knife's and the pipe's 0.2 s swing).

## WHAT IS BUILT, WHERE THE CAUSES WERE (rule 495)
- THE FIGHT, three lines: 'dog' in NOTE_BEATS; SND.swing(u, e) says heavy when the weapon is two-handed; SND.blow says dog when the dog
  bit; a sweep's other men ride the one swing (take() already rode them on one anim; the attack line now says so).
- THE PLAYER (engine/bohemia_punch_heard.js): let_go -> dog_bark; swing_air {heavy} -> swing_big (a machine's: servo under it); a blow
  {dog} -> dog_bite (on one of his, his 'that was you' still on top). Inlined in the alpha AND the demo by
  tools/bohemia_sounds_the_punch_patch.py (it patched the alpha only; two of its one-time fight edits marked text the fight had moved past
  and stopped the tool: they now mark what the edit did).
- THE SOUNDS (tools/bohemia_sounds_the_punch.py, appended after the 23 voices so their takes keep their places):
  - swing_big, 3 takes, 0.72 s: the swing's breath (5-238492-A-23) and wind (3-117504-A-16) slower and longer, the top under 6.5 kHz.
  - dog_bark, 2 takes: two barks of a big dog, close, and its claws off the gravel. 5-231762-A-0 (davidmenke, 'FX_Dog Barking'),
    4-199261-A-0 (felix.blume, 'A dog barking (close recording)').
  - dog_bite, 3 takes: a deep bark's attack cut short, the teeth (a sip), the body. 1-59513-A-0 (zeshoog, 'Blaffende hond2'),
    4-207124-A-0 (ahill86, 'DogBARKING').
  - Chosen by measuring ESC-50's 26 CC0 dog clips: the bark's peak 455 to 625 Hz for the big dogs; the chihuahua, the poodle, the
    dachshund and the small alert barks (800 to 1,980 Hz) left out. Licences frozen in tools/bohemia_from_a_recording_sources.json, the
    clips in reference/library/sound_bank/esc50_cc0/ as FLAC.
  - Levels through the game's chain (tools/bohemia_sounds_the_punch_level.js): the big sweep -19 (3 dB over a swing, under the blows it
    lands), the bark -14 (a man going down's), the bite -15 (a beast's bite's).
  - SAID OUT LOUD: the tool keeps the 23 earlier voices by decoding the committed sprite and encoding it again (its way since FIXES 4,
    11/27), so they went through one more 64 kbps encode: their heard levels re-measured to the same marks; what changed is codec noise
    23 dB under the sound.

## THE GATE: THE DOG AND THE BIG BLADE, HEARD (gates/the_dog_and_the_big_blade_heard_gate.js, in the suite), 9/0; PLANTED 7/2
S1 the sprite (the three voices, CC0, the 23 before them take for take); S2 the router; S3 the alpha and the demo inline the player byte
for byte; S4 THE REAL FIGHT: one bark when the dog goes, its 3 bites all dog_bite, his 1 two-handed blow one big sweep (its Swing's other
man no swing of its own), 5 thug swings plain, nothing threw. --plant (the old swing) reads S2 and S4 red.
Also: A BEAST BITES LIKE A BEAST 6/0, ALPHA LOADS 20/0. Main's own reds, the same without this: THE PATCH LAYERS ONLY GO DOWN R2 (the
fight +26 hooks from 11/30) and R5 (99 pasted copies).

[bb Battle Brothers' wardog barks when unleashed and its bites are a dog's; its two-handed swords' Swing is one heavy sweep.]
[analog horror: the bark is a real dog close on a cheap mic, through the same worn tape as every blow; no dog is synthesized.]
