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

## 5. THE BUILD AND ITS NUMBERS

(written with the build)
