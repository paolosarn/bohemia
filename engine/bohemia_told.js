/* WHAT YOU ARE TOLD IS WHAT YOU FIGHT, THE MAP'S HALF (BESTIARY ELEVEN 12/6/26, VAMILY rule 554; Paolo 12/6: 'there's so many times in
   this game where it'll let you think that you're talking to a human or you're about to fight a human, and then you fight animals';
   records/BOHEMIA_BESTIARY_ELEVEN_WHAT_YOU_ARE_TOLD_IS_WHAT_YOU_FIGHT_12_6_26.md).
   Every door into a fight says who on what it hands over: party.told (or msg.told on a door that hands only a roster), one of the kinds
   the fight knows ('people', 'beasts', 'machines', 'dead') or one faction exactly ('watch', 'bears', 'takers'). The fight deals only that
   (BOHEMIA_FIGHT.html toldOf and roadOpts; the map's roll, slices/bohemia_job_danger.js, runs the same deal), so the meet card, the end
   screen and the board all say the door's who. This file is the map's one place for it:
     ofFoe(foe)       a door file's foe word as the told word: the job file's 'brigands' is a crew of people whoever holds the ground
                      ('people'); every other foe is the told word as it is ('beasts', or one faction exactly). The table is the data's
                      own (records/target/bb/bohemia_enemies.json told.foe_words); the gate holds the two equal.
     ofArch(arch)     a roster's arch as the told word (the road card's 'human' people, 'bot' machines, 'beast' beasts)
     atTheDoor(msg)   the one door (cityHandOver) puts a roster door's told on the party it sized, and counts a door that said nothing:
                      window.__TOLD_DOORS (the last 60 doors: why, told) and window.__TOLD_MISSING (every door that said nothing),
                      read by gates/what_you_are_told_is_what_you_fight_gate.js.
   Loaded by slices/BOHEMIA_CITY_WORLD.html. */
(function (root) {
  'use strict';
  var FOE_WORDS = { brigands: 'people' };
  var ARCH = { human: 'people', bot: 'machines', beast: 'beasts' };
  function ofFoe(foe) { if (foe == null || foe === '') return null; foe = String(foe); return FOE_WORDS.hasOwnProperty(foe) ? FOE_WORDS[foe] : foe; }
  function ofArch(arch) { return arch && ARCH.hasOwnProperty(arch) ? ARCH[arch] : null; }
  var DOORS = [], MISSING = [];
  function atTheDoor(msg) {
    if (!msg || msg.type !== 'BOHEMIA_CITY_ENCOUNTER') return msg;
    var p = (msg.party && typeof msg.party === 'object' && !Array.isArray(msg.party)) ? msg.party : null;
    if (p && !p.told && msg.told) p.told = String(msg.told);
    var told = p ? (p.told || null) : (msg.told || null);
    DOORS.push({ why: msg.why || null, label: msg.label || null, told: told });
    if (DOORS.length > 60) DOORS.shift();
    if (!told) MISSING.push({ why: msg.why || null, label: msg.label || null });
    root.__TOLD_DOORS = DOORS; root.__TOLD_MISSING = MISSING;
    return msg;
  }
  root.BohemiaTold = { ofFoe: ofFoe, ofArch: ofArch, atTheDoor: atTheDoor, FOE_WORDS: FOE_WORDS, ARCH: ARCH };
})(typeof window !== 'undefined' ? window : this);
