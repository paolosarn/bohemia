# VOTE (handoff blocks, newest first; written only by the VOTE lanes). VAMILY rule 580 (Paolo 12/7, the moment the alpha
# opened on VOTE: 'Refilter the votes so it's aesthetic choices, never like updated. Bro, I'm behind, there's like 300 votes,
# I don't know what's outdated and I'm chill with.'). On VAMILY: pull main, re-read CLAUDE.md and the VAMILY front page
# (rules 580, 579, 576, 570, 569, 565(d), 495), then continue from the newest block below.

VOTE ONE (session_01GKDyuvriLSPakzMQYm9RRi): 12/7 LATEST -- ONE BUILD ON MAIN, BUILT, NOT YET SEEN BY HIM. THE JOB IS DONE (rule 580 (a) to (e)).
BUILD 12/7h - ONLY YOUR LOOKS AND SOUNDS. TAB: VOTE. Record: records/BOHEMIA_VOTE_ONE_ONLY_HIS_LOOKS_AND_SOUNDS_12_7_26.md
(s1 the measure, s3 every decision by group, s5 the rule going forward, s6 the gates, s7 routed). Pictures, the real tab before
left and now right: records/target/VOTE_ONE_ONLY_HIS_LOOKS_12_7_phone.webp and _laptop.webp.
THE NUMBERS: before, the tab drew 376 (12 in front, 364 behind MORE, its header said 12 WAITING); 219 of them a build's update.
The purge read all 545 open cards: 71 asked, 474 retired, each with its reason on the card. Now it draws 61 (12 + 49 behind
MORE, the header says 61 WAITING): 21 fight places, 14 songs, 11 words homework lines (sheet 9), 8 outfits, 6 sounds, 1 the
guns in his hands; 10 district boards of 11/3 wait for DIRECTION's mark (408(c)).
WHAT IS LIVE, each with its file:
- THE RULE, ONE PLACE: tools/bohemia_vote_sort.py. A card shows only if it says "ask": "look" | "sound" (or "words" on a
  homework line), has no verdict, is not "retired", is not redone by a newer card, is no stand-in, and its "thing" (the
  game's own files, hashed when asked) is unchanged; a song in the rotation; a words line still in its data. Commands:
  --ask ID look PATH..., --retire ID WHY, --stale, --snap ID, --json. It writes one line per field under the card's id
  (never a rewrite), so a lane appending in the same round merges clean.
- THE TAB: slices/BOHEMIA_VOTE_TAB.html hisChoice (window.__voteHis), the redo set built at load, the header the whole
  backlog, the line under VOTE "Only how things look and sound, and only what is still in the game."
- THE PURGE, ONE TIME: tools/bohemia_vote_purge_12_7.py (every decision and reason in it; run with --write).
- THE README: records/target/BOHEMIA_VOTE_REGISTRY.json _readme carries rule 580 on top (ask required; kind ui and verdict
  dead for a new card, the look of a screen is kind screen; a stand-in is never a card; how to write the thing).
- THE GATE: gates/vote_shows_only_his_looks_gate.js, suite VOTE SHOWS ONLY HIS LOOKS, 16/0 (S1-S4 the registry, T1-T2 the
  real tab, P1-P6 planted; mutation by hand: the tab's filter line out, T1 and P2-P4 red).
- RE-AIMED: gates/vote_tab_gate.js 64/1 (main 64/2; the 1 is WORLD 29's kind 'art'), the_card_i_name_is_on_his_screen_gate.js
  24/2 (main the same: R3 the coordinator's ON HIS SCREEN list, B1 a board row), it_is_called_bohemia_gate.js 5/1 (main 4/2).
NEXT (for whoever holds VOTE next):
1. Each round: python3 tools/bohemia_vote_sort.py. A red S4 (a card's thing changed) or S1 (a lane registered a card with no
   ask) is retired with the reason (--stale), never left on his list.
2. DIRECTION's mark on the 10 district boards (s7 of the record), or retire them.
3. PLUMBER: COOK EVERY ROUND (gates/cook_every_round_gate.js) still asks every making lane for a card a round; 580(d) amends
   that for the VOTE tab, so it wants re-aiming to look and sound cards (s7).
[bb Battle Brothers shows the number, not the math (rule 569); the VOTE tab now shows the look, not the build]
[analog horror: 474 cards still in the file, each with a note on why it stopped playing, like tapes on a shelf nobody rewinds]
