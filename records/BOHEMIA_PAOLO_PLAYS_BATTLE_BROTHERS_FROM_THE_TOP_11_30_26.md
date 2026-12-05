# PAOLO PLAYS BATTLE BROTHERS FROM THE TOP (11/30, VAMILY rule 499; a running record, newest notes at the bottom)

Paolo is playing Battle Brothers from a new game and telling the coordinator what he enjoys, so the studio learns the feel
of the game and not only its parts. His frame: 'We have a lot of the building blocks correct, but not really a lot of the
game correct.' Every note he gives lands here, word for word, with what it means for Bohemia and what we already have.
The notes go out to the lanes in one batch (the brief, section 4: 'his playtest notes recorded and sent out in one batch').

## NOTE 1 (11/30): THE START, LONE WOLF, ON THE EASIEST DIFFICULTY
HIS WORDS (voice to text, kept as said): 'I'm playing Battle Brothers from the top, and we're gonna go through this shit
together so I really get a feel of the awesome gameplay. We have a lot of the building blocks correct, but not really a lot
of the game correct... on Lone Wolf, which is how I like to play... in the beginning of the game, I spawn in with a god. I
actually use a mod to adjust and beef up some of the stats of my character, helping out with his stamina, his confidence,
whatever that one is, and his speed in battle... all my contracts and jobs, they're spawning in like 1v7 against these
thugs. And the only way I can survive the battles... I actually have to like move backwards, like move left on the left
side of the map, and try to find a tile that has a defensive stat bonus, so like the tile's higher. In Battle Brothers,
it's like a little hill, just one tile hill. In our game, it's probably a one-story house that I can be on top of, and I
just have a defensive buff. In the beginning of the game, there's no ranged opponents, at least while I'm taking on these
early thug contracts.' And: 'I am on the easiest difficulty because I feel like right now Battle Brothers is a lot harder
than our game. We will be adjusting that in whatever shape, way, or form we have to... I'm literally just going around
seeing if the contracts would kill me or not, doing them, and then going to settlements and trying to recruit killers,
certified killers only.'

WHAT IT MEANS (Battle Brothers' names in brackets):
1. HOW HE LIKES TO START: one strong man alone [the Lone Wolf origin: one avatar, a small roster cap, he must not die].
   OURS: THE LONE WOLF is already one of our 15 origins (records/target/bb/origins.json 'wolf', roster cap 12, Hard).
2. THE THREE STATS HE BOOSTS: stamina [Fatigue], confidence [Resolve], speed in battle [Initiative]. OURS: all three exist
   in the fight's numbers (fatigue, resolve, initiative); check that each READS on his man's card in plain words and that
   he can feel each one in a fight.
3. THE EARLY FIGHT IS ONE AGAINST SEVEN THUGS, and he wins it by retreating to the map's edge onto ONE high tile [a one-tile
   hill: a defence bonus for being higher]. OURS: high ground is a roof (the third votes, 9/27, rule 'high ground is a
   roof'): a one-story house he can stand on. Check: does the early board always offer one, can he see it, does it give a
   bonus he can feel, does a lone man beat seven thugs from it the way he does in Battle Brothers.
4. NO RANGED ENEMIES in the early thug jobs [brigand thugs and raiders carry melee early]. OURS: check what the first jobs'
   enemies carry (rule 489 made every armed human carry a pistol: that changes the early high-ground play; weigh it).
5. DIFFICULTY: Battle Brothers on its easiest is still harder than ours. Ours gets harder 'in whatever shape, way, or form'
   (rules 380, 491, 493 already move this way).
6. THE LOOP HE ENJOYS: look at a job and judge whether it would kill him, take it, win it, then go to towns and hire
   'certified killers only' [recruit by background and stats, the hiring screen]. OURS: the job's stars and blood (the
   danger reader) and the hiring screen; check both make that loop feel the same.

STATUS: recorded; the comparison and the batch to the lanes come after more notes (he is still playing).

## NOTE 2 (11/30): A ONE-MAN COMPANY IS CHILL EARLY
HIS WORDS: 'And it's pretty chill. I don't really have to buy food or repair items or any really items right now because
I'm a one-me. Like I'm just, all the battles I'm winning, that I'm just getting food. And so it's great for a one-person
play style right now in the very beginning of this game.'
WHAT IT MEANS: in Battle Brothers the upkeep scales with the roster (food per man, wages per man, repairs per man's kit),
so one man eats little and the loot from each win covers him; the early game is calm for a lone wolf and the pressure
grows as the company grows. OURS: check our daily bill (food, water, batteries, wages) scales per man the same way, that a
lone man's wins feed him, and that the calm-then-pressure curve is there.

## NOTE 3 (11/30): FOLLOWERS ARE UNLOCKED BY WHAT YOU DO
HIS WORDS: 'And in Battle Brothers, for people to join your retinue, you have to do certain things to unlock that type of
retinue slot, right? So I know for the retinue guy that helps with more people that I can get at settlements, actually
have to hire 12 people, right?'
CHECKED (the library: reference/library/grok/wiki PAGES_ALL bb_all/1971_The Recruiter (Follower)): YES. The Recruiter costs
3,000 crowns and needs 'Recruit 12 men'; he makes hiring 10% cheaper up front and tryouts 50% cheaper, and puts 2 to 4
more men up for hire in every settlement. Every follower has a requirement like this (do a thing, then you may buy him).
OURS: camp followers exist (records/target/bb/retinue.json); rule 497 already opens his place's buildings by what he does,
and a camp follower joining is one of the ways in. Check each of our followers has a Battle Brothers-style requirement he
earns by playing (hire N men, win N fights, visit N towns...) and that the hiring screen shows the extra men a recruiter brings.

## NOTE 4 (11/30): THE LONGSWORD'S SWING, FROM THE GOOD TILE
HIS WORDS: 'And I forgot to mention, like, in Battle Brothers, I have a long sword, which means, like, I can kill 3 opponents
with one swing if I really wanted to, if I am accurate and hit them all. So it's really important, like, I need to pull up to
the defensive tile and then do a round swing. Yeah.'
CHECKED (bb_all/1200_Longsword): the Lone Wolf origin STARTS with the Longsword (65 to 85 damage, two-handed). Its skills are
Overhead Strike, Split (two tiles in a line), Swing (up to 3 men next to you, counterclockwise, 30 fatigue) and Split Shield.
'Round swing' in his words is the Longsword's SWING (3 men); the true Round Swing (up to 6) belongs to the two-handed axe.
WHAT IT MEANS: the lone man's whole fight is ONE MOVE done right: walk to the tile they must come at you on (the hill, the
door, the corner), let them crowd you, then one swing hits three. Position first, then the big hit. That is the feel.
OURS: the shape is in our data (records/target/bb/weapon_shapes.json: Swing = the man struck plus the next two tiles of your
ring, counterclockwise; Round Swing = all eight around you). OUR Lone Wolf starts as a level 4 hedge knight but the origin
row names no starting weapon. FOR THE BATCH: COMBAT checks the swing is a real button in the fight and hits three; ARMORY
gives THE LONE WOLF the big two-handed blade at the start; the good tile (a roof, a doorway, a corner) shows as good before
you step on it, so the play he describes (get to the tile, then swing) can be read on a phone.

## NOTE 5 (11/30): THE DOG ON HIS BELT
HIS WORDS: 'And I forgot to mention that I also got a dog that can be my accessory that I can release at any time. I usually
release him when all the enemies are surrounding me from all angles. And then I kill 1 or 2. And then basically the way
Battle Brothers works is that if there's an enemy on the tower next to me and they're attacking me, they will auto aggro to
hit me, not my dog. So that means, because if my dog died, it's dead, right? So, yeah.'
('the tower next to me' is the garble of 'the tile next to me'.)
CHECKED (bb_all/1033_Hounds, 2174_Wardog): a hound rides in the ACCESSORY slot at no fatigue cost and gives the UNLEASH
skill: release it on any free tile next to you; it acts right away; 50 hit points, fast (initiative 130); if it dies it is
gone for good and the men's morale does not drop. The wiki's own tips: unleash to hold some of the charging enemies for a
round or two, or to run down men who flee (move 3, unleash, it catches them up to 9 tiles out); do not unleash it for a free
kill that makes the enemy confident. Bought at markets in towns with barracks and a watchtower, or at a kennel. The library
does not write a rule that men next to you ignore the dog; that is how it plays for him (men already swinging at the strong
man keep swinging at him), so OURS SHOULD PLAY THE SAME WAY.
WHAT IT MEANS: the lone man has ONE helper he chooses when to use: the dog is a card he holds until he is surrounded, then
plays it, and it can die for good. Holding it is the fun.
OURS: the 'dog man' background exists (the houndmaster, engine/bohemia_roster.js) and an enemy wardog borrows the dire wolf
look in the fight; THERE IS NO DOG HE CARRIES AND LETS GO. FOR THE BATCH: ARMORY makes a dog an item on the belt with a let-go
button in the fight (one free tile next to you, acts at once, dies for good); COMBAT makes men already on you keep hitting
you; BESTIARY dresses our dog (lab-made beasts law: a real breed, our own way); a dog for sale at a town with barracks.

## NOTE 6 (11/30): EARLY ON, EVERY TOWN WANTS THE STOLEN THING BACK
HIS WORDS: 'And right now, across all cities and settlements, it's just a bunch of quests where I'm chasing down thugs that
stole something and I need to return it type shit.'
CHECKED (bb_all/1693_Return Item, 0441_Contracts): that is Battle Brothers' RETURN ITEM contract: follow the tracks near the
town and bring the thing back. Even this plain job has three ways to go: 70% you fight the thieves; 15% the thieves are with
a necromancer (the 'pale man in black' event); 15% once you hold the thing a shady man offers you more for it, and taking
his offer fails the contract (the 'good deal' event). Only one contract at a time; pay grows with your name (renown); some
contracts (the noble houses) only open at a certain renown; danger is shown in skulls, more skulls more pay.
WHAT IT MEANS: the start is plain on purpose. A new nobody gets small town jobs, mostly the same one, and the bigger kinds
open as his name grows. And even the plain job can turn: a worse enemy than you were told, or a choice to betray the town
for more money. Same job, different story each time.
OURS: rule 494 already gives us every kind of job (caravans, The Road, The Line, walk her safe, burn a camp) and rule 493 a
harder thing always. FOR THE BATCH: JOBS checks we have a get-back-what-was-stolen job; that the job list starts small and
grows with his name the way Battle Brothers' does; and that EVERY plain job carries a small chance to turn (a worse crowd at
the end of the tracks, or a stranger with a better offer that costs you the town).

## NOTE 7 (11/30): HE SPAWNED A GREATSWORD; HARD, NEVER IMPOSSIBLE (THIS ONE IS A RULING: VAMILY rule 500)
HIS WORDS: 'Oh, and I forgot to mention I spawned myself in a great sword that's like rare. Yeah. So I did cheat a little bit,
but Battle Brothers is hard as fuck, bro. For real. Like the early game is the hardest part of the game. And I'm not trying to
pussy out or nothing, but like that's the reality, and that's one thing I want our game to like at least recognize. Like it
can be hard, but it doesn't have to be like impossible where I have to keep re-rolling my saves, you know?'
CHECKED (bb_all/0908_Greatsword): the Greatsword is worth 3,200 crowns, 85 to 100 damage, the same four moves as the longsword
(Overhead Strike, Split, Swing for three, Split Shield), heavier. So the longsword play in note 4 still holds, harder hitting.
WHAT IT MEANS: even on the easiest setting, Battle Brothers' first hours pushed him to cheat. In Battle Brothers the start is
the hardest part (few men, thin gear, little money) and a loss can end the company, so players reload old saves to undo it.
OURS (rule 500): hard is fine, impossible is not. THE BAR: a player never has to reload a save to keep going. Most of it
is already ruled: the main man never dies (the third votes); the Lone Wolf who loses wakes up in the nearest town; a struck man
is 20% dead, else hurt for a long time. FOR THE BATCH: TUNING writes down how hard the start should be against Battle Brothers'
easiest; JOBS makes sure a fresh crew always sees jobs it can win and the danger shows honestly before he takes it; COMBAT
makes sure a losing fight always has a way out (back off and live); ECONOMY makes sure a bad loss costs money and men but always
leaves a road back (cheap men to hire, a cheap job to do).

## NOTE 8 (11/30): THE BIG SWORD'S TWO SHAPES
HIS WORDS: 'The great sword in this game can hit 3 enemies that are surrounding me, or it can hit 2 tiles, one in front of me
and one the tile behind it. Does that make sense?'
CHECKED (bb_all/1848_Split, 1908_Swing): yes. SWING hits up to 3 men around you (the man struck and the next two,
counterclockwise). SPLIT hits 2 men in a straight line (the man in front and the man behind him), 5% harder to land. Same on
the longsword and the greatsword.
OURS: both shapes are already in our data (records/target/bb/weapon_shapes.json: Split = line of 2, Swing = arc of 3; on our
square grid the arc walks our ring of eight). FOR THE BATCH (with note 4): COMBAT checks both are real buttons on the big
two-handed blade and that the tiles they will hit light up BEFORE he taps, so he can pick: three around him, or two in a row.

## NOTE 9 (11/30): BATTLE BROTHERS FIRST, THEN WE ADD (his answer to the plain-start question)
HIS WORDS: 'i like what we got but we need to always think about how battle brothers did it and then we add to it. so if
thats what they did its as simple as adding a quest that i exlpained to you'
RULED: A. The start stays plain like Battle Brothers' (small jobs, mostly get-it-back, bigger kinds open as his name grows).
THE METHOD, his words: first how Battle Brothers did it, then we add to it. A note that names a Battle Brothers thing is built
as Battle Brothers has it first. The get-it-back job is already built (JOBS 2, BUILD 11/30b GET IT BACK).

## NOTE 10 (11/30): THE UNHOLD THAT HEALS, AND WE HAVE NOTHING HE HAS MET LIKE IT
HIS WORDS: 'For example, Battle Brothers has unholds, that regenerate a lot of health every turn, enough to notice,
especially for a one-man lone wolf playstyle until I find God Bros. We don't even have any enemies like that, bro. That's
what I'm saying.' ('God Bros' is the garble of 'good bros': good men to hire.)
CHECKED (bb_all/2071_Unhold, 1661_Regeneration): the Unhold has 500 hit points and Regeneration: 'heal for 15% of their max
Hitpoints at the start of each turn'; plus Fling Back (throws the man next to it behind it) and Sweep (hits 3). For a lone man
it is a wall: you cannot out-hit 75 a turn alone, so you need good men or a big hit. Battle Brothers sends you to them with
beast-hunt contracts (Hunting Unholds, Roaming Beasts) and they roam the map.
OURS, THE HONEST STATE: ON PAPER we have two unhold-type beasts with the regeneration WIRED in the fight (records/target/bb/
bohemia_enemies.json: the Short-Faced Bear and the Shasta Ground Sloth, brain 'unhold', 15% a turn; slices/BOHEMIA_FIGHT.html
'THE UNHOLD HEALS', BEASTS 2 11/3). BUT HE HAS NEVER MET ONE: they do not come to him in play, no job sends him to them, and
nothing loud on screen says 'it heals'. On paper is not in the game (rule 494: he meets them).
FOR THE LANES: BESTIARY (a fresh chat) makes the bear and the sloth roam where he goes and shows the heal big (a green number,
the beast's bar refilling) and audits EVERY Battle Brothers beast's special the same way (in the data, wired in the fight,
seen on screen, MET in play), Battle Brothers first, then ours (rule 499(h)); JOBS adds Battle Brothers' beast-hunt contracts
(Hunting Unholds and Roaming Beasts first) that send him to them.

## NOTE 11 (11/30): THE SECOND MAN, AND THE GAME CHANGES
HIS WORDS: 'is a got him on day 25 of Battle Brothers. Day 23 or 24. But his background is a wild man. Strong stats all around.
And stars in melee defense, melee offense, and health. Ideally, I would want him to have stars in fatigue. But now that the game
became a little different, I was kind of running through everyone with my single guy. But now that I got this second guy, like
I'm trying to keep him alive. Wildmen get a boost of stamina, and fatigue is super important for the end game and wearing heavy
armor and stuff. I mean, a method could be that I have him run away so that we can still get experience. Not as much though. Or
I can just have him right behind my other guy. And anyone trying to attack my weak guy, my strong ass guy will kill, right? So
they both have dogs right now. And yeah.'
CHECKED (bb_all/2209_Wildman (Background), 1926_Talents, 1165_Level and Experience): the Wildman is a cheap hire (12 a day)
with a strong body and a big stamina pool. Every new man has stars on up to three stats (one star 60%, two 30%, three 10%); a
star raises the roll on that stat at every level up, so stars decide what a man becomes. A kill's experience goes 20% to the
killer and 80% shared by the whole party, so a weak man who just stays in the fight still grows. Heavy armour eats fatigue, so
fatigue (stamina) decides who can wear the heavy gear late.
WHAT IT MEANS: the game changes when the second man joins. Alone he ran through everyone; now the play is KEEP THE NEW MAN
ALIVE: put him right behind the strong man, the enemy goes for the weak one, and the strong man kills whoever tries. He reads a
recruit by his stars and wants the right stars for the late game.
OURS: the stars exist (engine/bohemia_roster.js, 60/30/10 on up to three stats); the 20/80 experience split is in the fight
(slices/BOHEMIA_FIGHT.html 'a kill's experience: 20% to the killer, 80% shared'); a level-up pick exists (CHARACTER 5). FOR THE
LANES: COMBAT checks the enemy goes for the weak new man, that standing in front of him really shields him (the zone of control:
walking past the strong man costs a free hit) and that heavy armour eats stamina; CHARACTER shows each man's stars plainly on his
card and at hiring the way Battle Brothers does, in Battle Brothers' words first with his beside them (stamina = fatigue,
confidence = resolve, speed = initiative).

## NOTE 12 (11/30): RENOWN GOES UP, YOU HEAR ABOUT IT, AND YOUR COMPANY CAN GROW
HIS WORDS: 'Like in Battle Brothers, I'm getting notifications when my renown is going up and stuff, and I can have more people
in my party and stuff. So you gotta keep that in mind, bro. Do whatever big brain research you need to do.'
CHECKED (bb_all/1679_Renown; CORE_WIKITEXT Retinue 'Unlocking Follower Slots'; bb_all/1688_Retinue Slot; bb_all/0053_Ambitions,
1707 to 1709 Roster of 12/16/20; a web search of the Battle Brothers forums):
- Renown has 15 named ranks (Unknown 0, Recognized 250, Reliable 500, Competent 750, Professional 1050, Reputable 1400, Famed
  1800, Great 2250, Glorious 2750, Fabled 3350, Legendary 4000, Invincible 8000, Immortal 14000; below zero Unreliable,
  Incompetent, Treacherous). Win a fight +5, destroy a place +10, finish a contract +25, finish an ambition +100; retreat -15,
  fail a contract -75, betray one -200; -3 a day. Higher renown = more, harder, better-paid contracts.
- RETINUE SLOTS open with renown: 250, 750, 1400, 2250, 3350 (one more follower each), and an event tells you each time.
- Ambitions ('have a roster of 12 / 16 / 20 men', 'have 2750 renown') give +100 renown each and push you to grow.
- In plain Battle Brothers renown does NOT raise how many men you can hire (the Lone Wolf is capped at 12 for good); forum posts
  say the LEGENDS MOD grows the party by two at renown milestones (about 500, 750, 1050): unverified, and a mod.
OURS: renown is FOLLOWERS (records/target/bb/renown.json, engine/bohemia_renown.js): the same ranks in our words (NOBODY, SEEN
AROUND, GOOD FOR IT, GETS IT DONE, PROFESSIONALS...), the follower slots at 250/750/1400/2250/3350. MISSING: THE MOMENT. Nothing
tells him when his rank goes up or a slot opens. FOR THE LANES: STAFF 4 makes the moment, inside the 9/20 law (nothing pops up,
text comes from a mouth with a portrait): the rank-up and the new slot arrive on the phone feed as a post and from his best man's
mouth with a face, the new rank's name said out loud. If his party-size growth is the Legends mod's, that waits on his word.

## NOTE 13 (11/30): HE PLAYS WITH A MOD THAT ADDS RENOWN LAYERS
HIS WORDS: 'I downloaded a mod that there's more renown layers and stuff. Look into that.'
RESEARCHED (web search, two passes; nexusmods.com itself is outside this session's network, so the mod pages were read
through search results only, NOT opened):
- The best match: MaJin's Retinue Overhaul / 'Retinue Overhaul and Cart Expansion - ReMastered' (Nexus mod 1107): up to 10
  follower seats instead of 5, each unlocking at a renown tier; seats past the fifth cost more (x2 for the 6th, x3 for the 7th);
  every follower upgradable; a fully upgraded cart takes inventory from 180 to 400 slots and the roster from 20 to 24 (another
  listing says 23).
- The Legends mod: forum reports say the party size grows with renown there (not documented).
- Other roster mods (one more slot for Lone Wolf and Gladiators; 18 fielded and 27 in the roster) are not renown-gated.
NOT CONFIRMED WHICH MOD HE HAS: asked him its name (one question). When he names it, read its page and copy its renown
layers the way rule 499(h) says (the mod's way first, then ours), into records/target/bb/renown.json's slots and STAFF 4's moment.
Sources: nexusmods.com/battlebrothers/mods/1107, /332, /76, /445; steamcommunity.com/app/365360/discussions/3/3959288052804960391.


## NOTE 14 (12/5): THE FIGHT NEEDS WEIGHT, THE CAMP IS THE CARAVAN, THE KEYS, THE LONG CLICK, THE CAMERA
HIS WORDS: 'feel like as I'm playing the combat of Battle Brothers, like I'm realizing that it doesn't feel like there's enough weight between the weapon types. Like they don't get their own sound effects that I hear. I don't hear the people like moan and grunt as they get hit. The screen doesn't shake a little bit. Also, I want our backline of like, you know, our camp retinue people. Bro, they don't move. Like that's how Battle Brothers does caravans, bro. So it's just going to be like kind of the same vibes, bro. You kind of want to protect your caravan type shit. You know, not every battle has to have the caravan, but probably like in the outdoors, you're roaming around, bro. Like most of them will. Yeah, cycling through the combat is really annoying in my game because when I play on the laptop on my shit, I can press spacebar, I can press R to end the round once everyone I wanted to do anything. So that's the first thing, and we gotta find a way to do that on phone. And the next thing is like, bro, if I play the combat and I try to click a tile that's past my action points, then unless something interrupts me or an enemy is now in my way, it will still complete that action and end my turn. And also, I don't care about the camera being on the backline, people. The camera can just focus on the main battle part, because if the camera always has to focus on the main backline people always being included too, then it's just going to be looking ugly as fuck, and you don't give a lot of back room to behind the enemy's lines to the right side. So it's like really annoying. Yeah.'
CHECKED (bb_all/1111_Keyboard Shortcuts, the combat table):
- SPACEBAR or END = WAIT TURN: this man's turn goes to the end of the line (if he cannot wait, his turn ends). That is the
  'cycling' he does.
- ENTER or F = END TURN: this man is done, the next one acts.
- R = END ROUND: every man who has not acted skips until the next round. (A dev blog says the button asks to confirm.)
- TAB or D = the next man in line, A = the one before, SHIFT = the camera on the man acting, 1 to 9 = his skills,
  ALT = the health bars, T = hide the trees, B = show the blocked tiles.
- The long click is his report from play (BB draws the path past your points; the man walks what he can afford and his
  turn is spent). Not on a wiki page; his play is the source.
- Caravans: in Battle Brothers' escort and caravan fights the wagons stand on the field and do not move; you lose if they die.
WHAT IT MEANS:
(a) WEIGHT: every weapon kind sounds like itself (a club is not a knife is not a rifle), people grunt and groan when hit,
    the screen gives a small shake on a hit (bigger on a heavy one, never a long one). Made sounds, never a real person's voice.
(b) THE CAMP IS THE CARAVAN: the retinue (cook, barber, the camp people) stands still at the back, like Battle Brothers'
    wagons, and you protect them. Most fights out on the roads and the wild have them; not every fight (a town job, a
    tunnel, a boss den may not).
(c) THE KEYS: on a laptop, Battle Brothers' own keys (space = wait, enter/F = end turn, R = end round). On a phone, the same
    three as buttons on the fight screen, end round asking once to be sure.
(d) THE LONG CLICK: tap a tile past what he can afford and the man walks as far as his points go along that path and his
    turn ends, unless something stops him (a hit on the way, an enemy now in the path).
(e) THE CAMERA frames the real fight, not the camp at the back, and leaves room behind the enemy's line on the right.
OURS: VAMILY rule 515. Owners: SOUNDS (a), COMBAT (a shake trigger, b, d), FIGHT SCREEN (a shake, c, e), STAFF (b, who stands
in the camp).
