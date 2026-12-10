# FORMATIONS ONE: PICK A LINE WHEN THE FIGHT OPENS, AND SEND ONLY WHO YOU WANT (12/10/26)

VAMILY rule 600 (Paolo 12/9, day 182 of his Battle Brothers game, a full squad of killers with shields): 'one thing I hate about
Battle Brothers is that you can't have a template of your formations, or different formations, or the amount of people that are
out... I'm not going to do it before the battle. I think it should be at the very beginning, you can choose a template... if I just
want to send out 3 people and it take less time, then that's what I want to do, because sometimes with these encounters I still want
to get experience, but I don't need 12 people.'
Rules read with it: 495 (the fix in its owning module), 499(h) (Battle Brothers first, then ours), 529 (never choppy), 542 (nothing
under the phone), 556 (this page, before the build), 565 and 597 (THE STANDARD, the tape), 569 (no dev text), 589 (the camp stays out
of the fight). Session formations-one-01gkdyut.

Sections 1 to 4 are written and committed BEFORE the first build commit (rule 556(d)). Section 5 is the build and its numbers.

## 1. HOW BATTLE BROTHERS DOES IT (read, not recalled)

1. ONE FORMATION, SET BEFORE THE FIGHT, ON THE ROSTER SCREEN. Battle Brothers' own dev blog, quoted in our data
   (records/target/bb/ours.json formation, bb_all/1415_News and Dev Blogs.txt): 'three rows with 9 slots each. The lower row is your
   reserves; characters placed here do not take part in battle. The top two rows are your front and back battle lines.' There is
   one arrangement for the whole company. Nothing is picked when a fight opens; an ambush gives no set-up at all (rules.json
   player_deployment_phase: 'It won't be available when you're ambushed').
2. THE CAP OF TWELVE. Twelve men stand in a fight (origins.json defaults.field_cap, bb_all/0591 Dev Blog 113: 'instead of the
   usual 12'); the Peasant Militia sixteen; the Lone Wolf one man. Past twelve in the lines the game will not take him: the
   reserve row holds the rest (the roster's 20, the reserve's 9 slots, bb_all/1415: 'A new reserve roster for a total of 18').
3. THE RESERVE IS USED: the injured sit out (bb_all/1415, the injuries blog: 'make use of the reserve roster so that they can recover
   and don't have to limp onto the battlefield'), and a man 'stuck in reserve forever may make a character feel useless depending on
   their character' (the mood blog). We have no mood yet; nothing of that is built.
4. THE EXPERIENCE, EXACTLY (bb_all/1165_Level and Experience.txt, 'Combat XP'): 'A character who dealt the killing blow gets 20% of
   the XP gained from the enemy. The other 80% is distributed equally among the combat party members. If a Wardog kills an enemy,
   the XP reward is divided evenly among the combat party brothers.' Then 'Unconditional -15%'. The men in the reserve are not
   the combat party: they get nothing. So three men in a fight split the 80% three ways, not twelve: each gets four times the
   share. AND ONE CLAUSE THAT MATTERS HERE: 'Extremely small squads get penalties to experience gain: -15% for two brothers, -30% if
   there is only one. Brothers in reserve are included, so bringing one brother to a battle and leaving two or more in reserve does
   not apply the penalty.' Battle Brothers never punishes sending few: the penalty counts the whole roster.
5. THE ONE PLACE BATTLE BROTHERS HAS SAVED FORMATIONS: THE LEGENDS MOD (read in its public code, github.com/Battle-Brothers-Legends/
   Legends-public at a479c3bc, ui/mods/screens/character/modules/character_screen_right_panel/character_screen_formations_module.js
   and mod_legends/hooks/states/world/asset_manager.nut). SIX numbered buttons on the company screen's right panel; each formation
   has a name (click it, a pop-up asks for the new name); a CLEAR button sends everybody to the reserve; changeFormation(index) saves
   every man's place AND STRIPS EVERY MAN'S GEAR INTO THE STASH and dresses him in that formation's loadout; a formation never set
   copies the one before it; updateFormation puts a man with no place in the first free slot (27: front, back, reserve). Its own
   comment: 'to prevent fully loaded bros stripping gear into a full stash and losing the gear' - the gear swap is where it went wrong.
   And it is still only on the company screen, before the fight: exactly what Paolo says he will not do.

## 2. HOW OTHER TACTICS GAMES KEEP SAVED SQUADS (recalled, named as recalled)

- XCOM 2: the squad screen before every mission, the last squad already filled in; no saved squads (mods add loadout presets).
  Good: the last one is the default. Bad: picking six by hand every time is the chore Paolo names.
- XCOM: Long War 2: persistent named squads of soldiers, each sent as a unit. Good: a squad is a name you send.
- Fire Emblem (Three Houses, Engage): the battle prep screen picks who deploys up to the map's number; the lord always deploys;
  the last deployment is remembered. Good: the main character always goes; the cap is shown as a count.
- The Banner Saga: pick six from the caravan before each battle and set them; the rest stay with the caravan. Good: the ones
  who stay are SEEN staying, with the caravan, not gone.
- Darkest Dungeon: four heroes and their positions each expedition; no presets (players ask for them; mods add them).
- Destiny 2 loadouts (not tactics, the best preset screen in a big game): ten saved, each a picture and a name, one tap applies.
  Good: the picture is the identity, not the name.
WHAT MADE THE GOOD ONES GOOD: one tap applies; the last used is already picked; the picture says what it is before the name does;
the main character cannot be left out; the ones left behind are visible, not deleted. WHAT MADE BAD ONES BAD: setting it in a
menu before the fight (Battle Brothers, Paolo's complaint); presets that also swap gear (Legends: lost gear, a full stash); re-picking
the whole squad every time (XCOM 2).

## 3. HOW OUR GAME SETS THE FORMATION NOW (measured on main 4f0fb5b98)

- THE CREW SCREEN (slices/BOHEMIA_ROSTER_SCREEN.html): FRONT and BACK, nine places each (ours.formation.slots_per_row 9, Battle
  Brothers' own), every living man placed (benchHurt fills any empty place), a KEPT row only past eighteen. Saved as
  bohemia.formation.v1 (crew indices) and handed over as bohemia.company.v1 + bohemia.company.line.v1 (the men on the line in the
  fight's order, YOU first, the line in their numbers). NOTHING keeps a man out of the fight on purpose: a man dragged to KEPT is
  pulled back into the first empty place.
- THE DOOR (the alpha's nfOpts, __WHO_YOU_HIRE_FIGHTS__): hands the fight opts.company (every man on the line) and opts.formation
  (front/back). The enemy is sized by the map from the WHOLE company (o.party.count, the first day's 'company plus one' from
  o.company.length), never by who stands.
- THE FIGHT (slices/BOHEMIA_FIGHT.html setup): the field cap (opts.cap, else ours.field_size 12); YOU always stands; the men past
  the cap wait in S.reserve and are said at the open ('N wait in the reserve'); never in the hand-back's crew. A LINEUP before turn
  one (S.deploy): drag a man inside the chalk, his place kept by name as bohemia.fight.formation.v1 ({name, line, off}) and read back
  next fight ('Your line, as you left it'). AUTO skips the lineup. THE ONE HOLE IN THE ENEMY'S SIZE: a fight handed men but no party
  (a bench, an old door) sizes the band from the men STANDING (bandOf(.., crewUnits.length)); with templates that would shrink the
  enemy when he sends fewer, so it reads the men he has, not the men he sent.
- THE EXPERIENCE (FIGHT experience()): 20% to the killer, 80% split among S.units on his side that are fighters, less 15%, Battle
  Brothers' table to the letter. A man in the reserve is not in S.units, so he already earns nothing, and fewer men already means
  more each. No small-squad penalty is applied anywhere in ours (grep small_squad: only the data row), so sending one never costs a
  share either: the same outcome Battle Brothers reaches by counting the reserve.

THE FINDING THAT PROVES US WRONG: the crew screen will not let him keep anybody out. benchHurt pulls every living man back into the
first empty place of the line, so today 'send three' is impossible anywhere in the game, and the first fix is not the strip, it is
letting a line keep men out on purpose.

## 4. THE COOKED DESIGN (what he sees, hears and does)

A LINE is a saved formation: who goes, and where each stands (front or back, and his place along the row), by name. No gear in it
(Legends' gear swap is where its presets broke). It lives in one module, engine/bohemia_formations.js (rule 495(b)); both screens
read it.

THE FIGHT OPENS (the lineup, before turn one): above the bar, a strip of cards on the tape (THE STANDARD's tape plates, OSD letters):
  [EVERYONE] [THE THREE] [LINE 3] ... [+ NEW]      and beside it  CAMP  (the faces of the men staying back)
- EVERYONE is always first: the whole company in the crew screen's line, the way every fight opened until now. It cannot be deleted.
- Each card is a small picture of the line: the two rows as they stand, every man his face, and the card's name and count under it.
- THE LAST ONE USED IS ALREADY PICKED (gold rim = picked, THE STANDARD's one meaning of gold), so a routine fight is FIGHT, one tap.
- ONE TAP on another card: his men stand in it on the board at once; everyone else walks back to CAMP (their faces in the tray).
  The enemy does not change: it was dealt from the whole company.
- MAKE ONE HERE: + NEW stands YOU alone and puts everybody in CAMP; one tap on a face in CAMP brings that man in (the first open
  place of the front row); drag him where he goes; drag a man onto CAMP to send him back. It is saved as he goes, named LINE N.
- CHANGE ONE HERE: with a card picked, every move is kept in that card. With EVERYONE picked, the first man sent to CAMP makes a new
  card from the board as it stands (EVERYONE stays everyone).
- NAME ONE: tap the picked card's name; type; done. DELETE ONE: the picked card's small X, then once more to be sure.
- YOU always go (Fire Emblem's lord; ours: the main character never dies and every fight is played as him). A line of one is you
  alone. The cap stands: the thirteenth man brought in is refused in the line ('Twelve is the most that fight').
- AUTO and an ambush with no lineup: the last line used is the one that goes.
- Six saved lines at most (Legends' six), plus EVERYONE.

THE CREW SCREEN: the same strip under the line. Tap a card and the FRONT and BACK rows show that line, KEPT shows who stays back;
drag men between the rows and KEPT to change it; + NEW, the name and the X as at the fight. The card picked here is the one the
next fight opens on. EVERYONE shows the company's own line exactly as before.

THE EXPERIENCE: already Battle Brothers' and already right for this (section 3); the gate proves it on the real page: only the men
who fought earn, three men earn more each than twelve, and a man at camp earns nothing.

[bb] Battle Brothers keeps one line and a reserve row, set on the company screen before the fight, twelve in it; its experience
splits 80% among only the men who fought. Legends added six named formations but still before the fight, and swapped gear with them.
[analog horror] the lines are tapes on a shelf: pick the cassette, the men walk out to their marks; the ones left behind sit by the
fire at the edge of the frame.

## 5. THE BUILD AND ITS NUMBERS (FORMATIONS TWO, session formations-two-01gkdyut, BUILD 12/10e)

FORMATIONS ONE wrote sections 1 to 4 (175c31ad1) and died on a permission prompt before building. FORMATIONS TWO built section 4's fight
half to the letter, on main after COMBAT FOURTEEN's 12/10c (598efcfcf).

WHERE IT LIVES (rule 495(b): one thing, one place):
- engine/bohemia_formations.js (new): his saved lines. KEY bohemia.lines.v1; EVERYONE is never a saved line and never deleted; six at
  most; a line is { id, name, placed:[{ name, line: 0 front | 1 back, off }] }, the fight's own memory shape, no gear in it; stand(roster,
  line, cap) = the main man first, then the line's men in its order to the cap, everyone else at camp; names cleaned (capitals, 14 letters).
- slices/BOHEMIA_FIGHT.html, the fight's own setup (one block, __PICK_A_LINE__): EVERY MAN OF THE COMPANY IS MADE (the men past the cap on
  dice put back as they were, so nothing of the deal moves); THE LINE SAYS WHO STANDS; the rest wait at camp (S.camp: off the board, out of
  S.units, so out of the hand-back's crew and out of the experience split; named in S.reserve with why 'camp'). THE ENEMY IS DEALT FROM
  THE MEN EVERYONE STANDS, so it never shrinks when he sends fewer (the hole section 3 named is closed: the band is dealt before the line is
  applied). Before turn one: lineUse (a card), lineNew (+ NEW: him alone), toCamp, fromCamp (the cap refused); every move saves into the
  picked card (saveFormation routes to it; EVERYONE keeps the old memory bohemia.fight.formation.v1); round one's order is dealt again for
  the men who stand (orderRound, factored out of newRound so there is one copy). AUTO and a fight with no lineup take the last line used.
  The pit (the arena) keeps its own picks. A fight run headless (a gate in node) has no module: EVERYONE, as before.
- slices/bohemia_lines_strip.js (new): the strip, its words (drafts for WORDS) and its look (THE STANDARD's tape tokens), mounted by the
  fight with the few things it draws and speaks with. Over the bar while the bar is on the glass; in the game, where the docked phone does
  the bar's job, in the room the phone leaves (beside it; over it when beside is under 220 px): rule 542, nothing under the phone.

WHAT HE SEES (the pictures, all from the build):
- records/target/formations_two/FORMATIONS_PICK_A_LINE_PHONE_12_10.jpg: the phone 390 x 844, left the open on EVERYONE (gold, 12, two
  faces on CAMP past the cap), right the next fight opening on THE THREE ('THE THREE: 3 go. FIGHT when ready.', eleven faces on CAMP).
- records/target/formations_two/FORMATIONS_PICK_A_LINE_LAPTOP_12_10.jpg: a cheap laptop 1366 x 768, one row: cards, then CAMP.
- records/target/formations_two/FORMATIONS_IN_THE_DEMO_PHONE_12_10.jpg and _LAPTOP_: THE REAL DEMO's road fight (the toll crew), + NEW and
  two faces tapped in with a real finger, the strip beside the docked phone at both sizes.
Each card is the crew screen's two rows of nine as a picture (front on top), every man's face in his place, the main man's place
underlined gold; the name and how many go under it; the picked card gold with the PLAY mark; its X tapped once reads DELETE?, twice it
is gone. No ranges, no rule numbers, no ids on the strip (rule 569; the gate reads its text).

THE NUMBERS (gates/pick_a_line_when_the_fight_opens_gate.js, PICK A LINE WHEN THE FIGHT OPENS 29/0, in the suite):
- a 14-man company, nothing saved: EVERYONE gold, 12 stand, 2 faces on CAMP;
- + NEW: 1 stands, 13 at camp; THE ENEMY: the same 19 men of the same kinds, hit points and weapons against one man as against twelve;
- three faces tapped in: 4 stand, the card keeps them, round one's order holds 4 of his; ANA dragged off the board onto CAMP: 3 stand;
  YOU dragged there: refused, 'You always go.';
- the cap: 12 stand, the 13th tap refused, '12 is the most that fight.';
- the name typed 'the three' -> THE THREE on the card and in the store;
- the next fight opens on THE THREE (its 3 only, the same enemy); EVERYONE one tap (12), THE THREE one tap (3);
- EXPERIENCE, Battle Brothers' table untouched: one kill, a man of three earns 4.00x a man of twelve (34 against 9), a man at camp 0;
  a whole fight played on AUTO handed back crew YOU, RAUL, IVY only, the 11 at camp in reserve (the map keeps them as they were);
- AUTO opens on THE THREE with no strip; the X twice deletes it and EVERYONE stands (12);
- the strip 8 px over the bar, the speech slip over the strip, every card and face at least 36 px; nothing threw.
Pre-push: DEMO BUILD 25/0, PAGES PUBLISH 31/0, THE STAFF FIGHT TOO 39/0 (quarantined for its clock, green alone at 1,700 s), HANDOFF 10/0. THE FORMATION IS KEPT 22/1 and NO CAP ON HOW MANY FIGHT 8/1: the same red on untouched main
(origin/main 5ec8b8e59 in a worktree, identical lines: 'the crew walks as a line' distances 1 2 4 5 5; N5's 30-against-40 frame time), not
this build's. THE PATCH LAYERS ONLY GO DOWN: red on main before this build (R1 CITY_WORLD and SETTLEMENT_SCREEN, R2 FIGHT 469 > 422, R5
92 > 90, other lanes' sha); this build adds the fight page ONE block (who stands belongs in the fight's own setup) and 10 hook lines;
the strip went to its own module so it adds no second block. Full suite unmeasured since PLUMBER's last line.

NOT BUILT HERE, SAID:
- THE CREW SCREEN'S STRIP (section 4's last paragraph): the same cards under the crew screen's FRONT and BACK, KEPT showing who stays back.
  The fight's strip is the whole of 'pick a template at the very beginning'; the crew screen's copy reads the same module and is the next
  line (slices/BOHEMIA_ROSTER_SCREEN.html: benchHurt still pulls every living man back into the line there, which is now harmless, since
  the fight decides who stands).
- Rule 589 (the camp's followers out of the fight) is COMBAT's; staff still take the cap's places first, untouched.
